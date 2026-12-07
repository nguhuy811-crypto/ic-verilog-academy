window.ICAcademy = window.ICAcademy || { lessons: [], resources: {} };

window.ICAcademy.lessons.push(
  {
    id: 9,
    week: 2,
    phase: 2,
    phaseName: "Chặng 2: Verilog RTL chuẩn Tổng hợp ASIC",
    title: "Buổi 9: Giải ngố wire vs reg, Hệ 4 trạng thái & Parameter",
    subtitle: "Hiểu đúng bản chất reg không phải Flip-Flop, trạng thái X/Z và dùng parameter vs localparam",
    duration: "45 phút",
    scheduleSteps: ["12p Lý thuyết wire vs reg", "10p Ví dụ Parity Tham số", "18p Tự Code Bộ so sánh", "5p Quiz chốt kiến thức"],
    professorNote:
      "Bắt đầu Chặng 2! Hôm nay thầy giải quyết dứt điểm hiểu lầm lớn nhất của sinh viên: <strong><code>reg</code> trong Verilog KHÔNG tự động sinh ra Flip-Flop!</strong> Tên gọi 'reg' là quy tắc cú pháp cho phép em gán giá trị bên trong khối <code>always</code>. Nếu đặt <code>reg</code> trong <code>always @(*)</code>, nó chỉ tạo ra mạch tổ hợp thuần túy!",
    diagramId: "verilog-module",
    diagramCaption: "Hình 2.1: Quy tắc chọn kiểu wire (cho assign/module con) vs reg (cho vế trái bên trong always).",
    theoryHtml: `
      <ul>
        <li><strong><code>wire</code> vs <code>reg</code>:</strong> Vế trái của <code>assign</code> dùng <code>wire</code>. Vế trái trong <code>always</code> dùng <code>reg</code>. Còn phần cứng sinh ra là Tổ hợp hay Flip-Flop là do <code>@(*)</code> hay <code>@(posedge clk)</code> quyết định!</li>
        <li><strong>Hệ 4 giá trị (<code>0, 1, X, Z</code>):</strong> <code>X</code> = không xác định (quên Reset hoặc 2 nguồn chập nhau); <code>Z</code> = tổng trở cao (chỉ dùng cho chân I/O 2 chiều ngoài chip, không dùng bus nội bộ ASIC).</li>
        <li><strong><code>parameter</code> vs <code>localparam</code>:</strong> <code>parameter</code> cho phép module cha ghi đè khi gọi; <code>localparam</code> là hằng số nội bộ cố định (như mã trạng thái FSM).</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Khối tính Parity tham số hóa dùng reg cho mạch tổ hợp",
      walkthroughHtml:
        "Để ý chân <code>output reg parity_even</code> nằm trong khối <code>always @(*)</code> — sau tổng hợp chỉ sinh ra cây cổng XOR (0 Flip-Flop!).",
      sampleCode: `module parity_gen #(
    parameter W = 8
) (
    input  wire [W-1:0] data_in,
    output reg          parity_even // Dung reg vi gan trong always @(*)
);
    localparam INVERT = 1'b0;

    always @(*) begin
        parity_even = (^data_in) ^ INVERT; // Reduction XOR tat ca W bit
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_parity;\n    reg [7:0] d; wire p;\n    parity_gen #(.W(8)) dut (.data_in(d), .parity_even(p));\n    initial begin\n        d = 8'b0000_0111; #10; $display(\"d=%b -> parity=%b\", d, p);\n        d = 8'b0000_0011; #10; $display(\"d=%b -> parity=%b\", d, p);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 9: Bộ so sánh tham số hóa (comparator_param)",
      promptHtml:
        "Viết module <code>comparator_param #(parameter W = 8)</code> nhận <code>a, b [W-1:0]</code> và xuất <code>output reg eq, gt</code> bằng khối <code>always @(*)</code> (tổng hợp thành mạch tổ hợp, 0 Flip-Flop).",
      starterCode: `module comparator_param #(
    parameter W = 8
) (
    input  wire [W-1:0] a,
    input  wire [W-1:0] b,
    output reg          eq,
    output reg          gt
);
    // TODO: Dung always @(*) tinh eq = (a == b) va gt = (a > b)
    
endmodule`,
      hint: "Bên trong `always @(*) begin eq = (a == b); gt = (a > b); end` — nhớ dùng phép gán `=` nhé!",
      solutionCode: `module comparator_param #(
    parameter W = 8
) (
    input  wire [W-1:0] a,
    input  wire [W-1:0] b,
    output reg          eq,
    output reg          gt
);
    always @(*) begin
        eq = (a == b);
        gt = (a > b);
    end
endmodule`,
      checkerRules: {
        moduleName: "comparator_param",
        requiredPorts: ["a", "b", "eq", "gt"],
        requiredPatterns: [
          { pattern: "\\bparameter\\s+W\\b", label: "Khai báo tham số `parameter W`" },
          { pattern: "\\balways\\s*@\\s*\\(\\s*\\*\\s*\\)", label: "Dùng khối tổ hợp `always @(*)`" }
        ],
        expectCombinational: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Một biến `output reg [3:0] y` được gán đủ mọi nhánh trong `always @(*)`. Sau Synthesis nó là linh kiện gì?",
        options: [
          "4 con D-Flip-Flop",
          "Mạch tổ hợp thuần túy (0 Flip-Flop)",
          "RAM 4-bit",
          "Bị báo lỗi cú pháp"
        ],
        answerIndex: 1,
        explanation: "Danh sách nhạy `always @(*)` không có `posedge/negedge clk` nên biến `reg` chỉ sinh ra cổng logic tổ hợp."
      },
      {
        question: "Trạng thái `X` trong mô phỏng Verilog thường xuất hiện khi nào?",
        options: [
          "Thanh ghi chưa Reset lúc mở nguồn hoặc có 2 nguồn cùng lái 0 và 1 vào chung 1 dây `wire`.",
          "Khi dùng phép cộng.",
          "Khi xung nhịp chạy 100 MHz.",
          "Khi khai báo `localparam`."
        ],
        answerIndex: 0,
        explanation: "Quên Reset hoặc chập mạch multi-driver là hai nguyên nhân hàng đầu gây ra giá trị đỏ `X` trên waveform."
      }
    ],
    externalLinks: [
      { label: "ChipVerify: Verilog Data Types", url: "https://www.chipverify.com/verilog/verilog-data-types" },
      { label: "HDLBits: Reduction Operators", url: "https://hdlbits.01xz.net/wiki/Reduction" }
    ]
  },
  {
    id: 10,
    week: 2,
    phase: 2,
    phaseName: "Chặng 2: Verilog RTL chuẩn Tổng hợp ASIC",
    title: "Buổi 10: Mạch Tổ hợp với always @(*) — if-else, case & Priority",
    subtitle: "So sánh cấu trúc song song case vs chuỗi ưu tiên if-else-if và cách viết Priority Encoder 4-bit",
    duration: "45 phút",
    scheduleSteps: ["12p case vs if-else-if", "10p Ví dụ Bộ giải mã 7-đoạn", "18p Tự Code Priority Encoder", "5p Quiz chốt kiến thức"],
    professorNote:
      "Khi mạch tổ hợp có nhiều trường hợp (như giải mã LED 7 đoạn, giải mã Opcode CPU), viết <code>assign</code> lồng nhau sẽ cực kỳ rối mắt. Lúc đó ta dùng <code>always @(*)</code> kết hợp <code>case</code> hoặc <code>if-else</code>. Hãy lưu ý: chuỗi <code>if ... else if ...</code> dài tạo cấu trúc ưu tiên nối đuôi (chậm hơn), còn <code>case</code> tạo mạch MUX song song cân bằng (nhanh hơn)!",
    diagramId: "comb-alu",
    diagramCaption: "Hình 2.2: Lệnh case tổng hợp thành mạch chọn song song cân bằng độ trễ, trong khi chuỗi if-else-if tạo bậc thang ưu tiên.",
    theoryHtml: `
      <ul>
        <li><strong>Luôn dùng <code>always @(*)</code>:</strong> Không liệt kê tay <code>always @(a or b)</code> để tránh thiếu biến gây lỗi Simulation-Synthesis Mismatch!</li>
        <li><strong><code>case</code> vs <code>casez</code>:</strong> <code>case</code> so khớp chính xác; <code>casez</code> cho phép dùng ký tự đại diện <code>?</code> (Don't-Care) — cực kỳ gọn khi viết Priority Encoder!</li>
        <li><strong>Luôn dùng Blocking (<code>=</code>)</strong> bên trong <code>always @(*)</code>.</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Bộ giải mã BCD sang LED 7 đoạn (Active-Low) dùng case",
      walkthroughHtml:
        "Bản chất bảng chân trị LED 7 đoạn có 10 trường hợp rõ ràng nên viết bằng <code>case (bcd)</code> đọc một lần là hiểu ngay và luôn kèm nhánh <code>default:</code> an toàn.",
      sampleCode: `module bcd_to_7seg (
    input  wire [3:0] bcd,
    output reg  [6:0] seg // g,f,e,d,c,b,a (tich cuc thap)
);
    always @(*) begin
        case (bcd)
            4'd0: seg = 7'b100_0000;
            4'd1: seg = 7'b111_1001;
            4'd2: seg = 7'b010_0100;
            4'd3: seg = 7'b011_0000;
            4'd4: seg = 7'b001_1001;
            default: seg = 7'b111_1111; // Tat tat ca neu ngoai 0..4
        endcase
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_7seg;\n    reg [3:0] bcd; wire [6:0] seg;\n    bcd_to_7seg dut (.bcd(bcd), .seg(seg));\n    initial begin\n        bcd = 4'd0; #10; $display(\"bcd=%d -> seg=%b\", bcd, seg);\n        bcd = 4'd2; #10; $display(\"bcd=%d -> seg=%b\", bcd, seg);\n        bcd = 4'd9; #10; $display(\"bcd=%d -> seg=%b\", bcd, seg);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 10: Bộ mã hóa ưu tiên 4-to-2 (Priority Encoder)",
      promptHtml:
        "Viết module <code>prio_enc_4to2</code> nhận 4 đường yêu cầu ngắt <code>req [3:0]</code>, xuất chỉ số bit cao nhất đang bằng 1 ra <code>code [1:0]</code> (bit 3 ưu tiên cao nhất &rarr; <code>2'd3</code>) và cờ báo hợp lệ <code>valid</code> (<code>1</code> nếu có ít nhất 1 bit = 1).",
      starterCode: `module prio_enc_4to2 (
    input  wire [3:0] req,
    output reg  [1:0] code,
    output reg        valid
);
    always @(*) begin
        // TODO: Dung if - else if uu tien tu req[3] xuong req[0] (nho co else!)
        
    end
endmodule`,
      hint: "Gán mặc định `code = 2'd0; valid = 1'b1;` ở đầu khối, sau đó dùng `if (req[3]) code = 2'd3; else if (req[2]) ... else begin code = 2'd0; valid = 1'b0; end`.",
      solutionCode: `module prio_enc_4to2 (
    input  wire [3:0] req,
    output reg  [1:0] code,
    output reg        valid
);
    always @(*) begin
        valid = 1'b1;
        if (req[3])      code = 2'd3;
        else if (req[2]) code = 2'd2;
        else if (req[1]) code = 2'd1;
        else if (req[0]) code = 2'd0;
        else begin
            code  = 2'd0;
            valid = 1'b0;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "prio_enc_4to2",
        requiredPorts: ["req", "code", "valid"],
        requiredPatterns: [
          { pattern: "\\balways\\s*@\\s*\\(\\s*\\*\\s*\\)", label: "Dùng `always @(*)`" },
          { pattern: "req\\s*\\[\\s*3\\s*\\]", label: "Kiểm tra bit ưu tiên cao nhất `req[3]`" },
          { pattern: "\\belse\\b", label: "Có nhánh `else` chốt trạng thái mặc định" }
        ],
        expectCombinational: true,
        forbidInRtl: true,
        forbidLatch: true
      }
    },
    quiz: [
      {
        question: "Tại sao luôn phải viết `always @(*)` thay vì tự gõ `always @(a or b)`?",
        options: [
          "Vì tự gõ dễ bỏ sót tín hiệu đọc trong khối, gây ra sự khác biệt giữa mô phỏng và mạch thật sau tổng hợp.",
          "Vì `always @(*)` chạy được Clock.",
          "Vì Verilog-2001 cấm `always @(a or b)`.",
          "Vì nó tự động thêm Flip-Flop."
        ],
        answerIndex: 0,
        explanation: "Thiếu tín hiệu trong Sensitivity List khiến simulator không đánh giá lại khối khi biến đó thay đổi, trong khi synthesis vẫn nối dây thật."
      },
      {
        question: "Cấu trúc `casez` khác `case` thông thường ở điểm nào?",
        options: [
          "Cho phép sử dụng dấu `?` (hoặc `z`) để đại diện cho bit Don't-Care khi so khớp.",
          "Chỉ chạy với số có dấu.",
          "Tạo ra Latch.",
          "Chỉ dùng trong Testbench."
        ],
        answerIndex: 0,
        explanation: "`casez` coi `z` hoặc `?` là Don't-Care giúp viết Priority Encoder hoặc giải mã bit mặt nạ cực gọn."
      }
    ],
    externalLinks: [
      { label: "HDLBits: Alwaysblock1", url: "https://hdlbits.01xz.net/wiki/Alwaysblock1" },
      { label: "HDLBits: Priority Encoder (Always casez)", url: "https://hdlbits.01xz.net/wiki/Always_casez" }
    ]
  },
  {
    id: 11,
    week: 2,
    phase: 2,
    phaseName: "Chặng 2: Verilog RTL chuẩn Tổng hợp ASIC",
    title: "Buổi 11: Cạm bẫy #1 — Unintended Latch & 3 Luật Diệt sạch Latch",
    subtitle: "Tại sao quên else/default lại đẻ ra chốt Latch và thói quen Default Assignment ở đầu khối always @(*)",
    duration: "50 phút",
    scheduleSteps: ["14p Cơ chế sinh Latch", "10p So sánh Good vs Bad", "21p Tự Code Sửa lỗi Latch", "5p Quiz kiểm tra"],
    professorNote:
      "Nếu em đi thi bài test code tại Renesas hay Marvell mà để lọt một con <strong>Unintended Latch</strong> trong khối tổ hợp, bài của em gần như bị loại thẳng tay! Lý do rất đơn giản: trong <code>always @(*)</code>, cứ nhánh nào em KHÔNG gán giá trị cho biến ngõ ra, Verilog hiểu là em muốn giữ giá trị cũ &rarr; công cụ tổng hợp buộc phải nhét một con D-Latch vào chip.",
    diagramId: "latch-trap",
    diagramCaption: "Hình 2.3: Thiếu else/default tạo vòng hồi tiếp thành D-Latch nhạy mức; gán đủ nhánh sinh ra MUX tổ hợp thuần túy.",
    theoryHtml: `
      <div class="callout callout-danger">
        <strong>Ba luật vàng triệt tiêu 100% Unintended Latch:</strong>
        <ol>
          <li><strong>Gán giá trị mặc định (Default Assignment) ngay đầu khối <code>always @(*)</code></strong> cho TẤT CẢ các biến ngõ ra được gán bên trong khối đó!</li>
          <li>Mọi lệnh <code>if</code> không có default ở đầu phải có đủ nhánh <code>else</code>.</li>
          <li>Mọi lệnh <code>case</code> phải luôn có nhánh <code>default:</code>.</li>
        </ol>
      </div>
      <p>Ghi nhớ thêm paper của Clifford Cummings: <strong>không lạm dụng</strong> chỉ thị cũ <code>// synopsys full_case parallel_case</code> để che giấu lỗi thiếu nhánh!</p>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Bộ điều khiển trạng thái không bao giờ dính Latch nhờ Default Assignment",
      walkthroughHtml:
        "Chỉ cần 2 dòng gán mặc định ngay dưới <code>always @(*) begin</code> (<code>out_bus = 4'b0; err = 1'b0;</code>), bên dưới em thoải mái viết <code>if</code> mà không có <code>else</code> cũng tuyệt đối không sinh ra Latch!",
      sampleCode: `module safe_comb_ctrl (
    input  wire       en,
    input  wire [1:0] mode,
    output reg  [3:0] out_bus,
    output reg        err_flag
);
    always @(*) begin
        // Gan mac dinh tat ca bien ngo ra ngay dau khoi!
        out_bus  = 4'b0000;
        err_flag = 1'b0;

        if (en) begin
            case (mode)
                2'b00:   out_bus = 4'b0001;
                2'b01:   out_bus = 4'b0010;
                2'b10:   out_bus = 4'b0100;
                default: err_flag = 1'b1; // mode 2'b11 bao loi, out_bus van giu 4'b0000!
            endcase
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_safe_comb;\n    reg en; reg [1:0] mode; wire [3:0] out_bus; wire err_flag;\n    safe_comb_ctrl dut (.en(en), .mode(mode), .out_bus(out_bus), .err_flag(err_flag));\n    initial begin\n        en = 1; mode = 2'b01; #10; $display(\"out=%b err=%b\", out_bus, err_flag);\n        en = 0; mode = 2'b11; #10; $display(\"en=0 -> out=%b err=%b (phai reset ve 0!)\", out_bus, err_flag);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 11: Vá lỗi Unintended Latch cho Bộ điều khiển hướng",
      promptHtml:
        "Đoạn starter code dưới đây mô phỏng bài toán bàn phím mũi tên (lấy cảm hứng từ HDLBits <code>Always nolatches</code>): nhận mã phím 16-bit <code>scancode</code> (<code>16'he06b</code> = left, <code>16'he072</code> = down, <code>16'he074</code> = right, <code>16'he075</code> = up). Hiện nó đang dính 4 con Latch! Hãy sửa lại để 0 Latch!",
      starterCode: `module arrow_keys_nolatch (
    input  wire [15:0] scancode,
    output reg         left,
    output reg         down,
    output reg         right,
    output reg         up
);
    always @(*) begin
        // TODO: Gan gia tri mac dinh = 1'b0 cho ca 4 ngo ra o day, va them default cho case!
        case (scancode)
            16'he06b: left  = 1'b1;
            16'he072: down  = 1'b1;
            16'he074: right = 1'b1;
            16'he075: up    = 1'b1;
        endcase
    end
endmodule`,
      hint: "Gán `left = 1'b0; down = 1'b0; right = 1'b0; up = 1'b0;` ngay trước lệnh `case`, và thêm `default: ;` ở cuối `case`.",
      solutionCode: `module arrow_keys_nolatch (
    input  wire [15:0] scancode,
    output reg         left,
    output reg         down,
    output reg         right,
    output reg         up
);
    always @(*) begin
        left  = 1'b0;
        down  = 1'b0;
        right = 1'b0;
        up    = 1'b0;
        case (scancode)
            16'he06b: left  = 1'b1;
            16'he072: down  = 1'b1;
            16'he074: right = 1'b1;
            16'he075: up    = 1'b1;
            default: ;
        endcase
    end
endmodule`,
      checkerRules: {
        moduleName: "arrow_keys_nolatch",
        requiredPorts: ["scancode", "left", "down", "right", "up"],
        requiredPatterns: [
          { pattern: "\\bdefault\\b", label: "Có nhánh `default:` trong lệnh `case`" },
          { pattern: "left\\s*=\\s*1'b0", label: "Gán mặc định `left = 1'b0` đầu khối `always @(*)`" }
        ],
        expectCombinational: true,
        forbidInRtl: true,
        forbidLatch: true
      }
    },
    quiz: [
      {
        question: "Cách đơn giản và an toàn nhất để tránh 100% Unintended Latch trong `always @(*)` là gì?",
        options: [
          "Đặt gán giá trị mặc định (Default Assignment) cho toàn bộ các biến ngõ ra ngay đầu khối `always @(*)` và luôn có `default:` trong `case`.",
          "Thêm `// synopsys full_case`.",
          "Dùng dấu `<=` trong `always @(*)`.",
          "Đổi tất cả cổng thành `input`."
        ],
        answerIndex: 0,
        explanation: "Gán mặc định ngay dòng đầu bảo đảm mọi biến luôn nhận giá trị mới xác định ở mọi trường hợp."
      },
      {
        question: "Vì sao Unintended Latch bị coi là lỗi nghiêm trọng trong thiết kế ASIC đồng bộ?",
        options: [
          "Vì Latch trong suốt ở mức tích cực, truyền Glitch và làm rối loạn công cụ phân tích STA.",
          "Vì Latch không hoạt động với điện áp 3.3V.",
          "Vì Latch không có chân D.",
          "Vì Verilog không mô phỏng được Latch."
        ],
        answerIndex: 0,
        explanation: "Latch nhạy mức tạo ra vòng hồi tiếp timing khó kiểm soát cho công cụ STA và cực dễ dính Glitch."
      }
    ],
    externalLinks: [
      { label: "HDLBits: Avoiding Latches", url: "https://hdlbits.01xz.net/wiki/Always_nolatches" },
      { label: "Sunburst Design: Evil Twins full_case", url: "http://www.sunburst-design.com/papers/" }
    ]
  },
  {
    id: 12,
    week: 2,
    phase: 2,
    phaseName: "Chặng 2: Verilog RTL chuẩn Tổng hợp ASIC",
    title: "Buổi 12: Blocking (=) vs Non-Blocking (<=) & Event Queue",
    subtitle: "Giải phẫu vùng Active vs NBA và chứng minh vì sao dấu (=) giết chết thanh ghi dịch 3 tầng",
    duration: "50 phút",
    scheduleSteps: ["15p Verilog Event Queue", "10p Ví dụ Thanh ghi dịch", "20p Tự Code & Thử Linter", "5p Quiz & Lab 3"],
    professorNote:
      "Chào mừng em đến buổi học quan trọng nhất của toàn bộ ngôn ngữ Verilog! Em hãy mở <strong>Lab 3 trong tab Phòng Lab Tương tác</strong> song song với bài này để tận mắt nhìn thấy sự hủy diệt khi dùng <code>=</code> cho Flip-Flop. Và tin vui: trình chấm code RTL ngay dưới bài này đã được Thầy cài sẵn bộ soi lỗi <code>=</code> trong <code>always @(posedge clk)</code> để bắt lỗi hộ em!",
    diagramId: "nba-vs-ba",
    diagramCaption: "Hình 2.4: Thanh ghi dịch 3 tầng: Non-blocking (<=) giữ nguyên 3 Flip-Flop nối tiếp; Blocking (=) gộp tất cả thành 1 Flip-Flop duy nhất!",
    theoryHtml: `
      <ol>
        <li><strong>Active Region:</strong> Đánh giá biểu thức và <strong>cập nhật ngay lập tức</strong> phép gán Blocking (<code>=</code>).</li>
        <li><strong>NBA (Non-Blocking Assignment) Region:</strong> Chỉ sau khi tính xong MỌI vế phải ở Active Region, simulator mới <strong>đồng loạt cập nhật</strong> vế trái của các lệnh <code>&lt;=</code>!</li>
      </ol>
      <p>Nếu viết <code>q1 = d; q2 = q1; q3 = q2;</code> trong <code>always @(posedge clk)</code>, biến <code>q1</code> đổi ngay lập tức nên <code>q2, q3</code> đọc luôn giá trị mới của <code>d</code> trong 1 chu kỳ &rarr; 2 thanh ghi bị tiêu biến! Ngược lại, dùng <code>&lt;=</code> giúp cả 3 tầng đọc giá trị cũ trước khi cập nhật đồng loạt giống hệt Flip-Flop thật.</p>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Thanh ghi dịch 4-bit dịch phải (Shift Register) dùng Non-Blocking <=",
      walkthroughHtml:
        "Chỉ cần 1 dòng ghép bit <code>q &lt;= {d_in, q[3:1]};</code> hoặc viết tách từng bit <code>q[3] &lt;= d_in; q[2] &lt;= q[3]; ...</code> đều tổng hợp ra đúng 4 D-Flip-Flop nối tiếp.",
      sampleCode: `module shift_reg_4b (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       d_in,
    output reg  [3:0] q
);
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            q <= 4'b0000;
        end else begin
            // Dich vao bit cao, day bit thap ra ngoai bang <=
            q <= {d_in, q[3:1]};
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_shift4;\n    reg clk=0, rst_n=0, d_in=1; wire [3:0] q;\n    always #5 clk = ~clk;\n    shift_reg_4b dut (.clk(clk), .rst_n(rst_n), .d_in(d_in), .q(q));\n    initial begin\n        #12; rst_n = 1;\n        repeat (4) begin @(posedge clk); #1; $display(\"q=%b\", q); end\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 12: Thanh ghi dịch 3 tầng riêng biệt (q1, q2, q3)",
      promptHtml:
        "Hãy viết module <code>shift_3stage</code> có 3 thanh ghi tuần tự <code>q1, q2, q3</code>. Khi Reset <code>!rst_n</code> đặt tất cả về <code>0</code>; khi bình thường dịch <code>d_in &rarr; q1 &rarr; q2 &rarr; q3</code>. <em>Thử gõ dấu <code>=</code> trước rồi bấm Chấm Code để xem Giáo sư bắt lỗi thế nào, sau đó sửa lại thành <code>&lt;=</code> nhé!</em>",
      starterCode: `module shift_3stage (
    input  wire clk,
    input  wire rst_n,
    input  wire d_in,
    output reg  q1,
    output reg  q2,
    output reg  q3
);
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            q1 <= 1'b0;
            q2 <= 1'b0;
            q3 <= 1'b0;
        end else begin
            // TODO: Dich d_in -> q1 -> q2 -> q3 bang Non-Blocking (<=)
            
        end
    end
endmodule`,
      hint: "Viết `q1 <= d_in; q2 <= q1; q3 <= q2;` trong nhánh `else`.",
      solutionCode: `module shift_3stage (
    input  wire clk,
    input  wire rst_n,
    input  wire d_in,
    output reg  q1,
    output reg  q2,
    output reg  q3
);
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            q1 <= 1'b0;
            q2 <= 1'b0;
            q3 <= 1'b0;
        end else begin
            q1 <= d_in;
            q2 <= q1;
            q3 <= q2;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "shift_3stage",
        requiredPorts: ["clk", "rst_n", "d_in", "q1", "q2", "q3"],
        requiredPatterns: [
          { pattern: "q1\\s*<=\\s*d_in", label: "Gán `q1 <= d_in` bằng Non-Blocking" },
          { pattern: "q2\\s*<=\\s*q1", label: "Gán `q2 <= q1` bằng Non-Blocking" },
          { pattern: "q3\\s*<=\\s*q2", label: "Gán `q3 <= q2` bằng Non-Blocking" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Với `a = 1, b = 0` ban đầu, sau 1 cạnh lên `posedge clk` của `a <= b; b <= a;`, giá trị mới là gì?",
        options: [
          "a = 0, b = 0",
          "a = 1, b = 1",
          "a = 0, b = 1 (hoán đổi giá trị hoàn hảo)",
          "Không xác định"
        ],
        answerIndex: 2,
        explanation: "Vế phải được đọc hết ở pha Active (`b=0`, `a=1`) rồi mới cập nhật đồng loạt vào vế trái ở pha NBA (`a<=0`, `b<=1`)."
      },
      {
        question: "Nếu dùng `q1 = d_in; q2 = q1; q3 = q2;` trong `always @(posedge clk)`, điều gì xảy ra?",
        options: [
          "Cả 3 thanh ghi cùng nhảy lên giá trị `d_in` trong 1 chu kỳ (mất chức năng dịch).",
          "Dịch chậm hơn 1 chu kỳ.",
          "Tiết kiệm công suất.",
          "Không có khác biệt."
        ],
        answerIndex: 0,
        explanation: "Phép gán `=` cập nhật ngay lập tức nên `q2` và `q3` đọc nhầm giá trị mới của `q1`."
      }
    ],
    externalLinks: [
      { label: "Phòng Lab 3: Mô phỏng Blocking vs Non-Blocking", url: "#labs" },
      { label: "HDLBits: 4-bit Shift Register (Shift4)", url: "https://hdlbits.01xz.net/wiki/Shift4" },
      { label: "Sunburst Design: Coding Styles That Kill!", url: "http://www.sunburst-design.com/papers/" }
    ]
  },
  {
    id: 13,
    week: 2,
    phase: 2,
    phaseName: "Chặng 2: Verilog RTL chuẩn Tổng hợp ASIC",
    title: "Buổi 13: 8 Luật Vàng Clifford Cummings & Chống Race Condition",
    subtitle: "Nguyên tắc tách khối Tổ hợp & Tuần tự, lỗi Multi-Driver và cách tách 2-Always cho mạch tính toán",
    duration: "45 phút",
    scheduleSteps: ["12p 8 Luật Vàng", "10p Ví dụ Tách 2 khối", "18p Tự Code Bộ dò cạnh lên", "5p Quiz kiểm tra"],
    professorNote:
      "Nhiều bạn biết dùng <code>&lt;=</code> cho Flip-Flop rồi, nhưng lại mắc hai lỗi khác rất đau đầu: (1) Trộn lẫn cả <code>=</code> và <code>&lt;=</code> trong cùng một khối <code>always</code>, hoặc (2) Gán cùng một biến ở hai khối <code>always</code> khác nhau (Multi-Driver &rarr; chập mạch ra chữ X!). Hôm nay ta chốt trọn bộ 8 Luật Vàng của Clifford Cummings và code mạch <strong>Rising-Edge Detector</strong> cực hay dùng!",
    diagramId: "nba-vs-ba",
    diagramCaption: "Hình 2.5: Tách biệt rạch ròi khối Tổ hợp (`=`) và khối Tuần tự (`<=`), không bao giờ để 2 khối always cùng gán 1 biến.",
    theoryHtml: `
      <ol>
        <li>Mạch Tuần tự (<code>always @(posedge clk)</code>): Dùng <strong><code>&lt;=</code></strong>.</li>
        <li>Mạch Tổ hợp (<code>always @(*)</code>): Dùng <strong><code>=</code></strong>.</li>
        <li><strong>KHÔNG trộn lẫn</strong> <code>=</code> và <code>&lt;=</code> trong cùng một khối <code>always</code>.</li>
        <li><strong>KHÔNG gán cùng một biến</strong> ở hai khối <code>always</code> khác nhau (Multi-driver).</li>
        <li>Trong Testbench, dùng <code>$strobe</code> để in giá trị thanh ghi sau khi vùng NBA cập nhật xong.</li>
      </ol>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Mạch dò cạnh lên tín hiệu (Rising Edge Detector)",
      walkthroughHtml:
        "Giữ lại bản sao trễ 1 nhịp của <code>sig_in</code> trong <code>sig_d1</code> (dùng <code>&lt;=</code> ở khối tuần tự), rồi dùng mạch tổ hợp <code>assign pulse = sig_in &amp; (~sig_d1);</code> để phát xung đúng 1 chu kỳ khi <code>sig_in</code> từ 0 lên 1!",
      sampleCode: `module rising_edge_det (
    input  wire clk,
    input  wire rst_n,
    input  wire sig_in,
    output wire rise_pulse
);
    reg sig_d1;

    // Khoi tuan tu: chi dung <=
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) sig_d1 <= 1'b0;
        else        sig_d1 <= sig_in;
    end

    // Khoi to hop: dung assign tach biet ro rang
    assign rise_pulse = sig_in & (~sig_d1);
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_edge;\n    reg clk=0, rst_n=0, sig_in=0; wire rise_pulse;\n    always #5 clk = ~clk;\n    rising_edge_det dut (.clk(clk), .rst_n(rst_n), .sig_in(sig_in), .rise_pulse(rise_pulse));\n    initial begin\n        #12; rst_n = 1; @(negedge clk); sig_in = 1;\n        #1; $display(\"Ngay khi len 1 -> rise_pulse=%b\", rise_pulse);\n        @(posedge clk); #1; $display(\"Chu ky sau -> rise_pulse=%b\", rise_pulse);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 13: Mạch dò Cả 2 cạnh lên/xuống (Dual Edge Detector)",
      promptHtml:
        "Hoàn thành module <code>any_edge_det</code> phát ra xung <code>edge_pulse = 1</code> bất cứ khi nào <code>sig_in</code> đổi trạng thái (<code>0 &rarr; 1</code> hoặc <code>1 &rarr; 0</code>) so với chu kỳ trước, giữ sạch quy tắc tách khối tuần tự (<code>&lt;=</code>) và tổ hợp (<code>assign</code> / <code>always @(*)</code>).",
      starterCode: `module any_edge_det (
    input  wire clk,
    input  wire rst_n,
    input  wire sig_in,
    output wire edge_pulse
);
    reg sig_d1;

    // TODO: 1) Chot sig_in vao sig_d1 o canh len clk (dung <=)
    // TODO: 2) Tinh edge_pulse = sig_in ^ sig_d1
    
endmodule`,
      hint: "Phép XOR `sig_in ^ sig_d1` trả về 1 đúng lúc hai nhịp khác nhau (cả lên lẫn xuống)!",
      solutionCode: `module any_edge_det (
    input  wire clk,
    input  wire rst_n,
    input  wire sig_in,
    output wire edge_pulse
);
    reg sig_d1;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) sig_d1 <= 1'b0;
        else        sig_d1 <= sig_in;
    end

    assign edge_pulse = sig_in ^ sig_d1;
