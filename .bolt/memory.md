# Project memory

## Product intent & audience

- Web "Phủ Hách Hòa" — Vite + React, chủ đề tâm linh / đền phủ Việt Nam.
- Màn hình mở đầu "Nhập phủ" là điểm vào chính trước nội dung chính; trang quản trị tại `/quan-tri` dành cho QTV/Siêu QTV.
- Backend là **Supabase** (Auth + Postgres + RLS); đã hoàn tất chuyển hệ thống tài khoản từ Netify Identity (nhà cung cấp cũ, không còn khả dụng) sang Supabase Auth.
- Nội dung gồm: 30 câu PHONG VĂN với 120 manh mối, khóa đẩy thông báo, bản ghi nhập liệu, 2 khóa trạng thái trang, 1 cấu hình vòng quay, 23 bảng công khai; 18 file migration (một số tách nhiều phần — tổng 35 bản ghi).
- Người dùng giao tiếp bằng tiếng Việt; trả lời ngắn gọn, dễ hiểu cho người không chuyên kỹ thuật.

## Brand personality & voice

- Chủ đề tâm linh truyền thống Việt Nam (tên dự án, màn hình "Nhập phủ").
- Giải thích kỹ thuật cho người dùng bằng ngôn từ đơn giản, tránh thuật ngữ chuyên môn.

## Visual design & UX direction

- Luồng trải nghiệm: entry gate "Nhập phủ" trước nội dung chính; routing đa màn hình, có kiểm tra CSS trong bộ test.
- Trang quản trị: đầu trang có **3 thẻ thống kê** (tổng người chơi kèm thanh tỉ lệ đã duyệt, chờ duyệt, đang khóa), số liệu lấy trực tiếp từ DB và tự cập nhật sau mỗi thao tác duyệt/khóa.
- Form đăng thông báo (tiêu đề, nội dung, chuyên mục, tùy ghim); danh sách hồ sơ có nút hành động (Duyệt/Hủy duyệt/Khóa/Mở khóa) chỉ hiện khi có quyền; tránh biểu tượng không phù hợp, hiển thị tên người chơi đầy đủ (không cắt bớt).
- Ô tìm kiếm hồ sơ có debounce — chỉ tra cứu sau khi người dùng ngừng gõ.
- Bảng "Nhật ký quản trị" hiển thị ở **cuối trang quản trị trên cả hai tab**: 4 cột (Thời gian, Quản trị viên, Thao tác, Người chơi), 50 thao tác mới nhất, tự cập nhật ngay sau mỗi lần duyệt/khóa.
- Bảng màu/typography cụ thể chưa xác định — quan sát thêm từ code khi cần.

## Decisions, constraints & rationale

- Auth hiện tại: đăng ký/đăng nhập email + mật khẩu, quên mật khẩu, đổi mật khẩu, đăng xuất — tất cả qua Supabase Auth.
- Liên kết tài khoản với hồ sơ người chơi (tạo hồ sơ lần đầu, chống trùng email, khóa tài khoản) nằm trong DB qua hàm bảo mật; chỉ tự liên kết được hồ sơ của chính mình bằng phiên đã xác thực.
- Dữ liệu game (hồ sơ, ngân hàng, vòng quay, mật vụ, nhiệm vụ...) do trình duyệt gọi thẳng Supabase với token người dùng; quyền do RLS trong DB chặn như cũ.
- Các tính năng phụ (thông báo đẩy thiết bị, đơn từ, xóa tài khoản của QTV) vẫn chạy trên phần máy chủ (phh-cloud).
- Đã sửa lỗi trang trắng "thiếu biến môi trường Supabase" khi SSR: chuyển việc tạo kết nối xác thực sang chạy khi cần (lazy init).
- Trang quản trị `/quan-tri`: duyệt/hủy duyệt hồ sơ, khóa/mở khóa tài khoản, đăng/ghim/xóa thông báo trang chủ, xem tóm tắt cấu hình, thẻ thống kê đầu trang. Quyền hiển thị nút dựa trên quyền kiểm duyệt (`players:manage`); khách không QTV thấy thông báo không có quyền.
- Siêu QTV được cấp tự động: email **bienthuachi@gmail.com** đã ghi vào `phh_site_config` mục `supreme_admin_email`; tài khoản đầu tiên đăng nhập bằng đúng email này tự nâng thành Siêu QTV khi liên kết hồ sơ lần đầu (một lần duy nhất, đủ mọi quyền). Các tài khoản khác là người chơi thường, hồ sơ chờ QTV duyệt.
- **Bảng nhật ký quản trị (mới)**: DB có bảng nhật ký riêng, tự ghi lại mọi thao tác Duyệt/Hủy duyệt/Khóa/Mở khóa (thời gian, QTV thực hiện, người chơi bị tác động). Chỉ QTV có `players:manage` xem/ghi được. Cần id hồ sơ của QTV đang đăng nhập để ghi log. Kiểu bảng đã bổ sung vào file khai báo kiểu.
- Trình quản lý package: bun từng là chuẩn nhưng có thể không có sẵn; npm hoạt động bình thường (build + test đạt).
- Quy trình chẩn đoán hiệu quả: chạy build/test để phát hiện lỗi (thiếu deps, cấu hình) thay vì đoán lỗi render.
- Đã áp đủ 18 migration vào Supabase theo đúng thứ tự; định lượng dữ liệu kiểm tra đạt.
- Cảnh báo `[phh-cloud] load failed` trong preview là do môi trường localhost xem trước, không phải lỗi code; khắc phục bằng tải lại preview.
- Trạng thái gần nhất: build và 58/58 kiểm thử đều đạt; các cảnh báo bảo mật trong bộ kiểm tra DB là hạng mục cũ, không liên quan bảng nhật ký mới.

## Open questions & assumptions

- Đang chờ người dùng xác nhận: đăng nhập Siêu QTV, thực hiện duyệt/khóa, kiểm tra nhật ký xuất hiện ở cuối trang quản trị.
- Giả định email Siêu QTV chưa từng đăng nhập trước khi ghi cấu hình; nếu đã đăng nhập mà chưa thấy quyền, cần kiểm tra lại cơ chế cấp quyền một lần.
- Chưa rõ đầy đủ tính năng các màn hình sau "Nhập phủ" và nhu cầu backend/dữ liệu mở rộng.
- Hướng dẫn phong cách (styling) cụ thể chưa xác định.