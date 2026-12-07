window.ICAcademy = window.ICAcademy || {};

(function () {
  function fmt(num, dec) {
    return Number(num).toFixed(dec === undefined ? 2 : dec);
  }

  window.ICAcademy.initLabs = function initLabs(container) {
    if (!container) return;

    container.innerHTML =
      '<div class="page-header">' +
      '  <h1>Phòng Lab Tương tác Kỹ thuật Vi mạch</h1>' +
      '  <p>Thực hành trực quan ngay trên trình duyệt: tính toán Static Timing Analysis (STA), số học Bù 2 và mô phỏng hàng đợi sự kiện Blocking (=) vs Non-Blocking (&lt;=).</p>' +
      "</div>" +
      '<div class="lab-switcher">' +
      '  <button class="lab-tab-btn active" data-lab="sta">Lab 1: Máy tính STA &amp; Waveform</button>' +
      '  <button class="lab-tab-btn" data-lab="twos">Lab 2: Bù 2, Literal Verilog &amp; Tràn số</button>' +
      '  <button class="lab-tab-btn" data-lab="nba">Lab 3: Mô phỏng Blocking (=) vs Non-Blocking (&lt;=)</button>' +
      "</div>" +
      '<div id="lab-stage"></div>';

    var stage = container.querySelector("#lab-stage");
    var btns = container.querySelectorAll(".lab-tab-btn");
    var currentLab = "sta";

    // Persistent states across lab switches
    var staState = {
      Tclk: 10.0,
      tcq: 0.4,
      tcombMax: 5.2,
      tcombMin: 0.8,
      tsu: 0.4,
      th: 0.3,
      skew: 0.0
    };

    var twosState = {
      width: 8,
      bits: [0, 0, 1, 0, 1, 0, 1, 0], // MSB -> LSB (value = 42)
      addB: 90
    };

    var nbaState = {
      cycle: 0,
      dIn: 1,
      ba: [0, 0, 0], // [q1, q2, q3]
      nba: [0, 0, 0],
      history: []
    };

    function renderLab() {
      if (currentLab === "sta") renderStaLab();
      else if (currentLab === "twos") renderTwosLab();
      else renderNbaLab();
    }

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        currentLab = btn.getAttribute("data-lab");
        renderLab();
      });
    });

    // =========================================================================
    // LAB 1: STA Timing & f_max Calculator + Live SVG Waveform
    // =========================================================================
    function renderStaLab() {
      stage.innerHTML =
        '<div class="lab-grid-2">' +
        '  <div class="card">' +
        '    <h3 class="card-title">Thông số Mạch &amp; Xung nhịp</h3>' +
        '    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">' +
        '      <button class="btn btn-sm" id="preset-pass">Preset: PASS</button>' +
        '      <button class="btn btn-sm" id="preset-setup">Preset: Setup Violation</button>' +
        '      <button class="btn btn-sm" id="preset-hold">Preset: Hold Violation</button>' +
        "    </div>" +
        sliderHtml("Tclk", "Chu kỳ Clock (T_clk)", staState.Tclk, 2.0, 20.0, 0.1, "ns") +
        sliderHtml("tcq", "Clock-to-Q (t_cq)", staState.tcq, 0.1, 2.0, 0.05, "ns") +
        sliderHtml("tcombMax", "Tổ hợp chậm nhất (t_comb_max)", staState.tcombMax, 0.5, 15.0, 0.1, "ns") +
        sliderHtml("tcombMin", "Tổ hợp nhanh nhất (t_comb_min)", staState.tcombMin, 0.1, 5.0, 0.05, "ns") +
        sliderHtml("tsu", "Setup Time (t_su)", staState.tsu, 0.1, 1.5, 0.05, "ns") +
        sliderHtml("th", "Hold Time (t_h)", staState.th, 0.05, 1.5, 0.05, "ns") +
        sliderHtml("skew", "Clock Skew (t_skew = clk2 - clk1)", staState.skew, -1.0, 1.5, 0.05, "ns") +
        "  </div>" +
        '  <div>' +
        '    <div class="metrics-grid" id="sta-metrics"></div>' +
        '    <div class="card">' +
        '      <h3 class="card-title">Dạng sóng Timing động (Register-to-Register)</h3>' +
        '      <div class="diagram-frame" id="sta-svg-box"></div>' +
        '      <div id="sta-diagnosis" class="synthesis-note" style="margin-top:14px;"></div>' +
        "    </div>" +
        "  </div>" +
        "</div>";

      var sliders = stage.querySelectorAll("input[type='range']");
      sliders.forEach(function (sl) {
        sl.addEventListener("input", function () {
          var key = sl.getAttribute("data-key");
          staState[key] = parseFloat(sl.value);
          if (staState.tcombMin > staState.tcombMax) {
            staState.tcombMin = staState.tcombMax;
            var minEl = stage.querySelector('input[data-key="tcombMin"]');
            if (minEl) minEl.value = staState.tcombMin;
          }
          updateStaOutputs();
        });
      });

      stage.querySelector("#preset-pass").addEventListener("click", function () {
        Object.assign(staState, { Tclk: 10.0, tcq: 0.4, tcombMax: 5.2, tcombMin: 0.8, tsu: 0.4, th: 0.3, skew: 0.0 });
        renderStaLab();
      });
      stage.querySelector("#preset-setup").addEventListener("click", function () {
        Object.assign(staState, { Tclk: 5.0, tcq: 0.5, tcombMax: 5.5, tcombMin: 0.8, tsu: 0.5, th: 0.2, skew: 0.0 });
        renderStaLab();
      });
      stage.querySelector("#preset-hold").addEventListener("click", function () {
        Object.assign(staState, { Tclk: 10.0, tcq: 0.2, tcombMax: 4.0, tcombMin: 0.15, tsu: 0.4, th: 0.5, skew: 0.6 });
        renderStaLab();
      });

      updateStaOutputs();
    }

    function sliderHtml(key, label, val, min, max, step, unit) {
      return (
        '<div class="slider-row">' +
        '  <div class="slider-head"><strong>' + label + '</strong><span class="slider-val" id="val-' + key + '">' + fmt(val) + " " + unit + "</span></div>" +
        '  <input type="range" data-key="' + key + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '" />' +
        "</div>"
      );
    }

    function updateStaOutputs() {
      Object.keys(staState).forEach(function (k) {
        var el = stage.querySelector("#val-" + k);
        if (el) el.textContent = fmt(staState[k]) + " ns";
      });

      var s = staState;
      var setupSlack = (s.Tclk + s.skew) - (s.tcq + s.tcombMax + s.tsu);
      var holdSlack = (s.tcq + s.tcombMin) - (s.th + s.skew);
      var tMin = Math.max(0.2, s.tcq + s.tcombMax + s.tsu - s.skew);
      var fMax = 1000.0 / tMin;
      var curFreq = 1000.0 / s.Tclk;

      var metricsEl = stage.querySelector("#sta-metrics");
      metricsEl.innerHTML =
        metricCard("Setup Slack", (setupSlack >= 0 ? "+" : "") + fmt(setupSlack) + " ns", setupSlack >= 0 ? "metric-ok" : "metric-err") +
        metricCard("Hold Slack", (holdSlack >= 0 ? "+" : "") + fmt(holdSlack) + " ns", holdSlack >= 0 ? "metric-ok" : "metric-err") +
        metricCard("Chu kỳ T_min", fmt(tMin) + " ns", "metric-cyan") +
        metricCard("Tần số f_max", fmt(fMax, 1) + " MHz", curFreq <= fMax ? "metric-ok" : "metric-err");

      // Draw dynamic SVG waveform
      var maxTime = Math.max(s.Tclk * 1.45, s.tcq + s.tcombMax + s.tsu + 2.5, 12);
      var x0 = 115;
      var xEnd = 780;
      var scale = (xEnd - x0) / maxTime;
      function tx(t) { return x0 + Math.max(0, t) * scale; }

      var halfT = s.Tclk / 2;
      var clk1Path = buildClockWave(x0, xEnd, 0, s.Tclk, halfT, scale, 48, 22);
      var clk2Path = buildClockWave(x0, xEnd, s.skew, s.Tclk, halfT, scale, 108, 82);

      var launchEdge = 0;
      var capEdgeNext = s.Tclk + s.skew;
      var minArr = s.tcq + s.tcombMin;
      var maxArr = s.tcq + s.tcombMax;

      var xMinArr = tx(minArr);
      var xMaxArr = tx(maxArr);
      var xCapNext = tx(capEdgeNext);
      var xSuStart = tx(capEdgeNext - s.tsu);
      var xHoldEnd = tx(launchEdge + s.skew + s.th);
      var xSkewEdge = tx(launchEdge + s.skew);

      var svg =
        '<svg viewBox="0 0 820 265" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="0" y="0" width="820" height="265" rx="8" fill="var(--svg-bg)"/>' +
        '<text x="15" y="40" fill="var(--svg-cyan)" font-size="11.5" font-family="var(--font-mono)">Launch CLK1</text>' +
        '<path d="' + clk1Path + '" fill="none" stroke="var(--svg-cyan)" stroke-width="2"/>' +
        '<text x="15" y="100" fill="var(--svg-amber)" font-size="11.5" font-family="var(--font-mono)">Capture CLK2</text>' +
        '<path d="' + clk2Path + '" fill="none" stroke="var(--svg-amber)" stroke-width="2"/>' +
        '<line x1="' + tx(0) + '" y1="18" x2="' + tx(0) + '" y2="232" stroke="var(--svg-cyan)" stroke-dasharray="4 3" stroke-width="1.3"/>' +
        '<line x1="' + xCapNext + '" y1="74" x2="' + xCapNext + '" y2="232" stroke="var(--svg-amber)" stroke-dasharray="4 3" stroke-width="1.3"/>' +
        '<text x="15" y="162" fill="var(--svg-text)" font-size="11.5" font-family="var(--font-mono)">Data @ FF2.D</text>' +
        '<rect x="' + x0 + '" y="142" width="' + Math.max(4, xMinArr - x0) + '" height="30" fill="var(--svg-box-alt)" stroke="var(--svg-stroke)"/>' +
        '<rect x="' + xMinArr + '" y="142" width="' + Math.max(4, xMaxArr - xMinArr) + '" height="30" fill="rgba(245,158,11,0.28)" stroke="var(--svg-amber)" stroke-width="1.5"/>' +
        '<text x="' + ((xMinArr + xMaxArr) / 2) + '" y="161" text-anchor="middle" fill="var(--svg-amber)" font-size="10.5" font-family="var(--font-mono)">Đang chuyển</text>' +
        '<rect x="' + xMaxArr + '" y="142" width="' + Math.max(4, xEnd - xMaxArr) + '" height="30" fill="rgba(16,185,129,0.18)" stroke="var(--svg-accent)" stroke-width="1.5"/>' +
        '<text x="' + Math.min(xEnd - 45, xMaxArr + 52) + '" y="161" text-anchor="middle" fill="var(--svg-accent)" font-size="10.5" font-family="var(--font-mono)">Ổn định mới</text>' +
        // Hold window around cycle 0 Capture edge
        '<rect x="' + xSkewEdge + '" y="186" width="' + Math.max(4, xHoldEnd - xSkewEdge) + '" height="22" fill="' + (holdSlack >= 0 ? "rgba(16,185,129,0.25)" : "rgba(244,63,94,0.35)") + '" stroke="' + (holdSlack >= 0 ? "var(--svg-accent)" : "var(--svg-danger)") + '"/>' +
        '<text x="' + ((xSkewEdge + xHoldEnd) / 2) + '" y="201" text-anchor="middle" fill="var(--svg-text)" font-size="10" font-family="var(--font-mono)">t_h</text>' +
        // Setup window before next Capture edge
        '<rect x="' + xSuStart + '" y="186" width="' + Math.max(4, xCapNext - xSuStart) + '" height="22" fill="' + (setupSlack >= 0 ? "rgba(56,189,248,0.25)" : "rgba(244,63,94,0.35)") + '" stroke="' + (setupSlack >= 0 ? "var(--svg-cyan)" : "var(--svg-danger)") + '"/>' +
        '<text x="' + ((xSuStart + xCapNext) / 2) + '" y="201" text-anchor="middle" fill="var(--svg-text)" font-size="10" font-family="var(--font-mono)">t_su</text>' +
        '<text x="' + x0 + '" y="248" fill="var(--svg-muted)" font-size="10.5" font-family="var(--font-mono)">t=0ns</text>' +
        '<text x="' + xCapNext + '" y="248" text-anchor="middle" fill="var(--svg-amber)" font-size="10.5" font-family="var(--font-mono)">Capture (' + fmt(capEdgeNext) + 'ns)</text>' +
        "</svg>";

      stage.querySelector("#sta-svg-box").innerHTML = svg;

      var diag = [];
      if (setupSlack >= 0 && holdSlack >= 0) {
        diag.push('<strong style="color:var(--accent)">TRẠNG THÁI: ĐẠT CHUẨN TIMING (PASS)</strong> — Chu kỳ hiện tại ' + fmt(s.Tclk) + " ns (" + fmt(curFreq, 1) + " MHz) nằm trong giới hạn cho phép f_max = " + fmt(fMax, 1) + " MHz.");
      }
      if (setupSlack < 0) {
        diag.push('<strong style="color:var(--danger)">CẢNH BÁO SETUP VIOLATION (' + fmt(setupSlack) + " ns):</strong> Dữ liệu đến trễ hơn cửa sổ Setup! <em>Cách sửa:</em> Tăng T_clk lên tối thiểu <strong>" + fmt(tMin) + " ns</strong> (hạ xung nhịp xuống dưới " + fmt(fMax, 1) + " MHz) hoặc chèn tầng Pipeline giảm t_comb_max.");
      }
      if (holdSlack < 0) {
        diag.push('<strong style="color:var(--danger)">CẢNH BÁO HOLD VIOLATION (' + fmt(holdSlack) + " ns):</strong> Dữ liệu mới từ FF1 chạy quá nhanh, đè mất dữ liệu cũ trước khi FF2 chốt xong! <strong>Lưu ý sống còn:</strong> Thử kéo thanh T_clk lên 20 ns mà xem — Hold Slack VẪN KHÔNG ĐỔI! Bắt buộc phải tăng t_comb_min (chèn delay buffer) hoặc giảm Clock Skew.");
      }
      stage.querySelector("#sta-diagnosis").innerHTML = diag.join("<br/>");
    }

    function buildClockWave(xStart, xEnd, offsetNs, period, halfT, scale, yLow, yHigh) {
      var d = "M " + xStart + " " + yLow;
      for (var t = offsetNs - period; t * scale + xStart < xEnd; t += period) {
        var xr = xStart + t * scale;
        var xf = xStart + (t + halfT) * scale;
        if (xr > xStart && xr < xEnd) d += " L " + xr + " " + yLow + " L " + xr + " " + yHigh;
        if (xf > xStart && xf < xEnd) d += " L " + xf + " " + yHigh + " L " + xf + " " + yLow;
      }
      d += " L " + xEnd + " " + yLow;
      return d;
    }

    function metricCard(label, val, cls) {
      return '<div class="metric-card"><div class="metric-label">' + label + '</div><div class="metric-value ' + cls + '">' + val + "</div></div>";
    }

    // =========================================================================
    // LAB 2: 2's Complement, Verilog Literals & Signed Overflow
    // =========================================================================
    function renderTwosLab() {
      var w = twosState.width;
      var bits = twosState.bits.slice(0, w);
      var unsignedVal = 0;
      for (var i = 0; i < w; i++) unsignedVal = (unsignedVal << 1) | bits[i];
      var signBit = bits[0];
      var signedVal = signBit ? unsignedVal - (1 << w) : unsignedVal;
      var binStr = bits.join("");
      var hexDigits = Math.ceil(w / 4);
      var hexStr = unsignedVal.toString(16).toUpperCase().padStart(hexDigits, "0");

      var bitButtons = bits
        .map(function (b, idx) {
          var bitPos = w - 1 - idx;
          var label = bitPos === w - 1 ? "b" + bitPos + " (Sign)" : "b" + bitPos;
          return (
            '<button class="bit-btn ' + (b ? "one" : "") + '" data-bit-idx="' + idx + '">' +
            '  <span class="bit-btn-idx">' + label + "</span>" +
            '  <span class="bit-btn-val">' + b + "</span>" +
            "</button>"
          );
        })
        .join("");

      var minSigned = -(1 << (w - 1));
      var maxSigned = (1 << (w - 1)) - 1;
      var bVal = Math.max(minSigned, Math.min(maxSigned, twosState.addB));
      var sumSigned = signedVal + bVal;
      var ovf = sumSigned < minSigned || sumSigned > maxSigned;
      var mask = (1 << w) - 1;
      var aRaw = unsignedVal;
      var bRaw = bVal < 0 ? (1 << w) + bVal : bVal;
      var fullUnsignedSum = aRaw + bRaw;
      var hwSumRaw = fullUnsignedSum & mask;
      var carryOut = (fullUnsignedSum >> w) & 1;
      var hwSignedResult = hwSumRaw & (1 << (w - 1)) ? hwSumRaw - (1 << w) : hwSumRaw;

      stage.innerHTML =
        '<div class="card">' +
        '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
        '    <h3 class="card-title" style="margin:0;">Biểu diễn Số Nhị phân &amp; Hằng số Verilog (Click từng bit để đảo 0/1)</h3>' +
        '    <div style="display:flex;gap:8px;">' +
        '      <button class="btn btn-sm ' + (w === 4 ? "btn-primary" : "") + '" data-set-width="4">4-bit</button>' +
        '      <button class="btn btn-sm ' + (w === 8 ? "btn-primary" : "") + '" data-set-width="8">8-bit</button>' +
        "    </div>" +
        "  </div>" +
        '  <div class="bit-row">' + bitButtons + "</div>" +
        '  <div class="metrics-grid">' +
        metricCard("Unsigned (Không dấu)", String(unsignedVal), "metric-cyan") +
        metricCard("Signed (Bù 2)", String(signedVal), signedVal < 0 ? "metric-err" : "metric-ok") +
        metricCard("Hexadecimal", "0x" + hexStr, "metric-cyan") +
        metricCard("Verilog Signed Literal", (signedVal < 0 ? "-" : "") + w + "'sd" + Math.abs(signedVal), "metric-ok") +
        "  </div>" +
        '  <div class="formula-box">Cú pháp khai báo chuẩn Verilog: ' + w + "'b" + binStr + " &nbsp;|&nbsp; " + w + "'h" + hexStr + " &nbsp;|&nbsp; " + w + "'d" + unsignedVal + "</div>" +
        "</div>" +
        '<div class="card">' +
        '  <h3 class="card-title">Thí nghiệm Bộ cộng Bù 2: Phân biệt Carry-out và Signed Overflow</h3>' +
        '  <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:14px;">' +
        "    <span><strong>Toán hạng A:</strong> <code>" + signedVal + "</code> (" + w + "'b" + binStr + ")</span>" +
        '    <label><strong>Toán hạng B (' + minSigned + " đến " + maxSigned + '):</strong> <input id="add-b-input" type="number" min="' + minSigned + '" max="' + maxSigned + '" value="' + bVal + '" style="width:90px;padding:6px 8px;border-radius:6px;border:1px solid var(--border);background:var(--bg-elevated);color:var(--text);font-family:var(--font-mono);"/></label>' +
        "  </div>" +
        '  <div class="metrics-grid">' +
        metricCard("Kết quả phần cứng " + w + "-bit", hwSignedResult + " (" + w + "'b" + hwSumRaw.toString(2).padStart(w, "0") + ")", ovf ? "metric-err" : "metric-ok") +
        metricCard("Cờ Carry-out (Cout)", String(carryOut), "metric-cyan") +
        metricCard("Cờ Tràn Có dấu (V)", ovf ? "1 (TRÀN SỐ!)" : "0 (An toàn)", ovf ? "metric-err" : "metric-ok") +
        metricCard("Tổng toán học thật", String(sumSigned), "metric-cyan") +
        "  </div>" +
        '  <div class="synthesis-note">Kiểm tra trong Verilog: <code>assign overflow = (a[' + (w - 1) + '] == b[' + (w - 1) + ']) && (sum[' + (w - 1) + '] != a[' + (w - 1) + ']);</code> &mdash; Chú ý trường hợp <code>Carry-out = 1</code> nhưng <code>V = 0</code> (ví dụ -1 + 2 = +1) hoàn toàn KHÔNG bị tràn số có dấu!</div>' +
        "</div>";

      stage.querySelectorAll(".bit-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = parseInt(btn.getAttribute("data-bit-idx"), 10);
          twosState.bits[idx] = twosState.bits[idx] ? 0 : 1;
          renderTwosLab();
        });
      });
      stage.querySelectorAll("[data-set-width]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          twosState.width = parseInt(btn.getAttribute("data-set-width"), 10);
          if (twosState.width === 4) {
            twosState.bits = [0, 1, 1, 0, 0, 0, 0, 0];
            twosState.addB = 4;
          } else {
            twosState.bits = [0, 1, 0, 1, 0, 0, 0, 0];
            twosState.addB = 70;
          }
          renderTwosLab();
        });
      });
      stage.querySelector("#add-b-input").addEventListener("input", function (e) {
        var v = parseInt(e.target.value, 10);
        if (!isNaN(v)) {
          twosState.addB = v;
          renderTwosLab();
        }
      });
    }

    // =========================================================================
    // LAB 3: Blocking (=) vs Non-Blocking (<=) Shift Register Simulator
    // =========================================================================
    function renderNbaLab() {
      var rows = nbaState.history
        .slice(-8)
        .reverse()
        .map(function (h) {
          return (
            "<tr><td>Chu kỳ " + h.cycle + "</td><td><code>" + h.dIn + "</code></td>" +
            '<td><span style="color:var(--danger);font-family:var(--font-mono);">' + h.ba.join(" | ") + "</span></td>" +
            '<td><span style="color:var(--accent);font-family:var(--font-mono);">' + h.nba.join(" | ") + "</span></td></tr>"
          );
        })
        .join("");

      stage.innerHTML =
        '<div class="card">' +
        '  <h3 class="card-title">Bộ mô phỏng Hàng đợi Sự kiện Verilog: Thanh ghi dịch 3 tầng</h3>' +
        '  <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">' +
        '    <button class="btn" id="nba-toggle-din">Đầu vào <strong>d_in = ' + nbaState.dIn + "</strong> (Click để đổi)</button>" +
        '    <button class="btn btn-primary" id="nba-step-clk">Kích cạnh lên Clock (posedge clk) &bull; Chu kỳ: ' + nbaState.cycle + "</button>" +
        '    <button class="btn" id="nba-reset">Reset (rst_n = 0)</button>' +
        "  </div>" +
        '  <div class="code-compare-grid">' +
        '    <div class="card" style="margin:0;border-top:3px solid var(--danger);">' +
        '      <h4 style="margin:0 0 8px;color:var(--danger);">Dùng Blocking (=) trong always @(posedge clk)</h4>' +
        '      <div style="font-family:var(--font-mono);font-size:0.82rem;color:var(--muted);">q1 = d_in; q2 = q1; q3 = q2;</div>' +
        '      <div class="sim-reg-row">' +
        regBox("q1", nbaState.ba[0], "var(--danger)") +
        regBox("q2", nbaState.ba[1], "var(--danger)") +
        regBox("q3", nbaState.ba[2], "var(--danger)") +
        "      </div>" +
        '      <div style="font-size:0.86rem;color:var(--text-soft);">Cập nhật tuần tự ngay ở Active Region &rarr; Cả 3 thanh ghi sụp đổ thành giá trị <code>d_in</code> chỉ trong 1 nhịp!</div>' +
        "    </div>" +
        '    <div class="card" style="margin:0;border-top:3px solid var(--accent);">' +
        '      <h4 style="margin:0 0 8px;color:var(--accent);">Dùng Non-Blocking (&lt;=) chuẩn Clifford Cummings</h4>' +
        '      <div style="font-family:var(--font-mono);font-size:0.82rem;color:var(--muted);">q1 &lt;= d_in; q2 &lt;= q1; q3 &lt;= q2;</div>' +
        '      <div class="sim-reg-row">' +
        regBox("q1", nbaState.nba[0], "var(--accent)") +
        regBox("q2", nbaState.nba[1], "var(--accent)") +
        regBox("q3", nbaState.nba[2], "var(--accent)") +
        "      </div>" +
        '      <div style="font-size:0.86rem;color:var(--text-soft);">Đọc vế phải trước ở Active Region rồi mới ghi vế trái ở NBA Region &rarr; Dịch chính xác từng tầng qua 3 nhịp!</div>' +
        "    </div>" +
        "  </div>" +
        '  <div class="ic-table-wrap" style="margin-top:16px;">' +
        '    <table class="ic-table"><thead><tr><th>Thời điểm</th><th>d_in lúc kích</th><th>Blocking (=): q1 | q2 | q3</th><th>Non-Blocking (&lt;=): q1 | q2 | q3</th></tr></thead>' +
        "    <tbody>" + (rows || '<tr><td colspan="4" style="text-align:center;color:var(--muted);">Bấm "Kích cạnh lên Clock" để quan sát quá trình dịch bit từng chu kỳ!</td></tr>') + "</tbody></table>" +
        "  </div>" +
        "</div>";

      stage.querySelector("#nba-toggle-din").addEventListener("click", function () {
        nbaState.dIn = nbaState.dIn ? 0 : 1;
        renderNbaLab();
      });

      stage.querySelector("#nba-step-clk").addEventListener("click", function () {
        nbaState.cycle += 1;
        var d = nbaState.dIn;
        // Blocking (=): q1 = d; q2 = q1; q3 = q2;
        var b1 = d;
        var b2 = b1;
        var b3 = b2;
        nbaState.ba = [b1, b2, b3];

        // Non-blocking (<=): read RHS first, then update simultaneously
        var prev = nbaState.nba;
        nbaState.nba = [d, prev[0], prev[1]];

        nbaState.history.push({
          cycle: nbaState.cycle,
          dIn: d,
          ba: nbaState.ba.slice(),
          nba: nbaState.nba.slice()
        });
        renderNbaLab();
      });

      stage.querySelector("#nba-reset").addEventListener("click", function () {
        nbaState.cycle = 0;
        nbaState.ba = [0, 0, 0];
        nbaState.nba = [0, 0, 0];
        nbaState.history = [];
        renderNbaLab();
      });
    }

    function regBox(name, val, color) {
      return '<div class="reg-box"><div class="reg-box-name">' + name + '</div><div class="reg-box-val" style="color:' + color + ';">' + val + "</div></div>";
    }

    renderLab();
  };
})();
