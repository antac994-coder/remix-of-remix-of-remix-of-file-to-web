  (function () {
    const OUTER_BUILDINGS = [{"id": "od-thai-hoa", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 1, "name": "Thái Hòa điện", "han": "太和殿", "desc": "Đại điện lớn nhất, nơi tổ chức đại điển (đăng cơ, sách phong, đại triều, v.v).", "posNote": "Trục chính giữa · phía trước Trung Hòa điện", "x": 452, "y": 46, "w": 226, "h": 62, "color": "gold"}, {"id": "od-trung-hoa", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 2, "name": "Trung Hòa điện", "han": "中和殿", "desc": "Điện nghỉ chân và chuẩn bị lễ nghi của Hoàng đế trước khi tiến hành đại lễ, thiết triều.", "posNote": "Trục chính giữa · giữa Thái Hòa & Bảo Hòa điện", "x": 452, "y": 122, "w": 226, "h": 54, "color": "gold"}, {"id": "od-bao-hoa", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 3, "name": "Bảo Hòa điện", "han": "保和殿", "desc": "Tổ chức ngự yến, thi đình và tiếp kiến quần thần.", "posNote": "Trục chính giữa · phía sau Trung Hòa điện", "x": 452, "y": 190, "w": 226, "h": 54, "color": "gold"}, {"id": "od-kham-chinh", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 4, "name": "Khâm Chính điện", "han": "欽政殿", "desc": "Nơi thiết thường triều, nghe bá quan tấu trình chính sự.", "posNote": "Bên trái trục giữa · trên Thừa Minh điện", "x": 328, "y": 60, "w": 108, "h": 58, "color": "plum"}, {"id": "od-van-hoa", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 5, "name": "Văn Hoa điện", "han": "文華殿", "desc": "Giảng kinh, luận bàn chính sự và triệu kiến văn thần.", "posNote": "Bên phải trục giữa · trên Vũ Anh điện", "x": 694, "y": 60, "w": 108, "h": 58, "color": "plum"}, {"id": "od-vu-anh", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 6, "name": "Vũ Anh điện", "han": "武英殿", "desc": "Triệu kiến võ quan, bàn quân vụ và ban thưởng tướng lĩnh.", "posNote": "Bên phải trục giữa · dưới Văn Hoa điện", "x": 694, "y": 134, "w": 108, "h": 58, "color": "plum"}, {"id": "od-thua-minh", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 7, "name": "Thừa Minh điện", "han": "承明殿", "desc": "Triệu kiến riêng đại thần, giải quyết chính sự cơ mật.", "posNote": "Bên trái trục giữa · dưới Khâm Chính điện", "x": 328, "y": 134, "w": 108, "h": 58, "color": "plum"}, {"id": "od-chieu-duc", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 8, "name": "Chiêu Đức đài", "han": "昭德臺", "desc": "Công bố chiếu thư, sắc mệnh và các quyết định trọng đại.", "posNote": "Góc trái dưới khu Ngoại triều · dưới Văn Uyên viện", "x": 328, "y": 286, "w": 108, "h": 48, "color": "slate"}, {"id": "od-van-uyen", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 9, "name": "Văn Uyên viện", "han": "文淵院", "desc": "Học sĩ hội họp, khảo luận kinh điển và biên soạn sách.", "posNote": "Bên trái phía dưới · trên Chiêu Đức đài", "x": 328, "y": 224, "w": 108, "h": 48, "color": "sky"}, {"id": "od-ham-quang", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 10, "name": "Hàm Quang viện", "han": "含光院", "desc": "Nơi bá quan chờ giờ vào triều.", "posNote": "Góc phải dưới khu Ngoại triều · dưới Túc Cung đường", "x": 694, "y": 286, "w": 108, "h": 48, "color": "slate"}, {"id": "od-tuc-cung", "group": "ngoai-trieu", "groupLabel": "Ngoại triều & Nghị chính", "stt": 11, "name": "Túc Cung đường", "han": "肅恭堂", "desc": "Nơi quan viên chuẩn bị triều phục, văn thư và tấu sự.", "posNote": "Bên phải phía dưới · trên Hàm Quang viện", "x": 694, "y": 224, "w": 108, "h": 48, "color": "sky"}, {"id": "od-noi-vu", "group": "noi-vu", "groupLabel": "Cơ quan quản lý Nội vụ", "stt": 1, "name": "Nội Vụ phủ", "han": "內務府", "desc": "Tổng quản tài sản, nhân sự, chi tiêu và hậu cần hoàng thất.", "posNote": "Khu Nội vụ (bên trái Ngoại Đình) · hàng 1 trái", "x": 30, "y": 46, "w": 128, "h": 54, "color": "sky"}, {"id": "od-noi-thi", "group": "noi-vu", "groupLabel": "Cơ quan quản lý Nội vụ", "stt": 2, "name": "Nội Thị tỉnh", "han": "內侍省", "desc": "Quản lý thái giám, nội thị và phân công công việc.", "posNote": "Khu Nội vụ (bên trái Ngoại Đình) · hàng 1 phải", "x": 168, "y": 46, "w": 128, "h": 54, "color": "sky"}, {"id": "od-kinh-su", "group": "noi-vu", "groupLabel": "Cơ quan quản lý Nội vụ", "stt": 3, "name": "Kính Sự phòng", "han": "敬事房", "desc": "Ghi chép và quản lý các công việc phục vụ Nội đình.", "posNote": "Khu Nội vụ (bên trái Ngoại Đình) · hàng 2 trái", "x": 30, "y": 114, "w": 128, "h": 54, "color": "sky"}, {"id": "od-khoi-cu", "group": "noi-vu", "groupLabel": "Cơ quan quản lý Nội vụ", "stt": 4, "name": "Khởi Cư viện", "han": "起居院", "desc": "Ghi chép lời nói và hoạt động thường ngày của hoàng đế.", "posNote": "Khu Nội vụ (bên trái Ngoại Đình) · hàng 2 phải", "x": 168, "y": 114, "w": 128, "h": 54, "color": "sky"}, {"id": "od-ngu-tien", "group": "noi-vu", "groupLabel": "Cơ quan quản lý Nội vụ", "stt": 5, "name": "Ngự Tiền phòng", "han": "御前房", "desc": "Tiếp nhận tấu trình, tổ chức công việc ngự tiền.", "posNote": "Khu Nội vụ (bên trái Ngoại Đình) · hàng 3 trái", "x": 30, "y": 182, "w": 128, "h": 54, "color": "sky"}, {"id": "od-tuyen-dat", "group": "noi-vu", "groupLabel": "Cơ quan quản lý Nội vụ", "stt": 6, "name": "Tuyên Đạt cục", "han": "宣達局", "desc": "Truyền đạt mệnh lệnh và chỉ dụ trong cung.", "posNote": "Khu Nội vụ (bên trái Ngoại Đình) · hàng 3 phải", "x": 168, "y": 182, "w": 128, "h": 54, "color": "sky"}, {"id": "od-thai-y", "group": "y-duoc", "groupLabel": "Y Dược", "stt": 1, "name": "Thái Y viện", "han": "太醫院", "desc": "Phụ trách khám chữa bệnh cho hoàng thất và người được ban ân.", "posNote": "Khu Y Dược (dưới khu Nội vụ) · bên phải", "x": 212, "y": 274, "w": 84, "h": 58, "color": "sage"}, {"id": "od-ngu-duoc", "group": "y-duoc", "groupLabel": "Y Dược", "stt": 2, "name": "Ngự Dược phòng", "han": "御藥房", "desc": "Bào chế, bảo quản và cung ứng thuốc", "posNote": "Khu Y Dược (dưới khu Nội vụ) · chính giữa", "x": 121, "y": 274, "w": 84, "h": 58, "color": "sage"}, {"id": "od-duoc-kho", "group": "y-duoc", "groupLabel": "Y Dược", "stt": 3, "name": "Dược khố", "han": "藥庫", "desc": "Bảo quản dược liệu và thuốc quý. (Trên Bố cục sơ bộ ghi là Dược phòng.)", "posNote": "Khu Y Dược (dưới khu Nội vụ) · bên trái", "x": 30, "y": 274, "w": 84, "h": 58, "color": "sage"}, {"id": "od-thai-mieu", "group": "te-tu", "groupLabel": "Tế tự & Tang lễ Hoàng gia", "stt": 1, "name": "Thái miếu", "han": "太廟", "desc": "Thờ tổ tiên hoàng tộc, cử hành đại lễ tế tổ", "posNote": "Khu Tế tự (bên phải Ngoại Đình) · hàng 1 trái", "x": 834, "y": 46, "w": 128, "h": 56, "color": "plum"}, {"id": "od-canh-tong", "group": "te-tu", "groupLabel": "Tế tự & Tang lễ Hoàng gia", "stt": 2, "name": "Cảnh Tông điện", "han": "景宗殿", "desc": "Thờ phụng tiên đế, tiên hậu để tế lễ thường xuyên.", "posNote": "Khu Tế tự (bên phải Ngoại Đình) · hàng 1 phải", "x": 972, "y": 46, "w": 128, "h": 56, "color": "plum"}, {"id": "od-to-an", "group": "te-tu", "groupLabel": "Tế tự & Tang lễ Hoàng gia", "stt": 3, "name": "Tổ Ân điện", "han": "祖恩殿", "desc": "Lưu giữ chân dung và bài vị các hoàng đế tiền triều.", "posNote": "Khu Tế tự (bên phải Ngoại Đình) · hàng 2 trái", "x": 834, "y": 118, "w": 128, "h": 56, "color": "plum"}, {"id": "od-kham-thien", "group": "te-tu", "groupLabel": "Tế tự & Tang lễ Hoàng gia", "stt": 4, "name": "Khâm Thiên điện", "han": "欽天殿", "desc": "Cử hành nghi lễ kính trời và cầu phúc.", "posNote": "Khu Tế tự (bên phải Ngoại Đình) · hàng 2 phải", "x": 972, "y": 118, "w": 128, "h": 56, "color": "plum"}, {"id": "od-dien-phuc", "group": "te-tu", "groupLabel": "Tế tự & Tang lễ Hoàng gia", "stt": 5, "name": "Diên Phúc điện", "han": "延福殿", "desc": "Tổ chức nghi lễ cầu phúc, cầu an, cầu thọ.", "posNote": "Khu Tế tự (bên phải Ngoại Đình) · hàng 3 trái", "x": 834, "y": 190, "w": 128, "h": 56, "color": "plum"}, {"id": "od-ngung-tuc", "group": "te-tu", "groupLabel": "Tế tự & Tang lễ Hoàng gia", "stt": 6, "name": "Ngưng Túc cung", "han": "凝肅宮", "desc": "Nơi trai giới trước các nghi lễ tế tự trọng đại, không dùng làm nơi cư trú thường xuyên.", "posNote": "Khu Tế tự (bên phải Ngoại Đình) · hàng 3 phải", "x": 972, "y": 190, "w": 128, "h": 56, "color": "plum"}, {"id": "od-tuc-le", "group": "te-tu", "groupLabel": "Tế tự & Tang lễ Hoàng gia", "stt": 7, "name": "Túc Lễ sở", "han": "肅禮所", "desc": "Chuẩn bị vật dụng, tang phục và nghi thức tang lễ.", "posNote": "Khu Tế tự (bên phải Ngoại Đình) · hàng 4 trái", "x": 834, "y": 262, "w": 128, "h": 56, "color": "plum"}, {"id": "od-tu-lang", "group": "te-tu", "groupLabel": "Tế tự & Tang lễ Hoàng gia", "stt": 8, "name": "Từ Lăng điện", "han": "慈陵殿", "desc": "Nơi quàn linh cữu hoàng thất trong thời gian tang lễ.", "posNote": "Khu Tế tự (bên phải Ngoại Đình) · hàng 4 phải", "x": 972, "y": 262, "w": 128, "h": 56, "color": "plum"}, {"id": "od-sung-van", "group": "giao-duong", "groupLabel": "Giáo dưỡng Hoàng thất", "stt": 1, "name": "Sùng Văn các", "han": "崇文閣", "desc": "Lưu giữ kinh sách, giảng dạy cho hoàng thái tử.", "posNote": "Khu Giáo dưỡng (nằm gần Thụy Ân tiểu viên · Tả viên)", "x": 38, "y": 398, "w": 196, "h": 56, "color": "amber"}, {"id": "od-minh-luan", "group": "giao-duong", "groupLabel": "Giáo dưỡng Hoàng thất", "stt": 2, "name": "Minh Luân đường", "han": "明倫堂", "desc": "Giảng dạy kinh sử, lễ pháp và đạo trị quốc.", "posNote": "Khu Giáo dưỡng (nằm gần Thụy Ân tiểu viên · Tả viên)", "x": 248, "y": 398, "w": 196, "h": 56, "color": "amber"}, {"id": "od-bich-son", "group": "giao-duong", "groupLabel": "Giáo dưỡng Hoàng thất", "stt": 3, "name": "Bích Sơn đường", "han": "碧山堂", "desc": "Nơi hoàng tử, hoàng tôn học văn chương và kinh sử.", "posNote": "Khu Giáo dưỡng (nằm gần Thụy Ân tiểu viên · Tả viên)", "x": 458, "y": 398, "w": 196, "h": 56, "color": "amber"}, {"id": "od-chieu-khanh", "group": "giao-duong", "groupLabel": "Giáo dưỡng Hoàng thất", "stt": 4, "name": "Chiêu Khánh đường", "han": "昭慶堂", "desc": "Nơi công chúa học lễ nghi, văn chương.", "posNote": "Khu Giáo dưỡng (nằm gần Thụy Ân tiểu viên · Tả viên)", "x": 668, "y": 398, "w": 196, "h": 56, "color": "amber"}, {"id": "od-liet-phuong", "group": "giao-duong", "groupLabel": "Giáo dưỡng Hoàng thất", "stt": 5, "name": "Liệt Phương giáo trường", "han": "", "desc": "Nơi hoàng tử, hoàng tôn tập võ nghệ, cưỡi ngựa và bắn cung.", "posNote": "Khu Giáo dưỡng (nằm gần Thụy Ân tiểu viên · Tả viên)", "x": 878, "y": 398, "w": 212, "h": 56, "color": "amber"}];
    const LOT_TIERS = [{"id": "lo-1", "code": "Lô 1", "tier": "Thượng phẩm", "price": 2500, "priceText": "2.500 hòa bạc", "badgeBg": "bg-silk-gold text-pine-deep", "border": "border-silk-gold/70", "desc": "Tọa lạc tại vị trí đắc địa bậc nhất, thế đất vuông vức, địa thế rộng rãi, phong quang khoáng đạt. Giao thông thuận tiện, phố thị náo nhiệt, cảnh quan thanh nhã, dân cư đông đúc, sinh khí hưng thịnh."}, {"id": "lo-2", "code": "Lô 2", "tier": "Trung phẩm", "price": 2000, "priceText": "2.000 hòa bạc", "badgeBg": "bg-[#1f4438] text-[#f3ede0]", "border": "border-[#1f4438]/40", "desc": "Có vị trí tương đối thuận lợi, diện tích vừa phải, đường đi dễ dàng. Nằm cách khu phố chính một quãng, xung quanh có dân cư sinh sống và một số hàng quán nhỏ. Không gian tương đối yên tĩnh, điều kiện sinh hoạt đầy đủ."}, {"id": "lo-3", "code": "Lô 3", "tier": "Thứ phẩm", "price": 1800, "priceText": "1.800 hòa bạc", "badgeBg": "bg-[#7a6354] text-[#faf6ee]", "border": "border-[#7a6354]/40", "desc": "Khu vực ngoại vi, vị trí tương đối khuất, diện tích và mặt tiền khiêm tốn. Đường dẫn vào tương đối nhỏ, xung quanh chủ yếu là nhà dân và đất trống, mật độ cư trú chưa cao. Bù lại, không gian thoáng đãng, ít chịu ảnh hưởng bởi sự náo nhiệt của phố thị, có ưu thế về giá thành."}];
    const LOT_DISTRICTS = [{"id": "tuong-hoai", "name": "Huyện Tương Hoài", "quadrant": "Tây Bắc kinh thành · Trên Đại Lộ", "roads": ["Bắc Lộ", "Đại Lộ", "Hội Viên Lộ", "Hội Bảo Lộ", "Hội Túy Lộ", "Hội Chức Lộ"], "landmarks": ["Chính Giác cung", "Sông Nguyệt Hà", "Chợ Tây", "Khách điếm", "Bách Hý lâu", "Cơ quan hành chính"], "note": "Khu vực thương nghiệp sầm uất tiếp giáp sông Nguyệt Hà; các lô hạng 1 tập trung dọc trục Bắc Lộ, Đại Lộ và quanh Cơ quan hành chính, Bách Hý lâu."}, {"id": "ngu-luong", "name": "Huyện Ngu Lương", "quadrant": "Đông Bắc kinh thành · Trên Đại Lộ", "roads": ["Bắc Lộ", "Đại Lộ", "Thủy Vận Lộ", "Thủy Châu Lộ", "Thủy Hoa Lộ", "Thủy Chiếu Lộ"], "landmarks": ["Cơ quan hành chính", "Kính Hoa đài", "Chợ Đông", "Ngọc Khuê các"], "note": "Khu vực tập trung xa xỉ phẩm và cổ vật; nổi bật với Kính Hoa đài, Ngọc Khuê các và dãy lô sát Chợ Đông."}, {"id": "tu-khe", "name": "Huyện Từ Khê", "quadrant": "Tây Nam kinh thành · Dưới Đại Lộ", "roads": ["Nam Lộ", "Đại Lộ", "Kỳ Tê Lộ", "Kỳ Tín Lộ", "Kỳ Khang Lộ", "Kỳ Ninh Lộ"], "landmarks": ["Hòa Thúy tự", "Tụ Hiền viện", "Hiến Khoa viện", "Khách điếm", "Chợ Tây", "Cơ quan hành chính"], "note": "Nhịp sống yên bình, đông cư dân; nổi bật với cụm văn giáo (Tụ Hiền viện, Hiến Khoa viện) và Hòa Thúy tự."}, {"id": "vinh-xuong", "name": "Huyện Vĩnh Xương", "quadrant": "Đông Nam kinh thành · Dưới Đại Lộ", "roads": ["Nam Lộ", "Đại Lộ", "Thái Tấn Lộ", "Thái Cử Lộ", "Thái Giang Lộ", "Thái Miên Lộ"], "landmarks": ["Cơ quan hành chính", "KDC Bách Công", "Giáo Phường ty"], "note": "Khu sản xuất thủ công và dân sinh; có KDC Bách Công, Giáo Phường ty và dải lô hạng 3 chạy dọc rìa Đông."}];

    // Coordinate map (%) aligned directly onto the Song-dynasty Ngoại Đình illustration
    const OUTER_PIN_COORDS = {
      'od-thai-hoa':    { x: 50, y: 44 },
      'od-trung-hoa':   { x: 50, y: 29.5 },
      'od-bao-hoa':     { x: 50, y: 19.5 },
      'od-kham-chinh':  { x: 40.5, y: 27 },
      'od-van-hoa':     { x: 59.5, y: 27 },
      'od-vu-anh':      { x: 63.5, y: 41.5 },
      'od-thua-minh':   { x: 36.5, y: 41.5 },
      'od-van-uyen':    { x: 38.5, y: 55 },
      'od-chieu-duc':   { x: 41.5, y: 63.5 },
      'od-tuc-cung':    { x: 61.5, y: 55 },
      'od-ham-quang':   { x: 58.5, y: 63.5 },
      'od-noi-vu':      { x: 25.5, y: 15.5 },
      'od-noi-thi':     { x: 33.5, y: 14 },
      'od-kinh-su':     { x: 21.5, y: 25 },
      'od-khoi-cu':     { x: 30, y: 27 },
      'od-ngu-tien':    { x: 24, y: 37 },
      'od-tuyen-dat':   { x: 32, y: 36 },
      'od-duoc-kho':    { x: 16.5, y: 52 },
      'od-ngu-duoc':    { x: 22.5, y: 55.5 },
      'od-thai-y':      { x: 29, y: 50.5 },
      'od-thai-mieu':   { x: 67.5, y: 15 },
      'od-canh-tong':   { x: 75.5, y: 15 },
      'od-to-an':       { x: 67, y: 26 },
      'od-kham-thien':  { x: 76.5, y: 26 },
      'od-dien-phuc':   { x: 73, y: 38 },
      'od-ngung-tuc':   { x: 81.5, y: 35 },
      'od-tuc-le':      { x: 74, y: 51.5 },
      'od-tu-lang':     { x: 82.5, y: 48 },
      'od-sung-van':    { x: 13.5, y: 80.5 },
      'od-minh-luan':   { x: 22.5, y: 79.5 },
      'od-bich-son':    { x: 31.5, y: 81.5 },
      'od-chieu-khanh': { x: 40, y: 80.5 },
      'od-liet-phuong': { x: 74, y: 80.5 }
    };

    // Interactive landmarks & lot pins aligned onto the Chang'an cadastral graphic map
    const LOT_LANDMARKS = [
      { dist: 'tuong-hoai', label: 'Chính Giác cung', x: 23, y: 16 },
      { dist: 'tuong-hoai', label: 'Bách Hý lâu', x: 33.5, y: 16.5 },
      { dist: 'tuong-hoai', label: 'Chợ Tây', x: 16, y: 27 },
      { dist: 'tuong-hoai', label: 'Sông Nguyệt Hà', x: 24, y: 30 },
      { dist: 'tuong-hoai', label: 'Khách điếm', x: 21, y: 40 },
      { dist: 'tuong-hoai', label: 'Hành chính', x: 36, y: 40.5 },
      { dist: 'ngu-luong',  label: 'Kính Hoa đài', x: 84.5, y: 21 },
      { dist: 'ngu-luong',  label: 'Chợ Đông', x: 81, y: 35.5 },
      { dist: 'ngu-luong',  label: 'Ngọc Khuê các', x: 69, y: 31.5 },
      { dist: 'ngu-luong',  label: 'Hành chính', x: 63.5, y: 40.5 },
      { dist: 'tu-khe',     label: 'Hành chính', x: 41.5, y: 55.5 },
      { dist: 'tu-khe',     label: 'Chợ Tây', x: 21, y: 60.5 },
      { dist: 'tu-khe',     label: 'Tụ Hiền viện', x: 31, y: 65 },
      { dist: 'tu-khe',     label: 'Khách điếm', x: 39, y: 64 },
      { dist: 'tu-khe',     label: 'Hòa Thúy tự', x: 21.5, y: 76.5 },
      { dist: 'tu-khe',     label: 'Hiến Khoa viện', x: 31.5, y: 76.5 },
      { dist: 'vinh-xuong', label: 'Hành chính', x: 58.5, y: 55.5 },
      { dist: 'vinh-xuong', label: 'KDC Bách Công', x: 68, y: 62.5 },
      { dist: 'vinh-xuong', label: 'Giáo Phường ty', x: 78.5, y: 62.5 }
    ];

    const LOT_PINS = [
      // Huyện Tương Hoài (Tây Bắc)
      { id: 'p-th-1a', dist: 'tuong-hoai', tier: 'lo-1', num: 1, road: 'Đại Lộ · Hội Viên Lộ', x: 31, y: 45 },
      { id: 'p-th-1b', dist: 'tuong-hoai', tier: 'lo-1', num: 1, road: 'Bắc Lộ · gần Bách Hý lâu', x: 35.5, y: 21.5 },
      { id: 'p-th-1c', dist: 'tuong-hoai', tier: 'lo-1', num: 1, road: 'Hội Bảo Lộ · trục trung tâm', x: 43, y: 40.5 },
      { id: 'p-th-2a', dist: 'tuong-hoai', tier: 'lo-2', num: 2, road: 'Hội Túy Lộ · gần Chợ Tây', x: 16, y: 34.5 },
      { id: 'p-th-2b', dist: 'tuong-hoai', tier: 'lo-2', num: 2, road: 'Hội Chức Lộ · ven sông', x: 29, y: 36 },
      { id: 'p-th-3a', dist: 'tuong-hoai', tier: 'lo-3', num: 3, road: 'Rìa Tây Bắc · Tương Hoài', x: 10.5, y: 18 },
      { id: 'p-th-3b', dist: 'tuong-hoai', tier: 'lo-3', num: 3, road: 'Rìa Tây · trên Đại Lộ', x: 10.5, y: 37 },
      // Huyện Ngu Lương (Đông Bắc)
      { id: 'p-nl-1a', dist: 'ngu-luong', tier: 'lo-1', num: 1, road: 'Đại Lộ · Thủy Vận Lộ', x: 57, y: 45 },
      { id: 'p-nl-1b', dist: 'ngu-luong', tier: 'lo-1', num: 1, road: 'Thủy Châu Lộ · sát Chợ Đông', x: 75, y: 39.5 },
      { id: 'p-nl-1c', dist: 'ngu-luong', tier: 'lo-1', num: 1, road: 'Bắc Lộ · Kính Hoa đài', x: 76, y: 18.5 },
      { id: 'p-nl-2a', dist: 'ngu-luong', tier: 'lo-2', num: 2, road: 'Thủy Hoa Lộ · gần Ngọc Khuê các', x: 66.5, y: 24 },
      { id: 'p-nl-2b', dist: 'ngu-luong', tier: 'lo-2', num: 2, road: 'Thủy Chiếu Lộ · khu dân cư', x: 73, y: 25 },
      { id: 'p-nl-3a', dist: 'ngu-luong', tier: 'lo-3', num: 3, road: 'Rìa Đông Bắc · Ngu Lương', x: 89.5, y: 34 },
      { id: 'p-nl-3b', dist: 'ngu-luong', tier: 'lo-3', num: 3, road: 'Cực Bắc · Thủy Hoa Lộ', x: 65, y: 14 },
      // Huyện Từ Khê (Tây Nam)
      { id: 'p-tk-1a', dist: 'tu-khe', tier: 'lo-1', num: 1, road: 'Đại Lộ · gần Hành chính', x: 45, y: 54 },
      { id: 'p-tk-1b', dist: 'tu-khe', tier: 'lo-1', num: 1, road: 'Kỳ Tê Lộ · mặt Đại Lộ', x: 32, y: 54 },
      { id: 'p-tk-2a', dist: 'tu-khe', tier: 'lo-2', num: 2, road: 'Kỳ Tín Lộ · cụm Văn giáo', x: 39, y: 74 },
      { id: 'p-tk-2b', dist: 'tu-khe', tier: 'lo-2', num: 2, road: 'Kỳ Khang Lộ · quanh Chợ Tây', x: 15, y: 67 },
      { id: 'p-tk-2c', dist: 'tu-khe', tier: 'lo-2', num: 2, road: 'Nam Lộ · gần Hòa Thúy tự', x: 30, y: 83.5 },
      { id: 'p-tk-3a', dist: 'tu-khe', tier: 'lo-3', num: 3, road: 'Rìa Tây Nam · Từ Khê', x: 11.5, y: 78 },
      { id: 'p-tk-3b', dist: 'tu-khe', tier: 'lo-3', num: 3, road: 'Kỳ Ninh Lộ · khu ngoại vi', x: 11.5, y: 57 },
      // Huyện Vĩnh Xương (Đông Nam)
      { id: 'p-vx-1a', dist: 'vinh-xuong', tier: 'lo-1', num: 1, road: 'Đại Lộ · Thái Tấn Lộ', x: 55, y: 54 },
      { id: 'p-vx-1b', dist: 'vinh-xuong', tier: 'lo-1', num: 1, road: 'Thái Cử Lộ · mặt Đại Lộ', x: 68, y: 54 },
      { id: 'p-vx-2a', dist: 'vinh-xuong', tier: 'lo-2', num: 2, road: 'Thái Giang Lộ · KDC Bách Công', x: 63, y: 72.5 },
      { id: 'p-vx-2b', dist: 'vinh-xuong', tier: 'lo-2', num: 2, road: 'Thái Miên Lộ · gần Giáo Phường ty', x: 76.5, y: 74 },
      { id: 'p-vx-3a', dist: 'vinh-xuong', tier: 'lo-3', num: 3, road: 'Rìa Đông · Vĩnh Xương', x: 88.5, y: 59 },
      { id: 'p-vx-3b', dist: 'vinh-xuong', tier: 'lo-3', num: 3, road: 'Rìa Đông Nam · Nam Lộ', x: 87.5, y: 78 },
      { id: 'p-vx-3c', dist: 'vinh-xuong', tier: 'lo-3', num: 3, road: 'Nam Lộ · trục phía Nam', x: 58.5, y: 83.5 }
    ];

    const COLOR_MAP = {
      gold:  { fill: '#d8be8f', stroke: '#8c6930', text: '#162822', sub: '#3e321a' },
      plum:  { fill: '#ead7cf', stroke: '#8d656d', text: '#2a1c20', sub: '#69454e' },
      sky:   { fill: '#d8e6ee', stroke: '#4d7186', text: '#162c38', sub: '#36586c' },
      slate: { fill: '#cddce6', stroke: '#49687c', text: '#162a36', sub: '#375466' },
      sage:  { fill: '#dce9df', stroke: '#4a7059', text: '#162e20', sub: '#355742' },
      amber: { fill: '#efe0bc', stroke: '#9b7438', text: '#261f12', sub: '#5d461d' }
    };

    const GROUP_PIN_STYLE = {
      'ngoai-trieu': { bg: '#d8be8f', fg: '#12241d' },
      'noi-vu':      { bg: '#8fb8cc', fg: '#0e222e' },
      'y-duoc':      { bg: '#9ec4ae', fg: '#0f2619' },
      'te-tu':       { bg: '#cfa8b2', fg: '#2b141a' },
      'giao-duong':  { bg: '#efe0bc', fg: '#2c200c' }
    };

    const TIER_PIN_STYLE = {
      'lo-1': { bg: '#d8be8f', fg: '#0f221c', label: 'Lô 1 · Thượng phẩm', price: 2500 },
      'lo-2': { bg: '#1f5443', fg: '#f3ede0', label: 'Lô 2 · Trung phẩm',  price: 2000 },
      'lo-3': { bg: '#7a5a46', fg: '#faf6ee', label: 'Lô 3 · Thứ phẩm',    price: 1800 }
    };

    let activeOuterGroup = 'all';
    let activeOuterId = OUTER_BUILDINGS[0].id;
    let outerShowLabels = true;

    let lotsShowLabels = true;
    let lotsShowZones = true;
    let activeLotDist = 'all';
    let activeLotTier = 'all';
    let selectedLotPrice = null;

    function esc(s) {
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function showTooltip(tipEl, stageEl, e, htmlContent) {
      if (!tipEl || !stageEl) return;
      tipEl.innerHTML = htmlContent;
      tipEl.classList.remove('hidden');
      const rect = stageEl.getBoundingClientRect();
      const left = Math.min(rect.width - 220, Math.max(10, e.clientX - rect.left + 14));
      const top = Math.max(10, e.clientY - rect.top - 56);
      tipEl.style.left = left + 'px';
      tipEl.style.top = top + 'px';
      requestAnimationFrame(() => { tipEl.style.opacity = '1'; });
    }
    function hideTooltip(tipEl) {
      if (!tipEl) return;
      tipEl.style.opacity = '0';
      tipEl.classList.add('hidden');
    }

    // ==================== NGOẠI ĐÌNH ====================
    const outerView = window.PHH_MAP_VIEW.create({
      ids: { viewport: 'outer-art-stage', stage: 'outer-art-canvas', zoomIn: 'outer-art-zoom-in', zoomOut: 'outer-art-zoom-out', reset: 'outer-art-zoom-reset', label: 'outer-art-zoom-lbl' },
      ratio: 16 / 9, pins: '.phh-art-pin',
      onPan: () => hideTooltip(document.getElementById('outer-art-tooltip'))
    });
    function fitOuterLabels() {
      const canvas = document.getElementById('outer-art-canvas');
      if (!canvas) return;
      window.PHH_MAP_LABELS.fit({
        layer: canvas, pins: canvas.querySelectorAll('.phh-art-pin, #outer-art-zones .phh-pin-label'),
        label: '.phh-pin-label', dot: '.phh-pin-dot', zoomed: outerView.scale > 1,
        isSelected: n => n.classList.contains('is-selected'),
        isDimmed: n => n.classList.contains('is-dimmed')
      });
    }

    function selectOuter(id) {
      const b = OUTER_BUILDINGS.find(x => x.id === id) || OUTER_BUILDINGS[0];
      activeOuterId = b.id;
      const elGroup = document.getElementById('outer-detail-group');
      const elStt = document.getElementById('outer-detail-stt');
      const elName = document.getElementById('outer-detail-name');
      const elHan = document.getElementById('outer-detail-han');
      const elDesc = document.getElementById('outer-detail-desc');
      const elPos = document.getElementById('outer-detail-pos');
      if (elGroup) elGroup.textContent = b.groupLabel;
      if (elStt) elStt.textContent = `Mục #${b.stt} trong khu`;
      if (elName) elName.textContent = b.name;
      if (elHan) elHan.textContent = b.han;
      if (elDesc) elDesc.textContent = b.desc;
      if (elPos) elPos.textContent = ' ' + b.posNote;

      document.querySelectorAll('#outer-art-pins .phh-art-pin').forEach(pin => {
        pin.classList.toggle('is-selected', pin.dataset.id === b.id);
      });
      fitOuterLabels();
      outerView.reveal(document.querySelector('#outer-art-pins .phh-art-pin.is-selected'));
      document.querySelectorAll('#outer-results-grid .outer-card').forEach(card => {
        card.classList.toggle('ring-2', card.dataset.id === b.id);
        card.classList.toggle('ring-silk-gold', card.dataset.id === b.id);
      });
    }

    window.renderOuterMap = function () {
      const qEl = document.getElementById('map-search');
      const q = qEl ? qEl.value.trim().toLowerCase() : '';
      const artPins = document.getElementById('outer-art-pins');
      const artStage = document.getElementById('outer-art-stage');
      const artTip = document.getElementById('outer-art-tooltip');
      const grid = document.getElementById('outer-results-grid');
      const cnt = document.getElementById('outer-results-count');
      if (!grid) return;

      const filtered = OUTER_BUILDINGS.filter(b => {
        const gOk = activeOuterGroup === 'all' || b.group === activeOuterGroup;
        const txt = `${b.name} ${b.han} ${b.groupLabel} ${b.desc} ${b.posNote}`.toLowerCase();
        return gOk && (!q || txt.includes(q));
      });
      const matchSet = new Set(filtered.map(b => b.id));

      // Render pins on illustrated Ngoại Đình map
      if (artPins) {
        artPins.innerHTML = OUTER_BUILDINGS.map(b => {
          const pos = OUTER_PIN_COORDS[b.id] || { x: 50, y: 50 };
          const st = GROUP_PIN_STYLE[b.group] || GROUP_PIN_STYLE['ngoai-trieu'];
          const visible = matchSet.has(b.id);
          const isSel = b.id === activeOuterId;
          return `<button type="button" data-id="${esc(b.id)}" class="phh-art-pin ${isSel ? 'is-selected' : ''} ${visible ? '' : 'is-dimmed'}" style="left:${pos.x}%; top:${pos.y}%;" aria-label="${esc(b.name)} (${esc(b.han)})">
            <span class="phh-pin-dot" style="background:${st.bg}; color:${st.fg};">${b.stt}</span>
            <span class="phh-pin-label">${esc(b.name)}</span>
          </button>`;
        }).join('');

        artPins.querySelectorAll('.phh-art-pin').forEach(pin => {
          const b = OUTER_BUILDINGS.find(x => x.id === pin.dataset.id);
          if (!b) return;
          pin.addEventListener('click', (e) => { e.stopPropagation(); selectOuter(b.id); });
          pin.addEventListener('mouseenter', (e) => showTooltip(artTip, artStage, e,
            `<div class="text-[10.5px] uppercase tracking-[0.12em] text-silk-gold">${esc(b.groupLabel)} · #${b.stt}</div>` +
            `<div class="font-semibold text-silk-light mt-0.5">${esc(b.name)} <span class="font-cjk text-ink-mist">${esc(b.han)}</span></div>` +
            `<div class="text-[10px] text-ink-mist mt-1">${esc(b.desc)}</div>`
          ));
          pin.addEventListener('mouseleave', () => hideTooltip(artTip));
        });
      }


      grid.innerHTML = filtered.map(b => `
        <button type="button" data-id="${esc(b.id)}" class="outer-card text-left pine-card border border-silk-gold/30 p-3.5 hover:border-silk-gold transition">
          <div class="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.12em] text-silk-gold">
            <span>${esc(b.groupLabel)}</span>
            <span>#${b.stt}</span>
          </div>
          <div class="mt-1 flex items-baseline justify-between gap-2">
            <span class="font-semibold text-sm text-silk-light">${esc(b.name)}</span>
            <span class="font-cjk text-xs text-ink-mist">${esc(b.han)}</span>
          </div>
          <p class="mt-1.5 text-xs text-ink-mist/90 leading-relaxed line-clamp-2">${esc(b.desc)}</p>
        </button>
      `).join('');

      grid.querySelectorAll('.outer-card').forEach(card => {
        card.addEventListener('click', () => {
          selectOuter(card.dataset.id);
          document.getElementById('outer-art-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });

      if (cnt) cnt.textContent = `Hiển thị ${filtered.length} / ${OUTER_BUILDINGS.length} công trình`;
      selectOuter(activeOuterId);
    };

    // Group filter pills
    document.querySelectorAll('.outer-group-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeOuterGroup = btn.dataset.outerGroup;
        document.querySelectorAll('.outer-group-pill').forEach(b => {
          const active = b === btn;
          b.classList.toggle('bg-silk-gold', active);
          b.classList.toggle('text-pine-deep', active);
          b.classList.toggle('border-silk-gold', active);
          b.classList.toggle('font-semibold', active);
          b.classList.toggle('bg-pine-mid/60', !active);
          b.classList.toggle('text-ink-mist', !active);
          b.classList.toggle('border-silk-gold/30', !active);
          b.classList.toggle('font-medium', !active);
        });
        window.renderOuterMap();
      });
    });

    document.getElementById('outer-toggle-labels')?.addEventListener('click', (e) => {
      outerShowLabels = !outerShowLabels;
      document.getElementById('outer-art-canvas')?.classList.toggle('phh-labels-hidden', !outerShowLabels);
      e.currentTarget.textContent = outerShowLabels ? 'Ẩn nhãn' : 'Hiện nhãn';
      fitOuterLabels();
    });
    if (document.getElementById('outer-art-canvas')) window.PHH_MAP_LABELS.watch(document.getElementById('outer-art-canvas'), fitOuterLabels);

    document.getElementById('outer-copy-name')?.addEventListener('click', () => {
      const b = OUTER_BUILDINGS.find(x => x.id === activeOuterId);
      if (!b) return;
      const txt = b.han ? `${b.name} (${b.han})` : b.name;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
      if (typeof showToast === 'function') showToast(`Đã chép: ${txt}`);
    });

    // ==================== PHÂN LÔ BÁN NỀN ====================
    function renderLotTiers() {
      const el = document.getElementById('lots-tier-cards');
      if (!el) return;
      el.innerHTML = LOT_TIERS.map(t => `
        <div class="paper-card border ${t.border} p-5 flex flex-col justify-between shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] ${t.badgeBg}">${esc(t.code)} · ${esc(t.tier)}</span>
              <span class="font-phh-title text-lg font-semibold text-pine-deep">${esc(t.priceText)}</span>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-ink/90">${esc(t.desc)}</p>
          </div>
          <button type="button" data-pick-price="${t.price}" class="lot-pick-btn mt-4 w-full border border-pine-deep/25 bg-[#ebe3d2] py-1.5 text-xs font-semibold text-pine-deep hover:bg-pine-deep hover:text-[#f3ede0] transition">Chọn vào bộ tính giá</button>
        </div>
      `).join('');
      el.querySelectorAll('.lot-pick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const sel = document.getElementById('lot-calc-tier');
          if (sel) { sel.value = btn.dataset.pickPrice; updateLotCalc(); }
        });
      });
    }

    function updateLotSelectionBar(badgeText, badgeStyle, titleText, metaText, priceVal) {
      const badge = document.getElementById('lots-sel-badge');
      const title = document.getElementById('lots-sel-title');
      const meta = document.getElementById('lots-sel-meta');
      const applyBtn = document.getElementById('lots-sel-apply');
      if (badge) { badge.textContent = badgeText; badge.style.background = badgeStyle.bg; badge.style.color = badgeStyle.fg; }
      if (title) title.textContent = titleText;
      if (meta) meta.textContent = metaText;
      selectedLotPrice = priceVal || null;
      if (applyBtn) applyBtn.classList.toggle('hidden', !priceVal);
    }

    function syncDistrictPills(distId) {
      activeLotDist = distId;
      document.querySelectorAll('.lot-dist-pill').forEach(b => {
        const active = b.dataset.lotDist === distId;
        b.classList.toggle('bg-silk-gold', active);
        b.classList.toggle('text-pine-deep', active);
        b.classList.toggle('border-silk-gold', active);
        b.classList.toggle('font-semibold', active);
        b.classList.toggle('bg-pine-mid/60', !active);
        b.classList.toggle('text-ink-mist', !active);
        b.classList.toggle('border-silk-gold/35', !active);
        b.classList.toggle('font-medium', !active);
      });
      document.querySelectorAll('.phh-lot-zone').forEach(z => {
        z.classList.toggle('is-active', distId !== 'all' && z.dataset.zoneDist === distId);
      });
      renderLotDistricts();
      renderLotsInteractiveOverlay();
    }

    function renderLotsInteractiveOverlay() {
      const stage = document.getElementById('lots-art-stage');
      const tip = document.getElementById('lots-art-tooltip');
      const lmLayer = document.getElementById('lots-art-landmarks');
      const pinLayer = document.getElementById('lots-art-pins');
      if (!lmLayer || !pinLayer) return;

      lmLayer.innerHTML = LOT_LANDMARKS.map((lm, idx) => {
        const dim = activeLotDist !== 'all' && lm.dist !== activeLotDist;
        return `<button type="button" data-idx="${idx}" class="phh-landmark-chip ${dim ? 'opacity-25' : ''}" style="left:${lm.x}%; top:${lm.y}%;">${esc(lm.label)}</button>`;
      }).join('');
      lmLayer.querySelectorAll('.phh-landmark-chip').forEach(chip => {
        const lm = LOT_LANDMARKS[parseInt(chip.dataset.idx, 10)];
        if (!lm) return;
        const d = LOT_DISTRICTS.find(x => x.id === lm.dist);
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          syncDistrictPills(lm.dist);
          if (d) updateLotSelectionBar(d.name, { bg: '#1f5443', fg: '#f3ede0' }, lm.label, d.quadrant, null);
        });
        chip.addEventListener('mouseenter', (e) => showTooltip(tip, stage, e,
          `<div class="text-[10.5px] uppercase tracking-[0.12em] text-silk-gold">${d ? esc(d.name) : ''}</div>` +
          `<div class="font-semibold text-silk-light mt-0.5">${esc(lm.label)}</div>` +
          `<div class="text-[10px] text-ink-mist mt-0.5">Nhấn để lọc khu vực huyện này</div>`
        ));
        chip.addEventListener('mouseleave', () => hideTooltip(tip));
      });

      pinLayer.innerHTML = LOT_PINS.map(p => {
        const st = TIER_PIN_STYLE[p.tier];
        const distOk = activeLotDist === 'all' || p.dist === activeLotDist;
        const tierOk = activeLotTier === 'all' || p.tier === activeLotTier;
        const dim = !(distOk && tierOk);
        const info = window.PHH_LOT_MARKET ? window.PHH_LOT_MARKET.getLotInfo(p.id) : { status: 'available' };
        let stCls = '';
        let dotHtml = '';
        if (info.status === 'pending') {
          stCls = 'lot-st-pending';
          dotHtml = '<span class="phh-lot-owner-dot" style="background:#e8b85a;color:#0f221c;" title="Chờ duyệt">!</span>';
        } else if (info.status === 'owned' && info.ownerType === 'personal') {
          stCls = 'lot-st-owned-personal';
          dotHtml = '<span class="phh-lot-owner-dot" style="background:#c45c50;color:#faf6ee;" title="Cá nhân sở hữu">C</span>';
        } else if (info.status === 'owned' && info.ownerType === 'clan') {
          stCls = 'lot-st-owned-clan';
          dotHtml = '<span class="phh-lot-owner-dot" style="background:#6db89a;color:#0f221c;" title="Gia tộc sở hữu">T</span>';
        } else if (info.status === 'frozen') {
          stCls = 'lot-st-frozen';
          dotHtml = '<span class="phh-lot-owner-dot" style="background:#9fb0a8;color:#0f221c;" title="Phong tỏa">×</span>';
        }
        return `<button type="button" data-lot-id="${p.id}" class="phh-art-pin ${stCls} ${dim ? 'is-dimmed' : ''}" style="left:${p.x}%; top:${p.y}%;" aria-label="${esc(st.label)} · ${esc(p.road)}">
          <span class="phh-lot-pin-badge relative" style="background:${st.bg}; color:${st.fg};">${p.num}${dotHtml}</span>
        </button>`;
      }).join('');
      pinLayer.querySelectorAll('.phh-art-pin').forEach(btn => {
        const p = LOT_PINS.find(x => x.id === btn.dataset.lotId);
        if (!p) return;
        const st = TIER_PIN_STYLE[p.tier];
        const d = LOT_DISTRICTS.find(x => x.id === p.dist);
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          pinLayer.querySelectorAll('.phh-art-pin').forEach(x => x.classList.remove('is-selected'));
          btn.classList.add('is-selected');
          const lmStatus = window.PHH_LOT_MARKET ? window.PHH_LOT_MARKET.getStatusSummary(p.id) : '';
          updateLotSelectionBar(st.label, st, `${d ? d.name : ''} · ${p.road}`, `${st.price.toLocaleString('vi-VN')} hòa bạc / lô${lmStatus ? ' · ' + lmStatus : ''}`, st.price);
          if (window.PHH_LOT_MARKET) window.PHH_LOT_MARKET.selectLot(p.id);
        });
        btn.addEventListener('mouseenter', (e) => {
          const lmTip = window.PHH_LOT_MARKET ? window.PHH_LOT_MARKET.getTooltipLine(p.id) : '';
          showTooltip(tip, stage, e,
            `<div class="text-[10.5px] uppercase tracking-[0.12em] text-silk-gold">${esc(st.label)}</div>` +
            `<div class="font-semibold text-silk-light mt-0.5">${d ? esc(d.name) : ''}</div>` +
            `<div class="text-[10px] text-ink-mist">${esc(p.road)}</div>` +
            `<div class="text-[10.5px] font-semibold text-silk-light mt-1">${st.price.toLocaleString('vi-VN')} hòa bạc / lô</div>` +
            (lmTip ? `<div class="text-[10px] mt-1 pt-1 border-t border-silk-gold/25">${lmTip}</div>` : '')
          );
        });
        btn.addEventListener('mouseleave', () => hideTooltip(tip));
      });
      fitLotLabels();
    }

    function renderLotDistricts() {
      const grid = document.getElementById('lots-district-grid');
      if (!grid) return;
      const list = activeLotDist === 'all' ? LOT_DISTRICTS : LOT_DISTRICTS.filter(d => d.id === activeLotDist);
      grid.innerHTML = list.map(d => `
        <button type="button" data-focus-dist="${esc(d.id)}" class="text-left pine-card border border-silk-gold/35 hover:border-silk-gold p-4 space-y-2.5 transition">
          <div>
            <div class="text-[10px] uppercase tracking-[0.12em] text-silk-gold">${esc(d.quadrant)}</div>
            <h4 class="font-phh-title text-lg text-silk-light">${esc(d.name)}</h4>
          </div>
          <p class="text-xs leading-relaxed text-ink-mist">${esc(d.note)}</p>
          <div class="text-[11px] text-ink-mist">
            <span class="font-semibold text-silk-light">Tuyến lộ:</span> ${d.roads.map(esc).join(' · ')}
          </div>
          <div class="flex flex-wrap gap-1.5 pt-1">
            ${d.landmarks.map(l => `<span class="border border-silk-gold/30 bg-pine-deep/70 px-2 py-0.5 text-[10px] text-silk-light">${esc(l)}</span>`).join('')}
          </div>
        </button>
      `).join('');
      grid.querySelectorAll('[data-focus-dist]').forEach(card => {
        card.addEventListener('click', () => {
          syncDistrictPills(card.dataset.focusDist);
          document.getElementById('lots-art-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    }

    // Quadrant zone polygon clicks
    document.querySelectorAll('.phh-lot-zone').forEach(zone => {
      zone.addEventListener('click', () => {
        const distId = zone.dataset.zoneDist;
        const nextDist = activeLotDist === distId ? 'all' : distId;
        syncDistrictPills(nextDist);
        if (nextDist !== 'all') {
          const d = LOT_DISTRICTS.find(x => x.id === nextDist);
          if (d) updateLotSelectionBar(d.name, { bg: '#1f5443', fg: '#f3ede0' }, d.quadrant, d.roads.slice(0, 4).join(' · '), null);
        } else {
          updateLotSelectionBar('Tất cả 4 huyện', { bg: '#d8be8f', fg: '#0f221c' }, 'Bấm vào ghim lô (1/2/3) hoặc phân khu huyện trên bản đồ để xem nhanh', '', null);
        }
      });
    });

    document.querySelectorAll('.lot-dist-pill').forEach(btn => {
      btn.addEventListener('click', () => syncDistrictPills(btn.dataset.lotDist));
    });

    document.querySelectorAll('.lot-tier-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        activeLotTier = btn.dataset.lotTier;
        document.querySelectorAll('.lot-tier-pill').forEach(b => {
          const active = b === btn;
          b.classList.toggle('bg-silk-gold', active);
          b.classList.toggle('text-pine-deep', active);
          b.classList.toggle('border-silk-gold', active);
          b.classList.toggle('font-semibold', active);
          b.classList.toggle('bg-pine-mid/60', !active);
          b.classList.toggle('text-ink-mist', !active);
          b.classList.toggle('border-silk-gold/35', !active);
          b.classList.toggle('font-medium', !active);
        });
        if (activeLotTier !== 'all' && TIER_PIN_STYLE[activeLotTier]) {
          const st = TIER_PIN_STYLE[activeLotTier];
          updateLotSelectionBar(st.label, st, `Đang lọc các vị trí ${st.label} trên địa đồ`, `${st.price.toLocaleString('vi-VN')} hòa bạc / lô`, st.price);
        }
        renderLotsInteractiveOverlay();
      });
    });

    document.getElementById('lots-sel-apply')?.addEventListener('click', () => {
      if (!selectedLotPrice) return;
      const sel = document.getElementById('lot-calc-tier');
      if (sel) {
        sel.value = String(selectedLotPrice);
        updateLotCalc();
        sel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (typeof showToast === 'function') showToast(`Đã chọn mức giá ${selectedLotPrice.toLocaleString('vi-VN')} hòa bạc vào bộ tính`);
      }
    });

    document.getElementById('lots-toggle-labels')?.addEventListener('click', (e) => {
      lotsShowLabels = !lotsShowLabels;
      document.getElementById('lots-art-canvas')?.classList.toggle('phh-labels-hidden', !lotsShowLabels);
      e.currentTarget.textContent = lotsShowLabels ? 'Ẩn nhãn' : 'Hiện nhãn';
      fitLotLabels();
    });
    document.getElementById('lots-toggle-zones')?.addEventListener('click', (e) => {
      lotsShowZones = !lotsShowZones;
      document.getElementById('lots-art-canvas')?.classList.toggle('phh-zones-hidden', !lotsShowZones);
      e.currentTarget.textContent = lotsShowZones ? 'Ẩn phân khu' : 'Hiện phân khu';
    });

    window.PHH_MAP_VIEW.create({
      ids: { viewport: 'lots-art-stage', stage: 'lots-art-canvas', zoomIn: 'lots-zoom-in', zoomOut: 'lots-zoom-out', reset: 'lots-zoom-reset', label: 'lots-zoom-label' },
      ratio: 16 / 9, pins: '.phh-art-pin',
      onPan: () => hideTooltip(document.getElementById('lots-art-tooltip'))
    });
    function fitLotLabels() {
      const canvas = document.getElementById('lots-art-canvas');
      if (!canvas) return;
      const chips = [...canvas.querySelectorAll('.phh-landmark-chip')].sort((a, b) => a.classList.contains('opacity-25') - b.classList.contains('opacity-25'));
      window.PHH_MAP_LABELS.declutter(canvas,
        [...canvas.querySelectorAll('#lots-art-labels .phh-pin-label'), ...chips].map(el => ({ el })),
        canvas.querySelectorAll('.phh-lot-pin-badge'));
    }
    window.PHH_MAP_LABELS.watch(document.getElementById('lots-art-canvas'), fitLotLabels);

    function updateLotCalc() {
      const tierEl = document.getElementById('lot-calc-tier');
      const qtyEl = document.getElementById('lot-calc-qty');
      const outEl = document.getElementById('lot-calc-total');
      if (!tierEl || !qtyEl || !outEl) return;
      const unit = parseInt(tierEl.value, 10) || 2500;
      const qty = Math.max(1, parseInt(qtyEl.value, 10) || 1);
      const total = unit * qty;
      outEl.textContent = total.toLocaleString('vi-VN') + ' hòa bạc';
    }
    document.getElementById('lot-calc-tier')?.addEventListener('change', updateLotCalc);
    document.getElementById('lot-calc-qty')?.addEventListener('input', updateLotCalc);

    // Expose read-only catalog & redraw hook for controlled lot market
    window.PHH_LOT_CATALOG = { LOT_PINS, LOT_DISTRICTS, TIER_PIN_STYLE, redrawOverlay: renderLotsInteractiveOverlay };

    // Initial render
    window.renderOuterMap();
    renderLotTiers();
    renderLotDistricts();
    renderLotsInteractiveOverlay();
    updateLotCalc();
  })();
