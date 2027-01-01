# Project memory

## Product intent & audience

- Web "Phủ Hách Hòa" — Vite + React (framework: vite-react), chủ đề tâm linh / đền phủ Việt Nam.
- Màn hình mở đầu "Nhập phủ" là điểm vào chính trước nội dung chính.
- Backend là **Supabase** (Auth + Postgres + RLS); đã hoàn tất chuyển hệ thống tài khoản từ Netlify Identity (nhà cung cấp cũ, không còn khả dụng) sang Supabase Auth.
- Nội dung gồm: 30 câu PHONG VĂN với 120 manh mối, khóa đẩy thông báo, bản ghi nhập liệu, 2 khóa trạng thái trang, 1 cấu hình vòng quay, 23 bảng công khai; 18 file migration (một số tách nhiều phần — tổng 35 bản ghi).
- Người dùng giao tiếp bằng tiếng Việt; trả lời ngắn gọn, dễ hiểu cho người không chuyên kỹ thuật.

## Brand personality & voice

- Chủ đề tâm linh truyền thống Việt Nam (tên dự án, màn hình "Nhập phủ").
- Giải thích kỹ thuật cho người dùng bằng ngôn từ đơn giản, tránh thuật ngữ chuyên môn.

## Visual design & UX direction

- Luồng trải nghiệm: entry gate "Nhập phủ" trước nội dung chính; routing đa màn hình, có kiểm tra CSS trong bộ test.
- Bảng màu/typography cụ thể chưa xác định — quan sát thêm từ code khi cần.

## Decisions, constraints & rationale

- Auth hiện tại: đăng ký/đăng nhập email + mật khẩu, quên mật khẩu, đổi mật khẩu, đăng xuất — tất cả qua Supabase Auth.
- Liên kết tài khoản với hồ sơ người chơi (tạo hồ sơ lần đầu, chống trùng email, khóa tài khoản) nằm trong DB qua hàm bảo mật; chỉ tự liên kết được hồ sơ của chính mình bằng phiên đã xác thực.
- Dữ liệu game (hồ sơ, ngân hàng, vòng quay, mật vụ, nhiệm vụ...) do trình duyệt gọi thẳng Supabase với token người dùng; quyền do RLS trong DB chặn như cũ.
- Các tính năng phụ (thông báo đẩy thiết bị, đơn từ, xóa tài khoản của QTV) vẫn chạy trên phần máy chủ (phh-cloud).
- Siêu QTV được cấp tự động: email **bienthuachi@gmail.com** đã được ghi vào `phh_site_config` mục `supreme_admin_email`; tài khoản đầu tiên đăng nhập bằng đúng email này sẽ tự nâng thành Siêu QTV khi liên kết hồ sơ lần đầu (một lần duy nhất). Các tài khoản đăng nhập khác là người chơi thường, hồ sơ chờ QTV duyệt.
- Trình quản lý package: bun từng là chuẩn nhưng có thể không có sẵn; npm hoạt động bình thường (build + test đạt).
- Quy trình chẩn đoán hiệu quả: chạy build/test để phát hiện lỗi (thiếu deps, cấu hình) thay vì đoán lỗi render.
- Đã áp đủ 18 migration vào Supabase theo đúng thứ tự; định lượng dữ liệu kiểm tra đạt.
- Cảnh báo `[phh-cloud] load failed` trong preview là do môi trường localhost xem trước, không phải lỗi code; khắc phục bằng tải lại preview.
- Trạng thái gần nhất: build và 58/58 kiểm thử đều đạt sau khi dọn import thừa trong `phh-cloud.ts`.

## Open questions & assumptions

- Chưa có xác nhận từ người dùng rằng preview hiển thị bình thường sau khi tải lại.
- Giả định email Siêu QTV chưa từng đăng nhập trước khi ghi cấu hình; nếu đã đăng nhập mà chưa thấy quyền, cần kiểm tra lại cơ chế cấp quyền một lần.
- Chưa rõ đầy đủ tính năng các màn hình sau "Nhập phủ" và nhu cầu backend/dữ liệu mở rộng.
- Hướng dẫn phong cách (styling) cụ thể chưa xác định.