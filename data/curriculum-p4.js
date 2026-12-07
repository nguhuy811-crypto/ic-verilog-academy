window.ICAcademy = window.ICAcademy || { lessons: [], resources: {} };

window.ICAcademy.lessons.push(
  {
    id: 25,
    week: 4,
    phase: 4,
    phaseName: "Chặng 4: Verification, STA, CDC & Đồ án RISC-V",
    title: "Buổi 25: Viết Testbench Cơ bản — Clock/Reset Generator & Waveform VCD",
    subtitle: "Cấu trúc `timescale, tạo xung Clock, lái tín hiệu ở negedge clk tránh Race Condition & xuất file VCD",
    duration: "45 phút",
    scheduleSteps: ["12p Giải phẫu Testbench", "10p Ví dụ Testbench mẫu", "18p Tự Code Testbench", "5p Quiz kiểm tra"],
    professorNote:
      "Chào mừng em bước vào Chặng 4 — chặng quyết định để ứng tuyển cả <strong>RTL Design</strong> lẫn <strong>Design Verification (DV)</strong>! Lưu ý quan trọng: trong file Testbench (bắt đầu bằng <code>tb_...</code>), em KHÔNG tổng hợp ra silicon nên ĐƯỢC PHÉP dùng <code>`timescale</code>, <code>initial</code>, <code>#5</code>, <code>$dumpfile</code>, <code>$display</code> và <code>$finish</code>!",
    diagramId: "testbench-arch",
    diagramCaption: "Hình 4.1: Mô hình Testbench bọc xung quanh DUT (Design Under Test) để cấp xung nhịp, kích đầu vào và xuất sóng VCD.",
    theoryHtml: `
      <ul>
        <li><strong><code>&#96;timescale 1ns/1ps</code>:</strong> Quy định đơn vị trễ <code>#5</code> là 5 ns với độ phân giải 1 ps.</li>
        <li><strong>Tạo Clock 100 MHz (chu kỳ 10 ns):</strong> <code>initial clk = 1'b0; always #5 clk = ~clk;</code></li>
        <li><strong>Tránh Race Condition với DUT:</strong> Nếu DUT lấy mẫu ở <code>posedge clk</code>, Testbench hãy thay đổi dữ liệu đầu vào tại <code>@(negedge clk)</code> (cách đều cạnh lên 1/2 chu kỳ) hoặc đợi <code>#1</code> sau <code>posedge clk</code> rồi mới đọc ngõ ra!</li>
        <li><strong>Xuất Waveform:</strong> <code>$dumpfile("wave.vcd"); $dumpvars(0, tb_name);</code></li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Testbench chuẩn cho một bộ đếm 4-bit",
      walkthroughHtml:
        "Chú ý cách kết thúc mô phỏng bằng <code>$finish;</code> — nếu quên <code>$finish</code> khi có <code>always #5 clk = ~clk;</code>, trình mô phỏng sẽ chạy vòng lặp vô tận!",
      sampleCode: "`timescale 1ns/1ps\nmodule tb_counter_demo;\n    reg        clk, rst_n, en;\n    wire [3:0] count;\n\n    // Gia lap DUT don gian ngay trong file hoac goi module ngoai\n    reg [3:0] q_cnt;\n    assign count = q_cnt;\n    always @(posedge clk or negedge rst_n) begin\n        if (!rst_n) q_cnt <= 4'd0;\n        else if (en) q_cnt <= q_cnt + 4'd1;\n    end\n\n    initial clk = 1'b0;\n    always #5 clk = ~clk;\n\n    initial begin\n        $dumpfile(\"wave.vcd\"); $dumpvars(0, tb_counter_demo);\n        rst_n = 1'b0; en = 1'b0;\n        #12; rst_n = 1'b1;\n        @(negedge clk); en = 1'b1;\n        repeat (5) @(posedge clk);\n        #1; $display(\"count = %d\", count);\n        $finish;\n    end\nendmodule",
      sampleTestbench: "// Ban than file ben trai da la mot Testbench hoan chinh co the chay ngay tren EDA Playground!"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 25: Viết Testbench tạo xung 50 MHz (T = 20 ns) & Reset sạch",
      promptHtml:
        "Hãy hoàn thiện module testbench <code>tb_my_clk_rst</code>: khai báo <code>`timescale 1ns/1ps</code>, tạo xung <code>clk</code> chu kỳ <code>20 ns</code> (đảo mỗi <code>#10</code>), xuất file VCD bằng <code>$dumpfile/$dumpvars</code>, giữ <code>rst_n = 0</code> trong <code>25 ns</code> rồi kéo lên <code>1</code> và gọi <code>$finish;</code> sau 5 chu kỳ.",
      starterCode: "`timescale 1ns/1ps\nmodule tb_my_clk_rst;\n    reg clk;\n    reg rst_n;\n\n    // TODO: 1) Tao xung clk chu ky 20ns (always #10 clk = ~clk)\n    // TODO: 2) Khoi initial xuat $dumpfile/$dumpvars, dieu khien rst_n va goi $finish;\n    \nendmodule",
      hint: "Dùng `initial clk = 1'b0; always #10 clk = ~clk;` và trong `initial begin $dumpfile(\"dump.vcd\"); $dumpvars(0, tb_my_clk_rst); rst_n = 0; #25; rst_n = 1; repeat (5) @(posedge clk); $finish; end`.",
      solutionCode: "`timescale 1ns/1ps\nmodule tb_my_clk_rst;\n    reg clk;\n    reg rst_n;\n\n    initial clk = 1'b0;\n    always #10 clk = ~clk;\n\n    initial begin\n        $dumpfile(\"dump.vcd\");\n        $dumpvars(0, tb_my_clk_rst);\n        rst_n = 1'b0;\n        #25;\n        rst_n = 1'b1;\n        repeat (5) @(posedge clk);\n        $finish;\n    end\nendmodule",
      checkerRules: {
        moduleName: "tb_my_clk_rst",
        requiredPorts: ["clk", "rst_n"],
        requiredPatterns: [
          { pattern: "`timescale", label: "Khai báo chỉ thị thời gian `` `timescale ``" },
          { pattern: "#10\\s+clk\\s*=\\s*~clk", label: "Tạo xung nhịp 50 MHz (`#10 clk = ~clk`)" },
          { pattern: "\\$dumpfile[\\s\\S]*\\$dumpvars", label: "Gọi `$dumpfile` và `$dumpvars` xuất waveform" },
          { pattern: "\\$finish", label: "Kết thúc mô phỏng bằng `$finish`" }
        ],
        forbidInRtl: false,
        forbidLatch: false
      }
    },
    quiz: [
      {
        question: "Tại sao Testbench nên thay đổi tín hiệu đầu vào cho DUT tại `@(negedge clk)` khi DUT chốt dữ liệu tại `posedge clk`?",
        options: [
          "Để tránh Race Condition tại đúng cạnh lên Clock, giúp dữ liệu ổn định 1/2 chu kỳ trước khi DUT lấy mẫu.",
          "Vì DUT không đọc được dữ liệu nếu lái ở mức thấp.",
          "Để tăng tốc độ xung nhịp.",
          "Vì `negedge` không cần `timescale`."
        ],
        answerIndex: 0,
        explanation: "Lái dữ liệu ở `negedge clk` mô phỏng hoàn hảo điều kiện Setup & Hold cho cạnh `posedge clk` kế tiếp."
      },
      {
        question: "Điều gì xảy ra nếu trong Testbench có `always #5 clk = ~clk;` nhưng em quên viết `$finish;`?",
        options: [
          "Simulator chạy vô tận không tự dừng.",
          "Tự động kết thúc sau 100 ns.",
          "Báo lỗi thiếu `endmodule`.",
          "Không xuất được tín hiệu `clk`."
        ],
        answerIndex: 0,
        explanation: "Khối `always` tạo xung nhịp chạy mãi mãi cho tới khi gặp `$finish`."
      }
    ],
    externalLinks: [
      { label: "HDLBits: Testbench Clock (Tb/clock)", url: "https://hdlbits.01xz.net/wiki/Tb/clock" },
      { label: "EDA Playground", url: "https://www.edaplayground.com/" }
    ]
  },
  {
    id: 26,
    week: 4,
    phase: 4,
    phaseName: "Chặng 4: Verification, STA, CDC & Đồ án RISC-V",
    title: "Buổi 26: Self-Checking Testbench — Golden Model, Scoreboard & ===",
    subtitle: "Tự động kiểm tra hàng trăm test case bằng $urandom, task và toán tử Case Equality (=== / !==)",
    duration: "55 phút",
    scheduleSteps: ["14p Kiến trúc Self-Checking", "13p Ví dụ Task Scoreboard", "23p Tự Code Scoreboard", "5p Quiz kiểm tra"],
    professorNote:
      "Kỹ sư Verification không bao giờ ngồi zoom từng nano-giây trên waveform cho 10.000 test! Họ viết <strong>Task tự động (Golden Reference Model + Scoreboard)</strong> bắn dữ liệu ngẫu nhiên <code>$urandom</code> vào DUT và tự động đếm <code>err_cnt</code>. Đặc biệt chú ý dùng <strong><code>!==</code></strong> thay vì <code>!=</code> để bắt chết cả giá trị <code>X</code> và <code>Z</code>!",
    diagramId: "testbench-arch",
    diagramCaption: "Hình 4.2: Kiến trúc Self-Checking: Driver kích đồng thời DUT và Golden Reference Model rồi Scoreboard so sánh bằng !==.",
    theoryHtml: `
      <ul>
        <li><strong>Vì sao <code>!==</code> quan trọng hơn <code>!=</code> trong Testbench?</strong> Nếu DUT lỗi xuất ra <code>4'bxxxx</code>, phép kiểm tra <code>(dut_out != expected)</code> trả về <code>X</code> (bị hiểu là False trong <code>if</code> &rarr; bỏ lọt lỗi!). Phép <strong><code>!==</code></strong> so sánh cả 4 trạng thái <code>0, 1, X, Z</code> nên bắt chết 100%!</li>
        <li><strong>Đóng gói <code>task</code>:</strong> Giúp tái sử dụng chuỗi kích thích + so sánh nhiều lần cho Corner Case và Random Test (<code>$urandom</code>).</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Self-Checking Testbench kiểm thử tự động mạch nhân 8x8",
      walkthroughHtml:
        "Task <code>check_mul</code> lái <code>a, b</code> ở cạnh xuống, đợi kết quả, tính trước <code>exp = in_a * in_b</code> và so sánh bằng <code>!==</code>.",
      sampleCode: "`timescale 1ns/1ps\nmodule tb_mul_selfcheck;\n    reg [7:0] a, b; wire [15:0] dut_p;\n    assign dut_p = a * b; // Minh hoa DUT\n    integer i, err_cnt;\n    reg [15:0] exp;\n\n    task check_mul(input [7:0] ia, input [7:0] ib);\n        begin\n            a = ia; b = ib; #1;\n            exp = ia * ib;\n            if (dut_p !== exp) begin\n                $display(\"[FAIL] %d*%d got=%h exp=%h\", ia, ib, dut_p, exp);\n                err_cnt = err_cnt + 1;\n            end\n        end\n    endtask\n\n    initial begin\n        err_cnt = 0;\n        check_mul(8'd0, 8'd255); check_mul(8'd255, 8'd255);\n        for (i = 0; i < 50; i = i + 1) check_mul($urandom & 8'hFF, $urandom & 8'hFF);\n        if (err_cnt == 0) $display(\"==> ALL 52 TESTS PASSED!\");\n        $finish;\n    end\nendmodule",
      sampleTestbench: "// Chay truc tiep file ben trai de xem ket qua ALL 52 TESTS PASSED!"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 26: Viết Task Scoreboard kiểm tra Bộ cộng 8-bit",
      promptHtml:
        "Hãy hoàn thiện Testbench <code>tb_adder_auto</code> có <code>task check_add(input [7:0] ia, input [7:0] ib);</code> so sánh <code>dut_sum</code> với <code>exp = ia + ib</code> dùng toán tử <strong><code>!==</code></strong>, tăng <code>err_cnt</code> nếu sai và chạy 20 vòng lặp ngẫu nhiên <code>$urandom</code>!",
      starterCode: "`timescale 1ns/1ps\nmodule tb_adder_auto;\n    reg [7:0] a, b; wire [8:0] dut_sum;\n    assign dut_sum = a + b;\n    integer i, err_cnt;\n    reg [8:0] exp;\n\n    // TODO: Viet task check_add dung !== de bat ca loi X/Z va cap nhat err_cnt\n    \n    initial begin\n        err_cnt = 0;\n        // TODO: Chay vong lap for 20 lan voi $urandom roi in PASSED/FAILED va $finish;\n        \n    end\nendmodule",
      hint: "Trong `task check_add`, viết `a = ia; b = ib; #1; exp = ia + ib; if (dut_sum !== exp) err_cnt = err_cnt + 1;`.",
      solutionCode: "`timescale 1ns/1ps\nmodule tb_adder_auto;\n    reg [7:0] a, b; wire [8:0] dut_sum;\n    assign dut_sum = a + b;\n    integer i, err_cnt;\n    reg [8:0] exp;\n\n    task check_add(input [7:0] ia, input [7:0] ib);\n        begin\n            a = ia; b = ib; #1;\n            exp = ia + ib;\n            if (dut_sum !== exp) begin\n                $display(\"FAIL a=%d b=%d got=%d exp=%d\", ia, ib, dut_sum, exp);\n                err_cnt = err_cnt + 1;\n            end\n        end\n    endtask\n\n    initial begin\n        err_cnt = 0;\n        for (i = 0; i < 20; i = i + 1) begin\n            check_add($urandom & 8'hFF, $urandom & 8'hFF);\n        end\n        if (err_cnt == 0) $display(\"PASSED\");\n        else              $display(\"FAILED: %0d\", err_cnt);\n        $finish;\n    end\nendmodule",
      checkerRules: {
        moduleName: "tb_adder_auto",
        requiredPorts: [],
        requiredPatterns: [
          { pattern: "\\btask\\s+check_add\\b", label: "Định nghĩa `task check_add`" },
          { pattern: "!==", label: "Dùng toán tử Case Inequality `!==` để bắt chính xác cả lỗi `X`/`Z`" },
          { pattern: "\\$urandom", label: "Sinh vector ngẫu nhiên bằng `$urandom`" },
          { pattern: "\\$finish", label: "Kết thúc bằng `$finish`" }
        ],
        forbidInRtl: false,
        forbidLatch: false
      }
    },
    quiz: [
      {
        question: "Vì sao trong Self-Checking Testbench nên dùng `!==` thay vì `!=` khi so sánh ngõ ra DUT?",
        options: [
          "Vì `!==` so sánh cả `X` và `Z`, không bỏ lọt lỗi khi DUT chưa Reset hoặc bị tranh chấp dây.",
          "Vì `!=` chỉ dùng cho 1 bit.",
          "Vì `!==` tổng hợp thành cổng XOR.",
          "Không có khác biệt."
        ],
        answerIndex: 0,
        explanation: "Nếu DUT ra `X`, phép `!=` trả về `X` (bị hiểu là False trong `if`), khiến Testbench tưởng nhầm là PASSED!"
      },
      {
        question: "Hàm hệ thống nào in giá trị ở cuối bước thời gian sau khi vùng NBA (`<=`) đã cập nhật xong?",
        options: ["$display", "$strobe", "$finish", "$dumpvars"],
        answerIndex: 1,
        explanation: "`$strobe` chạy ở vùng Monitor cuối cùng nên luôn in giá trị thanh ghi chính xác sau khi `<=` cập nhật."
      }
    ],
    externalLinks: [
      { label: "ChipVerify: Verilog Testbench", url: "https://www.chipverify.com/verilog/verilog-testbench" },
      { label: "HDLBits: Testbench TFF (Tb/tff)", url: "https://hdlbits.01xz.net/wiki/Tb/tff" }
    ]
  },
  {
    id: 27,
    week: 4,
    phase: 4,
    phaseName: "Chặng 4: Verification, STA, CDC & Đồ án RISC-V",
    title: "Buổi 27: Tổng hợp Logic (Synthesis), Slack & Tệp ràng buộc SDC",
    subtitle: "Đọc hiểu Setup/Hold Slack, xác định Critical Path và viết ràng buộc tốc độ cho chip",
    duration: "50 phút",
    scheduleSteps: ["14p Lý thuyết Synthesis & SDC", "12p Phân tích Báo cáo Slack", "19p Tự Code Sửa Critical Path", "5p Quiz kiểm tra"],
    professorNote:
      "Sau khi Testbench báo PASSED hết, ta đẩy code vào trình Synthesis (Yosys/Design Compiler) cùng tệp ràng buộc <strong>SDC</strong>. Công cụ STA sẽ báo cho em chỉ số <strong>Slack</strong> (khoảng dư thời gian). Nhớ nguyên tắc: <code>Slack &ge; 0</code> là Đạt (MET), <code>Slack &lt; 0</code> là Vi phạm (VIOLATED). Đường có Slack nhỏ nhất/âm nhất gọi là <strong>Critical Path</strong>!",
    diagramId: "sta-pipeline",
    diagramCaption: "Hình 4.3: Tổng hợp & STA: Đường có độ trễ lớn nhất là Critical Path quyết định Setup Slack của toàn mạch.",
    theoryHtml: `
      <div class="formula-box">
        <strong>Setup Slack</strong> = Required Time - Arrival Time &nbsp;|&nbsp;
        <strong>Hold Slack</strong> = Arrival Time (min) - Required Time (hold)<br/>
        <strong>Ràng buộc SDC cơ bản:</strong> <code>create_clock -name sys_clk -period 10.0 [get_ports clk]</code>
      </div>
      <ul>
        <li><strong>PPA Trade-off:</strong> Tăng xung nhịp (Performance) thường tốn thêm diện tích (Area) và công suất (Power).</li>
        <li><strong>Cách sửa Setup Slack âm ngay ở mức RTL:</strong> Thay chuỗi <code>if-else-if</code> dài thành cây biểu thức cân bằng (Tree reduction) hoặc <code>case</code> song song; chia sẻ bộ cộng/nhân hợp lý.</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Cân bằng cây cộng 4 số để rút ngắn Critical Path (Adder Tree)",
      walkthroughHtml:
        "Thay vì viết <code>((a + b) + c) + d</code> (nối nối tiếp 3 tầng bộ cộng), viết <code>(a + b) + (c + d)</code> tạo cây 2 tầng chạy song song, giảm 33% độ sâu Critical Path!",
      sampleCode: `module balanced_adder_tree (
    input  wire        clk,
    input  wire        rst_n,
    input  wire [15:0] a, b, c, d,
    output reg  [17:0] sum_out
);
    // Cong 2 cap song song truoc -> do sau logic giam tu 3 xuong 2 tang!
    wire [16:0] sum_ab = a + b;
    wire [16:0] sum_cd = c + d;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) sum_out <= 18'd0;
        else        sum_out <= sum_ab + sum_cd;
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_tree;\n    reg clk=0, rst_n=0; reg [15:0] a=10, b=20, c=30, d=40; wire [17:0] sum_out;\n    always #5 clk = ~clk;\n    balanced_adder_tree dut (.clk(clk),.rst_n(rst_n),.a(a),.b(b),.c(c),.d(d),.sum_out(sum_out));\n    initial begin #12; rst_n=1; @(posedge clk); #1; $display(\"Sum=%d\", sum_out); $finish; end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 27: Tối ưu cây cộng 4 số có Pipeline chốt 2 tầng",
      promptHtml:
        "Cải tiến mạch cây cộng trên thành module <code>adder_tree_pipe</code> 2 tầng Pipeline: Tầng 1 chốt <code>s_ab &lt;= a + b; s_cd &lt;= c + d;</code>; Tầng 2 chốt <code>sum_out &lt;= s_ab + s_cd;</code> để mỗi chu kỳ chỉ chịu độ trễ của đúng <strong>1 bộ cộng</strong>!",
      starterCode: `module adder_tree_pipe (
    input  wire        clk,
    input  wire        rst_n,
    input  wire [15:0] a, b, c, d,
    output reg  [17:0] sum_out
);
    reg [16:0] s_ab, s_cd;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            s_ab    <= 17'd0;
            s_cd    <= 17'd0;
            sum_out <= 18'd0;
        end else begin
            // TODO: Tang 1 tinh s_ab va s_cd; Tang 2 tinh sum_out
            
        end
    end
endmodule`,
      hint: "Viết `s_ab <= a + b; s_cd <= c + d; sum_out <= s_ab + s_cd;`.",
      solutionCode: `module adder_tree_pipe (
    input  wire        clk,
    input  wire        rst_n,
    input  wire [15:0] a, b, c, d,
    output reg  [17:0] sum_out
);
    reg [16:0] s_ab, s_cd;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            s_ab    <= 17'd0;
            s_cd    <= 17'd0;
            sum_out <= 18'd0;
        end else begin
            s_ab    <= a + b;
            s_cd    <= c + d;
            sum_out <= s_ab + s_cd;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "adder_tree_pipe",
        requiredPorts: ["clk", "rst_n", "a", "b", "c", "d", "sum_out"],
        requiredPatterns: [
          { pattern: "s_ab\\s*<=\\s*a\\s*\\+\\s*b", label: "Tính song song `s_ab <= a + b`" },
          { pattern: "s_cd\\s*<=\\s*c\\s*\\+\\s*d", label: "Tính song song `s_cd <= c + d`" },
          { pattern: "sum_out\\s*<=\\s*s_ab\\s*\\+\\s*s_cd", label: "Cộng tầng 2 `sum_out <= s_ab + s_cd`" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Trong báo cáo STA, Setup Slack = -0.40 ns có ý nghĩa gì?",
        options: [
          "Setup Violation: dữ liệu tới trễ mất 0.40 ns so với hạn chót yêu cầu, chip không đạt tần số hiện tại.",
          "Dư thừa 0.40 ns, có thể ép xung thêm.",
          "Vi phạm Hold Time.",
          "Tần số đạt 400 MHz."
        ],
        answerIndex: 0,
        explanation: "Slack âm luôn là vi phạm (Violation). Cần giảm xung nhịp hoặc cắt đường găng (Critical Path)."
      },
      {
        question: "Lệnh SDC `create_clock -period 10.0 [get_ports clk]` đặt mục tiêu tần số xung nhịp bao nhiêu (với đơn vị ns)?",
        options: ["10 MHz", "100 MHz", "1 GHz", "50 MHz"],
        answerIndex: 1,
        explanation: "Chu kỳ 10 ns tương ứng với tần số f = 1 / 10 ns = 100 MHz."
      }
    ],
    externalLinks: [
      { label: "Yosys Open Synthesis Suite", url: "https://yosyshq.net/yosys/" },
      { label: "OpenLane RTL-to-GDSII", url: "https://openlane.readthedocs.io/" }
    ]
  },
  {
    id: 28,
    week: 4,
    phase: 4,
    phaseName: "Chặng 4: Verification, STA, CDC & Đồ án RISC-V",
    title: "Buổi 28: Pipelining & Pipeline Balancing (Đồng bộ Valid theo đường ống)",
    subtitle: "Phân biệt Throughput vs Latency và kỹ thuật cân bằng tín hiệu điều khiển qua nhiều tầng thanh ghi",
    duration: "55 phút",
    scheduleSteps: ["14p Throughput vs Latency", "12p Ví dụ Balanced MAC", "24p Tự Code 3-Stage Pipe", "5p Quiz kiểm tra"],
    professorNote:
      "Một sai lầm kinh điển khi mới chèn Pipeline: em nhớ thêm Flip-Flop chia đôi đường dữ liệu nhưng lại quên đẩy tín hiệu <code>valid_in</code> đi qua đúng bằng đó tầng Flip-Flop! Kết quả là <code>valid_out</code> báo sớm hơn dữ liệu thật 1–2 chu kỳ! Hôm nay ta học nguyên tắc <strong>Pipeline Balancing</strong> chuẩn mực.",
    diagramId: "sta-pipeline",
    diagramCaption: "Hình 4.4: Pipelining giữ nguyên Throughput 1 kết quả/nhịp, tăng Latency +1 nhịp nhưng tăng gần 2x tần số f_max.",
    theoryHtml: `
      <ul>
        <li><strong>Throughput (Thông lượng):</strong> Số kết quả xử lý được mỗi giây. Nhờ <code>f<sub>max</sub></code> tăng gấp ~2x, Throughput tăng mạnh!</li>
        <li><strong>Latency (Độ trễ):</strong> Số chu kỳ Clock từ lúc bơm 1 mẫu vào đến khi mẫu đó ra (tăng thêm theo số tầng Pipeline).</li>
        <li><strong>Pipeline Balancing:</strong> Mọi nhánh dữ liệu song song và tín hiệu điều khiển (<code>valid_in</code>) phải đi qua đúng cùng số tầng thanh ghi trước khi hội tụ!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Khối MAC (A * B + C) Pipeline 2 tầng có đồng bộ valid_in -> valid_out",
      walkthroughHtml:
        "Để ý cả hai biến <code>c_d1</code> và <code>v_d1</code> ở tầng 1 giữ nhịp cho <code>c</code> và <code>valid_in</code> đi khớp pha với tích <code>mult_reg</code> sang tầng 2!",
      sampleCode: `module mac_2stage_balanced (
    input  wire        clk, rst_n, valid_in,
    input  wire [15:0] a, b,
    input  wire [31:0] c,
    output reg         valid_out,
    output reg  [31:0] acc_out
);
    reg [31:0] mult_reg, c_d1;
    reg        v_d1;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            mult_reg <= 0; c_d1 <= 0; v_d1 <= 0;
            acc_out  <= 0; valid_out <= 0;
        end else begin
            mult_reg  <= a * b;
            c_d1      <= c;
            v_d1      <= valid_in;
            acc_out   <= mult_reg + c_d1;
            valid_out <= v_d1;
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_mac_p;\n    reg clk=0, rst_n=0, valid_in=0; reg [15:0] a=10, b=5; reg [31:0] c=7;\n    wire valid_out; wire [31:0] acc_out;\n    always #5 clk = ~clk;\n    mac_2stage_balanced dut (.clk(clk),.rst_n(rst_n),.valid_in(valid_in),.a(a),.b(b),.c(c),.valid_out(valid_out),.acc_out(acc_out));\n    initial begin\n        #12; rst_n=1; @(negedge clk); valid_in=1; @(negedge clk); valid_in=0;\n        @(posedge valid_out); #1; $display(\"10*5+7 = %d\", acc_out);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 28: Khối tính (a + b) * (c - d) Pipeline 2 tầng cân bằng",
      promptHtml:
        "Viết module <code>expr_pipe_2s</code> tính <code>res = (a + b) * (c - d)</code> (16-bit) chia làm 2 tầng cân bằng kèm <code>valid_in &rarr; v_d1 &rarr; valid_out</code>: Tầng 1 chốt <code>sum_reg &lt;= a + b; diff_reg &lt;= c - d; v_d1 &lt;= valid_in;</code>; Tầng 2 nhân hai thanh ghi đó ra <code>res</code>!",
      starterCode: `module expr_pipe_2s (
    input  wire               clk,
    input  wire               rst_n,
    input  wire               valid_in,
    input  wire signed [7:0]  a, b, c, d,
    output reg                valid_out,
    output reg  signed [17:0] res
);
    reg signed [8:0] sum_reg, diff_reg;
    reg              v_d1;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            sum_reg <= 0; diff_reg <= 0; v_d1 <= 0; res <= 0; valid_out <= 0;
        end else begin
            // TODO: Hoan thien Tang 1 va Tang 2 dung <=
            
        end
    end