endmodule`,
      checkerRules: {
        moduleName: "any_edge_det",
        requiredPorts: ["clk", "rst_n", "sig_in", "edge_pulse"],
        requiredPatterns: [
          { pattern: "sig_d1\\s*<=", label: "Chốt trễ 1 nhịp `sig_d1` dùng `<=`" },
          { pattern: "\\^", label: "Phát hiện đổi trạng thái dùng XOR (`^`)" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Lỗi gì xảy ra nếu có hai khối `always` khác nhau cùng gán giá trị cho thanh ghi `reg flag;`?",
        options: [
          "Lỗi Multi-Driver (nhiều nguồn cùng lái 1 tín hiệu), không thể tổng hợp thành một Flip-Flop duy nhất.",
          "Chạy nhanh gấp đôi.",
          "Tự động cộng hai giá trị lại.",
          "Không có lỗi."
        ],
        answerIndex: 0,
        explanation: "Mỗi biến `reg` chỉ được phép lái bởi DUY NHẤT một khối `always` để tương ứng với một Flip-Flop vật lý rõ ràng."
      },
      {
        question: "Khối `always @(*) begin tmp <= a & b; y <= tmp | c; end` sai ở điểm nào?",
        options: [
          "Dùng Non-blocking (`<=`) trong khối tổ hợp `always @(*)`, gây lệch giá trị `tmp` trong pha Active.",
          "Thiếu `posedge clk`.",
          "Thiếu Reset.",
          "Không sai."
        ],
        answerIndex: 0,
        explanation: "Trong mạch tổ hợp `always @(*)`, bắt buộc dùng Blocking (`=`) để các phép tính nối tiếp cập nhật tức thì."
      }
    ],
    externalLinks: [
      { label: "HDLBits: Detect an Edge (Edgedetect)", url: "https://hdlbits.01xz.net/wiki/Edgedetect" },
      { label: "Sunburst Design Technical Papers", url: "http://www.sunburst-design.com/papers/" }
    ]
  },
  {
    id: 14,
    week: 2,
    phase: 2,
    phaseName: "Chặng 2: Verilog RTL chuẩn Tổng hợp ASIC",
    title: "Buổi 14: Chiến lược Reset chuẩn ASIC & Reset Synchronizer",
    subtitle: "Synchronous vs Asynchronous Active-Low Reset (rst_n), Recovery/Removal Time & mạch Async Assert – Sync De-assert",
    duration: "50 phút",
    scheduleSteps: ["14p Sync vs Async Reset", "12p Ví dụ Reset Synchronizer", "19p Tự Code Reset Sync", "5p Quiz kiểm tra"],
    professorNote:
      "Vì sao trong code chuẩn ngành bán dẫn người ta hay đặt tên là <code>rst_n</code> (Active-Low)? Và vì sao nút Reset ngoài chip bấm bất kỳ lúc nào (bất đồng bộ) mà nhả ra ngay sát cạnh Clock lại làm treo cả con chip? Hôm nay em tự tay viết một khối <strong>Reset Synchronizer</strong> 2 tầng Flip-Flop — viên gạch bảo vệ sống còn có mặt trong hầu hết các SoC!",
    diagramId: "reset-arch",
    diagramCaption: "Hình 2.6: Mạch Reset Synchronizer: Kích hoạt Reset tức thì (Async Assert) và nhả Reset đồng bộ hóa qua 2 tầng FF (Sync De-assert).",
    theoryHtml: `
      <ul>
        <li><strong>Synchronous Reset:</strong> Đòi hỏi phải có xung Clock đang chạy mới Reset được, nhưng lọc nhiễu tốt và không có lỗi Recovery/Removal.</li>
        <li><strong>Asynchronous Reset (<code>negedge rst_n</code>):</strong> Reset tức thì ngay cả lúc Clock chưa chạy, nhưng nếu nhả nút Reset (<code>0 &rarr; 1</code>) sát cạnh Clock sẽ vi phạm <em>Recovery/Removal Time</em> làm một nửa số FF thoát Reset trước, nửa kia thoát sau &rarr; xé toạc máy trạng thái!</li>
        <li><strong>Reset Synchronizer (Async Assert – Sync De-assert):</strong> Hai FF có chân Clear nối <code>ext_rst_n</code> và chân D của FF1 nối cứng <code>1'b1</code>. Khi <code>ext_rst_n = 0</code> &rarr; <code>sys_rst_n</code> về <code>0</code> ngay lập tức; khi nhả lên <code>1</code> &rarr; đợi 2 nhịp Clock mới nhả đồng bộ!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Mạch Reset Synchronizer 2 tầng chuẩn ASIC",
      walkthroughHtml:
        "Chỉ vỏn vẹn 10 dòng code: FF1 (<code>rst_meta</code>) nhận mức <code>1'b1</code>, FF2 (<code>sys_rst_n</code>) lấy mẫu từ FF1, còn bất cứ khi nào <code>ext_rst_n</code> xuống 0 thì cả hai đều về 0 ngay tức thì.",
      sampleCode: `module reset_synchronizer (
    input  wire clk,
    input  wire ext_rst_n, // Tin hieu Reset tho tu nut nhan ngoai chip
    output reg  sys_rst_n  // Tin hieu Reset sach cap cho toan bo chip
);
    reg rst_meta;

    always @(posedge clk or negedge ext_rst_n) begin
        if (!ext_rst_n) begin
            rst_meta  <= 1'b0;
            sys_rst_n <= 1'b0;
        end else begin
            rst_meta  <= 1'b1;
            sys_rst_n <= rst_meta;
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_rst_sync;\n    reg clk=0, ext_rst_n=0; wire sys_rst_n;\n    always #5 clk = ~clk;\n    reset_synchronizer dut (.clk(clk), .ext_rst_n(ext_rst_n), .sys_rst_n(sys_rst_n));\n    initial begin\n        #13; ext_rst_n = 1; // Nha reset lech pha clock\n        #1; $display(\"Sau khi nha 1ns: sys_rst_n=%b\", sys_rst_n);\n        @(posedge clk); #1; $display(\"Sau canh 1: sys_rst_n=%b\", sys_rst_n);\n        @(posedge clk); #1; $display(\"Sau canh 2: sys_rst_n=%b\", sys_rst_n);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 14: Reset Synchronizer + Thanh ghi ứng dụng",
      promptHtml:
        "Hãy viết module <code>safe_reset_reg</code> tích hợp sẵn Reset Synchronizer (tạo <code>sys_rst_n</code> từ <code>ext_rst_n</code>) rồi dùng chính <code>sys_rst_n</code> đó để Reset bất đồng bộ cho thanh ghi ngõ ra 8-bit <code>q &lt;= d</code>.",
      starterCode: `module safe_reset_reg (
    input  wire       clk,
    input  wire       ext_rst_n,
    input  wire [7:0] d,
    output reg  [7:0] q
);
    reg rst_meta, sys_rst_n;

    // TODO: 1) Khoi always tao rst_meta va sys_rst_n tu ext_rst_n
    // TODO: 2) Khoi always cap nhat q <= d dung sys_rst_n
    
