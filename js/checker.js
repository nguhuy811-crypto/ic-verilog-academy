window.ICAcademy = window.ICAcademy || {};

(function () {
  function stripComments(code) {
    return code
      .replace(/\/\*[\s\S]*?\*\//g, " ")
      .replace(/\/\/[^\n]*/g, " ");
  }

  function countMatches(str, regex) {
    var m = str.match(regex);
    return m ? m.length : 0;
  }

  function extractAlwaysBlocks(clean) {
    var blocks = [];
    var headerRe = /\balways\s*@\s*\(([^)]*)\)/g;
    var m;
    while ((m = headerRe.exec(clean)) !== null) {
      var sens = m[1].trim();
      var type = "manual";
      if (/\b(?:posedge|negedge)\b/.test(sens)) {
        type = "seq";
      } else if (/^\*$/.test(sens)) {
        type = "comb";
      }

      var pos = headerRe.lastIndex;
      var rest = clean.slice(pos);
      var bodyEnd = pos + rest.length;
      var beginMatch = /^\s*\bbegin\b/.exec(rest);

      if (beginMatch) {
        var idx = pos + beginMatch[0].length;
        var depth = 1;
        var tokRe = /\b(begin|end)\b/g;
        tokRe.lastIndex = idx;
        var tm;
        while ((tm = tokRe.exec(clean)) !== null) {
          if (tm[1] === "begin") depth += 1;
          else depth -= 1;
          if (depth === 0) {
            bodyEnd = tokRe.lastIndex;
            break;
          }
        }
      } else {
        var nextBoundary = rest.search(/\balways\b|\bassign\b|\bendmodule\b/);
        if (nextBoundary !== -1) {
          bodyEnd = pos + nextBoundary;
        }
      }

      blocks.push({
        type: type,
        sens: sens,
        body: clean.slice(pos, bodyEnd)
      });
    }
    return blocks;
  }

  function hasBlockingAssign(body) {
    var tmp = body
      .replace(/===|!==|<=|>=|==|!=/g, " ")
      .replace(/\b(?:parameter|localparam|genvar|integer)\b[^;]*;/g, " ")
      .replace(/\bfor\s*\([^)]*\)/g, " ");
    return /=/.test(tmp);
  }

  function hasNonBlockingAssign(body) {
    // Exclude comparison `<=` inside `if (...)` / ternary condition by stripping condition headers first
    var tmp = body.replace(/\b(?:if|else\s+if|while|for)\s*\([^)]*\)/g, " ");
    return /<=/.test(tmp);
  }

  function hasDefaultAssignAtStart(body) {
    var idxBranch = body.search(/\b(?:if|case[xz]?)\b/);
    if (idxBranch === -1) return false;
    var prefix = body.slice(0, idxBranch).replace(/^\s*(?:begin(?:\s*:\s*\w+)?)?\s*/, "");
    return /=/.test(prefix);
  }

  window.ICAcademy.checkVerilogCode = function checkVerilogCode(userCode, rules) {
    var checks = [];
    var r = rules || {};
    var raw = (userCode || "").trim();

    if (!raw || raw.length < 15) {
      return {
        passed: false,
        score: 0,
        maxScore: 5,
        checks: [
          {
            status: "fail",
            message: "Em chưa viết code Verilog hoặc code quá ngắn. Hãy hoàn thành phần // TODO: rồi bấm chấm lại nhé!"
          }
        ]
      };
    }

    if (/\/\/\s*TODO/i.test(raw) || /\bTODO\b/.test(raw)) {
      checks.push({
        status: "warn",
        message: "Vẫn còn ghi chú TODO trong code — nhớ xóa TODO sau khi em đã hoàn thành phần mạch đó."
      });
    }

    var clean = stripComments(raw);

    // 1. Module name & endmodule
    if (r.moduleName) {
      var modRe = new RegExp("\\bmodule\\s+" + r.moduleName + "\\b");
      if (modRe.test(clean)) {
        checks.push({
          status: "pass",
          message: "Đúng tên module yêu cầu (`module " + r.moduleName + "`)."
        });
      } else {
        checks.push({
          status: "fail",
          message: "Không tìm thấy `module " + r.moduleName + "` — nhớ giữ nguyên tên module theo đề bài để testbench gọi được."
        });
      }
    } else if (!/\bmodule\s+[a-zA-Z_]\w*\b/.test(clean)) {
      checks.push({
        status: "fail",
        message: "Thiếu khai báo `module <tên_module>`."
      });
    }

    if (/\bendmodule\b/.test(clean)) {
      checks.push({
        status: "pass",
        message: "Đã đóng module đúng chuẩn bằng `endmodule`."
      });
    } else {
      checks.push({
        status: "fail",
        message: "Thiếu từ khóa `endmodule` ở cuối module."
      });
    }

    // 2. Balanced delimiters
    var nBegin = countMatches(clean, /\bbegin\b/g);
    var nEnd = countMatches(clean, /\bend\b/g);
    var nCase = countMatches(clean, /\bcase[xz]?\b/g);
    var nEndcase = countMatches(clean, /\bendcase\b/g);
    var nOpenP = countMatches(clean, /\(/g);
    var nCloseP = countMatches(clean, /\)/g);

    if (nBegin === nEnd && nCase === nEndcase && nOpenP === nCloseP) {
      checks.push({
        status: "pass",
        message: "Cặp khối lệnh (`begin/end`, `case/endcase`, ngoặc đơn) cân đối hợp lệ."
      });
    } else {
      var parts = [];
      if (nBegin !== nEnd) parts.push("begin(" + nBegin + ") != end(" + nEnd + ")");
      if (nCase !== nEndcase) parts.push("case(" + nCase + ") != endcase(" + nEndcase + ")");
      if (nOpenP !== nCloseP) parts.push("'('(" + nOpenP + ") != ')'(" + nCloseP + ")");
      checks.push({
        status: "fail",
        message: "Lỗi cú pháp chưa đóng khối/ngoặc: " + parts.join(", ") + "."
      });
    }

    // 3. Required ports
    if (Array.isArray(r.requiredPorts) && r.requiredPorts.length > 0) {
      var missingPorts = r.requiredPorts.filter(function (p) {
        return !new RegExp("\\b" + p + "\\b").test(clean);
      });
      if (missingPorts.length === 0) {
        checks.push({
          status: "pass",
          message: "Đủ toàn bộ cổng giao tiếp yêu cầu (" + r.requiredPorts.join(", ") + ")."
        });
      } else {
        checks.push({
          status: "fail",
          message: "Thiếu khai báo hoặc chưa dùng tới cổng: " + missingPorts.join(", ") + "."
        });
      }
    }

    // 4. Required constructs / patterns
    if (Array.isArray(r.requiredPatterns)) {
      r.requiredPatterns.forEach(function (item) {
        var re = item.pattern instanceof RegExp ? item.pattern : new RegExp(item.pattern);
        if (re.test(clean)) {
          checks.push({ status: "pass", message: "Đạt yêu cầu logic: " + item.label });
        } else {
          checks.push({ status: "fail", message: "Chưa thấy cấu trúc: " + item.label });
        }
      });
    }

    // 5. Synthesizable checks for RTL lessons
    if (r.forbidInRtl !== false) {
      var badSim = [];
      var noParamHeader = clean.replace(/#\s*\([^)]*\)/g, " ");
      if (/#\s*\d+/.test(noParamHeader)) badSim.push("trễ thời gian (#delay)");
      if (/\binitial\b/.test(clean)) badSim.push("khối `initial`");
      if (/\$display\b|\$monitor\b|\$finish\b/.test(clean)) badSim.push("lệnh testbench (`$display`/`$finish`)");
      if (badSim.length > 0) {
        checks.push({
          status: "fail",
          message: "Lỗi tổng hợp RTL: Không được dùng " + badSim.join(", ") + " bên trong file thiết kế chip!"
        });
      } else {
        checks.push({
          status: "pass",
          message: "Code sạch chuẩn Synthesizable RTL (không dính lệnh Testbench `#delay` hay `initial`)."
        });
      }
    }

    // 6. Clifford Cummings Always-block Linter
    var blocks = extractAlwaysBlocks(clean);
    var seqCount = 0;
    var combCount = 0;

    blocks.forEach(function (blk) {
      if (blk.type === "seq") {
        seqCount += 1;
        if (hasBlockingAssign(blk.body)) {
          checks.push({
            status: "fail",
            message: "VI PHẠM LUẬT CLIFFORD CUMMINGS: Phát hiện phép gán Blocking (`=`) bên trong `always @(" + blk.sens + ")`! Mạch tuần tự Flip-Flop bắt buộc dùng Non-Blocking (`<=`)."
          });
        } else {
          checks.push({
            status: "pass",
            message: "Khối tuần tự `always @(" + blk.sens + ")` dùng đúng phép gán Non-Blocking (`<=`)."
          });
        }
      } else if (blk.type === "comb") {
        combCount += 1;
        if (hasNonBlockingAssign(blk.body)) {
          checks.push({
            status: "fail",
            message: "VI PHẠM LUẬT CLIFFORD CUMMINGS: Không dùng Non-Blocking (`<=`) bên trong mạch tổ hợp `always @(*)`; hãy dùng Blocking (`=`)!"
          });
        }
        if (r.forbidLatch !== false) {
          var hasCase = /\bcase[xz]?\b/.test(blk.body);
          var hasDefault = /\bdefault\b/.test(blk.body);
          var hasIf = /\bif\b/.test(blk.body);
          var hasElse = /\belse\b/.test(blk.body);
          var hasPreDefault = hasDefaultAssignAtStart(blk.body);

          if (hasCase && !hasDefault && !hasPreDefault) {
            checks.push({
              status: "fail",
              message: "NGUY CƠ UNINTENDED LATCH: Lệnh `case` trong `always @(*)` bị thiếu nhánh `default:` (hoặc thiếu gán giá trị mặc định đầu khối)!"
            });
          } else if (hasIf && !hasElse && !hasPreDefault) {
            checks.push({
              status: "fail",
              message: "NGUY CƠ UNINTENDED LATCH: Lệnh `if` trong `always @(*)` bị thiếu nhánh `else` hoặc thiếu gán giá trị mặc định ngay đầu khối!"
            });
          } else {
            checks.push({
              status: "pass",
              message: "Khối tổ hợp `always @(*)` gán đủ nhánh, không bị sinh Latch ngoài ý muốn."
            });
          }
        }
      } else {
        checks.push({
          status: "warn",
          message: "Phát hiện `always @(" + blk.sens + ")` kiểu cũ (dễ sót tín hiệu gây Simulation-Synthesis Mismatch). Nên viết `always @(*)` cho mạch tổ hợp hoặc thêm `posedge clk` cho Flip-Flop!"
        });
      }
    });

    if (r.expectSequential && seqCount === 0) {
      checks.push({
        status: "fail",
        message: "Bài này yêu cầu mạch tuần tự có Flip-Flop (`always @(posedge clk ...)`), nhưng chưa thấy khối tuần tự nào."
      });
    }
    if (r.expectCombinational && combCount === 0 && !/\bassign\b/.test(clean)) {
      checks.push({
        status: "fail",
        message: "Bài này yêu cầu mạch tổ hợp (`assign` hoặc `always @(*)`)."
      });
    }

    var passCnt = checks.filter(function (c) { return c.status === "pass"; }).length;
    var failCnt = checks.filter(function (c) { return c.status === "fail"; }).length;
    var total = checks.length || 1;

    return {
      passed: failCnt === 0 && passCnt > 0,
      score: passCnt,
      maxScore: total,
      checks: checks
    };
  };
})();
