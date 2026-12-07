window.ICAcademy = window.ICAcademy || {};

(function () {
  function svgWrap(w, h, body) {
    return (
      '<svg viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ phần cứng">' +
      "<defs>" +
      '<marker id="arr-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-cyan)"/></marker>' +
      '<marker id="arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-accent)"/></marker>' +
      '<marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-amber)"/></marker>' +
      '<marker id="arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-danger)"/></marker>' +
      '<marker id="arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-muted)"/></marker>' +
      "</defs>" +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" rx="10" fill="var(--svg-bg)"/>' +
      body +
      "</svg>"
    );
  }

  function box(x, y, w, h, title, sub, strokeColor) {
    var sc = strokeColor || "var(--svg-stroke)";
    var t = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="var(--svg-box)" stroke="' + sc + '" stroke-width="1.8"/>';
    if (sub) {
      t += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 - 4) + '" text-anchor="middle" fill="var(--svg-text)" font-size="12.5" font-weight="700" font-family="var(--font-sans)">' + title + "</text>";
      t += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 13) + '" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5" font-family="var(--font-mono)">' + sub + "</text>";
    } else {
      t += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 4) + '" text-anchor="middle" fill="var(--svg-text)" font-size="12.5" font-weight="700" font-family="var(--font-sans)">' + title + "</text>";
    }
    return t;
  }

  function arrow(x1, y1, x2, y2, color, marker) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (color || "var(--svg-cyan)") + '" stroke-width="2" marker-end="url(#' + (marker || "arr-cyan") + ')"/>';
  }

  function txt(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" fill="' + (color || "var(--svg-text)") + '" font-size="' + (size || 11) + '" font-family="var(--font-mono)">' + s + "</text>";
  }

  var DIAGRAMS = {
    "asic-flow": function () {
      var b = "";
      b += '<rect x="18" y="20" width="465" height="236" rx="10" fill="none" stroke="var(--svg-accent)" stroke-dasharray="6 4" stroke-width="1.5"/>';
      b += txt(250, 40, "FRONT-END (Trọng tâm khóa học RTL & Verification)", "var(--svg-accent)", 12);
      b += '<rect x="500" y="20" width="302" height="236" rx="10" fill="none" stroke="var(--svg-amber)" stroke-dasharray="6 4" stroke-width="1.5"/>';
      b += txt(651, 40, "BACK-END (Physical Design & Sign-off)", "var(--svg-amber)", 12);

      b += box(34, 66, 130, 58, "1. Đặc tả Chip", "Architecture Spec", "var(--svg-cyan)");
      b += box(190, 66, 130, 58, "2. Thiết kế RTL", "Verilog / SV", "var(--svg-accent)");
      b += box(342, 66, 126, 58, "3. Kiểm chứng", "Testbench / UVM", "var(--svg-cyan)");
      b += box(190, 168, 130, 58, "4. Tổng hợp", "Synthesis + SDC", "var(--svg-accent)");
      b += box(342, 168, 126, 58, "Gate Netlist", "Standard Cells", "var(--svg-stroke)");

      b += box(518, 66, 126, 58, "5. Floorplan", "Place & Route", "var(--svg-amber)");
      b += box(662, 66, 124, 58, "6. CTS & STA", "Clock Tree / Timing", "var(--svg-amber)");
      b += box(518, 168, 126, 58, "7. DRC / LVS", "Physical Verify", "var(--svg-amber)");
      b += box(662, 168, 124, 58, "8. GDSII", "Tape-out Foundry", "var(--svg-danger)");

      b += arrow(164, 95, 188, 95, "var(--svg-cyan)", "arr-cyan");
      b += arrow(320, 95, 340, 95, "var(--svg-accent)", "arr-accent");
      b += arrow(255, 124, 255, 166, "var(--svg-accent)", "arr-accent");
      b += arrow(320, 197, 340, 197, "var(--svg-cyan)", "arr-cyan");
      b += arrow(468, 197, 508, 197, "var(--svg-amber)", "arr-amber");
      b += '<path d="M 468 197 L 492 197 L 492 95 L 516 95" fill="none" stroke="var(--svg-amber)" stroke-width="2" marker-end="url(#arr-amber)"/>';
      b += arrow(644, 95, 660, 95, "var(--svg-amber)", "arr-amber");
      b += '<path d="M 724 124 L 724 146 L 581 146 L 581 166" fill="none" stroke="var(--svg-amber)" stroke-width="2" marker-end="url(#arr-amber)"/>';
      b += arrow(644, 197, 660, 197, "var(--svg-danger)", "arr-danger");
      return svgWrap(820, 274, b);
    },

    "cmos-nand": function () {
      var b = "";
      b += txt(410, 28, "CỔNG NAND2 CMOS (4 Transistor) — Pull-Up PMOS Song Song / Pull-Down NMOS Nối Tiếp", "var(--svg-cyan)", 12.5);
      b += '<line x1="160" y1="54" x2="430" y2="54" stroke="var(--svg-danger)" stroke-width="3"/>';
      b += txt(130, 58, "VDD (1)", "var(--svg-danger)", 12);
      // PMOS left & right
      b += '<line x1="230" y1="54" x2="230" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>';
      b += '<line x1="360" y1="54" x2="360" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>';
      b += box(190, 85, 80, 38, "PMOS A", "On khi A=0", "var(--svg-amber)");
      b += box(320, 85, 80, 38, "PMOS B", "On khi B=0", "var(--svg-amber)");
      b += '<path d="M 230 123 L 230 142 L 360 142 L 360 123" fill="none" stroke="var(--svg-stroke)" stroke-width="2"/>';
      b += '<line x1="295" y1="142" x2="470" y2="142" stroke="var(--svg-accent)" stroke-width="2.5" marker-end="url(#arr-accent)"/>';
      b += txt(535, 146, "Y = ~(A & B)", "var(--svg-accent)", 13);
      // NMOS stack
      b += '<line x1="295" y1="142" x2="295" y2="165" stroke="var(--svg-stroke)" stroke-width="2"/>';
      b += box(250, 165, 90, 34, "NMOS A", "On khi A=1", "var(--svg-cyan)");
      b += '<line x1="295" y1="199" x2="295" y2="213" stroke="var(--svg-stroke)" stroke-width="2"/>';
      b += box(250, 213, 90, 34, "NMOS B", "On khi B=1", "var(--svg-cyan)");
      b += '<line x1="295" y1="247" x2="295" y2="262" stroke="var(--svg-stroke)" stroke-width="2"/>';
      b += '<line x1="255" y1="262" x2="335" y2="262" stroke="var(--svg-muted)" stroke-width="3"/>';
      b += txt(365, 266, "GND (0)", "var(--svg-muted)", 12);

      b += box(555, 62, 235, 68, "Pull-Up Network (PMOS)", "Dẫn mạnh mức 1 • Mắc song song", "var(--svg-amber)");
      b += box(555, 174, 235, 68, "Pull-Down Network (NMOS)", "Dẫn mạnh mức 0 • Mắc nối tiếp", "var(--svg-cyan)");
      return svgWrap(820, 282, b);
    },

    "comb-alu": function () {
      var b = "";
      b += box(30, 55, 100, 44, "Toán hạng A", "[W-1:0]", "var(--svg-cyan)");
      b += box(30, 145, 100, 44, "Toán hạng B", "[W-1:0]", "var(--svg-cyan)");
      b += box(215, 34, 175, 44, "Bộ Cộng / Trừ", "a + (~b) + is_sub", "var(--svg-accent)");
      b += box(215, 94, 175, 42, "Logic AND / OR", "a & b | a | b", "var(--svg-stroke)");
      b += box(215, 152, 175, 42, "Logic XOR / Shift", "a ^ b | a << b", "var(--svg-stroke)");
      b += '<polygon points="480,32 565,64 565,172 480,204" fill="var(--svg-box-alt)" stroke="var(--svg-amber)" stroke-width="2"/>';
      b += txt(522, 115, "MUX", "var(--svg-amber)", 13);
      b += txt(522, 134, "alu_op", "var(--svg-muted)", 11);
      b += box(640, 96, 145, 46, "result [W-1:0]", "Critical Path = t_pd", "var(--svg-accent)");

      b += arrow(130, 77, 213, 56, "var(--svg-cyan)", "arr-cyan");
      b += arrow(130, 77, 213, 115, "var(--svg-cyan)", "arr-cyan");
      b += arrow(130, 167, 213, 62, "var(--svg-cyan)", "arr-cyan");
      b += arrow(130, 167, 213, 173, "var(--svg-cyan)", "arr-cyan");
      b += arrow(390, 56, 478, 66, "var(--svg-accent)", "arr-accent");
      b += arrow(390, 115, 478, 118, "var(--svg-muted)", "arr-muted");
      b += arrow(390, 173, 478, 170, "var(--svg-muted)", "arr-muted");
      b += arrow(565, 119, 638, 119, "var(--svg-accent)", "arr-accent");
      b += arrow(522, 240, 522, 190, "var(--svg-amber)", "arr-amber");
      b += txt(522, 255, "alu_op [2:0] (Select)", "var(--svg-amber)", 11.5);
      return svgWrap(820, 270, b);
    },

    "timing-dff": function () {
      var b = "";
      b += box(38, 52, 118, 86, "Launch FF1", "Clock-to-Q: t_cq", "var(--svg-cyan)");
      b += box(235, 52, 210, 86, "Combinational Logic", "t_cd (min) ... t_pd (max)", "var(--svg-amber)");
      b += box(525, 52, 122, 86, "Capture FF2", "Setup t_su | Hold t_h", "var(--svg-accent)");
      b += arrow(156, 95, 233, 95, "var(--svg-cyan)", "arr-cyan");
      b += arrow(445, 95, 523, 95, "var(--svg-amber)", "arr-amber");
      b += arrow(647, 95, 765, 95, "var(--svg-accent)", "arr-accent");
      b += txt(710, 85, "Q2_out", "var(--svg-accent)", 11.5);
      // Clock tree
      b += '<path d="M 35 190 L 97 190 L 97 138" fill="none" stroke="var(--svg-muted)" stroke-width="2" marker-end="url(#arr-muted)"/>';
      b += '<path d="M 97 190 L 586 190 L 586 138" fill="none" stroke="var(--svg-muted)" stroke-width="2" marker-end="url(#arr-muted)"/>';
      b += box(270, 172, 155, 36, "Clock Skew (t_skew)", "t_clk2 - t_clk1", "var(--svg-stroke)");
      b += txt(410, 238, "Setup: t_cq + t_pd + t_su <= T_clk + t_skew   |   Hold: t_cq(min) + t_cd >= t_h + t_skew", "var(--svg-cyan)", 11.5);
      return svgWrap(820, 260, b);
    },

    "verilog-module": function () {
      var b = "";
      b += '<rect x="190" y="30" width="440" height="214" rx="12" fill="var(--svg-box)" stroke="var(--svg-accent)" stroke-width="2"/>';
      b += txt(410, 56, "module my_design #(parameter W = 8)", "var(--svg-accent)", 13);
      b += box(220, 78, 175, 58, "assign (Continuous)", "Vế trái phải là WIRE", "var(--svg-cyan)");
      b += box(425, 78, 175, 58, "always @(*) (Tổ hợp)", "Vế trái phải là REG", "var(--svg-amber)");
      b += box(220, 158, 380, 62, "always @(posedge clk or negedge rst_n)", "Vế trái là REG -> Tổng hợp thành Flip-Flop", "var(--svg-accent)");
      b += arrow(45, 102, 188, 102, "var(--svg-cyan)", "arr-cyan");
      b += txt(112, 92, "input wire", "var(--svg-cyan)", 11.5);
      b += arrow(45, 186, 188, 186, "var(--svg-cyan)", "arr-cyan");
      b += txt(112, 176, "clk, rst_n", "var(--svg-cyan)", 11.5);
      b += arrow(630, 105, 775, 105, "var(--svg-amber)", "arr-amber");
      b += txt(706, 95, "output wire", "var(--svg-amber)", 11.5);
      b += arrow(630, 188, 775, 188, "var(--svg-accent)", "arr-accent");
      b += txt(706, 178, "output reg", "var(--svg-accent)", 11.5);
      return svgWrap(820, 264, b);
    },

    "latch-trap": function () {
      var b = "";
      b += '<rect x="18" y="20" width="380" height="225" rx="10" fill="none" stroke="var(--svg-accent)" stroke-width="1.5"/>';
      b += txt(208, 42, "GÁN ĐỦ NHÁNH (else / default) => MUX TỔ HỢP", "var(--svg-accent)", 12);
      b += box(48, 88, 110, 44, "if (en) y = d", "else y = 0", "var(--svg-accent)");
      b += arrow(158, 110, 226, 110, "var(--svg-accent)", "arr-accent");
      b += box(228, 76, 140, 68, "Pure MUX 2:1", "0 Latch • Sạch STA", "var(--svg-accent)");
      b += txt(208, 190, "Không cần nhớ giá trị cũ -> Không có hồi tiếp!", "var(--svg-muted)", 11);

      b += '<rect x="422" y="20" width="380" height="225" rx="10" fill="none" stroke="var(--svg-danger)" stroke-width="1.5"/>';
      b += txt(612, 42, "THIẾU ELSE / DEFAULT => UNINTENDED LATCH!", "var(--svg-danger)", 12);
      b += box(448, 88, 115, 44, "if (en) y = d", "(Quên else!)", "var(--svg-danger)");
      b += arrow(563, 110, 622, 110, "var(--svg-danger)", "arr-danger");
      b += box(624, 76, 148, 68, "D-LATCH (Chốt)", "Nhạy mức • Dính Glitch", "var(--svg-danger)");
      b += '<path d="M 698 144 L 698 178 L 595 178 L 595 125 L 622 125" fill="none" stroke="var(--svg-danger)" stroke-width="2" marker-end="url(#arr-danger)"/>';
      b += txt(612, 206, "Phải giữ lại y cũ -> Đẻ vòng hồi tiếp tạo Latch!", "var(--svg-danger)", 11);
      return svgWrap(820, 260, b);
    },

    "nba-vs-ba": function () {
      var b = "";
      b += '<rect x="18" y="18" width="784" height="106" rx="8" fill="none" stroke="var(--svg-accent)" stroke-width="1.5"/>';
      b += txt(210, 38, "NON-BLOCKING (<=): q1 <= d; q2 <= q1; q3 <= q2;", "var(--svg-accent)", 12);
      b += box(36, 54, 120, 50, "Input d_in", "Chu kỳ N", "var(--svg-cyan)");
      b += box(220, 54, 120, 50, "DFF q1", "Trễ 1 nhịp", "var(--svg-accent)");
      b += box(404, 54, 120, 50, "DFF q2", "Trễ 2 nhịp", "var(--svg-accent)");
      b += box(588, 54, 120, 50, "DFF q3", "Trễ 3 nhịp", "var(--svg-accent)");
      b += arrow(156, 79, 218, 79, "var(--svg-accent)", "arr-accent");
      b += arrow(340, 79, 402, 79, "var(--svg-accent)", "arr-accent");
      b += arrow(524, 79, 586, 79, "var(--svg-accent)", "arr-accent");

      b += '<rect x="18" y="140" width="784" height="106" rx="8" fill="none" stroke="var(--svg-danger)" stroke-width="1.5"/>';
      b += txt(222, 160, "BLOCKING (=) TRONG DFF: q1 = d; q2 = q1; q3 = q2;", "var(--svg-danger)", 12);
      b += box(36, 176, 120, 50, "Input d_in", "Chu kỳ N", "var(--svg-cyan)");
      b += box(280, 176, 220, 50, "CHỈ CÒN 1 DFF (q1=q2=q3)", "q1, q2 bị gộp biến mất!", "var(--svg-danger)");
      b += arrow(156, 201, 278, 201, "var(--svg-danger)", "arr-danger");
      b += arrow(500, 201, 710, 201, "var(--svg-danger)", "arr-danger");
      b += txt(620, 192, "Ra thẳng q3 trong 1 clk!", "var(--svg-danger)", 11);
      return svgWrap(820, 264, b);
    },

    "reset-arch": function () {
      var b = "";
      b += txt(410, 26, "KIẾN TRÚC RESET SYNCHRONIZER (Async Assert — Sync De-assert) & CLOCK ENABLE", "var(--svg-cyan)", 12);
      b += box(30, 82, 90, 44, "VDD (1'b1)", "Nối cứng", "var(--svg-amber)");
      b += box(175, 74, 140, 60, "Sync FF1", "Clear = ext_rst_n", "var(--svg-cyan)");
      b += box(370, 74, 140, 60, "Sync FF2", "Clear = ext_rst_n", "var(--svg-accent)");
      b += box(585, 74, 200, 60, "Core Registers", "if (!sys_rst_n) ... else if (en)", "var(--svg-accent)");
      b += arrow(120, 104, 173, 104, "var(--svg-amber)", "arr-amber");
      b += arrow(315, 104, 368, 104, "var(--svg-cyan)", "arr-cyan");
      b += arrow(510, 104, 583, 104, "var(--svg-accent)", "arr-accent");
      b += txt(546, 94, "sys_rst_n", "var(--svg-accent)", 11);

      b += '<path d="M 35 190 L 685 190 L 685 134" fill="none" stroke="var(--svg-cyan)" stroke-width="2" marker-end="url(#arr-cyan)"/>';
      b += '<line x1="245" y1="190" x2="245" y2="136" stroke="var(--svg-cyan)" stroke-width="2" marker-end="url(#arr-cyan)"/>';
      b += '<line x1="440" y1="190" x2="440" y2="136" stroke="var(--svg-cyan)" stroke-width="2" marker-end="url(#arr-cyan)"/>';
      b += txt(110, 180, "1 Clean Clock (clk)", "var(--svg-cyan)", 11.5);

      b += '<path d="M 35 232 L 440 232 L 440 136" fill="none" stroke="var(--svg-danger)" stroke-dasharray="4 3" stroke-width="1.8"/>';
      b += '<path d="M 245 232 L 245 136" fill="none" stroke="var(--svg-danger)" stroke-dasharray="4 3" stroke-width="1.8"/>';
      b += txt(128, 223, "ext_rst_n (Async)", "var(--svg-danger)", 11.5);
      return svgWrap(820, 256, b);
    },

    "fsm-moore-mealy": function () {
      var b = "";
      b += txt(410, 26, "CẤU TRÚC FSM 3-ALWAYS GLITCH-FREE (Registered Output nhìn từ next_state)", "var(--svg-accent)", 12);
      b += box(30, 88, 115, 50, "Inputs", "din, req...", "var(--svg-cyan)");
      b += box(200, 78, 165, 70, "Khối 2: Next-State", "always @(*) — Tổ hợp", "var(--svg-amber)");
      b += box(425, 78, 155, 70, "Khối 1: State Reg", "always @(posedge clk)", "var(--svg-cyan)");
      b += box(425, 180, 165, 62, "Khối 3: Output Reg", "Chốt từ next_state!", "var(--svg-accent)");
      b += box(645, 180, 145, 62, "Clean Outputs", "0 Glitch • Sạch Timing", "var(--svg-accent)");

      b += arrow(145, 113, 198, 113, "var(--svg-cyan)", "arr-cyan");
      b += arrow(365, 113, 423, 113, "var(--svg-amber)", "arr-amber");
      b += txt(394, 102, "next", "var(--svg-amber)", 10.5);
      b += '<path d="M 394 113 L 394 211 L 423 211" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#arr-accent)"/>';
      b += arrow(590, 211, 643, 211, "var(--svg-accent)", "arr-accent");
      b += '<path d="M 502 78 L 502 48 L 282 48 L 282 76" fill="none" stroke="var(--svg-cyan)" stroke-width="2" marker-end="url(#arr-cyan)"/>';
      b += txt(395, 42, "state (Current State Feedback)", "var(--svg-cyan)", 11);
      return svgWrap(820, 265, b);
    },

    "fsmd-hierarchy": function () {
      var b = "";
      b += '<rect x="18" y="20" width="784" height="232" rx="12" fill="none" stroke="var(--svg-stroke)" stroke-width="1.5"/>';
      b += txt(410, 42, "KIẾN TRÚC FSMD (Top Module phân tách Control Path & Data Path)", "var(--svg-cyan)", 12.5);
      b += box(58, 72, 260, 146, "CONTROL UNIT (FSM)", "IDLE -> CALC -> DONE", "var(--svg-amber)");
      b += box(462, 72, 300, 146, "DATAPATH UNIT", "Registers, ALU, Shifter, Counter\n(Tham số hóa + khối generate)", "var(--svg-accent)");

      b += arrow(318, 114, 460, 114, "var(--svg-amber)", "arr-amber");
      b += txt(389, 104, "Control: load, shift_en", "var(--svg-amber)", 10.5);
      b += arrow(462, 174, 320, 174, "var(--svg-cyan)", "arr-cyan");
      b += txt(390, 164, "Status: cnt_zero, done", "var(--svg-cyan)", 10.5);
      return svgWrap(820, 268, b);
    },

    "sync-fifo": function () {
      var b = "";
      b += box(30, 82, 115, 52, "Write Side", "wr_en, wr_data", "var(--svg-cyan)");
      b += box(220, 46, 360, 126, "Dual-Port Memory Array", "reg [W-1:0] mem [0:2^N - 1]\n(Không Reset -> Synthesis ra BRAM/SRAM)", "var(--svg-accent)");
      b += box(655, 82, 130, 52, "Read Side", "rd_en, rd_data", "var(--svg-amber)");
      b += box(220, 198, 165, 52, "wr_ptr [N:0]", "Extra MSB bit [N]", "var(--svg-cyan)");
      b += box(415, 198, 165, 52, "rd_ptr [N:0]", "Extra MSB bit [N]", "var(--svg-amber)");
      b += box(620, 198, 165, 52, "Full / Empty Logic", "empty: ptr ==\nfull: MSB !=, addr ==", "var(--svg-danger)");

      b += arrow(145, 108, 218, 108, "var(--svg-cyan)", "arr-cyan");
      b += arrow(580, 108, 653, 108, "var(--svg-amber)", "arr-amber");
      b += arrow(302, 198, 302, 174, "var(--svg-cyan)", "arr-cyan");
      b += arrow(497, 198, 497, 174, "var(--svg-amber)", "arr-amber");
      b += arrow(580, 224, 618, 224, "var(--svg-danger)", "arr-danger");
      return svgWrap(820, 270, b);
    },

    "handshake-uart": function () {
      var b = "";
      b += box(35, 42, 190, 96, "Master / Source", "Gửi data & tx_valid", "var(--svg-cyan)");
      b += box(360, 42, 190, 96, "Slave / UART TX", "Xuất tx_ready\n(Chốt data khi valid&&ready)", "var(--svg-accent)");
      b += arrow(225, 68, 358, 68, "var(--svg-cyan)", "arr-cyan");
      b += txt(291, 60, "tx_valid, tx_data", "var(--svg-cyan)", 10.5);
      b += arrow(360, 114, 227, 114, "var(--svg-accent)", "arr-accent");
      b += txt(291, 106, "tx_ready", "var(--svg-accent)", 10.5);

      b += box(595, 42, 195, 96, "UART Frame (8N1)", "Start(0) | D0..D7 | Stop(1)\nRX lấy mẫu 16x ở giữa bit", "var(--svg-amber)");
      b += arrow(550, 90, 593, 90, "var(--svg-amber)", "arr-amber");

      b += '<rect x="35" y="168" width="755" height="76" rx="8" fill="var(--svg-box)" stroke="var(--svg-stroke)"/>';
      b += txt(412, 194, "QUY TẮC AXI CHỐNG DEADLOCK:", "var(--svg-danger)", 12);
      b += txt(412, 218, "Master KHÔNG ĐƯỢC chờ ready==1 rồi mới bật valid=1! Giao dịch xảy ra tại posedge clk khi (valid && ready).", "var(--svg-text)", 11.5);
      return svgWrap(820, 264, b);
    },

    "testbench-arch": function () {
      var b = "";
      b += '<rect x="18" y="16" width="784" height="236" rx="12" fill="none" stroke="var(--svg-stroke)" stroke-dasharray="6 4" stroke-width="1.5"/>';
      b += txt(410, 38, "TESTBENCH TỰ ĐỘNG (Self-Checking Environment — Không tổng hợp)", "var(--svg-cyan)", 12);
      b += box(42, 76, 165, 90, "Stimulus / Driver", "Task + $urandom\nLái ở negedge clk", "var(--svg-amber)");
      b += box(285, 58, 200, 66, "DUT (RTL Code)", "Mạch thật cần kiểm chứng", "var(--svg-accent)");
      b += box(285, 152, 200, 66, "Golden Ref Model", "Tính đáp án chuẩn", "var(--svg-cyan)");
      b += box(565, 96, 205, 86, "Scoreboard", "So sánh bằng !==\nBáo PASS / FAIL", "var(--svg-accent)");

      b += arrow(207, 106, 283, 92, "var(--svg-amber)", "arr-amber");
      b += arrow(207, 136, 283, 182, "var(--svg-amber)", "arr-amber");
      b += arrow(485, 92, 563, 126, "var(--svg-accent)", "arr-accent");
      b += arrow(485, 184, 563, 150, "var(--svg-cyan)", "arr-cyan");
      return svgWrap(820, 268, b);
    },

    "sta-pipeline": function () {
      var b = "";
      b += txt(410, 24, "SO SÁNH SINGLE-CYCLE VS PIPELINING (Chia đôi Critical Path để tăng ~2x f_max)", "var(--svg-accent)", 12);
      b += box(35, 48, 86, 56, "FF In", "Launch", "var(--svg-cyan)");
      b += box(155, 48, 430, 56, "CRITICAL PATH DÀI: Mult (4 ns) + Add (4 ns) = 8 ns", "T_min ~ 9 ns -> f_max ~ 111 MHz", "var(--svg-danger)");
      b += box(620, 48, 96, 56, "FF Out", "Capture", "var(--svg-cyan)");
      b += arrow(121, 76, 153, 76, "var(--svg-danger)", "arr-danger");
      b += arrow(585, 76, 618, 76, "var(--svg-danger)", "arr-danger");

      b += box(35, 154, 86, 60, "FF In", "Stage 0", "var(--svg-cyan)");
      b += box(155, 154, 175, 60, "Stage 1: Mult", "t_pd = 4 ns", "var(--svg-accent)");
      b += box(362, 154, 96, 60, "Pipe Reg", "mult_reg", "var(--svg-amber)");
      b += box(490, 154, 155, 60, "Stage 2: Add", "t_pd = 4 ns", "var(--svg-accent)");
      b += box(675, 154, 96, 60, "FF Out", "T_min ~ 5 ns", "var(--svg-accent)");
      b += arrow(121, 184, 153, 184, "var(--svg-accent)", "arr-accent");
      b += arrow(330, 184, 360, 184, "var(--svg-accent)", "arr-accent");
      b += arrow(458, 184, 488, 184, "var(--svg-accent)", "arr-accent");
      b += arrow(645, 184, 673, 184, "var(--svg-accent)", "arr-accent");
      b += txt(410, 244, "Kết quả: Throughput vẫn 1 mẫu/nhịp, Latency +1 nhịp, nhưng f_max tăng lên ~200 MHz!", "var(--svg-accent)", 11.5);
      return svgWrap(820, 264, b);
    },

    "cdc-async-fifo": function () {
      var b = "";
      b += '<rect x="18" y="20" width="375" height="232" rx="10" fill="none" stroke="var(--svg-cyan)" stroke-width="1.6"/>';
      b += txt(205, 42, "MIỀN GHI (wr_clk — Domain A)", "var(--svg-cyan)", 12);
      b += '<rect x="427" y="20" width="375" height="232" rx="10" fill="none" stroke="var(--svg-amber)" stroke-width="1.6"/>';
      b += txt(614, 42, "MIỀN ĐỌC (rd_clk — Domain B)", "var(--svg-amber)", 12);

      b += box(36, 62, 150, 52, "Bin -> Gray FF", "Chốt Gray wr_ptr", "var(--svg-cyan)");
      b += box(36, 146, 150, 56, "Full Logic", "So sánh Gray\n2 MSB đảo, còn lại =", "var(--svg-danger)");
      b += box(282, 68, 256, 64, "Dual-Port Memory", "Ghi bằng wr_clk | Đọc bằng rd_clk\n(Data KHÔNG qua Synchronizer)", "var(--svg-accent)");
      b += box(632, 62, 150, 52, "Bin -> Gray FF", "Chốt Gray rd_ptr", "var(--svg-amber)");
      b += box(215, 166, 155, 52, "2-FF Sync (wr_clk)", "Nhận rd_gray từ B", "var(--svg-cyan)");
      b += box(450, 166, 155, 52, "2-FF Sync (rd_clk)", "Nhận wr_gray từ A", "var(--svg-amber)");
      b += box(632, 146, 150, 56, "Empty Logic", "wgray == rgray", "var(--svg-accent)");

      b += arrow(186, 88, 280, 96, "var(--svg-cyan)", "arr-cyan");
      b += arrow(538, 96, 630, 88, "var(--svg-amber)", "arr-amber");
      b += arrow(450, 192, 372, 192, "var(--svg-cyan)", "arr-cyan");
      b += arrow(632, 174, 607, 185, "var(--svg-amber)", "arr-amber");
      return svgWrap(820, 270, b);
    },

    "riscv-rv32i": function () {
      var b = "";
      b += txt(410, 24, "LÕI VI XỬ LÝ RISC-V RV32I SINGLE-CYCLE (5 Công đoạn IF - ID - EX - MEM - WB)", "var(--svg-accent)", 12);
      b += box(26, 68, 90, 62, "1. PC", "PC <= PC+4", "var(--svg-cyan)");
      b += box(142, 68, 112, 62, "IMEM", "Instruction ROM", "var(--svg-cyan)");
      b += box(282, 54, 140, 88, "2. RegFile", "32 x 32-bit\nx0 cứng = 0", "var(--svg-amber)");
      b += box(282, 168, 140, 54, "Control + ImmGen", "Decode opcode", "var(--svg-stroke)");
      b += box(452, 68, 112, 68, "3. ALU", "ADD/SUB/SLT/BR", "var(--svg-accent)");
      b += box(590, 68, 110, 68, "4. DMEM", "Data RAM (LW/SW)", "var(--svg-cyan)");
      b += box(724, 72, 74, 60, "5. WB", "MUX rd", "var(--svg-accent)");

      b += arrow(116, 99, 140, 99, "var(--svg-cyan)", "arr-cyan");
      b += arrow(254, 99, 280, 99, "var(--svg-cyan)", "arr-cyan");
      b += arrow(266, 99, 280, 195, "var(--svg-muted)", "arr-muted");
      b += arrow(422, 99, 450, 99, "var(--svg-amber)", "arr-amber");
      b += arrow(564, 102, 588, 102, "var(--svg-accent)", "arr-accent");
      b += arrow(700, 102, 722, 102, "var(--svg-cyan)", "arr-cyan");
      b += '<path d="M 761 132 L 761 242 L 352 242 L 352 144" fill="none" stroke="var(--svg-accent)" stroke-width="2" marker-end="url(#arr-accent)"/>';
      b += txt(555, 234, "Write-Back Data -> rd (nếu rd != 0)", "var(--svg-accent)", 11);
      return svgWrap(820, 260, b);
    }
  };

  window.ICAcademy.getDiagram = function getDiagram(diagramId) {
    if (DIAGRAMS[diagramId]) {
      return DIAGRAMS[diagramId]();
    }
    return '<div class="diagram-caption">Đang cập nhật sơ đồ cho mã: ' + diagramId + "</div>";
  };
})();
