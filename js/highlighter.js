window.ICAcademy = window.ICAcademy || {};

(function () {
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Single-pass Verilog tokenizer (matches raw text, escapes each slice/token safely)
  var TOKEN_REGEX =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*")|(`[a-zA-Z_][a-zA-Z0-9_]*)|(\$[a-zA-Z_][a-zA-Z0-9_]*)|(\b\d+\s*'\s*[sS]?[bBdDhHoO][0-9a-fA-FxXzZ_]+\b|\b\d+(?:\.\d+)?\b)|(\b(?:module|endmodule|always|posedge|negedge|assign|begin|end|if|else|case|casex|casez|endcase|default|for|while|forever|generate|endgenerate|parameter|localparam|function|endfunction|task|endtask|initial)\b)|(\b(?:input|output|inout|wire|reg|integer|genvar|signed)\b)|(<=|>=|===|!==|==|!=|&&|\|\||<<|>>)/g;

  window.ICAcademy.escapeHtml = escapeHtml;

  window.ICAcademy.highlightVerilog = function highlightVerilog(code) {
    if (!code) return "";
    TOKEN_REGEX.lastIndex = 0;
    var out = "";
    var lastIdx = 0;
    var m;

    while ((m = TOKEN_REGEX.exec(code)) !== null) {
      if (m.index > lastIdx) {
        out += escapeHtml(code.slice(lastIdx, m.index));
      }

      var cls = "";
      if (m[1]) cls = "tok-comment";
      else if (m[2]) cls = "tok-str";
      else if (m[3]) cls = "tok-dir";
      else if (m[4]) cls = "tok-sys";
      else if (m[5]) cls = "tok-num";
      else if (m[6]) cls = "tok-kw";
      else if (m[7]) cls = "tok-type";
      else if (m[8]) cls = "tok-op";

      out += '<span class="' + cls + '">' + escapeHtml(m[0]) + "</span>";
      lastIdx = TOKEN_REGEX.lastIndex;
    }

    if (lastIdx < code.length) {
      out += escapeHtml(code.slice(lastIdx));
    }
    return out;
  };
})();
