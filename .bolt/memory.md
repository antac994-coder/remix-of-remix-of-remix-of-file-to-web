# Project memory

## Product intent & audience

- Dự án: web "Phủ Hách Hòa" — ứng dụng Vite + React (framework: vite-react).
- Có màn hình mở đầu "Nhập phủ" làm điểm vào chính của trang.
- Người dùng tương tác bằng tiếng Việt; UI/ nội dung hướng người dùng Việt.

## Brand personality & voice

- Tên và màn hình vào ("Nhập phủ") gợi chủ đề tâm linh / đền phủ Việt Nam truyền thống.
- Giọng điệu trả lời: tiếng Việt, ngắn gọn, dễ hiểu cho người không chuyên kỹ thuật.

## Visual design & UX direction

- Luồng trải nghiệm: vào thẳng màn hình "Nhập phủ" trước khi vào nội dung chính (mẫu màn hình giới thiệu/entry gate).
- Chưa xác định bảng màu, typography cụ thể — cần suy quan sát thêm từ code.

## Decisions, constraints & rationale

- Môi trường dự án dùng **bun** làm trình quản lý package; cài bằng npm gây lỗi. Dùng bun để cài dependencies và dựng (build) kiểm tra.
- Triệu chứng đã gặp: trang trắng do dependencies chưa được cài trong môi trường ("vite: not found"); đã cài lại và build thành công.
- Quy trình chẩn đoán hiệu quả: chạy build để phát hiện thiếu dependencies thay vì chỉ đoán lỗi render.

## Open questions & assumptions

- Giả định: sau khi cài dependencies và tải lại preview, web hiển thị bình thường — cần người dùng xác nhận.
- Chưa rõ: đầy đủ tính năng của trang, các màn hình sau "Nhập phủ", và yêu cầu backend/dữ liệu (nếu có).
- Chưa xác định hướng dẫn phong cách (styling) cụ thể của dự án.