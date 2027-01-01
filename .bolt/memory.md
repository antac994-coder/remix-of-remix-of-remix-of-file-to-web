# Project memory

## Product intent & audience

- Web "Phủ Hách Hòa" — Vite + React (framework: vite-react), chủ đề tâm linh / đền phủ Việt Nam.
- Có màn hình mở đầu "Nhập phủ" làm điểm vào chính trước nội dung chính.
- Backend dùng **Supabase**; dự án có hệ thống migration riêng (18 file migration, một số file lớn được tách thành nhiều phần cùng tên — tổng 35 bản ghi migration).
- Nội dung gồm: 30 câu PHONG VĂN với 120 manh mối, khóa đẩy thông báo, bản ghi nhập liệu, 2 khóa trạng thái trang, 1 cấu hình vòng quay, 23 bảng công khai.
- Người dùng giao tiếp bằng tiếng Việt.

## Brand personality & voice

- Chủ đề tâm linh truyền thống Việt Nam thể hiện qua tên và màn hình "Nhập phủ".
- Trả lời tiếng Việt, ngắn gọn, dễ hiểu cho người không chuyên kỹ thuật.

## Visual design & UX direction

- Luồng trải nghiệm: entry gate "Nhập phủ" trước khi vào nội dung chính.
- Có kiểm tra CSS và định tuyến trong bộ test (cho thấy có styling và routing đa màn hình).
- Bảng màu/typography cụ thể chưa xác định — quan sát thêm từ code khi cần.

## Decisions, constraints & rationale

- Trình quản lý package: bun từng là chuẩn môi trường, nhưng **bun có thể không có sẵn** — npm hoạt động bình thường (build và test đều thành công với npm).
- Quy trình chẩn đoán hiệu quả: chạy build/test để phát hiện lỗi (thiếu dependencies, lỗi cấu hình) thay vì đoán lỗi render.
- Đã áp đầy đủ 18 migration vào Supabase theo đúng thứ tự; định lượng dữ liệu kiểm tra đều đạt.
- Cảnh báo `[phh-cloud] load failed` trong preview là do môi trường localhost xem trước, không phải lỗi code — bản dựng chính thức chạy bình thường; khắc phục bằng tải lại preview.

## Open questions & assumptions

- Giả định trang preview hiển thị bình thường sau khi tải lại — chưa có xác nhận từ người dùng.
- Chưa rõ đầy đủ tính năng các màn hình sau "Nhập phủ", và yêu cầu backend/dữ liệu mở rộng (nếu có).
- Hướng dẫn phong cách (styling) cụ thể của dự án chưa được xác định.