endmodule`,
      hint: "Viết 2 khối `always`: Khối 1 nhạy `(posedge clk or negedge ext_rst_n)`, Khối 2 nhạy `(posedge clk or negedge sys_rst_n)`.",
      solutionCode: `module safe_reset_reg (
    input  wire       clk,
    input  wire       ext_rst_n,
    input  wire [7:0] d,
    output reg  [7:0] q
);
    reg rst_meta, sys_rst_n;

    always @(posedge clk or negedge ext_rst_n) begin
        if (!ext_rst_n) begin
            rst_meta  <= 1'b0;
            sys_rst_n <= 1'b0;
        end else begin
            rst_meta  <= 1'b1;
            sys_rst_n <= rst_meta;
        end
    end

    always @(posedge clk or negedge sys_rst_n) begin
        if (!sys_rst_n) q <= 8'd0;
        else            q <= d;
    end
endmodule`,
      checkerRules: {
        moduleName: "safe_reset_reg",
        requiredPorts: ["clk", "ext_rst_n", "d", "q"],
        requiredPatterns: [
          { pattern: "negedge\\s+ext_rst_n", label: "Kích Reset bất đồng bộ từ `ext_rst_n`" },
          { pattern: "sys_rst_n\\s*<=\\s*rst_meta", label: "Nhả Reset đồng bộ qua tầng `rst_meta -> sys_rst_n`" },
          { pattern: "negedge\\s+sys_rst_n", label: "Dùng `sys_rst_n` điều khiển thanh ghi lõi `q`" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Ưu điểm cốt lõi của mạch Reset Synchronizer (Async Assert – Sync De-assert) là gì?",
        options: [
          "Đóng Reset tức thì khi mất nguồn/bấm nút dù Clock chưa chạy, nhưng khi nhả Reset thì đồng bộ sạch theo 2 cạnh Clock.",
          "Loại bỏ hoàn toàn xung Clock.",
          "Tiết kiệm Flip-Flop hơn không dùng Reset.",
          "Biến Active-Low thành Active-High."
        ],
        answerIndex: 0,
        explanation: "Vừa đảm bảo an toàn ngay tức thì lúc cấp điện (Async Assert), vừa triệt tiêu 100% lỗi Recovery/Removal lúc khởi động (Sync De-assert)."
      },
      {
        question: "Nếu không có Clock (xung nhịp đang dừng), loại Reset nào vẫn đưa thanh ghi về 0 được?",
        options: [
          "Synchronous Reset",
          "Asynchronous Reset (`always @(posedge clk or negedge rst_n)`)",
          "Clock Enable",
          "Cả hai đều không được"
        ],
        answerIndex: 1,
        explanation: "Asynchronous Reset dùng chân Clear phần cứng độc lập với chân Clock."
      }
    ],
    externalLinks: [
      { label: "Sunburst Design: Sync vs Async Reset", url: "http://www.sunburst-design.com/papers/" },
      { label: "HDLBits: DFF with Reset (Dff8r)", url: "https://hdlbits.01xz.net/wiki/Dff8r" }
    ]
  },
  {
    id: 15,
    week: 3,
    phase: 2,
    phaseName: "Chặng 2: Verilog RTL chuẩn Tổng hợp ASIC",
    title: "Buổi 15: Cấm kỵ Gated/Derived Clock & Kỹ thuật Clock Enable",
    subtitle: "Vì sao KHÔNG tự viết 'clk & en' hay 'always @(posedge clk_div)' và cách tạo xung Tick 1 chu kỳ chuẩn",
    duration: "45 phút",
    scheduleSteps: ["12p Cấm kỵ Derived Clock", "10p Ví dụ Tick Generator", "18p Tự Code Bộ đếm 1Hz", "5p Quiz kiểm tra"],
    professorNote:
      "Ở trường nhiều bạn làm bài tập FPGA nháy LED hay chia tần số bằng cách lấy bit MSB của bộ đếm đưa thẳng vào <code>always @(posedge clk_div)</code> hoặc viết cổng <code>assign gclk = clk &amp; en;</code>. Thầy dặn em: lên doanh nghiệp viết thế là bị Lint đánh rớt ngay! Cách chuẩn công nghiệp là giữ nguyên <strong>1 đường Clock duy nhất</strong> và tạo xung <strong>Clock Enable (<code>tick_en</code>)</strong> rộng 1 chu kỳ!",
    diagramId: "reset-arch",
    diagramCaption: "Hình 2.7: Toàn mạch dùng chung 1 đường Clock sạch duy nhất; khối chậm hơn được điều khiển bằng xung Enable `tick_en`.",
    theoryHtml: `
      <ul>
        <li><strong>Tác hại của Derived/Gated Clock viết tay:</strong> Sinh ra Glitch cắt cụt xung Clock, tạo Clock Skew khổng lồ giữa hai miền xung nhịp và làm rối công cụ Place &amp; Route.</li>
        <li><strong>Giải pháp Clock Enable:</strong> Đếm từ <code>0</code> đến <code>DIV - 1</code>; khi chạm <code>DIV - 1</code> thì bật <code>tick_en &lt;= 1'b1</code> trong đúng 1 chu kỳ rồi hạ xuống <code>0</code>. Mọi thanh ghi chậm chỉ cần viết <code>if (tick_en)</code> bên trong <code>always @(posedge clk)</code>!</li>
        <li>Trong ASIC công suất thấp, công cụ Synthesis sẽ tự động biến <code>if (en)</code> thành cell chuyên dụng <strong>ICG (Integrated Clock Gating)</strong> an toàn 100%.</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Bộ tạo xung Clock Enable (Tick Generator) tham số hóa",
      walkthroughHtml:
        "Giả sử muốn chia tốc độ đi <code>DIV = 5</code> lần: bộ đếm chạy <code>0 &rarr; 1 &rarr; 2 &rarr; 3 &rarr; 4 &rarr; 0</code>. Khi <code>cnt == DIV - 1</code>, nó bật <code>tick_en = 1</code> đúng 1 chu kỳ.",
      sampleCode: `module tick_gen #(
    parameter DIV = 5
) (
    input  wire clk,
    input  wire rst_n,
    output reg  tick_en
);
    reg [15:0] cnt;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            cnt     <= 16'd0;
            tick_en <= 1'b0;
        end else if (cnt == DIV - 1) begin
            cnt     <= 16'd0;
            tick_en <= 1'b1; // Xung rong dung 1 chu ky clk
        end else begin
            cnt     <= cnt + 16'd1;
            tick_en <= 1'b0;
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_tick;\n    reg clk=0, rst_n=0; wire tick_en;\n    always #5 clk = ~clk;\n    tick_gen #(.DIV(4)) dut (.clk(clk), .rst_n(rst_n), .tick_en(tick_en));\n    initial begin\n        #12; rst_n = 1;\n        repeat (10) begin @(posedge clk); #1; $display(\"t=%0t tick_en=%b\", $time, tick_en); end\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 15: Mạch đếm chậm 4-bit dùng Clock Enable sạch",
      promptHtml:
        "Hãy viết module <code>slow_counter_ce #(parameter DIV = 10)</code> dùng <strong>duy nhất 1 xung <code>posedge clk</code></strong>: tạo xung nội bộ <code>tick</code> khi đếm đủ <code>DIV - 1</code>, và chỉ khi <code>tick == 1</code> mới tăng bộ đếm ngõ ra <code>led_cnt [3:0]</code> lên 1.",
      starterCode: `module slow_counter_ce #(
    parameter DIV = 10
) (
    input  wire       clk,
    input  wire       rst_n,
    output reg  [3:0] led_cnt
);
    reg [15:0] div_cnt;
    wire       tick = (div_cnt == DIV - 1);

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            div_cnt <= 16'd0;
            led_cnt <= 4'd0;
        end else begin
            // TODO: Cap nhat div_cnt (reset ve 0 khi tick) va tang led_cnt khi tick == 1
            
        end
    end
