# Học viện Thiết kế Vi mạch Số & Verilog (Lịch 32 Buổi • 35–60 phút/buổi)

Ứng dụng web học tập tương tác chia thành **32 buổi học ngắn mỗi ngày (35–60 phút/buổi)** xuyên suốt 5 tuần, thiết kế riêng cho sinh viên kỹ thuật (đặc biệt phù hợp SV năm 3 HUST đã học Điện tử số, đang học Điện tử tương tự, quên C/C++).

## Cách mở và sử dụng

1. **Mở trực tiếp (100% offline, không cần cài đặt):**
   Nhấp đúp tệp `index.html` để mở trực tiếp trên trình duyệt Chrome / Edge / Firefox (`file:///`).
2. **Hoặc chạy qua máy chủ cục bộ (tùy chọn):**
   ```powershell
   python -m http.server 8000
   ```
   Sau đó truy cập `http://localhost:8000`.

## Cấu trúc 4 Chặng • 32 Buổi (35–60p/ngày)
- **Chặng 1 (Buổi 1 – 8):** Bức tranh IC Số vs Tương tự tại Việt Nam, Cú pháp Verilog cho người quên C, Vector & Bù 2, CMOS & Tràn số, MUX/Decoder/ALU, D-Flip-Flop & Timing (`t_su`, `t_h`, `f_max`).
- **Chặng 2 (Buổi 9 – 16):** `wire` vs `reg`, `always @(*)`, Diệt sạch Unintended Latch, Blocking (`=`) vs Non-Blocking (`<=`), 8 Luật Vàng Clifford Cummings, Reset Synchronizer, Clock Enable & Mini-Project PWM 8-bit.
- **Chặng 3 (Buổi 17 – 24):** Moore vs Mealy FSM, FSM 3-Always Glitch-Free, FSMD & `generate`, Register File & SRAM, Synchronous FIFO, Giao thức `Valid/Ready`, UART 16x & ARM AMBA APB.
- **Chặng 4 (Buổi 25 – 32):** Testbench & VCD, Self-Checking Scoreboard, Synthesis & STA/SDC, Pipelining & Balancing, CDC (2-FF & Async FIFO Gray Code), Đồ án Capstone Lõi Vi xử lý **RISC-V RV32I Single-Cycle**.

## Tính năng Mới Nổi bật
- **Đồng hồ tự học (30p / 45p / 60p)** tích hợp sẵn trên từng buổi.
- **Ví dụ & Bài mẫu Chạy ngay:** Có đủ cả Module RTL mẫu lẫn Mini-Testbench sẵn sàng copy chạy trên EDA Playground.
- **Trình soạn thảo & Bộ Chấm Code RTL (`js/checker.js`):** Tự viết Verilog ngay trên web, bấm chấm để kiểm tra cân đối khối, cổng, quy tắc tổng hợp, luật Blocking/Non-Blocking và cảnh báo Latch.
- **3 Phòng Lab Tương tác & Định hướng Việt Nam:** Máy tính STA + Dạng sóng, Bù 2 + Overflow, Mô phỏng `=` vs `<=`, cùng phân tích thị trường IC Số vs IC Tương tự tại Việt Nam và 15 câu hỏi phỏng vấn.
