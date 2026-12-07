window.ICAcademy = window.ICAcademy || { lessons: [], resources: {} };

window.ICAcademy.lessons.push(
  {
    id: 17,
    week: 3,
    phase: 3,
    phaseName: "Chặng 3: Thiết kế Hệ thống Số, FSM, FIFO & Bus",
    title: "Buổi 17: Máy Trạng thái Hữu hạn (FSM) — Moore vs Mealy",
    subtitle: "Vẽ đồ thị chuyển trạng thái, tách 2-Always kinh điển & thiết kế bộ điều khiển đèn giao thông",
    duration: "45 phút",
    scheduleSteps: ["12p Moore vs Mealy", "10p Ví dụ 2-Always", "18p Tự Code Bộ phát xung nút nhấn", "5p Quiz kiểm tra"],
    professorNote:
      "Bắt đầu Chặng 3 — từ mạch rời rạc ta bước sang thiết kế Hệ thống Số! Máy trạng thái hữu hạn (FSM) là 'bộ não' của mọi bộ điều khiển. Điểm cốt lõi của buổi hôm nay là <strong>tách riêng 2 khối</strong>: Khối 1 tuần tự chỉ cập nhật <code>state &lt;= next_state</code>, Khối 2 tổ hợp tính <code>next_state</code> và nhớ gán mặc định đầu khối + có <code>default:</code>!",
    diagramId: "fsm-moore-mealy",
    diagramCaption: "Hình 3.1: Cấu trúc tách khối FSM chuẩn: Khối tuần tự giữ `state` và khối tổ hợp tính `next_state`.",
    theoryHtml: `
      <ul>
        <li><strong>Moore FSM:</strong> Ngõ ra CHỈ phụ thuộc vào Trạng thái hiện tại (<code>state</code>). An toàn, sạch bóng nhiễu, nhưng phản ứng trễ 1 chu kỳ Clock sau khi đầu vào đổi.</li>
        <li><strong>Mealy FSM:</strong> Ngõ ra phụ thuộc cả <code>state</code> LẪN đầu vào (<code>in</code>). Phản ứng tức thì trong chu kỳ, ít trạng thái hơn, nhưng dễ truyền Glitch từ input sang output.</li>
        <li><strong>Kỷ luật chống treo (Deadlock Recovery):</strong> Luôn đặt <code>next_state = state;</code> ở đầu khối <code>always @(*)</code> và luôn có nhánh <code>default: next_state = S_IDLE;</code>.</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Moore FSM 2-Always phát hiện chuỗi '101' (cho phép gối đầu)",
      walkthroughHtml:
        "Bốn trạng thái <code>S_IDLE, S_1, S_10, S_101</code> được đặt tên rõ bằng <code>localparam</code>. Khi đang ở <code>S_101</code> (output <code>det = 1</code>), nếu bit tiếp là <code>1</code> thì quay lại <code>S_1</code>, nếu <code>0</code> thì sang <code>S_10</code>.",
      sampleCode: `module fsm_101_moore (
    input  wire clk,
    input  wire rst_n,
    input  wire din,
    output wire det
);
    localparam [1:0] S_IDLE = 2'd0,
                     S_1    = 2'd1,
                     S_10   = 2'd2,
                     S_101  = 2'd3;

    reg [1:0] state, next_state;

    // Khoi 1 (Tuan tu): Cap nhat thanh ghi state
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) state <= S_IDLE;
        else        state <= next_state;
    end

    // Khoi 2 (To hop): Tinh next_state
    always @(*) begin
        next_state = state;
        case (state)
            S_IDLE:  next_state = din ? S_1   : S_IDLE;
            S_1:     next_state = din ? S_1   : S_10;
            S_10:    next_state = din ? S_101 : S_IDLE;
            S_101:   next_state = din ? S_1   : S_10;
            default: next_state = S_IDLE;
        endcase
    end

    assign det = (state == S_101); // Moore output chi phu thuoc state!
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_fsm101;\n    reg clk=0, rst_n=0, din=0; wire det;\n    always #5 clk = ~clk;\n    fsm_101_moore dut (.clk(clk), .rst_n(rst_n), .din(din), .det(det));\n    initial begin\n        #12; rst_n = 1;\n        @(negedge clk); din = 1;\n        @(negedge clk); din = 0;\n        @(negedge clk); din = 1;\n        @(posedge clk); #1; $display(\"Sau chuoi 101 -> det=%b\", det);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 17: Bộ phát hiện chuỗi '11' (2 bit 1 liên tiếp) chuẩn 2-Always",
      promptHtml:
        "Viết Moore FSM 2-Always tên <code>fsm_11_moore</code> gồm 3 trạng thái (<code>S_0, S_1, S_11</code>): xuất <code>hit = 1</code> khi trạng thái hiện tại là <code>S_11</code>; nếu đang ở <code>S_11</code> và <code>din == 1</code> thì vẫn giữ <code>S_11</code> (gối đầu), nếu <code>din == 0</code> thì về <code>S_0</code>.",
      starterCode: `module fsm_11_moore (
    input  wire clk,
    input  wire rst_n,
    input  wire din,
    output wire hit
);
    localparam [1:0] S_0  = 2'd0,
                     S_1  = 2'd1,
                     S_11 = 2'd2;
    reg [1:0] state, next_state;

    // TODO: Viet Khoi 1 tuan tu (<=) va Khoi 2 to hop (=, nho default) + assign hit
    
endmodule`,
      hint: "Khối 1 dùng `state <= next_state;`. Khối 2 đặt `next_state = state; case (state) S_0: ... S_1: ... S_11: ... default: next_state = S_0; endcase` và `assign hit = (state == S_11);`.",
      solutionCode: `module fsm_11_moore (
    input  wire clk,
    input  wire rst_n,
    input  wire din,
    output wire hit
);
    localparam [1:0] S_0  = 2'd0,
                     S_1  = 2'd1,
                     S_11 = 2'd2;
    reg [1:0] state, next_state;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) state <= S_0;
        else        state <= next_state;
    end

    always @(*) begin
        next_state = state;
        case (state)
            S_0:     next_state = din ? S_1  : S_0;
            S_1:     next_state = din ? S_11 : S_0;
            S_11:    next_state = din ? S_11 : S_0;
            default: next_state = S_0;
        endcase
    end

    assign hit = (state == S_11);
endmodule`,
      checkerRules: {
        moduleName: "fsm_11_moore",
        requiredPorts: ["clk", "rst_n", "din", "hit"],
        requiredPatterns: [
          { pattern: "\\bcase\\s*\\(\\s*state\\s*\\)", label: "Giải mã trạng thái bằng `case (state)`" },
          { pattern: "\\bdefault\\b", label: "Có nhánh `default:` phục hồi trạng thái an toàn" },
          { pattern: "state\\s*<=\\s*next_state", label: "Thanh ghi cập nhật `state <= next_state`" }
        ],
        expectSequential: true,
        expectCombinational: true,
        forbidInRtl: true,
        forbidLatch: true
      }
    },
    quiz: [
      {
        question: "Điểm khác biệt về thời điểm phản hồi giữa Mealy FSM và Moore FSM là gì?",
        options: [
          "Mealy FSM phản ứng ngay trong chu kỳ dựa vào đầu vào; Moore FSM phải đợi sang chu kỳ sau khi thanh ghi `state` cập nhật.",
          "Moore FSM luôn nhanh hơn Mealy FSM.",
          "Mealy FSM không cần Clock.",
          "Moore FSM không có đầu vào."
        ],
        answerIndex: 0,
        explanation: "Vì ngõ ra của Mealy phụ thuộc trực tiếp vào cả Input hiện tại nên đổi ngay lập tức."
      },
      {
        question: "Tại sao mọi khối `case (state)` trong FSM phải luôn có nhánh `default:`?",
        options: [
          "Để nếu thanh ghi trạng thái bị nhiễu nhảy vào giá trị bất hợp lệ, mạch tự thoát về trạng thái an toàn (như IDLE) thay vì treo chết.",
          "Để giảm số lượng bit.",
          "Để tạo ra Latch.",
          "Không cần thiết nếu đã dùng `localparam`."
        ],
        answerIndex: 0,
        explanation: "Với 3 trạng thái dùng 2-bit thì vẫn dư ra trạng thái thứ 4 (`2'd3`). Nhánh `default` bảo vệ chip khỏi treo cứng."
      }
    ],
    externalLinks: [
      { label: "HDLBits: Fsm1 (Moore)", url: "https://hdlbits.01xz.net/wiki/Fsm1" },
      { label: "HDLBits: Fsm3", url: "https://hdlbits.01xz.net/wiki/Fsm3" }
    ]
  },
  {
    id: 18,
    week: 3,
    phase: 3,
    phaseName: "Chặng 3: Thiết kế Hệ thống Số, FSM, FIFO & Bus",
    title: "Buổi 18: FSM 3-Always Glitch-Free & Mã hóa Binary/One-Hot/Gray",
    subtitle: "Kỹ thuật đỉnh cao nhìn trước next_state để chốt Output qua Flip-Flop mà không bị trễ nhịp",
    duration: "55 phút",
    scheduleSteps: ["14p Mã hóa & 3-Always", "12p Ví dụ 3-Always", "24p Tự Code Detector 1011", "5p Quiz kiểm tra"],
    professorNote:
      "Nếu em dùng Moore FSM 2-Always với đầu ra tổ hợp <code>assign out = (state == S_A) | (state == S_B);</code>, khi chuyển giữa nhiều bit trạng thái ngõ ra có thể nháy Glitch. Hôm nay thầy dạy em chiêu <strong>3-Always Registered Output</strong> của Clifford Cummings: khối thứ 3 nhìn trước biến <code>next_state</code> để chốt ngõ ra thẳng vào Flip-Flop &mdash; vừa sạch 100% Glitch vừa không bị trễ thêm 1 chu kỳ!",
    diagramId: "fsm-moore-mealy",
    diagramCaption: "Hình 3.2: Mô hình FSM 3-Always: Khối 3 dùng `always @(posedge clk)` kiểm tra `next_state` chốt thẳng vào thanh ghi Output.",
    theoryHtml: `
      <ul>
        <li><strong>Binary Encoding:</strong> 8 trạng thái dùng 3 FF (nhỏ gọn cho ASIC).</li>
        <li><strong>One-Hot Encoding:</strong> 8 trạng thái dùng 8 FF (<code>8'b0000_0001</code>... — giải mã 1 bit cực nhanh, hợp với FPGA).</li>
        <li><strong>Gray Code:</strong> Hai trạng thái liền kề chỉ đổi 1 bit (giảm công suất chuyển mạch và dùng cho con trỏ CDC).</li>
        <li><strong>Mẹo 3-Always:</strong> Trong khối thứ 3 (<code>always @(posedge clk or negedge rst_n)</code>), kiểm tra <code>(next_state == S_TARGET)</code> thay vì <code>state</code>!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Bộ phát hiện chuỗi '101' viết theo chuẩn 3-Always Glitch-Free",
      walkthroughHtml:
        "Để ý khối 3 ở cuối cùng: ngõ ra <code>det</code> giờ là <code>output reg det</code> được chốt đồng bộ theo <code>next_state == S_101</code>!",
      sampleCode: `module fsm_101_3always (
    input  wire clk,
    input  wire rst_n,
    input  wire din,
    output reg  det
);
    localparam [1:0] S_IDLE = 2'd0, S_1 = 2'd1, S_10 = 2'd2, S_101 = 2'd3;
    reg [1:0] state, next_state;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) state <= S_IDLE;
        else        state <= next_state;
    end

    always @(*) begin
        next_state = state;
        case (state)
            S_IDLE:  next_state = din ? S_1   : S_IDLE;
            S_1:     next_state = din ? S_1   : S_10;
            S_10:    next_state = din ? S_101 : S_IDLE;
            S_101:   next_state = din ? S_1   : S_10;
            default: next_state = S_IDLE;
        endcase
    end

    // Khoi 3: Nhin truoc next_state de chot Registered Output sach Glitch!
    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) det <= 1'b0;
        else        det <= (next_state == S_101);
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_fsm3a;\n    reg clk=0, rst_n=0, din=0; wire det;\n    always #5 clk = ~clk;\n    fsm_101_3always dut (.clk(clk), .rst_n(rst_n), .din(din), .det(det));\n    initial begin\n        #12; rst_n = 1;\n        @(negedge clk); din = 1;\n        @(negedge clk); din = 0;\n        @(negedge clk); din = 1;\n        @(posedge clk); #1; $display(\"Registered det=%b (0 Glitch!)\", det);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 18: Câu hỏi phỏng vấn kinh điển — Phát hiện chuỗi '1011' gối đầu (3-Always)",
      promptHtml:
        "Hãy hoàn thiện module <code>fsm_1011_3always</code> gồm 5 trạng thái (<code>S_IDLE, S_1, S_10, S_101, S_1011</code>) cho phép gối đầu (từ <code>S_1011</code>: gặp <code>1</code> về <code>S_1</code>, gặp <code>0</code> về <code>S_10</code>) và dùng Khối 3 chốt <code>detected &lt;= (next_state == S_1011)</code>!",
      starterCode: `module fsm_1011_3always (
    input  wire clk,
    input  wire rst_n,
    input  wire din,
    output reg  detected
);
    localparam [2:0] S_IDLE = 3'd0, S_1 = 3'd1, S_10 = 3'd2, S_101 = 3'd3, S_1011 = 3'd4;
    reg [2:0] state, next_state;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) state <= S_IDLE;
        else        state <= next_state;
    end

    always @(*) begin
        next_state = state;
        case (state)
            // TODO: Hoan thien cac nhanh chuyen trang thai va nhanh default
            default: next_state = S_IDLE;
        endcase
    end

    // TODO: Viet Khoi 3 chot registered output 'detected' tu next_state
    
endmodule`,
      hint: "Tại `S_1011`, hai bit cuối đã nhận là `...11`, nếu gặp `0` thành `...10` (`S_10`), gặp `1` giữ lại tiền tố `1` (`S_1`). Khối 3 viết `detected <= (next_state == S_1011);`.",
      solutionCode: `module fsm_1011_3always (
    input  wire clk,
    input  wire rst_n,
    input  wire din,
    output reg  detected
);
    localparam [2:0] S_IDLE = 3'd0, S_1 = 3'd1, S_10 = 3'd2, S_101 = 3'd3, S_1011 = 3'd4;
    reg [2:0] state, next_state;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) state <= S_IDLE;
        else        state <= next_state;
    end

    always @(*) begin
        next_state = state;
        case (state)
            S_IDLE:  next_state = din ? S_1    : S_IDLE;
            S_1:     next_state = din ? S_1    : S_10;
            S_10:    next_state = din ? S_101  : S_IDLE;
            S_101:   next_state = din ? S_1011 : S_10;
            S_1011:  next_state = din ? S_1    : S_10;
            default: next_state = S_IDLE;
        endcase
    end

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) detected <= 1'b0;
        else        detected <= (next_state == S_1011);
    end
endmodule`,
      checkerRules: {
        moduleName: "fsm_1011_3always",
        requiredPorts: ["clk", "rst_n", "din", "detected"],
        requiredPatterns: [
          { pattern: "S_1011", label: "Có trạng thái kết thúc `S_1011`" },
          { pattern: "detected\\s*<=\\s*\\(?\\s*next_state\\s*==\\s*S_1011", label: "Khối 3 chốt `detected` nhìn trước `next_state == S_1011`" }
        ],
        expectSequential: true,
        expectCombinational: true,
        forbidInRtl: true,
        forbidLatch: true
      }
    },
    quiz: [
      {
        question: "Trong FSM 3-Always, vì sao khối thứ 3 kiểm tra `next_state` thay vì `state`?",
        options: [
          "Để ngõ ra vừa là Registered Output (0 Glitch, timing tốt) mà lại đổi kịp ngay tại chu kỳ khi máy bước vào trạng thái đích (không bị trễ thêm 1 nhịp).",
          "Để tiết kiệm 1 con Flip-Flop.",
          "Vì `state` không đọc được trong `always @(posedge clk)`.",
          "Để biến Moore thành Mealy."
        ],
        answerIndex: 0,
        explanation: "Vì `next_state` chính là giá trị mà `state` sẽ mang ngay sau cạnh Clock đó!"
      },
      {
        question: "Khi thiết kế FSM 12 trạng thái trên FPGA (dư thừa Flip-Flop, LUT giải mã ít đầu vào), kiểu mã hóa nào thường đạt tần số cao nhất?",
        options: ["Binary (4-bit)", "One-Hot (12-bit)", "Số bù 2", "BCD"],
        answerIndex: 1,
        explanation: "One-Hot chỉ cần kiểm tra đúng 1 bit cho mỗi trạng thái nên giải mã cực nhanh trên kiến trúc FPGA."
      }
    ],
    externalLinks: [
      { label: "Sunburst Design: Glitch-Free FSM Outputs", url: "http://www.sunburst-design.com/papers/" },
      { label: "HDLBits: One-Hot FSM", url: "https://hdlbits.01xz.net/wiki/Fsm_onehot" }
    ]
  },
  {
    id: 19,
    week: 3,
    phase: 3,
    phaseName: "Chặng 3: Thiết kế Hệ thống Số, FSM, FIFO & Bus",
    title: "Buổi 19: Kiến trúc FSMD (Control + Datapath) & Named Port Mapping",
    subtitle: "Phương pháp tách rời Bộ điều khiển FSM và Đường dữ liệu Datapath cùng kỷ luật nối dây .port(wire)",
    duration: "50 phút",
    scheduleSteps: ["12p Mô hình FSMD", "13p Ví dụ Bộ nhân Shift-Add", "20p Tự Code Kết nối Phân cấp", "5p Quiz kiểm tra"],
    professorNote:
      "Muốn xây được các khối tính toán lớn (Bộ nhân/chia, Bộ lọc DSP, CPU), không ai viết hết vào một khối <code>always</code>! Chuẩn mực của thầy Pong P. Chu là tách hệ thống thành <strong>FSMD (FSM + Datapath)</strong>: Control FSM nhỏ gọn gửi lệnh điều khiển sang Datapath; Datapath gửi cờ trạng thái ngược về FSM. Và khi ghép module con, luôn dùng <strong>Named Port Connection (<code>.ten_cong(ten_day)</code>)</strong>!",
    diagramId: "fsmd-hierarchy",
    diagramCaption: "Hình 3.3: Mô hình FSMD tách biệt Control Unit (FSM) và Datapath Unit giao tiếp bằng Control Signals và Status Flags.",
    theoryHtml: `
      <ul>
        <li><strong>Control Path (FSM):</strong> Quản lý trình tự trạng thái (<code>IDLE &rarr; RUN &rarr; DONE</code>), phát ra các tín hiệu điều khiển 1-bit (<code>load, shift_en, clear</code>).</li>
        <li><strong>Datapath:</strong> Thanh ghi dữ liệu, bộ đếm, bộ cộng/nhân, MUX. Trả về cờ trạng thái 1-bit (<code>cnt_zero, valid</code>) cho FSM.</li>
        <li><strong>Named Port Mapping:</strong> <code>sub_mod u_sub (.clk(clk), .a(sig_a));</code> — Tránh tuyệt đối nối theo vị trí (Positional mapping) dễ nối nhầm dây thầm lặng!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Bộ nhân nhị phân 4x4 tuần tự theo kiến trúc FSMD",
      walkthroughHtml:
        "Thay vì bộ nhân tổ hợp tốn hàng trăm cổng, mạch FSMD thực hiện phép nhân trong 4 chu kỳ dùng 1 bộ cộng + thanh ghi dịch: khi bit thấp của số nhân bằng 1 thì cộng dồn, rồi dịch phải.",
      sampleCode: `module seq_mult_4x4 (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       start,
    input  wire [3:0] a, b,
    output reg        done,
    output reg  [7:0] prod
);
    localparam [1:0] S_IDLE = 2'd0, S_CALC = 2'd1, S_DONE = 2'd2;
    reg [1:0] state;
    reg [2:0] cnt;
    reg [7:0] acc, mcand;
    reg [3:0] mplier;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            state <= S_IDLE; cnt <= 3'd0; acc <= 8'd0;
            mcand <= 8'd0; mplier <= 4'd0; prod <= 8'd0; done <= 1'b0;
        end else begin
            done <= 1'b0;
            case (state)
                S_IDLE: if (start) begin
                    acc <= 8'd0; mcand <= {4'd0, a}; mplier <= b;
                    cnt <= 3'd4; state <= S_CALC;
                end
                S_CALC: begin
                    if (mplier[0]) acc <= acc + mcand;
                    mcand  <= mcand << 1;
                    mplier <= mplier >> 1;
                    cnt    <= cnt - 3'd1;
                    if (cnt == 3'd1) state <= S_DONE;
                end
                S_DONE: begin
                    prod  <= acc;
                    done  <= 1'b1;
                    state <= S_IDLE;
                end
                default: state <= S_IDLE;
            endcase
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_mult;\n    reg clk=0, rst_n=0, start=0; reg [3:0] a=4'd7, b=4'd5;\n    wire done; wire [7:0] prod;\n    always #5 clk = ~clk;\n    seq_mult_4x4 dut (.clk(clk), .rst_n(rst_n), .start(start), .a(a), .b(b), .done(done), .prod(prod));\n    initial begin\n        #12; rst_n = 1; @(negedge clk); start = 1; @(negedge clk); start = 0;\n        @(posedge done); #1; $display(\"7 * 5 = %d\", prod);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 19: Nối ghép Phân cấp Module bằng Named Port Mapping",
      promptHtml:
        "Giả sử ta đã có module <code>full_adder_1b</code> (các cổng <code>a, b, cin, sum, cout</code>). Hãy viết module cha <code>adder_2bit_hier</code> gọi 2 instance <code>u_fa0</code> và <code>u_fa1</code> dùng <strong>Named Port Mapping (<code>.port(sig)</code>)</strong> nối dây nhớ trung gian <code>c1</code> để cộng hai số 2-bit <code>a, b</code>!",
      starterCode: `module adder_2bit_hier (
    input  wire [1:0] a,
    input  wire [1:0] b,
    input  wire       cin,
    output wire [1:0] sum,
    output wire       cout
);
    wire c1;
    // TODO: Khoi tao u_fa0 va u_fa1 cua module full_adder_1b bang Named Port (.a(...))
    
endmodule`,
      hint: "`full_adder_1b u_fa0 (.a(a[0]), .b(b[0]), .cin(cin), .sum(sum[0]), .cout(c1));` và tương tự cho `u_fa1` với `c1` nối vào `.cin(c1)`.",
      solutionCode: `module adder_2bit_hier (
    input  wire [1:0] a,
    input  wire [1:0] b,
    input  wire       cin,
    output wire [1:0] sum,
    output wire       cout
);
    wire c1;

    full_adder_1b u_fa0 (
        .a    (a[0]),
        .b    (b[0]),
        .cin  (cin),
        .sum  (sum[0]),
        .cout (c1)
    );

    full_adder_1b u_fa1 (
        .a    (a[1]),
        .b    (b[1]),
        .cin  (c1),
        .sum  (sum[1]),
        .cout (cout)
    );
endmodule`,
      checkerRules: {
        moduleName: "adder_2bit_hier",
        requiredPorts: ["a", "b", "cin", "sum", "cout"],
        requiredPatterns: [
          { pattern: "\\bfull_adder_1b\\b", label: "Gọi module con `full_adder_1b`" },
          { pattern: "\\.a\\s*\\(", label: "Sử dụng Named Port Connection (`.a(...)`, `.cin(...)`)" },
          { pattern: "\\bwire\\s+c1\\b", label: "Nối dây nhớ trung gian `c1` giữa tầng 0 và tầng 1" }
        ],
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Trong kiến trúc FSMD, tín hiệu nào đi từ Datapath quay ngược về Control Unit?",
        options: [
          "Cờ trạng thái (Status Signals như `cnt_zero`, `done`, `ovf`)",
          "Xung Clock chính",
          "Dữ liệu thô 64-bit",
          "Tín hiệu địa chỉ ROM"
        ],
        answerIndex: 0,
        explanation: "Control gửi lệnh điều khiển sang Datapath; Datapath trả các cờ điều kiện 1-bit về cho Control rẽ nhánh."
      },
      {
        question: "Tại sao luôn phải dùng Named Port Connection `.port(signal)` thay vì Positional Connection `(sig1, sig2)`?",
        options: [
          "Tránh nối nhầm thứ tự dây âm thầm nếu module con thay đổi danh sách cổng.",
          "Để chạy nhanh gấp đôi.",
          "Vì Positional Connection tốn Flip-Flop.",
          "Vì Verilog-2001 chỉ có Named Port."
        ],
        answerIndex: 0,
        explanation: "Named Port tự kiểm tra tên cổng lúc biên dịch và giúp người đọc hiểu ngay ý nghĩa từng kết nối."
      }
    ],
    externalLinks: [
      { label: "HDLBits: Connecting Ports by Name", url: "https://hdlbits.01xz.net/wiki/Module_name" },
      { label: "ChipVerify: Verilog Module Instantiation", url: "https://www.chipverify.com/verilog/verilog-module-instantiations" }
    ]
  },
  {
    id: 20,
    week: 3,
    phase: 3,
    phaseName: "Chặng 3: Thiết kế Hệ thống Số, FSM, FIFO & Bus",
    title: "Buổi 20: Tham số hóa IP chuyên nghiệp với Khối generate & genvar",
    subtitle: "Nhân bản N tầng phần cứng tự động bằng generate-for và bật/tắt tính năng IP bằng generate-if",
    duration: "45 phút",
    scheduleSteps: ["12p Cơ chế Elaboration", "10p Ví dụ Adder N-bit", "18p Tự Code Mảng thanh ghi Pipeline", "5p Quiz kiểm tra"],
    professorNote:
      "Nếu sếp bảo thiết kế bộ cộng 8-bit hôm nay, rồi tuần sau bảo đổi sang 64-bit, kỹ sư non tay sẽ ngồi copy-paste 64 lần! Kỹ sư chuyên nghiệp dùng khối <code>generate ... endgenerate</code> với biến <code>genvar</code> để nhân bản mạch tự động ở bước Elaboration trước khi tổng hợp.",
    diagramId: "fsmd-hierarchy",
    diagramCaption: "Hình 3.4: Khối `generate for` nhân bản N thực thể phần cứng giống nhau theo tham số N.",
    theoryHtml: `
      <ul>
        <li><strong><code>genvar i;</code>:</strong> Chỉ dùng làm biến chạy trong <code>generate for</code> (tồn tại lúc dựng cấu trúc mạch, không phải thanh ghi chạy trong chip).</li>
        <li><strong>Bắt buộc đặt nhãn khối <code>begin : ten_block</code></strong> trong vòng lặp <code>generate for</code> để waveform và công cụ STA đặt tên phân cấp sạch sẽ (<code>gen_stage[0]...</code>).</li>
        <li><strong><code>generate if (USE_PIPE == 1)</code>:</strong> Cho phép người dùng cấu hình IP có hoặc không có thanh ghi đệm bằng 1 tham số <code>parameter</code>!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Khối đảo thứ tự Bit (Bit Reverser) rộng N-bit dùng generate",
      walkthroughHtml:
        "Vòng lặp <code>generate for</code> đảo dây <code>out_bits[i] = in_bits[N-1-i]</code> cho bất kỳ độ rộng <code>N</code> nào mà không tốn cổng logic.",
      sampleCode: `module bit_reverser #(
    parameter N = 8
) (
    input  wire [N-1:0] in_bits,
    output wire [N-1:0] out_bits
);
    genvar i;
    generate
        for (i = 0; i < N; i = i + 1) begin : gen_rev
            assign out_bits[i] = in_bits[N - 1 - i];
        end
    endgenerate
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_rev;\n    reg [7:0] a = 8'b1011_0001; wire [7:0] y;\n    bit_reverser #(.N(8)) dut (.in_bits(a), .out_bits(y));\n    initial begin #10; $display(\"a=%b -> y=%b\", a, y); $finish; end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 20: Dãy đồng bộ N-kênh bằng generate-for",
      promptHtml:
        "Hoàn thành module <code>delay_pipe_n #(parameter STAGES = 4)</code> tạo đường trễ dữ liệu <code>STAGES</code> nhịp xung nhịp (từ <code>d_in</code> qua các tầng <code>pipe[0]..pipe[STAGES-1]</code> ra <code>d_out</code>) bằng vòng lặp <code>generate for</code>.",
      starterCode: `module delay_pipe_n #(
    parameter STAGES = 4
) (
    input  wire clk,
    input  wire rst_n,
    input  wire d_in,
    output wire d_out
);
    reg [STAGES-1:0] pipe;
    assign d_out = pipe[STAGES-1];

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) pipe[0] <= 1'b0;
        else        pipe[0] <= d_in;
    end

    genvar i;
    generate
        // TODO: Dung for (i = 1; i < STAGES; i = i + 1) begin : gen_dly tao cac tang con lai
        
    endgenerate
endmodule`,
      hint: "Bên trong `for (i = 1; i < STAGES; i = i + 1) begin : gen_dly`, viết một khối `always @(posedge clk or negedge rst_n)` cập nhật `pipe[i] <= pipe[i-1];`.",
      solutionCode: `module delay_pipe_n #(
    parameter STAGES = 4
) (
    input  wire clk,
    input  wire rst_n,
    input  wire d_in,
    output wire d_out
);
    reg [STAGES-1:0] pipe;
    assign d_out = pipe[STAGES-1];

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) pipe[0] <= 1'b0;
        else        pipe[0] <= d_in;
    end

    genvar i;
    generate
        for (i = 1; i < STAGES; i = i + 1) begin : gen_dly
            always @(posedge clk or negedge rst_n) begin
                if (!rst_n) pipe[i] <= 1'b0;
                else        pipe[i] <= pipe[i-1];
            end
        end
    endgenerate
endmodule`,
      checkerRules: {
        moduleName: "delay_pipe_n",
        requiredPorts: ["clk", "rst_n", "d_in", "d_out"],
        requiredPatterns: [
          { pattern: "\\bgenvar\\s+i\\b", label: "Khai báo biến sinh cấu trúc `genvar i`" },
          { pattern: "\\bgenerate\\b[\\s\\S]*\\bendgenerate\\b", label: "Dùng khối `generate ... endgenerate`" },
          { pattern: "begin\\s*:\\s*\\w+", label: "Đặt tên nhãn cho khối lặp (`begin : ten_nhan`)" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Biến đếm của vòng lặp `generate for` bắt buộc phải khai báo kiểu gì?",
        options: ["reg", "wire", "genvar", "parameter"],
        answerIndex: 2,
        explanation: "`genvar` là biến chỉ số chuyên biệt cho quá trình dựng cây phần cứng `generate`."
      },
      {
        question: "Khối `generate` được xử lý ở giai đoạn nào?",
        options: [
          "Lúc Elaboration / Trước tổng hợp để nhân bản các phần tử phần cứng.",
          "Khi chip đang chạy ở 1 GHz trên bo mạch.",
          "Chỉ dùng trong Testbench.",
          "Sau khi xuất GDSII."
        ],
        answerIndex: 0,
        explanation: "`generate` trải phẳng tạo ra N bản sao mạch vật lý trước khi tổng hợp cổng logic."
      }
    ],
    externalLinks: [
      { label: "ChipVerify: Verilog Generate Block", url: "https://www.chipverify.com/verilog/verilog-generate-block" },
      { label: "HDLBits: 100-bit Adder (Adder100i)", url: "https://hdlbits.01xz.net/wiki/Adder100i" }
    ]
  },
  {
    id: 21,
    week: 3,
    phase: 3,
    phaseName: "Chặng 3: Thiết kế Hệ thống Số, FSM, FIFO & Bus",
    title: "Buổi 21: Thiết kế Bộ nhớ — Register File & Dual-Port SRAM",
    subtitle: "Quy tắc viết mảng nhớ 2D chuẩn để Synthesis suy diễn ra BRAM/SRAM thật thay vì Flip-Flop khổng lồ",
    duration: "50 phút",
    scheduleSteps: ["14p Register File vs SRAM", "10p Ví dụ Dual-Port RAM", "21p Tự Code Simple RAM", "5p Quiz kiểm tra"],
    professorNote:
      "Cảnh báo tốn tiền thật: nhiều bạn làm mảng nhớ 1KB mà viết vòng lặp <code>for</code> Reset hết 1024 ô nhớ trong <code>if (!rst_n)</code>! Công cụ tổng hợp không thể biến nó thành BRAM hay SRAM Macro (vì SRAM thật không có Reset hàng loạt), thế là nó đúc bằng 8.192 con D-Flip-Flop, chiếm sạch diện tích con chip! Hôm nay ta học cách viết chuẩn.",
    diagramId: "sync-fifo",
    diagramCaption: "Hình 3.5: Mảng nhớ Dual-Port RAM đồng bộ: Cổng Ghi và Cổng Đọc hoạt động độc lập theo `posedge clk`, không Reset mảng nhớ.",
    theoryHtml: `
      <ul>
        <li><strong>Register File:</strong> Dung lượng nhỏ (VD 32 thanh ghi 32-bit trong CPU), đọc tổ hợp tức thì (<code>assign rdata = mem[raddr];</code>), ghi đồng bộ.</li>
        <li><strong>SRAM / Block RAM (BRAM):</strong> Dung lượng lớn. Bắt buộc <strong>Đọc đồng bộ theo Clock</strong> (<code>rdata &lt;= mem[raddr];</code>) và <strong>KHÔNG viết Reset cho mảng <code>mem</code></strong>!</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Simple Dual-Port RAM đồng bộ chuẩn suy diễn BRAM",
      walkthroughHtml:
        "Khai báo mảng <code>reg [DATA_W-1:0] mem [0:DEPTH-1];</code>. Không dùng <code>rst_n</code> trên <code>mem</code>, cả thao tác ghi lẫn đọc đều đặt trong <code>always @(posedge clk)</code>.",
      sampleCode: `module simple_dp_ram #(
    parameter DATA_W = 8,
    parameter ADDR_W = 4
) (
    input  wire              clk,
    input  wire              we,
    input  wire [ADDR_W-1:0] waddr,
    input  wire [DATA_W-1:0] wdata,
    input  wire              re,
    input  wire [ADDR_W-1:0] raddr,
    output reg  [DATA_W-1:0] rdata
);
    localparam DEPTH = (1 << ADDR_W);
    reg [DATA_W-1:0] mem [0:DEPTH-1]; // Khong Reset mang mem!

    always @(posedge clk) begin
        if (we) mem[waddr] <= wdata;
        if (re) rdata      <= mem[raddr]; // Doc dong bo 1 chu ky
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_ram;\n    reg clk=0, we=0, re=0; reg [3:0] waddr=0, raddr=0; reg [7:0] wdata=0; wire [7:0] rdata;\n    always #5 clk = ~clk;\n    simple_dp_ram dut (.clk(clk),.we(we),.waddr(waddr),.wdata(wdata),.re(re),.raddr(raddr),.rdata(rdata));\n    initial begin\n        @(negedge clk); we=1; waddr=4'd3; wdata=8'h5A;\n        @(negedge clk); we=0; re=1; raddr=4'd3;\n        @(posedge clk); #1; $display(\"Read back = %h\", rdata);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 21: Single-Port SRAM đồng bộ 16x8-bit",
      promptHtml:
        "Viết module <code>sp_sram_16x8</code> có 1 cổng địa chỉ dùng chung <code>addr [3:0]</code>: khi <code>we == 1</code> thì ghi <code>din</code> vào <code>mem[addr]</code>; luôn đọc đồng bộ <code>dout &lt;= mem[addr]</code> ở cạnh lên <code>clk</code> (không Reset mảng nhớ!).",
      starterCode: `module sp_sram_16x8 (
    input  wire       clk,
    input  wire       we,
    input  wire [3:0] addr,
    input  wire [7:0] din,
    output reg  [7:0] dout
);
    reg [7:0] mem [0:15];

    // TODO: Viet always @(posedge clk) xu ly ghi khi we=1 va doc dong bo ra dout
    
endmodule`,
      hint: "`always @(posedge clk) begin if (we) mem[addr] <= din; dout <= mem[addr]; end`",
      solutionCode: `module sp_sram_16x8 (
    input  wire       clk,
    input  wire       we,
    input  wire [3:0] addr,
    input  wire [7:0] din,
    output reg  [7:0] dout
);
    reg [7:0] mem [0:15];

    always @(posedge clk) begin
        if (we) mem[addr] <= din;
        dout <= mem[addr];
    end
endmodule`,
      checkerRules: {
        moduleName: "sp_sram_16x8",
        requiredPorts: ["clk", "we", "addr", "din", "dout"],
        requiredPatterns: [
          { pattern: "mem\\s*\\[\\s*addr\\s*\\]", label: "Truy xuất mảng nhớ `mem[addr]`" },
          { pattern: "dout\\s*<=\\s*mem", label: "Đọc đồng bộ `dout <= mem[addr]` theo Clock" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Vì sao KHÔNG nên viết vòng lặp Reset tất cả ô nhớ của một SRAM 4KB?",
        options: [
          "SRAM phần cứng thật không có chân Reset đồng loạt; viết vậy sẽ ép công cụ tổng hợp dựng bằng hàng chục nghìn Flip-Flop rời rạc cực kỳ tốn diện tích.",
          "Vì Verilog không cho khai báo mảng 4KB.",
          "Vì đọc đồng bộ sẽ bị lỗi.",
          "Vì mất hết địa chỉ."
        ],
        answerIndex: 0,
        explanation: "Chỉ Reset các con trỏ và thanh ghi điều khiển; để trống Reset cho mảng `mem` giúp tổng hợp ra khối SRAM/BRAM chuẩn."
      },
      {
        question: "Đặc trưng của thao tác đọc trên khối BRAM/SRAM thật so với Register File nhỏ là gì?",
        options: [
          "Đọc đồng bộ — dữ liệu ra ở cạnh lên Clock tiếp theo (trễ 1 chu kỳ).",
          "Đọc bất đồng bộ không cần Clock.",
          "Chỉ đọc được 1 bit mỗi lần.",
          "Phải Reset trước khi đọc."
        ],
        answerIndex: 0,
        explanation: "Đọc đồng bộ (`always @(posedge clk)`) là điều kiện bắt buộc để suy diễn thành Block RAM cứng."
      }
    ],
    externalLinks: [
      { label: "ChipVerify: Single Port RAM", url: "https://www.chipverify.com/verilog/verilog-single-port-ram" },
      { label: "Harris & Harris DDCA (Chapter 5)", url: "https://pages.hmc.edu/harris/ddca/" }
    ]
  },
  {
    id: 22,
    week: 4,
    phase: 3,
    phaseName: "Chặng 3: Thiết kế Hệ thống Số, FSM, FIFO & Bus",
    title: "Buổi 22: Bộ đệm Synchronous FIFO — Kỹ thuật Con trỏ thêm 1-bit MSB",
    subtitle: "Giải bài toán kinh điển phân biệt Full vs Empty khi hai con trỏ đọc/ghi trùng địa chỉ",
    duration: "55 phút",
    scheduleSteps: ["15p Bí quyết Extra MSB", "12p Phân tích FIFO mẫu", "23p Tự Code Logic Full/Empty", "5p Quiz kiểm tra"],
    professorNote:
      "Synchronous FIFO (Vào trước – Ra trước) xuất hiện ở mọi ngóc ngách trong chip để đệm dữ liệu giữa khối nhanh và khối chậm. Câu hỏi phỏng vấn chắc chắn gặp: <em>'Khi con trỏ ghi và con trỏ đọc trỏ vào cùng 1 ô nhớ, làm sao biết FIFO đang Rỗng hay vừa quay đủ 1 vòng thành Đầy?'</em>. Câu trả lời gọn 1 câu: <strong>Mở rộng con trỏ thêm 1 bit MSB đếm vòng!</strong>",
    diagramId: "sync-fifo",
    diagramCaption: "Hình 3.6: Bộ đệm Synchronous FIFO: Mảng Dual-Port + Con trỏ `wr_ptr[N:0]` và `rd_ptr[N:0]` dùng bit `[N]` phát hiện quay vòng.",
    theoryHtml: `
      <div class="formula-box">
        Với FIFO sâu 2<sup>N</sup> (địa chỉ N bit <code>[N-1:0]</code>), khai báo con trỏ rộng <code>(N + 1)</code> bit <code>[N:0]</code>:<br/>
        &bull; <strong>EMPTY:</strong> Cả (N+1) bit đều bằng nhau: <code>empty = (wr_ptr == rd_ptr);</code><br/>
        &bull; <strong>FULL:</strong> Bit MSB ngược nhau (hơn nhau đúng 1 vòng) VÀ N bit địa chỉ bằng nhau:<br/>
          <code>full = (wr_ptr[N] != rd_ptr[N]) &amp;&amp; (wr_ptr[N-1:0] == rd_ptr[N-1:0]);</code>
      </div>
      <p>Luôn bảo vệ mảng nhớ: chỉ ghi khi <code>wr_en &amp;&amp; !full</code> và chỉ đọc/tăng con trỏ đọc khi <code>rd_en &amp;&amp; !empty</code>!</p>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Synchronous FIFO 16x8-bit hoàn chỉnh chuẩn công nghiệp",
      walkthroughHtml:
        "Để ý bit địa chỉ nối vào mảng nhớ <code>mem</code> chỉ lấy <code>[ADDR_W-1:0]</code>, còn phép kiểm tra <code>full</code> và <code>empty</code> dùng cả bit MSB <code>[ADDR_W]</code>.",
      sampleCode: `module sync_fifo #(
    parameter DATA_W = 8,
    parameter ADDR_W = 4 // Sau 2^4 = 16 o nho
) (
    input  wire              clk,
    input  wire              rst_n,
    input  wire              wr_en,
    input  wire [DATA_W-1:0] wr_data,
    input  wire              rd_en,
    output reg  [DATA_W-1:0] rd_data,
    output wire              full,
    output wire              empty
);
    localparam DEPTH = (1 << ADDR_W);
    reg [DATA_W-1:0] mem [0:DEPTH-1];
    reg [ADDR_W:0]   wr_ptr, rd_ptr;

    assign empty = (wr_ptr == rd_ptr);
    assign full  = (wr_ptr[ADDR_W] != rd_ptr[ADDR_W]) &&
                   (wr_ptr[ADDR_W-1:0] == rd_ptr[ADDR_W-1:0]);

    wire do_wr = wr_en && !full;
    wire do_rd = rd_en && !empty;

    always @(posedge clk) begin
        if (do_wr) mem[wr_ptr[ADDR_W-1:0]] <= wr_data;
        if (do_rd) rd_data <= mem[rd_ptr[ADDR_W-1:0]];
    end

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            wr_ptr <= {(ADDR_W+1){1'b0}};
            rd_ptr <= {(ADDR_W+1){1'b0}};
        end else begin
            if (do_wr) wr_ptr <= wr_ptr + 1'b1;
            if (do_rd) rd_ptr <= rd_ptr + 1'b1;
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_sync_fifo;\n    reg clk=0, rst_n=0, wr_en=0, rd_en=0; reg [7:0] wr_data=0;\n    wire [7:0] rd_data; wire full, empty;\n    always #5 clk = ~clk;\n    sync_fifo dut (.clk(clk),.rst_n(rst_n),.wr_en(wr_en),.wr_data(wr_data),.rd_en(rd_en),.rd_data(rd_data),.full(full),.empty(empty));\n    initial begin\n        #12; rst_n=1; @(negedge clk); wr_en=1; wr_data=8'hAA;\n        @(negedge clk); wr_data=8'hBB; @(negedge clk); wr_en=0; rd_en=1;\n        @(posedge clk); #1; $display(\"Pop 1=%h\", rd_data);\n        @(posedge clk); #1; $display(\"Pop 2=%h empty=%b\", rd_data, empty);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 22: Bộ điều khiển Con trỏ & Cờ Full/Empty của FIFO sâu 8 ô",
      promptHtml:
        "Cho FIFO sâu <code>DEPTH = 8</code> (<code>ADDR_W = 3</code> &rarr; con trỏ rộng 4-bit <code>[3:0]</code>). Hãy hoàn thiện module <code>fifo_ctrl_8</code> tạo cờ <code>empty, full</code>, số phần tử đang chứa <code>count [3:0]</code> và cập nhật <code>wr_ptr, rd_ptr</code> có chống tràn/chống đọc rỗng!",
      starterCode: `module fifo_ctrl_8 (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       wr_en,
    input  wire       rd_en,
    output wire       full,
    output wire       empty,
    output wire [3:0] count,
    output reg  [3:0] wr_ptr,
    output reg  [3:0] rd_ptr
);
    // TODO: 1) assign empty, full, count (= wr_ptr - rd_ptr)
    // TODO: 2) Cap nhat wr_ptr khi (wr_en && !full) va rd_ptr khi (rd_en && !empty)
    
endmodule`,
      hint: "`assign empty = (wr_ptr == rd_ptr); assign full = (wr_ptr[3] != rd_ptr[3]) && (wr_ptr[2:0] == rd_ptr[2:0]); assign count = wr_ptr - rd_ptr;`",
      solutionCode: `module fifo_ctrl_8 (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       wr_en,
    input  wire       rd_en,
    output wire       full,
    output wire       empty,
    output wire [3:0] count,
    output reg  [3:0] wr_ptr,
    output reg  [3:0] rd_ptr
);
    assign empty = (wr_ptr == rd_ptr);
    assign full  = (wr_ptr[3] != rd_ptr[3]) && (wr_ptr[2:0] == rd_ptr[2:0]);
    assign count = wr_ptr - rd_ptr;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            wr_ptr <= 4'd0;
            rd_ptr <= 4'd0;
        end else begin
            if (wr_en && !full)  wr_ptr <= wr_ptr + 4'd1;
            if (rd_en && !empty) rd_ptr <= rd_ptr + 4'd1;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "fifo_ctrl_8",
        requiredPorts: ["clk", "rst_n", "wr_en", "rd_en", "full", "empty", "count", "wr_ptr", "rd_ptr"],
        requiredPatterns: [
          { pattern: "wr_ptr\\s*\\[\\s*3\\s*\\]\\s*!=\\s*rd_ptr\\s*\\[\\s*3\\s*\\]", label: "Kiểm tra bit MSB `[3]` ngược nhau để phát hiện `full`" },
          { pattern: "wr_en\\s*&&\\s*!full", label: "Bảo vệ chỉ tăng `wr_ptr` khi `!full`" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Với FIFO sâu 32 ô (ADDR_W = 5), con trỏ `wr_ptr` và `rd_ptr` dùng kỹ thuật Extra MSB phải rộng bao nhiêu bit?",
        options: ["5 bit", "6 bit ([5:0])", "32 bit", "4 bit"],
        answerIndex: 1,
        explanation: "5 bit địa chỉ thấp + 1 bit MSB đếm vòng = 6 bit `[5:0]`."
      },
      {
        question: "Với con trỏ 4-bit (FIFO 8 ô), `wr_ptr = 4'b1010`, `rd_ptr = 4'b0010` ứng với trạng thái nào?",
        options: [
          "Empty",
          "Full (bit MSB khác nhau `1 != 0`, 3 bit địa chỉ thấp `010 == 010`)",
          "Chứa 1 phần tử",
          "Lỗi tràn"
        ],
        answerIndex: 1,
        explanation: "Con trỏ ghi đi hơn con trỏ đọc đúng 8 vị trí -> FIFO đang đầy 8/8 ô!"
      }
    ],
    externalLinks: [
      { label: "ChipVerify: Synchronous FIFO", url: "https://www.chipverify.com/verilog/synchronous-fifo" },
      { label: "Sunburst Design: FIFO Papers", url: "http://www.sunburst-design.com/papers/" }
    ]
  },
  {
    id: 23,
    week: 4,
    phase: 3,
    phaseName: "Chặng 3: Thiết kế Hệ thống Số, FSM, FIFO & Bus",
    title: "Buổi 23: Giao thức Bắt tay Valid / Ready (AXI-Stream) & Chống Deadlock",
    subtitle: "Cách hai khối phần cứng truyền dữ liệu an toàn không mất gói và quy tắc vàng chống khóa chết",
    duration: "50 phút",
    scheduleSteps: ["14p Luật Valid/Ready", "12p Ví dụ Bộ đệm Skid/Pipe", "19p Tự Code Valid/Ready Stage", "5p Quiz kiểm tra"],
    professorNote:
      "Gần như mọi giao tiếp chuẩn hiện đại (từ AXI4 của ARM đến luồng xử lý ảnh/AI) đều dùng cặp dây bắt tay <strong><code>valid</code> / <code>ready</code></strong>. Thầy dặn em đúng 1 câu nằm lòng: <em>Dữ liệu chỉ được chuyển qua ranh giới tại cạnh lên Clock nơi cả <code>valid</code> lẫn <code>ready</code> cùng bằng 1; và bên phát tuyệt đối KHÔNG ĐƯỢC chờ thấy <code>ready</code> rồi mới bật <code>valid</code>!</em>",
    diagramId: "handshake-uart",
    diagramCaption: "Hình 3.7: Giao thức bắt tay `valid` (Master -> Slave) và `ready` (Slave -> Master), tránh vòng phụ thuộc tổ hợp.",
    theoryHtml: `
      <ul>
        <li><strong>Điều kiện chuyển giao:</strong> <code>wire fire = valid &amp;&amp; ready;</code> tại <code>posedge clk</code>.</li>
        <li><strong>Luật giữ dữ liệu (Stability Rule):</strong> Khi bên phát đã nâng <code>valid = 1</code> mà <code>ready == 0</code>, bên phát bắt buộc phải giữ nguyên <code>valid = 1</code> và giữ nguyên <code>data</code> cho tới khi thấy <code>ready = 1</code>.</li>
        <li><strong>Quy tắc chống Deadlock:</strong> <code>valid_out</code> KHÔNG ĐƯỢC phụ thuộc tổ hợp vào <code>ready_in</code> (đề phòng cả hai bên đứng đợi nhau mãi mãi!).</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Tầng xử lý dữ liệu Pipeline chuẩn Valid/Ready (Backward Pressure)",
      walkthroughHtml:
        "Khối nhận <code>in_valid / in_data</code>, xử lý +1 rồi đẩy ra <code>out_valid / out_data</code>. Khi phía sau bận (<code>out_valid &amp;&amp; !out_ready</code>), khối tự động hạ <code>in_ready = 0</code> để chặn phía trước không đẩy dữ liệu mới đè mất!",
      sampleCode: `module valid_ready_add1 (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       in_valid,
    output wire       in_ready,
    input  wire [7:0] in_data,
    output reg        out_valid,
    input  wire       out_ready,
    output reg  [7:0] out_data
);
    // San sang nhan neu ngo ra dang trong (!out_valid) hoac phia sau dang lay di (out_ready)
    assign in_ready = !out_valid || out_ready;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            out_valid <= 1'b0;
            out_data  <= 8'd0;
        end else if (in_ready) begin
            out_valid <= in_valid;
            if (in_valid) out_data <= in_data + 8'd1;
        end
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_vr;\n    reg clk=0, rst_n=0, in_valid=0, out_ready=0; reg [7:0] in_data=8'd41;\n    wire in_ready, out_valid; wire [7:0] out_data;\n    always #5 clk = ~clk;\n    valid_ready_add1 dut (.clk(clk),.rst_n(rst_n),.in_valid(in_valid),.in_ready(in_ready),.in_data(in_data),.out_valid(out_valid),.out_ready(out_ready),.out_data(out_data));\n    initial begin\n        #12; rst_n=1; @(negedge clk); in_valid=1;\n        @(posedge clk); #1; $display(\"Stalled: out_valid=%b out_data=%d in_ready=%b\", out_valid, out_data, in_ready);\n        @(negedge clk); in_valid=0; out_ready=1;\n        @(posedge clk); #1; $display(\"After drain: out_valid=%b in_ready=%b\", out_valid, in_ready);\n        $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 23: Tầng đệm AXI-Stream 8-bit (Skid-free Pipe Stage)",
      promptHtml:
        "Hãy viết module <code>axis_pipe_8b</code> truyền thẳng <code>s_data [7:0]</code> sang <code>m_data [7:0]</code> theo chuẩn <code>valid / ready</code> (cổng Slave <code>s_valid, s_ready, s_data</code> và cổng Master <code>m_valid, m_ready, m_data</code>).",
      starterCode: `module axis_pipe_8b (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       s_valid,
    output wire       s_ready,
    input  wire [7:0] s_data,
    output reg        m_valid,
    input  wire       m_ready,
    output reg  [7:0] m_data
);
    // TODO: 1) Tinh s_ready = !m_valid || m_ready
    // TODO: 2) Cap nhat m_valid va m_data khi s_ready == 1
    
endmodule`,
      hint: "`assign s_ready = !m_valid || m_ready;` và trong `always @(posedge clk or negedge rst_n)`: nếu `s_ready` thì `m_valid <= s_valid; if (s_valid) m_data <= s_data;`.",
      solutionCode: `module axis_pipe_8b (
    input  wire       clk,
    input  wire       rst_n,
    input  wire       s_valid,
    output wire       s_ready,
    input  wire [7:0] s_data,
    output reg        m_valid,
    input  wire       m_ready,
    output reg  [7:0] m_data
);
    assign s_ready = !m_valid || m_ready;

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            m_valid <= 1'b0;
            m_data  <= 8'd0;
        end else if (s_ready) begin
            m_valid <= s_valid;
            if (s_valid) m_data <= s_data;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "axis_pipe_8b",
        requiredPorts: ["clk", "rst_n", "s_valid", "s_ready", "s_data", "m_valid", "m_ready", "m_data"],
        requiredPatterns: [
          { pattern: "s_ready\\s*=\\s*!m_valid\\s*\\|\\|\\s*m_ready", label: "Logic back-pressure chuẩn `s_ready = !m_valid || m_ready`" },
          { pattern: "m_valid\\s*<=\\s*s_valid", label: "Chốt trạng thái hợp lệ `m_valid <= s_valid`" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Trong giao thức bắt tay Valid/Ready, giao dịch dữ liệu chính thức xảy ra khi nào?",
        options: [
          "Ngay khi `valid == 1`",
          "Tại cạnh lên Clock nơi cả `valid == 1` VÀ `ready == 1`",
          "Ngay khi `ready == 1`",
          "Khi `valid == 0`"
        ],
        answerIndex: 1,
        explanation: "Chỉ tại cạnh lên Clock nơi `valid && ready == 1` thì gói dữ liệu mới chính thức sang tay."
      },
      {
        question: "Vì sao bên Master KHÔNG ĐƯỢC phép chờ `ready == 1` rồi mới bật `valid = 1` bằng mạch tổ hợp?",
        options: [
          "Vì nếu Slave cũng chờ `valid == 1` mới bật `ready`, hai bên sẽ khóa chết nhau (Deadlock) hoặc sinh vòng lặp tổ hợp.",
          "Vì làm tăng số bit dữ liệu.",
          "Vì Clock sẽ bị đứng.",
          "Không có vấn đề gì."
        ],
        answerIndex: 0,
        explanation: "Quy tắc AXI nghiêm cấm đường phụ thuộc tổ hợp từ `ready` sang `valid`."
      }
    ],
    externalLinks: [
      { label: "ARM AMBA Specification Portal", url: "https://developer.arm.com/documentation/ihi0024/latest/" },
      { label: "ChipVerify: AXI / APB Tutorials", url: "https://www.chipverify.com/amba/apb-protocol" }
    ]
  },
  {
    id: 24,
    week: 4,
    phase: 3,
    phaseName: "Chặng 3: Thiết kế Hệ thống Số, FSM, FIFO & Bus",
    title: "Buổi 24: Thiết kế UART TX/RX (16x) & Giao thức Bus ARM AMBA APB",
    subtitle: "Đóng gói khối IP ngoại vi UART kết nối hệ thống qua chuẩn APB Slave",
    duration: "55 phút",
    scheduleSteps: ["14p UART 16x & APB", "14p Ví dụ UART TX", "22p Tự Code APB Slave Reg", "5p Quiz kiểm tra"],
    professorNote:
      "Cuối Chặng 3, ta chạm tay vào một khối IP truyền thông thực thụ: <strong>UART (8N1)</strong> và <strong>ARM AMBA APB</strong>! Tại sao bộ thu UART RX lấy mẫu nhanh gấp 16 lần tốc độ Baud? Để nhảy vào <strong>chính giữa mỗi bit</strong> tránh lệch pha Clock! Và để CPU đọc/ghi được các thanh ghi cấu hình bên trong khối ngoại vi, ta dùng bus APB với hai pha siêu gọn: <code>SETUP &rarr; ACCESS</code>.",
    diagramId: "handshake-uart",
    diagramCaption: "Hình 3.8: Khung truyền UART 8N1 (Start=0, 8 data LSB-first, Stop=1) và quy tắc bắt tay giao tiếp ngoại vi.",
    theoryHtml: `
      <ul>
        <li><strong>UART TX/RX (16x Oversampling):</strong> TX đẩy ra <code>Start (0) &rarr; D0..D7 &rarr; Stop (1)</code>. RX bắt sườn xuống Start bit, đếm 7–8 tick để vào giữa Start bit rồi cứ 16 tick lấy mẫu 1 bit data!</li>
        <li><strong>ARM AMBA APB Slave:</strong> Ghi thanh ghi khi <code>psel &amp;&amp; penable &amp;&amp; pwrite</code>; đọc thanh ghi khi <code>psel &amp;&amp; !pwrite</code> (xuất <code>prdata</code> và bật <code>pready = 1</code>).</li>
      </ul>
    `,
    workedExample: {
      title: "Ví dụ mẫu: Khối phát UART TX chuẩn 8N1 dùng Valid/Ready",
      walkthroughHtml:
        "Ngay tại chu kỳ bắt tay <code>tx_valid &amp;&amp; tx_ready</code>, byte <code>tx_data</code> được chốt vào thanh ghi dịch <code>shreg</code> để phát từng bit LSB ra chân <code>uart_tx</code>.",
      sampleCode: `module uart_tx_mini #(
    parameter CLKS_PER_BIT = 8
) (
    input  wire       clk, rst_n, tx_valid,
    input  wire [7:0] tx_data,
    output wire       tx_ready,
    output reg        uart_tx
);
    localparam [1:0] S_IDLE = 2'd0, S_START = 2'd1, S_DATA = 2'd2, S_STOP = 2'd3;
    reg [1:0] state; reg [7:0] cnt, shreg; reg [2:0] bit_idx;
    assign tx_ready = (state == S_IDLE);

    always @(posedge clk or negedge rst_n) begin
        if (!rst_n) begin
            state <= S_IDLE; cnt <= 0; bit_idx <= 0; shreg <= 0; uart_tx <= 1'b1;
        end else case (state)
            S_IDLE: begin
                uart_tx <= 1'b1; cnt <= 0; bit_idx <= 0;
                if (tx_valid && tx_ready) begin shreg <= tx_data; state <= S_START; end
            end
            S_START: begin
                uart_tx <= 1'b0;
                if (cnt < CLKS_PER_BIT - 1) cnt <= cnt + 1'b1;
                else begin cnt <= 0; state <= S_DATA; end
            end
            S_DATA: begin
                uart_tx <= shreg[0];
                if (cnt < CLKS_PER_BIT - 1) cnt <= cnt + 1'b1;
                else begin
                    cnt <= 0; shreg <= {1'b0, shreg[7:1]};
                    if (bit_idx == 3'd7) state <= S_STOP;
                    else bit_idx <= bit_idx + 1'b1;
                end
            end
            S_STOP: begin
                uart_tx <= 1'b1;
                if (cnt < CLKS_PER_BIT - 1) cnt <= cnt + 1'b1;
                else state <= S_IDLE;
            end
            default: state <= S_IDLE;
        endcase
    end
endmodule`,
      sampleTestbench: "`timescale 1ns/1ps\nmodule tb_uart;\n    reg clk=0, rst_n=0, tx_valid=0; reg [7:0] tx_data=8'h55;\n    wire tx_ready, uart_tx;\n    always #5 clk = ~clk;\n    uart_tx_mini #(.CLKS_PER_BIT(2)) dut (.clk(clk),.rst_n(rst_n),.tx_valid(tx_valid),.tx_data(tx_data),.tx_ready(tx_ready),.uart_tx(uart_tx));\n    initial begin\n        #12; rst_n=1; @(negedge clk); tx_valid=1; @(negedge clk); tx_valid=0;\n        repeat (24) @(posedge clk); $display(\"Done UART frame, tx_ready=%b\", tx_ready); $finish;\n    end\nendmodule"
    },
    codeChallenge: {
      title: "Bài tập Tự code Buổi 24: Giao diện Thanh ghi Cấu hình ARM AMBA APB Slave",
      promptHtml:
        "Hãy viết module <code>apb_csr_slave</code> chứa 1 thanh ghi điều khiển 32-bit <code>ctrl_reg</code> tại địa chỉ <code>paddr == 8'h00</code>: khi có giao dịch ghi hợp lệ (<code>psel &amp;&amp; penable &amp;&amp; pwrite &amp;&amp; paddr == 8'h00</code>) thì ghi <code>pwdata</code> vào <code>ctrl_reg</code>; khi đọc trả <code>prdata = (paddr == 8'h00) ? ctrl_reg : 32'd0</code> và luôn sẵn sàng <code>pready = 1'b1</code>.",
      starterCode: `module apb_csr_slave (
    input  wire        pclk,
    input  wire        preset_n,
    input  wire        psel,
    input  wire        penable,
    input  wire        pwrite,
    input  wire [7:0]  paddr,
    input  wire [31:0] pwdata,
    output wire [31:0] prdata,
    output wire        pready,
    output reg  [31:0] ctrl_reg
);
    // TODO: 1) Gan pready = 1'b1 va prdata theo dia chi paddr
    // TODO: 2) Viet khoi always @(posedge pclk or negedge preset_n) ghi ctrl_reg khi dung pha ACCESS
    
endmodule`,
      hint: "Ghi hợp lệ ở pha ACCESS là `psel && penable && pwrite && (paddr == 8'h00)`.",
      solutionCode: `module apb_csr_slave (
    input  wire        pclk,
    input  wire        preset_n,
    input  wire        psel,
    input  wire        penable,
    input  wire        pwrite,
    input  wire [7:0]  paddr,
    input  wire [31:0] pwdata,
    output wire [31:0] prdata,
    output wire        pready,
    output reg  [31:0] ctrl_reg
);
    assign pready = 1'b1;
    assign prdata = (paddr == 8'h00) ? ctrl_reg : 32'd0;

    always @(posedge pclk or negedge preset_n) begin
        if (!preset_n) begin
            ctrl_reg <= 32'd0;
        end else if (psel && penable && pwrite && (paddr == 8'h00)) begin
            ctrl_reg <= pwdata;
        end
    end
endmodule`,
      checkerRules: {
        moduleName: "apb_csr_slave",
        requiredPorts: ["pclk", "preset_n", "psel", "penable", "pwrite", "paddr", "pwdata", "prdata", "pready", "ctrl_reg"],
        requiredPatterns: [
          { pattern: "psel\\s*&&\\s*penable\\s*&&\\s*pwrite", label: "Kiểm tra đúng pha ACCESS ghi của APB (`psel && penable && pwrite`)" },
          { pattern: "ctrl_reg\\s*<=\\s*pwdata", label: "Ghi dữ liệu `pwdata` vào `ctrl_reg` bằng `<=`" }
        ],
        expectSequential: true,
        forbidInRtl: true
      }
    },
    quiz: [
      {
        question: "Theo chuẩn ARM AMBA APB, dữ liệu `pwdata` được chốt ghi vào thanh ghi ở pha nào?",
        options: [
          "Pha IDLE (`psel=0`)",
          "Pha ACCESS (`psel=1 && penable=1 && pwrite=1 && pready=1`)",
          "Chỉ khi `penable=0`",
          "Không cần `psel`"
        ],
        answerIndex: 1,
        explanation: "Chu kỳ 1 (`psel=1, penable=0`) là pha SETUP; chu kỳ 2+ (`psel=1, penable=1`) là pha ACCESS thực hiện truyền dữ liệu."
      },
      {
        question: "Vì sao bộ thu UART RX thường lấy mẫu ở tần số 16x Baud Rate?",
        options: [
          "Để xác định chính xác tâm giữa (center) của Start bit và các bit dữ liệu, chống nhiễu và sai lệch Clock.",
          "Để truyền dữ liệu nhanh gấp 16 lần.",
          "Để thay thế dây nối đất.",
          "Để tự động sửa lỗi CRC."
        ],
        answerIndex: 0,
        explanation: "Lấy mẫu 16x giúp tìm điểm giữa bit ổn định nhất (tại nhịp 7–8 đầu và mỗi 16 nhịp sau)."
      }
    ],
    externalLinks: [
      { label: "ARM AMBA APB Specification", url: "https://developer.arm.com/documentation/ihi0024/latest/" },
      { label: "ChipVerify: APB Protocol", url: "https://www.chipverify.com/amba/apb-protocol" }
    ]
  }
);
