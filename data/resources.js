window.ICAcademy = window.ICAcademy || { lessons: [], resources: {} };

window.ICAcademy.resources = {
  references: [
    {
      id: "harris-ddca",
      category: "Sách giáo khoa",
      title: "Digital Design and Computer Architecture (RISC-V / ARM / MIPS Editions)",
      authors: "David Money Harris & Sarah L. Harris",
      url: "https://pages.hmc.edu/harris/ddca/",
      summaryVi: "Cuốn sách nhập môn Thiết kế Số & Kiến trúc Máy tính hay nhất thế giới hiện nay. Đi mượt mà từ đại số Boolean, cổng logic, mạch tổ hợp/tuần tự, Verilog/SystemVerilog đến tự thiết kế hoàn chỉnh vi xử lý RISC-V Single-Cycle và Pipelined.",
      profTip: "Lời khuyên của Thầy: Đọc kỹ Chương 1–4 để nắm tư duy phần cứng và Verilog chuẩn, sau đó cày Chương 7 để làm đồ án tốt nghiệp Buổi 16."
    },
    {
      id: "palnitkar",
      category: "Sách giáo khoa",
      title: "Verilog HDL: A Guide to Digital Design and Synthesis (2nd Edition)",
      authors: "Samir Palnitkar",
      url: "https://www.chipverify.com/verilog/verilog-tutorial",
      summaryVi: "Giáo trình kinh điển chuyên sâu về ngôn ngữ Verilog-2001, mô hình hóa ở mức Cổng (Gate-level), Luồng dữ liệu (Dataflow), Hành vi (Behavioral), viết Testbench và nguyên lý tổng hợp mạch.",
      profTip: "Lời khuyên của Thầy: Rất tuyệt để tra cứu cú pháp Verilog bài bản, nhưng phần coding style FSM và Non-blocking hãy kết hợp đọc thêm các paper của Clifford Cummings để chuẩn công nghiệp hơn."
    },
    {
      id: "weste-harris",
      category: "Sách giáo khoa",
      title: "CMOS VLSI Design: A Circuits and Systems Perspective (4th Edition)",
      authors: "Neil H. E. Weste & David Money Harris",
      url: "https://pages.hmc.edu/harris/cmosvlsi/",
      summaryVi: "Kinh thánh của ngành Thiết kế Vi mạch VLSI. Giải thích cặn kẽ từ vật lý bán dẫn MOS, cấu trúc CMOS NAND/NOR, tính toán độ trễ RC (Logical Effort), công suất động/tĩnh, SRAM đến thiết kế Layout.",
      profTip: "Lời khuyên của Thầy: Kỹ sư Front-End nhất định phải đọc Chương 1, 2, 4, 5 và Chương 10 để hiểu dòng code RTL của mình tốn bao nhiêu transistor và điện năng trên silicon."
    },
    {
      id: "pong-chu",
      category: "Sách giáo khoa",
      title: "FPGA Prototyping by Verilog Examples",
      authors: "Pong P. Chu",
      url: "https://www.chipverify.com/verilog/verilog-tutorial",
      summaryVi: "Cuốn sách thực hành tuyệt vời dạy phương pháp tách FSMD (Datapath + Control), thiết kế các khối giao tiếp thực tế như UART, PS/2, VGA, SRAM controller bằng Verilog tổng hợp được.",
      profTip: "Lời khuyên của Thầy: Rất hợp cho Chặng 3 (Buổi 9–12). Hãy học cách thầy Chu vẽ sơ đồ ASM Chart và tách riêng datapath trước khi gõ code."
    },
    {
      id: "bhasker-sta",
      category: "Sách chuyên sâu",
      title: "Static Timing Analysis for Nanometer Designs: A Practical Approach",
      authors: "J. Bhasker & Rakesh Chadha",
      url: "https://www.chipverify.com/verilog/verilog-tutorial",
      summaryVi: "Tài liệu gối đầu giường về Phân tích Thời gian Tĩnh (STA): Setup/Hold, Clock Skew, Jitter, OCV, SDC Constraints, False Path và Multi-Cycle Path.",
      profTip: "Lời khuyên của Thầy: Học thuộc chương cơ bản về Setup/Hold ở Buổi 4 & Buổi 14. Hiểu STA là điểm cộng cực lớn khi đi phỏng vấn."
    },
    {
      id: "bergeron-tb",
      category: "Sách chuyên sâu",
      title: "Writing Testbenches: Functional Verification of HDL Models",
      authors: "Janick Bergeron",
      url: "https://www.chipverify.com/verilog/verilog-testbench",
      summaryVi: "Đặt nền móng phương pháp luận kiểm chứng hiện đại: Self-Checking Testbench, Bus Functional Model (BFM), Scoreboard, Reference Model và hướng tiếp cận SystemVerilog/UVM.",
      profTip: "Lời khuyên của Thầy: Giúp em thoát khỏi thói quen nhìn waveform thủ công. Rất quan trọng nếu em định hướng theo nghề Design Verification (DV)."
    },
    {
      id: "cummings-papers",
      category: "Paper Công nghiệp",
      title: "Sunburst Design Technical Papers (Clifford Cummings SNUG Papers)",
      authors: "Clifford E. Cummings",
      url: "http://www.sunburst-design.com/papers/",
      summaryVi: "Kho tàng bài báo chuẩn mực nhất của giới RTL Design: (1) Coding Styles That Kill (Non-blocking vs Blocking), (2) State Machine Coding Styles, (3) Synchronous vs Async Reset, (4) Async FIFO & CDC.",
      profTip: "Lời khuyên của Thầy: Miễn phí 100% và có giá trị hơn nhiều giáo trình đại học. Bắt buộc phải tải về đọc kỹ 4 bài vừa nêu!"
    },
    {
      id: "ieee-1364",
      category: "Chuẩn IEEE",
      title: "IEEE Standard 1364-2005 (Verilog) & IEEE 1800 (SystemVerilog)",
      authors: "IEEE Standards Association",
      url: "https://standards.ieee.org/ieee/1364/3667/",
      summaryVi: "Tài liệu đặc tả cú pháp, ngữ nghĩa mô phỏng (Event Scheduling Queue) và quy tắc ép kiểu chuẩn mực chính thức của ngôn ngữ Verilog.",
      profTip: "Lời khuyên của Thầy: Không cần đọc từ đầu đến cuối như tiểu thuyết, dùng để tra cứu những điểm góc cạnh như quy tắc bit-width biểu thức hoặc signed/unsigned."
    },
    {
      id: "eecs151",
      category: "Đại học Top (OCW)",
      title: "UC Berkeley EECS 151 / 251A: Introduction to Digital Design & Integrated Circuits",
      authors: "Prof. Borivoje Nikolic, John Wawrzynek, Sagar Karandikar",
      url: "https://inst.eecs.berkeley.edu/~eecs151/",
      summaryVi: "Môn học thiết kế IC nổi tiếng bậc nhất của Đại học UC Berkeley, đào tạo song song cả hai nhánh ASIC Lab và FPGA Lab với đồ án thiết kế vi xử lý RISC-V thực thụ.",
      profTip: "Lời khuyên của Thầy: Tham khảo các slide giảng về Timing, Power, Memory và RISC-V Pipeline của Berkeley để mở rộng tầm nhìn chuẩn Thung lũng Silicon."
    },
    {
      id: "mit-6111",
      category: "Đại học Top (OCW)",
      title: "MIT 6.111 / 6.205: Digital Systems Laboratory",
      authors: "MIT EECS Department",
      url: "https://web.mit.edu/6.111/volume2/www/f2019/",
      summaryVi: "Học phần phòng thí nghiệm thiết kế số bằng Verilog của Viện Công nghệ Massachusetts (MIT), có rất nhiều bài giảng thực chiến về FSM, Video/Audio và CDC.",
      profTip: "Lời khuyên của Thầy: Đọc các bài lab và slide hướng dẫn viết Verilog sạch không Glitch của MIT rất dễ hiểu."
    },
    {
      id: "hdlbits",
      category: "Nền tảng Thực hành",
      title: "HDLBits — Verilog Practice & Automated Grading",
      authors: "H. Wong (01xz.net)",
      url: "https://hdlbits.01xz.net/wiki/Main_Page",
      summaryVi: "Trang web luyện code Verilog miễn phí tốt nhất hành tinh với hơn 180 bài tập từ cổng logic cơ bản, mạch tổ hợp, Flip-Flop, Counter, Shift Register, FSM đến viết Testbench.",
      profTip: "Lời khuyên của Thầy: Giải hết ít nhất 100 bài trên HDLBits song song với Chặng 1–3 của giáo trình này thì tay nghề code Verilog của em sẽ cứng vượt trội."
    },
    {
      id: "edaplayground",
      category: "Công cụ EDA Miễn phí",
      title: "EDA Playground & ChipVerify & Open-Source EDA (Icarus, Verilator, Yosys, OpenLane)",
      authors: "Doulos / ChipVerify / YosysHQ",
      url: "https://www.edaplayground.com/",
      summaryVi: "Trình mô phỏng trực tuyến trên trình duyệt hỗ trợ Icarus Verilog, Verilator, Yosys (tổng hợp cổng logic) và xem dạng sóng EPWave miễn phí mà không cần cài phần mềm nặng.",
      profTip: "Lời khuyên của Thầy: Dùng EDA Playground ngay trong khi học 16 buổi; khi làm đồ án lớn thì cài Icarus Verilog + GTKWave hoặc Verilator + OpenLane trên Linux/WSL."
    }
  ],

  glossary: [
    { term: "RTL (Register-Transfer Level)", cat: "Logic/RTL", vi: "Mức chuyển giao thanh ghi", desc: "Mức trừu tượng mô tả mạch số thông qua dòng dữ liệu chạy giữa các thanh ghi qua các khối logic tổ hợp theo nhịp Clock." },
    { term: "ASIC", cat: "Synthesis/Flow", vi: "Vi mạch tích hợp chuyên dụng", desc: "Con chip được thiết kế và đúc mặt nạ cố định trên silicon cho một ứng dụng cụ thể (SoC điện thoại, CPU, chip mạng)." },
    { term: "FPGA", cat: "Synthesis/Flow", vi: "Mảng cổng lập trình được", desc: "Vi mạch chứa ma trận LUT, Flip-Flop, BRAM cho phép nạp lại cấu trúc phần cứng nhiều lần, lý tưởng cho Prototyping." },
    { term: "Synthesizable Code", cat: "Logic/RTL", vi: "Mã tổng hợp được", desc: "Phần code Verilog tuân thủ quy tắc phần cứng để công cụ Synthesis biến thành cổng logic & Flip-Flop thật (trái với code Testbench)." },
    { term: "Combinational Logic", cat: "Logic/RTL", vi: "Mạch logic tổ hợp", desc: "Mạch mà ngõ ra hiện tại chỉ phụ thuộc duy nhất vào các ngõ vào hiện tại, không chứa bộ nhớ hay phần tử chốt." },
    { term: "Sequential Logic", cat: "Logic/RTL", vi: "Mạch logic tuần tự", desc: "Mạch có phần tử nhớ (Flip-Flop/Latch), ngõ ra phụ thuộc vào cả ngõ vào hiện tại lẫn trạng thái lưu trữ trước đó." },
    { term: "D-Flip-Flop (DFF)", cat: "Logic/RTL", vi: "Phần tử nhớ kích cạnh", desc: "Linh kiện chốt 1 bit dữ liệu tại đúng khoảnh khắc cạnh lên (posedge) hoặc cạnh xuống (negedge) của xung nhịp Clock." },
    { term: "Unintended Latch", cat: "Logic/RTL", vi: "Chốt Latch ngoài ý muốn", desc: "Lỗi sinh ra phần tử nhớ nhạy mức trong khối tổ hợp always @(*) do lập trình viên viết thiếu nhánh else hoặc default." },
    { term: "Blocking Assignment (=)", cat: "Logic/RTL", vi: "Phép gán tuần tự (chặn)", desc: "Thực thi và cập nhật giá trị ngay lập tức theo thứ tự dòng lệnh trong vùng Active. Bắt buộc dùng cho mạch tổ hợp always @(*)." },
    { term: "Non-Blocking Assignment (<=)", cat: "Logic/RTL", vi: "Phép gán song song (không chặn)", desc: "Đánh giá tất cả vế phải trước rồi đồng loạt cập nhật vế trái ở vùng NBA. Bắt buộc dùng cho Flip-Flop always @(posedge clk)." },
    { term: "Race Condition", cat: "Verification", vi: "Điều kiện tranh đua mô phỏng", desc: "Tình trạng kết quả mô phỏng thay đổi phụ thuộc vào thứ tự chạy ngẫu nhiên của simulator (thường do dùng dấu = cho mạch tuần tự)." },
    { term: "2's Complement", cat: "Logic/RTL", vi: "Biểu diễn số Bù 2", desc: "Phương pháp chuẩn biểu diễn số nguyên có dấu trong phần cứng: đảo tất cả bit rồi cộng 1 để lấy số đối âm." },
    { term: "Signed Overflow", cat: "Logic/RTL", vi: "Tràn số có dấu", desc: "Xảy ra khi cộng hai số Bù 2 cùng dấu nhưng kết quả ra trái dấu (khác với cờ nhớ Carry-out của số không dấu)." },
    { term: "Sign Extension", cat: "Logic/RTL", vi: "Mở rộng bit dấu", desc: "Nhân bản bit MSB sang các bit cao mới thêm khi nới rộng bus số có dấu Bù 2 để bảo toàn giá trị âm." },
    { term: "Setup Time (t_su)", cat: "Timing/STA", vi: "Thời gian thiết lập", desc: "Khoảng thời gian tối thiểu dữ liệu tại chân D của Flip-Flop phải ổn định TRƯỚC cạnh tác động của Clock." },
    { term: "Hold Time (t_h)", cat: "Timing/STA", vi: "Thời gian giữ", desc: "Khoảng thời gian tối thiểu dữ liệu tại chân D của Flip-Flop phải đứng yên SAU cạnh tác động của Clock." },
    { term: "Clock-to-Q Delay (t_cq)", cat: "Timing/STA", vi: "Độ trễ từ Clock ra ngõ ra Q", desc: "Khoảng thời gian từ khi cạnh xung nhịp chạm chân CLK của Flip-Flop cho đến khi chân Q chuyển xong dữ liệu mới." },
    { term: "Propagation Delay (t_pd)", cat: "Timing/STA", vi: "Độ trễ lan truyền tối đa", desc: "Thời gian lâu nhất tín hiệu đi xuyên qua mạch tổ hợp; quyết định Setup Check và tần số cực đại f_max." },
    { term: "Contamination Delay (t_cd)", cat: "Timing/STA", vi: "Độ trễ tối thiểu", desc: "Thời gian ngắn nhất từ lúc ngõ vào đổi cho đến khi ngõ ra mạch tổ hợp bắt đầu thay đổi; quyết định Hold Check." },
    { term: "Clock Skew (t_skew)", cat: "Timing/STA", vi: "Độ lệch pha xung nhịp", desc: "Chênh lệch thời điểm đến của cùng một xung Clock giữa Flip-Flop phát (Launch) và Flip-Flop thu (Capture)." },
    { term: "Slack", cat: "Timing/STA", vi: "Khoảng dự trữ thời gian", desc: "Hiệu số giữa thời gian cho phép và thời gian thực tế trong STA. Slack >= 0 là đạt; Slack < 0 là vi phạm (Violation)." },
    { term: "Critical Path", cat: "Timing/STA", vi: "Đường găng thời gian", desc: "Đường dẫn tín hiệu giữa hai thanh ghi có độ trễ lớn nhất (hoặc Slack âm nhất) quyết định giới hạn f_max của toàn chip." },
    { term: "STA (Static Timing Analysis)", cat: "Timing/STA", vi: "Phân tích thời gian tĩnh", desc: "Phương pháp kiểm tra toán học 100% đường truyền Timing toàn chip mà không cần chạy mô phỏng vector." },
    { term: "Glitch / Hazard", cat: "Logic/RTL", vi: "Xung gai nhiễu tổ hợp", desc: "Xung chuyển mạch ngắn ngoài ý muốn ở ngõ ra mạch tổ hợp do sự chênh lệch độ trễ giữa các nhánh cổng logic." },
    { term: "PPA (Power, Performance, Area)", cat: "Synthesis/Flow", vi: "Công suất, Hiệu năng, Diện tích", desc: "Bộ ba thông số vàng đo lường chất lượng thiết kế một con chip vi mạch." },
    { term: "Dynamic Power", cat: "Synthesis/Flow", vi: "Công suất tiêu thụ động", desc: "Công suất tiêu hao do nạp xả tụ điện ký sinh khi transistor chuyển mạch: P = alpha * C_L * V_DD^2 * f_clk." },
    { term: "ICG (Integrated Clock Gating)", cat: "Synthesis/Flow", vi: "Phần tử cổng ngắt xung nhịp tích hợp", desc: "Cell chuẩn trong ASIC dùng Latch + AND để tạm tắt xung nhịp cấp vào các thanh ghi nhàn rỗi nhằm giảm công suất động." },
    { term: "Reset Synchronizer", cat: "CDC/Bus", vi: "Mạch đồng bộ hóa tín hiệu Reset", desc: "Mạch 2 Flip-Flop giúp tín hiệu Reset kích hoạt tức thì (Async Assert) nhưng nhả ra đồng bộ theo Clock (Sync De-assert)." },
    { term: "FSM (Finite State Machine)", cat: "Logic/RTL", vi: "Máy trạng thái hữu hạn", desc: "Mô hình điều khiển tuần tự chuyển đổi giữa một số lượng trạng thái hữu hạn (Moore hoặc Mealy)." },
    { term: "One-Hot Encoding", cat: "Logic/RTL", vi: "Mã hóa trạng thái 1-bit nóng", desc: "Kỹ thuật mã hóa FSM dùng N bit cho N trạng thái, tại mỗi thời điểm chỉ có duy nhất 1 bit bằng 1." },
    { term: "FSMD", cat: "Logic/RTL", vi: "Máy trạng thái kèm đường dữ liệu", desc: "Kiến trúc tách thiết kế lớn thành 2 phần phối hợp: Control Path (FSM) và Datapath (ALU, Registers, Mux)." },
    { term: "Pipelining", cat: "Timing/STA", vi: "Kỹ thuật đường ống dẫn", desc: "Chèn thêm thanh ghi trung gian chia nhỏ đường tổ hợp dài thành nhiều công đoạn để tăng mạnh tần số f_max." },
    { term: "Synchronous FIFO", cat: "Logic/RTL", vi: "Bộ đệm vào trước ra trước đồng bộ", desc: "Cấu trúc hàng đợi bộ nhớ vòng dùng chung 1 xung nhịp, thường thêm 1 bit MSB ở con trỏ để phân biệt Full và Empty." },
    { term: "Valid / Ready Handshake", cat: "CDC/Bus", vi: "Giao thức bắt tay hai chiều", desc: "Cơ chế truyền dữ liệu không mất gói (chuẩn AXI), giao dịch chỉ diễn ra tại cạnh Clock mà valid && ready == 1." },
    { term: "AMBA APB", cat: "CDC/Bus", vi: "Bus ngoại vi nâng cao của ARM", desc: "Giao thức bus đơn giản, tiêu thụ ít điện dùng để CPU đọc/ghi thanh ghi cấu hình của ngoại vi (UART, SPI, I2C)." },
    { term: "CDC (Clock Domain Crossing)", cat: "CDC/Bus", vi: "Giao cắt miền xung nhịp", desc: "Kỹ thuật truyền tín hiệu an toàn giữa hai khối mạch chạy bằng hai nguồn xung nhịp độc lập không đồng bộ pha." },
    { term: "Metastability", cat: "CDC/Bus", vi: "Trạng thái siêu ổn định / giả ổn định", desc: "Hiện tượng Flip-Flop bị treo ở điện áp trung gian giữa 0 và 1 do dữ liệu đầu vào đổi trong cửa sổ Setup/Hold." },
    { term: "MTBF", cat: "CDC/Bus", vi: "Thời gian trung bình giữa các lỗi", desc: "Chỉ số thống kê đo mức độ an toàn trước Metastability (tăng theo hàm mũ khi thêm tầng Flip-Flop đồng bộ)." },
    { term: "Gray Code", cat: "CDC/Bus", vi: "Mã Gray (đổi 1 bit liền kề)", desc: "Hệ mã nhị phân mà hai số liên tiếp chỉ khác nhau đúng 1 bit, bắt buộc dùng cho con trỏ Asynchronous FIFO." },
    { term: "Asynchronous FIFO", cat: "CDC/Bus", vi: "Bộ đệm FIFO bất đồng bộ", desc: "Kiến trúc chuẩn công nghiệp truyền bus dữ liệu nhiều bit xuyên hai miền xung nhịp khác nhau bằng Dual-Port RAM + Gray Code." },
    { term: "Testbench / DUT", cat: "Verification", vi: "Môi trường kiểm tra / Mạch cần kiểm", desc: "Testbench là module không tổng hợp bao quanh DUT (Design Under Test) để cấp xung kích và kiểm chứng chức năng." },
    { term: "Golden Reference Model", cat: "Verification", vi: "Mô hình tham chiếu chuẩn", desc: "Mô hình hành vi chuẩn trong Testbench tính toán kết quả kỳ vọng để Scoreboard tự động so sánh với ngõ ra của DUT." },
    { term: "Code / Functional Coverage", cat: "Verification", vi: "Độ phủ mã / Độ phủ chức năng", desc: "Thước đo mức độ đầy đủ của bộ test (mọi dòng code, nhánh rẽ và tính năng đặc tả đã được kiểm thử chưa)." },
    { term: "Logic Synthesis", cat: "Synthesis/Flow", vi: "Tổng hợp logic", desc: "Quá trình dịch mã Verilog RTL kết hợp file ràng buộc SDC thành mạng cổng Standard Cell (Gate-Level Netlist)." },
    { term: "SDC (Synopsys Design Constraints)", cat: "Timing/STA", vi: "Tệp ràng buộc thiết kế", desc: "Tệp khai báo chu kỳ xung nhịp, độ trễ I/O, false path để công cụ Synthesis và STA tối ưu mạch." },
    { term: "GDSII / Tape-out", cat: "Synthesis/Flow", vi: "File mặt nạ bán dẫn / Xuất xưởng", desc: "Định dạng dữ liệu hình học cuối cùng của các lớp vật lý trên silicon được gửi tới xưởng đúc (Foundry) để chế tạo chip." }
  ],

  careerRoles: [
    {
      role: "RTL Design Engineer (Front-End Design)",
      badge: "Trọng tâm giáo trình này",
      mission: "Đọc đặc tả kiến trúc, vẽ micro-architecture (FSMD, Pipeline, Bus, FIFO, CDC) và viết mã Verilog/SystemVerilog tổng hợp được tối ưu PPA.",
      skills: "Verilog/SystemVerilog RTL, Kiến trúc máy tính (RISC-V/ARM), AXI/AHB/APB, STA cơ bản, CDC/Lint, Low-power (ICG).",
      tools: "VCS/Questa/Xcelium, SpyGlass (Lint/CDC), Synopsys Design Compiler / Cadence Genus."
    },
    {
      role: "Design Verification (DV) Engineer",
      badge: "Nhu cầu tuyển dụng lớn nhất (50–60% team FE)",
      mission: "Xây dựng môi trường kiểm chứng ngẫu nhiên có ràng buộc, viết Assertions (SVA), đạt 100% Coverage để săn lùng mọi bug trước khi Tape-out.",
      skills: "SystemVerilog OOP, UVM (Universal Verification Methodology), Functional Coverage, SVA, Python/Perl scripting.",
      tools: "Synopsys VCS, Cadence Xcelium, Siemens QuestaSim, Verdi (Waveform Debug)."
    },
    {
      role: "Physical Design (PD / Back-End) Engineer",
      badge: "Từ Netlist tới Silicon GDSII",
      mission: "Thực hiện Floorplanning, Placement, Clock Tree Synthesis (CTS), Routing và Sign-off (STA, DRC, LVS, IR Drop) để xuất file GDSII.",
      skills: "Vật lý CMOS, STA nâng cao (OCV, Crosstalk), Tcl/Python scripting, phân tích công suất và sụt áp lưới nguồn.",
      tools: "Synopsys IC Compiler II / Fusion Compiler, Cadence Innovus, PrimeTime (STA), Calibre (DRC/LVS)."
    },
    {
      role: "DFT (Design For Test) Engineer",
      badge: "Đảm bảo chip đúc xong test được lỗi vật lý",
      mission: "Chèn mạch Scan Chain, Logic BIST, Memory BIST (MBIST), JTAG Boundary Scan và sinh vector ATPG để máy test tại nhà máy phân loại chip lỗi.",
      skills: "Verilog Netlist, Scan Compression, ATPG, Fault Models (Stuck-at, Transition Delay), STA chế độ Test.",
      tools: "Siemens Tessent, Synopsys DFT Compiler / TetraMAX."
    },
    {
      role: "FPGA Design / SoC Prototyping Engineer",
      badge: "Ứng dụng linh hoạt & triển khai nhanh",
      mission: "Thiết kế hệ thống xử lý thời gian thực (AI Edge, Viễn thông, Radar) hoặc đưa nguyên mẫu ASIC khổng lồ lên mảng nhiều chip FPGA để chạy phần mềm trước Tape-out.",
      skills: "Verilog/SystemVerilog, cấu trúc LUT/BRAM/DSP/PLL của FPGA, Timing Closure, AXI DMA, Embedded Linux.",
      tools: "AMD/Xilinx Vivado, Intel/Altera Quartus Prime, ILA (Integrated Logic Analyzer)."
    }
  ],

  interviewQuestions: [
    {
      q: "1. Sự khác biệt căn bản giữa dây `wire` và biến `reg` trong Verilog là gì? `reg` có luôn tạo ra Flip-Flop không?",
      a: "Không! `wire` dùng cho kết nối liên tục (`assign`, nối cổng module con), còn `reg` chỉ là quy tắc cú pháp cho phép biến nằm bên trái dấu gán trong khối thủ tục (`always`, `initial`). Nếu `reg` nằm trong `always @(*)` và gán đủ mọi nhánh, công cụ tổng hợp tạo ra mạch TỔ HỢP thuần túy (0 Flip-Flop). Nó chỉ thành Flip-Flop khi nằm trong `always @(posedge clk)`."
    },
    {
      q: "2. Tại sao phải dùng Non-Blocking (`<=`) cho mạch tuần tự và Blocking (`=`) cho mạch tổ hợp?",
      a: "Theo Verilog Event Queue (IEEE 1364): `<=` đọc tất cả vế phải ở vùng Active rồi mới đồng loạt cập nhật vế trái ở vùng NBA, mô phỏng chuẩn xác sự chốt đồng thời của các Flip-Flop thật và triệt tiêu Race Condition giữa các khối `always @(posedge clk)`. Nếu dùng `=` trong thanh ghi dịch nhiều tầng, dữ liệu mới sẽ trôi tuột qua mọi tầng trong 1 chu kỳ. Ngược lại, trong `always @(*)` phải dùng `=` để các biến trung gian cập nhật ngay cho các dòng tính toán phía dưới."
    },
    {
      q: "3. Unintended Latch là gì? Nguyên nhân và 3 cách phòng tránh triệt để?",
      a: "Unintended Latch là phần tử chốt nhạy mức (D-Latch) vô tình sinh ra khi viết khối tổ hợp `always @(*)` nhưng thiếu nhánh `else` hoặc thiếu `default` trong `case`, khiến mạch phải giữ nguyên giá trị cũ khi điều kiện không thỏa mãn. Cách tránh: (1) Gán giá trị mặc định (Default Assignment) cho mọi biến ngõ ra ở ngay đầu khối `always @(*)`; (2) Mọi `if` đều có `else`; (3) Mọi `case` đều có nhánh `default`."
    },
    {
      q: "4. Setup Time và Hold Time là gì? Nếu chip đúc xong bị lỗi Setup và lỗi Hold, lỗi nào cứu được bằng cách giảm tần số Clock?",
      a: "Setup Time (<code>t_su</code>) là thời gian tối thiểu dữ liệu phải ổn định TRƯỚC cạnh lên Clock; Hold Time (<code>t_h</code>) là thời gian tối thiểu dữ liệu phải giữ yên SAU cạnh lên Clock. Phương trình Setup có chứa <code>T_clk</code> (<code>t_cq + t_comb_max + t_su &le; T_clk + t_skew</code>), nên lỗi Setup có thể cứu bằng cách giảm tần số (tăng <code>T_clk</code>). Phương trình Hold (<code>t_cq_min + t_comb_min &ge; t_h + t_skew</code>) KHÔNG chứa <code>T_clk</code>, nên nếu silicon thật bị lỗi Hold thì giảm xung nhịp xuống 1 Hz chip vẫn chết!"
    },
    {
      q: "5. Positive Clock Skew ảnh hưởng thế nào đến Setup Time và Hold Time?",
      a: "Khi Clock đến Flip-Flop thu (Capture FF) trễ hơn Flip-Flop phát (Launch FF) một khoảng <code>t_skew &gt; 0</code>: nó CÓ LỢI cho Setup Check (cho dữ liệu thêm thời gian để kịp tới đích), nhưng CÓ HẠI cho Hold Check (dữ liệu mới từ Launch FF có nguy cơ chạy tới sớm đè lên dữ liệu cũ trước khi Capture FF hoàn tất giữ bit)."
    },
    {
      q: "6. So sánh Synchronous Reset và Asynchronous Reset. Kiến trúc Reset chuẩn công nghiệp hoạt động thế nào?",
      a: "Synchronous Reset lọc nhiễu tốt nhưng đòi hỏi phải có xung Clock mới Reset được và thêm logic lên Data Path. Asynchronous Reset kích hoạt tức thì không cần Clock nhưng dễ gặp lỗi Recovery/Removal khi nhả Reset lệch cạnh Clock. Giải pháp chuẩn công nghiệp là **Reset Synchronizer (Async Assert – Sync De-assert)**: 2 Flip-Flop nhận Reset bất đồng bộ để đưa chip về 0 ngay lập tức, nhưng khi nhả Reset lên 1 thì phải đi qua 2 nhịp Clock để đồng bộ hóa hoàn toàn với toàn hệ thống."
    },
    {
      q: "7. So sánh Moore FSM và Mealy FSM. Làm sao viết FSM sao cho ngõ ra không có Glitch?",
      a: "Ngõ ra của Moore FSM chỉ phụ thuộc Current State (an toàn, trễ 1 chu kỳ); ngõ ra của Mealy FSM phụ thuộc cả Current State và Input (phản ứng tức thì trong chu kỳ nhưng dễ truyền Glitch và nối dài Critical Path). Để ngõ ra hoàn toàn sạch Glitch, dùng mô hình **3-Always Registered Output**: khối 1 cập nhật `state`, khối 2 tính tổ hợp `next_state`, khối 3 dùng `always @(posedge clk)` kiểm tra `next_state` để chốt các tín hiệu ngõ ra thẳng vào Flip-Flop."
    },
    {
      q: "8. Thiết kế mạch phát hiện chuỗi `1011` có gối đầu (Overlapping) bằng Verilog sẽ gồm những trạng thái nào?",
      a: "Cần 5 trạng thái Moore (hoặc 4 trạng thái Mealy): `S_IDLE`, `S_1` (gặp 1), `S_10` (gặp 10), `S_101` (gặp 101), `S_1011` (phát hiện 1011, output = 1). Vì cho phép gối đầu (Overlapping), từ `S_1011`: nếu bit tiếp theo là `1` thì về `S_1` (bắt đầu chuỗi mới với chữ số 1 vừa nhận); nếu bit tiếp theo là `0` thì về `S_10` (vì 2 bit cuối của 1011 + 0 là `10`!)."
    },
    {
      q: "9. Làm thế nào phân biệt trạng thái Full và Empty trong một Synchronous FIFO kích thước 2<sup>N</sup>?",
      a: "Mở rộng con trỏ ghi `wr_ptr` và con trỏ đọc `rd_ptr` thành `(N+1)` bit (thêm 1 bit MSB đếm vòng). N bit thấp dùng làm địa chỉ truy xuất RAM. FIFO rỗng (`empty`) khi cả `(N+1)` bit của hai con trỏ bằng nhau (`wr_ptr == rd_ptr`). FIFO đầy (`full`) khi bit MSB khác nhau nhưng N bit địa chỉ thấp bằng nhau (`wr_ptr[N] != rd_ptr[N] && wr_ptr[N-1:0] == rd_ptr[N-1:0]`)."
    },
    {
      q: "10. Metastability là gì? Tại sao không thể dùng 2-FF Synchronizer để đồng bộ một bus dữ liệu 8-bit?",
      a: "Metastability là trạng thái điện áp lơ lửng giữa 0 và 1 ở ngõ ra Flip-Flop khi tín hiệu bất đồng bộ đổi ngay trong cửa sổ Setup/Hold. Không được dùng 2-FF cho bus nhiều bit vì mỗi dây đồng có độ trễ khác nhau (Skew): khi nhiều bit cùng đổi lúc chuyển trạng thái, một số bit có thể bị lấy mẫu ở chu kỳ này và số khác ở chu kỳ sau, tạo ra giá trị rác chưa từng có. Phải dùng **Asynchronous FIFO** hoặc giao thức **Handshake**."
    },
    {
      q: "11. Tại sao Asynchronous FIFO phải chuyển đổi con trỏ sang mã Gray trước khi gửi sang miền xung nhịp kia?",
      a: "Bởi vì mã Gray đảm bảo hai giá trị liên tiếp chỉ thay đổi DUY NHẤT 1 bit! Nhờ đó, nếu con trỏ thay đổi đúng sát cạnh Clock của miền kia và xảy ra Metastability ở bit đang đổi đó, sau khi ổn định bộ đồng bộ chỉ có thể ra giá trị con trỏ cũ hoặc giá trị mới kế tiếp — không bao giờ tạo ra con trỏ nhảy cóc sai địa chỉ!"
    },
    {
      q: "12. Hãy nêu điều kiện bắt tay trong giao thức Valid/Ready (AXI-Stream) và quy tắc chống Deadlock.",
      a: "Giao dịch truyền thành công chỉ diễn ra tại cạnh lên Clock nơi `valid && ready == 1`. Khi bên phát đã nâng `valid = 1`, không được đổi dữ liệu hay hạ `valid` trước khi thấy `ready = 1`. Để tránh Deadlock, tín hiệu `valid` của bên phát TUYỆT ĐỐI KHÔNG ĐƯỢC phụ thuộc tổ hợp vào tín hiệu `ready` của bên nhận."
    },
    {
      q: "13. Giữa 2 cách viết chia xung nhịp: (a) Dùng Flip-Flop tạo `clk_div` rồi đưa vào `always @(posedge clk_div)` và (b) Dùng Clock Enable `if (tick_en)` trong `always @(posedge clk)`, kỹ sư ASIC chọn cách nào và tại sao?",
      a: "Luôn chọn cách (b) dùng **Clock Enable**! Cách (a) tạo ra Derived Clock gây lệch Clock Skew lớn giữa hai miền, phức tạp hóa Clock Tree Synthesis (CTS) và dễ phát sinh vi phạm Hold giữa hai miền khi trao đổi dữ liệu."
    },
    {
      q: "14. Trong Testbench Verilog, sự khác nhau giữa `==` và `===` là gì? Tại sao cần biết cả `$display` và `$strobe`?",
      a: "`==` chỉ kiểm tra 0 và 1; nếu một vế có bit `X` hoặc `Z`, kết quả phép `==` là `X` (bị hiểu sai là False trong `if`). Còn `===` (Case Equality) so sánh chính xác cả 4 giá trị `0, 1, X, Z` nên cực kỳ quan trọng trong Self-Checking Testbench. `$display` in ngay tại thời điểm gọi (vùng Active, có thể in ra giá trị cũ trước khi `<=` cập nhật), còn `$strobe` đợi cuối bước thời gian sau khi vùng NBA cập nhật xong mới in giá trị chuẩn cuối chu kỳ."
    },
    {
      q: "15. Bạn đã làm đồ án CPU RISC-V hoặc khối IP lớn nào chưa? Hãy kể về một lỗi Timing hoặc Verification khó nhất bạn từng xử lý.",
      a: "Mẹo trả lời Giáo sư: Đây là lúc đồ án Capstone Buổi 31–32 của em tỏa sáng! Hãy trình bày rõ bài toán (ví dụ: thiết kế RV32I hoặc UART + FIFO), nêu cụ thể cách em tách khối Control/Datapath, cách em tự viết Self-Checking Testbench tìm ra lỗi corner-case (như quên bảo vệ thanh ghi `x0`, lỗi ghi vào FIFO lúc Full, hay xử lý Data Hazard bằng Forwarding), và cách em kiểm tra đường Critical Path trong CPU."
    }
  ],

  vnMarketGuide: {
    title: "Phân tích Thực tế Thị trường Vi mạch Việt Nam: IC Số vs IC Tương tự (Dành cho SV Năm 3 HUST)",
    profVerdict:
      "Với nền tảng đã học Điện tử số, đang học Điện tử tương tự 1 tại HUST, quên C/C++ và có quỹ thời gian 30–60 phút/ngày: Thầy khuyên em chọn mũi nhọn là **Thiết kế IC Số (Digital IC Front-End: RTL Design & Verification)**! Môn Điện tử tương tự 1 trên lớp vẫn giữ cho em học thật chắc để hiểu transistor CMOS, nhiễu và I/O, nhưng nghề kiếm cơ hội thực tập tốt nhất năm 4 chính là IC Số.",
    comparison: [
      {
        track: "Thiết kế IC Số (Digital IC: RTL Design, Verification, Physical Design, DFT)",
        marketShare: "~70% – 80% nhu cầu tuyển dụng tại Việt Nam",
        employers: "Marvell Vietnam, Renesas, Synopsys, Viettel High Tech, FPT Semiconductor, Ampere Computing, Faraday, Dolphin Technology, Savarti, Alchip.",
        learningCurve: "Tự học ở nhà cực thuận lợi bằng các công cụ miễn phí (EDA Playground, HDLBits, Icarus Verilog, Verilator, Yosys/OpenLane). Sinh viên Đại học năm 3–4 chăm code 45–60p/ngày hoàn toàn có thể đạt chuẩn vào thực tập sinh.",
        fitForUser: "RẤT HỢP: Em đã học Điện tử số, quên C/C++ không bị cản trở vì tư duy phần cứng Verilog học lại sạch từ đầu rất nhanh."
      },
      {
        track: "Thiết kế IC Tương tự / Hỗn hợp (Analog / Mixed-Signal IC & Layout)",
        marketShare: "~20% – 30% nhu cầu tuyển dụng tại Việt Nam",
        employers: "Renesas (Analog/Power), Qorvo (RF/Analog), FPT Semiconductor (PMIC), Bosch, Infineon, một số nhóm chuyên Analog Layout.",
        learningCurve: "Đòi hỏi cực sâu về Giải tích mạch, Điện tử tương tự 1 & 2, Vật lý bán dẫn (Razavi, Allen & Holberg), và phụ thuộc nhiều vào bộ tool Cadence Virtuoso + PDK đắt đỏ của phòng lab trường hoặc Thạc sĩ.",
        fitForUser: "NÊN LÀM NỀN TẢNG HỖ TRỢ HOẶC NHÁNH PHỤ: Nếu em cực kỳ đam mê mạch khuếch đại/nguồn ở môn Analog 1&2 thì xin vào lab Analog của thầy cô HUST làm đồ án; ngược lại, đi hướng IC Số sẽ mở ra cánh cửa việc làm rộng gấp 3–4 lần."
      }
    ],
    hustRoadmap: [
      "Học kỳ hiện tại (Năm 3): Giữ 45–60 phút mỗi tối học hết 32 buổi Verilog + RTL Coding này, đồng thời học thật nghiêm túc Điện tử tương tự 1 và Kiến trúc Máy tính.",
      "Hè năm 3 sang năm 4: Hoàn thiện đồ án lõi CPU RISC-V RV32I (Buổi 31–32) + một khối ngoại vi (UART/FIFO/APB), đưa lên GitHub sạch sẽ kèm Testbench tự động và dạng sóng GTKWave.",
      "Đầu năm 4: Nộp hồ sơ thực tập (Intern) các vị trí RTL Design / Design Verification / Physical Design / DFT tại các doanh nghiệp ở Hà Nội (Viettel High Tech, FPT Semiconductor, Synopsys, Dolphin, Faraday...) hoặc TP.HCM / Đà Nẵng (Marvell, Renesas, Ampere...)."
    ]
  }
};
