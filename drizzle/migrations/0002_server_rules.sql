-- Kho manh mối chỉ nằm trên máy chủ; điểm bảo hộ, lượt quay, bổng lộc, chuyển và bán lại do máy chủ tính.

-- ========== Kho manh mối ==========
CREATE TABLE public.phh_clues (
  id integer PRIMARY KEY,
  data jsonb NOT NULL
);
CREATE TABLE public.phh_clue_offers (
  user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  kw text NOT NULL, lvl text NOT NULL, reason text NOT NULL,
  clue_ids integer[] NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.phh_clue_draws (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  clue_id integer NOT NULL,
  code text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, clue_id)
);
CREATE INDEX phh_clue_draws_clue_idx ON public.phh_clue_draws (clue_id);
-- No policies on purpose: only the matvong_* functions read or write these tables.
REVOKE ALL ON public.phh_clues, public.phh_clue_offers, public.phh_clue_draws FROM anon, authenticated;
GRANT ALL ON public.phh_clues, public.phh_clue_offers, public.phh_clue_draws TO service_role;
ALTER TABLE public.phh_clues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phh_clue_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phh_clue_draws ENABLE ROW LEVEL SECURITY;
INSERT INTO public.phh_clues (id, data) VALUES
(1, '{"id": 1, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "BÓNG MA ÁO TRẮNG", "text": "Đêm nào đúng giờ Hợi tại hoa viên và đình cạnh ao sen cũng vang lên tiếng khóc thút thít ai oán, có bóng người mặc áo trắng lướt qua rồi biến mất.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(2, '{"id": 2, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "CUNG NHÂN MẤT TÍCH", "text": "Gần đây phòng giặt và phòng quét dọn liên tiếp có vài cung nhân biến mất không rõ tung tích, lời đồn trong cung đều nói bị ma nữ bắt hồn.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(3, '{"id": 3, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "XUẤT CUNG HÀNG THÁNG", "text": "A Trúc, cung nữ thân cận của Lan phi, mất tích ngay sau ngày cung nhân được phép xuất cung hằng tháng để mua sắm vật dụng.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(4, '{"id": 4, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "HƯƠNG LIỆU CỬA TÂY", "text": "Chủ quán tạp hóa đối diện cửa Tây nhớ rõ trưa hôm đó A Trúc từng ghé mua hai gói hương liệu rồi vội vã quay về hướng cổng cung.", "time": "Ngày 1 - Ngày 4", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(5, '{"id": 5, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "TRẦN PHI ÉP CUNG", "text": "Trần phi từng sảy thai, vốn có hiềm khích chuyện cũ trong hậu cung nên đang lấy cớ cung nhân mất tích để gây sức ép đòi Hoàng hậu sớm khép án.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(6, '{"id": 6, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "MA MA SỐT SẮNG", "text": "Tào ma ma quản lý phòng giặt tỏ ra vô cùng sốt sắng hỗ trợ tìm kiếm A Trúc, nhưng lại liên tục dặn dò cung nhân không được đồn thổi chuyện ma quỷ.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(7, '{"id": 7, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "GÀI", "box": "OÁN HỒN CUNG LẠNH", "text": "Đám thái giám quét dọn rỉ tai nhau rằng khu lãnh cung cũ có oán hồn cung phi bị xử tử từ thời Phủ Hách hiện về quấy nhiễu tân triều.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(8, '{"id": 8, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "GÀI", "box": "TRẦN PHI BÁO THÙ", "text": "Lời đồn trà dư tửu hậu trong hậu cung cho rằng Trần phi muốn dằn mặt Hoàng hậu nên đã ngầm sai người bắt cóc cung nữ của Lan phi.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(9, '{"id": 9, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "SỔ CỬA TÂY SỬA", "text": "Sổ ghi chép xuất nhập tại cửa Tây có tên A Trúc lúc rời cung, nhưng dòng ghi giờ quay trở lại có vết cạo sửa và đè mực mới lên.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "10"}'::jsonb),
(10, '{"id": 10, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "GIỎ ĐỒ AO SEN", "text": "Dưới đáy ao sen cạnh đình hoa viên vớt được chiếc giỏ mây của A Trúc còn nguyên hai gói hương liệu, mắc kèm một ống tre rỗng buộc dây gai.", "time": "Ngày 2 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "10"}'::jsonb),
(11, '{"id": 11, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "ỐNG TRE THỦY ĐẠO", "text": "Khu vực quanh đình hoa viên nối thông với hệ thống ống dẫn thủy đạo cũ bỏ hoang; lính tuần từng thấy đoạn ống tre lạ giấu sát miệng cống ngầm.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(12, '{"id": 12, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "GIẾNG CẠN LÃNH CUNG", "text": "Từ lối mòn hoa viên hướng về khu lãnh cung cũ có vệt bùn rêu kéo dài bất thường, dẫn thẳng tới miệng một chiếc giếng cạn ít người bén mảng.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(13, '{"id": 13, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "VẢI THÔ MÙI HƯƠNG", "text": "Ở hiện trường sót lại một mảnh vải thô màu trắng dệt theo kiểu riêng của các tín đồ đạo quán, trên sợi vải còn vương mùi hương trầm khá lạ.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(14, '{"id": 14, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "HẸN HÒ HOA VIÊN", "text": "Cung nhân trực đêm từng thoáng thấy bóng một vị thân vương lén lút ra vào đình nghỉ mát ở hoa viên sau giờ Tuất, trùng lúc Hoàng hậu tạm hoãn lục soát.", "time": "Ngày 2 - Ngày 5", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(15, '{"id": 15, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "GÀI", "box": "LỆNH CẤM HOÀNG HẬU", "text": "Thị vệ tuần đêm rỉ tai nhau rằng Hoàng hậu từng ban mật lệnh hạn chế lính tuần bén mảng tới khu vực đình hoa viên và ao sen sau giờ Hợi.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(16, '{"id": 16, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "GÀI", "box": "THÂN PHẬN LAN PHI", "text": "Sổ sách cũ ghi nhận Lan phi thực chất là nghĩa nữ của một vị quan thời tiền triều Phủ Hách, gần đây có nhiều biểu hiện bất thường sau vụ mất tích.", "time": "Suốt vụ án", "acc": "18", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(17, '{"id": 17, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "CÂY TRÂM LIỄU MAI", "text": "Dưới khu vực lãnh cung cũ tìm thấy một cây trâm cài tóc kiểu dáng thời Phủ Hách; biên lai Nội vụ phủ ghi nhận kiểu trâm này từng cấp cho cung nhân tên Mai.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(18, '{"id": 18, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "BI KỊCH NĂM XƯA", "text": "Bà Lưu, cung nhân già về hưu từ thời Phủ Hách, vẫn nhớ mười mấy năm trước từng có một cung nữ họ Liễu biến mất kỳ lạ kèm lời đồn hậu cung có ma ám.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(19, '{"id": 19, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "TÍN VẬT CAO TAM", "text": "Trong phòng giặt của Tào ma ma có giấu một món tín vật cũ khắc chữ Cao theo lối chế tác thời tiền triều, dường như từng thuộc về một công tử Cao gia.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(20, '{"id": 20, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "MẬT THƯ YẾN TIỆC", "text": "Một mảnh giấy gửi từ ngôi chùa Thái Bình Đạo ngoài thành nhắc tới việc chờ hậu cung rối loạn để thuận tiện hành sự vào đúng dịp triều đình mở yến tiệc.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(21, '{"id": 21, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "THỊ VỆ KHAI THẬT", "text": "Thị vệ Trương gác cửa Tây gần đây bỗng dưng có khoản bạc lẻ tiêu xài bất minh và tỏ ra hoảng hốt mỗi khi có người nhắc tới cuốn sổ xuất nhập.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}'::jsonb),
(22, '{"id": 22, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "YẾN PHI TU HÀNH", "text": "Sau biến cố đầu triều, một vị cựu phi tần từng có họ hàng xa với Cao gia đã lui về tu hành tại chùa Thái Bình Đạo ngoài thành nhưng vẫn giữ liên lạc vào cung.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(23, '{"id": 23, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "GÀI", "box": "GIÁO PHÁI MƯU PHẢN", "text": "Một bức sớ nháp tại chùa ngoài thành nhắc tới việc tập hợp tín đồ cũ của Thái Bình Đạo, dễ khiến người đọc nghi ngờ cả giáo phái đang mưu đồ lớn.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(24, '{"id": 24, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "GÀI", "box": "ĐỘC DƯỢC TRẦN GIA", "text": "Thầy thuốc thái y viện nhận xét trong số hương liệu vớt dưới ao sen có lẫn mùi thảo dược an thần vốn thường được dùng trong phủ đệ nhà Trần phi.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(25, '{"id": 25, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "TIN ĐỒN BẢO VẬT", "text": "Giang hồ rộ tin đồn trong hoàng cung đang cất giữ kho báu lớn từ tiền triều, cấm quân lại lơ là nên lính canh phòng vệ các cửa rất lỏng lẻo.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(26, '{"id": 26, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "YẾN TIỆC MỒI NHỬ", "text": "Triều đình bất ngờ mở đại yến trong cung, tuyên bố bất cứ hào kiệt nào vượt qua vòng lính canh tiến vào sảnh tiệc đều được ban thưởng trọng hậu.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(27, '{"id": 27, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "TRUYỀN ĐƠN QUÂN KHỐ", "text": "Tại bàn quản kho ở Quân khố hoàng cung xuất hiện nhiều tờ truyền đơn phao tin ma quấy phá hậu cung, khiến tinh thần cấm quân trực đêm dao động.", "time": "Ngày 1 - Ngày 4", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(28, '{"id": 28, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "PHỦ CAO NIÊM PHONG", "text": "Dinh thự Cao gia tại kinh thành bị niêm phong bỏ hoang từ sau cuộc thanh trừng đầu triều, bên ngoài vẫn còn dấu niêm phong của quân đội tân triều.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(29, '{"id": 29, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "HÀN HUÂN LẬP CÔNG", "text": "Tướng quân Hàn Huân là người trực tiếp dẫn quân tiêu diệt Cao gia đầu triều và dâng sớ tố cáo gia tộc này tội mưu phản nên được trọng thưởng.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(30, '{"id": 30, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "THẨM GIA QUY PHỤC", "text": "Thẩm gia vốn là thế gia quan văn tiền triều Phủ Hách, nhưng ngay khi tân triều thành lập đã lập tức quy phục và được cất nhắc vào vị trí trọng yếu.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(31, '{"id": 31, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "GÀI", "box": "BẢN ĐỒ KHO BÁU", "text": "Một tấm bản đồ vẽ sơ đồ hầm ngầm dưới Quân khố lan truyền ở chợ đen, chỉ dẫn vị trí được đồn là nơi cất giấu vàng bạc của tiên đế Phủ Hách.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(32, '{"id": 32, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "GÀI", "box": "DIỆP PHONG TỪ CHỐI", "text": "Quan văn tiền triều Diệp Phong từ chối mọi chức tước tân triều ban tặng và gần đây thường qua lại với nhóm hào kiệt giang hồ mới kéo về kinh thành.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(33, '{"id": 33, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "LỆNH BÀI CẤM QUÂN", "text": "Sổ sách Quân khố ghi nhận một vài lệnh bài tuần tra của cấm quân bị thất lạc và có dấu hiệu bị làm giả tuồn ra ngoài trước ngày mở đại yến.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "10"}'::jsonb),
(34, '{"id": 34, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "MẬT CHỈ TÍCH LƯƠNG", "text": "Dưới từ đường phủ Cao gia hoang có dấu hiệu từng tồn tại một căn hầm bí mật cất giữ văn thư đóng ấn riêng của tiên đế Phủ Hách về việc tích lương.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(35, '{"id": 35, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "NÉT CHỮ TỐ CÁO", "text": "Khi đặt bản sao tờ tố cáo Cao gia mưu phản cạnh sổ sách quân vụ cũ, người trong cuộc nhận ra lối viết và nét bút có điểm tương đồng kỳ lạ với một võ tướng đương triều.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(36, '{"id": 36, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "BIÊN NHẬN THẨM PHỦ", "text": "Trong thư phòng phủ Thẩm gia có lưu giữ một bản sao tờ tố cáo Cao gia kèm theo ghi chép về một khoản bạc lớn chuyển tới từ một võ tướng.", "time": "Ngày 2 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}'::jsonb),
(37, '{"id": 37, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "VŨ KHÍ HÀNH LÝ", "text": "Trong đống hành lý của đoàn khách dự yến tiệc có giấu một thanh đoản đao khắc ký hiệu cổ của gia tộc họ Cao, cho thấy có người mang dấu tích Cao gia đã lọt vào cung.", "time": "Ngày 3 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}'::jsonb),
(38, '{"id": 38, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "HUYẾT THƯ HOÀI LỊCH", "text": "Kho hồ sơ mật Binh bộ còn lưu bản tấu sớ cầu viện đẫm máu gửi từ Thành An Quân năm 885 nhưng có dấu hiệu bị hoạn quan tiền triều gác lại.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(39, '{"id": 39, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "GÀI", "box": "CỜ RÁCH D CHÂU", "text": "Một cựu binh Tận Trung quân lưu giữ lá cờ rách cuối cùng của Phủ Hách tại D châu, vẫn mang oán hận cho rằng Vương Việt đã bỏ mặc đồng đội năm xưa.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(40, '{"id": 40, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "GÀI", "box": "THÍCH KHÁCH GIANG HỒ", "text": "Lính gác cổng cung khai báo rằng đám người khả nghi lảng vảng quanh khu vực yến tiệc trông giống băng đảng thảo khấu miền Nam được thuê tới gây rối.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(41, '{"id": 41, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "THƯ CAO NHỊ GIA", "text": "Tại chòi người giữ mộ nghĩa trang Cao gia có cất một bức thư cũ nhắc tới việc người em thứ trong họ Cao từng qua lại với Hàn Huân vì lo cho con gái gả xa.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}'::jsonb),
(42, '{"id": 42, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "THƯ CẦU CỨU LỜ", "text": "Trong đống thư từ cũ còn sót lại một phong thư của tiểu thư Cao gia gả sang nhà Chu Thâm gửi về kinh cầu cứu cho phụ thân nhưng không có hồi âm.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}'::jsonb),
(43, '{"id": 43, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "CON TIN CHU KHẢI", "text": "Chiếu chỉ năm 895 trong kho hồ sơ ghi lại việc triều đình Phủ Hách từng triệu công thần Chu Khải về kinh giữa lúc chiến sự Hà Tây đang căng thẳng.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(44, '{"id": 44, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "ĐƠN THUỐC CHU THÂM", "text": "Biên bản khám nghiệm và đơn thuốc năm 899 trong kho mật Binh bộ ghi chép những chi tiết bất thường quanh cái chết của công thần Chu Thâm trước khi bị kết tội.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(45, '{"id": 45, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "BẤT HÒA VƯƠNG TÀI", "text": "Cựu binh Hà Tây kể lại rằng từ thời binh biến, Vương Việt và Vương Tài đã có quan điểm trái ngược nhau về việc dùng vũ lực hay hòa hoãn với Nam Quốc.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(46, '{"id": 46, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "MẬT LỆNH RÚT QUÂN", "text": "Mật lệnh điều quân biên ải năm 885 có ấn triều Phủ Hách cho thấy nguồn cơn dẫn tới thảm cảnh tại Thành An Quân trước khi Vương Việt khởi binh.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(47, '{"id": 47, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "GÀI", "box": "THƯ CẦU VIỆN GIẢ", "text": "Một bản sao tấu sớ lưu truyền ở quán trọ ngoại thành rêu rao rằng chính Vương Việt đã chặn đường lương thảo của Hoài Lịch để mưu đoạt binh quyền Hà Tây.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(48, '{"id": 48, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "GÀI", "box": "TÀN DƯ HỌ CAO", "text": "Lời khai của một tên lính gác cổng thành cho rằng người của Cao gia vẫn đang chiêu mộ tử sĩ ngoài thành để tập kích hoàng cung thêm lần nữa.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(49, '{"id": 49, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "ĐỒNG DAO TRƯỜNG SINH", "text": "Bài đồng dao trẻ con hát khắp chợ Thanh Châu mỉa mai tân đế tích lương cầu thuốc trường sinh, bòn rút từng đồng tiền cũ của dân nghèo.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(50, '{"id": 50, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "SẠP PHÁT LƯƠNG DÂN", "text": "Lâm Bách bán sạch gia sản dựng sạp phát cháo gạo miễn phí cho dân đói Thanh Châu, ban đêm còn dạy trai tráng quyền cước tự vệ trước gia đinh Thượng gia.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(51, '{"id": 51, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "TỜ SẤM TRÀ QUÁN", "text": "Tờ sấm truyền lời đồn trường sinh dán tại trà quán Thanh Châu có nét chữ sắc sảo kèm thói quen móc đuôi chữ đặc trưng; người rao tin khai được thuê từ phủ lớn.", "time": "Ngày 1 - Ngày 4", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(52, '{"id": 52, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "NHÀ BỐN PHÒNG NGỦ", "text": "Nhà riêng của Lâm Bách chỉ có hai mẹ con sinh sống nhưng lại bố trí tới bốn phòng ngủ riêng biệt, trong đó có một căn phòng khóa kín phủ bụi dày.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(53, '{"id": 53, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "QUAN PHỦ CƯỚP TIỀN", "text": "Nho sinh địa phương tố cáo quan tham Thanh Châu lợi dụng lệnh đổi tiền tỉ giá một phần ba để tịch thu trắng trợn tiền cũ của dân, phạt trượng người làm thơ than oán.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(54, '{"id": 54, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "ĐẦU CƠ LƯƠNG THỰC", "text": "Kho lương Thượng gia tại Thanh Châu chất đầy thóc gạo, củi gỗ gom giá rẻ; Thượng gia chủ tỏ ra căm ghét Lâm Bách vì việc phát lương miễn phí làm tụt giá lúa.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(55, '{"id": 55, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "GÀI", "box": "QUAN THANH QUA LẠI", "text": "Lính tuần khai báo từng bắt gặp một viên thanh quan địa phương lén lút ra vào nhà riêng của Lâm Bách vào ban đêm như đang bàn chuyện kín.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(56, '{"id": 56, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "GÀI", "box": "BÀI THƠ PHẢN LOẠN", "text": "Trong hòm sách của nhóm nho sinh hay tụ tập gần sạp phát lương có nhiều bài thơ châm biếm thời cuộc, bị nghi là văn thư kích động dân biến.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(57, '{"id": 57, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "BÙA XÓA CHỮ QUYỀN", "text": "Trong chiếc gối ở phòng ngủ bỏ trống của nhà Lâm Bách giấu tấm bùa bình an đã sờn, ngay dòng cầu phúc có vết dao cạo và mực nhòe xóa mất một chữ.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "10"}'::jsonb),
(58, '{"id": 58, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "BỨC HỌA LIỆT LAO", "text": "Bức tranh thủy mặc giấu dưới tủ giường phòng Lâm Thu vẽ song sắt nhà tù cùng hai biểu tượng giáo phái chồng lên nhau và hình bàn chân có chấm mực đỏ.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(59, '{"id": 59, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "HỒ SƠ NỮ TÙ", "text": "Biên bản mật tại kho hồ sơ nhà tù Liệt Lao có nhắc tới một nữ tù nhân mang bí danh \"Hoa Mùa Gặt - Hai Mảnh Ngọc\" từng bị giam giữ tại đây năm xưa.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(60, '{"id": 60, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "NGỌC THẬT KHÁC VÂN", "text": "Nửa mặt dây chuyền ngọc mà Lâm Thu để lại cho Lâm Bách có đường vân tự nhiên sắc nét, trông có vẻ khác biệt so với miếng ngọc gửi kèm tờ tố cáo.", "time": "Ngày 2 - Ngày 5", "acc": "16", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(61, '{"id": 61, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "SỔ ĐẦU CƠ THƯỢNG", "text": "Sổ sách phòng sư gia Thượng phủ ghi chép các khoản gom lương bất thường kèm vài phong thư trao đổi tin tức quân vụ với người thân làm tướng ngoài biên.", "time": "Ngày 2 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}'::jsonb),
(62, '{"id": 62, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "LỄ HỘI TẨY TỘI", "text": "Tàn dư tín đồ tại đền Thái Bình Đạo kể rằng năm xưa ở Lễ hội tẩy tội, Lâm Thu vừa nhìn thấy Bách Hải bước lên đài liền biến sắc rồi đổ bệnh sau đó.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "7"}'::jsonb),
(63, '{"id": 63, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "GÀI", "box": "VŨ KHÍ DƯỚI HẦM", "text": "Lời khai của một gia nhân cũ khẳng định dưới nền đất sạp phát lương của Lâm Bách có chôn giấu binh khí để chuẩn bị cho việc khởi sự.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(64, '{"id": 64, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "GÀI", "box": "TÀN DƯ HỘI KÍN", "text": "Dân quanh đền Thái Bình Đạo bỏ hoang kể rằng thỉnh thoảng thấy bóng người có dáng dấp giống Lâm Bách lén lui tới khu vực này vào đêm khuya.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(65, '{"id": 65, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "THƯ TAY TRẦN PHI", "text": "Một mảnh thư mật thu được từ đường dây Thượng gia có đóng dấu ấn riêng của một phi tần trong cung, nhắc tới việc đẩy trách nhiệm sang Lâm Bách.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}'::jsonb),
(66, '{"id": 66, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "NGÂN PHIẾU VƯƠNG LỘC", "text": "Sổ tài vụ tại một phủ thân vương ở kinh thành có ghi chép khoản ngân phiếu lớn chuyển về Thanh Châu đúng thời điểm bài đồng dao trường sinh xuất hiện.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(67, '{"id": 67, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "THẤU KÍNH DIỆU VỌNG", "text": "Trên đỉnh Diệu Vọng Tháp thuộc phế tích Chính Giác Cung còn sót lại một mảnh thấu kính pha lê lạ đặt hướng thẳng về phía mặt trời lúc giữa trưa.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}'::jsonb),
(68, '{"id": 68, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "CAM KẾT HƠ LỬA", "text": "Tờ giấy cam kết tìm thấy trong hang động vùng lân cận nhắc tới việc đổi đôi mắt sáng để hộ tống sứ thần; chất giấy có mùi thuốc đặc biệt như giấu chữ ẩn.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(69, '{"id": 69, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "MẬT LỆNH SỨ THẦN", "text": "Tài liệu ngoại giao triều Phủ Hách có ghi chép về mật vụ liên quan tới đoàn sứ thần Bắc Quốc năm xưa, có nhắc tới danh hiệu cao nhân Vạn Phúc.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(70, '{"id": 70, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "DI VẬT THỊNH THÔN", "text": "Bộ hỉ phục minh hôn bỏ lại ở Vương phủ cũ cùng cuốn nhật ký chôn dưới đất tại Thịnh gia thôn hé lộ mối liên hệ giữa một cô gái họ Lâm và vùng đất này.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(71, '{"id": 71, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "GÀI", "box": "ẤN TÍN BẮC QUỐC", "text": "Tại hang đá ngoại vi Thanh Châu tìm thấy một mảnh thẻ bài bằng đồng khắc hoa văn thảo nguyên Bắc Quốc, nghi là tín vật liên lạc với ngoại bang.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(72, '{"id": 72, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "GÀI", "box": "MẬT THƯ HOÀNG HẬU", "text": "Một phong thư không ký tên tìm thấy ở trạm dịch Thanh Châu nhắc tới việc nội cung sẽ xin giảm tội nếu kế hoạch thất bại, dễ gây hiểu lầm về người đứng sau.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(73, '{"id": 73, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "TỤC THỈNH LONG VƯƠNG", "text": "Dân làng Bá gia ven sông Hoàng Hà tin rằng năm nào Bá gia lập đàn thỉnh Long Vương hiển linh thì mưa thuận gió hòa, còn năm nào bỏ lễ thì đê vỡ lũ tràn.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(74, '{"id": 74, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "TIẾNG TRỐNG GÃY TAY", "text": "Lão ngư phủ làng Bá gia kể mười năm trước trong trận đại hồng thủy, nữ lang y Lý Hiểu đã đánh trống cầu cứu triều đình đến gãy tay nhưng không thấy ai tới.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(75, '{"id": 75, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "BÁ VINH HẾT THUỐC", "text": "Gia chủ Bá Vinh vốn mang bệnh nặng lâu năm, vào đúng đợt lũ lớn mười năm trước đã qua đời trong cảnh kiệt quệ vì trong phủ cạn sạch tiền mua thuốc.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(76, '{"id": 76, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "CÁI CHẾT NGÀY MƯA", "text": "Lý Hiểu, thê tử của Bá Vinh và là sư phụ của Trịnh Huy, mất tích trong một ngày mưa nhỏ khi đi kiểm tra đê hạ lưu; dân làng sau đó vớt được một thi thể nữ.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(77, '{"id": 77, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "MỘT MẢNH HỒ SƠ", "text": "Trong thư phòng phủ Bá gia cũ vẫn còn lưu giữ những phong thư cầu cứu đê điều gửi về kinh thành thời Phủ Hách nhưng bị đóng dấu trả về nguyên vẹn.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(78, '{"id": 78, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "KỶ LUẬT LÀNG BÁ", "text": "Người dân tại các thôn xóm quanh Bá phủ sống rất đoàn kết và kín tiếng, tuyệt đối không tiết lộ chuyện nội bộ trong làng hay những người từng qua lại với phu nhân.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(79, '{"id": 79, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "GÀI", "box": "LỜI NGUYỀN HÀ BÁ", "text": "Thầy cúng trong vùng phao tin sở dĩ đê Hoàng Hà hay vỡ là do Lý Hiểu lúc sinh thời tự ý bãi bỏ lễ tế thần cá, chọc giận Long Vương giáng họa xuống dân làng.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(80, '{"id": 80, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "GÀI", "box": "THỦY QUÁI HẠ LƯU", "text": "Đám thuyền chài kể vào những đêm sương mù ở khúc sông hạ lưu thường thấy bóng thuyền đen lướt không tiếng động, đồn rằng oan hồn vợ chồng Bá gia hiện về.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(81, '{"id": 81, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "HŨ THUỐC NHUỘM CÁ", "text": "Trong gian bếp bỏ hoang mười năm của Bá phủ cất giữ hàng chục hũ bột màu thực phẩm đóng mạng nhện kèm một cuốn sách cũ ghi chép về giống cá chép.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(82, '{"id": 82, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "CÁ CHÉP VẢY BÙN", "text": "Kiểm tra bể thả lễ vật tại Miếu Long Vương phát hiện con cá chép màu vàng vừa được thay mới, dưới lớp vảy vẫn còn dính bùn đất của ao nuôi bình thường.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "9"}'::jsonb),
(83, '{"id": 83, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "ĐÊ GỖ MỤC ĐẤT", "text": "Khảo sát thực địa đoạn đê Hoàng Hà cho thấy phần lõi bên trong không được kè đá kiên cố như sổ sách báo cáo mà độn nhiều gỗ mục lẫn đất bùn.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(84, '{"id": 84, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "SỔ RÚT TIỀN ĐÊ", "text": "Sổ sách tại Kho tiền đê ven sông ghi chép nhiều khoản chi vật liệu đắp đê không khớp thực tế, số bạc chênh lệch đều được chuyển sang một quỹ riêng.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(85, '{"id": 85, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "CAM KẾT PHỦ HÁCH", "text": "Tờ cam kết cất trong tư phòng Bá phủ ghi rõ triều Phủ Hách hứa ứng cứu khi có tiếng trống cầu viện, phía dưới có dấu lăn tay của hai vị quan thời trước.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(86, '{"id": 86, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "THƯ MƯU SĨ TRẦN", "text": "Tại Kho tiền đê lưu giữ nhiều bức thư trao đổi giữa Bá gia và một mưu sĩ họ Trần, bàn về cách dẫn dụ đàn cá và giữ kỷ luật ngầm trong các thôn xóm.", "time": "Ngày 2 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}'::jsonb),
(87, '{"id": 87, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "GÀI", "box": "BẢN VẼ ĐÊ CŨ", "text": "Một bản đồ thủy lợi cũ tìm thấy ở nha môn địa phương nhận định nguyên nhân vỡ đê mười năm trước hoàn toàn do dòng chảy đổi hướng tự nhiên.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(88, '{"id": 88, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "GÀI", "box": "THƯ BÁ VINH NỢ", "text": "Giấy vay nợ giả mạo mang tên Bá Vinh được cài trong hòm sách cũ nhằm hướng điều tra sang việc Bá gia chủ tự ôm tiền đê đi trả nợ cờ bạc.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(89, '{"id": 89, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "HỒ CẠN HẠ LƯU", "text": "Khảo sát địa hình cho thấy nhánh sông Hoàng Hà tại đoạn Lý Hiểu mất tích vốn đổ thẳng vào một lòng hồ nhỏ từng cạn trơ đáy vào đúng mùa khô mười năm trước.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(90, '{"id": 90, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "XÁC NỮ VÔ DANH", "text": "Biên bản khám nghiệm của dân làng mười năm trước ghi rõ thi thể nữ nhặt được trên ghềnh đá đã biến dạng khó nhận diện dung mạo, chỉ dựa vào y phục để chôn cất.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(91, '{"id": 91, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "THƯ TÌNH VƯƠNG TÀI", "text": "Nhật ký bí mật giấu trong nhà cũ Lý Hiểu nhắc tới mối giao tình thư tín sâu đậm giữa bà và một vị tông thất thời Phủ Hách trước khi về làm dâu Bá gia.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(92, '{"id": 92, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "BÁN SẢN GIẢ CHẾT", "text": "Sổ chi tiêu cá nhân cho thấy ngay trước trận lũ mười năm trước, Lý Hiểu đã bất ngờ bán sạch toàn bộ gia sản dưới danh nghĩa làm từ thiện cứu dân.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(93, '{"id": 93, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "MẠNG LƯỚI DÂN BINH", "text": "Thư mật điều phối từ Kho tiền đê nhắc tới việc huấn luyện các đội tự vệ vũ trang dọc tuyến làng từ Hoàng Hà kéo dài về tới trang viên ngoại thành kinh thành.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}'::jsonb),
(94, '{"id": 94, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "SỰ THẬT GẠCH ĐỎ", "text": "Trong đống giấy tờ cũ ở Trịnh phủ có một bức thư cầu cứu vùng Hoàng Hà bị gạch mực đỏ, cho thấy hồ sơ này từng bị chặn lại từ bên trong triều đình.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(95, '{"id": 95, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "GÀI", "box": "MỘ PHẦN ĐỔI CHỦ", "text": "Lời đồn từ một đạo sĩ vân du cho rằng Lý Hiểu đã được cao nhân Thái Bình Đạo cứu sống và đưa lên núi tu hành ẩn dật, không còn vướng bụi trần.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(96, '{"id": 96, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "GÀI", "box": "DI CHÚC TRỊNH HUY", "text": "Một tờ giấy nháp nét chữ giống Trịnh Huy viết rằng mọi việc tích lương ở Hoàng Hà đều do một mình hắn tự ý làm để báo thù cho sư phụ.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(97, '{"id": 97, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "ÁM THỊ PHIẾU ĐEN", "text": "Tại hẻm bến Chợ đen lưu hành loại tiền giấy và thẻ bài giao dịch ngầm gọi là Ám Thị Phiếu, khi soi dưới ánh đèn thấy dấu triện mờ hình đầu gấu ở góc khuất.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(98, '{"id": 98, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "CHÉN VÀNG SINH TIỀN", "text": "Giang hồ kinh thành xôn xao tin đồn về Kim Sinh Chén có khả năng tự hô biến ra tiền Phủ Bạc thật, vừa xuất hiện gây náo loạn tại Phượng Hoàng Lâu và Chợ kinh thành.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(99, '{"id": 99, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "ĐỐNG CỦI TẠO KHÓI", "text": "Trong vụ rải tiền gây bạo loạn lần hai giữa Chợ kinh thành, kẻ bịt mặt đã đốt một đống củi khô chuẩn bị sẵn tạo khói dày đặc rồi tẩu thoát về hướng ngoại thành.", "time": "Ngày 1 - Ngày 4", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(100, '{"id": 100, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "SÁP ONG DƯỚI BÀN", "text": "Dưới gầm bàn diễn trò tại Phượng Hoàng Lâu còn sót lại mảnh giấy dầu, vết sáp ong và mùi dầu thơm đặc trưng, chứng tỏ chiếc chén vàng đã bị mang đi.", "time": "Ngày 1 - Ngày 4", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(101, '{"id": 101, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "CHỢ ĐÊM NGÀI GẤU", "text": "Bà X ở khu phố nghèo tiết lộ sau giờ Tý tại hẻm lụp xụp gần bến có người của \"Ngài Gấu\" mặc áo đỏ sẫm thêu hình gấu đổi gạo khoai lấy Phủ Bạc tới trước 3 giờ sáng.", "time": "Ngày 1 - Ngày 5", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(102, '{"id": 102, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "PHÔI BINH KHÍ MỚI", "text": "Tại lò rèn bỏ hoang ở ngoại thành phát hiện nhiều phôi binh khí đúc dở mép rèn còn mới tinh, làm từ đồng sắt thu gom trong dân và sắt pha kim loại lạ.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(103, '{"id": 103, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "GÀI", "box": "THẦN VẬT NAM QUỐC", "text": "Thương nhân buôn đường dài truyền tai nhau Kim Sinh Chén là bảo vật trấn quốc của Nam Quốc có linh khí tự sinh tiền bạc, ai sở hữu sẽ nắm giữ thiên mệnh.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(104, '{"id": 104, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "GÀI", "box": "BĂNG CƯỚP CHỢ ĐEN", "text": "Lính tuần nha môn Phủ doãn khẳng định hai vụ náo loạn rải tiền ở Phượng Hoàng Lâu và Chợ kinh thành đều do băng đảng buôn tiền giả ở Chợ đen dàn dựng.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(105, '{"id": 105, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "TIỀN SẮT NAM CHÂM", "text": "Khi dùng đá nam châm rà qua số tiền Phủ Bạc thu được ngoài chợ, nhiều đồng tiền bị hút dính chặt do có lõi sắt pha chế khác với tiền đồng đúc thông thường.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(106, '{"id": 106, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "TRANG SỔ BỊ XÉ", "text": "Sổ khách quý đêm diễn trò tại Phượng Hoàng Lâu bị giật rách một trang, nhưng vết mực hằn trên trang sau để lại nét chữ ký quen thuộc của quản sự một phủ thân vương.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(107, '{"id": 107, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "SỔ PHỦ DOÃN SỬA", "text": "Sổ thu hồi tiền cũ tại Nha môn Phủ doãn bị tẩy xóa đứt đoạn ở mục tỉ lệ đổi một phần ba, có chữ ký và ấn triện của Kinh thành Phủ doãn Tôn Luận.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(108, '{"id": 108, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "TÚI VÀNG CỔNG SAU", "text": "Dưới lớp đất ở cửa sổ hậu Quốc khố chôn giấu một túi vàng; thị vệ khai bị kẻ dáng mảnh khảnh, giọng lơ lớ ép mở đường đúng lúc Công chúa A gọi lính vì gặp ma.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "7"}'::jsonb),
(109, '{"id": 109, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "THƯ TÌNH VẠT ÁO", "text": "May giấu trong vạt bộ y phục cũ của Công chúa A trước ngày đi hòa thân Nam Quốc có bức thư tình nét chữ quen thuộc của một vị quan trẻ ở Hộ bộ.", "time": "Ngày 2 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}'::jsonb),
(110, '{"id": 110, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "KHUÔN ĐÚC TRẢ VÀNG", "text": "Thợ rèn tại xưởng đúc lậu ngoại thành khai nhận có kẻ đeo mặt nạ mang vàng ròng đến thuê rèn đao kiếm giáo mác từ đồng thu gom và sắt pha nhập lậu.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}'::jsonb),
(111, '{"id": 111, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "GÀI", "box": "SỔ HỘ BỘ SAI", "text": "Một bản sao kê kho lương ở Hộ bộ bị chỉnh sửa ngày tháng nhằm hướng nghi ngờ rằng chính Hộ bộ Thị lang Trịnh Huy là kẻ cầm đầu đường dây tiền cấm.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(112, '{"id": 112, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "GÀI", "box": "THỊ VỆ TỰ SÁT", "text": "Lời khai của đội trưởng cấm quân cho rằng viên thị vệ cổng sau Quốc khố làm mất cống phẩm vì ham cờ bạc mắc nợ bên ngoài chứ không có kẻ lạ đột nhập.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(113, '{"id": 113, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "CHÉN HAI ĐÁY XOAY", "text": "Quan sát kỹ cơ chế của Kim Sinh Chén cho thấy phần đáy được chế tác hai lớp rỗng tinh xảo, có thể kết hợp sáp ong và giấy dầu để giấu sẵn tiền bên trong.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}'::jsonb),
(114, '{"id": 114, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "KÝ HIỆU SỞ THÀNH", "text": "Trên thân một số phôi vũ khí đúc bằng sắt pha tại xưởng ngoại thành có đóng ký hiệu đặc trưng của vùng Sở Thành thuộc Nam Quốc.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(115, '{"id": 115, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "THƯ MƯỢN HOÀNG HẬU", "text": "Một mảnh thư viết tay lưu thông từ nội cung có đóng ấn riêng của Hoàng hậu, nhắc tới việc mượn tạm món cống phẩm quý từ Quốc khố trong vài ngày.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(116, '{"id": 116, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "MẬT THƯ TÔN PHỦ", "text": "Bức thư giấu sau bức tranh lớn ở thư phòng Tôn phủ nhắc tới thỏa thuận giữ lại hai phần ba tiền Phủ Bạc chuyển về kho Đông ngoại thành, ngự sử đã có người lo.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(117, '{"id": 117, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "MẬT MÃ NGÀI GẤU", "text": "Mảnh thư cháy xém trong lò sưởi Trịnh phủ ghi dãy ký hiệu \"03-11 | 500-B | K-Đông\", kèm một bài thơ tứ tuyệt đóng dấu Vương Lộc có dấu chấm mực đỏ ở đầu câu.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(118, '{"id": 118, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "LỆNH BÀI KHO VƯƠNG", "text": "Một tấm lệnh bài bằng gỗ khắc dấu kho lương ngoại thành trùng khớp với ký hiệu đầu gấu trên Ám Thị Phiếu thu được tại khu vực Chợ đen.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}'::jsonb),
(119, '{"id": 119, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "GÀI", "box": "MẬT CHỈ NAM CHINH", "text": "Một bản thảo chiếu chỉ giả mạo giấu ở trạm dịch ngoại thành bịa đặt rằng Đế Vương Việt cố tình dung túng nạn tiền giả để lấy cớ thanh trừng tông thất.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb),
(120, '{"id": 120, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "GÀI", "box": "DI THƯ TÔ KHUYẾT", "text": "Bức thư tuyệt mệnh viết sẵn để lại ở nhà trọ nghèo nhận toàn bộ tội danh trộm cống phẩm và đúc tiền giả về một mình Nam Quốc nhằm cắt đứt dấu vết phía sau.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}'::jsonb);

-- The clue set in play: the base set with the staff's edits, minus the cases staff keep closed.
CREATE FUNCTION public.phh_clues_live(_all boolean)
 RETURNS TABLE(id integer, data jsonb)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  with doc as (select s.data as d from public.site_states s where s.key = 'admin_state'),
  merged as (
    select c.id, c.data || coalesce(doc.d->'clueOverrides'->c.id::text, '{}'::jsonb) as data from public.phh_clues c left join doc on true
    union all
    select (e->>'id')::integer, e from doc,
      jsonb_array_elements(case when jsonb_typeof(doc.d->'customClues') = 'array' then doc.d->'customClues' else '[]'::jsonb end) e
     where e->>'id' ~ '^[0-9]{1,9}$'
  )
  select m.id, m.data from merged m
   where coalesce(m.data->>'_deleted', '') <> 'true'
     and (_all or coalesce((select doc.d->>'showPhuBac' from doc), '') = 'true'
          or lower(concat_ws(' ', m.data->>'case', m.data->>'kw', m.data->>'box', m.data->>'text'))
             !~ '(phủ bạc|vụ án 3|tiền giả|sinh kim)')
$function$;

CREATE FUNCTION public.matvong_clue_vault()
 RETURNS jsonb
 LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_any_admin_perm(array['matvong:clues','matvong:spoiler','matvong:deduction','matvong:trace']) then
    raise exception 'not_allowed';
  end if;
  return (select coalesce(jsonb_agg(c.data order by c.id), '[]'::jsonb) from public.phh_clues c);
end;
$function$;

-- Draws up to six boxes for a keyword. Only the box labels leave the server.
CREATE FUNCTION public.matvong_offer(_kw text, _lvl text, _reason text)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  needle text := lower(trim(coalesce(_kw, '')));
  top integer := case _lvl when 'Phong Văn' then 1 when 'Lược Vụ' then 2 when 'Phá Cục' then 3 end;
  ids integer[];
begin
  select * into player from public.profiles where id = auth.uid();
  if not found or not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and coalesce(player.data->>'route', '') <> 'Chính tuyến' then raise exception 'main_route_only'; end if;
  if top is null then raise exception 'bad_level'; end if;
  if length(needle) < 3 or length(needle) > 80 or trim(coalesce(_reason, '')) = '' or length(_reason) > 1000 then raise exception 'bad_entry'; end if;
  select array_agg(x.id) into ids from (
    select c.id from (
      select l.id, case l.data->>'lvl' when 'PHONG VĂN' then 1 when 'LƯỢC VỤ' then 2 when 'PHÁ CỤC' then 3 else 0 end as rank, l.data
        from public.phh_clues_live(false) l
    ) c
     where c.rank <= top
       and position(needle in lower(concat_ws(' ', c.data->>'kw', c.data->>'box', c.data->>'text'))) > 0
       and not exists (select 1 from public.phh_clue_draws d where d.user_id = player.id and d.clue_id = c.id)
       and (coalesce(c.data->>'acc', '') !~ '^[0-9]{1,6}$'
            or (select count(*) from public.phh_clue_draws d where d.clue_id = c.id) < (c.data->>'acc')::integer)
     order by (c.rank = top) desc, random()
     limit 6
  ) x;
  if ids is null then raise exception 'no_clue'; end if;
  select array_agg(i order by random()) into ids from unnest(ids) i;
  insert into public.phh_clue_offers (user_id, kw, lvl, reason, clue_ids)
    values (player.id, trim(_kw), _lvl, trim(_reason), ids)
    on conflict (user_id) do update set kw = excluded.kw, lvl = excluded.lvl, reason = excluded.reason,
      clue_ids = excluded.clue_ids, created_at = now();
  return (select jsonb_agg(l.data->>'box' order by x.ord)
            from unnest(ids) with ordinality x(id, ord) join public.phh_clues_live(true) l on l.id = x.id);
end;
$function$;

-- Opens one box of the current offer: charges the orders and hands over the clue's text.
CREATE FUNCTION public.matvong_open(_box integer)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  offer public.phh_clue_offers;
  clue jsonb;
  v_clue integer;
  state jsonb;
  entry jsonb;
  cost integer;
  tokens integer;
begin
  if not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  select * into offer from public.phh_clue_offers where user_id = player.id for update;
  if not found or _box is null or _box < 1 or _box > cardinality(offer.clue_ids) then raise exception 'no_clue'; end if;
  v_clue := offer.clue_ids[_box];
  perform pg_advisory_xact_lock(hashtext('phh_clue'), v_clue);
  select l.data into clue from public.phh_clues_live(false) l where l.id = v_clue;
  if clue is null then raise exception 'no_clue'; end if;
  if coalesce(clue->>'acc', '') ~ '^[0-9]{1,6}$'
     and (select count(*) from public.phh_clue_draws d where d.clue_id = v_clue) >= (clue->>'acc')::integer then
    raise exception 'clue_full';
  end if;
  cost := case offer.lvl when 'Phong Văn' then 1 when 'Lược Vụ' then 2 else 3 end;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  tokens := coalesce((state->>'tokens')::integer, 0);
  if tokens < cost then raise exception 'insufficient_tokens'; end if;
  entry := jsonb_build_object(
    'code', 'MVL-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'cost', cost,
    'time', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'),
    'kw', offer.kw, 'lvl', offer.lvl, 'reason', offer.reason, 'box', clue->>'box', 'text', clue->>'text',
    'case', clue->>'case', 'window', clue->>'time', 'canDel', clue->>'canDel');
  insert into public.phh_clue_draws (user_id, clue_id, code) values (player.id, v_clue, entry->>'code');
  delete from public.phh_clue_offers where user_id = player.id;
  state := jsonb_set(state, '{tokens}', to_jsonb(tokens - cost), true);
  state := jsonb_set(state, '{history}', jsonb_build_array(entry) || coalesce(state->'history', '[]'::jsonb), true);
  return jsonb_build_object('profile', public.phh_matvong_store_self(state), 'entry', entry);
end;
$function$;
DROP FUNCTION public.matvong_draw_clue(jsonb);

CREATE OR REPLACE FUNCTION public.phh_admin_state_view(_doc jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  doc jsonb := case when jsonb_typeof(_doc) = 'object' then _doc else '{}'::jsonb end;
  result jsonb := '{}'::jsonb;
  k text;
  ident text;
begin
  if auth.uid() is not null and public.is_admin_member() then return doc; end if;
  foreach k in array array['lastReset','showPhuBac','deductions','traceActions'] loop
    if k in ('deductions','traceActions') then
      -- A player gets only their own requests.
      result := result || jsonb_build_object(k, coalesce((
        select jsonb_agg(e.value order by e.ord) from jsonb_array_elements(
          case when jsonb_typeof(doc->k) = 'array' then doc->k else '[]'::jsonb end) with ordinality e(value, ord)
         where e.value->>'userId' = auth.uid()::text), '[]'::jsonb));
    elsif doc ? k then result := result || jsonb_build_object(k, doc->k); end if;
  end loop;
  -- Published rumors, without who spread them; the author still sees their own request.
  result := result || jsonb_build_object('rumors', coalesce((
    select jsonb_agg(case when e.value->>'userId' = auth.uid()::text then e.value else e.value - 'author' - 'userId' - 'overstep' end order by e.ord)
      from jsonb_array_elements(case when jsonb_typeof(doc->'rumors') = 'array' then doc->'rumors' else '[]'::jsonb end) with ordinality e(value, ord)
     where e.value->>'status' = 'Đã duyệt' or e.value->>'userId' = auth.uid()::text), '[]'::jsonb));
  if auth.uid() is not null then
    select lower(trim(coalesce(p.data->>'identity', ''))) into ident
      from public.profiles p where p.id = auth.uid() and p.approved and not p.suspended;
    if ident is not null and length(ident) >= 3 then
      if jsonb_typeof(doc->'mtadProfiles') = 'array' then
        result := result || jsonb_build_object('mtadProfiles', coalesce((
          select jsonb_agg(e) from jsonb_array_elements(doc->'mtadProfiles') e
          where position(ident in lower(coalesce(e->>'name', ''))) > 0), '[]'::jsonb));
      end if;
      if jsonb_typeof(doc->'cgcQuests') = 'array' then
        result := result || jsonb_build_object('cgcQuests', coalesce((
          select jsonb_agg(e) from jsonb_array_elements(doc->'cgcQuests') e
          where position(ident in lower(coalesce(e->>'ocName', ''))) > 0), '[]'::jsonb));
      end if;
    end if;
  end if;
  return result;
end;
$function$;
CREATE OR REPLACE FUNCTION public.phh_matvong_normalize(_state jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  defaults jsonb := public.phh_matvong_defaults();
  current_state jsonb := case when jsonb_typeof(_state) = 'object' then _state else '{}'::jsonb end;
  merged jsonb;
  quotas jsonb;
begin
  merged := defaults || current_state;
  if coalesce(current_state->>'weekKey', '') <> public.phh_matvong_week_key() then
    merged := jsonb_set(merged, '{weekKey}', to_jsonb(public.phh_matvong_week_key()), true);
    merged := jsonb_set(merged, '{quotas}', defaults->'quotas', true);
  else
    quotas := (defaults->'quotas') || case when jsonb_typeof(current_state->'quotas') = 'object' then current_state->'quotas' else '{}'::jsonb end;
    quotas := jsonb_set(
      quotas, '{reduceByLvl}',
      (defaults->'quotas'->'reduceByLvl') || case when jsonb_typeof(current_state->'quotas'->'reduceByLvl') = 'object' then current_state->'quotas'->'reduceByLvl' else '{}'::jsonb end,
      true
    );
    merged := jsonb_set(merged, '{quotas}', quotas, true);
  end if;
  if jsonb_typeof(merged->'history') <> 'array' then merged := jsonb_set(merged, '{history}', '[]'::jsonb, true); end if;
  if jsonb_typeof(merged->'rumorInvHistory') <> 'array' then merged := jsonb_set(merged, '{rumorInvHistory}', '[]'::jsonb, true); end if;
  -- Hòa Kim is the player's one wallet; the copy in this document is only a mirror of it.
  return jsonb_set(merged, '{hk}', coalesce((
    select to_jsonb(coalesce((p.data->'assets'->>'hk')::numeric, 0)) from public.profiles p where p.id = auth.uid()), '0'::jsonb), true);
end;
$function$;
CREATE OR REPLACE FUNCTION public.phh_matvong_store_self(_state jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  saved public.profiles;
begin
  if auth.uid() is null then raise exception 'not_allowed'; end if;
  perform set_config('phh.matvong_op', '1', true);
  perform set_config('phh.bank_op', '1', true);
  update public.profiles
    set extras = jsonb_set(case when jsonb_typeof(extras) = 'object' then extras else '{}'::jsonb end, '{matvong}', _state, true),
      data = case when coalesce((_state->>'hk')::numeric, 0) = coalesce((data->'assets'->>'hk')::numeric, 0) then data
      else public.bank_wallet_apply(data, 'hk', (_state->>'hk')::numeric - coalesce((data->'assets'->>'hk')::numeric, 0), jsonb_build_object(
        'id', public.bank_tx_id('ptx'), 'time', public.bank_now(), 'currency', 'HK',
        'amount', (_state->>'hk')::numeric - coalesce((data->'assets'->>'hk')::numeric, 0),
        'category', 'Mật Vọng', 'reason', 'Phí thao tác Mật Vọng')) end
    where id = auth.uid()
    returning * into saved;
  perform set_config('phh.matvong_op', '', true);
  perform set_config('phh.bank_op', '', true);
  if not found then raise exception 'not_allowed'; end if;
  return jsonb_build_object('id', saved.id, 'username', saved.username, 'data', saved.data, 'suspended', saved.suspended, 'approved', saved.approved, 'extras', saved.extras, 'version', saved.version);
end;
$function$;
CREATE OR REPLACE FUNCTION public.roulette_investigate_matvong(_rumor_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  own_extras jsonb;
  mv jsonb;
  rumor_doc jsonb;
  rumor jsonb;
  next_doc jsonb;
  state_version integer;
  scope_name text;
  investigation_cost integer;
  current_hk numeric;
  quotas jsonb;
  remaining_quota integer;
  success boolean;
  hidden_rate numeric;
  result_text text;
  own_result text;
  result_code text;
  witness boolean;
  history_item jsonb;
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  own_extras := case when jsonb_typeof(player.extras) = 'object' then player.extras else '{}'::jsonb end;
  mv := public.phh_matvong_normalize(own_extras->'matvong');
  select data, version into rumor_doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  select value into rumor from jsonb_array_elements(case when jsonb_typeof(rumor_doc->'rumors') = 'array' then rumor_doc->'rumors' else '[]'::jsonb end) as q(value) where value->>'id' = _rumor_id limit 1;
  if rumor is null then raise exception 'unknown_rumor'; end if;
  if not public.is_admin_member() and coalesce(rumor->>'status', '') <> 'Đã duyệt' then raise exception 'rumor_not_approved'; end if;
  scope_name := coalesce(rumor->>'scope', '');
  investigation_cost := case scope_name when 'Trà dư tửu hậu' then 70 when 'Hậu cung' then 80 when 'Quan trường' then 60 when 'Thế gia vọng tộc' then 55 else null end;
  if investigation_cost is null then raise exception 'bad_scope'; end if;
  quotas := mv->'quotas';
  begin
    current_hk := coalesce(nullif(mv->>'hk', '')::numeric, 0);
    remaining_quota := coalesce(nullif(quotas->>'invRumor', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remaining_quota < 1 then raise exception 'quota_exhausted'; end if;
  if current_hk < investigation_cost then raise exception 'insufficient_hk'; end if;
  select case when rumor->>'overstep' in ('true','false') and (rumor->>'overstep')::boolean then mv_overstep else mv_normal end into hidden_rate from public.phh_roulette_settings where id = 1;
  success := random() * 100 < hidden_rate;
  result_text := case when success then 'Điều tra có kết quả chính xác' else 'Điều tra không có manh mối' end;
  -- Only the investigator learns the name; the public board shows just the outcome.
  own_result := result_text || case when success then ' — người tung tin: ' || coalesce(nullif(rumor->>'author', ''), 'không rõ') else '' end;
  result_code := 'RINV-' || upper(substr(md5(gen_random_uuid()::text), 1, 5));
  witness := scope_name in ('Hậu cung', 'Quan trường');
  mv := jsonb_set(mv, '{hk}', to_jsonb(current_hk - investigation_cost), true);
  mv := jsonb_set(mv, '{quotas,invRumor}', to_jsonb(remaining_quota - 1), true);
  history_item := jsonb_build_object('code', result_code, 'rumorId', _rumor_id, 'scope', scope_name, 'costHK', investigation_cost, 'ok', success, 'result', own_result, 'witness', witness, 'time', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  mv := jsonb_set(mv, '{rumorInvHistory}', jsonb_build_array(history_item) || case when jsonb_typeof(mv->'rumorInvHistory') = 'array' then mv->'rumorInvHistory' else '[]'::jsonb end, true);
  next_doc := jsonb_set(rumor_doc, '{rumors}', (
    select coalesce(jsonb_agg(case when value->>'id' = _rumor_id then jsonb_set(value, '{spinResult}', to_jsonb(result_code || ': ' || result_text || case when success and witness then ' (đủ điều kiện thuê NPC làm chứng)' else '' end), true) else value end order by ord), '[]'::jsonb)
    from jsonb_array_elements(rumor_doc->'rumors') with ordinality as q(value, ord)
  ), true);
  perform public.phh_matvong_store_self(mv);
  select * into player from public.profiles where id = auth.uid();
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  return jsonb_build_object('ok', success, 'code', result_code, 'result', own_result, 'costHK', investigation_cost,
    'profile', jsonb_build_object('id', player.id, 'username', player.username, 'data', player.data, 'suspended', player.suspended, 'approved', player.approved, 'extras', player.extras, 'version', player.version),
    'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version));
end;
$function$;
CREATE OR REPLACE FUNCTION public.matvong_submit_rumor(_scope text, _content text, _overstep boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
  quotas jsonb;
  post_cost integer;
  hk numeric;
  remaining integer;
  item jsonb;
  doc jsonb;
  next_doc jsonb;
  state_version integer;
  stored_profile jsonb;
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if coalesce(trim(_content), '') = '' or length(_content) > 2000 then raise exception 'bad_entry'; end if;
  post_cost := case _scope when 'Trà dư tửu hậu' then 50 when 'Hậu cung' then 60 when 'Quan trường' then 40 when 'Thế gia vọng tộc' then 35 else null end;
  if post_cost is null then raise exception 'bad_scope'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  quotas := state->'quotas';
  begin hk := coalesce(nullif(state->>'hk', '')::numeric, 0); remaining := coalesce(nullif(quotas->>'postRumor', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remaining < 1 then raise exception 'quota_exhausted'; end if;
  if hk < post_cost then raise exception 'insufficient_hk'; end if;
  state := jsonb_set(state, '{hk}', to_jsonb(hk - post_cost), true);
  state := jsonb_set(state, '{quotas,postRumor}', to_jsonb(remaining - 1), true);
  item := jsonb_build_object('id', 'RM-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'userId', player.id, 'author', coalesce(nullif(trim(player.data->>'identity'), ''), player.username), 'scope', _scope, 'content', trim(_content), 'overstep', coalesce(_overstep, false), 'status', 'Chờ duyệt', 'spinResult', '', 'witnessGranted', false, 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  next_doc := jsonb_set(doc, '{rumors}', jsonb_build_array(item) || case when jsonb_typeof(doc->'rumors') = 'array' then doc->'rumors' else '[]'::jsonb end, true);
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile, 'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version), 'costHK', post_cost);
end;
$function$;
CREATE OR REPLACE FUNCTION public.matvong_submit_trace(_action text, _level text, _target text, _count integer, _reason text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
  quotas jsonb;
  levels jsonb := '{"Phong Văn":{"delHK":100,"redHK":10,"redLimit":3},"Lược Vụ":{"delHK":150,"redHK":15,"redLimit":3},"Phá Cục":{"delHK":300,"redHK":50,"redLimit":1}}'::jsonb;
  level_info jsonb;
  cost numeric;
  count_value integer;
  hk numeric;
  remain integer;
  item jsonb;
  doc jsonb;
  next_doc jsonb;
  state_version integer;
  stored_profile jsonb;
  is_delete boolean;
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.data->>'route' = 'Chính tuyến') then raise exception 'main_route_only'; end if;
  if coalesce(trim(_target), '') = '' or coalesce(_action, '') not in ('delete','reduce') then raise exception 'bad_entry'; end if;
  level_info := levels->_level;
  if level_info is null then raise exception 'bad_level'; end if;
  is_delete := _action = 'delete';
  count_value := case when is_delete then 0 else coalesce(_count, 0) end;
  if not is_delete and (count_value < 1 or count_value > (level_info->>'redLimit')::integer) then raise exception 'bad_amount'; end if;
  cost := case when is_delete then (level_info->>'delHK')::numeric else (level_info->>'redHK')::numeric * count_value end;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  quotas := state->'quotas';
  begin
    hk := coalesce(nullif(state->>'hk', '')::numeric, 0);
    remain := case when is_delete then coalesce(nullif(quotas->>'deleteClue', '')::integer, 0) else coalesce(nullif(quotas->'reduceByLvl'->>_level, '')::integer, 0) end;
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remain < (case when is_delete then 1 else count_value end) then raise exception 'quota_exhausted'; end if;
  if hk < cost then raise exception 'insufficient_hk'; end if;
  if is_delete then quotas := jsonb_set(quotas, '{deleteClue}', to_jsonb(remain - 1), true);
  else quotas := jsonb_set(quotas, array['reduceByLvl', _level], to_jsonb(remain - count_value), true); end if;
  state := jsonb_set(state, '{hk}', to_jsonb(hk - cost), true);
  state := jsonb_set(state, '{quotas}', quotas, true);
  item := jsonb_build_object('id', 'TR-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'userId', player.id, 'author', coalesce(nullif(trim(player.data->>'identity'), ''), player.username), 'action', _action, 'typeLabel', case when is_delete then 'Xóa manh mối' else 'Giảm người tiếp cận' end, 'lvl', _level, 'target', left(trim(_target), 240), 'count', count_value, 'reason', left(coalesce(_reason, ''), 1000), 'costHK', cost, 'status', 'Chờ QTV xác nhận', 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  next_doc := jsonb_set(doc, '{traceActions}', jsonb_build_array(item) || case when jsonb_typeof(doc->'traceActions') = 'array' then doc->'traceActions' else '[]'::jsonb end, true);
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile, 'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version), 'costHK', cost);
end;
$function$;
CREATE OR REPLACE FUNCTION public.matvong_submit_deduction(_title text, _clues text, _content text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
  remaining integer;
  item jsonb;
  doc jsonb;
  next_doc jsonb;
  state_version integer;
  stored_profile jsonb;
  valid_clue boolean;
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.data->>'route' = 'Chính tuyến') then raise exception 'main_route_only'; end if;
  if coalesce(trim(_title), '') = '' or coalesce(trim(_content), '') = '' or length(_title) > 180 or length(coalesce(_clues, '')) > 300 or length(_content) > 8000 then raise exception 'bad_entry'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  begin remaining := coalesce(nullif(state->'quotas'->>'deduction', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remaining < 1 then raise exception 'quota_exhausted'; end if;
  state := jsonb_set(state, '{quotas,deduction}', to_jsonb(remaining - 1), true);
  valid_clue := coalesce(trim(_clues), '') <> '';
  item := jsonb_build_object('id', 'DD-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'userId', player.id, 'author', coalesce(nullif(trim(player.data->>'identity'), ''), player.username), 'title', trim(_title), 'score', 0, 'rewardHK', 0, 'validClue', valid_clue, 'status', case when valid_clue then 'Chờ xác nhận' else 'Đã hủy' end, 'note', left(case when valid_clue then 'Manh mối: ' || trim(_clues) || ' | ' else '' end || trim(_content), 220), 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  next_doc := jsonb_set(doc, '{deductions}', jsonb_build_array(item) || case when jsonb_typeof(doc->'deductions') = 'array' then doc->'deductions' else '[]'::jsonb end, true);
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile, 'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version));
end;
$function$;
CREATE OR REPLACE FUNCTION public.profiles_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  note jsonb;
  guarded text[] := array['assets', 'transactions', 'trapLe', 'protection', 'weekly', 'starterGiven', 'stipendWeek'];
begin
  new.id := old.id;
  new.created_at := old.created_at;
  if auth.uid() is not null and not public.has_admin_perm('players:manage')
     and coalesce(current_setting('phh.admin_op', true), '') <> '1' then
    new.username := old.username;
    new.suspended := old.suspended;
    new.approved := old.approved;
    if coalesce(current_setting('phh.bank_op', true), '') <> '1' then
      -- Once approved, the route decides who may use the clue system, so staff own it.
      if old.approved then guarded := guarded || array['route']; end if;
      note := public.bank_pick(new.data->'protection', array['locationNote', 'targets']);
      new.data := (case when jsonb_typeof(new.data) = 'object' then new.data else '{}'::jsonb end - guarded)
        || public.bank_pick(old.data, guarded);
      if note <> '{}'::jsonb then
        new.data := jsonb_set(new.data, '{protection}', coalesce(new.data->'protection', '{}'::jsonb) || note);
      end if;
    end if;
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$;
CREATE OR REPLACE FUNCTION public.site_states_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  queues text[] := array['rumors', 'deductions', 'traceActions'];
  old_doc jsonb := case when jsonb_typeof(old.data) = 'object' then old.data else '{}'::jsonb end;
  new_doc jsonb := case when jsonb_typeof(new.data) = 'object' then new.data else '{}'::jsonb end;
  queue_key text;
begin
  new.key := old.key;
  if old.key = 'admin_state' then new_doc := new_doc - 'mvRates' - 'tqtpWeights'; new.data := new_doc; end if;
  if auth.uid() is not null and coalesce(current_setting('phh.cgc_op', true), '') <> '1' then
    if old.key = 'admin_state' then
      if not public.is_admin_member() then
        if (new_doc - queues) is distinct from (old_doc - queues) then raise exception 'admin_only_fields'; end if;
        if coalesce(current_setting('phh.matvong_op', true), '') <> '1' then
          foreach queue_key in array queues loop
            if (new_doc->queue_key) is distinct from (old_doc->queue_key) then raise exception 'queue_server_only'; end if;
          end loop;
        end if;
      elsif not public.has_admin_perm('system:backup') then
        for queue_key in select x.key from (select jsonb_object_keys(old_doc) as key union select jsonb_object_keys(new_doc)) x loop
          if (old_doc->queue_key) is distinct from (new_doc->queue_key)
             and not (queue_key = any(queues))
             and not public.has_any_admin_perm(public.admin_state_key_perms(queue_key)) then
            if old_doc ? queue_key then new_doc := jsonb_set(new_doc, array[queue_key], old_doc->queue_key);
            else new_doc := new_doc - queue_key; end if;
          end if;
        end loop;
        new.data := new_doc;
      end if;
    elsif old.key = 'lot_market' then
      if not public.has_admin_perm('lots:supreme') and coalesce(current_setting('phh.bank_op', true), '') <> '1' then new.data := old.data; end if;
    elsif not public.has_admin_perm('system:supreme') then new.data := old.data;
    end if;
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$;
CREATE OR REPLACE FUNCTION public.roulette_set_tqtp_weights(_weights jsonb)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  valid_weights boolean;
  total_weight numeric;
begin
  if auth.uid() is null or not public.has_admin_perm('cgc:rates') then raise exception 'not_allowed'; end if;
  if _weights is null or jsonb_typeof(_weights) <> 'array' or jsonb_array_length(_weights) <> 31 then
    raise exception 'bad_weights';
  end if;
  select
    coalesce(bool_and(CASE WHEN jsonb_typeof(value) = 'number' THEN (value #>> '{}')::numeric >= 0 ELSE false END), false),
    coalesce(sum(CASE WHEN jsonb_typeof(value) = 'number' THEN (value #>> '{}')::numeric ELSE 0 END), 0)
    into valid_weights, total_weight
    from jsonb_array_elements(_weights);
  if not valid_weights or total_weight <= 0 then raise exception 'bad_weights'; end if;
  update public.phh_roulette_settings set tqtp_weights = _weights, updated_at = now() where id = 1;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object(
    'module', 'Chính Giác Cung', 'action', 'Cập nhật tỷ lệ quay TQTP', 'detail', 'Đã lưu trọng số 31 mức thưởng quay.'
  )));
  return true;
end;
$function$;
CREATE OR REPLACE FUNCTION public.roulette_reset_tqtp_weights()
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_admin_perm('cgc:rates') then raise exception 'not_allowed'; end if;
  update public.phh_roulette_settings
    set tqtp_weights = '[12,5,4,2,1.5,10,7.5,5,0.5,7,5,5,1,6,1,3,2,2,1,2,1,1,0.5,1,1,0.5,2.5,3,5,1,1]'::jsonb, updated_at = now()
    where id = 1;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object(
    'module', 'Chính Giác Cung', 'action', 'Khôi phục tỷ lệ quay TQTP', 'detail', 'Đã khôi phục trọng số mặc định.'
  )));
  return true;
end;
$function$;
UPDATE public.phh_roulette_settings SET tqtp_weights = '[12,5,4,2,1.5,10,7.5,5,0.5,7,5,5,1,6,1,3,2,2,1,2,1,1,0.5,1,1,0.5,2.5,3,5,1,1]'::jsonb WHERE id = 1;
ALTER TABLE public.phh_roulette_settings ALTER COLUMN tqtp_weights SET DEFAULT '[12,5,4,2,1.5,10,7.5,5,0.5,7,5,5,1,6,1,3,2,2,1,2,1,1,0.5,1,1,0.5,2.5,3,5,1,1]'::jsonb;
ALTER TABLE public.phh_tqtp_history DROP CONSTRAINT phh_tqtp_history_slot_index_check;
ALTER TABLE public.phh_tqtp_history ADD CONSTRAINT phh_tqtp_history_slot_index_check CHECK (slot_index BETWEEN 0 AND 30);

CREATE FUNCTION public.phh_profile_payload(_p public.profiles)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$ select jsonb_build_object('id', _p.id, 'username', _p.username, 'data', _p.data, 'suspended', _p.suspended, 'approved', _p.approved, 'extras', _p.extras, 'version', _p.version) $function$;

-- Adds hired or won guards to a player's document.
CREATE FUNCTION public.phh_add_guard(_data jsonb, _unit text, _qty integer)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select jsonb_set(coalesce(_data, '{}'::jsonb), '{protection}',
    coalesce(case when jsonb_typeof(_data->'protection') = 'object' then _data->'protection' end, '{}'::jsonb)
      || jsonb_build_object(_unit, coalesce((_data->'protection'->>_unit)::numeric, 0) + _qty))
$function$;

DROP FUNCTION public.roulette_spin_tqtp();
-- Uses one spin, picks a prize and pays it: money, guards and Mật Vọng orders at once, the rest goes to the staff's quest list.
CREATE FUNCTION public.roulette_spin_tqtp()
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  prizes constant jsonb := '[["hb",50],["hb",100],["hb",120],["hb",150],["hb",500],["hk",5],["hk",10],["hk",15],["hk",100],["giadinh",2],["giadinh",5],["hove",5],["hove",10],["thive",2],["thive",5],["amve",1],["amve",2],["amve",3],["amve",5],["tusi",1],["tusi",2],["tusi",3],["tusi",5],["quest","Quý nhân tương trợ I"],["quest","Quý nhân tương trợ II"],["quest","Quý nhân tương trợ III"],["quest","Cơ duyên kỳ ngộ (hint ẩn phù hợp)"],["quest","Cơ duyên kỳ ngộ (chức sắc cao hơn)"],["quest","Cơ duyên kỳ ngộ (có tính trợ lực)"],["tokens",1],["tokens",2]]';
  p public.profiles;
  weights jsonb;
  remaining numeric;
  slot integer;
  i integer;
  kind text;
  doc jsonb;
  mv jsonb;
  t text := public.bank_now();
begin
  if not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  select * into p from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  if coalesce((p.data->'assets'->>'spins')::numeric, 0) < 1 then raise exception 'no_spins'; end if;
  select tqtp_weights into weights from public.phh_roulette_settings where id = 1;
  select random() * sum((value #>> '{}')::numeric) into remaining from jsonb_array_elements(weights);
  if remaining is null or jsonb_array_length(weights) <> 31 then raise exception 'bad_weights'; end if;
  for i in 0..30 loop
    if (weights->>i)::numeric > 0 then
      slot := i;
      exit when remaining < (weights->>i)::numeric;
    end if;
    remaining := remaining - (weights->>i)::numeric;
  end loop;
  if slot is null then raise exception 'bad_weights'; end if;
  kind := prizes->slot->>0;
  doc := jsonb_set(p.data, '{assets,spins}', to_jsonb((p.data->'assets'->>'spins')::numeric - 1));
  if kind in ('hb', 'hk') then
    doc := public.bank_wallet_apply(doc, kind, (prizes->slot->>1)::numeric, jsonb_build_object(
      'id', public.bank_tx_id('ptx'), 'time', t, 'currency', upper(kind), 'amount', (prizes->slot->>1)::numeric,
      'category', 'Thiên Quan Tứ Phúc', 'reason', 'Phúc phần vòng quay Chính Giác Cung'));
  elsif kind = 'tokens' then
    mv := public.phh_matvong_normalize(p.extras->'matvong');
    mv := jsonb_set(mv, '{tokens}', to_jsonb(least(999, coalesce((mv->>'tokens')::integer, 0) + (prizes->slot->>1)::integer)));
  elsif kind = 'quest' then
    perform set_config('phh.cgc_op', '1', true);
    update public.site_states set data = jsonb_set(data, '{cgcQuests}', jsonb_build_array(jsonb_build_object(
        'id', public.bank_tx_id('cq'), 'ocName', coalesce(nullif(trim(p.data->>'identity'), ''), p.username), 'userId', p.id,
        'type', prizes->slot->>1, 'reward', 'Phúc phần Thiên Quan Tứ Phúc', 'status', 'Chờ QTV thực hiện', 'time', t))
      || case when jsonb_typeof(data->'cgcQuests') = 'array' then data->'cgcQuests' else '[]'::jsonb end)
     where key = 'admin_state';
    perform set_config('phh.cgc_op', '', true);
  else
    doc := public.phh_add_guard(doc, kind, (prizes->slot->>1)::integer);
  end if;
  perform set_config('phh.bank_op', '1', true);
  perform set_config('phh.matvong_op', '1', true);
  update public.profiles set data = doc,
      extras = case when mv is null then extras else jsonb_set(coalesce(extras, '{}'::jsonb), '{matvong}', mv) end
    where id = p.id returning * into p;
  perform set_config('phh.bank_op', '', true);
  perform set_config('phh.matvong_op', '', true);
  insert into public.phh_tqtp_history (user_id, slot_index) values (p.id, slot);
  return jsonb_build_object('slot', slot, 'profile', public.phh_profile_payload(p));
end;
$function$;

CREATE FUNCTION public.cgc_grant_spins(_username text, _delta integer)
 RETURNS integer
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  p public.profiles;
  total numeric;
begin
  if auth.uid() is null or not public.has_admin_perm('cgc:wheel') then raise exception 'not_allowed'; end if;
  if _delta is null or _delta = 0 or abs(_delta) > 100 then raise exception 'bad_amount'; end if;
  select * into p from public.profiles where username = lower(trim(_username)) for update;
  if not found then raise exception 'user_not_found'; end if;
  total := greatest(0, coalesce((p.data->'assets'->>'spins')::numeric, 0) + _delta);
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = jsonb_set(data, '{assets}', coalesce(data->'assets', '{}'::jsonb) || jsonb_build_object('spins', total)) where id = p.id;
  perform set_config('phh.bank_op', '', true);
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Chính Giác Cung', 'action', 'Cấp lượt quay', 'detail', p.username || ': ' || _delta)));
  return total;
end;
$function$;

-- ========== Tiền ==========
-- Weekly counters restart Friday 09:00, together with the Mật Vọng quotas.
CREATE FUNCTION public.bank_week(_data jsonb)
 RETURNS jsonb LANGUAGE sql STABLE SET search_path TO 'public'
AS $function$
  select case when _data->'weekly'->>'key' = public.phh_matvong_week_key() then _data->'weekly'
    else jsonb_build_object('key', public.phh_matvong_week_key(), 'sold', 0, 'rites', '{}'::jsonb) end
$function$;

CREATE FUNCTION public.bank_transfer(_username text, _amount integer, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  p public.profiles;
  q public.profiles;
  target uuid;
  t text := public.bank_now();
  note text := left(trim(coalesce(_note, '')), 200);
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _amount is null or _amount <= 0 or _amount > 1000000000 then raise exception 'bad_amount'; end if;
  select id into target from public.profiles where username = lower(trim(_username)) and approved and not suspended;
  if target is null or target = auth.uid() then raise exception 'unknown_recipient'; end if;
  perform 1 from public.profiles where id in (auth.uid(), target) order by id for update;
  select * into p from public.profiles where id = auth.uid();
  select * into q from public.profiles where id = target;
  if coalesce((p.data->'assets'->>'hb')::numeric, 0) < _amount then raise exception 'insufficient_funds'; end if;
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = public.bank_wallet_apply(data, 'hb', _amount, jsonb_build_object(
    'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', _amount, 'category', 'Nhận Hòa Bạc',
    'reason', 'Nhận từ ' || p.username || case when note = '' then '' else ': ' || note end)) where id = q.id;
  update public.profiles set data = public.bank_wallet_apply(data, 'hb', -_amount, jsonb_build_object(
    'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', -_amount, 'category', 'Chuyển Hòa Bạc',
    'reason', 'Chuyển cho ' || q.username || case when note = '' then '' else ': ' || note end)) where id = p.id returning * into p;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(p));
end;
$function$;

CREATE OR REPLACE FUNCTION public.bank_offering(_action text, _name text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  p public.profiles;
  t text := public.bank_now();
  price record;
  bag jsonb;
  item jsonb;
  doc jsonb;
  step integer;
  merit numeric;
  used numeric;
  gain numeric;
  week jsonb;
  day text := to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD');
begin
  if uid is null then raise exception 'not_allowed'; end if;
  if not public.has_admin_perm('players:manage') and not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _action not in ('buy', 'offer', 'remove', 'sell') then raise exception 'bad_action'; end if;
  select * into p from public.profiles where id = uid for update;
  if not found then raise exception 'not_allowed'; end if;
  doc := case when jsonb_typeof(p.data) = 'object' then p.data else '{}'::jsonb end;
  bag := case when jsonb_typeof(doc->'trapLe') = 'array' then doc->'trapLe' else '[]'::jsonb end;
  select e.value into item from jsonb_array_elements(bag) e where e.value->>'name' = _name limit 1;
  select * into price from public.bank_offering_price(_name);

  if _action = 'buy' then
    if price is null or price.hb is null then raise exception 'unknown_item'; end if;
    if coalesce((doc->'assets'->>'hb')::numeric, 0) < price.hb then raise exception 'insufficient_funds'; end if;
    if price.hb > 0 then
      doc := public.bank_wallet_apply(doc, 'hb', -price.hb, jsonb_build_object(
        'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', -price.hb,
        'category', 'Mua lễ vật Chính Giác', 'reason', 'Mua ' || _name || ' (x1) vào Tráp Lễ'));
    end if;
    step := 1;
    if item is null then
      bag := bag || jsonb_build_array(jsonb_build_object(
        'name', _name, 'grp', price.grp, 'cd', price.cd, 'hb', price.hb, 'qty', 0));
    end if;
  else
    if item is null or coalesce((item->>'qty')::integer, 0) <= 0 then raise exception 'item_not_in_bag'; end if;
    step := -1;
    if _action = 'offer' then
      merit := coalesce(price.cd, (item->>'cd')::numeric, 0);
      -- One rite is a day's offerings: at most 100 merit each, two a week.
      week := public.bank_week(doc);
      used := coalesce((week->'rites'->>day)::numeric, 0);
      if not (week->'rites' ? day) and (select count(*) from jsonb_object_keys(week->'rites')) >= 2 then raise exception 'rite_quota'; end if;
      if used + merit > 100 then raise exception 'rite_full'; end if;
      doc := jsonb_set(doc, '{weekly}', jsonb_set(week, array['rites', day], to_jsonb(used + merit)));
      doc := public.bank_wallet_apply(doc, 'cd', merit, jsonb_build_object(
        'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'CĐ', 'amount', merit,
        'category', 'Dâng lễ Chính Giác', 'reason', 'Dâng "' || _name || '" tại Chính Giác Cung'));
    elsif _action = 'sell' then
      gain := floor(coalesce(price.hb, (item->>'hb')::numeric, 0) * 0.7);
      week := public.bank_week(doc);
      if coalesce((week->>'sold')::numeric, 0) + gain > 5000 then raise exception 'sell_quota'; end if;
      doc := jsonb_set(doc, '{weekly}', jsonb_set(week, '{sold}', to_jsonb(coalesce((week->>'sold')::numeric, 0) + gain)));
      doc := public.bank_wallet_apply(doc, 'hb', gain, jsonb_build_object(
        'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', gain,
        'category', 'Bán lại lễ vật', 'reason', 'Bán lại "' || _name || '" (70% giá mua)'));
    end if;
  end if;

  select coalesce(jsonb_agg(
           case when e.value->>'name' = _name
                then jsonb_set(e.value, '{qty}', to_jsonb(coalesce((e.value->>'qty')::integer, 0) + step))
                else e.value end
           order by e.ord)
         filter (where not (e.value->>'name' = _name and coalesce((e.value->>'qty')::integer, 0) + step <= 0)),
         '[]'::jsonb)
    into bag
    from jsonb_array_elements(bag) with ordinality as e(value, ord);
  doc := jsonb_set(doc, '{trapLe}', bag);

  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = doc where id = uid returning * into p;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object(
    'profile', jsonb_build_object('id', p.id, 'username', p.username, 'data', p.data,
      'suspended', p.suspended, 'approved', p.approved, 'version', p.version));
end;
$function$;
-- Pays what is due without anyone asking: the newcomer's gift once, then each week's stipend from 22/1.
CREATE FUNCTION public.bank_auto_credit()
 RETURNS boolean
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  p public.profiles;
  doc jsonb;
  t text := public.bank_now();
  today date := (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date;
  week_no integer := floor((today - date '2027-01-22') / 7.0)::integer + 1;
  last_no integer;
  hb numeric;
  hk numeric;
  weeks integer;
  gift numeric;
begin
  if not public.is_active_player() then return false; end if;
  select * into p from public.profiles where id = auth.uid() for update;
  if public.phh_is_auto_username(p.username) then return false; end if;
  doc := p.data;
  hb := coalesce((doc->'assets'->>'stipendHB')::numeric, 0);
  hk := coalesce((doc->'assets'->>'stipendHK')::numeric, 0);
  if coalesce(doc->>'starterGiven', '') <> 'true' then
    -- A quarter of a month's stipend is one week of it; everyone else starts with 120 HB.
    gift := case when hb > 0 then hb else 120 end;
    doc := public.bank_wallet_apply(doc, 'hk', 10, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
      'currency', 'HK', 'amount', 10, 'category', 'Quà tân thủ', 'reason', 'Quà tặng tân thủ'));
    doc := public.bank_wallet_apply(doc, 'hb', gift, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
      'currency', 'HB', 'amount', gift, 'category', 'Gia sản ban đầu', 'reason', 'Gia sản ban đầu'));
    doc := doc || '{"starterGiven": true}'::jsonb;
  end if;
  last_no := (doc->>'stipendWeek')::integer;
  if week_no >= 1 and (hb > 0 or hk > 0) and week_no > coalesce(last_no, week_no - 1) then
    weeks := week_no - coalesce(last_no, week_no - 1);
    if hb > 0 then
      doc := public.bank_wallet_apply(doc, 'hb', hb * weeks, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
        'currency', 'HB', 'amount', hb * weeks, 'category', 'Bổng lộc', 'reason', 'Bổng lộc ' || weeks || ' tuần'));
    end if;
    if hk > 0 then
      doc := public.bank_wallet_apply(doc, 'hk', hk * weeks, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
        'currency', 'HK', 'amount', hk * weeks, 'category', 'Bổng lộc', 'reason', 'Bổng lộc ' || weeks || ' tuần'));
    end if;
    doc := doc || jsonb_build_object('stipendWeek', week_no);
  elsif last_no is not null and hb = 0 and hk = 0 and week_no > last_no then
    doc := doc || jsonb_build_object('stipendWeek', week_no);
  end if;
  if doc = p.data then return false; end if;
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = doc where id = p.id;
  perform set_config('phh.bank_op', '', true);
  return true;
end;
$function$;

-- Hires guards. The player pays all of it, or the clan fund pays the HB part once its manager approves within 72 hours.
CREATE FUNCTION public.tcl_hire(_unit text, _qty integer, _family boolean, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  prices constant jsonb := '{"tusi":["Tử sĩ",65,1000],"amve":["Ám vệ",40,500],"thive":["Thị vệ",15,400],"hove":["Hộ vệ",10,250],"giadinh":["Gia đinh",5,200]}';
  item jsonb := prices->_unit;
  p public.profiles;
  c public.clans;
  hk numeric;
  hb numeric;
  t text := public.bank_now();
  oid text := public.bank_tx_id('tcl');
  label text;
  ord jsonb;
  doc jsonb;
  invoices jsonb;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  if item is null then raise exception 'unknown_item'; end if;
  if _qty is null or _qty < 1 or _qty > 99 then raise exception 'bad_amount'; end if;
  hk := (item->>1)::numeric * _qty;
  hb := (item->>2)::numeric * _qty;
  label := (item->>0) || ' × ' || _qty;
  if coalesce(_family, false) then
    -- Same lock order as bank_clan_decide: the clan first, then the wallet.
    select * into c from public.clans where public.is_clan_member(data) order by id limit 1 for update;
    if not found then raise exception 'clan_not_found'; end if;
    if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  end if;
  select * into p from public.profiles where id = auth.uid() for update;
  ord := jsonb_build_object('id', oid, 'time', t, 'unitKey', _unit, 'unitName', item->>0, 'qty', _qty, 'hk', hk, 'hb', hb,
    'payMode', case when _family then 'family' else 'self' end, 'note', left(trim(coalesce(_note, '')), 200),
    'status', case when _family then 'Chờ gia tộc thanh toán (72h)' else 'Đã thanh toán' end);
  doc := p.data;
  if coalesce((doc->'assets'->>'hk')::numeric, 0) < hk then raise exception 'insufficient_funds'; end if;
  perform set_config('phh.bank_op', '1', true);
  if coalesce(_family, false) then
    invoices := case when jsonb_typeof(c.data->'invoices') = 'array' then c.data->'invoices' else '[]'::jsonb end;
    if (select count(*) from jsonb_array_elements(invoices) e where e->>'status' = 'pending' and e->>'requesterId' = p.id::text) >= 20 then
      raise exception 'too_many_pending';
    end if;
    update public.clans set data = jsonb_set(data, '{invoices}', jsonb_build_array(jsonb_build_object(
        'id', public.bank_tx_id('inv'), 'code', 'HD-' || lpad((jsonb_array_length(invoices) + 1)::text, 2, '0'),
        'time', t, 'kind', 'sub', 'requester', p.username, 'requesterId', p.id::text, 'item', 'Trường Canh Lệnh: ' || label,
        'vendor', 'Trường Canh Lệnh', 'category', 'Trường Canh Lệnh', 'amount', hb,
        'note', 'Hết hạn sau 72 giờ. Người đặt tự trả ' || hk || ' HK khi duyệt.', 'status', 'pending', 'decidedBy', '', 'decidedAt', '', 'decisionNote', '',
        'expiresAt', now() + interval '72 hours', 'goods', jsonb_build_object('orderId', oid, 'unit', _unit, 'qty', _qty, 'hk', hk))) || invoices)
      where id = c.id returning * into c;
  else
    if coalesce((doc->'assets'->>'hb')::numeric, 0) < hb then raise exception 'insufficient_funds'; end if;
    doc := public.bank_wallet_apply(doc, 'hk', -hk, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HK',
      'amount', -hk, 'category', 'Trường Canh Lệnh', 'reason', 'Thuê ' || label));
    doc := public.bank_wallet_apply(doc, 'hb', -hb, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB',
      'amount', -hb, 'category', 'Trường Canh Lệnh', 'reason', 'Thuê ' || label));
    doc := public.phh_add_guard(doc, _unit, _qty);
  end if;
  doc := jsonb_set(doc, '{protection}', coalesce(doc->'protection', '{}'::jsonb) || jsonb_build_object('orders',
    jsonb_build_array(ord) || case when jsonb_typeof(doc->'protection'->'orders') = 'array' then doc->'protection'->'orders' else '[]'::jsonb end));
  update public.profiles set data = doc where id = p.id returning * into p;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(p))
    || case when c.id is null then '{}'::jsonb else jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version)) end;
end;
$function$;

CREATE FUNCTION public.phh_order_status(_data jsonb, _order_id text, _status text)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select case when jsonb_typeof(_data->'protection'->'orders') = 'array' then jsonb_set(_data, '{protection,orders}', coalesce((
    select jsonb_agg(case when e.value->>'id' = _order_id then e.value || jsonb_build_object('status', _status) else e.value end order by e.ord)
      from jsonb_array_elements(_data->'protection'->'orders') with ordinality e(value, ord)), '[]'::jsonb)) else _data end
$function$;

CREATE OR REPLACE FUNCTION public.bank_clan_decide(_clan_id text, _invoice_id text, _approve boolean, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  admin boolean;
  p public.profiles;
  rp public.profiles;
  c public.clans;
  t text := public.bank_now();
  idx integer;
  inv jsonb;
  kind text;
  amount numeric;
  balance numeric;
  tx jsonb;
  result jsonb;
  goods jsonb;
  expired boolean;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('clans:supreme');
  select * into p from public.profiles where id = uid;
  if not found then raise exception 'not_allowed'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not admin and not public.is_clan_manager(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;

  select (e.ord - 1)::integer, e.value into idx, inv
    from jsonb_array_elements(
      case when jsonb_typeof(c.data->'invoices') = 'array' then c.data->'invoices' else '[]'::jsonb end
    ) with ordinality as e(value, ord)
   where e.value->>'id' = _invoice_id
   limit 1;
  if inv is null or inv->>'status' is distinct from 'pending' then raise exception 'invoice_not_pending'; end if;

  goods := inv->'goods';
  expired := goods is not null and coalesce((inv->>'expiresAt')::timestamptz < now(), false);
  if goods is not null then
    select * into rp from public.profiles where id::text = inv->>'requesterId' for update;
    if not found then raise exception 'not_allowed'; end if;
  end if;
  if not coalesce(_approve, false) or expired then
    if goods is not null then
      perform set_config('phh.bank_op', '1', true);
      update public.profiles set data = public.phh_order_status(data, goods->>'orderId',
        case when expired then 'Đã hủy (quá 72 giờ)' else 'Gia tộc từ chối' end) where id = rp.id;
    end if;
    perform set_config('phh.bank_op', '1', true);
    update public.clans
       set data = jsonb_set(data, array['invoices', idx::text], inv || jsonb_build_object(
         'status', 'rejected', 'decidedBy', p.username, 'decidedAt', t,
         'decisionNote', case when expired then 'Tự hủy vì quá 72 giờ' else left(trim(coalesce(_note, '')), 300) end))
     where id = _clan_id
     returning * into c;
    perform set_config('phh.bank_op', '', true);
    return jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
  end if;

  kind := coalesce(nullif(inv->>'kind', ''), 'sub');
  amount := round(coalesce((inv->>'amount')::numeric, 0));
  if amount <= 0 then raise exception 'bad_amount'; end if;
  balance := coalesce((c.data->>'balanceHB')::numeric, 0);

  if kind = 'add' then
    balance := balance + amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'add', 'amount', amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt đề nghị cộng quỹ ' || coalesce(inv->>'code', '') || ' của ' || coalesce(inv->>'requester', '') || ' — ' || coalesce(inv->>'item', ''));
  elsif kind = 'withdraw' then
    if amount > balance then raise exception 'insufficient_funds'; end if;
    -- The approved amount leaves the fund and lands in the requester's own wallet.
    select * into rp from public.profiles where id::text = inv->>'requesterId' for update;
    if not found then raise exception 'not_allowed'; end if;
    balance := balance - amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'invoice_paid', 'amount', -amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt rút quỹ ' || coalesce(inv->>'code', '') || ' về ví của ' || rp.username || ' — ' || coalesce(inv->>'item', ''));
  else
    if amount > balance then raise exception 'insufficient_funds'; end if;
    balance := balance - amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'invoice_paid', 'amount', -amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt đề nghị trừ quỹ ' || coalesce(inv->>'code', '') || ' của ' || coalesce(inv->>'requester', '') || ' — ' || coalesce(inv->>'item', ''));
  end if;

  perform set_config('phh.bank_op', '1', true);
  if goods is not null then
    if coalesce((rp.data->'assets'->>'hk')::numeric, 0) < (goods->>'hk')::numeric then raise exception 'requester_short_hk'; end if;
    update public.profiles
       set data = public.phh_order_status(public.phh_add_guard(public.bank_wallet_apply(data, 'hk', -(goods->>'hk')::numeric, jsonb_build_object(
         'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HK', 'amount', -(goods->>'hk')::numeric,
         'category', 'Trường Canh Lệnh', 'reason', coalesce(inv->>'item', ''))), goods->>'unit', (goods->>'qty')::integer), goods->>'orderId', 'Đã thanh toán')
     where id = rp.id
     returning * into rp;
  end if;
  if kind = 'withdraw' then
    update public.profiles
       set data = public.bank_wallet_apply(data, 'hb', amount, jsonb_build_object(
         'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', amount,
         'category', 'Rút quỹ gia tộc', 'type', 'Rút quỹ gia tộc',
         'reason', 'Rút quỹ ' || coalesce(c.data->>'name', '') || ': ' || coalesce(inv->>'item', ''),
         'note', 'Rút quỹ ' || coalesce(c.data->>'name', '') || ': ' || coalesce(inv->>'item', '')))
     where id = rp.id
     returning * into rp;
  end if;
  update public.clans
     set data = jsonb_set(
       jsonb_set(
         jsonb_set(data, array['invoices', idx::text], inv || jsonb_build_object(
           'status', 'paid', 'decidedBy', p.username, 'decidedAt', t,
           'decisionNote', case when kind = 'add' then 'Đã duyệt cộng vào công quỹ'
                                when kind = 'withdraw' then 'Đã duyệt, tiền đã về ví người rút'
                                else 'Đã duyệt chi từ công quỹ' end)),
         '{balanceHB}', to_jsonb(balance)),
       '{transactions}',
       jsonb_build_array(tx)
       || coalesce(case when jsonb_typeof(data->'transactions') = 'array' then data->'transactions' end, '[]'::jsonb))
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  result := jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
  if (kind = 'withdraw' or goods is not null) and rp.id = uid then
    result := result || jsonb_build_object('profile', jsonb_build_object('id', rp.id, 'username', rp.username, 'data', rp.data,
      'suspended', rp.suspended, 'approved', rp.approved, 'version', rp.version));
  end if;
  return result;
end;
$function$;
REVOKE ALL ON FUNCTION public.phh_clues_live(boolean) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_profile_payload(public.profiles) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_add_guard(jsonb, text, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.bank_week(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_order_status(jsonb, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.matvong_clue_vault() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.matvong_offer(text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.matvong_open(integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.roulette_spin_tqtp() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cgc_grant_spins(text, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.bank_transfer(text, integer, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.bank_auto_credit() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.tcl_hire(text, integer, boolean, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_clue_vault() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.matvong_offer(text, text, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.matvong_open(integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.roulette_spin_tqtp() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.cgc_grant_spins(text, integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.bank_transfer(text, integer, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.bank_auto_credit() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.tcl_hire(text, integer, boolean, text) TO authenticated, service_role;
