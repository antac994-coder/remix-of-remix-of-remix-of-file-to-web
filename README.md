# Phủ Hách Hòa

Trang web chủ đề tâm linh – đền phủ Việt Nam: màn "Nhập phủ", khu người chơi (hồ sơ, tài sản, tráp lễ, nhiệm vụ, bản đồ) và trang quản trị `/quan-tri` dành cho QTV / Siêu QTV.

## Công nghệ

- Vite + React (khung trang, định tuyến)
- Nội dung tĩnh do các script trang (thư mục `public/phh/`) "tiếp quản" và vẽ tiếp
- Tailwind CSS biên dịch sẵn bằng `npm run build:phh-css` (có kiểm thử tự động bảo đảm CSS không bị lỗi thời)
- Supabase: đăng nhập email/mật khẩu, dữ liệu và phân quyền (RLS)
- Kiểm thử: Vitest (58 bài kiểm thử)

## Cài đặt & chạy

Cần Node.js và npm.

```sh
git clone <repository-url>
cd <repository-name>
npm i
npm run dev
```

Biến môi trường Supabase đã có sẵn trong `.env` (không đưa lên Git).

## Các lệnh chính

| Lệnh | Việc làm |
| --- | --- |
| `npm run dev` | Chạy máy phát triển |
| `npm run build` | Biên bản dựng sản phẩm |
| `npm test` | Chạy toàn bộ kiểm thử |
| `npm run lint` | Kiểm tra chuẩn code (hiện còn một số lỗi định dạng, chưa đưa vào CI) |
| `npm run build:phh-css` | Tạo lại CSS Tailwind cho các trang tĩnh (chạy lại sau khi đổi lớp giao diện trong `content/` hoặc `public/phh/`) |

## Cấu trúc chính

- `src/routes/` — các màn hình (trang chính, quản trị, đơn từ, kiến trúc)
- `content/` — nội dung HTML tĩnh của trang chính
- `public/phh/` — script trang, dữ liệu, CSS biên dịch sẵn
- `supabase/migrations/` — lịch sử thay đổi cơ sở dữ liệu
- `src/test/` — bộ kiểm thử (bao gồm bài kiểm thử đồng bộ CSS)
- `.github/workflows/ci.yml` — tự động dựng bản và chạy kiểm thử với mỗi lần đẩy lên GitHub
