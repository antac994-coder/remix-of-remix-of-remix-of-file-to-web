# Project memory

## Product intent & audience

- Web "Phủ Hách Hòa" — Vite + React, chủ đề tâm linh / đền phủ Việt Nam.
- Màn hình mở đầu "Nhập phủ" là điểm vào chính trước nội dung chính; trang quản trị tại `/quan-tri` dành cho QTV/Siêu QTV.
- Backend là **Supabase** (Auth + Postgres + RLS); đã chuyển từ Netify Identity sang Supabase Auth.
- Nội dung gồm: 30 câu PHONG VĂN với 120 manh mối, khóa đẩy thông báo, bản ghi nhập liệu, 2 khóa trạng thái trang, 1 cấu hình vòng quay, 23 bảng công khai; 18 file migration (tổng 35 bản ghi).
- Người dùng giao tiếp bằng tiếng Việt; trả lời ngắn gọn, dễ hiểu cho người không chuyên kỹ thuật.

## Brand personality & voice

- Chủ đề tâm linh truyền thống Việt Nam (tên dự án, màn hình "Nhập phủ").
- Giải thích kỹ thuật cho người dùng bằng ngôn từ đơn giản, tránh thuật ngữ chuyên môn.

## Visual design & UX direction

- Luồng trải nghiệm: entry gate "Nhập phủ" trước nội dung chính; routing đa màn hình, có kiểm tra CSS trong bộ test.
- Trang quản trị: **3 thẻ thống kê** đầu trang (tổng người chơi kèm thanh tỉ lệ đã duyệt/chờ duyệt/đang khóa), số liệu lấy trực tiếp từ DB, tự cập nhật sau mỗi thao tác.
- **Responsive mobile cho trang quản trị (mới tinh chỉnh)**:
  - Thẻ thống kê gọn một hàng 3 cột ngay từ màn hình nhỏ, cỡ chữ thu phù hợp.
  - Nút Duyệt/Khóa/Hủy duyệt/Mở khóa to hơn, dàn đều hết bề ngang thẻ hồ sơ trên điện thoại; desktop giữ bố cục cũ; dòng thông tin tự xuống dòng thay vì tràn.
  - Bộ lọc trạng thái: lưới 2 nút một hàng dễ bấm.
  - Nhật ký quản trị trên điện thoại: thẻ xếp chồng (thao tác, thời gian, QTV, người chơi) thay vì bảng cuộn ngang; desktop vẫn dùng bảng.
  - Ô nhập chuyên mục và nút Đăng thông báo dàn rộng hết hàng trên điện thoại.
- Form đăng thông báo (tiêu đề, nội dung, chuyên mục, tùy ghim); nút hành động chỉ hiện khi có quyền; hiển thị tên người chơi đầy đủ.
- Ô tìm kiếm hồ sơ có debounce.
- Nhật ký quản trị ở cuối trang quản trị trên cả hai tab: 4 cột (Thời gian, Quản trị viên, Thao tác, Người chơi), 50 thao tác mới nhất, tự cập nhật.
- Bảng màu/typography cụ thể chưa xác định.

## Decisions, constraints & rationale

- Auth qua Supabase: đăng ký/đăng nhập email + mật khẩu, quên/đổi mật khẩu, đăng xuất.
- Liên kết tài khoản với hồ sơ người chơi nằm trong DB qua hàm bảo mật; chỉ tự liên kết được hồ sơ của chính mình bằng phiên đã xác thực.
- Dữ liệu game do trình duyệt gọi thẳng Supabase với token người dùng; quyền do RLS chặn.
- Các tính năng phụ (thông báo đẩy thiết bị, đơn từ, xóa tài khoản của QTV) chạy trên phần máy chủ (phh-cloud).
- Đã sửa lỗi trang trắng "thiếu biến môi trường Supabase" khi SSR: lazy init kết nối xác thực.
- Trang quản trị: duyệt/hủy duyệt hồ sơ, khóa/mở khóa tài khoản, đăng/ghim/xóa thông báo, xem tóm tắt cấu hình, thẻ thống kê. Quyền nút dựa trên `players:manage`.
- Siêu QTV cấp tự động: email **bienthuachi@gmail.com** ghi trong `phh_site_config` mục `supreme_admin_email`; tài khoản đầu tiên đăng nhập bằng email này tự nâng thành Siêu QTV khi liên kết hồ sơ lần đầu (một lần duy nhất).
- Bảng nhật ký quản trị: DB tự ghi mọi thao tác Duyệt/Hủy duyệt/Khóa/Mở khóa; chỉ QTV có `players:manage` xem/ghi; cần id hồ sơ của QTV đang đăng nhập. Kiểu bảng đã bổ sung vào file khai báo kiểu.
- Package manager: npm hoạt động bình thường (bun có thể không có sẵn).
- Quy trình chẩn đoán: chạy build/test để phát hiện lỗi thay vì đoán lỗi render.
- Đã áp đủ 18 migration theo thứ tự.
- Cảnh báo `[phh-cloud] load failed` trong preview là do môi trường localhost xem trước, không phải lỗi code; khắc phục bằng tải lại preview.
- Trạng thái gần nhất: sau khi tinh chỉnh mobile cho trang quản trị, build và 58/58 kiểm thử đều đạt.

## Open questions & assumptions

- Chờ người dùng xác nhận bố cục mobile mới của trang quản trị trên thiết bị thực.
- Đã xác nhận trước đó: đăng nhập Siêu QTV, duyệt/khóa, nhật ký xuất hiện ở cuối trang quản trị.
- Giả định email Siêu QTV chưa từng đăng nhập trước khi ghi cấu hình; nếu đã đăng nhập mà chưa thấy quyền, cần kiểm tra lại cơ chế cấp quyền một lần.
- Chưa rõ đầy đủ tính năng các màn hình sau "Nhập phủ" và nhu cầu backend/dữ liệu mở rộng.
- Hướng dẫn phong cách (styling) cụ thể chưa xác định.