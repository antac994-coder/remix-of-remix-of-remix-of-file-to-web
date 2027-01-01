-- Khóa ký thông báo thiết bị, tự sinh một lần cho mỗi cơ sở dữ liệu. Không ai đọc được qua web;
-- chỉ máy chủ dùng. Đi theo dữ liệu nên đổi nơi đăng web không phải cấu hình lại.
CREATE TABLE public.push_key (
  only_row boolean PRIMARY KEY DEFAULT true CHECK (only_row),
  seed text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON public.push_key FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.push_key TO service_role;
ALTER TABLE public.push_key ENABLE ROW LEVEL SECURITY;
INSERT INTO public.push_key (seed) VALUES (gen_random_uuid()::text || gen_random_uuid()::text);
