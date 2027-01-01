# Project memory

## Product intent & audience

- Web "Phủ Hách Hòa" — Vite + React, chủ đề tâm linh / đền phủ Việt Nam.
- Màn hình mở đầu "Nhập phủ" là điểm vào chính trước nội dung chính; trang quản trị tại `/quan-tri` dành cho QTV/Siêu QTV.
- Backend là **Supabase** (Auth + Postgres + RLS); đã chuyển từ Netify Identity sang Supabase Auth.
- Nội dung gồm: 30 câu PHONG VĂN với 120 manh mối, khóa đẩy thông báo, bản ghi nhập liệu, 2 khóa trạng thái trang, 1 cấu hình vòng quay, 23 bảng công khai; 18 file migration.
- Người dùng giao tiếp bằng tiếng Việt; trả lời ngắn gọn, dễ hiểu cho người không chuyên kỹ thuật.

## Brand personality & voice

- Chủ đề tâm linh truyền thống Việt Nam (tên dự án, màn hình "Nhập phủ").
- Giải thích kỹ thuật bằng ngôn từ đơn giản, tránh thuật ngữ chuyên môn.

## Visual design & UX direction

- Luồng trải nghiệm: entry gate "Nhập phủ" trước nội dung chính; routing đa màn hình, có kiểm tra CSS trong bộ test.
- **Chiến lược responsive đã thống nhất**: mobile dùng thẻ xếp chồng (thay bảng cuộn ngang), desktop giữ bảng; nút hành động to, dàn đều hết bề ngang thẻ; chữ dài tự xuống dòng; bộ lọc/bộ chọn dạng lưới 2 nút một hàng.
- Trang quản trị: 3 thẻ thống kê đầu trang (tổng người chơi + thanh tỉ lệ đã duyệt/chờ/khóa), lấy trực tiếp từ DB, tự cập nhật sau mỗi thao tác.
- Đã tinh chỉnh mobile cho trang quản trị: thẻ thống kê 3 cột một hàng, nút Duyệt/Khóa/Hủy duyệt/Mở khóa to, bộ lọc 2 cột, nhật ký thẻ xếp chồng, ô đăng thông báo dàn rộng.
- Trang hồ sơ cá nhân: các nút chính dài hết hàng, to hơn; tab chọn mục (Hồ sơ, Tài sản, Tráp lễ…) lưới 2 cột.
- Danh sách người chơi trong trang QTV: bảng hồ sơ OC, tài khoản QTV, danh sách người chơi → thẻ xếp chồng trên mobile; nút Duyệt/Sửa/Khóa/Xóa to; nút Duyệt ở mục chờ duyệt và "+ Thêm hồ sơ OC" cũng nới to.
- **Chi tiết hồ sơ OC (mới)**: bấm vào thẻ OC (mobile) hoặc dòng bảng (desktop) trong mục "Nhân sự, OC & Chức sắc" mở hộp thoại chi tiết dùng chung của trang QTV — hiển thị tên, phe/nhóm, phẩm hàm, chính tuyến, trạng thái duyệt, ghi chú kèm nhãn trạng thái; bên trong có nút hành động theo quyền (Duyệt/Thu hồi duyệt, Cấp/Thu hồi chính tuyến, Phong/Giáng phẩm hàm, Đóng).
- Form đăng thông báo (tiêu đề, nội dung, chuyên mục, tùy ghim); nút hành động chỉ hiện khi có quyền; hiển thị tên người chơi đầy đủ; ô tìm kiếm hồ sơ có debounce.
- Nhật ký quản trị ở cuối trang quản trị cả hai tab: 4 cột (Thời gian, Quản trị viên, Thao tác, Người chơi), 50 thao tác mới nhất, tự cập nhật.
- Bảng màu/typography cụ thể chưa xác định.

## Decisions, constraints & rationale

- Auth qua Supabase: đăng ký/đăng nhập email + mật khẩu, quên/đổi mật khẩu, đăng xuất.
- Liên kết tài khoản với hồ sơ người chơi qua hàm bảo mật trong DB; chỉ tự liên kết được hồ sơ của chính mình bằng phiên đã xác thực.
- Dữ liệu game do trình duyệt gọi thẳng Supabase với token người dùng; quyền do RLS chặn.
- Các tính năng phụ (thông báo đẩy thiết bị, đơn từ, xóa tài khoản của QTV) chạy trên phần máy chủ (phh-cloud).
- Đã sửa lỗi trang trắng "thiếu biến môi trường Supabase" khi SSR: lazy init kết nối xác thực.
- Trang quản trị: duyệt/hủy duyệt hồ sơ, khóa/mở khóa tài khoản, đăng/ghim/xóa thông báo, xem tóm tắt cấu hình, thẻ thống kê. Quyền nút dựa trên `players:manage`.
- Siêu QTV cấp tự động: email cấu hình trong `phh_site_config` mục `supreme_admin_email`; tài khoản đầu tiên đăng nhập bằng email này tự nâng thành Siêu QTV khi liên kết hồ sơ lần đầu (một lần duy nhất).
- Bảng nhật ký quản trị: DB tự ghi mọi thao tác Duyệt/Hủy duyệt/Khóa/Mở khóa; chỉ QTV có `players:manage` xem/ghi; cần id hồ sơ của QTV đang đăng nhập. Kiểu bảng đã bổ sung vào file khai báo kiểu.
- Trang QTV có hộp thoại (dialog) dùng chung cho các thao tác/xem chi tiết; tái sử dụng cho màn chi tiết OC.
- Package manager: npm hoạt động bình thường (bun có thể không có sẵn).
- Quy trình chẩn đoán: chạy build/test để phát hiện lỗi thay vì đoán lỗi render.
- Đã áp đủ 18 migration theo thứ tự.
- Cảnh báo `[phh-cloud] load failed` trong preview là do môi trường localhost xem trước, không phải lỗi code; khắc phục bằng tải lại preview.
- Trạng thái gần nhất: sau khi thêm màn chi tiết hồ sơ OC, build và 58/58 kiểm thử đều đạt.

## Open questions & assumptions

- Chờ người dùng xác nhận bố cục mobile mới (trang quản trị, trang hồ sơ, danh sách người chơi) và hộp thoại chi tiết OC trên thiết bị thực.
- Đã xác nhận trước đó: đăng nhập Siêu QTV, duyệt/khóa, nhật ký xuất hiện ở cuối trang quản trị.
- Giả định email Siêu QTV chưa từng đăng nhập trước khi ghi cấu hình; nếu đã đăng nhập mà chưa thấy quyền, cần kiểm tra lại cơ chế cấp quyền một lần.
- Việc tinh chỉnh mobile gần như phủ khắp các màn hình chính; chưa rõ còn màn hình nào cần tối ưu tiếp.
- Chưa rõ đầy đủ tính năng các màn hình sau "Nhập phủ" và nhu cầu backend/dữ liệu mở rộng.
- Hướng dẫn phong cách (styling) cụ thể chưa xác định.