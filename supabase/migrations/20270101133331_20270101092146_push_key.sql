/*
# Phủ Hách Hòa — push signing key (migration 18 of 18)

1. New table `public.push_key`: the web-push signing key for device notifications,
   self-generated once per database. Nobody can read it through the web roles — only
   the server uses it. It travels with the data, so moving where the web is hosted
   needs no reconfiguration.

2. Seed: one random key inserted immediately.

3. Notes
- Applied verbatim from the project's shipped migration set.
*/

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