endmodule`,
      hint: "Dùng `if (tick) begin div_cnt <= 16'd0; led_cnt <= led_cnt + 4'd1; end else begin div_cnt <= div_cnt + 16'd1; end`.",
      solutionCode: `module slow_counter_ce #(
    parameter DIV = 10
) (
    input  wire       clk,
    input  wire       rst_n,
    output reg  [3:0] led_cnt
);
    reg [15:0] div_cnt;
    wire       tick = (div_cnt == DIV - 1);

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            div_cnt <= 16'd0;
            led_cnt <= 4'd0;
        end else if (tick) begin
            div_cnt <= 16'd0;
            led_cnt <= led_cnt + 4'd1;
        end else begin
            div_cnt <= div_cnt + 16'd1;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "slow_counter_ce",
        requiredPorts: ["clk", "rst_n", "led_cnt"],
        requiredPatterns: [
          { pattern: "posedge\\s+clk", label: "Chỉ dùng duy nhất xung nhịp chính `posedge clk`" },
          { pattern: "\\btick\\b", label: "Sử dụng tín hiệu `tick` làm Clock Enable" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Vì sao viết `assign gclk = clk & en;` trong RTL bị cấm ở các dự án ASIC chuẩn?",
        options: [
          "Vì nếu `en` đổi khi `clk == 1`, ngõ ra sinh Glitch cắt cụt xung và làm lệch Clock Skew.",
          "Vì cổng AND không chạy được trên FPGA.",
          "Vì làm tăng số lượng RAM.",
          "Vì Verilog không có phép `&`."
        ],
        answerIndex: 0,
        explanation: "Tự viết AND gate clock gây Glitch. Trong ASIC phải dùng Clock Enable để công cụ tự chèn ICG cell an toàn."
      },
      {
        question: "Xung Clock Enable (`tick`) từ bộ chia tần chuẩn có độ rộng bằng bao nhiêu?",
        options: [
          "50% chu kỳ mới",
          "Đúng 1 chu kỳ của `clk` gốc",
          "10 micro-giây",
          "Phụ thuộc vào `rst_n`"
        ],
        answerIndex: 1,
        explanation: "Xung `tick` rộng đúng 1 chu kỳ `clk` để Flip-Flop đích chỉ lấy mẫu đúng 1 lần mỗi khoảng chia."
      }
    ],
    externalLinks: [
      { label: "HDLBits: DFF with Byte Enable (Dff16e)", url: "https://hdlbits.01xz.net/wiki/Dff16e" },
      { label: "Sunburst Design Papers", url: "http://www.sunburst-design.com/papers/" }
    ]
  },
  {
    id: 16,
    week: 3,
    phase: 2,
    phaseName: "Chặng 2: Verilog RTL chuẩn Tổng hợp ASIC",
    title: "Buổi 16: Mini-Project Chặng 2 — Thiết kế Bộ phát xung PWM 8-bit",
    subtitle: "Tổng hợp toàn bộ kiến thức Chặng 2 (Parameter, Reset, Counter, Blocking/Non-blocking) vào khối IP điều khiển động cơ/LED",
    duration: "55 phút",
    scheduleSteps: ["10p Kiến trúc PWM", "12p Phân tích Bài mẫu", "28p Tự Code IP PWM", "5p Quiz nghiệm thu"],
    professorNote:
      "Chúc mừng em đã đi hết nửa chặng đường (16/32 buổi)! Cuối Chặng 2 này, thay vì học lý thuyết mới, ta ghép mọi kỹ năng đã học (<code>parameter</code>, <code>rst_n</code>, Counter dùng <code>&lt;=</code>, mạch so sánh) để thiết kế hoàn chỉnh một khối IP <strong>PWM (Pulse-Width Modulation)</strong> điều chế độ rộng xung thực thụ dùng trong chip điều khiển động cơ, nguồn và đèn LED!",
    diagramId: "reset-arch",
    diagramCaption: "Hình 2.8: Cấu trúc bộ phát xung PWM: Bộ đếm chu kỳ chạy liên tục so sánh với thanh ghi `duty` rồi chốt ngõ ra sạch Glitch.",
    theoryHtml: `
      <ul>
        <li><strong>Nguyên lý PWM 8-bit:</strong> Bộ đếm <code>cnt [7:0]</code> đếm tuần hoàn <code>0 &rarr; 255</code>. Với chu kỳ 256 nhịp, nếu ta muốn độ rộng xung (Duty Cycle) là <code>duty / 256</code>, ngõ ra <code>pwm_out = (cnt &lt; duty)</code>!</li>
        <li><strong>Mẹo kỹ sư IC (Registered Output):</strong> Để chân <code>pwm_out</code> dẫn ra chân chip hoàn toàn không có Glitch từ mạch so sánh <code>cnt &lt; duty</code>, ta chốt kết quả so sánh qua 1 Flip-Flop (<code>pwm_out &lt;= (cnt &lt; duty);</code>)!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Khối PWM 4-bit Registered Output (16 mức độ sáng)",
      walkthroughHtml:
        "Để ý khi <code>duty == 4'd0</code> thì <code>cnt &lt; 0</code> luôn sai &rarr; 0% (tắt hẳn). Khi <code>duty == 4'd8</code> thì bật ở nửa đầu chu kỳ (50% Duty Cycle).",
      sampleCode: `module pwm_4bit_demo (
    input  wire       clk,
    input  wire       rst_n,
    input  wire [3:0] duty,
    output reg        pwm_out
);
    reg [3:0] cnt;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            cnt     <= 4'd0;
            pwm_out <= 1'b0;
        end else begin
            cnt     <= cnt + 4'd1;
            pwm_out <= (cnt < duty); // Chot qua FF -> 0 Glitch!
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_pwm4;\n    reg clk=0, rst_n=0; reg [3:0] duty=4'd4; wire pwm_out;\n    always #5 clk = ~clk;\n    pwm_4bit_demo dut (.clk(clk), .rst_n(rst_n), .duty(duty), .pwm_out(pwm_out));\n    initial begin\n        #12; rst_n = 1;\n        repeat (16) begin @(posedge clk); #1; $write(\"%b\", pwm_out); end\n        $display(\"\"); $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Mini-Project Buổi 16: Thiết kế Bộ phát xung PWM 8-bit có Enable",
      promptHtml:
        "Hãy viết module <code>pwm_gen_8b</code> với các cổng <code>clk, rst_n, en, duty [7:0]</code> và ngõ ra chốt FF <code>pwm_out</code>. Khi <code>en == 0</code> thì dừng đếm và kéo <code>pwm_out &lt;= 1'b0</code>; khi <code>en == 1</code> thì tăng <code>cnt</code> và cập nhật <code>pwm_out &lt;= (cnt &lt; duty)</code>.",
      starterCode: `module pwm_gen_8b (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       en,
    input  wire [7:0] duty,
    output reg        pwm_out
);
    reg [7:0] cnt;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            cnt     <= 8'd0;
            pwm_out <= 1'b0;
        end else begin
            // TODO: Xu ly khi en == 1 va khi en == 0 dung <=
            
        end
    end
