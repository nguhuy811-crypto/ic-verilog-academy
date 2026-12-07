window.ICAcademy = window.ICAcademy || { lessons: [], resources: {} };

window.ICAcademy.lessons.push(
  {
    id: 1,
    week: 1,
    phase: 1,
    phaseName: "Chặng 1: Nền tảng Vi mạch & Tư duy Phần cứng",
    title: "Buổi 1: Toàn cảnh Ngành IC (Số vs Tương tự) & Tư duy Song song",
    subtitle: "Định hướng nghề nghiệp tại Việt Nam cho SV năm 3 HUST, quy trình RTL-to-GDSII & bản chất song song của Verilog",
    duration: "40 phút",
    scheduleSteps: ["12p Bức tranh Ngành IC", "10p Phân tích Ví dụ mẫu", "13p Tự Code bài đầu tay", "5p Quiz chốt kiến thức"],
    professorNote:
      "Chào em, cậu sinh viên năm 3 Bách Khoa! Em đang ở thời điểm vàng: đã có nền Điện tử số, đang học Điện tử tương tự 1, và dù quên C/C++ cũng ĐỪNG LO — thậm chí quên sạch thói quen viết code tuần tự của C lại giúp em tiếp thu tư duy phần cứng song song của Verilog nhanh hơn! Hôm nay buổi 1 nhẹ nhàng 40 phút: ta định hướng chọn IC Số vs Tương tự tại Việt Nam và viết mạch Verilog đầu đời.",
    diagramId: "asic-flow",
    diagramCaption: "Hình 1.1: Chuỗi quy trình RTL-to-GDSII. Khóa học 32 buổi này rèn em vững mảng Front-End (RTL Design & Verification) — nơi tuyển dụng nhiều nhất tại Việt Nam.",
    theoryHtml: `
      <p><strong>1. SV năm 3 HUST nên chọn IC Số (Digital) hay IC Tương tự (Analog)?</strong></p>
      <ul>
        <li><strong>Thị trường Việt Nam:</strong> Khoảng <strong>70–80% kỹ sư thiết kế vi mạch</strong> tại Marvell, Renesas, Synopsys, Viettel High Tech, FPT Semiconductor, Ampere đang làm ở mảng <strong>IC Số (RTL Design, Design Verification, Physical Design, DFT)</strong>. Mảng Analog/Mixed-Signal (khoảng 20–30%, như Qorvo, Renesas Analog, Bosch) thường yêu cầu nền Vật lý bán dẫn &amp; Điện tử tương tự cực chắc (hoặc bằng Thạc sĩ) và đòi hỏi phần mềm Cadence Virtuoso đắt đỏ khó tự cài tại nhà.</li>
        <li><strong>Lợi thế của em lúc này:</strong> Em học tốt Điện tử số và có 30–60p/ngày để tự luyện Verilog trên web/PC. Nếu đi theo <strong>Digital IC Front-End</strong>, em chỉ mất 1–2 tháng là viết được mạch thật, chạy được Testbench và nhắm tới cơ hội thực tập năm 4. (Môn Điện tử tương tự 1 vẫn cực kỳ giá trị để hiểu transistor CMOS, nhiễu và I/O!).</li>
      </ul>
      <p><strong>2. Verilog không phải C/C++ — Phần cứng chạy Song song (Concurrent):</strong></p>
      <p>Trong C, lệnh dòng 1 chạy xong mới tới dòng 2. Trong Verilog, mỗi phép nối dây <code>assign</code> là một cổng logic thật có điện cùng lúc! Nếu em viết 3 lệnh <code>assign</code>, cả 3 cổng logic hoạt động <strong>đồng thời tại mọi nano-giây</strong>. Lưu ý quan trọng: tuyệt đối không đưa <code>#10</code> hay <code>$display</code> vào file thiết kế chip (RTL) — những lệnh đó chỉ thuộc về file kiểm thử (Testbench).</p>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Mạch logic song song 2 ngõ ra (Cổng AND & XOR hoạt động đồng thời)",
      walkthroughHtml:
        "Hãy xem module <code>dual_gate_demo</code> bên dưới: hai khối <code>assign</code> tạo ra đồng thời một cổng AND cho <code>y_and</code> và một cổng XOR cho <code>y_xor</code>. Cả hai chạy song song nhau không chờ lệnh nào trước lệnh nào.",
      sampleCode: `// File RTL thiet ke mach: chi dung cau truc tong hop duoc (Synthesizable)
module dual_gate_demo (
    input  wire a,
    input  wire b,
    output wire y_and,
    output wire y_xor
);
    // Hai cong logic vat ly ton tai song song tren silicon
    assign y_and = a & b;
    assign y_xor = a ^ b;
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\n// File Testbench: dung mo phong tren EDA Playground (khong nap vao chip)\nmodule tb_dual_gate_demo;\n    reg  a, b;\n    wire y_and, y_xor;\n\n    dual_gate_demo dut (.a(a), .b(b), .y_and(y_and), .y_xor(y_xor));\n\n    initial begin\n        $display(\"a b | y_and y_xor\");\n        a = 0; b = 0; #10; $display(\"%b %b |   %b     %b\", a, b, y_and, y_xor);\n        a = 0; b = 1; #10; $display(\"%b %b |   %b     %b\", a, b, y_and, y_xor);\n        a = 1; b = 0; #10; $display(\"%b %b |   %b     %b\", a, b, y_and, y_xor);\n        a = 1; b = 1; #10; $display(\"%b %b |   %b     %b\", a, b, y_and, y_xor);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 1: Mạch Half-Adder 1-bit đầu đời",
      promptHtml:
        "Hãy hoàn thành module <code>half_adder_1b</code> (nhận 2 bit <code>a</code>, <code>b</code>; xuất tổng <code>sum = a ^ b</code> và bit nhớ <code>carry = a &amp; b</code>) bằng 2 lệnh <code>assign</code> chạy song song, rồi bấm <strong>Giáo sư Chấm &amp; Soi lỗi RTL</strong>!",
      starterCode: `module half_adder_1b (
    input  wire a,
    input  wire b,
    output wire sum,
    output wire carry
);
    // TODO: Viet 2 lenh assign song song tinh sum va carry
    
endmodule`,
      hint: "Dùng phép XOR (`^`) cho `sum` và phép AND (`&`) cho `carry`: `assign sum = a ^ b;`",
      solutionCode: `module half_adder_1b (
    input  wire a,
    input  wire b,
    output wire sum,
    output wire carry
);
    assign sum   = a ^ b;
    assign carry = a & b;
endmodule`,
      checkerRules: {
        moduleName: "half_adder_1b",
        requiredPorts: ["a", "b", "sum", "carry"],
        requiredPatterns: [
          { pattern: "\\bassign\\s+sum\\s*=[^;]*\\^", label: "Tính `sum` bằng phép XOR (`^`) với `assign`" },
          { pattern: "\\bassign\\s+carry\\s*=[^;]*&", label: "Tính `carry` bằng phép AND (`&`) với `assign`" }
        ],
        expectCombinational: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Với sinh viên năm 3 HUST mới học từ đầu để dễ tìm cơ hội thực tập IC tại Việt Nam, nhánh nào có số lượng tuyển dụng lớn nhất và dễ tự học tại nhà nhất?",
        options: [
          "Analog Layout thủ công",
          "Digital IC Front-End (RTL Design & Design Verification bằng Verilog/SystemVerilog)",
          "Chế tạo wafer tại nhà máy đúc",
          "Chỉ học lập trình web"
        ],
        answerIndex: 1,
        explanation: "Digital IC Front-End chiếm phần lớn nhu cầu tuyển dụng tại Việt Nam và hoàn toàn có thể tự học, mô phỏng thành thạo trên máy tính cá nhân."
      },
      {
        question: "Nếu có 2 lệnh `assign` nối tiếp nhau trong một module Verilog, chúng hoạt động như thế nào trên chip thật?",
        options: [
          "Lệnh 1 chạy xong rồi mới đến lệnh 2.",
          "Cả hai tạo ra hai cụm mạch logic hoạt động song song đồng thời.",
          "Lệnh 2 ghi đè lệnh 1.",
          "Chỉ chạy khi có câu lệnh `initial`."
        ],
        answerIndex: 1,
        explanation: "Phần cứng có bản chất song song tự nhiên: mỗi lệnh `assign` tương ứng với một mạch điện độc lập luôn hoạt động."
      }
    ],
    externalLinks: [
      { label: "HDLBits: Getting Started (Step_one)", url: "https://hdlbits.01xz.net/wiki/Step_one" },
      { label: "EDA Playground (Chạy Testbench mẫu)", url: "https://www.edaplayground.com/" },
      { label: "UC Berkeley EECS 151", url: "https://inst.eecs.berkeley.edu/~eecs151/" }
    ]
  },
  {
    id: 2,
    week: 1,
    phase: 1,
    phaseName: "Chặng 1: Nền tảng Vi mạch & Tư duy Phần cứng",
    title: "Buổi 2: Cú pháp Verilog cho người quên C — Module, Port & Bitwise",
    subtitle: "Khai báo module chuẩn ANSI-2001, dây nối wire và phân biệt Bitwise (~ & | ^) vs Logical (! && ||)",
    duration: "45 phút",
    scheduleSteps: ["12p Cú pháp cốt lõi", "10p Ví dụ & Testbench", "18p Tự Code mạch 4 cổng", "5p Quiz kiểm tra"],
    professorNote:
      "Quên C/C++ rồi càng dễ học sạch từ đầu! Một module Verilog giống như một con IC 74xx có vỏ nhựa và các chân cắm (<code>input</code>, <code>output</code>). Hôm nay ta làm quen đúng 3 thứ: khung <code>module ... endmodule</code>, dây nối nội bộ <code>wire</code>, và 4 toán tử bit (<code>~</code>, <code>&amp;</code>, <code>|</code>, <code>^</code>) — đúng bằng kiến thức Điện tử số em đã học ở trường!",
    diagramId: "verilog-module",
    diagramCaption: "Hình 1.2: Cấu trúc chuẩn ANSI Verilog-2001 của một module phần cứng cùng các chân vào/ra và dây nội bộ.",
    theoryHtml: `
      <ul>
        <li><strong>Khung module ANSI Verilog-2001:</strong> Luôn khai báo hướng và kiểu ngay trong ngoặc <code>module ten (input wire a, output wire y);</code> (tránh kiểu cũ 1995 rườm rà).</li>
        <li><strong>Dây nối nội bộ (<code>wire</code>):</strong> Giống sợi dây đồng trên mạch thí nghiệm nối đầu ra cổng logic trước sang đầu vào cổng sau.</li>
        <li><strong>Phân biệt sống còn — Bitwise vs Logical:</strong>
          <ul>
            <li><strong>Bitwise (tính trên từng bit, tạo cổng logic):</strong> <code>~</code> (NOT), <code>&amp;</code> (AND), <code>|</code> (OR), <code>^</code> (XOR). Ví dụ: <code>~4'b1010 = 4'b0101</code>.</li>
            <li><strong>Logical (kiểm tra Đúng/Sai trả về đúng 1 bit, dùng trong <code>if</code>):</strong> <code>!</code> (NOT), <code>&amp;&amp;</code> (AND), <code>||</code> (OR). Ví dụ: <code>!4'b1010 = 1'b0</code>!</li>
          </ul>
        </li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Mạch biểu thức logic F = (a & b) | (~c) dùng dây trung gian wire",
      walkthroughHtml:
        "Ta khai báo hai dây trung gian <code>ab_and</code> và <code>c_inv</code> bên trong module để nối từng cổng logic giống hệt cách em vẽ sơ đồ cổng ở môn Điện tử số.",
      sampleCode: `module logic_expr_demo (
    input  wire a,
    input  wire b,
    input  wire c,
    output wire f
);
    wire ab_and;
    wire c_inv;

    assign ab_and = a & b;
    assign c_inv  = ~c;
    assign f      = ab_and | c_inv;
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_logic_expr;\n    reg a, b, c;\n    wire f;\n    logic_expr_demo dut (.a(a), .b(b), .c(c), .f(f));\n    integer i;\n    initial begin\n        for (i = 0; i < 8; i = i + 1) begin\n            {a, b, c} = i[2:0];\n            #10;\n            $display(\"abc=%b%b%b -> f=%b\", a, b, c, f);\n        end\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 2: Mạch kiểm tra Tương đương (XNOR) & Dây trung gian",
      promptHtml:
        "Hãy viết module <code>eq_1bit</code> kiểm tra hai bit <code>a</code> và <code>b</code> có bằng nhau không: <code>eq = ~(a ^ b)</code>, đồng thời xuất thêm ngõ ra <code>neq = a ^ b</code> dùng một dây trung gian <code>wire diff;</code>.",
      starterCode: `module eq_1bit (
    input  wire a,
    input  wire b,
    output wire eq,
    output wire neq
);
    wire diff;
    // TODO: Gan diff = a ^ b, sau do tinh neq va eq tu diff
    
endmodule`,
      hint: "Viết `assign diff = a ^ b;`, `assign neq = diff;` và `assign eq = ~diff;`.",
      solutionCode: `module eq_1bit (
    input  wire a,
    input  wire b,
    output wire eq,
    output wire neq
);
    wire diff;
    assign diff = a ^ b;
    assign neq  = diff;
    assign eq   = ~diff;
endmodule`,
      checkerRules: {
        moduleName: "eq_1bit",
        requiredPorts: ["a", "b", "eq", "neq"],
        requiredPatterns: [
          { pattern: "\\bwire\\s+diff\\b", label: "Khai báo dây trung gian `wire diff`" },
          { pattern: "\\bassign\\s+diff\\b[^;]*\\^", label: "Gán `diff` dùng phép XOR (`^`)" },
          { pattern: "~\\s*diff", label: "Đảo bit `diff` bằng toán tử bitwise `~` để tạo `eq`" }
        ],
        expectCombinational: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Nếu `x = 4'b0101`, kết quả của `~x` và `!x` lần lượt là bao nhiêu?",
        options: [
          "~x = 4'b1010, !x = 1'b0",
          "~x = 1'b0, !x = 4'b1010",
          "Cả hai đều là 4'b1010",
          "Cả hai đều là 1'b0"
        ],
        answerIndex: 0,
        explanation: "`~` là đảo từng bit (Bitwise NOT -> 1010). `!` là phủ định logic (vì x khác 0 nên là True -> !x = 0)."
      },
      {
        question: "Trong Verilog, dấu nào dùng để kết thúc một câu lệnh khai báo hay `assign`?",
        options: [
          "Dấu hai chấm (:)",
          "Dấu chấm phẩy (;)",
          "Thụt đầu dòng như Python",
          "Dấu phẩy (,)"
        ],
        answerIndex: 1,
        explanation: "Mọi khai báo cổng, dây wire và câu lệnh assign trong Verilog đều kết thúc bằng dấu chấm phẩy `;`."
      }
    ],
    externalLinks: [
      { label: "HDLBits: Simple Wire (Wire)", url: "https://hdlbits.01xz.net/wiki/Wire" },
      { label: "HDLBits: Four Wires (Wire4)", url: "https://hdlbits.01xz.net/wiki/Wire4" },
      { label: "ChipVerify: Verilog Operators", url: "https://www.chipverify.com/verilog/verilog-operators" }
    ]
  },
  {
    id: 3,
    week: 1,
    phase: 1,
    phaseName: "Chặng 1: Nền tảng Vi mạch & Tư duy Phần cứng",
    title: "Buổi 3: Vector [N-1:0], Ghép dây {a, b} & Số Bù 2",
    subtitle: "Cắt ghép bus dữ liệu không tốn cổng logic, viết hằng số chuẩn độ rộng và quy đổi nhanh Bù 2",
    duration: "45 phút",
    scheduleSteps: ["12p Vector & Bù 2", "10p Ví dụ Đảo Byte", "18p Tự Code Sign-Extend", "5p Quiz kiểm tra"],
    professorNote:
      "Làm chip thực tế không ai nối từng sợi dây 1-bit cho bus 32-bit hay 64-bit cả! Hôm nay em học cách gom bó dây (<code>[7:0]</code>), cắt dây (<code>data[7:4]</code>), ghép dây (<code>{a, b}</code>) và biểu diễn số âm Bù 2. Chú ý: ghép nối dây trong Verilog là đấu dây đồng thuần túy, tốn đúng <strong>0 cổng logic</strong>!",
    diagramId: "verilog-module",
    diagramCaption: "Hình 1.3: Quy ước đánh chỉ số Vector [MSB:LSB] (Little-endian bit ordering) và ghép bus bằng cặp ngoặc nhọn {}.",
    theoryHtml: `
      <ul>
        <li><strong>Vector (Bus nhiều bit):</strong> <code>wire [7:0] data;</code> khai báo bus 8 bit từ bit cao nhất <code>data[7]</code> (MSB) tới bit thấp nhất <code>data[0]</code> (LSB).</li>
        <li><strong>Ghép &amp; Nhân bản dây:</strong>
          <ul>
            <li><code>{a, b}</code> nối hai bus cạnh nhau (Concatenation).</li>
            <li><code>{4{sign}}</code> lặp lại bit <code>sign</code> 4 lần (Replication). Rất hay dùng cho <strong>Sign Extension</strong>!</li>
          </ul>
        </li>
        <li><strong>Viết hằng số đầy đủ độ rộng (Literal):</strong> <code>8'hA5</code>, <code>4'b1010</code>, <code>8'd0</code>. Tránh viết số trọc <code>0</code> vì mặc định rộng 32-bit.</li>
        <li><strong>Số có dấu Bù 2 (2's Complement):</strong> Trên 8-bit <code>signed [7:0]</code>, miền giá trị từ <code>-128</code> đến <code>+127</code>. Đổi dấu <code>-X = (~X) + 1</code>. Khi nới rộng số Bù 2 từ 4-bit lên 8-bit, phải nhân bản bit dấu: <code>{{4{in4[3]}}, in4}</code>.</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Đảo thứ tự 2 byte của bus 16-bit (Byte Swapper) không tốn cổng logic",
      walkthroughHtml:
        "Bài toán đổi Endianness mạng rất hay gặp: cắt 8 bit thấp <code>in[7:0]</code> đẩy lên trên và 8 bit cao <code>in[15:8]</code> xuống dưới bằng <code>{in[7:0], in[15:8]}</code>.",
      sampleCode: `module byte_swap_16 (
    input  wire [15:0] data_in,
    output wire [15:0] data_out
);
    // Chi la dau noi lai day dong, khong ton transistor nao!
    assign data_out = {data_in[7:0], data_in[15:8]};
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_byte_swap;\n    reg  [15:0] data_in;\n    wire [15:0] data_out;\n    byte_swap_16 dut (.data_in(data_in), .data_out(data_out));\n    initial begin\n        data_in = 16'hABCD; #10;\n        $display(\"in=%h -> out=%h\", data_in, data_out); // Ky vong CDAB\n        data_in = 16'h1234; #10;\n        $display(\"in=%h -> out=%h\", data_in, data_out); // Ky vong 3412\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 3: Bộ mở rộng dấu 4-bit lên 8-bit (Sign Extender)",
      promptHtml:
        "Viết module <code>sign_ext_4to8</code> nhận số có dấu 4-bit <code>in4 [3:0]</code> và mở rộng dấu lên 8-bit <code>out8 [7:0]</code> bằng toán tử nhân bản <code>{N{bit}}</code> và ghép dây <code>{}</code>.",
      starterCode: `module sign_ext_4to8 (
    input  wire [3:0] in4,
    output wire [7:0] out8
);
    // TODO: Nhan ban bit dau in4[3] them 4 lan roi ghep voi in4
    
endmodule`,
      hint: "Sử dụng `assign out8 = {{4{in4[3]}}, in4};` (nếu `in4 = 4'b1101 (-3)` thì `out8 = 8'b1111_1101`).",
      solutionCode: `module sign_ext_4to8 (
    input  wire [3:0] in4,
    output wire [7:0] out8
);
    assign out8 = {{4{in4[3]}}, in4};
endmodule`,
      checkerRules: {
        moduleName: "sign_ext_4to8",
        requiredPorts: ["in4", "out8"],
        requiredPatterns: [
          { pattern: "\\{\\s*4\\s*\\{\\s*in4\\s*\\[\\s*3\\s*\\]\\s*\\}\\s*\\}", label: "Nhân bản bit dấu `in4[3]` 4 lần bằng `{4{in4[3]}}`" }
        ],
        expectCombinational: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Giá trị của `{2'b10, {3{1'b1}}, 1'b0}` là bao nhiêu?",
        options: ["6'b101110", "6'b100110", "5'b10110", "6'b111010"],
        answerIndex: 0,
        explanation: "Ghép lần lượt từ trái sang phải: `10` (2 bit) + `111` (3 bit) + `0` (1 bit) = `6'b101110`."
      },
      {
        question: "Số 4-bit Bù 2 `4'b1100` tương ứng với số thập phân nào?",
        options: ["+12", "-4", "-3", "-8"],
        answerIndex: 1,
        explanation: "Bit MSB = -8, bit kế = +4 -> -8 + 4 = -4 (hoặc đảo bit + 1: 0011 + 1 = 0100 = 4 -> -4)."
      }
    ],
    externalLinks: [
      { label: "HDLBits: Vector1 (Cắt byte)", url: "https://hdlbits.01xz.net/wiki/Vector1" },
      { label: "HDLBits: Replication (Vector5)", url: "https://hdlbits.01xz.net/wiki/Vector5" }
    ]
  },
  {
    id: 4,
    week: 1,
    phase: 1,
    phaseName: "Chặng 1: Nền tảng Vi mạch & Tư duy Phần cứng",
    title: "Buổi 4: Số học Có dấu, Tràn số (Overflow) & Cổng CMOS",
    subtitle: "Phân biệt Carry-out vs Signed Overflow, bẫy trộn Signed/Unsigned và liên hệ môn Điện tử tương tự (MOSFET)",
    duration: "50 phút",
    scheduleSteps: ["15p Số học & CMOS", "10p Ví dụ Cờ Overflow", "20p Tự Code Bộ cộng 8-bit", "5p Lab & Quiz"],
    professorNote:
      "Buổi này kết nối thẳng môn <strong>Điện tử tương tự 1</strong> em đang học trên lớp với thiết kế chip! Dưới góc nhìn analog, cổng <code>NAND2</code> gồm 2 PMOS kéo lên VDD (song song) và 2 NMOS kéo xuống GND (nối tiếp). Còn ở tầng logic RTL, em phải cực cẩn thận bẫy ép kiểu khi dùng từ khóa <code>signed</code> và phân biệt rạch ròi <code>Carry</code> với <code>Signed Overflow</code>.",
    diagramId: "cmos-nand",
    diagramCaption: "Hình 1.4: Cấu trúc 4 transistor của cổng NAND2 CMOS — lý do cổng đảo NAND/NOR nhỏ và nhanh hơn AND/OR trong silicon.",
    theoryHtml: `
      <ul>
        <li><strong>Carry-out vs Signed Overflow (Câu hỏi phỏng vấn kinh điển):</strong>
          <ul>
            <li>Với số <strong>Unsigned</strong>: Tràn khi bit nhớ ra <code>cout == 1</code>.</li>
            <li>Với số <strong>Signed Bù 2</strong>: <code>cout</code> KHÔNG BÁO TRÀN! Tràn số có dấu (<code>ovf</code>) chỉ xảy ra khi cộng hai số <strong>cùng dấu</strong> mà kết quả lại ra <strong>trái dấu</strong>: <code>(a[N-1] == b[N-1]) &amp;&amp; (sum[N-1] != a[N-1])</code>.</li>
          </ul>
        </li>
        <li><strong>Bẫy Verilog:</strong> Trong cùng một phép toán, chỉ cần có 1 toán hạng là unsigned, toàn bộ biểu thức bị ép thành unsigned (mất dấu số âm)!</li>
        <li><strong>Công suất động CMOS:</strong> <code>P_dyn = &alpha; &middot; C_L &middot; V_DD&sup2; &middot; f_clk</code>. Giảm chuyển mạch thừa (<code>&alpha;</code>) là chìa khóa tiết kiệm pin.</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Bộ cộng 4-bit có dấu phát hiện chuẩn xác cờ Signed Overflow",
      walkthroughHtml:
        "Để cộng <code>a</code> và <code>b</code> 4-bit mà vẫn lấy được cả bit nhớ <code>cout</code> lẫn kiểm tra dấu kết quả, ta gán thẳng vào <code>{cout, sum} = a + b;</code> rồi kiểm tra bit dấu MSB <code>[3]</code>.",
      sampleCode: `module adder4_ovf (
    input  wire signed [3:0] a,
    input  wire signed [3:0] b,
    output wire signed [3:0] sum,
    output wire              ovf
);
    assign sum = a + b;
    assign ovf = (a[3] == b[3]) && (sum[3] != a[3]);
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_adder4_ovf;\n    reg signed [3:0] a, b;\n    wire signed [3:0] sum;\n    wire ovf;\n    adder4_ovf dut (.a(a), .b(b), .sum(sum), .ovf(ovf));\n    initial begin\n        a = 4'sd5;  b = 4'sd2;  #10; $display(\"5 + 2 = %d (ovf=%b)\", sum, ovf);\n        a = 4'sd6;  b = 4'sd4;  #10; $display(\"6 + 4 = %d (ovf=%b)\", sum, ovf);\n        a = -4'sd5; b = -4'sd5; #10; $display(\"-5 + -5 = %d (ovf=%b)\", sum, ovf);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 4: Bộ cộng/trừ 8-bit có dấu kèm cờ Tràn số",
      promptHtml:
        "Hãy viết module <code>signed_add_8b</code> cộng hai số 8-bit <code>signed [7:0] a, b</code> ra tổng <code>signed [7:0] sum</code> và cờ tràn có dấu <code>ovf</code>.",
      starterCode: `module signed_add_8b (
    input  wire signed [7:0] a,
    input  wire signed [7:0] b,
    output wire signed [7:0] sum,
    output wire              ovf
);
    // TODO: Tinh sum va co tran so co dau ovf (luu y bit dau la bit [7])
    
endmodule`,
      hint: "Đặt `assign sum = a + b;` và kiểm tra `(a[7] == b[7]) && (sum[7] != a[7])`.",
      solutionCode: `module signed_add_8b (
    input  wire signed [7:0] a,
    input  wire signed [7:0] b,
    output wire signed [7:0] sum,
    output wire              ovf
);
    assign sum = a + b;
    assign ovf = (a[7] == b[7]) && (sum[7] != a[7]);
endmodule`,
      checkerRules: {
        moduleName: "signed_add_8b",
        requiredPorts: ["a", "b", "sum", "ovf"],
        requiredPatterns: [
          { pattern: "\\bsigned\\b", label: "Khai báo từ khóa `signed` cho bus có dấu" },
          { pattern: "a\\s*\\[\\s*7\\s*\\]", label: "Kiểm tra bit dấu MSB `[7]` để phát hiện tràn số" }
        ],
        expectCombinational: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Cộng hai số Bù 2 4-bit: `4'b0110 (+6)` và `4'b0100 (+4)` ra `4'b1010 (-6)` với `Carry-out = 0`. Kết luận nào đúng?",
        options: [
          "Không tràn vì Carry-out = 0",
          "Bị Signed Overflow = 1 vì cộng hai số dương ra kết quả âm",
          "Kết quả đúng là +10",
          "Cổng CMOS bị lỗi"
        ],
        answerIndex: 1,
        explanation: "Trong Bù 2, cộng hai số cùng dấu mà kết quả trái dấu là chắc chắn bị Signed Overflow, bất chấp Carry-out."
      },
      {
        question: "Một cổng NAND2 chuẩn Static CMOS gồm bao nhiêu transistor?",
        options: [
          "2 transistor",
          "4 transistor (2 PMOS song song + 2 NMOS nối tiếp)",
          "6 transistor",
          "8 transistor"
        ],
        answerIndex: 1,
        explanation: "Pull-Up dùng 2 PMOS song song, Pull-Down dùng 2 NMOS nối tiếp -> tổng 4 transistor."
      }
    ],
    externalLinks: [
      { label: "Phòng Lab 2: Thí nghiệm Bù 2 ngay trong web", url: "#labs" },
      { label: "Weste & Harris CMOS VLSI", url: "https://pages.hmc.edu/harris/cmosvlsi/" }
    ]
  },
  {
    id: 5,
    week: 1,
    phase: 1,
    phaseName: "Chặng 1: Nền tảng Vi mạch & Tư duy Phần cứng",
    title: "Buổi 5: Mạch Tổ hợp — MUX 2:1, MUX 4:1 & Decoder",
    subtitle: "Toán tử điều kiện ba ngôi (?:), ghép MUX phân tầng và giải mã địa chỉ One-Hot",
    duration: "45 phút",
    scheduleSteps: ["12p MUX & Decoder", "10p Ví dụ MUX 4:1", "18p Tự Code Decoder 2-to-4", "5p Quiz chốt bài"],
    professorNote:
      "Nếu phải chọn một linh kiện tổ hợp xuất hiện nhiều nhất trên chip, đó là <strong>Multiplexer (MUX)</strong> — mọi phép chọn dữ liệu, rẽ nhánh <code>if-else</code> đều là MUX! Trong bài hôm nay, em dùng toán tử <code>sel ? a : b</code> (giống hệt trong C) để dựng MUX 2:1, MUX 4:1 và Bộ giải mã địa chỉ Decoder.",
    diagramId: "comb-alu",
    diagramCaption: "Hình 1.5: Bộ dồn kênh (MUX) đứng ở đầu ra để chọn kết quả từ các đơn vị tính toán song song.",
    theoryHtml: `
      <ul>
        <li><strong>Toán tử điều kiện (Ternary Operator):</strong> <code>assign y = sel ? d1 : d0;</code> — Nếu <code>sel == 1</code> chọn <code>d1</code>, ngược lại chọn <code>d0</code>. Tổng hợp thẳng thành MUX 2:1.</li>
        <li><strong>MUX 4:1 lồng nhau:</strong> Có thể viết bằng ternary lồng <code>sel[1] ? (sel[0] ? d3 : d2) : (sel[0] ? d1 : d0)</code> (hoặc viết bằng <code>case</code> ở Buổi 10).</li>
        <li><strong>Decoder (Bộ giải mã N-to-2<sup>N</sup>):</strong> Dùng dịch bit <code>1 &lt;&lt; addr</code>: ví dụ <code>4'b0001 &lt;&lt; sel</code> sẽ bật đúng 1 bit tại vị trí <code>sel</code> khi <code>en == 1</code>!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: MUX 4:1 độ rộng 8-bit bằng toán tử điều kiện",
      walkthroughHtml:
        "Quan sát cách viết MUX 4-to-1 gọn gàng bằng hai tầng ternary. Ở Buổi 10 ta sẽ viết lại mạch này bằng <code>case</code> dễ đọc hơn nữa khi có 8 hoặc 16 ngõ vào.",
      sampleCode: `module mux4_8b (
    input  wire [7:0] d0, d1, d2, d3,
    input  wire [1:0] sel,
    output wire [7:0] y
);
    assign y = (sel == 2'b00) ? d0 :
               (sel == 2'b01) ? d1 :
               (sel == 2'b10) ? d2 : d3;
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_mux4;\n    reg [7:0] d0=8'hAA, d1=8'hBB, d2=8'hCC, d3=8'hDD;\n    reg [1:0] sel;\n    wire [7:0] y;\n    mux4_8b dut (.d0(d0), .d1(d1), .d2(d2), .d3(d3), .sel(sel), .y(y));\n    initial begin\n        sel = 0; #10; $display(\"sel=%b y=%h\", sel, y);\n        sel = 2; #10; $display(\"sel=%b y=%h\", sel, y);\n        sel = 3; #10; $display(\"sel=%b y=%h\", sel, y);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 5: Bộ giải mã Decoder 2-to-4 có chân Enable",
      promptHtml:
        "Viết module <code>decoder_2to4</code> nhận <code>sel [1:0]</code> và chân cho phép <code>en</code>. Khi <code>en == 1</code>, bật 1 bit tương ứng trên <code>out [3:0]</code> (<code>4'b0001 &lt;&lt; sel</code>); khi <code>en == 0</code>, <code>out = 4'b0000</code>.",
      starterCode: `module decoder_2to4 (
    input  wire       en,
    input  wire [1:0] sel,
    output wire [3:0] out
);
    // TODO: Dung toan tu ba ngoi ?: va dich bit << (hoac bieu thuc logic)
    
endmodule`,
      hint: "`assign out = en ? (4'b0001 << sel) : 4'b0000;`",
      solutionCode: `module decoder_2to4 (
    input  wire       en,
    input  wire [1:0] sel,
    output wire [3:0] out
);
    assign out = en ? (4'b0001 << sel) : 4'b0000;
endmodule`,
      checkerRules: {
        moduleName: "decoder_2to4",
        requiredPorts: ["en", "sel", "out"],
        requiredPatterns: [
          { pattern: "\\bassign\\s+out\\b", label: "Dùng `assign out` tính mạch tổ hợp" },
          { pattern: "<<|\\?", label: "Sử dụng phép dịch bit (`<<`) hoặc điều kiện (`?:`)" }
        ],
        expectCombinational: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Cú pháp `assign y = sel ? a : b;` tổng hợp ra linh kiện phần cứng nào?",
        options: [
          "Flip-Flop D",
          "Multiplexer 2-to-1",
          "Thanh ghi dịch",
          "Bộ đếm 2-bit"
        ],
        answerIndex: 1,
        explanation: "Toán tử `?:` là biểu diễn trực tiếp của một bộ chọn kênh MUX 2-to-1."
      },
      {
        question: "Nếu `sel = 2'b10` và `en = 1`, giá trị của `4'b0001 << sel` là bao nhiêu?",
        options: ["4'b0001", "4'b0010", "4'b0100", "4'b1000"],
        answerIndex: 2,
        explanation: "Dịch trái 2 vị trí biến `0001` thành `0100` (tức bit 2 bằng 1)."
      }
    ],
    externalLinks: [
      { label: "HDLBits: 2-to-1 MUX (Mux2to1)", url: "https://hdlbits.01xz.net/wiki/Mux2to1" },
      { label: "HDLBits: 256-to-1 MUX", url: "https://hdlbits.01xz.net/wiki/Mux256to1" }
    ]
  },
  {
    id: 6,
    week: 1,
    phase: 1,
    phaseName: "Chặng 1: Nền tảng Vi mạch & Tư duy Phần cứng",
    title: "Buổi 6: ALU Chia sẻ Tài nguyên, Độ trễ (t_pd, t_cd) & Glitch",
    subtitle: "Tối ưu diện tích Adder, khái niệm RCA vs CLA, Propagation Delay vs Contamination Delay & Xung gai Glitch",
    duration: "50 phút",
    scheduleSteps: ["14p Lý thuyết Delay/ALU", "12p Phân tích ALU mẫu", "19p Tự Code ALU 8-bit", "5p Quiz kiểm tra"],
    professorNote:
      "Ở Buổi 6 này, ta bước qua ngưỡng 'chạy được' sang 'chạy tối ưu' (PPA). Em sẽ học kỹ thuật chia sẻ bộ cộng (Resource Sharing: biến phép trừ <code>A - B</code> thành <code>A + (~B) + 1</code> để không tốn 2 bộ cộng!) và hiểu tại sao tín hiệu mạch tổ hợp có thể nháy gai (Glitch) trước khi ổn định.",
    diagramId: "comb-alu",
    diagramCaption: "Hình 1.6: Khối ALU tối ưu chia sẻ chung 1 bộ cộng cho cả ADD và SUB trước khi đưa qua MUX đầu ra.",
    theoryHtml: `
      <ul>
        <li><strong>RCA vs CLA Adder:</strong> Ripple-Carry Adder (RCA) nối nối tiếp nhỏ nhưng chậm <code>O(N)</code>. Carry-Lookahead Adder (CLA) tính trước bit nhớ song song, nhanh <code>O(log<sub>2</sub> N)</code>.</li>
        <li><strong>Hai thông số trễ tổ hợp:</strong>
          <ul>
            <li><code>t<sub>pd</sub></code> (Propagation Delay): Đường truyền <strong>chậm nhất</strong> cho đến khi toàn bộ ngõ ra ổn định. Quyết định <code>f<sub>max</sub></code>.</li>
            <li><code>t<sub>cd</sub></code> (Contamination Delay): Đường <strong>nhanh nhất</strong> khi ngõ ra vừa bắt đầu lung lay đổi giá trị.</li>
          </ul>
        </li>
        <li><strong>Glitch (Hazard):</strong> Do <code>t<sub>cd</sub> &lt; t<sub>pd</sub></code>, các nhánh cổng tới trước/sau tạo xung gai ngắn. Glitch vô hại trước cạnh Clock, nhưng sẽ giết chết chip nếu nối vào chân Clock hoặc chân Async Reset!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: ALU 8-bit 4 phép toán chia sẻ chung 1 bộ Cộng/Trừ",
      walkthroughHtml:
        "Thay vì viết riêng <code>a + b</code> và <code>a - b</code> (tạo ra 2 bộ cộng vật lý), ta chỉ dùng đúng 1 biểu thức <code>a + b_mux + op[0]</code>!",
      sampleCode: `module alu_shared_demo (
    input  wire [7:0] a,
    input  wire [7:0] b,
    input  wire [1:0] op, // 00: ADD, 01: SUB, 10: AND, 11: XOR
    output wire [7:0] y
);
    wire       is_sub  = (op == 2'b01);
    wire [7:0] b_mux   = is_sub ? ~b : b;
    wire [7:0] add_res = a + b_mux + {7'd0, is_sub};

    assign y = (op == 2'b00 || op == 2'b01) ? add_res :
               (op == 2'b10)                ? (a & b) : (a ^ b);
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_alu_shared;\n    reg [7:0] a=8'd20, b=8'd7; reg [1:0] op; wire [7:0] y;\n    alu_shared_demo dut (.a(a), .b(b), .op(op), .y(y));\n    initial begin\n        op=2'b00; #10; $display(\"ADD: %d\", y);\n        op=2'b01; #10; $display(\"SUB: %d\", y);\n        op=2'b10; #10; $display(\"AND: %h\", y);\n        op=2'b11; #10; $display(\"XOR: %h\", y);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 6: Bộ cộng/trừ dùng chung phần cứng 16-bit",
      promptHtml:
        "Hãy viết module <code>add_sub_16</code> có ngõ vào <code>a [15:0]</code>, <code>b [15:0]</code> và tín hiệu điều khiển <code>sub</code> (<code>0</code> = cộng <code>a + b</code>, <code>1</code> = trừ <code>a - b</code>), dùng đúng <strong>1 phép cộng duy nhất</strong> qua biến đổi Bù 2 <code>~b + sub</code>.",
      starterCode: `module add_sub_16 (
    input  wire [15:0] a,
    input  wire [15:0] b,
    input  wire        sub,
    output wire [15:0] res
);
    wire [15:0] b_eff;
    // TODO: Tinh b_eff = sub ? ~b : b, roi cong voi a va {15'd0, sub}
    
endmodule`,
      hint: "Viết `assign b_eff = sub ? ~b : b;` và `assign res = a + b_eff + {15'd0, sub};`.",
      solutionCode: `module add_sub_16 (
    input  wire [15:0] a,
    input  wire [15:0] b,
    input  wire        sub,
    output wire [15:0] res
);
    wire [15:0] b_eff;
    assign b_eff = sub ? ~b : b;
    assign res   = a + b_eff + {15'd0, sub};
endmodule`,
      checkerRules: {
        moduleName: "add_sub_16",
        requiredPorts: ["a", "b", "sub", "res"],
        requiredPatterns: [
          { pattern: "~\\s*b", label: "Đảo bit `b` (`~b`) khi thực hiện phép trừ" },
          { pattern: "\\+", label: "Thực hiện chung qua một phép cộng (`+`)" }
        ],
        expectCombinational: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Trong hai thông số trễ tổ hợp, thông số nào giới hạn tần số xung nhịp tối đa `f_max` của chip?",
        options: [
          "t_cd (đường nhanh nhất)",
          "t_pd (đường chậm nhất — Propagation Delay)",
          "Cả hai không ảnh hưởng đến f_max",
          "Glitch"
        ],
        answerIndex: 1,
        explanation: "Dữ liệu trên đường chậm nhất (`t_pd`) phải kịp ổn định trước cạnh Clock kế tiếp, nên `t_pd` quyết định chu kỳ tối thiểu."
      },
      {
        question: "Vì sao tuyệt đối KHÔNG nối ngõ ra mạch tổ hợp thẳng vào chân Clock của Flip-Flop?",
        options: [
          "Vì chân Clock nhạy cạnh, xung gai (Glitch) từ mạch tổ hợp sẽ làm Flip-Flop chốt sai dữ liệu rác.",
          "Vì Verilog cấm nối wire vào chân clk.",
          "Vì tốn thêm bit nhớ.",
          "Vì làm giảm điện áp VDD."
        ],
        answerIndex: 0,
        explanation: "Glitch chỉ tắt sau `t_pd`. Nếu nối vào chân Clock nhạy cạnh, mọi xung gai đều kích Flip-Flop chốt sai."
      }
    ],
    externalLinks: [
      { label: "Harris & Harris DDCA", url: "https://pages.hmc.edu/harris/ddca/" },
      { label: "MIT 6.111 Digital Systems Lab", url: "https://web.mit.edu/6.111/volume2/www/f2019/" }
    ]
  },
  {
    id: 7,
    week: 1,
    phase: 1,
    phaseName: "Chặng 1: Nền tảng Vi mạch & Tư duy Phần cứng",
    title: "Buổi 7: Mạch Tuần tự — D-Latch vs D-Flip-Flop & Bộ đếm 4-bit",
    subtitle: "Thanh ghi kích cạnh (posedge clk), viết mạch tuần tự đầu tiên bằng Non-Blocking (<=) & Bộ đếm có Enable",
    duration: "45 phút",
    scheduleSteps: ["12p D-Latch vs D-FF", "10p Ví dụ Bộ đếm", "18p Tự Code Thanh ghi Load", "5p Quiz kiểm tra"],
    professorNote:
      "Từ buổi 1 đến 6 ta chỉ làm mạch tổ hợp 'không nhớ'. Hôm nay ta chính thức đặt <strong>nhịp tim (Clock)</strong> vào con chip! Em hãy nhớ: ngành IC chuẩn dùng <strong>D-Flip-Flop (nhạy cạnh lên <code>posedge clk</code>)</strong> chứ không dùng Latch (nhạy mức). Và khi gán cho Flip-Flop trong <code>always @(posedge clk ...)</code>, hãy tập thói quen dùng mũi tên <code>&lt;=</code> ngay từ ngày đầu tiên!",
    diagramId: "timing-dff",
    diagramCaption: "Hình 1.7: Hai tầng D-Flip-Flop đồng bộ chốt dữ liệu tại cạnh lên của xung Clock.",
    theoryHtml: `
      <ul>
        <li><strong>D-Latch (Nhạy mức):</strong> Trong suốt khi <code>CLK == 1</code>, cửa mở toang cho dữ liệu (và mọi Glitch) trôi tuột từ D sang Q → Nguy hiểm trong thiết kế đồng bộ!</li>
        <li><strong>D-Flip-Flop (DFF — Nhạy cạnh):</strong> Chỉ chụp dữ liệu tại đúng khoảnh khắc cạnh lên <code>posedge clk</code>.</li>
        <li><strong>Mẫu code DFF có Reset chuẩn ASIC:</strong>
          <code>always @(posedge clk or negedge rst_n) begin if (!rst_n) q &lt;= 1'b0; else q &lt;= d; end</code>
        </li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Bộ đếm tăng 4-bit (Counter) có tín hiệu Reset thấp & Enable",
      walkthroughHtml:
        "Khi <code>!rst_n</code>, bộ đếm về <code>0</code> ngay lập tức. Khi bình thường và <code>en == 1</code>, tại mỗi cạnh lên <code>clk</code> thanh ghi tăng thêm <code>1</code> (tự tràn từ 15 về 0).",
      sampleCode: `module counter_4bit (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       en,
    output reg  [3:0] count
);
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            count <= 4'd0;
        end else if (en) begin
            count <= count + 4'd1;
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_counter;\n    reg clk=0, rst_n=0, en=0; wire [3:0] count;\n    always #5 clk = ~clk;\n    counter_4bit dut (.clk(clk), .rst_n(rst_n), .en(en), .count(count));\n    initial begin\n        #12; rst_n = 1; en = 1;\n        repeat (6) @(posedge clk);\n        #1; $display(\"Count sau 6 nhip = %d\", count);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 7: Thanh ghi 8-bit có chân Load (reg8_load)",
      promptHtml:
        "Viết module <code>reg8_load</code>: đồng bộ cạnh lên <code>clk</code>, Reset bất đồng bộ tích cực mức thấp <code>negedge rst_n</code> đưa <code>q &lt;= 8'd0</code>; khi <code>load == 1</code> thì nạp <code>d</code> vào <code>q</code>, ngược lại giữ nguyên giá trị cũ.",
      starterCode: `module reg8_load (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       load,
    input  wire [7:0] d,
    output reg  [7:0] q
);
    // TODO: Viet khoi always @(posedge clk or negedge rst_n) dung phep gan <=
    
endmodule`,
      hint: "Bên trong `always @(posedge clk or negedge rst_n)`: kiểm tra `if (!rst_n) q <= 8'd0; else if (load) q <= d;`.",
      solutionCode: `module reg8_load (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       load,
    input  wire [7:0] d,
    output reg  [7:0] q
);
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            q <= 8'd0;
        end else if (load) begin
            q <= d;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "reg8_load",
        requiredPorts: ["clk", "rst_n", "load", "d", "q"],
        requiredPatterns: [
          { pattern: "posedge\\s+clk", label: "Kích cạnh lên xung nhịp (`posedge clk`)" },
          { pattern: "negedge\\s+rst_n", label: "Reset bất đồng bộ mức thấp (`negedge rst_n`)" },
          { pattern: "<=", label: "Sử dụng phép gán Non-Blocking (`<=`) cho thanh ghi" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Sự khác nhau căn bản nhất giữa D-Latch và D-Flip-Flop là gì?",
        options: [
          "D-Latch nhạy mức (trong suốt khi CLK tích cực), còn D-Flip-Flop nhạy cạnh (chỉ lấy mẫu tại cạnh chuyển mức CLK).",
          "D-Latch có xung nhịp nhanh hơn gấp 10 lần.",
          "D-Flip-Flop không lưu được bit 1.",
          "Không có gì khác nhau."
        ],
        answerIndex: 0,
        explanation: "D-Flip-Flop cô lập hoàn toàn đầu vào và đầu ra theo từng chu kỳ Clock nhờ chỉ mở cửa tại đúng cạnh Clock."
      },
      {
        question: "Trong khối `always @(posedge clk or negedge rst_n)` của Flip-Flop, phép gán nào đúng chuẩn?",
        options: [
          "Phép gán Blocking (`=`)",
          "Phép gán Non-Blocking (`<=`)",
          "Từ khóa `assign`",
          "Tùy thích, cái nào cũng được"
        ],
        answerIndex: 1,
        explanation: "Mọi Flip-Flop đều phải dùng Non-Blocking (`<=`). Ta sẽ giải phẫu sâu nguyên nhân ở Buổi 12!"
      }
    ],
    externalLinks: [
      { label: "HDLBits: D Flip-Flop (Dff)", url: "https://hdlbits.01xz.net/wiki/Dff" },
      { label: "HDLBits: 4-bit Counter (Count15)", url: "https://hdlbits.01xz.net/wiki/Count15" }
    ]
  },
  {
    id: 8,
    week: 2,
    phase: 1,
    phaseName: "Chặng 1: Nền tảng Vi mạch & Tư duy Phần cứng",
    title: "Buổi 8: Timing Sống còn — Setup, Hold, Clock Skew & Tính f_max",
    subtitle: "Hai bất đẳng thức STA kinh điển & thực hành trực tiếp trên Phòng Lab Tương tác",
    duration: "50 phút",
    scheduleSteps: ["14p Phương trình Setup/Hold", "12p Giải bài tập mẫu", "19p Lab STA + Code Pipeline", "5p Quiz kiểm tra"],
    professorNote:
      "Buổi cuối Chặng 1 này là buổi 'gỡ điểm' cực mạnh khi đi phỏng vấn! 90% sinh viên ra trường chỉ biết code chạy đúng trên simulator mà không tính nổi tần số tối đa <code>f_max</code> của mạch mình. Hãy khắc cốt ghi tâm: <strong>Lỗi Setup giảm tần số Clock là cứu được; nhưng lỗi Hold giảm tần số xuống 1 Hz chip VẪN CHẾT!</strong>",
    diagramId: "timing-dff",
    diagramCaption: "Hình 1.8: Mô hình đường truyền Register-to-Register để phân tích Setup Time, Hold Time và Clock Skew.",
    theoryHtml: `
      <div class="formula-box">
        <strong>1. Setup Check (Đường chậm nhất):</strong> t<sub>cq(max)</sub> + t<sub>comb(max)</sub> + t<sub>su</sub> &le; T<sub>clk</sub> + t<sub>skew</sub><br/>
        &rArr; T<sub>min</sub> = t<sub>cq(max)</sub> + t<sub>comb(max)</sub> + t<sub>su</sub> - t<sub>skew</sub> &nbsp;|&nbsp; f<sub>max</sub> = 1 / T<sub>min</sub><br/><br/>
        <strong>2. Hold Check (Đường nhanh nhất — ĐỘC LẬP T<sub>clk</sub>):</strong> t<sub>cq(min)</sub> + t<sub>comb(min)</sub> &ge; t<sub>h</sub> + t<sub>skew</sub>
      </div>
      <ul>
        <li><strong>Setup Time (<code>t<sub>su</sub></code>):</strong> Thời gian dữ liệu phải đứng yên TRƯỚC cạnh lên Clock.</li>
        <li><strong>Hold Time (<code>t<sub>h</sub></code>):</strong> Thời gian dữ liệu phải đứng yên SAU cạnh lên Clock.</li>
        <li><strong>Clock Skew (<code>t<sub>skew</sub> = t<sub>clk2</sub> - t<sub>clk1</sub></code>):</strong> Skew dương giúp lợi cho Setup nhưng làm Hold dễ vi phạm hơn!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Chèn 1 tầng thanh ghi (Pipeline) rút ngắn t_comb để đạt f_max cao",
      walkthroughHtml:
        "Giả sử phép tính <code>(a + b) + c + d</code> quá dài gây Setup Violation. Ta tách làm 2 tầng FF: nhịp 1 tính <code>s1 &lt;= a + b;</code>, nhịp 2 cộng tiếp. Khi đó <code>t_comb_max</code> giảm đi một nửa!",
      sampleCode: `module adder_2stage_pipe (
    input  wire       clk,
    input  wire       rst_n,
    input  wire [7:0] a, b, c,
    output reg  [9:0] sum_out
);
    reg [8:0] sum_ab_reg;
    reg [7:0] c_d1;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            sum_ab_reg <= 9'd0;
            c_d1       <= 8'd0;
            sum_out    <= 10'd0;
        end else begin
            // Tang 1: Chi cong a + b va giu c sang nhip sau
            sum_ab_reg <= a + b;
            c_d1       <= c;
            // Tang 2: Cong tiep voi c_d1 -> Chia doi do tre to hop!
            sum_out    <= sum_ab_reg + c_d1;
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_pipe;\n    reg clk=0, rst_n=0; reg [7:0] a=10, b=20, c=30; wire [9:0] sum_out;\n    always #5 clk = ~clk;\n    adder_2stage_pipe dut (.clk(clk), .rst_n(rst_n), .a(a), .b(b), .c(c), .sum_out(sum_out));\n    initial begin\n        #12; rst_n = 1;\n        repeat (3) @(posedge clk);\n        #1; $display(\"Sum (sau 2 nhip tre) = %d\", sum_out);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 8: Tách Pipeline 2 tầng cho phép tính (a * b) + c",
      promptHtml:
        "Để sửa lỗi Setup Violation trên phép tính <code>(a * b) + c</code> (8-bit), hãy hoàn thiện module <code>mac_pipe_8b</code>: tầng 1 tính <code>prod_reg &lt;= a * b;</code> và trễ <code>c_d1 &lt;= c;</code>; tầng 2 tính <code>y &lt;= prod_reg + c_d1;</code>.",
      starterCode: `module mac_pipe_8b (
    input  wire        clk,
    input  wire        rst_n,
    input  wire [7:0]  a, b,
    input  wire [15:0] c,
    output reg  [15:0] y
);
    reg [15:0] prod_reg, c_d1;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            prod_reg <= 16'd0;
            c_d1     <= 16'd0;
            y        <= 16'd0;
        end else begin
            // TODO: Hoan thien pipeline 2 tang dung Non-Blocking <=
            
        end
    end
endmodule`,
      hint: "Viết `prod_reg <= a * b; c_d1 <= c; y <= prod_reg + c_d1;` bên trong nhánh `else`.",
      solutionCode: `module mac_pipe_8b (
    input  wire        clk,
    input  wire        rst_n,
    input  wire [7:0]  a, b,
    input  wire [15:0] c,
    output reg  [15:0] y
);
    reg [15:0] prod_reg, c_d1;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            prod_reg <= 16'd0;
            c_d1     <= 16'd0;
            y        <= 16'd0;
        end else begin
            prod_reg <= a * b;
            c_d1     <= c;
            y        <= prod_reg + c_d1;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "mac_pipe_8b",
        requiredPorts: ["clk", "rst_n", "a", "b", "c", "y"],
        requiredPatterns: [
          { pattern: "prod_reg\\s*<=\\s*a\\s*\\*\\s*b", label: "Tính tích `a * b` lưu vào `prod_reg`" },
          { pattern: "c_d1\\s*<=\\s*c", label: "Giữ đồng bộ toán hạng `c` qua `c_d1`" },
          { pattern: "y\\s*<=\\s*prod_reg\\s*\\+\\s*c_d1", label: "Cộng tầng 2 `prod_reg + c_d1` xuất ra `y`" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Một đường truyền có `t_cq = 0.5 ns`, `t_comb(max) = 4.0 ns`, `t_su = 0.5 ns`, `t_skew = 0`. Tần số tối đa `f_max` là bao nhiêu?",
        options: ["100 MHz", "200 MHz", "250 MHz", "400 MHz"],
        answerIndex: 1,
        explanation: "T_min = 0.5 + 4.0 + 0.5 = 5.0 ns -> f_max = 1 / 5.0 ns = 200 MHz."
      },
      {
        question: "Vì sao chip bị lỗi Hold Violation sau khi đúc silicon không thể sửa bằng cách giảm tần số xung nhịp?",
        options: [
          "Vì phương trình Hold (`t_cq_min + t_comb_min >= t_h + t_skew`) không hề chứa chu kỳ T_clk.",
          "Vì giảm xung nhịp làm chip nóng hơn.",
          "Vì Hold phụ thuộc vào số lượng cổng XOR.",
          "Vì Flip-Flop không có chân Reset."
        ],
        answerIndex: 0,
        explanation: "Hold kiểm tra ngay tại cùng 1 cạnh Clock nên hoàn toàn độc lập với chu kỳ `T_clk`."
      }
    ],
    externalLinks: [
      { label: "Phòng Lab 1: Máy tính STA ngay trong web", url: "#labs" },
      { label: "UC Berkeley EECS 151", url: "https://inst.eecs.berkeley.edu/~eecs151/" }
    ]
  }
);