endmodule`,
      hint: "Tầng 1: `sum_reg <= a + b; diff_reg <= c - d; v_d1 <= valid_in;` — Tầng 2: `res <= sum_reg * diff_reg; valid_out <= v_d1;`.",
      solutionCode: `module expr_pipe_2s (
    input  wire               clk,
    input  wire               rst_n,
    input  wire               valid_in,
    input  wire signed [7:0]  a, b, c, d,
    output reg                valid_out,
    output reg  signed [17:0] res
);
    reg signed [8:0] sum_reg, diff_reg;
    reg              v_d1;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            sum_reg <= 0; diff_reg <= 0; v_d1 <= 0; res <= 0; valid_out <= 0;
        end else begin
            sum_reg   <= a + b;
            diff_reg  <= c - d;
            v_d1      <= valid_in;
            res       <= sum_reg * diff_reg;
            valid_out <= v_d1;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "expr_pipe_2s",
        requiredPorts: ["clk", "rst_n", "valid_in", "a", "b", "c", "d", "valid_out", "res"],
        requiredPatterns: [
          { pattern: "sum_reg\\s*<=\\s*a\\s*\\+\\s*b", label: "Tính tổng tầng 1 `sum_reg <= a + b`" },
          { pattern: "res\\s*<=\\s*sum_reg\\s*\\*\\s*diff_reg", label: "Nhân tầng 2 `res <= sum_reg * diff_reg`" },
          { pattern: "valid_out\\s*<=\\s*v_d1", label: "Cân bằng tín hiệu điều khiển `valid_out <= v_d1`" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Khi chia đường tổ hợp thành 3 tầng Pipeline đều nhau, thông số nào tăng và thông số nào tăng thêm số chu kỳ?",
        options: [
          "Tần số tối đa (f_max) và Throughput tăng mạnh; Latency (tính theo số chu kỳ Clock) tăng thêm.",
          "Latency giảm về 0.",
          "Cả f_max và diện tích đều giảm.",
          "Không cần Clock nữa."
        ],
        answerIndex: 0,
        explanation: "Pipelining chấp nhận tăng Latency theo số chu kỳ và thêm Flip-Flop để đạt tốc độ xung nhịp cao."
      },
      {
        question: "Vì sao phải nối `valid_in` đi qua số tầng Flip-Flop bằng đúng số tầng Pipeline của dữ liệu?",
        options: [
          "Để `valid_out` bật lên đúng chu kỳ mà dữ liệu tính toán xong có mặt ở đầu ra.",
          "Để tạo Reset.",
          "Để tiết kiệm dây nối.",
          "Không cần thiết."
        ],
        answerIndex: 0,
        explanation: "Pipeline Balancing bảo đảm cờ báo hợp lệ luôn khớp pha 100% với luồng dữ liệu."
      }
    ],
    externalLinks: [
      { label: "Weste & Harris CMOS VLSI", url: "https://pages.hmc.edu/harris/cmosvlsi/" },
      { label: "Phòng Lab 1: Kiểm chứng STA sau Pipeline", url: "#labs" }
    ]
  },
  {
    id: 29,
    week: 5,
    phase: 4,
    phaseName: "Chặng 4: Verification, STA, CDC & Đồ án RISC-V",
    title: "Buổi 29: Đa miền Xung nhịp (CDC) — Metastability & 2-FF Synchronizer",
    subtitle: "Tại sao mô phỏng RTL không thấy lỗi CDC, MTBF và đồng bộ xung hẹp bằng Toggle + Edge Detect",
    duration: "50 phút",
    scheduleSteps: ["14p Metastability & MTBF", "12p Ví dụ 2-FF & Pulse Sync", "19p Tự Code 2-FF Sync", "5p Quiz kiểm tra"],
    professorNote:
      "Nắm chắc Buổi 29 và Buổi 30 là em đủ sức vượt qua vòng phỏng vấn kỹ thuật của các công ty chip lớn! Khi một tín hiệu nhảy từ miền <code>clk_a</code> sang miền <code>clk_b</code> không đồng bộ pha, Flip-Flop nhận có thể bị treo ở mức 0.5V (<strong>Metastability</strong>). Để trị dứt điểm cho tín hiệu 1-bit chậm, ta mắc nối tiếp <strong>2 tầng Flip-Flop (2-FF Synchronizer)</strong> dùng chung <code>clk_b</code>!",
    diagramId: "cdc-async-fifo",
    diagramCaption: "Hình 4.5: Bộ đồng bộ 2-FF Synchronizer cho tín hiệu 1-bit (FF1 hấp thụ Metastability, FF2 xuất tín hiệu sạch).",
    theoryHtml: `
      <ul>
        <li><strong>Metastability &amp; MTBF:</strong> Thêm 1 tầng FF cho FF1 trọn 1 chu kỳ hồi phục điện áp trước khi FF2 lấy mẫu, tăng MTBF lên hàng triệu năm!</li>
        <li><strong>Quy tắc vàng đầu vào Synchronizer:</strong> Chân vào <code>sig_src</code> BẮT BUỘC phải xuất trực tiếp từ 1 Flip-Flop bên miền nguồn (tuyệt đối không qua cổng tổ hợp ở giữa để tránh Glitch).</li>
        <li><strong>Nhanh sang Chậm (Pulse Sync):</strong> Nếu xung từ miền nhanh chỉ rộng 1 chu kỳ nhanh, miền chậm sẽ bắt hụt! Phải biến xung thành sự kiện đảo bit (Toggle FF) &rarr; qua 2-FF Sync &rarr; Edge Detect XOR!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Pulse Synchronizer truyền xung 1 chu kỳ giữa 2 miền xung nhịp bất kỳ",
      walkthroughHtml:
        "Miền nguồn dùng Toggle FF (<code>if (pulse_in) tog_src &lt;= ~tog_src;</code>), qua 2-FF Sync ở miền đích rồi lấy XOR 2 nhịp liên tiếp để khôi phục lại đúng 1 xung rộng 1 chu kỳ ở miền đích!",
      sampleCode: `module cdc_pulse_sync (
    input  wire clk_src, rst_src_n, pulse_in,
    input  wire clk_dst, rst_dst_n,
    output wire pulse_out
);
    reg tog_src;
    always @(posedge clk_src or negedge rst_src_n) begin
        if (!rst_src_n)    tog_src <= 1'b0;
        else if (pulse_in) tog_src <= ~tog_src;
    end

    (* ASYNC_REG = "TRUE" *) reg s1, s2, s3;
    always @(posedge clk_dst or negedge rst_dst_n) begin
        if (!rst_dst_n) begin
            s1 <= 1'b0; s2 <= 1'b0; s3 <= 1'b0;
        end else begin
            s1 <= tog_src; // Tang 1
            s2 <= s1;      // Tang 2 (on dinh)
            s3 <= s2;      // Tang 3 dung de do canh XOR
        end
    end
    assign pulse_out = s2 ^ s3;
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_pulse_cdc;\n    reg clk_a=0, clk_b=0, rst_n=0, pin=0; wire pout;\n    always #5  clk_a = ~clk_a; // 100 MHz\n    always #13 clk_b = ~clk_b; // ~38.4 MHz\n    cdc_pulse_sync dut (.clk_src(clk_a),.rst_src_n(rst_n),.pulse_in(pin),.clk_dst(clk_b),.rst_dst_n(rst_n),.pulse_out(pout));\n    initial begin\n        #20; rst_n=1; @(negedge clk_a); pin=1; @(negedge clk_a); pin=0;\n        @(posedge pout); #1; $display(\"Da bat duoc xung tai mien cham clk_b!\"); $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 29: Bộ đồng bộ 2-FF Synchronizer chuẩn CDC",
      promptHtml:
        "Hãy hoàn thiện module <code>sync_2ff</code> nhận tín hiệu 1-bit đã chốt FF từ miền nguồn <code>d_async</code> và đồng bộ hóa sang miền <code>clk_dst</code> qua 2 thanh ghi <code>ff1</code> và <code>ff2</code> (xuất <code>assign q_sync = ff2;</code>).",
      starterCode: `module sync_2ff (
    input  wire clk_dst,
    input  wire rst_dst_n,
    input  wire d_async,
    output wire q_sync
);
    (* ASYNC_REG = "TRUE" *) reg ff1, ff2;

    // TODO: Viet always @(posedge clk_dst or negedge rst_dst_n) dong bo qua 2 tang ff1 -> ff2 va gan q_sync
    
endmodule`,
      hint: "Bên trong `always`: khi `!rst_dst_n` đặt `ff1 <= 0; ff2 <= 0;`, ngược lại `ff1 <= d_async; ff2 <= ff1;`. Cuối cùng `assign q_sync = ff2;`.",
      solutionCode: `module sync_2ff (
    input  wire clk_dst,
    input  wire rst_dst_n,
    input  wire d_async,
    output wire q_sync
);
    (* ASYNC_REG = "TRUE" *) reg ff1, ff2;

    always @(posedge clk_dst or negedge rst_dst_n) begin
        if (!rst_dst_n) begin
            ff1 <= 1'b0;
            ff2 <= 1'b0;
        end else begin
            ff1 <= d_async;
            ff2 <= ff1;
        end
    end

    assign q_sync = ff2;
endmodule`,
      checkerRules: {
        moduleName: "sync_2ff",
        requiredPorts: ["clk_dst", "rst_dst_n", "d_async", "q_sync"],
        requiredPatterns: [
          { pattern: "ff1\\s*<=\\s*d_async", label: "Tầng 1 lấy mẫu `ff1 <= d_async`" },
          { pattern: "ff2\\s*<=\\s*ff1", label: "Tầng 2 ổn định `ff2 <= ff1`" },
          { pattern: "q_sync\\s*=\\s*ff2", label: "Xuất ngõ ra sạch từ `ff2`" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Vì sao tuyệt đối KHÔNG dùng 8 con 2-FF Synchronizer song song để đồng bộ bus dữ liệu 8-bit?",
        options: [
          "Vì lệch trễ dây đồng (Skew) làm các bit đổi cùng lúc bị bắt lệch chu kỳ, sinh giá trị ma sai hoàn toàn!",
          "Vì quá tốn dây nguồn.",
          "Vì 2-FF chỉ chạy được 1 lần.",
          "Vì Verilog không có bus 8-bit."
        ],
        answerIndex: 0,
        explanation: "Multi-bit Skew làm vỡ dữ liệu bus nhiều bit. Phải dùng Gray Code hoặc Async FIFO!"
      },
      {
        question: "Tín hiệu đi vào chân D của tầng 1 trong 2-FF Synchronizer nên đến từ đâu?",
        options: [
          "Trực tiếp từ ngõ ra của một Flip-Flop bên miền nguồn (không qua cổng tổ hợp).",
          "Từ một cây MUX lớn.",
          "Từ chân nút nhấn bên ngoài chưa lọc.",
          "Từ một bộ chia tần tổ hợp."
        ],
        answerIndex: 0,
        explanation: "Ngõ ra FF sạch Glitch, giảm tối đa xác suất nhảy vào Metastability ở miền đích."
      }
    ],
    externalLinks: [
      { label: "Sunburst Design: CDC Verification (SNUG 2008)", url: "http://www.sunburst-design.com/papers/" },
      { label: "ChipVerify: Clock Domain Crossing", url: "https://www.chipverify.com/verilog/verilog-tutorial" }
    ]
  },
  {
    id: 30,
    week: 5,
    phase: 4,
    phaseName: "Chặng 4: Verification, STA, CDC & Đồ án RISC-V",
    title: "Buổi 30: Đồng bộ Bus nhiều bit bằng Gray Code & Asynchronous FIFO",
    subtitle: "Công thức Binary ↔ Gray Code, chốt thanh ghi Gray trước khi qua Synchronizer & kiểm tra Full/Empty",
    duration: "55 phút",
    scheduleSteps: ["14p Bí mật Gray Code", "13p Kiến trúc Async FIFO", "23p Tự Code Bộ chuyển Gray", "5p Quiz kiểm tra"],
    professorNote:
      "Làm sao truyền cả bus dữ liệu 32-bit hay 64-bit xuyên hai miền xung nhịp 100 MHz và 133 MHz an toàn 100%? Câu trả lời là <strong>Asynchronous FIFO</strong> của Clifford Cummings! Bí mật nằm ở chỗ: dữ liệu nằm yên trong Dual-Port RAM, chỉ có con trỏ ghi/đọc chạy xuyên miền sau khi được chuyển sang <strong>Mã Gray (chỉ đổi 1 bit mỗi bước)</strong> và chốt qua Flip-Flop!",
    diagramId: "cdc-async-fifo",
    diagramCaption: "Hình 4.6: Kiến trúc Asynchronous FIFO: Dual-Port RAM + Bộ đếm Binary/Gray chốt FF + Đồng bộ chéo 2-FF giữa `wr_clk` và `rd_clk`.",
    theoryHtml: `
      <div class="formula-box">
        <strong>Chuyển Nhị phân &rarr; Gray:</strong> <code>gray = (bin &gt;&gt; 1) ^ bin;</code><br/>
        <strong>Điều kiện EMPTY (bên đọc):</strong> <code>rgray_next == rq2_wgray</code><br/>
        <strong>Điều kiện FULL (bên ghi, trên mã Gray):</strong> Hai bit cao nhất NGƯỢC nhau, các bit thấp BẰNG nhau:<br/>
        <code>full_val = (wgray_next[N:N-1] == ~wq2_rgray[N:N-1]) &amp;&amp; (wgray_next[N-2:0] == wq2_rgray[N-2:0]);</code>
      </div>
      <p><strong>Chú ý chết người:</strong> Con trỏ Gray BẮT BUỘC phải chốt vào Flip-Flop bên miền nguồn TRƯỚC khi nối sang bộ đồng bộ 2-FF của miền đích (không dùng mạch tổ hợp XOR trực tiếp sang miền khác)!</p>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Khối con trỏ Ghi của Asynchronous FIFO (Wptr & Gray Full Check)",
      walkthroughHtml:
        "Khối đếm tăng <code>wbin_next</code>, đổi sang <code>wgray_next</code>, chốt cả hai vào FF mỗi cạnh <code>wr_clk</code>, đồng thời so sánh <code>wgray_next</code> với con trỏ đọc đã đồng bộ <code>wq2_rgray</code> để sinh cờ <code>wfull</code>.",
      sampleCode: `module async_wptr_full #(
    parameter ADDR_W = 4
) (
    input  wire              wr_clk, wr_rst_n, wr_inc,
    input  wire [ADDR_W:0]   wq2_rgray,
    output reg               wfull,
    output wire [ADDR_W-1:0] waddr,
    output reg  [ADDR_W:0]   wgray
);
    reg  [ADDR_W:0] wbin;
    wire [ADDR_W:0] wbin_next  = wbin + (wr_inc & ~wfull);
    wire [ADDR_W:0] wgray_next = (wbin_next >> 1) ^ wbin_next;
    wire            wfull_val;

    assign waddr = wbin[ADDR_W-1:0];
    // Kiem tra 2 bit MSB dao va cac bit thap bang nhau
    assign wfull_val = (wgray_next == {~wq2_rgray[ADDR_W:ADDR_W-1], wq2_rgray[ADDR_W-2:0]});

    always @(posedge wr_clk or negedge wr_rst_n) begin
        if (!wr_rst_n) begin
            wbin <= 0; wgray <= 0; wfull <= 1'b0;
        end else begin
            wbin  <= wbin_next;
            wgray <= wgray_next; // Chot Gray vao FF truoc khi qua mien doc!
            wfull <= wfull_val;
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_wptr;\n    reg wr_clk=0, wr_rst_n=0, wr_inc=1; reg [4:0] wq2_rgray=5'b0;\n    wire wfull; wire [3:0] waddr; wire [4:0] wgray;\n    always #5 wr_clk = ~wr_clk;\n    async_wptr_full dut (.wr_clk(wr_clk),.wr_rst_n(wr_rst_n),.wr_inc(wr_inc),.wq2_rgray(wq2_rgray),.wfull(wfull),.waddr(waddr),.wgray(wgray));\n    initial begin\n        #12; wr_rst_n=1; repeat (16) @(posedge wr_clk);\n        #1; $display(\"Sau 16 lan ghi: waddr=%d wgray=%b wfull=%b\", waddr, wgray, wfull);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 30: Bộ đếm Con trỏ Nhị phân & Mã Gray chốt thanh ghi",
      promptHtml:
        "Hãy viết module <code>gray_counter_reg #(parameter W = 5)</code> nhận xung tăng <code>inc</code>, tính giá trị kế tiếp <code>bin_next = bin + inc</code>, đổi sang <code>gray_next = (bin_next &gt;&gt; 1) ^ bin_next</code> và chốt cả hai vào thanh ghi <code>bin_out</code>, <code>gray_out</code> tại cạnh lên <code>clk</code>!",
      starterCode: `module gray_counter_reg #(
    parameter W = 5
) (
    input  wire         clk,
    input  wire         rst_n,
    input  wire         inc,
    output reg  [W-1:0] bin_out,
    output reg  [W-1:0] gray_out
);
    // TODO: Tinh wire bin_next va gray_next, sau do chot vao bin_out va gray_out bang <=
    
endmodule`,
      hint: "Dùng `wire [W-1:0] bin_next = bin_out + inc;` và `wire [W-1:0] gray_next = (bin_next >> 1) ^ bin_next;` rồi chốt trong `always @(posedge clk or negedge rst_n)`.",
      solutionCode: `module gray_counter_reg #(
    parameter W = 5
) (
    input  wire         clk,
    input  wire         rst_n,
    input  wire         inc,
    output reg  [W-1:0] bin_out,
    output reg  [W-1:0] gray_out
);
    wire [W-1:0] bin_next  = bin_out + inc;
    wire [W-1:0] gray_next = (bin_next >> 1) ^ bin_next;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            bin_out  <= {W{1'b0}};
            gray_out <= {W{1'b0}};
        end else begin
            bin_out  <= bin_next;
            gray_out <= gray_next;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "gray_counter_reg",
        requiredPorts: ["clk", "rst_n", "inc", "bin_out", "gray_out"],
        requiredPatterns: [
          { pattern: ">>\\s*1\\s*\\)\\s*\\^", label: "Áp dụng công thức chuyển đổi `(bin >> 1) ^ bin`" },
          { pattern: "gray_out\\s*<=\\s*gray_next", label: "Chốt mã Gray vào Flip-Flop (`gray_out <= gray_next`)" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Giá trị Gray Code tương ứng của số nhị phân `5'b01011` là gì?",
        options: ["5'b01110", "5'b01010", "5'b10100", "5'b01101"],
        answerIndex: 0,
        explanation: "`(01011 >> 1) ^ 01011 = 00101 ^ 01011 = 01110`."
      },
      {
        question: "Vì sao phải chốt mã Gray vào Flip-Flop ở miền nguồn trước khi đưa sang bộ đồng bộ 2-FF miền đích?",
        options: [
          "Vì mạch tổ hợp XOR tạo Glitch; chốt FF đảm bảo dây nối sang miền kia chỉ đổi sạch sẽ tối đa 1 bit mỗi bước.",
          "Vì Verilog cấm dùng XOR.",
          "Để tăng dung lượng RAM.",
          "Không cần chốt FF."
        ],
        answerIndex: 0,
        explanation: "Nếu không chốt FF, lệch trễ của cổng XOR làm hỏng tính chất chỉ-đổi-1-bit của mã Gray tại biên CDC."
      }
    ],
    externalLinks: [
      { label: "Sunburst Design: Async FIFO (SNUG 2002)", url: "http://www.sunburst-design.com/papers/" },
      { label: "ChipVerify: Asynchronous FIFO", url: "https://www.chipverify.com/verilog/asynchronous-fifo" }
    ]
  },
  {
    id: 31,
    week: 5,
    phase: 4,
    phaseName: "Chặng 4: Verification, STA, CDC & Đồ án RISC-V",
    title: "Buổi 31: Đồ án Capstone (P1) — Lõi RISC-V RV32I: PC, RegFile x0=0 & ImmGen",
    subtitle: "Xây dựng các khối nền tảng đầu tiên của một bộ vi xử lý RISC-V 32-bit thật bằng Verilog",
    duration: "60 phút",
    scheduleSteps: ["15p Tập lệnh RV32I", "15p Ví dụ RegFile x0=0", "25p Tự Code khối ImmGen", "5p Quiz kiểm tra"],
    professorNote:
      "Chúc mừng em đã đi tới hai buổi Capstone cuối cùng! Không có dòng nào trong CV giúp sinh viên HUST tỏa sáng mạnh hơn <em>'Tự thiết kế lõi vi xử lý RISC-V RV32I Single-Cycle bằng Verilog và kiểm chứng Testbench'</em>. Hôm nay (Buổi 31) ta dựng 3 khối cốt lõi ở tầng Fetch & Decode: Thanh ghi <strong>PC</strong>, Tệp thanh ghi <strong>32x32 Register File (<code>x0</code> luôn cứng bằng 0)</strong> và Bộ mở rộng hằng số <strong>ImmGen</strong>!",
    diagramId: "riscv-rv32i",
    diagramCaption: "Hình 4.7: Các khối IF & ID (PC, IMEM, Register File 32x32, ImmGen) trong lõi CPU RISC-V RV32I.",
    theoryHtml: `
      <ul>
        <li><strong>Program Counter (PC):</strong> Thanh ghi 32-bit lưu địa chỉ lệnh hiện tại, tự tăng <code>PC + 4</code> (mỗi lệnh 4 byte) hoặc nhảy tới địa chỉ nhánh.</li>
        <li><strong>Register File (32 thanh ghi <code>x0..x31</code>):</strong> 2 cổng đọc tổ hợp (<code>rs1, rs2</code>), 1 cổng ghi đồng bộ (<code>rd</code>). Riêng thanh ghi <strong><code>x0</code> luôn luôn bằng 0</strong> khi đọc và không bao giờ bị ghi đè!</li>
        <li><strong>Immediate Generator (<code>ImmGen</code>):</strong> Giải nén các bit hằng số nằm rải rác trong lệnh 32-bit (I-type, S-type, B-type) và mở rộng dấu lên 32-bit!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Register File 32x32-bit chuẩn RISC-V (x0 nối cứng bằng 0)",
      walkthroughHtml:
        "Khai báo mảng <code>regs [1:31]</code> (tiết kiệm hẳn 32 Flip-Flop cho <code>x0</code>!) và kiểm tra <code>(we &amp;&amp; rd_addr != 5'd0)</code> khi ghi.",
      sampleCode: `module riscv_regfile (
    input  wire        clk,
    input  wire        we,
    input  wire [4:0]  rs1_addr,
    input  wire [4:0]  rs2_addr,
    input  wire [4:0]  rd_addr,
    input  wire [31:0] rd_wdata,
    output wire [31:0] rs1_rdata,
    output wire [31:0] rs2_rdata
);
    reg [31:0] regs [1:31];

    assign rs1_rdata = (rs1_addr == 5'd0) ? 32'd0 : regs[rs1_addr];
    assign rs2_rdata = (rs2_addr == 5'd0) ? 32'd0 : regs[rs2_addr];

    always @(posedge clk) begin
        if (we && (rd_addr != 5'd0)) begin
            regs[rd_addr] <= rd_wdata;
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_rf;\n    reg clk=0, we=1; reg [4:0] rs1=0, rs2=1, rd=0; reg [31:0] wd=32'hDEADBEEF;\n    wire [31:0] d1, d2;\n    always #5 clk = ~clk;\n    riscv_regfile dut (.clk(clk),.we(we),.rs1_addr(rs1),.rs2_addr(rs2),.rd_addr(rd),.rd_wdata(wd),.rs1_rdata(d1),.rs2_rdata(d2));\n    initial begin\n        @(posedge clk); #1; $display(\"x0 sau khi co ghi = %h\", d1);\n        @(negedge clk); rd=5'd1; wd=32'd99;\n        @(posedge clk); #1; $display(\"x1 = %d\", d2);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 31: Bộ mở rộng hằng số RISC-V (ImmGen cho lệnh I-type & S-type)",
      promptHtml:
        "Hãy viết module <code>riscv_immgen</code> nhận lệnh 32-bit <code>instr [31:0]</code> và mã chọn định dạng <code>imm_src</code> (<code>0</code> = I-type: hằng số 12-bit nằm ở <code>instr[31:20]</code>; <code>1</code> = S-type: hằng số 12-bit nằm ở <code>{instr[31:25], instr[11:7]}</code>), mở rộng bit dấu <code>instr[31]</code> 20 lần thành <code>imm_ext [31:0]</code>!",
      starterCode: `module riscv_immgen (
    input  wire [31:0] instr,
    input  wire        imm_src, // 0: I-type (ADDI/LW), 1: S-type (SW)
    output reg  [31:0] imm_ext
);
    always @(*) begin
        // TODO: Dung case(imm_src) hoac if-else mo rong dau 20 bit instr[31] + 12 bit immediate
        
    end
endmodule`,
      hint: "I-type: `imm_ext = {{20{instr[31]}}, instr[31:20]};` — S-type: `imm_ext = {{20{instr[31]}}, instr[31:25], instr[11:7]};`.",
      solutionCode: `module riscv_immgen (
    input  wire [31:0] instr,
    input  wire        imm_src,
    output reg  [31:0] imm_ext
);
    always @(*) begin
        case (imm_src)
            1'b0:    imm_ext = {{20{instr[31]}}, instr[31:20]};
            1'b1:    imm_ext = {{20{instr[31]}}, instr[31:25], instr[11:7]};
            default: imm_ext = 32'd0;
        endcase
    end
endmodule`,
      checkerRules: {
        moduleName: "riscv_immgen",
        requiredPorts: ["instr", "imm_src", "imm_ext"],
        requiredPatterns: [
          { pattern: "\\{\\s*20\\s*\\{\\s*instr\\s*\\[\\s*31\\s*\\]\\s*\\}\\s*\\}", label: "Sign Extension 20 bit dấu `{20{instr[31]}}`" },
          { pattern: "instr\\s*\\[\\s*31\\s*:\\s*20\\s*\\]", label: "Tách đúng trường hằng số I-type `instr[31:20]`" },
          { pattern: "instr\\s*\\[\\s*11\\s*:\\s*7\\s*\\]", label: "Tách đúng trường hằng số S-type `instr[11:7]`" }
        ],
        expectCombinational: true,
        forbidInRtl: true,
        forbidLatch: true
      }
    },
    quiz: [
      {
        question: "Thanh ghi `x0` trong kiến trúc RISC-V RV32I có tính chất bắt buộc nào?",
        options: [
          "Luôn đọc ra giá trị 0 và mọi thao tác ghi vào `x0` đều bị bỏ qua.",
          "Là con trỏ ngăn xếp Stack Pointer.",
          "Là thanh ghi chứa địa chỉ PC.",
          "Chỉ tồn tại trong chế độ Supervisor."
        ],
        answerIndex: 0,
        explanation: "`x0` nối cứng bằng 0 giúp tập lệnh RISC-V rất tinh gọn (VD lệnh `NOP` chính là `ADDI x0, x0, 0`)."
      },
      {
        question: "Trong chuẩn RISC-V, bit dấu của hằng số immediate (cho I, S, B, U, J-type) luôn nằm ở vị trí bit nào của từ lệnh 32-bit?",
        options: ["instr[0]", "instr[7]", "instr[31]", "instr[15]"],
        answerIndex: 2,
        explanation: "Thiết kế thiên tài của RISC-V luôn đặt bit dấu của mọi loại immediate tại `instr[31]` để mạch mở rộng dấu cực kỳ nhanh và gọn!"
      }
    ],
    externalLinks: [
      { label: "RISC-V Official ISA Specs", url: "https://riscv.org/technical/specifications/" },
      { label: "Harris & Harris DDCA RISC-V Edition", url: "https://pages.hmc.edu/harris/ddca/" }
    ]
  },
  {
    id: 32,
    week: 5,
    phase: 4,
    phaseName: "Chặng 4: Verification, STA, CDC & Đồ án RISC-V",
    title: "Buổi 32: Đồ án Capstone (P2) — Control Unit RV32I & Chiến lược Phỏng vấn",
    subtitle: "Giải mã Opcode CPU RISC-V Single-Cycle, lộ trình nâng cấp Pipeline 5 tầng & Chuẩn bị phỏng vấn Thực tập",
    duration: "60 phút",
    scheduleSteps: ["14p Ghép 5 tầng RV32I", "14p Ví dụ Control Unit", "25p Tự Code Main Decoder", "7p Lộ trình & Quiz Tốt nghiệp"],
    professorNote:
      "Buổi 32 — Ngày tốt nghiệp! Hôm nay ta hoàn thành mảnh ghép cuối cùng của lõi CPU RISC-V RV32I: <strong>Main Control Unit</strong> giải mã trường <code>opcode = instr[6:0]</code> để ra lệnh cho ALU, Bộ nhớ và Register File phối hợp nhịp nhàng. Sau buổi này, em hãy mở tab <strong>Nghề nghiệp &amp; Phỏng vấn</strong> để luyện 15 câu hỏi kinh điển, rồi bắt tay ghép 5 khối lại thành con CPU RV32I chạy thật trên EDA Playground!",
    diagramId: "riscv-rv32i",
    diagramCaption: "Hình 4.8: Toàn bộ kiến trúc RV32I Single-Cycle: Control Unit điều phối 5 công đoạn IF-ID-EX-MEM-WB.",
    theoryHtml: `
      <ul>
        <li><strong>Các mã Opcode cốt lõi trong RV32I:</strong>
          <ul>
            <li><code>7'b0110011</code> (R-type: ADD, SUB, AND, OR): <code>reg_write=1, alu_src=0, mem_write=0, res_src=0</code>.</li>
            <li><code>7'b0010011</code> (I-type ALU: ADDI): <code>reg_write=1, alu_src=1, mem_write=0</code>.</li>
            <li><code>7'b0000011</code> (LW — Load Word): <code>reg_write=1, alu_src=1, res_src=1 (lấy từ DMEM)</code>.</li>
            <li><code>7'b0100011</code> (SW — Store Word): <code>reg_write=0, alu_src=1, mem_write=1</code>.</li>
            <li><code>7'b1100011</code> (BEQ — Branch): <code>branch=1, alu_src=0</code>.</li>
          </ul>
        </li>
        <li><strong>Bước tiếp theo cho SV năm 3 HUST:</strong> Hoàn thành CPU Single-Cycle &rarr; Nâng cấp 5-Stage Pipeline (Forwarding + Hazard Stall) &rarr; Viết Self-Checking Testbench &rarr; Nộp CV thực tập RTL/DV vào cuối năm 3 hoặc đầu năm 4!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Khối PC + Bộ nhớ Lệnh nhỏ (IMEM) cho CPU RISC-V",
      walkthroughHtml:
        "Tại mỗi cạnh lên Clock, thanh ghi <code>pc</code> cập nhật <code>pc_next</code> (bằng <code>pc + 4</code> hoặc đích rẽ nhánh <code>pc + imm</code>), và lấy lệnh theo chỉ số word <code>pc[31:2]</code>.",
      sampleCode: `module riscv_pc_imem (
    input  wire        clk, rst_n, pc_src,
    input  wire [31:0] imm_ext,
    output reg  [31:0] pc,
    output wire [31:0] instr
);
    reg [31:0] imem [0:15]; // ROM 16 lenh minh hoa
    wire [31:0] pc_plus4  = pc + 32'd4;
    wire [31:0] pc_target = pc + imm_ext;
    wire [31:0] pc_next   = pc_src ? pc_target : pc_plus4;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) pc <= 32'd0;
        else        pc <= pc_next;
    end

    assign instr = imem[pc[5:2]]; // Chia 4 (lay bit [5:2]) de tra word 32-bit
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_pc;\n    reg clk=0, rst_n=0, pc_src=0; reg [31:0] imm=32'd16; wire [31:0] pc, instr;\n    always #5 clk = ~clk;\n    riscv_pc_imem dut (.clk(clk),.rst_n(rst_n),.pc_src(pc_src),.imm_ext(imm),.pc(pc),.instr(instr));\n    initial begin\n        dut.imem[0]=32'h00500093; dut.imem[1]=32'h00600113;\n        #12; rst_n=1; @(posedge clk); #1; $display(\"pc=%d instr=%h\", pc, instr);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tốt nghiệp Buổi 32: Main Control Decoder cho CPU RISC-V RV32I",
      promptHtml:
        "Hãy viết module <code>riscv_main_decoder</code> giải mã <code>opcode [6:0]</code> cho 4 nhóm lệnh cơ bản (<code>R-type: 7'b0110011</code>, <code>LW: 7'b0000011</code>, <code>SW: 7'b0100011</code>, <code>BEQ: 7'b1100011</code>) xuất ra 5 tín hiệu điều khiển <code>reg_write, alu_src, mem_write, res_src, branch</code> (bảo đảm 0 Latch!).",
      starterCode: `module riscv_main_decoder (
    input  wire [6:0] opcode,
    output reg        reg_write,
    output reg        alu_src,
    output reg        mem_write,
    output reg        res_src,
    output reg        branch
);
    always @(*) begin
        // TODO: Gan gia tri mac dinh = 0 cho ca 5 ngo ra, sau do dung case(opcode) giai ma 4 loai lenh + default
        
    end
endmodule`,
      hint: "R-type (`7'b0110011`): `reg_write=1`. LW (`7'b0000011`): `reg_write=1; alu_src=1; res_src=1;`. SW (`7'b0100011`): `alu_src=1; mem_write=1;`. BEQ (`7'b1100011`): `branch=1;`.",
      solutionCode: `module riscv_main_decoder (
    input  wire [6:0] opcode,
    output reg        reg_write,
    output reg        alu_src,
    output reg        mem_write,
    output reg        res_src,
    output reg        branch
);
    always @(*) begin
        reg_write = 1'b0;
        alu_src   = 1'b0;
        mem_write = 1'b0;
        res_src   = 1'b0;
        branch    = 1'b0;

        case (opcode)
            7'b0110011: begin // R-type
                reg_write = 1'b1;
            end
            7'b0000011: begin // LW
                reg_write = 1'b1;
                alu_src   = 1'b1;
                res_src   = 1'b1;
            end
            7'b0100011: begin // SW
                alu_src   = 1'b1;
                mem_write = 1'b1;
            end
            7'b1100011: begin // BEQ
                branch    = 1'b1;
            end
            default: ;
        endcase
    end
endmodule`,
      checkerRules: {
        moduleName: "riscv_main_decoder",
        requiredPorts: ["opcode", "reg_write", "alu_src", "mem_write", "res_src", "branch"],
        requiredPatterns: [
          { pattern: "\\bcase\\s*\\(\\s*opcode\\s*\\)", label: "Giải mã tập lệnh qua `case (opcode)`" },
          { pattern: "7'b0110011", label: "Hỗ trợ mã lệnh R-type (`7'b0110011`)" },
          { pattern: "\\bdefault\\b", label: "Có nhánh `default:` bảo vệ không sinh Latch" }
        ],
        expectCombinational: true,
        forbidInRtl: true,
        forbidLatch: true
      }
    },
    quiz: [
      {
        question: "Với lệnh Store Word (`SW`), các tín hiệu điều khiển nào của CPU RV32I được bật lên 1?",
        options: [
          "`alu_src = 1` (dùng immediate tính địa chỉ) và `mem_write = 1` (cho phép ghi vào Data RAM); `reg_write = 0`.",
          "`reg_write = 1` và `mem_write = 1`.",
          "`branch = 1`.",
          "`res_src = 1`."
        ],
        answerIndex: 0,
        explanation: "Lệnh SW tính địa chỉ `rs1 + imm` qua ALU (`alu_src=1`) rồi ghi `rs2` vào DMEM (`mem_write=1`), không ghi ngược Register File (`reg_write=0`)."
      },
      {
        question: "Khi nâng cấp RV32I lên 5-Stage Pipelined, nếu lệnh `ADD x1, x2, x3` đi ngay trước lệnh `SUB x4, x1, x5`, kỹ thuật phần cứng nào giúp tránh dừng (Stall) đường ống?",
        options: [
          "Data Forwarding (Bypassing) dẫn tắt kết quả ALU từ tầng EX/MEM quay về đầu vào ALU.",
          "Xóa bỏ thanh ghi x1.",
          "Chuyển sang mã Gray.",
          "Dùng Asynchronous Reset."
        ],
        answerIndex: 0,
        explanation: "Data Forwarding xử lý xung đột dữ liệu RAW ngay lập tức mà không mất chu kỳ chờ!"
      }
    ],
    externalLinks: [
      { label: "Harris & Harris DDCA RISC-V", url: "https://pages.hmc.edu/harris/ddca/" },
      { label: "EDA Playground (Chạy trọn bộ RISC-V)", url: "https://www.edaplayground.com/" }
    ]
  }
);