endmodule`,
      hint: "Dùng `if (en) begin cnt <= cnt + 8'd1; pwm_out <= (cnt < duty); end else begin cnt <= 8'd0; pwm_out <= 1'b0; end`.",
      solutionCode: `module pwm_gen_8b (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       en,
    input  wire [7:0] duty,
    output reg        pwm_out
);
    reg [7:0] cnt;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            cnt     <= 8'd0;
            pwm_out <= 1'b0;
        end else if (en) begin
            cnt     <= cnt + 8'd1;
            pwm_out <= (cnt < duty);
        end else begin
            cnt     <= 8'd0;
            pwm_out <= 1'b0;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "pwm_gen_8b",
        requiredPorts: ["clk", "rst_n", "en", "duty", "pwm_out"],
        requiredPatterns: [
          { pattern: "cnt\\s*<\\s*duty", label: "So sánh `cnt < duty` điều chế độ rộng xung" },
          { pattern: "pwm_out\\s*<=", label: "Chốt ngõ ra `pwm_out` qua Flip-Flop (`<=`) để chống Glitch" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Vì sao trong khối PWM chuẩn ta viết `pwm_out <= (cnt < duty);` trong `always @(posedge clk)` thay vì `assign pwm_out = (cnt < duty);`?",
        options: [
          "Vì bộ so sánh 8-bit `cnt < duty` là mạch tổ hợp có thể phát sinh Glitch; chốt qua Flip-Flop đảm bảo chân I/O xuất xung cực sạch.",
          "Vì `assign` không so sánh nhỏ hơn `<` được.",
          "Vì `always @(posedge clk)` không cần `duty`.",
          "Để giảm nửa số Flip-Flop."
        ],
        answerIndex: 0,
        explanation: "Registered Output loại bỏ hoàn toàn xung gai tổ hợp trước khi tín hiệu đi ra chân vật lý ngoài chip."
      },
      {
        question: "Nếu `cnt` rộng 8-bit và `duty = 8'd64`, độ rộng xung (Duty Cycle) của PWM xấp xỉ bao nhiêu phần trăm?",
        options: ["10%", "25% (64 / 256)", "50%", "75%"],
        answerIndex: 1,
        explanation: "8-bit có 256 mức (0..255). 64 / 256 = 25%."
      }
    ],
    externalLinks: [
      { label: "EDA Playground (Mô phỏng PWM của em)", url: "https://www.edaplayground.com/" },
      { label: "ChipVerify: Verilog Counter", url: "https://www.chipverify.com/verilog/verilog-counter" }
    ]
  }
);
