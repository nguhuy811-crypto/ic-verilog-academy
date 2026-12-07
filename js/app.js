(function () {
  var academy = window.ICAcademy || { lessons: [], resources: {} };
  var lessons = (academy.lessons || []).slice().sort(function (a, b) {
    return a.id - b.id;
  });
  var resources = academy.resources || {};

  var STORAGE_KEYS = {
    completed: "ic_academy_completed",
    notes: "ic_academy_notes",
    userCode: "ic_academy_user_code",
    theme: "ic_academy_theme",
    lastLesson: "ic_academy_last_lesson"
  };

  var PHASE_NAMES = {
    1: "Chặng 1: Nền tảng Vi mạch & Tư duy (Buổi 1–8)",
    2: "Chặng 2: Verilog RTL chuẩn ASIC (Buổi 9–16)",
    3: "Chặng 3: Hệ thống Số, FSM, FIFO & Bus (Buổi 17–24)",
    4: "Chặng 4: Verification, STA, CDC & RISC-V (Buổi 25–32)"
  };

  function formatInlineRich(str) {
    if (!str) return "";
    return str
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  var state = {
    activeTab: "curriculum",
    currentLessonId: parseInt(localStorage.getItem(STORAGE_KEYS.lastLesson) || "1", 10) || 1,
    phaseFilter: "all",
    statusFilter: "all",
    searchQuery: "",
    completedIds: loadJson(STORAGE_KEYS.completed, []),
    notesMap: loadJson(STORAGE_KEYS.notes, {}),
    userCodeMap: loadJson(STORAGE_KEYS.userCode, {}),
    quizSelections: {},
    sampleTab: "rtl", // "rtl" | "tb"
    hintOpen: {},
    solutionOpen: {},
    lastCheckResult: {},
    refCategory: "Tất cả",
    glossaryCategory: "Tất cả",
    glossarySearch: "",
    timerMinutes: 45,
    timerSecondsLeft: 45 * 60,
    timerRunning: false
  };

  if (!lessons.some(function (l) { return l.id === state.currentLessonId; }) && lessons.length > 0) {
    state.currentLessonId = lessons[0].id;
  }

  // ---------- Study Timer (30 / 45 / 60 min) ----------
  var timerInterval = null;

  function formatTimer(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" + m : String(m)) + ":" + (s < 10 ? "0" + s : String(s));
  }

  function updateTimerDisplay() {
    var disp = document.getElementById("study-timer-display");
    var toggleBtn = document.getElementById("timer-toggle-btn");
    if (disp) {
      disp.textContent = formatTimer(state.timerSecondsLeft);
      disp.classList.toggle("running", state.timerRunning);
    }
    if (toggleBtn) {
      toggleBtn.textContent = state.timerRunning ? "⏸ Tạm dừng" : "▶ Bắt đầu đếm";
    }
  }

  function stopTimer() {
    state.timerRunning = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    updateTimerDisplay();
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    if (state.timerSecondsLeft <= 0) {
      state.timerSecondsLeft = state.timerMinutes * 60;
    }
    state.timerRunning = true;
    timerInterval = setInterval(function () {
      if (state.timerSecondsLeft > 0) {
        state.timerSecondsLeft -= 1;
        updateTimerDisplay();
      } else {
        stopTimer();
        var disp = document.getElementById("study-timer-display");
        if (disp) disp.textContent = "XONG!";
      }
    }, 1000);
    updateTimerDisplay();
  }

  // ---------- Theme Handling ----------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var iconDark = document.getElementById("theme-icon-dark");
    var iconLight = document.getElementById("theme-icon-light");
    if (iconDark && iconLight) {
      if (theme === "light") {
        iconDark.classList.add("hidden");
        iconLight.classList.remove("hidden");
      } else {
        iconDark.classList.remove("hidden");
        iconLight.classList.add("hidden");
      }
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (e) {}
  }

  var savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "dark";
  } catch (e) {}
  applyTheme(savedTheme);

  document.getElementById("theme-toggle").addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  // ---------- Mobile Sidebar Drawer ----------
  var sidebarEl = document.getElementById("curriculum-sidebar");
  var backdropEl = document.getElementById("sidebar-backdrop");

  function closeDrawer() {
    sidebarEl.classList.remove("open");
    backdropEl.classList.add("hidden");
  }

  document.getElementById("sidebar-toggle").addEventListener("click", function () {
    sidebarEl.classList.add("open");
    backdropEl.classList.remove("hidden");
  });
  document.getElementById("sidebar-close").addEventListener("click", closeDrawer);
  backdropEl.addEventListener("click", closeDrawer);

  // ---------- Top Navigation Tabs ----------
  var navTabs = document.querySelectorAll(".nav-tab");
  var tabPanels = document.querySelectorAll(".tab-panel");
  var labsInitialized = false;

  function syncHash() {
    var targetHash = "#buoi-" + state.currentLessonId;
    if (state.activeTab === "labs") targetHash = "#labs";
    else if (state.activeTab === "resources") targetHash = "#resources";
    else if (state.activeTab === "career") targetHash = "#career";
    if (window.location.hash !== targetHash && window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, "", targetHash);
      } catch (e) {}
    }
  }

  function switchTab(target, skipHashSync) {
    state.activeTab = target;
    navTabs.forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-tab") === target);
    });
    tabPanels.forEach(function (p) {
      p.classList.toggle("active", p.id === "tab-" + target);
    });
    if (target === "labs" && !labsInitialized) {
      academy.initLabs(document.getElementById("labs-container"));
      labsInitialized = true;
    }
    if (target === "resources") renderResourcesTab();
    if (target === "career") renderCareerTab();
    if (!skipHashSync) syncHash();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTab(btn.getAttribute("data-tab"));
    });
  });

  // ---------- Progress Bar ----------
  function updateProgressUI() {
    var total = lessons.length || 32;
    var validDone = state.completedIds.filter(function (id) {
      return lessons.some(function (l) { return l.id === id; });
    });
    var done = validDone.length;
    var pct = Math.round((done / total) * 100);
    document.getElementById("header-progress-text").textContent = done + "/" + total;
    document.getElementById("header-progress-fill").style.width = pct + "%";
  }

  // ---------- Sidebar Rendering ----------
  var lessonListEl = document.getElementById("lesson-list");

  function renderSidebar() {
    var q = state.searchQuery.trim().toLowerCase();
    var filtered = lessons.filter(function (lesson) {
      var matchPhase = state.phaseFilter === "all" || String(lesson.phase) === state.phaseFilter;
      var isDone = state.completedIds.indexOf(lesson.id) !== -1;
      var matchStatus =
        state.statusFilter === "all" ||
        (state.statusFilter === "done" && isDone) ||
        (state.statusFilter === "todo" && !isDone);
      var matchQuery =
        !q ||
        lesson.title.toLowerCase().indexOf(q) !== -1 ||
        lesson.subtitle.toLowerCase().indexOf(q) !== -1;
      return matchPhase && matchStatus && matchQuery;
    });

    if (filtered.length === 0) {
      lessonListEl.innerHTML = '<div style="padding:18px;color:var(--muted);font-size:0.88rem;">Không tìm thấy buổi học phù hợp.</div>';
      return;
    }

    var grouped = {};
    filtered.forEach(function (l) {
      if (!grouped[l.phase]) grouped[l.phase] = [];
      grouped[l.phase].push(l);
    });

    var html = "";
    [1, 2, 3, 4].forEach(function (p) {
      if (!grouped[p]) return;
      html += '<div class="phase-group">';
      html += '<div class="phase-group-title">' + PHASE_NAMES[p] + "</div>";
      grouped[p].forEach(function (l) {
        var isActive = l.id === state.currentLessonId;
        var isDone = state.completedIds.indexOf(l.id) !== -1;
        html +=
          '<button class="lesson-item ' + (isActive ? "active " : "") + (isDone ? "completed" : "") + '" data-lesson-id="' + l.id + '">' +
          '  <span class="lesson-num">' + (l.id < 10 ? "0" + l.id : l.id) + "</span>" +
          '  <span><div class="lesson-item-title">' + l.title.replace(/^Buổi \d+:\s*/, "") + '</div><div class="lesson-item-meta">Tuần ' + l.week + " &bull; " + l.duration + "</div></span>" +
          '  <span class="lesson-check" aria-hidden="true">' + (isDone ? "✓" : "") + "</span>" +
          "</button>";
      });
      html += "</div>";
    });

    lessonListEl.innerHTML = html;

    lessonListEl.querySelectorAll(".lesson-item").forEach(function (item) {
      item.addEventListener("click", function () {
        var id = parseInt(item.getAttribute("data-lesson-id"), 10);
        selectLesson(id);
        closeDrawer();
      });
    });
  }

  document.getElementById("lesson-search").addEventListener("input", function (e) {
    state.searchQuery = e.target.value;
    renderSidebar();
  });

  document.querySelectorAll("#phase-filters .filter-pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      document.querySelectorAll("#phase-filters .filter-pill").forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");
      state.phaseFilter = pill.getAttribute("data-phase");
      renderSidebar();
    });
  });

  document.querySelectorAll("#status-filters .filter-pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      document.querySelectorAll("#status-filters .filter-pill").forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");
      state.statusFilter = pill.getAttribute("data-status");
      renderSidebar();
    });
  });

  function selectLesson(id, skipHashSync) {
    state.currentLessonId = id;
    state.sampleTab = "rtl";
    var targetLesson = lessons.find(function (l) { return l.id === id; });
    if (targetLesson && !state.timerRunning) {
      var mins = parseInt(targetLesson.duration, 10) || 45;
      state.timerMinutes = mins;
      state.timerSecondsLeft = mins * 60;
    }
    try {
      localStorage.setItem(STORAGE_KEYS.lastLesson, String(id));
    } catch (e) {}
    renderSidebar();
    renderLessonContent();
    if (!skipHashSync) syncHash();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCheckerHtml(res) {
    if (!res) return "";
    var rows = res.checks
      .map(function (c) {
        var icon = c.status === "pass" ? "✓" : c.status === "warn" ? "!" : "✕";
        return '<div class="check-row ' + c.status + '"><span class="check-icon">' + icon + "</span><span>" + formatInlineRich(c.message) + "</span></div>";
      })
      .join("");
    return (
      '<div class="checker-report">' +
      '  <div class="checker-head">' +
      "    <span>Nhận xét RTL từ Giáo sư</span>" +
      '    <span class="checker-badge ' + (res.passed ? "pass" : "fail") + '">' +
      (res.passed ? "✓ ĐẠT CHUẨN (" : "✕ CẦN SỬA (") + res.score + "/" + res.maxScore + ")" +
      "    </span>" +
      "  </div>" +
      rows +
      "</div>"
    );
  }

  // ---------- Main Lesson Renderer ----------
  var lessonContentEl = document.getElementById("lesson-content");

  function renderLessonContent() {
    var lesson = lessons.find(function (l) { return l.id === state.currentLessonId; }) || lessons[0];
    if (!lesson) {
      lessonContentEl.innerHTML = '<div class="card">Chưa có dữ liệu bài học.</div>';
      return;
    }

    var isDone = state.completedIds.indexOf(lesson.id) !== -1;
    var idx = lessons.findIndex(function (l) { return l.id === lesson.id; });
    var prevLesson = idx > 0 ? lessons[idx - 1] : null;
    var nextLesson = idx < lessons.length - 1 ? lessons[idx + 1] : null;

    var timeboxHtml = (lesson.scheduleSteps || [])
      .map(function (s) { return '<span class="timebox-pill">' + s + "</span>"; })
      .join("");

    var ex = lesson.workedExample || {};
    var activeSampleCode = state.sampleTab === "tb" ? (ex.sampleTestbench || "") : (ex.sampleCode || "");
    var hlSample = academy.highlightVerilog ? academy.highlightVerilog(activeSampleCode) : academy.escapeHtml(activeSampleCode);

    var ch = lesson.codeChallenge || {};
    var userCode = state.userCodeMap[lesson.id] !== undefined ? state.userCodeMap[lesson.id] : (ch.starterCode || "");
    var hlSol = academy.highlightVerilog ? academy.highlightVerilog(ch.solutionCode || "") : academy.escapeHtml(ch.solutionCode || "");
    var showHint = !!state.hintOpen[lesson.id];
    var showSol = !!state.solutionOpen[lesson.id];
    var checkRes = state.lastCheckResult[lesson.id] || null;

    var quizHtml = (lesson.quiz || [])
      .map(function (q, qIdx) {
        var qKey = lesson.id + "_" + qIdx;
        var picked = state.quizSelections[qKey];
        var optsHtml = q.options
          .map(function (opt, oIdx) {
            var cls = "quiz-opt";
            if (picked !== undefined) {
              if (oIdx === picked && oIdx === q.answerIndex) cls += " selected-correct";
              else if (oIdx === picked && oIdx !== q.answerIndex) cls += " selected-wrong";
              else if (oIdx === q.answerIndex) cls += " reveal-correct";
            }
            return '<button class="' + cls + '" data-q-idx="' + qIdx + '" data-o-idx="' + oIdx + '">' + String.fromCharCode(65 + oIdx) + ". " + formatInlineRich(opt) + "</button>";
          })
          .join("");

        var fbHtml = "";
        if (picked !== undefined) {
          var isCorrect = picked === q.answerIndex;
          fbHtml =
            '<div class="quiz-feedback ' + (isCorrect ? "ok" : "err") + '">' +
            "<strong>" + (isCorrect ? "Chính xác! (Giáo sư chấm Đạt): " : "Chưa đúng rồi em! (Giải thích từ Giáo sư): ") + "</strong>" +
            formatInlineRich(q.explanation) +
            "</div>";
        }

        return (
          '<div class="quiz-item">' +
          '  <p class="quiz-q">Câu ' + (qIdx + 1) + ": " + formatInlineRich(q.question) + "</p>" +
          '  <div class="quiz-options">' + optsHtml + "</div>" +
          fbHtml +
          "</div>"
        );
      })
      .join("");

    var linksHtml = (lesson.externalLinks || [])
      .map(function (lk) {
        if (lk.url === "#labs") {
          return '<button class="btn btn-sm" data-goto-labs="1">⚡ ' + lk.label + "</button>";
        }
        return '<a class="btn btn-sm" href="' + lk.url + '" target="_blank" rel="noopener noreferrer">↗ ' + lk.label + "</a>";
      })
      .join("");

    var savedNote = state.notesMap[lesson.id] || "";

    lessonContentEl.innerHTML =
      '<div class="lesson-hero">' +
      '  <div class="lesson-badges">' +
      '    <span class="badge badge-phase">' + lesson.phaseName + "</span>" +
      '    <span class="badge badge-time">⏱ Tuần ' + lesson.week + " &bull; " + lesson.duration + "</span>" +
      (isDone ? '<span class="badge badge-done">✓ Đã hoàn thành</span>' : "") +
      "  </div>" +
      '  <h1 class="lesson-title">' + lesson.title + "</h1>" +
      '  <p class="lesson-subtitle">' + lesson.subtitle + "</p>" +
      '  <div class="timebox-strip">' + timeboxHtml + "</div>" +
      '  <div class="study-timer">' +
      '    <div class="timer-left">' +
      '      <span style="font-size:0.84rem;color:var(--muted);">⏱ Đồng hồ tự học:</span>' +
      '      <span id="study-timer-display" class="timer-display ' + (state.timerRunning ? "running" : "") + '">' + formatTimer(state.timerSecondsLeft) + "</span>" +
      "    </div>" +
      '    <div class="timer-controls">' +
      '      <button class="btn btn-sm" data-timer-min="30">30p</button>' +
      '      <button class="btn btn-sm" data-timer-min="45">45p</button>' +
      '      <button class="btn btn-sm" data-timer-min="60">60p</button>' +
      '      <button class="btn btn-sm btn-primary" id="timer-toggle-btn">' + (state.timerRunning ? "⏸ Tạm dừng" : "▶ Bắt đầu đếm") + "</button>" +
      '      <button class="btn btn-sm" id="timer-reset-btn">↺</button>' +
      "    </div>" +
      "  </div>" +
      '  <div class="lesson-action-bar">' +
      '    <button id="toggle-complete-btn" class="btn ' + (isDone ? "btn-completed" : "btn-primary") + '">' +
      (isDone ? "✓ Đã hoàn thành buổi học (Nhấn để bỏ)" : "✓ Đánh dấu Hoàn thành Buổi " + lesson.id) +
      "    </button>" +
      '    <div class="nav-pair">' +
      '      <button id="prev-lesson-btn" class="btn" ' + (prevLesson ? "" : "disabled") + ">← Buổi trước</button>" +
      '      <button id="next-lesson-btn" class="btn" ' + (nextLesson ? "" : "disabled") + ">Buổi tiếp theo →</button>" +
      "    </div>" +
      "  </div>" +
      "</div>" +

      '<div class="prof-card">' +
      '  <div class="prof-header">' +
      '    <div class="prof-avatar" aria-hidden="true">🎓</div>' +
      '    <div class="prof-title">Lời dặn đầu buổi từ Giáo sư</div>' +
      "  </div>" +
      '  <p class="prof-body">' + lesson.professorNote + "</p>" +
      "</div>" +

      '<section class="card lecture-body">' +
      '  <h3 class="card-title"><span class="sec-num">01</span>Kiến thức Trọng tâm</h3>' +
      (lesson.theoryHtml || "") +
      '  <div class="diagram-frame" style="margin-top:16px;">' + academy.getDiagram(lesson.diagramId) + "</div>" +
      '  <div class="diagram-caption">' + lesson.diagramCaption + "</div>" +
      "</section>" +

      '<section class="card lecture-body">' +
      '  <h3 class="card-title"><span class="sec-num">02</span>' + (ex.title || "Ví dụ & Bài mẫu") + "</h3>" +
      "  <p>" + (ex.walkthroughHtml || "") + "</p>" +
      '  <div class="sample-tabs">' +
      '    <button class="sample-tab-btn ' + (state.sampleTab === "rtl" ? "active" : "") + '" data-sample-tab="rtl">Module RTL Mẫu</button>' +
      '    <button class="sample-tab-btn ' + (state.sampleTab === "tb" ? "active" : "") + '" data-sample-tab="tb">Mini-Testbench (Chạy EDA Playground)</button>' +
      "  </div>" +
      '  <div class="code-panel good">' +
      '    <div class="code-panel-head"><span class="code-label">' + (state.sampleTab === "rtl" ? "✓ Verilog RTL Mẫu" : "⚡ Testbench Mô phỏng") + '</span><button class="copy-btn" id="copy-sample-btn">Sao chép code mẫu</button></div>' +
      '    <pre class="verilog-code"><code>' + hlSample + "</code></pre>" +
      "  </div>" +
      "</section>" +

      '<section class="card lecture-body">' +
      '  <h3 class="card-title"><span class="sec-num">03</span>' + (ch.title || "Thực hành Tự Code Thử") + "</h3>" +
      "  <p>" + (ch.promptHtml || "") + "</p>" +
      '  <div class="code-studio">' +
      '    <div class="studio-head"><span>Trình soạn thảo Verilog (hỗ trợ phím Tab &amp; tự động lưu)</span><span>Module: <code>' + ((ch.checkerRules && ch.checkerRules.moduleName) || "rtl") + "</code></span></div>" +
      '    <textarea id="code-editor" class="verilog-editor" spellcheck="false">' + academy.escapeHtml(userCode) + "</textarea>" +
      "  </div>" +
      '  <div class="studio-toolbar">' +
      '    <button class="btn btn-primary" id="run-checker-btn">🔍 Giáo sư Chấm &amp; Soi lỗi RTL</button>' +
      '    <button class="btn btn-sm" id="toggle-hint-btn">💡 ' + (showHint ? "Ẩn Gợi ý" : "Xem Gợi ý") + "</button>" +
      '    <button class="btn btn-sm" id="toggle-sol-btn">✓ ' + (showSol ? "Ẩn Đáp án mẫu" : "Xem Đáp án mẫu") + "</button>" +
      '    <button class="btn btn-sm" id="reset-code-btn">↺ Đặt lại khung mẫu</button>' +
      '    <a class="btn btn-sm" href="https://www.edaplayground.com/" target="_blank" rel="noopener noreferrer">↗ Chạy mô phỏng trên EDA Playground</a>' +
      "  </div>" +
      (showHint ? '<div class="hint-box"><strong>Gợi ý từ Giáo sư:</strong> ' + formatInlineRich(ch.hint || "") + "</div>" : "") +
      '<div id="checker-output">' + renderCheckerHtml(checkRes) + "</div>" +
      (showSol
        ? '<div class="code-panel good" style="margin-top:14px;"><div class="code-panel-head"><span class="code-label">✓ Đáp án tham khảo chuẩn ASIC</span><button class="copy-btn" id="apply-sol-btn">Nạp vào khung code</button></div><pre class="verilog-code"><code>' + hlSol + "</code></pre></div>"
        : "") +
      "</section>" +

      '<section class="card">' +
      '  <h3 class="card-title"><span class="sec-num">04</span>Kiểm tra Nhanh &amp; Ghi chú</h3>' +
      quizHtml +
      '  <div class="lab-links" style="margin-top:14px;">' + linksHtml + "</div>" +
      '  <div class="notes-box">' +
      '    <label for="lesson-notes-input">Ghi chú cá nhân cho Buổi ' + lesson.id + " (tự động lưu):</label>" +
      '    <textarea id="lesson-notes-input" placeholder="Ghi lại chỗ chưa hiểu hoặc câu hỏi muốn hỏi Thầy...">' + academy.escapeHtml(savedNote) + "</textarea>" +
      '    <div id="notes-save-status" class="notes-status">Tự động lưu vào trình duyệt (localStorage).</div>' +
      "  </div>" +
      "</section>" +

      '<div class="lesson-action-bar" style="border-top:none;padding-top:4px;">' +
      '  <button class="btn" id="bottom-prev-btn" ' + (prevLesson ? "" : "disabled") + ">← " + (prevLesson ? "Buổi " + prevLesson.id : "Đầu giáo trình") + "</button>" +
      '  <button class="btn btn-primary" id="bottom-next-btn" ' + (nextLesson ? "" : "disabled") + ">" + (nextLesson ? "Sang Buổi " + nextLesson.id + " →" : "Hoàn thành 32 Buổi!") + "</button>" +
      "</div>";

    // Timer events
    document.getElementById("timer-toggle-btn").addEventListener("click", function () {
      if (state.timerRunning) stopTimer();
      else startTimer();
    });
    document.getElementById("timer-reset-btn").addEventListener("click", function () {
      stopTimer();
      state.timerSecondsLeft = state.timerMinutes * 60;
      updateTimerDisplay();
    });
    lessonContentEl.querySelectorAll("[data-timer-min]").forEach(function (b) {
      b.addEventListener("click", function () {
        stopTimer();
        state.timerMinutes = parseInt(b.getAttribute("data-timer-min"), 10);
        state.timerSecondsLeft = state.timerMinutes * 60;
        updateTimerDisplay();
      });
    });

    // Completion & Navigation
    document.getElementById("toggle-complete-btn").addEventListener("click", function () {
      var pos = state.completedIds.indexOf(lesson.id);
      if (pos === -1) state.completedIds.push(lesson.id);
      else state.completedIds.splice(pos, 1);
      saveJson(STORAGE_KEYS.completed, state.completedIds);
      updateProgressUI();
      renderSidebar();
      renderLessonContent();
    });

    if (prevLesson) {
      document.getElementById("prev-lesson-btn").addEventListener("click", function () { selectLesson(prevLesson.id); });
      document.getElementById("bottom-prev-btn").addEventListener("click", function () { selectLesson(prevLesson.id); });
    }
    if (nextLesson) {
      document.getElementById("next-lesson-btn").addEventListener("click", function () { selectLesson(nextLesson.id); });
      document.getElementById("bottom-next-btn").addEventListener("click", function () { selectLesson(nextLesson.id); });
    }

    // Sample code tabs & copy
    lessonContentEl.querySelectorAll("[data-sample-tab]").forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        state.sampleTab = tabBtn.getAttribute("data-sample-tab");
        renderLessonContent();
      });
    });
    document.getElementById("copy-sample-btn").addEventListener("click", function () {
      var copyBtn = this;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(activeSampleCode).then(function () {
          copyBtn.textContent = "Đã chép ✓";
          setTimeout(function () { copyBtn.textContent = "Sao chép code mẫu"; }, 1500);
        });
      }
    });

    // Code Editor & RTL Linter
    var editor = document.getElementById("code-editor");
    editor.addEventListener("input", function () {
      state.userCodeMap[lesson.id] = editor.value;
      saveJson(STORAGE_KEYS.userCode, state.userCodeMap);
    });
    editor.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        var start = editor.selectionStart;
        var end = editor.selectionEnd;
        editor.value = editor.value.substring(0, start) + "    " + editor.value.substring(end);
        editor.selectionStart = editor.selectionEnd = start + 4;
        state.userCodeMap[lesson.id] = editor.value;
        saveJson(STORAGE_KEYS.userCode, state.userCodeMap);
      }
    });

    document.getElementById("run-checker-btn").addEventListener("click", function () {
      if (academy.checkVerilogCode) {
        var res = academy.checkVerilogCode(editor.value, ch.checkerRules);
        state.lastCheckResult[lesson.id] = res;
        document.getElementById("checker-output").innerHTML = renderCheckerHtml(res);
      }
    });

    document.getElementById("toggle-hint-btn").addEventListener("click", function () {
      state.hintOpen[lesson.id] = !state.hintOpen[lesson.id];
      renderLessonContent();
    });

    document.getElementById("toggle-sol-btn").addEventListener("click", function () {
      state.solutionOpen[lesson.id] = !state.solutionOpen[lesson.id];
      renderLessonContent();
    });

    document.getElementById("reset-code-btn").addEventListener("click", function () {
      state.userCodeMap[lesson.id] = ch.starterCode || "";
      delete state.lastCheckResult[lesson.id];
      saveJson(STORAGE_KEYS.userCode, state.userCodeMap);
      renderLessonContent();
    });

    var applySolBtn = document.getElementById("apply-sol-btn");
    if (applySolBtn) {
      applySolBtn.addEventListener("click", function () {
        state.userCodeMap[lesson.id] = ch.solutionCode || "";
        saveJson(STORAGE_KEYS.userCode, state.userCodeMap);
        renderLessonContent();
      });
    }

    // Quiz
    lessonContentEl.querySelectorAll(".quiz-opt").forEach(function (optBtn) {
      optBtn.addEventListener("click", function () {
        var qIdx = parseInt(optBtn.getAttribute("data-q-idx"), 10);
        var oIdx = parseInt(optBtn.getAttribute("data-o-idx"), 10);
        state.quizSelections[lesson.id + "_" + qIdx] = oIdx;
        renderLessonContent();
      });
    });

    // Lab deep link & Notes
    lessonContentEl.querySelectorAll("[data-goto-labs]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab("labs");
      });
    });

    var notesInput = document.getElementById("lesson-notes-input");
    var notesStatus = document.getElementById("notes-save-status");
    notesInput.addEventListener("input", function () {
      state.notesMap[lesson.id] = notesInput.value;
      saveJson(STORAGE_KEYS.notes, state.notesMap);
      notesStatus.textContent = "Đã lưu lúc " + new Date().toLocaleTimeString("vi-VN");
    });
  }

  // ---------- Tab 3: Resources & Glossary ----------
  function renderResourcesTab() {
    var container = document.getElementById("resources-container");
    var refs = resources.references || [];
    var glossary = resources.glossary || [];

    var refCats = ["Tất cả"];
    refs.forEach(function (r) { if (refCats.indexOf(r.category) === -1) refCats.push(r.category); });

    var glosCats = ["Tất cả"];
    glossary.forEach(function (g) { if (glosCats.indexOf(g.cat) === -1) glosCats.push(g.cat); });

    var filteredRefs = refs.filter(function (r) {
      return state.refCategory === "Tất cả" || r.category === state.refCategory;
    });

    var qG = state.glossarySearch.trim().toLowerCase();
    var filteredGlos = glossary.filter(function (g) {
      var catOk = state.glossaryCategory === "Tất cả" || g.cat === state.glossaryCategory;
      var qOk = !qG || g.term.toLowerCase().indexOf(qG) !== -1 || g.vi.toLowerCase().indexOf(qG) !== -1 || g.desc.toLowerCase().indexOf(qG) !== -1;
      return catOk && qOk;
    });

    container.innerHTML =
      '<div class="page-header">' +
      "  <h1>Thư viện Nguồn học Uy tín &amp; Từ điển Thuật ngữ Vi mạch (EN &harr; VI)</h1>" +
      "  <p>Tất cả đầu sách, bài báo kỹ thuật (SNUG Papers), chuẩn IEEE, giáo trình đại học top đầu và bộ công cụ EDA miễn phí đã được Giáo sư tuyển chọn &amp; biên giải.</p>" +
      "</div>" +

      '<div class="card">' +
      '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">' +
      '    <h2 class="card-title" style="margin:0;">1. Nguồn Tài liệu Quốc tế Chuẩn mực</h2>' +
      '    <div class="phase-filters">' +
      refCats.map(function (c) {
        return '<button class="filter-pill ' + (state.refCategory === c ? "active" : "") + '" data-ref-cat="' + c + '">' + c + "</button>";
      }).join("") +
      "    </div>" +
      "  </div>" +
      '  <div class="cards-grid-2">' +
      filteredRefs.map(function (r) {
        return (
          '<div class="ref-card">' +
          "  <div>" +
          '    <div class="ref-meta">' + r.category + "</div>" +
          '    <h3 class="ref-title">' + r.title + "</h3>" +
          '    <div class="ref-authors">' + r.authors + "</div>" +
          '    <p class="ref-desc" style="margin-top:8px;">' + r.summaryVi + "</p>" +
          '    <div class="synthesis-note" style="margin-top:10px;font-size:0.84rem;">' + r.profTip + "</div>" +
          "  </div>" +
          '  <div><a class="btn btn-sm" href="' + r.url + '" target="_blank" rel="noopener noreferrer">Truy cập tài liệu gốc ↗</a></div>' +
          "</div>"
        );
      }).join("") +
      "  </div>" +
      "</div>" +

      '<div class="card">' +
      '  <h2 class="card-title">2. Từ điển Chuyên ngành Thiết kế Vi mạch (' + glossary.length + " thuật ngữ cốt lõi)</h2>" +
      '  <div class="glossary-toolbar">' +
      '    <input id="glossary-search-input" type="search" value="' + academy.escapeHtml(state.glossarySearch) + '" placeholder="Tra cứu thuật ngữ (Setup, Metastability, Latch, CDC, Slack...)"/>' +
      '    <div class="phase-filters">' +
      glosCats.map(function (c) {
        return '<button class="filter-pill ' + (state.glossaryCategory === c ? "active" : "") + '" data-glos-cat="' + c + '">' + c + "</button>";
      }).join("") +
      "    </div>" +
      "  </div>" +
      '  <div class="cards-grid-3">' +
      filteredGlos.map(function (g) {
        return (
          '<div class="glossary-card">' +
          "  <div>" +
          '    <div class="ref-meta">' + g.cat + "</div>" +
          '    <div class="glossary-term">' + g.term + "</div>" +
          '    <div class="glossary-vi">' + g.vi + "</div>" +
          '    <p class="ref-desc" style="margin-top:6px;">' + g.desc + "</p>" +
          "  </div>" +
          "</div>"
        );
      }).join("") +
      "  </div>" +
      "</div>";

    container.querySelectorAll("[data-ref-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.refCategory = b.getAttribute("data-ref-cat");
        renderResourcesTab();
      });
    });

    container.querySelectorAll("[data-glos-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.glossaryCategory = b.getAttribute("data-glos-cat");
        renderResourcesTab();
      });
    });

    var gInput = document.getElementById("glossary-search-input");
    gInput.addEventListener("input", function (e) {
      state.glossarySearch = e.target.value;
      renderResourcesTab();
      var newInput = document.getElementById("glossary-search-input");
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(newInput.value.length, newInput.value.length);
      }
    });
  }

  // ---------- Tab 4: Career, Vietnam Market & Interview ----------
  function renderCareerTab() {
    var container = document.getElementById("career-container");
    var roles = resources.careerRoles || [];
    var qas = resources.interviewQuestions || [];
    var vn = resources.vnMarketGuide || null;

    var vnHtml = "";
    if (vn) {
      vnHtml =
        '<div class="card">' +
        '  <h2 class="card-title">' + vn.title + "</h2>" +
        '  <div class="prof-card" style="margin-bottom:14px;">' +
        '    <div class="prof-header"><div class="prof-avatar" aria-hidden="true">🎓</div><div class="prof-title">Lời khuyên Chiến lược từ Giáo sư cho SV Năm 3 HUST</div></div>' +
        '    <p class="prof-body">' + formatInlineRich(vn.profVerdict) + "</p>" +
        "  </div>" +
        '  <div class="vn-guide-grid">' +
        vn.comparison.map(function (c) {
          return (
            '<div class="role-card">' +
            "  <div>" +
            '    <div class="ref-meta">' + c.marketShare + "</div>" +
            '    <h3 class="ref-title">' + c.track + "</h3>" +
            '    <p class="ref-desc" style="margin-top:8px;"><strong>Doanh nghiệp tại VN:</strong> ' + c.employers + "</p>" +
            '    <p class="ref-desc" style="margin-top:6px;"><strong>Khả năng tự học:</strong> ' + c.learningCurve + "</p>" +
            '    <div class="synthesis-note" style="margin-top:10px;font-size:0.84rem;"><strong>Đánh giá độ phù hợp:</strong> ' + c.fitForUser + "</div>" +
            "  </div>" +
            "</div>"
          );
        }).join("") +
        "  </div>" +
        '  <ol class="roadmap-list">' +
        vn.hustRoadmap.map(function (r) { return "<li>" + r + "</li>"; }).join("") +
        "  </ol>" +
        "</div>";
    }

    container.innerHTML =
      '<div class="page-header">' +
      "  <h1>Định hướng Nghề nghiệp Bán dẫn &amp; Ngân hàng Phỏng vấn Kỹ sư IC</h1>" +
      "  <p>So sánh cơ hội IC Số vs IC Tương tự tại Việt Nam cho SV năm 3 HUST, bản đồ 5 vị trí chủ chốt và 15 câu hỏi phỏng vấn thực chiến.</p>" +
      "</div>" +
      vnHtml +
      '<div class="card">' +
      '  <h2 class="card-title">Bản đồ Các Vị trí Kỹ sư Thiết kế Vi mạch Số</h2>' +
      '  <div class="cards-grid-2">' +
      roles.map(function (r) {
        return (
          '<div class="role-card">' +
          "  <div>" +
          '    <div class="ref-meta">' + r.badge + "</div>" +
          '    <h3 class="ref-title">' + r.role + "</h3>" +
          '    <p class="ref-desc" style="margin-top:8px;"><strong>Nhiệm vụ:</strong> ' + r.mission + "</p>" +
          '    <p class="ref-desc" style="margin-top:6px;"><strong>Kỹ năng cốt lõi:</strong> ' + r.skills + "</p>" +
          '    <p class="ref-desc" style="margin-top:6px;"><strong>Công cụ EDA:</strong> <code>' + r.tools + "</code></p>" +
          "  </div>" +
          "</div>"
        );
      }).join("") +
      "  </div>" +
      "</div>" +

      '<div class="card">' +
      '  <h2 class="card-title">15 Câu hỏi Phỏng vấn Kinh điển (Bấm vào câu hỏi để xem đáp án chuẩn)</h2>' +
      qas.map(function (item, i) {
        return (
          '<div class="qa-item">' +
          '  <button class="qa-trigger" data-qa-idx="' + i + '" aria-expanded="false">' +
          "    <span>" + formatInlineRich(item.q) + '</span><span class="qa-arrow" style="color:var(--cyan);">+</span>' +
          "  </button>" +
          '  <div class="qa-body hidden">' + formatInlineRich(item.a) + "</div>" +
          "</div>"
        );
      }).join("") +
      "</div>";

    container.querySelectorAll(".qa-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var body = btn.nextElementSibling;
        var arrow = btn.querySelector(".qa-arrow");
        var isHidden = body.classList.contains("hidden");
        body.classList.toggle("hidden", !isHidden);
        btn.setAttribute("aria-expanded", String(isHidden));
        arrow.textContent = isHidden ? "−" : "+";
      });
    });
  }

  // ---------- Progress Tracker Modal & JSON Backup ----------
  var trackerModalEl = document.getElementById("tracker-modal");
  var trackerBodyEl = document.getElementById("tracker-modal-body");

  function openTrackerModal() {
    renderTrackerModal();
    trackerModalEl.classList.remove("hidden");
  }

  function closeTrackerModal() {
    trackerModalEl.classList.add("hidden");
  }

  function renderTrackerModal(statusMsg) {
    var total = lessons.length || 32;
    var doneCount = state.completedIds.filter(function (id) {
      return lessons.some(function (l) { return l.id === id; });
    }).length;
    var pct = Math.round((doneCount / total) * 100);
    var totalMins = 0;
    var doneMins = 0;
    var noteCount = 0;

    lessons.forEach(function (l) {
      var m = parseInt(l.duration, 10) || 45;
      totalMins += m;
      if (state.completedIds.indexOf(l.id) !== -1) doneMins += m;
      if (state.notesMap[l.id] && state.notesMap[l.id].trim()) noteCount += 1;
    });

    var phaseCardsHtml = [1, 2, 3, 4]
      .map(function (p) {
        var pLessons = lessons.filter(function (l) { return l.phase === p; });
        var pDone = pLessons.filter(function (l) { return state.completedIds.indexOf(l.id) !== -1; }).length;
        var pPct = pLessons.length ? Math.round((pDone / pLessons.length) * 100) : 0;
        return (
          '<div class="phase-prog-card">' +
          '  <div class="phase-prog-title">Chặng ' + p + "</div>" +
          '  <div class="phase-prog-val">' + pDone + "/" + pLessons.length + " buổi (" + pPct + "%)</div>" +
          '  <div class="phase-prog-track"><div class="phase-prog-fill" style="width:' + pPct + '%"></div></div>' +
          "</div>"
        );
      })
      .join("");

    var tilesHtml = lessons
      .map(function (l) {
        var isDone = state.completedIds.indexOf(l.id) !== -1;
        var isCur = l.id === state.currentLessonId;
        var hasNote = !!(state.notesMap[l.id] && state.notesMap[l.id].trim());
        var hasCode = !!(state.userCodeMap[l.id] && state.userCodeMap[l.id].trim());
        var tags = [];
        if (hasNote) tags.push("📝 Ghi chú");
        if (hasCode) tags.push("💻 Code");
        return (
          '<button class="tracker-tile ' + (isDone ? "done " : "") + (isCur ? "active" : "") + '" data-jump-lesson="' + l.id + '">' +
          '  <div class="tracker-tile-top"><span>Buổi ' + (l.id < 10 ? "0" + l.id : l.id) + "</span><span>" + (isDone ? "✓ Xong" : l.duration) + "</span></div>" +
          '  <div class="tracker-tile-title">' + l.title.replace(/^Buổi \d+:\s*/, "") + "</div>" +
          '  <div class="tracker-tile-meta">' + (tags.length ? tags.join(" &bull; ") : "Tuần " + l.week) + "</div>" +
          "</button>"
        );
      })
      .join("");

    trackerBodyEl.innerHTML =
      '<div class="metrics-grid">' +
      '  <div class="metric-card"><div class="metric-label">Hoàn thành</div><div class="metric-value metric-ok">' + doneCount + "/" + total + " (" + pct + "%)</div></div>" +
      '  <div class="metric-card"><div class="metric-label">Thời lượng đã học</div><div class="metric-value metric-cyan">' + doneMins + "/" + totalMins + " phút</div></div>" +
      '  <div class="metric-card"><div class="metric-label">Buổi có ghi chú</div><div class="metric-value metric-cyan">' + noteCount + " buổi</div></div>" +
      '  <div class="metric-card"><div class="metric-label">Đang học</div><div class="metric-value metric-ok">Buổi ' + state.currentLessonId + "</div></div>" +
      "</div>" +
      '<div class="phase-progress-grid">' + phaseCardsHtml + "</div>" +
      '<div style="font-size:0.86rem;color:var(--muted);">Nhấp vào bất kỳ ô buổi nào bên dưới để mở xem lại hoặc tiếp tục học ngay:</div>' +
      '<div class="tracker-grid">' + tilesHtml + "</div>" +
      '<div class="sync-bar">' +
      '  <div style="font-size:0.85rem;color:var(--text-soft);"><strong>Sao lưu &amp; Chuyển máy:</strong> Tải file JSON tiến độ + code + ghi chú để mở tiếp trên máy khác.</div>' +
      '  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
      '    <button class="btn btn-sm btn-primary" id="export-progress-btn">⬇ Sao lưu Tiến độ (.json)</button>' +
      '    <label class="btn btn-sm" style="cursor:pointer;">⬆ Khôi phục (.json)<input id="import-progress-input" type="file" accept=".json,application/json" style="display:none;"/></label>' +
      "  </div>" +
      (statusMsg ? '<div style="width:100%;font-size:0.84rem;color:var(--accent);">' + statusMsg + "</div>" : "") +
      "</div>";

    trackerBodyEl.querySelectorAll("[data-jump-lesson]").forEach(function (tile) {
      tile.addEventListener("click", function () {
        var id = parseInt(tile.getAttribute("data-jump-lesson"), 10);
        closeTrackerModal();
        switchTab("curriculum", true);
        selectLesson(id);
      });
    });

    document.getElementById("export-progress-btn").addEventListener("click", function () {
      var payload = {
        completedIds: state.completedIds,
        notesMap: state.notesMap,
        userCodeMap: state.userCodeMap,
        currentLessonId: state.currentLessonId,
        exportedAt: new Date().toISOString()
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "ic-verilog-progress.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      renderTrackerModal("✓ Đã tải xuống tệp sao lưu ic-verilog-progress.json!");
    });

    document.getElementById("import-progress-input").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(String(reader.result || "{}"));
          if (Array.isArray(data.completedIds)) state.completedIds = data.completedIds;
          if (data.notesMap && typeof data.notesMap === "object") state.notesMap = data.notesMap;
          if (data.userCodeMap && typeof data.userCodeMap === "object") state.userCodeMap = data.userCodeMap;
          if (data.currentLessonId) state.currentLessonId = parseInt(data.currentLessonId, 10) || 1;
          saveJson(STORAGE_KEYS.completed, state.completedIds);
          saveJson(STORAGE_KEYS.notes, state.notesMap);
          saveJson(STORAGE_KEYS.userCode, state.userCodeMap);
          updateProgressUI();
          renderSidebar();
          renderLessonContent();
          renderTrackerModal("✓ Khôi phục tiến độ thành công!");
        } catch (err) {
          renderTrackerModal("✕ File JSON không hợp lệ.");
        }
      };
      reader.readAsText(file);
    });
  }

  document.getElementById("open-tracker-btn").addEventListener("click", openTrackerModal);
  document.getElementById("close-tracker-btn").addEventListener("click", closeTrackerModal);
  trackerModalEl.addEventListener("click", function (e) {
    if (e.target === trackerModalEl) closeTrackerModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !trackerModalEl.classList.contains("hidden")) {
      closeTrackerModal();
    }
  });

  function applyRouteFromHash() {
    var h = (window.location.hash || "").trim();
    var buoiMatch = /^#buoi-(\d+)$/i.exec(h);
    if (buoiMatch) {
      var bid = parseInt(buoiMatch[1], 10);
      if (lessons.some(function (l) { return l.id === bid; })) {
        state.currentLessonId = bid;
        switchTab("curriculum", true);
        selectLesson(bid, true);
        return true;
      }
    }
    if (h === "#labs") { switchTab("labs", true); return true; }
    if (h === "#resources") { switchTab("resources", true); return true; }
    if (h === "#career") { switchTab("career", true); return true; }
    return false;
  }

  window.addEventListener("hashchange", applyRouteFromHash);

  // Initial boot
  if (!applyRouteFromHash()) {
    var initialLesson = lessons.find(function (l) { return l.id === state.currentLessonId; }) || lessons[0];
    if (initialLesson) {
      var m0 = parseInt(initialLesson.duration, 10) || 45;
      state.timerMinutes = m0;
      state.timerSecondsLeft = m0 * 60;
    }
    updateProgressUI();
    renderSidebar();
    renderLessonContent();
    syncHash();
  } else {
    updateProgressUI();
  }
})();
