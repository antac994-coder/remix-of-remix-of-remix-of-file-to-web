    // ==================== CHAPTERS (INSPIRED BY image_f9cd0c.jpg) ====================
    const CHAPTERS = [
      {
        num: 'Chương I',
        title: 'Định hướng phát triển',
        cjk: '發展方向',
        stagger: 'high',
        img: '/__l5e/assets-v1/03e4247a-3014-4157-8418-827b3e4d42a1/phh-photo-cua-so-ngoc-lan.jpg',
        short: 'Phủ Hách Hòa xây dựng theo mô hình nhập vai cung triều kết hợp phá án liên hoàn.',
        targetTab: 'guide',
        targetId: 'guide-part-1'
      },
      {
        num: 'Chương II',
        title: 'Đăng ký & phân nhóm',
        cjk: '名冊分組',
        stagger: 'high',
        img: '/__l5e/assets-v1/f9122f27-7ca4-4c11-84ad-a8aac5742039/phh-photo-vu-nu-lua-do.jpg', pos: 'center 78%',
        short: 'Người chơi được phân vào nhóm chính tuyến hoặc nhóm thường qua biểu mẫu.',
        targetTab: 'guide',
        targetId: 'guide-register'
      },
      {
        num: 'Chương III',
        title: 'Manh mối ẩn',
        cjk: '暗線線索',
        stagger: 'low',
        img: '/__l5e/assets-v1/31335ae8-8af4-4ec4-835c-2380f933cefa/phh-photo-bong-nguoi-sau-rem.jpg',
        short: 'BQT kiểm soát thông tin, phát nhiệm vụ riêng và tung tình huống phát sinh.',
        targetTab: 'matvong'
      },
      {
        num: 'Chương IV',
        title: 'Bi kịch Cao gia',
        cjk: '高家悲劇',
        stagger: 'low',
        img: '/__l5e/assets-v1/387b2065-c543-4485-bb06-06157ffb40d0/phh-photo-ban-tay-nhuom-mau.jpg',
        short: 'Mối họa bắt nguồn từ ngọn lửa năm xưa của Cao gia giữa chốn Trường An phồn hoa.',
        targetTab: 'overview',
        targetId: 'plot-section'
      },
      {
        num: 'Chương V',
        title: 'Đấu trí hai phe',
        cjk: '兩方鬥智',
        stagger: 'high',
        img: '/__l5e/assets-v1/bd4bc3af-93dc-4487-821a-c83e67542859/phh-photo-linh-thu-mai-ngoi.jpg',
        short: 'Mỗi vụ án vận hành trên đối đầu giữa tuyến điều tra và tuyến che giấu sự thật.',
        targetTab: 'minhtranh'
      },
      {
        num: 'Chương VI',
        title: 'Quyền lực & phẩm cấp',
        cjk: '品級權勢',
        stagger: 'high',
        img: '/__l5e/assets-v1/d45a80b6-180b-47b8-a9e0-9a9cc70e2f0d/phh-photo-de-hau-dang-dien.jpg',
        short: 'Thăng giáng phẩm hàm, thu phục tâm phúc và bốn loại thẻ đặc quyền.',
        targetTab: 'harem',
        targetSub: '#harem-subnav [data-sub="ranks"]'
      }
    ];

    // ==================== PALACES ====================
    const PLACES = [
      { id: 'can-chinh', name: 'Càn Chính đại cung', zone: 'trung', zoneLabel: 'Trung viên · Tam đại Chính cung', desc: 'Càn Chính đại cung nằm hướng thẳng về phía Nội đình. Kiến trúc uy nghiêm, chính điện rộng lớn, mái ngói vàng, trên xà nhà chạm khắc long văn. Bậc thềm đá trắng, hai bên đặt tượng rồng cuộn, cửa sơn son thếp vàng.', mainHall: 'Thừa Càn đại điện — nơi Hoàng đế tiếp kiến quan lại, phi tần.', subs: ['Quy Thống điện: Thư phòng lưu trữ sách vở, công văn, tấu chương.', 'Quy Diên điện: Tẩm điện của Hoàng đế, kín đáo và yên tĩnh.', 'Vinh Đức điện, Hàm Vinh điện, Khâm Minh điện, Trung Cần điện.'] },
      { id: 'truong-tho', name: 'Trường Thọ đại cung', zone: 'trung', zoneLabel: 'Trung viên · Tam đại Chính cung', desc: 'Tọa lạc tại phía Bắc trung viên, mái ngói lưu ly, hiên chạm tùng hạc trường xuân. Hai bên thềm đặt đôi đồng hạc, sân lát gạch xanh, bốn góc trồng tùng bách. Chủ đạo vàng nhạt, đỏ son và gỗ tử đàn.', mainHall: 'Trường Vinh đại điện — trang trọng, cổ kính, thường đốt trầm đàn hương.', subs: ['Ninh Thọ điện: Thư phòng và nơi Hoàng thái hậu triệu kiến nữ quan.', 'Ninh An điện: Tẩm điện của Thái hậu nằm sâu nhất trong cung.', 'Ân Chiêu viện, Khổng U viện, Ninh Hoa viện.'] },
      { id: 'te-ngo', name: 'Tê Ngô đại cung', zone: 'trung', zoneLabel: 'Trung viên · Tam đại Chính cung', desc: 'Nằm ngay phía sau Càn Chính đại cung. Mái ngói lưu ly xanh biếc, đầu đao chạm phượng hoàng, cột son thếp vàng, cửa khảm ngô đồng. Phía sau có thủy tạ và hoa viên trồng mẫu đơn, hải đường.', mainHall: 'Trường Thu đại điện — gỗ hoàng đàn, gấm thêu, ngọc khí.', subs: ['Cung Ý điện: Thư phòng và nơi Hoàng hậu xử lý cung vụ.', 'Cung Nghi điện: Tẩm điện riêng tư của Hoàng hậu.', 'Cầm Sắt viện, Thừa Hoa viện, Nguyên Hòa viện, Ỷ Lung viện.'] },
      { id: 'ngu-hoa-vien', name: 'Ngự Hoa viên', zone: 'vien', zoneLabel: 'Hoa viên & Thủy viên', desc: 'Trải dài phía sau Tam đại Chính cung, nơi thưởng hoa, du ngoạn và tổ chức yến tiệc nhỏ trong cung với kỳ hoa dị thảo, lầu các, hồ nước và non bộ.', mainHall: 'Khu vực công cộng trung tâm.', subs: ['Lữ Thanh các: Lầu cao giữa hoa viên ngắm toàn cảnh.', 'Tầm Phương uyển: Tiểu uyển phía đông trồng kỳ hoa tiến cống.', 'Vãn Hương đình: Đình nghỉ không tường giữa Tầm Phương uyển.', 'Linh Lung sơn: Non bộ phía nam có dòng nước nhỏ chảy qua.', 'Thanh Liên trì: Hồ sen phía bắc có thủy tạ nhỏ ở giữa.'] },
      { id: 'thuy-vien', name: 'Thủy viên', zone: 'vien', zoneLabel: 'Hoa viên & Thủy viên', desc: 'Nằm ở góc khuất phía sau chếch về phía đông hoàng cung. Quanh năm thanh tĩnh, người qua lại thưa thớt; đêm đến chỉ còn ánh trăng trải dài trên mặt nước.', mainHall: 'Khu vực thanh tĩnh phía sau hậu cung.', subs: ['Thủy Mạn hồ: Hồ lớn nhất trong Thủy viên, có đảo trồng liễu và sen.', 'Mộc Uyển đình: Đình nghỉ nối bờ bằng cầu đá uốn cong.', 'Tụ Nguyệt lâu: Lầu cao phía tây thích hợp thưởng trăng đêm.', 'Thủy tạ: Thủy tạ nhỏ sát mặt nước phía đông Thủy Mạn hồ.'] },
      { id: 'duc-hi', name: 'Đức Hỉ cung', zone: 'ta', zoneLabel: 'Tả viên', desc: 'Ấm áp, trang nhã; hai bên cổng trồng quế hoa thơm ngát mùa thu. Mái vàng nhạt, cột son, nội thất gỗ tử đàn; phía sau có hồ cá nhỏ và bàn đá.', mainHall: 'Đức Âm đại điện.', subs: ['Văn Chúc các', 'Sương Ngân uyển', 'Thận Xuân viện', 'Thanh Sương viện', 'Trinh Minh các', 'Thúy Vi trai'] },
      { id: 'duc-nghi', name: 'Dục Nghi cung', zone: 'ta', zoneLabel: 'Tả viên', desc: 'Cân đối, nền nã, chú trọng lễ nghi. Cổng có cột đá chạm như ý, mái xanh ngọc, hiên treo rèm trúc. Phía sau có tiểu viện trồng lan và cúc.', mainHall: 'Dục Thanh đại điện.', subs: ['Diệu Chương các', 'Ngọc Bình uyển', 'Ngọc Tuyền viện', 'Thùy Ôn lâu', 'Thước Quán hiên', 'Tường Du các'] },
      { id: 'khiem-than', name: 'Khiêm Thân cung', zone: 'ta', zoneLabel: 'Tả viên', desc: 'Nghiêm cẩn, giản dị. Tường trắng ngà, mái xanh đen, sân trồng tùng mai. Nội điện bàn gỗ đàn, rèm thanh thiên; phía sau có trà thất và hồ cá.', mainHall: 'Khiêm Hoa đại điện.', subs: ['Quan Chi các', 'Bội Lan hiên', 'Đệ Hoa viện', 'Khinh Hồng tạ', 'Thái Vi trai', 'Nhâm Quán viện'] },
      { id: 'dinh-hiet', name: 'Dĩnh Hiệt cung', zone: 'ta', zoneLabel: 'Tả viên', desc: 'Thanh cao, tao nhã; trồng trúc xanh, đá Thái Hồ, hồ cá chép. Hành lang treo chuông gió đồng; phía Đông có thư viện nhìn ra khóm trúc.', mainHall: 'Dĩnh Uyển đại điện.', subs: ['Triêu Hà uyển', 'Lạc Anh tạ', 'Dư Khánh hiên', 'Chiêu Hòa viện', 'Hiến Xu viện', 'Quan Hải lâu'] },
      { id: 'ham-hoa', name: 'Hàm Hoa cung', zone: 'ta', zoneLabel: 'Tả viên', desc: 'Lấy hoa cỏ làm chủ, trước điện trồng thược dược và hoa đào. Nội điện gỗ lê, bình phong thêu bách hoa; phía sau có gian thưởng hoa mở bốn mặt.', mainHall: 'Hàm Vinh đại điện.', subs: ['Vĩnh Hòa lâu', 'Ỷ Ngọc các', 'Hiển Chiêu đường', 'Hạnh Nguyên các', 'Thủ Ước trai', 'Thái Sơ uyển'] },
      { id: 'quan-lan', name: 'Quan Lan cung', zone: 'huu', zoneLabel: 'Hữu viên', desc: 'Lấy thủy làm chủ với hồ nước trong xanh, liễu rủ, thủy tiên và thủy tạ nối bờ bằng cầu đá trắng. Nội thất nhiều ngọc và sứ men xanh.', mainHall: 'Quan Sơ đại điện.', subs: ['Dư Hương trai', 'Quỳ Châu viện', 'Quyển Thư các', 'Lạc Bích hiên', 'Túc Dao uyển', 'Ý Thanh viện'] },
      { id: 'dien-khanh', name: 'Diên Khánh cung', zone: 'huu', zoneLabel: 'Hữu viên', desc: 'Thoáng đãng, trước có sân rộng, sau có hồ sen. Nội thất gỗ hoàng lê, bình phong vẽ chim hạc và hoa sen; có một lầu nhỏ hai tầng.', mainHall: 'Diên Hi đại điện.', subs: ['Duệ Hoa các', 'Huệ Sương các', 'Lân Đức đường', 'Kim Gia uyển', 'Đường Thụy viện', 'Du Nhiên viện'] },
      { id: 'tuong-thuy', name: 'Tường Thụy cung', zone: 'huu', zoneLabel: 'Hữu viên', desc: 'Cát tường, phúc thọ. Trước điện đặt đôi sư tử đá, cột chạm như ý, bốn mùa hoa nở. Nội điện trang trí tường vân, song hỷ, bách phúc.', mainHall: 'Tường Tuyên đại điện.', subs: ['Ngạc Châu viện', 'Lan Hoa các', 'Uyển Nghi hiên', 'Diêu Hỉ đường', 'Túc Thiều viện', 'Chỉ Tịnh viện'] },
      { id: 'dien-ninh', name: 'Điển Ninh cung', zone: 'huu', zoneLabel: 'Hữu viên', desc: 'Ổn định, trang nghiêm. Bậc thềm đá xanh, sân lát gạch xám đặt đôi tùng la hán. Phía Tây có thư viện nhỏ lưu giữ cổ thư về điển lễ.', mainHall: 'Điển Khuê đại điện.', subs: ['Ngọc Ân các', 'Dụ Hồng uyển', 'Hàm Xuân viện', 'Diễm Uyển lâu', 'Thấu Hạnh viện', 'Ỷ Vân các'] },
      { id: 'hue-dien', name: 'Huệ Diên cung', zone: 'huu', zoneLabel: 'Hữu viên', desc: 'Trang nhã với sắc trắng ngà và xanh nhạt. Trước điện trồng ngọc lan, rèm lụa nguyệt bạch; phía sau có tẩm thất nhỏ cùng thủy tạ nhìn ra hồ.', mainHall: 'Huệ Lung đại điện.', subs: ['Túc Hòa viện', 'Đông Giao trai', 'Tập Thụy các', 'Quỳnh Lạc hiên', 'Hàn Yên lâu', 'Tùy Hoa viện'] },
      { id: 'y-mai', name: 'Ỷ Mai tiểu viên', zone: 'tieuvien', zoneLabel: 'Tiểu viên biệt lập', desc: 'Phía Đông Nam, trồng nhiều mai cổ thụ nổi bật giữa tuyết mùa đông. Có đình nghỉ treo chuông đồng và nhà gỗ đặt bàn cờ, án thư.', mainHall: 'Tiểu viên biệt lập phía Đông Nam.', subs: ['Đình nghỉ bốn góc treo chuông đồng', 'Gian nhà gỗ (bàn cờ, án thư, bình sứ cắm mai)'] },
      { id: 'chu-dieu', name: 'Chu Diệu tiểu viên', zone: 'tieuvien', zoneLabel: 'Tiểu viên biệt lập', desc: 'Phía Đông Bắc, có nguyệt đình, hồ bán nguyệt và hành lang dài dẫn đến hồ nước nóng tự nhiên bốc hơi nghi ngút quanh năm.', mainHall: 'Tiểu viên biệt lập phía Đông Bắc.', subs: ['Nguyệt đình', 'Hồ bán nguyệt', 'Hành lang dẫn tới hồ nước nóng tự nhiên'] },
      { id: 'xuong-gia', name: 'Xương Gia tiểu viên', zone: 'tieuvien', zoneLabel: 'Tiểu viên biệt lập', desc: 'Phía Tây, thanh tĩnh với đình nhỏ, hồ sen, cầu đá và cây hạnh cổ thụ. Sau cung có rừng trúc và nhà trúc đặt cổ cầm nổi danh.', mainHall: 'Tiểu viên biệt lập phía Tây.', subs: ['Đình nhỏ & hồ sen', 'Cây hạnh cổ thụ & bàn đá', 'Rừng trúc & nhà trúc (cổ cầm, chuông gió trúc)'] },
      { id: 'thuy-an', name: 'Thụy Ân tiểu viên', zone: 'ta', zoneLabel: 'Tả viên (theo sơ đồ Nội Đình)', desc: 'Nằm ở cánh ngoài phía Tây của Tả viên trên sơ đồ cấu trúc Nội Đình.', mainHall: 'Gồm Thụy Văn cung và Thụy Chiêu cung.', subs: ['Thụy Văn cung', 'Thụy Chiêu cung'] },
      { id: 'thuy-van', name: 'Thụy Văn cung', zone: 'ta', zoneLabel: 'Tả viên · Thụy Ân tiểu viên', desc: 'Cung thuộc Thụy Ân tiểu viên ở phía Tây Tả viên theo sơ đồ cấu trúc Nội Đình.', mainHall: 'Cung thuộc Thụy Ân tiểu viên.', subs: ['Chi tiết xem trong tài liệu [PHH] Hậu cung'] },
      { id: 'thuy-chieu', name: 'Thụy Chiêu cung', zone: 'ta', zoneLabel: 'Tả viên · Thụy Ân tiểu viên', desc: 'Cung thuộc Thụy Ân tiểu viên ở phía Tây Tả viên theo sơ đồ cấu trúc Nội Đình.', mainHall: 'Cung thuộc Thụy Ân tiểu viên.', subs: ['Chi tiết xem trong tài liệu [PHH] Hậu cung'] },
      { id: 'luc-cuc', name: 'Lục cục', zone: 'vien', zoneLabel: 'Khu vực chức năng', desc: 'Khu vực điều phối công vụ và cung nhân phía sau Thủy viên trên sơ đồ Nội Đình.', mainHall: 'Khu cơ quan Lục cục – Cung nhân.', subs: ['Chi tiết phẩm trật xem trong [PHH] Hậu cung'] },
      { id: 'cung-nhan-phong', name: 'Cung nhân phòng', zone: 'vien', zoneLabel: 'Khu vực chức năng', desc: 'Khu lưu trú và sinh hoạt cung nhân kế cận Lục cục.', mainHall: 'Khu lưu trú cung nhân.', subs: ['Chi tiết xem trong [PHH] Hậu cung'] },
      { id: 'tay-mon', name: 'Tây môn', zone: 'vien', zoneLabel: 'Cửa Hoàng thành', desc: 'Cửa phía Tây Hoàng thành với tháp canh, hào nước rộng và cầu bắc qua.', mainHall: 'Cổng ra vào phía Tây.', subs: ['Hào nước bao quanh tường thành', 'Tháp canh phía Tây'] },
      { id: 'dong-mon', name: 'Đông môn', zone: 'vien', zoneLabel: 'Cửa Hoàng thành', desc: 'Cửa phía Đông Hoàng thành với tháp canh, hào nước rộng và cầu bắc qua.', mainHall: 'Cổng ra vào phía Đông.', subs: ['Hào nước bao quanh tường thành', 'Tháp canh phía Đông'] }
    ];

    const RULES = [
      { cat: 'general', badge: 'Chung · 01', title: 'Giữ thái độ tôn trọng và chừng mực', body: 'Tuyệt đối không miệt thị, công kích cá nhân, mỉa mai hạ bệ hay kích động gây rối dù trong vai diễn hay trò chuyện bên ngoài.' },
      { cat: 'general', badge: 'Chung · 02', title: 'Tách bạch rõ ràng onrole và offrole', body: 'Mọi xung đột phát sinh giữa các nhân vật phải được giải quyết ngay trong mạch diễn, theo phẩm hàm và chức quyền.' },
      { cat: 'general', badge: 'Chung · 03', title: 'Giải quyết vấn đề ngoài lề đúng chỗ', body: 'Khúc mắc về luật sảnh, thao tác hệ thống hay cọ xát giữa người chơi đưa ra khu vực ngoài vai; phán quyết cuối thuộc về BQT.' },
      { cat: 'general', badge: 'Chung · 04', title: 'Không mang ân oán bên ngoài vào sảnh', body: 'Mọi hiềm khích cũ từ cộng đồng khác không được kéo vào Phủ Hách Hòa; ai cố tình gây hấn sẽ bị loại vĩnh viễn.' },
      { cat: 'general', badge: 'Chung · 05', title: 'Tôn trọng công sức BQT và định hướng sảnh', body: 'BQT lắng nghe góp ý xây dựng nhưng nền tảng sảnh cố định cho tập thể, không điều chỉnh theo nhu cầu cá nhân.' },
      { cat: 'general', badge: 'Chung · 06', title: 'Trách nhiệm khi nhận vai tuyến chính', body: 'Nếu gặp việc đột xuất không theo tiếp được, phải báo sớm cho BQT, bàn giao đầy đủ thông tin và hỗ trợ tìm người thay thế.' },
      { cat: 'general', badge: 'Chung · 07', title: 'Kiểm soát phạm vi điều khiển NPC', body: 'Chỉ điều khiển NPC nằm trong quyền hạn hoặc quan hệ trực thuộc nhân vật của mình.' },
      { cat: 'general', badge: 'Chung · 08', title: 'Cấm tự ý dùng NPC trong mạch phá án', body: 'Quyền điều khiển NPC chỉ áp dụng cho bài sinh hoạt thường, cấm dùng trong bài chính tuyến nếu chưa được QTV chấp thuận.' },
      { cat: 'general', badge: 'Chung · 09', title: 'Một tài khoản chính cho một vai diễn', body: 'Cấm lập tài khoản phụ. Vi phạm tuyến phổ thông lần 1 nhắc nhở & thu hồi vai thứ 2; vi phạm tuyến chính hoặc lần 2 tước vai ngay.' },
      { cat: 'general', badge: 'Chung · 10', title: 'Kỷ luật thông tin giữa người chơi và nhân vật', body: 'Dù vô tình đọc được bí mật ngoài mạch, nhân vật vẫn phải hành xử đúng với những gì mình thực sự biết.' },
      { cat: 'general', badge: 'Chung · 11', title: 'Xây dựng vai diễn', body: 'Với vai do người chơi tự xây dựng, BQT không chấp nhận kịch bản có yếu tố siêu nhiên, phi thực tế hay các năng lực tâm linh, bói toán, biết trước tương lai.' },
      { cat: 'general', badge: 'Chung · 12', title: 'Thu hồi vai diễn sau 3 ngày', body: 'Vai diễn đã được thông qua, trong 3 ngày chưa có mạch hoạt động sẽ bị BQT thu hồi và toàn quyền quyết định kết cục. Nếu bận, bắt buộc báo lại BQT và hoàn thành các mạch đang dang dở; vai trao trả lại Phủ Hách Hòa cũng do BQT toàn quyền quyết định kết cục.' },
      { cat: 'time', badge: 'Thời gian', title: 'Giới hạn độ lệch thời gian khi mở bài', body: 'Bài chính tuyến không lệch quá 3 tiếng so với giờ đăng thật; bài sinh hoạt thường không lệch quá 24 tiếng.' },
      { cat: 'time', badge: 'Thời gian', title: 'Cấm trùng lặp khung thời gian nhân vật', body: 'Một nhân vật không thể cùng lúc tham gia hai bài đăng có mốc hoặc khoảng thời gian giao nhau.' },
      { cat: 'time', badge: 'Thời gian', title: 'Một bài viết chỉ mở tối đa 48 giờ', body: 'Sau 48 giờ nếu vẫn chưa hoàn thì BQT sẽ cưỡng chế đóng bài.' },
      { cat: 'time', badge: 'Thời gian', title: 'Khống chế thời lượng bài chính tuyến: tối đa 3 tiếng', body: 'Ví dụ: mở bài lúc 5h thì diễn biến chỉ trong 5h – 8h; muốn diễn tiếp sau mốc 3 tiếng phải mở bài mới đúng trình tự thời gian.' },
      { cat: 'time', badge: 'Thời gian', title: 'Giới hạn bài độc thoại nội tâm', body: 'Mỗi người chơi chỉ được mở tối đa 1 bài độc thoại nội tâm mỗi tuần, mỗi bài độc thoại chứa tối đa 30 cmts hợp lệ.' },
      { cat: 'tag', badge: 'Hình thức', title: 'Bắt buộc đủ 4 mục ở đầu bài đăng', body: '(1) Thời gian: giờ, buổi và ngày/tháng, hiện là năm Đại Hòa thứ 5. (2) Địa điểm. (3) Ký danh: chức vụ cùng họ tên nhân vật. (4) Tính chất: Đóng hoặc Mở. Các buổi: Tảo 05–11 giờ, Ngọ 11–13 giờ, Vãn 13–19 giờ, Dạ 19–05 giờ sáng hôm sau.' },
      { cat: 'tag', badge: 'Hình thức', title: 'Bài liên quan Hoàng đế / Thái hậu phải để MỞ', body: 'Trừ các mạch riêng đã được phối diễn và BQT phê duyệt. Bài đăng tại các địa điểm mở mặc định là bài mở.' },
      { cat: 'tag', badge: 'Hình thức', title: 'Độ dài tối thiểu 50 chữ & hạn chế spam', body: 'Mỗi lượt nhập vai tối thiểu 50 chữ. Không đăng quá 3 bình luận ngâm thơ, đùa cợt sáo rỗng hoặc spam lặp lại.' },
      { cat: 'tag', badge: 'Thẻ phân loại', title: 'Gắn đúng #chinhtuyen và #phothong', body: 'Mọi bài có yếu tố phá án, điều tra, hỏi cung, phi tang vật chứng đều phải gắn #chinhtuyen; bài sinh hoạt gắn #phothong.' },
      { cat: 'tag', badge: 'Thẻ phân loại', title: 'Xử lý gắn sai thẻ & cấm tự ý đổi thẻ', body: 'Không gắn thẻ: không tính thưởng. Gắn sai thẻ: nhắc 1 lần, quá 2 giờ không sửa bị hủy giá trị mạch. Cấm tự đổi thẻ sau khi có tương tác.' },
      { cat: 'logic', badge: 'Nhất quán', title: 'Vô hiệu tác động từ bài thường lên phá án', body: 'Sinh hoạt đời thường không được làm thay đổi diễn biến hay kết quả vụ án.' },
      { cat: 'logic', badge: 'Nhất quán', title: 'Không mở chồng bài chính tuyến', body: 'Đang tham gia bài chính tuyến chưa khép lại thì không được mở thêm hoặc tham gia bài chính tuyến khác.' },
      { cat: 'logic', badge: 'Nhất quán', title: 'Xét duyệt theo trình tự đăng thực tế', body: 'Tính hợp lệ theo thời gian đăng thật lên hệ thống, không phụ thuộc mốc thời gian giả định trong bài.' },
      { cat: 'logic', badge: 'Nhất quán', title: 'Bảo toàn tính nhất quán & tương tác trực tiếp', body: 'Bài sau tôn trọng tuyệt đối kết quả bài trước; hiện trạng manh mối chỉ đổi khi có hành động tác động trực tiếp.' },
      { cat: 'logic', badge: 'Nhất quán', title: 'Cấm sử dụng thông tin ngoài luồng', body: 'Không dùng thông tin đọc được từ các bài đăng mà nhân vật không hề hay biết để điều chỉnh suy nghĩ, hành động hay quyết định của nhân vật ở mốc thời gian quá khứ.' },
      { cat: 'logic', badge: 'Nhất quán', title: 'Đảm bảo tính logic của hành động', body: 'Không tùy tiện bổ sung hoặc thay đổi diễn biến tại địa điểm đã có người chơi khác bắt đầu tương tác. Chèn bài vào mốc thời gian trước đó không được ảnh hưởng đến tình tiết đã xác lập.' },
      { cat: 'logic', badge: 'Phá án', title: 'Tạm ngưng mạch lẻ khi vào tuyến chung', body: 'Khi có phiên xử án, đối chất chung hoặc công bố kết luận, toàn bộ bài chính tuyến dang dở liên quan phải dừng ngay.' },
      { cat: 'tag', badge: 'Hình thức', title: 'Hồi tưởng, hoài niệm hoặc dòng suy nghĩ', body: 'Các bài mang sắc thái nhớ lại chuyện cũ hay tự sự nội tâm chỉ hợp lệ khi có cơ sở mạch diễn hoặc thiết lập chứng minh rõ ràng, không được tự dựng tình tiết ngoài kịch bản để phục vụ phá án.' },
      { cat: 'logic', badge: 'Nhất quán', title: 'Đảm bảo tính đồng bộ diễn biến', body: 'Bài đăng không hợp lệ, đã bị hủy không được dùng làm căn cứ xét duyệt. Trường hợp hai người chơi đăng bài gần như đồng thời và phát sinh mâu thuẫn ngoài ý muốn, người đăng sau được phép chỉnh sửa để thống nhất diễn biến.' },
      { cat: 'logic', badge: 'Phá án', title: 'Giữ bản lĩnh trước thắng bại ván phá án', body: 'Chấp nhận suy luận có thể đúng/sai, không mang tâm lý cay cú ra ngoài đời.' }
    ];



    // ==================== HELPERS ====================
    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = msg;
      toast.classList.remove('hidden');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => toast.classList.add('hidden'), 2400);
    }

    function getBuoiByHour(h) {
      const hour = ((Number(h) % 24) + 24) % 24;
      if (hour >= 5 && hour < 11) return { name: 'Tảo', range: '05 giờ – 11 giờ' };
      if (hour >= 11 && hour < 13) return { name: 'Ngọ', range: '11 giờ – 13 giờ' };
      if (hour >= 13 && hour < 19) return { name: 'Vãn', range: '13 giờ – 19 giờ' };
      return { name: 'Dạ', range: '19 giờ – 05 giờ sáng hôm sau' };
    }

    // ==================== TABS ====================
    function switchTab(tabId) {
      if (tabId === 'admin' && window.PHH_ADMIN_AUTH && !window.PHH_ADMIN_AUTH.isLoggedIn()) {
        // The staff area is never announced: anyone else simply lands on the overview.
        tabId = 'overview';
      }
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
      const target = document.getElementById('tab-' + tabId);
      if (target) target.classList.remove('hidden');

      document.querySelectorAll('[data-tab-trigger]').forEach(btn => {
        if (btn.classList.contains('nav-link')) {
          btn.classList.toggle('active', btn.dataset.tabTrigger === tabId);
        }
      });

      document.querySelectorAll('.phh-nav-group').forEach(grp => {
        const hasAct = !!grp.querySelector('.nav-link.active');
        grp.classList.toggle('has-active', hasAct);
        grp.classList.remove('open');
        const trg = grp.querySelector('.phh-nav-trigger');
        if (trg) trg.setAttribute('aria-expanded', 'false');
      });

      document.getElementById('mobile-menu').classList.add('hidden');
      if (tabId === 'guide') loadRefDocs();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
    // ==================== MINH TRANH ÁM ĐẤU SUB-PAGE ====================
    function switchMtadSub(sub) {
      document.querySelectorAll('.mtad-pane').forEach(p => p.classList.add('hidden'));
      const target = document.getElementById('mtad-pane-' + sub);
      if (target) target.classList.remove('hidden');
      document.querySelectorAll('.mtad-pill').forEach(b => {
        const active = b.dataset.mtadSub === sub;
        b.classList.toggle('bg-silk-gold', active);
        b.classList.toggle('text-pine-deep', active);
        b.classList.toggle('border-silk-gold', active);
        b.classList.toggle('font-semibold', active);
        b.classList.toggle('bg-pine-mid/65', !active);
        b.classList.toggle('text-ink-mist', !active);
        b.classList.toggle('border-silk-gold/35', !active);
        b.classList.toggle('font-medium', !active);
      });
    }

    function updateMtadCalc() {
      const box = document.getElementById('mt-result-box');
      if (!box) return;
      const tvcn = Math.max(0, Number(document.getElementById('mt-tvcn')?.value) || 0);
      const targets = Math.max(1, Math.min(2, Number(document.getElementById('mt-targets')?.value) || 1));
      const bhddRaw = Math.max(0, Number(document.getElementById('mt-bhdd-preset')?.value) || 0);
      const bhdd = Math.round(bhddRaw / targets);
      const gTusi = Math.max(0, Number(document.getElementById('mt-g-tusi')?.value) || 0);
      const gAmve = Math.max(0, Number(document.getElementById('mt-g-amve')?.value) || 0);
      const gThive = Math.max(0, Number(document.getElementById('mt-g-thive')?.value) || 0);
      const bhcn = gTusi * 20 + gAmve * 12 + gThive * 8;
      const pen = Math.max(0, Number(document.getElementById('mt-penalty')?.value) || 0);
      const dbh = Math.max(0, tvcn - pen + bhcn + bhdd);

      const assassins = [
        { name: 'Ám tử Huyền Cục', val: 145, n: Math.max(0, Number(document.getElementById('mt-a-6')?.value) || 0) },
        { name: 'Thủ lĩnh sát thủ', val: 110, n: Math.max(0, Number(document.getElementById('mt-a-5')?.value) || 0) },
        { name: 'Sát thủ hàng đầu', val: 80, n: Math.max(0, Number(document.getElementById('mt-a-4')?.value) || 0) },
        { name: 'Sát thủ tinh nhuệ', val: 55, n: Math.max(0, Number(document.getElementById('mt-a-3')?.value) || 0) },
        { name: 'Sát thủ huấn luyện', val: 35, n: Math.max(0, Number(document.getElementById('mt-a-2')?.value) || 0) },
        { name: 'Thích khách phổ thông', val: 20, n: Math.max(0, Number(document.getElementById('mt-a-1')?.value) || 0) }
      ];
      const dck = assassins.reduce((sum, a) => sum + a.val * a.n, 0);
      const delta = dck - dbh;
      const isRoyal = Boolean(document.getElementById('mt-royal')?.checked);

      let outcome = '', badgeCls = 'bg-[#e3ece6] text-[#1e3e33] border-[#285042]/30', trace = '';
      if (delta < -30) {
        outcome = 'Mục tiêu an toàn · Thích khách tử trận.';
        trace = isRoyal ? 'Hoàng thất: đủ bằng chứng kết tội mưu đại nghịch (50% bắt tối đa 2 thích khách).' : 'Phe thủ bắt tối đa 2 sát thủ · 50% manh mối đủ kết tội.';
      } else if (delta <= -20) {
        outcome = 'Mục tiêu an toàn · Thích khách bị thương nặng.';
        trace = isRoyal ? 'Hoàng thất: bằng chứng đủ quy tội mưu nghịch (25% bắt 1 sát thủ).' : 'Phe thủ bắt tối đa 1 sát thủ · 25% có manh mối đề phòng.';
      } else if (delta <= -1) {
        outcome = 'Mục tiêu an toàn · Thích khách bị thương nhẹ.';
        trace = isRoyal ? 'Hoàng thất: chủ nhân vẫn bị điều tra ngay cả khi Δ ≥ −19.' : 'Không lộ đầu mối (bị bắt mặc định tử trận do thuốc độc).';
      } else if (delta === 0) {
        outcome = 'Giằng co / đột nhập bất thành, không gây thương tích trực tiếp.';
        trace = isRoyal ? 'Hoàng thất: chủ nhân vẫn bị điều tra.' : 'Không lộ đầu mối.';
      } else if (delta <= 9) {
        outcome = 'Mục tiêu bị thương nhẹ (−5 ĐTV lượt sau).';
        badgeCls = 'bg-[#e5d8c0] text-[#5c4322] border-[#9c7e4b]/40';
        trace = isRoyal ? 'Hoàng thất: vẫn tiến hành điều tra hung thủ.' : 'Không lộ đầu mối.';
      } else if (delta <= 19) {
        outcome = 'Mục tiêu bị thương nặng (−10 ĐTV lượt sau).';
        badgeCls = 'bg-[#e5d8c0] text-[#5c4322] border-[#9c7e4b]/50';
        trace = isRoyal ? 'Hoàng thất: vẫn tiến hành điều tra hung thủ.' : 'Không lộ đầu mối.';
      } else if (delta <= 29) {
        outcome = 'Mục tiêu trọng thương, nguy hiểm tính mạng (−15 ĐTV lượt sau).';
        badgeCls = 'bg-[#e5d8c0] text-[#9b2f2c] border-[#9b2f2c]/40';
        trace = isRoyal ? 'Hoàng thất: vẫn tiến hành điều tra hung thủ.' : 'Không lộ đầu mối.';
      } else {
        outcome = 'Có khả năng bị sát hại (cần QTV xác nhận & mạch hợp lệ).';
        badgeCls = 'bg-[#9b2f2c] text-[#e7dfd0] border-[#9b2f2c]';
        trace = isRoyal ? 'Hoàng thất: tội mưu đại nghịch, điều tra toàn diện.' : 'Không lộ đầu mối.';
      }

      const topUnit = assassins.find(a => a.n > 0);
      let retreatTxt = 'Chưa cử sát thủ.';
      if (topUnit) {
        const canRetreat = delta > 0 ? Math.min(topUnit.n, Math.floor(delta / topUnit.val)) : 0;
        retreatTxt = canRetreat > 0
          ? `Khoảng ${canRetreat}/${topUnit.n} ${topUnit.name} (cấp cao nhất) có thể rút lui.`
          : `0/${topUnit.n} ${topUnit.name} có khả năng rút lui.`;
      }

      box.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
          <div class="bg-[#eae1cf] border border-ink/15 p-3 text-ink">
            <div class="text-[10px] uppercase text-ink-muted">Tổng ĐBH</div>
            <div class="font-serif-title text-2xl font-bold text-pine mt-0.5">${dbh}</div>
            <div class="text-[10px] text-ink-muted mt-0.5">${Math.max(0, tvcn - pen)} + ${bhcn} + ${bhdd}</div>
          </div>
          <div class="bg-[#eae1cf] border border-ink/15 p-3 text-ink">
            <div class="text-[10px] uppercase text-ink-muted">Tổng ĐCK</div>
            <div class="font-serif-title text-2xl font-bold text-[#6e4d23] mt-0.5">${dck}</div>
            <div class="text-[10px] text-ink-muted mt-0.5">Đoạn Huyền Cục</div>
          </div>
          <div class="bg-[#1e3e33] border border-silk-gold/50 p-3 text-[#e7dfd0]">
            <div class="text-[10px] uppercase text-silk-gold">Chênh lệch Δ</div>
            <div class="font-serif-title text-2xl font-bold mt-0.5">${delta > 0 ? '+' : ''}${delta}</div>
            <div class="text-[10px] text-ink-mist mt-0.5">ĐCK − ĐBH</div>
          </div>
        </div>
        <div class="border p-3.5 ${badgeCls}">
          <div class="text-[10px] uppercase font-bold tracking-wider opacity-80">Kết quả thương tích</div>
          <div class="mt-1 font-bold text-sm">${outcome}</div>
        </div>
        <div class="grid gap-2 sm:grid-cols-2">
          <div class="bg-[#f2eadc] border border-ink/15 p-3">
            <div class="text-[10px] uppercase font-semibold text-ink-muted">Khả năng điều tra</div>
            <div class="mt-1 text-ink/90">${trace}</div>
          </div>
          <div class="bg-[#f2eadc] border border-ink/15 p-3">
            <div class="text-[10px] uppercase font-semibold text-ink-muted">Khả năng rút lui</div>
            <div class="mt-1 text-ink/90">${retreatTxt}</div>
          </div>
        </div>
      `;
    }

    if (window.PHH_SYNC_ADMIN_CALCS) window.PHH_SYNC_ADMIN_CALCS();
    document.querySelectorAll('#mtad-subnav .mtad-pill').forEach(b => {
      b.addEventListener('click', () => switchMtadSub(b.dataset.mtadSub));
    });
    document.getElementById('mt-role-preset')?.addEventListener('change', (e) => {
      const inp = document.getElementById('mt-tvcn');
      if (inp) inp.value = e.target.value;
      updateMtadCalc();
    });
    ['mt-tvcn','mt-targets','mt-bhdd-preset','mt-g-tusi','mt-g-amve','mt-g-thive','mt-penalty','mt-a-1','mt-a-2','mt-a-3','mt-a-4','mt-a-5','mt-a-6','mt-royal'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateMtadCalc);
        el.addEventListener('change', updateMtadCalc);
      }
    });
    document.getElementById('mtad-open-doc-btn')?.addEventListener('click', () => {
      activeRefSlug = 'am-ve-tay-sai-combat';
      currentRefGroup = 'all';
      document.querySelectorAll('.ref-group-pill').forEach(p => {
        const isAll = p.dataset.refGroup === 'all';
        p.classList.toggle('bg-silk-gold', isAll);
        p.classList.toggle('text-pine-deep', isAll);
        p.classList.toggle('border-silk-gold', isAll);
        p.classList.toggle('bg-pine-mid/60', !isAll);
        p.classList.toggle('text-ink-mist', !isAll);
      });
      switchTab('guide');
      renderRefDocList();
      const targetEl = document.getElementById('tang-kinh-cac');
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
    });
    updateMtadCalc();

    if (window.lucide) lucide.createIcons();
    }

    document.querySelectorAll('[data-tab-trigger]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tabTrigger));
    });
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('mobile-menu').classList.toggle('hidden');
    });
    // Grouped header dropdown click / outside-click / Escape support
    document.querySelectorAll('.phh-nav-group > .phh-nav-trigger').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const group = trigger.parentElement;
        const willOpen = !group.classList.contains('open');
        document.querySelectorAll('.phh-nav-group').forEach(g => {
          g.classList.remove('open');
          const t = g.querySelector('.phh-nav-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          group.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.phh-nav-group.open').forEach(g => {
        g.classList.remove('open');
        const t = g.querySelector('.phh-nav-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.phh-nav-group.open').forEach(g => {
          g.classList.remove('open');
          const t = g.querySelector('.phh-nav-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        document.getElementById('mobile-menu').classList.add('hidden');
      }
    });

    // ==================== RENDER STAGGERED CHAPTERS ====================
    // A chapter opens the tab (and the part of it) that holds its content.
    function openChapter(ch) {
      if (!ch) return;
      switchTab(ch.targetTab);
      if (ch.targetSub) document.querySelector(ch.targetSub)?.click();
      const part = ch.targetId && document.getElementById(ch.targetId);
      if (part) part.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }
    function renderChapters() {
      const track = document.getElementById('chapters-track');
      track.innerHTML = CHAPTERS.map((ch, idx) => {
        const isHigh = ch.stagger === 'high';
        return `
          <button type="button" data-ch-idx="${idx}" class="group shrink-0 flex items-start gap-3 text-left transition-transform duration-200 hover:-translate-y-1.5 ${isHigh ? 'pt-0 pb-[96px]' : 'pt-[142px] pb-0'}">
            <div class="flex flex-col items-center bg-paper-light w-[112px] px-3 py-4 shadow-xl border border-ink/10 ${isHigh ? '' : 'flex-col-reverse'}">
              <div class="bg-paper-slip border border-silk-dim/30 px-2.5 py-3 flex items-center justify-center ${isHigh ? 'mb-3' : 'mt-3'}">
                <span class="font-cjk writing-vertical text-base font-semibold text-ink">${ch.cjk}</span>
              </div>
              <div class="w-[82px] h-[82px] overflow-hidden bg-pine-deep ${isHigh ? 'mb-3' : 'mt-0 mb-3'}">
                <img src="${ch.img}" alt="${ch.title}" loading="lazy" decoding="async" class="h-full w-full object-cover transition duration-300 group-hover:scale-105" style="filter: grayscale(0.85) contrast(1.12); object-position: ${ch.pos || 'center'};" />
              </div>
              <div class="text-center leading-tight ${isHigh ? '' : 'mb-3'}">
                <div class="text-[11px] font-bold text-ink">${ch.num}</div>
                <div class="mt-0.5 text-[11px] text-ink-muted">${ch.title}</div>
              </div>
            </div>
            <div class="bracket-caption ${isHigh ? 'mt-[168px]' : 'mt-[46px]'} py-2.5 px-1 text-[11px] leading-4 text-ink-mist w-[76px] text-center">
              <span class="line-clamp-6">${ch.short}</span>
            </div>
          </button>
        `;
      }).join('');

      track.querySelectorAll('[data-ch-idx]').forEach(btn => {
        btn.addEventListener('click', () => openChapter(CHAPTERS[Number(btn.dataset.chIdx)]));
      });

      const thumb = document.getElementById('chapters-thumb');
      const syncThumb = () => {
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll <= 0) {
          thumb.style.width = '100%';
          thumb.style.left = '0%';
          return;
        }
        const ratio = Math.max(0.25, track.clientWidth / track.scrollWidth);
        const pct = track.scrollLeft / maxScroll;
        thumb.style.width = (ratio * 100) + '%';
        thumb.style.left = (pct * (1 - ratio) * 100) + '%';
        if (rail) rail.setAttribute('aria-valuenow', String(Math.round(pct * 100)));
      };
      track.addEventListener('scroll', syncThumb);
      window.addEventListener('resize', syncThumb);

      // The golden rail is the scrollbar of the chapter list: drag the thumb, click the rail,
      // use its arrows or the keyboard. The list's own scrollbar stays hidden (site.css).
      const rail = document.getElementById('chapters-rail');
      if (rail) {
        const jumpTo = (left) => track.scrollTo({ left, behavior: 'instant' });
        let grabOffset = null;
        const scrollFromPointer = (clientX) => {
          const railBox = rail.getBoundingClientRect();
          const thumbWidth = thumb.getBoundingClientRect().width;
          const travel = railBox.width - thumbWidth;
          const maxScroll = track.scrollWidth - track.clientWidth;
          if (travel <= 0 || maxScroll <= 0) return;
          const pct = Math.min(1, Math.max(0, (clientX - railBox.left - grabOffset) / travel));
          jumpTo(pct * maxScroll);
        };
        rail.addEventListener('pointerdown', (e) => {
          if (e.button !== undefined && e.button !== 0) return;
          const thumbBox = thumb.getBoundingClientRect();
          const onThumb = e.clientX >= thumbBox.left && e.clientX <= thumbBox.right;
          // Grabbing the thumb keeps the grab point; clicking the rail centres the thumb there.
          grabOffset = onThumb ? e.clientX - thumbBox.left : thumbBox.width / 2;
          rail.classList.add('is-dragging');
          try { rail.setPointerCapture(e.pointerId); } catch (_) {}
          scrollFromPointer(e.clientX);
          e.preventDefault();
        });
        rail.addEventListener('pointermove', (e) => {
          if (grabOffset === null) return;
          scrollFromPointer(e.clientX);
        });
        const endDrag = () => {
          grabOffset = null;
          rail.classList.remove('is-dragging');
        };
        rail.addEventListener('pointerup', endDrag);
        rail.addEventListener('pointercancel', endDrag);
        rail.addEventListener('keydown', (e) => {
          const maxScroll = track.scrollWidth - track.clientWidth;
          if (e.key === 'ArrowRight') jumpTo(track.scrollLeft + 140);
          else if (e.key === 'ArrowLeft') jumpTo(track.scrollLeft - 140);
          else if (e.key === 'Home') jumpTo(0);
          else if (e.key === 'End') jumpTo(maxScroll);
          else return;
          e.preventDefault();
        });
        const railPrev = document.getElementById('chapters-rail-prev');
        const railNext = document.getElementById('chapters-rail-next');
        if (railPrev) railPrev.addEventListener('click', () => track.scrollBy({ left: -280, behavior: 'smooth' }));
        if (railNext) railNext.addEventListener('click', () => track.scrollBy({ left: 280, behavior: 'smooth' }));
      }
      syncThumb();

      document.getElementById('scroll-prev').addEventListener('click', () => track.scrollBy({ left: -280, behavior: 'smooth' }));
      document.getElementById('scroll-next').addEventListener('click', () => track.scrollBy({ left: 280, behavior: 'smooth' }));
    }

    // ==================== LIVE CLOCK ====================
    let manualBuoi = null;
    function updateClock() {
      const now = new Date();
      document.getElementById('live-clock-display').textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const info = manualBuoi
        ? { Tảo: { name: 'Tảo', range: '05 giờ – 11 giờ' }, Ngọ: { name: 'Ngọ', range: '11 giờ – 13 giờ' }, Vãn: { name: 'Vãn', range: '13 giờ – 19 giờ' }, Dạ: { name: 'Dạ', range: '19 giờ – 05 giờ sáng hôm sau' } }[manualBuoi]
        : getBuoiByHour(now.getHours());
      document.getElementById('current-buoi-name').textContent = info.name;
      document.getElementById('current-buoi-range').textContent = info.range;
      document.querySelectorAll('.buoi-btn').forEach(b => {
        const active = b.dataset.buoi === info.name;
        b.classList.toggle('bg-silk-gold', active);
        b.classList.toggle('text-pine-deep', active);
        b.classList.toggle('font-semibold', active);
        b.classList.toggle('border-silk-gold', active);
        b.classList.toggle('bg-pine-deep', !active);
        b.classList.toggle('text-ink-mist', !active);
        b.classList.toggle('border-silk-gold/25', !active);
      });
    }
    document.querySelectorAll('.buoi-btn').forEach(btn => {
      btn.addEventListener('click', () => { manualBuoi = btn.dataset.buoi; updateClock(); });
    });

    // ==================== MAP ====================
    let currentZone = 'all';
    const ARCH_PIN_COORDS = {
      'tay-mon': [11.5, 48.0, '#2d594a'],
      'dong-mon': [88.5, 48.0, '#2d594a'],
      'luc-cuc': [20.5, 19.5, '#6b5e4c'],
      'cung-nhan-phong': [79.5, 19.5, '#6b5e4c'],
      'thuy-vien': [50.0, 21.5, '#3a5b59'],
      'ngu-hoa-vien': [50.0, 34.5, '#2d594a'],
      'truong-tho': [50.0, 45.0, '#b5904b'],
      'te-ngo': [50.0, 56.5, '#b5904b'],
      'can-chinh': [50.0, 70.0, '#b5904b'],
      'thuy-an': [20.0, 30.0, '#9e7a44'],
      'thuy-van': [19.0, 39.5, '#9e7a44'],
      'thuy-chieu': [26.5, 39.5, '#9e7a44'],
      'ham-hoa': [20.0, 49.0, '#9b3a34'],
      'dinh-hiet': [27.5, 49.0, '#9b3a34'],
      'khiem-than': [18.5, 61.0, '#9b3a34'],
      'duc-nghi': [26.5, 69.0, '#9b3a34'],
      'duc-hi': [28.0, 79.5, '#9b3a34'],
      'xuong-gia': [16.5, 79.0, '#6f604b'],
      'hue-dien': [80.0, 29.0, '#9b3a34'],
      'dien-ninh': [79.5, 39.5, '#9b3a34'],
      'tuong-thuy': [79.5, 49.5, '#9b3a34'],
      'dien-khanh': [79.5, 60.5, '#9b3a34'],
      'quan-lan': [71.5, 71.5, '#9b3a34'],
      'chu-dieu': [82.0, 70.5, '#6f604b'],
      'y-mai': [84.5, 80.5, '#6f604b']
    };

    function renderArchPins() {
      const layer = document.getElementById('arch-pins-layer');
      if (!layer) return;
      layer.innerHTML = PLACES.map(p => {
        const coord = ARCH_PIN_COORDS[p.id];
        if (!coord) return '';
        const [x, y, col] = coord;
        const shortName = p.name
          .replace(' đại cung', '')
          .replace(' tiểu viên', '')
          .replace(' cung', '')
          .replace(' phòng', '');
        return `<button type="button" data-place-id="${p.id}" class="arch-pin map-node" style="left:${x}%;top:${y}%;" aria-label="${p.name}">
          <span class="pin-dot" style="background:${col};"></span>
          <span class="pin-lbl">${shortName}</span>
        </button>`;
      }).join('');
    }
    renderArchPins();

    // mapView được khai báo ở phần kéo / phóng bên dưới; chỉ gọi hàm này sau khi đã có nó.
    function fitArchLabels() {
      const layer = document.getElementById('arch-pins-layer');
      if (!layer) return;
      window.PHH_MAP_LABELS.fit({
        layer, pins: layer.querySelectorAll('.arch-pin'), label: '.pin-lbl', dot: '.pin-dot',
        zoomed: mapView.scale > 1,
        isSelected: n => n.classList.contains('selected'),
        isDimmed: n => n.style.opacity !== '' && n.style.opacity !== '1'
      });
    }

    let showLabels = true;
    document.getElementById('map-toggle-labels').addEventListener('click', (e) => {
      showLabels = !showLabels;
      document.getElementById('arch-pins-layer').classList.toggle('hide-labels', !showLabels);
      e.target.textContent = showLabels ? 'Ẩn nhãn' : 'Hiện nhãn';
      fitArchLabels();
    });

    function selectPlace(id) {
      const place = PLACES.find(p => p.id === id);
      if (!place) return;
      document.querySelectorAll('.map-node').forEach(n => n.classList.toggle('selected', n.dataset.placeId === id));
      document.getElementById('detail-zone').textContent = place.zoneLabel;
      document.getElementById('detail-name').textContent = place.name;
      document.getElementById('detail-desc').textContent = place.desc;
      document.getElementById('detail-main-hall').textContent = place.mainHall;
      document.getElementById('detail-subs').innerHTML = place.subs.map(s => `<li class="flex gap-2"><span class="text-silk-gold">•</span><span>${s}</span></li>`).join('');
    }
    document.querySelectorAll('.map-node').forEach(n => {
      n.addEventListener('click', () => { selectPlace(n.dataset.placeId); fitArchLabels(); });
      n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectPlace(n.dataset.placeId); fitArchLabels(); } });
    });

    function filterMap() {
      const q = document.getElementById('map-search').value.trim().toLowerCase();
      const filtered = PLACES.filter(p => {
        const zoneOk = currentZone === 'all' || p.zone === currentZone;
        const text = `${p.name} ${p.zoneLabel} ${p.desc} ${p.mainHall} ${p.subs.join(' ')}`.toLowerCase();
        return zoneOk && (!q || text.includes(q));
      });
      document.querySelectorAll('.map-node').forEach(n => {
        n.style.opacity = filtered.some(p => p.id === n.dataset.placeId) ? '1' : '0.26';
      });
      fitArchLabels();
      const wrap = document.getElementById('map-results-wrap');
      const grid = document.getElementById('map-results-grid');
      if (q || currentZone !== 'all') {
        wrap.classList.remove('hidden');
        document.getElementById('map-results-count').textContent = filtered.length;
        grid.innerHTML = filtered.length
          ? filtered.map(p => `<button type="button" data-pick-place="${p.id}" class="pine-card p-4 text-left border border-silk-gold/30 hover:border-silk-gold transition"><div class="text-[10px] uppercase tracking-wider text-silk-gold">${p.zoneLabel}</div><div class="mt-1 font-serif-title text-base font-bold text-ink-light">${p.name}</div><div class="mt-1 text-xs text-ink-mist line-clamp-2">${p.mainHall}</div></button>`).join('')
          : `<div class="col-span-full bg-pine-deep/80 p-4 text-sm text-ink-mist border border-silk-gold/25">Không tìm thấy cung thất phù hợp.</div>`;
        grid.querySelectorAll('[data-pick-place]').forEach(btn => btn.addEventListener('click', () => {
          selectPlace(btn.dataset.pickPlace);
          fitArchLabels();
          mapView.reveal(document.querySelector('.map-node.selected'));
          document.getElementById('place-detail-panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }));
      } else {
        wrap.classList.add('hidden');
      }
    }
    document.getElementById('map-search').addEventListener('input', filterMap);
    document.querySelectorAll('.zone-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        currentZone = pill.dataset.zone;
        document.querySelectorAll('.zone-pill').forEach(p => {
          const active = p === pill;
          p.classList.toggle('bg-silk-gold', active);
          p.classList.toggle('text-pine-deep', active);
          p.classList.toggle('border-silk-gold', active);
          p.classList.toggle('font-semibold', active);
          p.classList.toggle('bg-pine-mid/60', !active);
          p.classList.toggle('text-ink-mist', !active);
          p.classList.toggle('border-silk-gold/30', !active);
          p.classList.toggle('font-medium', !active);
        });
        filterMap();
      });
    });

    // Ảnh bản đồ nằm trong tab đang ẩn nên trình duyệt chưa tải. Khi trang rảnh (hoặc ngay khi người xem
    // rê chuột / chạm vào nút mở bản đồ) thì tải và giải mã sẵn lần lượt từng ảnh, để mở tab là có hình.
    (function warmMapImages() {
      const imgs = Array.from(document.querySelectorAll('img[data-map-img]'));
      if (!imgs.length) return;
      let started = false;
      function start() {
        if (started) return;
        started = true;
        imgs.reduce((chain, img) => chain.then(() => new Promise(done => {
          img.loading = 'eager';
          if (img.complete) { done(); return; }
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        })).then(() => (img.decode ? img.decode().catch(() => {}) : null)), Promise.resolve());
      }
      document.querySelectorAll('[data-tab-trigger="map"]').forEach(btn => {
        ['pointerenter', 'focus', 'touchstart'].forEach(ev => btn.addEventListener(ev, start, { once: true, passive: true }));
      });
      if (navigator.connection && navigator.connection.saveData) return;
      const whenIdle = window.requestIdleCallback ? (cb => window.requestIdleCallback(cb, { timeout: 4000 })) : (cb => setTimeout(cb, 1500));
      if (document.readyState === 'complete') whenIdle(start);
      else window.addEventListener('load', () => whenIdle(start), { once: true });
    })();

    // ==================== INTERACTIVE MAP PAN / ZOOM / TOOLTIP ====================
    const mapViewport = document.getElementById('map-viewport');
    const mapTooltip = document.getElementById('map-tooltip');
    const mapView = window.PHH_MAP_VIEW.create({
      ids: { viewport: 'map-viewport', stage: 'map-stage', zoomIn: 'map-zoom-in', zoomOut: 'map-zoom-out', reset: 'map-zoom-reset', label: 'map-zoom-label' },
      ratio: 4 / 3, pins: '.map-node',
      onPan: () => mapTooltip?.classList.add('hidden')
    });
    window.PHH_MAP_LABELS.watch(document.getElementById('arch-pins-layer'), fitArchLabels);

    // Attach floating tooltip to every map node (keep .arch-pin purely absolute)
    document.querySelectorAll('.map-node').forEach(node => {
      if (!node.classList.contains('arch-pin')) {
        node.classList.add('relative');
        if (!node.querySelector('.map-node-pin')) {
          const pin = document.createElement('span');
          pin.className = 'map-node-pin';
          node.appendChild(pin);
        }
      }
      node.addEventListener('mouseenter', e => {
        const p = PLACES.find(x => x.id === node.dataset.placeId);
        if (!p || !mapTooltip || !mapViewport) return;
        document.getElementById('map-tt-zone').textContent = p.zoneLabel;
        document.getElementById('map-tt-name').textContent = p.name;
        document.getElementById('map-tt-hall').textContent = p.mainHall;
        mapTooltip.classList.remove('hidden');
      });
      node.addEventListener('mousemove', e => {
        if (!mapTooltip || !mapViewport) return;
        const rect = mapViewport.getBoundingClientRect();
        mapTooltip.style.left = Math.min(rect.width - 220, Math.max(8, e.clientX - rect.left + 14)) + 'px';
        mapTooltip.style.top = Math.min(rect.height - 90, Math.max(8, e.clientY - rect.top + 14)) + 'px';
      });
      node.addEventListener('mouseleave', () => {
        if (mapTooltip) mapTooltip.classList.add('hidden');
      });
    });

    // ==================== RULES ====================
    let currentRuleCat = 'all';
    function renderRules() {
      const q = document.getElementById('rule-search').value.trim().toLowerCase();
      const filtered = RULES.filter(r => (currentRuleCat === 'all' || r.cat === currentRuleCat) && (!q || `${r.title} ${r.body} ${r.badge}`.toLowerCase().includes(q)));
      document.getElementById('rules-container').innerHTML = filtered.length
        ? filtered.map(r => `<article class="paper-card p-5 space-y-2 border-l-4 ${r.cat === 'general' ? 'border-l-pine' : r.cat === 'time' ? 'border-l-silk-gold' : r.cat === 'tag' ? 'border-l-seal' : 'border-l-pine-soft'}"><span class="inline-block bg-paper-slip px-2 py-0.5 text-[11px] font-semibold text-ink">${r.badge}</span><h4 class="font-serif-title text-base font-bold text-ink">${r.title}</h4><p class="text-sm leading-relaxed text-ink-muted">${r.body}</p></article>`).join('')
        : `<div class="md:col-span-2 bg-paper p-6 text-center text-sm text-ink-muted border border-ink/15">Không tìm thấy quy định khớp từ khóa.</div>`;
    }
    document.getElementById('rule-search').addEventListener('input', renderRules);
    document.querySelectorAll('.rule-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentRuleCat = btn.dataset.ruleCat;
        document.querySelectorAll('.rule-cat-btn').forEach(b => {
          const active = b === btn;
          b.classList.toggle('bg-pine', active);
          b.classList.toggle('text-ink-light', active);
          b.classList.toggle('border-pine', active);
          b.classList.toggle('bg-paper', !active);
          b.classList.toggle('text-ink', !active);
          b.classList.toggle('border-ink/20', !active);
        });
        renderRules();
      });
    });

    // ==================== ENCYCLOPEDIA DATA (AUTO-CLASSIFIED FROM GOOGLE DOCS) ====================
    const HAREM_RANKS = [
      { tier: 'Nhị chủ', grade: '—', titles: 'Hoàng Thái hậu, Hoàng hậu', cap: '1 người/vị', annual: 'TH: 216.000 HB / 7.200 HK · HH: 172.800 / 5.520' },
      { tier: 'Thượng phẩm', grade: '—', titles: 'Hoàng Quý phi', cap: '1 người', annual: '134.400 HB / 4.320 HK' },
      { tier: 'Hàm Phu nhân', grade: 'Chính 1 / Tòng 1', titles: 'Tả–Hữu Chiêu nghi (C1), Tả–Hữu Nga anh (T1)', cap: '1 người/vị', annual: 'C1: 105.600 / 3.360 · T1: 91.200 / 2.880' },
      { tier: 'Hàm Tam tần', grade: 'Chính 2 – Tòng 3', titles: 'Quý nghi (C2), Quý tần (T2), Quý nhân (C3), Quý hoa (T3)', cap: '2 người/vị', annual: '76.800 → 45.600 HB · 2.400 → 1.344 HK' },
      { tier: 'Hàm Cửu tần', grade: 'Chính 4 – Tòng 5', titles: 'Tu nghi (C4), Tu hoa (T4), Sung nghi (C5), Sung hoa (T5)', cap: '8 người/vị', annual: '38.400 → 22.560 HB · 1.104 → 576 HK' },
      { tier: 'Hàm Thế phụ', grade: 'Chính 6 – Tòng 7', titles: 'Trinh viên (C6), Trinh ý (T6), Minh uyển (C7), Diễm uyển (T7)', cap: '12 người/vị', annual: '19.200 → 12.000 HB · 480 → 240 HK' },
      { tier: 'Hàm Ngự nữ', grade: 'Chính 8 / Tòng 8', titles: 'Mỹ nhân (C8), Thải nữ (T8 – nửa chủ tử)', cap: 'Không hạn định', annual: 'C8: 10.320 / 192 · T8: 8.880 / 144' }
    ];

    const HAREM_BUREAUS = [
      { name: 'Thượng cung cục', dept: 'Ty ký, Ty ngôn, Ty bộ, Ty vi', note: 'Văn thư, truyền đạt, hộ tịch cung nhân, gác cổng.' },
      { name: 'Thượng nghi cục', dept: 'Ty tịch, Ty nhạc, Ty tân, Ty tán', note: 'Lễ nghi, âm nhạc, tiếp tân, hướng dẫn nghi thức.' },
      { name: 'Thượng phục cục', dept: 'Ty bảo, Ty y, Ty sức, Ty trượng', note: 'Ấn tỷ, trang phục, châu sức, nghi trượng.' },
      { name: 'Thượng thực cục', dept: 'Ty thiện, Ty uấn, Ty dược, Ty xí', note: 'Ngự thiện, rượu trà, y dược, củi than.' },
      { name: 'Thượng tẩm cục', dept: 'Ty thiết, Ty dư, Ty uyển, Ty đăng', note: 'Bài trí, xe kiệu, hoa viên, đèn nến.' },
      { name: 'Thượng công cục', dept: 'Ty chế, Ty thải, Ty trân, Ty kế', note: 'May thêu, nhuộm màu, châu ngọc, kiểm toán.' }
    ];

    const HAREM_BIOS = [
          {
                "name": "Hoàng hậu — Kỷ thị",
                "age": "40 tuổi",
                "role": "Trung cung",
                "text": "Đích trưởng nữ Kỷ gia võ tướng, từ nhỏ học võ, tính tình mạnh mẽ phóng khoáng. Năm lên mười mất mẫu thân, phụ thân cưới kế thất; nàng kết duyên cùng Thừa Nguyên đế khi còn là võ tướng. Sau đăng cơ ngồi vững Trung cung, có 4 đứa trẻ dưới gối.",
                "full": [
                      "Vốn là đích trưởng nữ Kỷ gia, nàng sinh ra trong gia đình võ tướng, từ nhỏ đã theo phụ thân học võ, tính tình mạnh mẽ, phóng khoáng, chẳng mấy chịu an phận theo khuôn phép nữ nhi thường tình. Thuở thiếu thời được mẫu thân yêu thương, phụ thân dạy dỗ, nàng vốn có một mái nhà yên ấm. Nào ngờ năm lên mười, mẫu thân qua đời, phụ thân chẳng bao lâu đã cưới kế thất. Kế mẫu vốn không ưa nàng, cùng kế muội nhiều phen chèn ép, phụ thân lại chẳng mảy may bênh vực. Thân là đích nữ nhưng không còn chỗ dựa trong nhà, nàng sớm hiểu rằng muốn tự bảo toàn bản thân thì chỉ có thể tự tìm đường lui. Bấy giờ Thừa Nguyên đế đang là võ tướng, hai người vốn có giao tình, gia thế Thời gia lại đủ làm chỗ dựa, nàng bèn thuận thế kết duyên, gả vào Thời gia.",
                      "Mối hôn sự môn đăng hộ đối khiến người người đều cho rằng xuất phát từ tình ý chân thành. Đến khi phu quân bình định giang sơn, đăng cơ lập triều, nàng danh chính ngôn thuận ngồi vào vị trí Trung cung. Suốt những năm tháng đồng cam cộng khổ, nàng hạ sinh cho Thời gia một đôi nam nữ, về sau lại sinh hạ thêm ấu nữ, đón chất nữ mồ côi mẹ của Ninh Vương vào cung nuôi dưỡng. Dưới gối có bốn đứa trẻ, song người được nàng hết mực cưng chiều vẫn là ấu nữ."
                ]
          },
          {
                "name": "Chiêu Tả Nga anh — Quý thị",
                "age": "38 tuổi",
                "role": "Tả Nga anh (T1)",
                "text": "Đích nữ Quý gia, bào muội của Hàn Huân (Chỉ huy sứ Cẩm y vệ). Một lòng ái mộ Thừa Nguyên đế từ trẻ, tính tình kiêu căng. Từng sảy thai sau một lần va chạm với Yến Hữu Chiêu nghi; về sau nhận nuôi Ngũ hoàng tử.",
                "full": [
                      "Nàng là đích nữ Quý gia, có huynh trưởng giữ chức vụ trọng yếu bên cạnh Thừa Nguyên đế, là thuộc hạ được đế vương tin tưởng nhất, cũng là cánh tay đắc lực trong những năm tháng binh biến. Từ nhỏ thường xuyên theo bên cạnh huynh trưởng, nàng có cơ hội gặp gỡ Hoàng đế, ngày tháng lâu dần, ái mộ cũng nảy sinh từ lúc nào chẳng hay. Dẫu biết hắn đã có chính thê, nàng vẫn một lòng cầu gả, chẳng màng lời khuyên ngăn của ai. Được gia đình nuông chiều từ bé, nàng dưỡng thành tính tình kiêu căng, ngạo mạn, mắt cao hơn đầu, phàm là nữ tử có ý với Thừa Nguyên đế đều bị nàng xem như cái gai trong mắt.",
                      "Sau khi Thừa Nguyên đế đăng cơ, nàng được sắc phong Tả Nga anh, chẳng bao lâu lại mang thai long tự, trở thành người đầu tiên mang huyết mạch Tân đế kể từ ngày lên ngôi. Nàng luôn mong mỏi có con để củng cố địa vị trong hậu cung, song tính tình chẳng mấy hòa nhã, thường xuyên gây hiềm khích, bởi vậy không được các phi tần yêu mến. Trong số ấy, Yến Hữu Chiêu nghi vốn là phi tần tiền triều, lòng mang bất phục với Tân đế, lại nhiều lần bị nàng đem chuyện cũ ra châm chọc. Trong một lần tranh chấp, hai người va chạm rồi ngã xuống, khiến nàng đau đớn sảy thai. Việc này chẳng phải chủ ý mưu hại của Yến Hữu Chiêu nghi, Hoàng đế cũng không giáng phạt nặng nề, khiến nàng vừa đau lòng mất con, vừa sinh lòng oán trách quân vương. Từ đó, tình cảm giữa hai người dần sinh khoảng cách, yêu hận đan xen. Về sau, thương tình nàng chịu cảnh mất đi hài tử, Hoàng đế đem Ngũ hoàng tử, là con của một cung nhân đã khuất, giao cho nàng nuôi dưỡng dưới gối."
                ]
          },
          {
                "name": "Chương Hữu Nga anh — Tống thị",
                "age": "30 tuổi",
                "role": "Hữu Nga anh (T1)",
                "text": "Con gái muộn màng của Tống gia chủ, tinh thông cầm kỳ thi họa, đoan trang nho nhã. Sinh cặp song thai long phụng trước khi đăng cơ; sau đăng cơ sinh Lục hoàng tử nhưng bị mèo dữ vồ dẫn tới sinh non.",
                "full": [
                      "Nàng là giọt máu muộn màng tuổi xế chiều của Tống gia chủ, lớn lên trong nếp nhà trọng thi thư, chuộng lễ nghĩa, hun đúc phong thái đoan trang, khí độ nho nhã. Sinh trưởng trong gia đình trọng tri thức, từ nhỏ nàng đã được dạy dỗ chu toàn, lễ nghi khuê các chẳng thiếu, cầm kỳ thi họa cũng đều tinh thông, sớm được định hướng trở thành một vị chủ mẫu đoan trang.",
                      "Sau lễ cập kê, nàng gả cho Thừa Nguyên đế lúc này vẫn còn là tướng quân, được phu quân tín nhiệm, đối đãi ân cần, sinh hạ một cặp song thai long phụng khi hắn còn chưa đăng cơ, ân sủng ấy khiến Tả Nga anh không khỏi sinh lòng ghen ghét. Đến khi Tân đế lên ngôi, nàng được sắc phong Hữu Nga anh, lại mang thai cùng lúc với Tả Nga anh, hạ sinh Lục hoàng tử, trở thành người đầu tiên sinh hạ hoàng tự cho Tân đế sau khi đăng cơ. Nào ngờ gần cuối thai kỳ, nàng bị kẻ khác hãm hại, bị mèo dữ vồ phải, kinh động đến thai nhi mà sinh non. Bởi vậy, Lục hoàng tử từ khi chào đời đã mang thể chất yếu ớt, chẳng được khỏe mạnh như những hài tử đồng trang lứa."
                ]
          },
          {
                "name": "Đoan Quý nghi — Tô thị",
                "age": "32 tuổi",
                "role": "Quý nghi (C2)",
                "text": "Vốn là tỳ nữ thông phòng theo hầu từ thuở chiến loạn, từng đỡ thay Thừa Nguyên đế một mũi tên và mất con. Được xóa tiện tịch, tấn phong vượt bậc; tính an phận, được giao nuôi Cửu công chúa.",
                "full": [
                      "Nàng vốn là tỳ nữ thông phòng bên cạnh Thừa Nguyên đế, theo hầu hắn từ thuở còn giữ chức tướng quân. Huynh trưởng nàng khi ấy cũng là thị vệ trong phủ, sau khi binh biến nổ ra liền tòng quân theo chủ. Thuở chiến loạn, có một lần nàng đang mang thai, vì đỡ thay Thừa Nguyên đế một mũi tên mà mất đi hài tử, bản thân cũng từ đó suy nhược, quanh năm thuốc thang chẳng dứt. Hoàng đế nhớ đến ân tình ấy, sau khi đăng cơ đã đặc cách xóa bỏ tiện tịch, ban phong Quý nghi, đãi ngộ vượt xa thân phận vốn có. Ân điển này khiến Tả Nga Anh không khỏi sinh lòng bất mãn, thường chẳng mấy thiện cảm với nàng.",
                      "Dẫu được quân vương ưu ái, nàng tỏ ra không phải người ham mê tranh quyền đoạt thế, ngày thường chỉ an phận thủ thường, ít khi xen vào chuyện thị phi hậu cung. Cũng bởi tính tình an thuận, về sau hoàng đế đem Cửu Công chúa giao cho nàng nuôi dưỡng."
                ]
          },
          {
                "name": "Huệ Quý nhân — Nghiêm thị",
                "age": "29 tuổi",
                "role": "Quý nhân (C3)",
                "text": "Thứ nữ Nghiêm gia (thế gia thư hương trung lập, sa sút sau binh biến). Tiến cung mong giữ vững cơ nghiệp gia tộc; sinh hạ Bát hoàng tử.",
                "full": [
                      "Nàng là thứ nữ Nghiêm gia, một thư hương sĩ tộc có danh vọng từ thời Phủ Hách triều. Mẫu thân mất sớm, nàng được đưa đến bên cạnh đích mẫu nuôi dưỡng. May thay, đích mẫu đối đãi công bằng, không để nàng chịu cảnh thiếu thốn, lại được dạy dỗ lễ nghi chu toàn, từ nhỏ đã ra dáng tiểu thư khuê các.",
                      "Sau khi binh biến thành công, Nghiêm gia quy thuận triều Đại Hòa, song nam đinh trong nhà ít người đủ sức gánh vác quan trường, trước đó cũng giữ lập trường trung lập, không ngả về bên nào, bởi vậy tuy tránh được cảnh loạn lạc nhưng chẳng được luận công ban thưởng. Thế gia thanh quý lẫy lừng một thời cứ thế lặng lẽ rơi vào cảnh sa sút, Nghiêm gia đành gửi gắm nữ nhi vào cung, mong giữ vững cơ nghiệp gia tộc. Nghiêm thị lại vừa hay đem lòng ái mộ Thừa Nguyên đế ngay từ lần đầu gặp gỡ, thuận theo ý nhà mà nhập cung. Sau khi tiến cung, nàng sinh hạ Bát Hoàng tử, là Hoàng tử thứ hai sau khi Tân đế đăng cơ."
                ]
          },
          {
                "name": "Ngọc Quý hoa — Hiển thị",
                "age": "22 tuổi",
                "role": "Quý hoa (T3)",
                "text": "Đích thứ nữ Hiển gia (võ tộc mới nổi), trù nghệ thượng đẳng, tính tình ngây thơ hồn nhiên chưa nhiễm tạp trần — dễ bị dụ dỗ chốn thâm cung.",
                "full": [
                      "Nàng là đích thứ nữ Hiển gia, võ tộc mới nổi, phụ thân từng là tướng tiên phong theo Tân đế binh biến, tuy không lập được chiến công hiển hách nhưng cũng là thuộc hạ hết mực trung thành với đế vương. Thiên hạ thái bình, phụ thân nàng được thăng quan tiến chức, nhờ đó Hiển thị được long ân chiếu cố ưu ái không ít. Dưới bóng vinh quang trên đà đi lên, nàng nhập cung nhằm củng cố vị thế gia tộc. Khác với đa số khuê nữ được rèn giũa cầm kỳ thi họa đạt mức tuyệt hảo, nàng có tài trù nghệ thuộc hàng thượng đẳng. Thiện thực nàng nấu không chỉ có hương vị thơm ngon mà còn chứa đựng tấm lòng chân thành.",
                      "Lớn lên trong sự bảo bọc kỹ lưỡng, nàng vẫn còn giữ nét ngây thơ hồn nhiên, ánh mắt trong trẻo chưa nhiễm tạp trần, tâm tư dễ bị dụ dỗ, ấy chính là con dao đoạt mạng trong hậu cung trập trùng hiểm nguy. Nàng không đo được lòng người hiểm trá thâm sâu, cũng chưa từng trải qua khói lửa thế tục để biết cách tự bảo vệ mình."
                ]
          },
          {
                "name": "Phương Sung nghi — Vệ thị",
                "age": "25 tuổi",
                "role": "Sung nghi (C5)",
                "text": "Ấu muội của đương kim Trạng nguyên Vệ gia, từng chịu cảnh hàn vi lo cho huynh ăn học. Nhan sắc yêu kiều, yếu mềm, tiến cung với khát vọng đổi đời.",
                "full": [
                      "Nàng là ấu muội của gia chủ Vệ gia, phụ mẫu mất sớm, từ nhỏ hai huynh muội nương tựa vào nhau mà sống. Thuở hàn vi, gia cảnh túng thiếu, cơm áo đều phải dè sẻn, nàng sớm biết lo toan, chắt chiu từng đồng, vừa chăm nom gia sự vừa hết lòng vun vén cho huynh trưởng ăn học thành tài. Đến ngày huynh trưởng công thành danh toại, nàng cũng theo đó mà đổi đời, trở thành muội muội của đương kim Trạng nguyên, từ thân phận bần hàn bước lên hàng sĩ tộc. Nghĩ đến những năm tháng cơ cực đã qua, nàng tự cho rằng bản thân đã chịu đủ thiệt thòi, nay huynh trưởng thành đạt, cũng đến lượt mình được hưởng phúc, chẳng việc gì phải tiếp tục chịu cảnh thấp kém. Trong mắt nàng, nam tử tầm thường chẳng ai xứng với mình, duy chỉ có Hoàng đế, bậc quân chủ chí tôn trong thiên hạ mới đáng để nàng gửi gắm cả đời. May thay, nàng có dung mạo yêu kiều dịu dàng, nét mặt thường phảng phất vẻ yếu mềm, dễ khiến người khác sinh lòng thương cảm.",
                      "Bước chân vào cung cấm với tâm nguyện duy nhất là chinh phục bậc đế vương, nàng được sắc phong làm Phương Tu nghi. Nước chảy đá mòn, nhờ nhan sắc trời phú và bản tính khéo léo cũng dần lọt vào mắt xanh của quân vương."
                ]
          },
          {
                "name": "Dĩnh Sung hoa — Tưởng thị",
                "age": "25 tuổi",
                "role": "Sung hoa (T5)",
                "text": "Đích nữ Tưởng gia gốc kinh thương nghìn đời, tinh thông tính toán sổ sách, huynh trưởng đỗ Bảng nhãn; phong thái phóng khoáng giữa giới sĩ tộc.",
                "full": [
                      "Tưởng thị vốn có gốc gác kinh thương ngàn đời, chỉ sau khi huynh trưởng giành vị trí bảng nhãn trong kỳ khoa cử mùa xuân mới dần bước chân vào hàng sĩ tộc. Huynh trưởng nàng văn tài xuất chúng, là bậc kỳ tài mới nổi, được triều đình dốc sức bồi dưỡng thành trụ cột ngày sau. Tuy gia tộc mới chuyển mình, song tài phú đếm bằng cân, chỗ đứng vững mạnh khó bề lay động, người trong thương giới vừa sợ vừa kính. Nàng là đích nữ dưới gối chính thất, thân mẫu đích thân dạy dỗ tài tính toán, quản lý sổ sách tiền bạc, mỗi đồng tiền chi ra đều phải sinh lời, mỗi món bạc thu về đều phải ghi chép đầy đủ.",
                      "Dẫu vậy, quan thương cách biệt, dù mang thân phận đích nữ, thiên kim thế gia vẫn nhìn nàng bằng con mắt khinh bạc. Trong mắt họ, nàng vẫn không sao bằng được khí cốt riêng biệt của dòng dõi sĩ tộc, ngôn hành cử chỉ vẫn đậm phong thái phóng khoáng thoải mái của nếp thương nhân ăn sâu vào máu."
                ]
          },
          {
                "name": "Triệu Trinh viên — Triệu thị",
                "age": "20 tuổi",
                "role": "Trinh viên (C6)",
                "text": "Mỹ nhân vùng Hà Tây do Tổng đốc tiến cống nhờ dung nhan khuynh quốc. Kiêu ngạo, ít giao thiệp nhưng được sủng ái bậc nhất; sinh ra Cửu công chúa.",
                "full": [
                      "Sinh ra ở miền Hà Tây xa xôi trong gia cảnh hàn vi, Triệu thị vốn là con gái của vợ chồng họ Triệu ở vùng Hà Tây. Nàng sinh ra không gặp vận quý, song được trời ban cho mỹ mạo khuynh quốc khuynh thành. Nhờ dung nhan trầm ngư lạc nhạn, bế nguyệt tu hoa mà người đời vẫn thường tụng là đệ nhất mỹ nhân, nàng lọt vào danh sách tiến cống do Tổng đốc Hà Tây dâng lên Tân đế. Trước khi tiến cung vi phi, quan địa phương đã tìm người dạy dỗ nàng lễ nghi cung quy, đặc biệt truyền thụ kỹ nghệ hầu hạ lấy lòng để vừa mắt quân chủ.",
                      "Như cá gặp nước như rồng gặp mây, mặt mày được tô điểm quá đỗi, nàng dần bộc lộ tính khí kiêu ngạo. Không chỉ vậy, sớm được ví như ngọc quý vùi dưới cát, vào cung khoác lên triều phục, nàng càng chẳng buồn nhún nhường ai, lại không giỏi toan tính mưu quyền, nhân duyên hậu cung không tốt, chẳng có mấy ai muốn bầu bạn giao thiệp. Tuy vậy, nàng lại lọt vào mắt xanh của Hoàng đế, được sủng ái nhất nhì hậu cung nhờ nhan sắc cũng như kỹ nghệ hầu hạ của mình. Được Hoàng đế thường xuyên lui tới, chẳng bao lâu nàng đã hoài thai, sau này sinh ra Cửu Công chúa, được đưa đến dưới gối Đoan Quý nghi nuôi dưỡng."
                ]
          },
          {
                "name": "Yến Hữu Chiêu nghi — Yến thị",
                "age": "50 tuổi",
                "role": "Phi tần tiền triều",
                "text": "Đích nữ Yến gia (nhà ngoại Cao gia), từng được Phủ Hách đế sủng ái. Sau binh biến lui về Ninh Hoa viện, không phục tân đế; sau vụ va chạm với Tả Nga anh bị đưa tới tự viện lấy danh cầu phúc.",
                "full": [
                      "Nàng là đích nữ Yến gia, danh môn vọng tộc lâu đời, nhà ngoại lại là Cao gia, thế tộc từng được Phủ Hách đế trọng dụng dưới triều Phủ Hách. Từ nhỏ đã là thiên chi kiều nữ, được gia tộc bao bọc, giáo dưỡng chu toàn, dung mạo tài học đều xuất chúng, danh tiếng quý nữ chốn kinh kỳ ít ai sánh bằng. Đến tuổi cập kê, nàng nhập cung triều Phủ Hách, sơ phong Quý nhân. Nhờ nhan sắc nổi bật, lại khéo ăn khéo nói, dẫu không có con nối dõi vẫn được Phủ Hách đế hết mực sủng ái, từng bước thăng lên Hữu Chiêu nghi, cùng Hoàng hậu chấp chưởng lục cung, nhất thời phong quang vô hạn. Nào ngờ binh biến nổi lên, triều Phủ Hách sụp đổ, nàng cũng từ đó mất đi chỗ dựa. May nhờ Yến gia kịp thời quy thuận tân triều, lại có thế lực môn sinh cùng danh tiếng tích lũy nhiều đời, nàng mới giữ được tính mạng, lui về Ninh Hoa viện an dưỡng.",
                      "Dẫu không còn địa vị như xưa, bản tính kiêu ngạo, quen đứng trên người khác vẫn chẳng hề đổi thay. Nàng không cam chịu an phận, thường xuyên gây gổ với hậu phi tân đế, trong lòng cũng chẳng phục vị quân vương mới. Đặc biệt, Chiêu Tả Nga anh vốn đã có hiềm khích với nàng, lại thường đem chuyện cũ ra châm chọc. Một lần tranh chấp, hai người xảy ra va chạm khiến Tả Nga anh sảy thai. Việc này vốn chẳng phải chủ ý mưu hại từ trước của nàng, song hoàng đế tuy không giáng phạt nặng nề, vẫn đưa nàng đến Chính Giác cung, ngoài mặt lấy danh nghĩa cầu phúc cho Đại Hòa, thực chất cũng là cách để nàng rời khỏi hậu cung."
                ]
          }
    ];

    const COURT_RANKS_ATTIRE = [
      { grade: 'Nhất – Tam phẩm', color: 'Tím', belt: 'Đai kim ngọc', tablet: 'Hốt ngà, Kim ngư' },
      { grade: 'Tứ phẩm', color: 'Đỏ thẫm', belt: 'Đai vàng', tablet: 'Hốt ngà, Ngân ngư' },
      { grade: 'Ngũ phẩm', color: 'Đỏ nhạt', belt: 'Đai vàng', tablet: 'Hốt ngà, Ngân ngư' },
      { grade: 'Lục phẩm', color: 'Xanh lục đậm', belt: 'Đai bạc', tablet: 'Hốt tre gỗ' },
      { grade: 'Thất phẩm', color: 'Xanh lục nhạt', belt: 'Đai bạc', tablet: 'Hốt tre gỗ' },
      { grade: 'Bát phẩm', color: 'Xanh thanh đậm', belt: 'Đai đồng thau', tablet: 'Hốt tre gỗ' },
      { grade: 'Cửu phẩm', color: 'Xanh thanh nhạt', belt: 'Đai đồng thau', tablet: 'Hốt tre gỗ' }
    ];

    const COURT_CREED = [
      'Trung quân phụ quốc', 'Thanh liêm thủ chính', 'Cần mẫn công vụ', 'Ái dân trọng dân',
      'Phụng công thủ pháp', 'Cử hiền nhậm năng', 'Cẩn ngôn mật sự', 'Tôn ti hữu tự',
      'Tu thân trọng đức', 'Minh hình thận pháp', 'Nghiêm cấm kết đảng', 'Đoan chính quan nghi'
    ];

    const CLANS_DATA = [
      {
            "id": 1,
            "name": "Kỷ gia",
            "tag": "Khai quốc công thần · Võ",
            "summary": "Mẫu tộc Hoàng hậu. Gia chủ là phó tướng của Thừa Nguyên đế, được phong Định Quốc công, đứng đầu võ tướng triều Đại Hòa.",
            "full": [
                  "Kỷ gia thuộc hàng khai quốc công thần, là mẫu tộc của Hoàng hậu đương triều, gia thế hiển hách, có căn cơ vững chắc trong triều đình. Kỷ gia chủ thuở trước từng giữ chức phó tướng dưới trướng Thừa Nguyên đế, theo ngài chinh chiến qua những năm tháng loạn lạc, nhiều phen vào sinh ra tử nơi sa trường. Trong thời kỳ binh biến, ông trực tiếp tham gia nghĩa quân, góp sức xoay chuyển cục diện, bình định các thế lực đối địch, đặt nền móng cho cơ nghiệp Đại Hòa ngày sau. Đến khi thiên hạ quy về một mối, luận công ban thưởng, Kỷ gia chủ được Hoàng đế trọng thưởng, sắc phong Định Quốc công, đứng đầu hàng võ tướng trong triều.",
                  "Nhờ công trạng khai quốc cùng uy danh tích lũy qua nhiều năm chinh chiến, Kỷ gia có tiếng nói đáng kể trong quân đội, môn sinh và thân thuộc cũng không ít người nắm giữ chức vụ quan trọng. Nay lại có nữ nhi trở thành Hoàng hậu, Kỷ gia càng thêm vững vàng về thế lực, địa vị trong triều tuyệt nhiên không thể xem nhẹ."
            ]
      },
      {
            "id": 2,
            "name": "Tống gia",
            "tag": "Khai quốc công thần · Văn",
            "summary": "Mẫu tộc Chương Hữu Nga anh. Tiến sĩ tiền triều cáo quan dạy học, đầu quân khởi nghĩa; được phong An Quốc công.",
            "full": [
                  "Tống gia thuộc hàng khai quốc công thần, là mẫu tộc của Chương Hữu Nga Anh. Tống gia chủ từng đỗ tiến sĩ dưới triều Phủ Hách, thuở đầu cũng có chí đem sở học phụng sự triều đình. Song chứng kiến quan trường ngày một mục ruỗng, bè phái tranh quyền, lại chẳng cam lòng luồn cúi theo thói đời, ông sớm cáo quan về quê cũ, mở lớp dạy học, lấy việc truyền thụ kinh sử làm nghiệp. Cơ duyên đưa đẩy, ông gặp được nghĩa quân của Thừa Nguyên đế đang phất cờ khởi sự, nhận thấy đôi bên cùng chung chí lớn thu phục sơn hà, bèn quyết định rời chốn điền viên, đầu quân phò tá. Ngày Đại Hòa khai quốc, nhờ có công lao phò tá từ thuở đầu, Tống gia chủ được phong An Quốc công, trở thành trọng thần được Hoàng đế tín nhiệm.",
                  "Ngày trước, nhờ sở học uyên thâm cùng danh tiếng khoa bảng, Tống gia chủ sớm có mối giao hảo sâu rộng với giới sĩ phu, văn thần trong thiên hạ. Sau khi quy thuận Thuấn Nguyên đế, Tống gia càng có thêm cơ hội củng cố căn cơ, dần tạo dựng chỗ đứng trong hàng ngũ văn quan. Gia tộc tuy không có thế lực quân sự hùng hậu, song thanh danh văn học cùng quan hệ sĩ lâm lại là chỗ dựa không nhỏ. Nữ nhi trong nhà cũng nhờ phúc ấm gia tộc mà được hưởng phú quý sung túc, thuận lợi nhập cung vi phi, khiến Tống gia thêm phần vinh hiển."
            ]
      },
      {
            "id": 3,
            "name": "Quý gia",
            "tag": "Thân tín quân vương · Cấm quân",
            "summary": "Bào huynh của Chiêu Tả Nga anh, thuộc hạ thân tín từ thiếu thời; nắm trọng trách trông coi hoàng thành và thống lĩnh cấm quân (Cẩm y vệ).",
            "full": [
                  "Quý gia chủ trước đây là thuộc hạ thân tín theo Thừa Nguyên đế từ thuở thiếu thời, cùng ngài trải qua nhiều năm tháng chinh chiến, vào sinh ra tử, là một trong những người được Tân đế tin tưởng tuyệt đối. Sau khi nghĩa quân đại thắng, Thời Trấn Vũ đăng cơ xưng đế, Quý gia cũng theo đó mà bước lên hàng danh gia vọng tộc. Nhờ công lao cùng mối quan hệ thân tín với quân vương, gia chủ lĩnh trọng trách trông coi hoàng thành, thống lĩnh cấm quân, đảm bảo an nguy nơi cung cấm.",
                  "Chức vụ này tuy không trực tiếp nắm quyền điều binh ngoài biên ải, song lại giữ vị trí trọng yếu trong việc bảo vệ hoàng thất và kinh thành. Quý gia bởi vậy có chỗ đứng đặc biệt trong hàng ngũ võ tướng, tiếng nói cũng có trọng lượng nhất định nơi triều chính."
            ]
      },
      {
            "id": 4,
            "name": "Tô gia",
            "tag": "Ân sủng hậu cung · Tân quý",
            "summary": "Xuất thân tiện tịch, từng là thị vệ phủ tướng quân. Nhờ Đoan Quý nghi liều mình cứu giá mà được xóa tiện tịch, thăng tiến dần.",
            "full": [
                  "Tô gia vốn xuất thân tiện tịch, gia thế tầm thường, nhiều đời không có người làm quan, cũng chẳng có danh vọng đáng kể trong giới thế tộc. Gia chủ thuở trước từng là thị vệ trong phủ tướng quân của Thời gia, ngày ngày theo hầu bên cạnh, nhờ vậy mà có cơ hội tiếp xúc với những nhân vật trọng yếu trong quân doanh. Sau này, nữ nhi trong nhà được Thừa Nguyên đế thu nhận làm thiếp, thân phận cả gia tộc mới dần được nâng đỡ, tiện tịch cũng theo đó mà được xóa bỏ, từ thân phận thấp kém bước vào hàng lương dân.",
                  "Đến khi binh biến nổ ra, gia chủ theo bước nghĩa quân tòng quân chinh chiến, mong lập chút công danh để đổi lấy cơ nghiệp cho gia tộc. Đặc biệt, Đoan Quý nhân từng có một lần liều mình cứu Thừa Nguyên đế thoát khỏi hiểm cảnh, ân tình ấy được quân vương ghi nhớ. Nhờ vậy, Tô gia nhiều lần được cất nhắc, gia chủ cũng từng bước thăng quan tiến chức, dần tạo dựng chỗ đứng trong triều. Tuy chưa thể sánh với những thế gia có căn cơ trăm năm, song nhờ sự nâng đỡ của quân vương cùng ân sủng nơi hậu cung, Tô gia đã có được cơ hội đổi vận, địa vị cũng không còn như thuở hàn vi."
            ]
      },
      {
            "id": 5,
            "name": "Nghiêm gia",
            "tag": "Thư hương vọng tộc · Sa sút",
            "summary": "Thế gia lâu đời giữ lập trường trung lập khi binh biến nên không được luận công; gửi nữ nhi nhập cung mong giữ thể diện trăm năm.",
            "full": [
                  "Nghiêm gia, từng thuộc hàng thế gia vọng tộc dưới triều Hách Hòa, căn cơ vững chắc, gốc rễ thư hương cắm sâu trăm năm. Gia tộc nhiều đời lấy việc học hành, khoa cử làm nghiệp, trong giới sĩ lâm có danh vọng nhất định. Tuy nhiên, Nghiêm gia trước nay vẫn giữ lập trường chính trị trung lập, không tùy tiện ngả theo bất kỳ phe phái hay thế lực nào, chỉ mong bảo toàn gia nghiệp qua những lần thời cuộc biến động.",
                  "Khi binh biến diễn ra, gia tộc cũng đứng ngoài cuộc tranh đấu giữa hai triều, không trực tiếp tham gia phò tá bất kỳ bên nào. Đến khi Đại Hòa khai quốc, Nghiêm thị thức thời quy thuận tân triều, song bởi không có công trạng khai quốc nên chẳng được luận công ban thưởng, địa vị cũng không thể sánh với những gia tộc từng theo Thừa Nguyên đế chinh chiến. Thêm vào đó, nam đinh trong nhà chưa có ai gánh vác vị trí trọng yếu trên quan trường, thế gia thanh quý lẫy lừng một thời cứ thế lặng lẽ rơi vào cảnh sa sút. Đứng trước nguy cơ gia nghiệp suy vi, Nghiêm gia đành gửi gắm nữ nhi nhập cung vi phi, mong mượn ân sủng của quân vương tìm chỗ dựa cho gia tộc, đồng thời giữ lại thể diện trăm năm của sĩ tộc thời trước."
            ]
      },
      {
            "id": 6,
            "name": "Vệ gia",
            "tag": "Khoa bảng · Thanh quý",
            "summary": "Gia chủ đỗ Trạng nguyên năm Thừa Nguyên thứ 3 nhưng vì triều đình trọng võ nên khó tìm chỗ đứng tương xứng trên quan trường.",
            "full": [
                  "Vệ gia có gia phong thanh chính, nhiều đời trọng văn, lấy việc đèn sách và khoa cử làm nền tảng lập thân. Gia chủ từng đỗ Trạng nguyên vào năm Thừa Nguyên thứ ba, một thời vang danh khắp khoa trường, được giới sĩ phu đặt nhiều kỳ vọng, lọt vào mắt xanh của Tín Vương. Tuy nhiên, Thừa Nguyên đế vốn trọng võ hơn văn, triều đình sau khi khai quốc cũng đặt trọng tâm vào việc củng cố binh quyền, bình định các vùng đất mới thu phục. Bởi vậy, những văn thần xuất thân khoa bảng như Vệ gia chủ tuy có tài học và danh vọng, song vẫn khó tìm được chỗ đứng tương xứng trong hàng ngũ bá quan.",
                  "Vệ gia tuy không thiếu thanh danh trong giới văn sĩ, nhưng thế lực chính trị lại chẳng mấy nổi bật, cũng không có căn cơ quân sự hay mối quan hệ thân tín với quân vương để làm chỗ dựa. Nữ nhi trong nhà dù đã nhập cung, song không được quân vương đặc biệt sủng ái, bởi vậy cũng chẳng thể mượn ân sủng hậu cung để nâng đỡ gia tộc. So với những thế tộc nắm giữ trọng quyền trong triều, Vệ gia vẫn thuộc hàng thanh quý hữu danh, có học thức và gia phong nhưng thiếu thế lực thực tế, địa vị tương đối khiêm nhường."
            ]
      },
      {
            "id": 7,
            "name": "Yến gia",
            "tag": "Danh môn tiền triều · Văn",
            "summary": "Thông gia Cao gia, mạng lưới môn sinh trải rộng. Sớm quy thuận tân triều nhưng nay phải dè dặt sau biến cố của Yến Hữu Chiêu nghi.",
            "full": [
                  "Yến gia là danh môn vọng tộc có gốc gác lâu đời từ thời Phủ Hách, nhiều đời đỗ đạt, làm quan, danh vọng cao trong giới văn sĩ. Gia tộc có mạng lưới môn sinh trải rộng khắp thiên hạ, không ít người giữ chức vụ tại các địa phương và trung ương, tạo thành thế lực không nhỏ trong hàng ngũ văn thần. Yến gia cùng Cao gia, cũng là thế tộc được Phủ Hách đế trọng dụng, kết mối thông gia, khiến căn cơ gia tộc càng thêm vững chắc, thanh danh và ảnh hưởng đều vượt xa những sĩ tộc thông thường.",
                  "Khi Thuấn Nguyên đế khởi binh, càn khôn vần vũ, Yến gia sớm nhận định thời thế, chủ động quy thuận tân triều, nhờ đó tránh được cảnh bị cuốn vào cuộc tranh đấu giữa hai triều. Dẫu không có công trạng khai quốc, gia tộc vẫn được Đại Hòa dung nạp, bảo toàn gia nghiệp, giữ lại phần lớn môn sinh và quan hệ vốn có, duy trì tiếng nói nhất định trong giới văn thần. Tuy nhiên, kể từ khi Yến Hữu Chiêu nghi thất thế, lại xảy ra tranh chấp khiến Chiêu Tả Nga Anh sảy thai, Yến gia ít nhiều chịu ảnh hưởng. Dẫu chưa đến mức bị truy cứu hay liên lụy sâu rộng, gia tộc cũng buộc phải dè dặt hơn trong mọi hành xử, tránh để chuyện hậu cung ảnh hưởng đến căn cơ đã gây dựng nhiều đời."
            ]
      },
      {
            "id": 8,
            "name": "Tưởng gia",
            "tag": "Kinh thương · Chuyển mình sĩ tộc",
            "summary": "Tài phú đếm bằng cân; trưởng tử đỗ Bảng nhãn cùng năm với gia chủ Vệ gia, được triều đình bồi dưỡng.",
            "full": [
                  "Tưởng gia có gốc gác kinh thương lâu đời, nhiều thế hệ lấy việc buôn bán, tích lũy tài sản làm nghiệp, gia sản đồ sộ, cửa hiệu và thương lộ trải rộng nhiều nơi. Tuy giàu có bậc nhất trong giới thương nhân, song bởi xuất thân không thuộc hàng sĩ tộc, địa vị trong xã hội trước nay vẫn có phần hạn chế, khó bước chân vào chốn quan trường. Mãi đến khi trưởng tử trong nhà tham gia khoa cử, giành được vị trí Bảng nhãn trong kỳ thi mùa xuân, Tưởng gia mới dần có cơ hội chuyển mình, từ một thương hộ giàu sang bước vào hàng sĩ tộc.",
                  "Trưởng tử văn tài xuất chúng, được xem là bậc kỳ tài mới nổi, sớm lọt vào mắt xanh của Tín Vương, được đề bạt, triều đình trọng dụng và dốc sức bồi dưỡng thành trụ cột cho những năm tháng về sau. Tuy Thừa Nguyên đế vốn không quá coi trọng văn thần, song Tưởng gia lại có tài lực hùng hậu, sở hữu nguồn của cải đủ sức hỗ trợ triều đình trong nhiều phương diện. Bởi vậy, so với những sĩ tộc chỉ có danh vọng khoa bảng, Tưởng gia vẫn nhận được sự ưu ái nhất định từ quân vương. Gia tộc vừa có tiền tài làm nền tảng, vừa bắt đầu có danh phận trong giới quan lại, thế lực ngày một mở rộng. Dẫu căn cơ sĩ tộc chưa sâu, tài phú đếm bằng cân, chỗ đứng trong giới kinh thương lại vững chắc khó bề lay động, người trong thương giới vừa kính vừa dè chừng."
            ]
      },
      {
            "id": 9,
            "name": "Hiển gia",
            "tag": "Võ tộc mới nổi",
            "summary": "Gia chủ là tướng tiên phong trung thành qua binh biến, không lập đại công nhưng được ghi nhận tận tụy và cất nhắc dần.",
            "full": [
                  "Hiển gia là võ tộc mới nổi dưới triều Đại Hòa, gia chủ thuở trước từng giữ chức tướng tiên phong, theo Thừa Nguyên đế tham chiến suốt những năm tháng binh biến, nhiều phen xông pha nơi tiền tuyến, vào sinh ra tử giữa chiến trường. Tuy không lập được chiến công hiển hách hay có thành tích vang danh sử sách, ông vẫn là thuộc hạ trung thành, tận tâm tận lực phò tá quân vương, chưa từng có ý phản trắc hay thoái lui trước hiểm cảnh.",
                  "Đến ngày Tân đế đăng cơ, triều đình luận công ban thưởng, Hiển gia chủ tuy không có đại công để được phong thưởng trọng hậu, song những năm tháng tận tụy nơi sa trường cũng được ghi nhận. Nhờ vậy, ông từng bước được cất nhắc, thăng quan tiến chức, dần có được phẩm hàm và chỗ đứng trong hàng ngũ võ quan. So với những khai quốc thế tộc đã có căn cơ từ trước, Hiển gia vẫn còn non trẻ, danh vọng và thế lực đều chưa thể sánh bằng. Tuy nhiên, gia tộc có lợi thế là xuất thân từ quân ngũ, lại có mối quan hệ với những tướng lĩnh từng cùng nhau chinh chiến, tương lai vẫn còn nhiều cơ hội."
            ]
      },
      {
            "id": 10,
            "name": "Hoài gia",
            "tag": "Dị tính vương · Khai quốc ân nghĩa",
            "summary": "Võ tộc danh giá bị triều Phủ Hách vu oan diệt môn; út tử thoát nạn nhờ Thời gia. Được Tân đế minh oan và phong Phúc Sơn Quận vương.",
            "full": [
                  "Hoài gia vốn là võ tộc danh giá dưới triều Phủ Hách, nhiều đời nối nghiệp binh gia, từng có công trấn thủ biên cương, danh tiếng lẫy lừng trong hàng ngũ võ tướng. Cựu gia chủ Hoài Lịch thuở ấy sớm nhìn thấu sự mục ruỗng của triều đình, trong lòng bất mãn, không cam chịu cảnh bá tánh lầm than, bèn dấy quân khởi nghĩa, mong xoay chuyển thời cuộc. Đáng tiếc, đại nghiệp chưa thành đã gặp thất bại, Hoài gia bị triều đình bắt giữ, cả tộc bị đưa vào kinh Phủ Hách làm con tin, từ đó chịu cảnh giam cầm, mất hết tự do. Về sau, Hoàng đế Phủ Hách còn vin vào tội danh vô căn cứ, vu oan Hoài gia mưu phản, hạ lệnh tru diệt, khiến cả gia tộc chịu cảnh thảm sát. May thay, út tử Hoài gia khi ấy không bị đưa vào kinh, đổi tên thay họ, mai danh ẩn tích được đưa đến nương nhờ nhà môn sinh của phụ thân là Thời gia nhờ vậy thoát khỏi kiếp nạn.",
                  "Nhiều năm sau, Thời Trấn Vũ kế thừa chí hướng của sư phụ, tiếp tục phất cờ khởi nghĩa, cuối cùng bình định thiên hạ, lập nên triều Đại Hòa. Sau khi đăng cơ, ngài không chỉ minh oan, khôi phục dòng họ Hoài mà còn trả lại thanh danh trong sạch cho những người đã khuất. Gia chủ Hoài gia đương thời là Hoài Tín Phương được sắc phong Phúc Sơn Quận vương, trở thành vị vương gia khác họ đầu tiên dưới triều Đại Hòa, hưởng tước vị đặc biệt mà hiếm thần tử nào có được. Trải qua đại nạn diệt môn, Hoài gia càng thêm trung thành, một lòng với Tân đế, cũng được Hoàng đế hết mực tín nhiệm, xem như thân tộc mà đối đãi."
            ]
      }
];

    const STIPENDS = [
      { grp: 'Hoàng thất', rank: '—', title: 'Hoàng thái tử / Hoàng Thái hậu', hb: '4.500', hk: '150' },
      { grp: 'Hoàng thất', rank: 'Chính 1', title: 'Thân vương', hb: '3.600', hk: '115' },
      { grp: 'Hoàng thất', rank: 'Tòng 1', title: 'Tự vương / Quận vương', hb: '3.000', hk: '95' },
      { grp: 'Hoàng thất', rank: 'Tòng 1', title: 'Quốc công', hb: '2.500', hk: '80' },
      { grp: 'Hoàng thất', rank: 'Chính 2', title: 'Quận công', hb: '2.000', hk: '65' },
      { grp: 'Hoàng thất', rank: 'Chính 1', title: 'Đại Trưởng Công chúa', hb: '3.200', hk: '100' },
      { grp: 'Hoàng thất', rank: 'Chính 1', title: 'Trưởng Công chúa', hb: '2.800', hk: '90' },
      { grp: 'Hoàng thất', rank: 'Chính 1', title: 'Công chúa', hb: '2.400', hk: '75' },
      { grp: 'Hoàng thất', rank: 'Tòng 1', title: 'Quận chúa', hb: '1.900', hk: '60' },
      { grp: 'Hoàng thất', rank: 'Chính 2', title: 'Huyện chúa', hb: '1.500', hk: '48' },
      { grp: 'Đông cung / Hậu viện', rank: 'Thượng phẩm', title: 'Hoàng thái tử phi', hb: '2.800', hk: '90' },
      { grp: 'Đông cung / Hậu viện', rank: 'Chính 1', title: 'Phi (Hậu viện)', hb: '2.200', hk: '70' },
      { grp: 'Đông cung / Hậu viện', rank: 'Chính 3', title: 'Lương đệ (Đông cung)', hb: '1.150', hk: '35' },
      { grp: 'Đông cung / Hậu viện', rank: 'Chính 4', title: 'Lương viên / Lương đệ (HV)', hb: '800', hk: '23' },
      { grp: 'Đông cung / Hậu viện', rank: 'Chính 5', title: 'Thừa huy / Nhụ nhân', hb: '560', hk: '15' },
      { grp: 'Đông cung / Hậu viện', rank: 'Chính 7', title: 'Chiêu huấn', hb: '290', hk: '6' },
      { grp: 'Đông cung / Hậu viện', rank: 'Chính 9', title: 'Phụng nghi / Dắng thiếp', hb: '160', hk: '2' },
      { grp: 'Hậu cung', rank: '—', title: 'Hoàng hậu', hb: '3.600', hk: '115' },
      { grp: 'Hậu cung', rank: 'Thượng phẩm', title: 'Hoàng Quý phi', hb: '2.800', hk: '90' },
      { grp: 'Hậu cung', rank: 'Chính 1', title: 'Tả / Hữu Chiêu nghi', hb: '2.200', hk: '70' },
      { grp: 'Hậu cung', rank: 'Tòng 1', title: 'Tả / Hữu Nga anh', hb: '1.900', hk: '60' },
      { grp: 'Hậu cung', rank: 'Chính 2', title: 'Quý nghi', hb: '1.600', hk: '50' },
      { grp: 'Hậu cung', rank: 'Tòng 2', title: 'Quý tần', hb: '1.350', hk: '42' },
      { grp: 'Hậu cung', rank: 'Chính 3', title: 'Quý nhân', hb: '1.150', hk: '35' },
      { grp: 'Hậu cung', rank: 'Tòng 3', title: 'Quý hoa', hb: '950', hk: '28' },
      { grp: 'Hậu cung', rank: 'Chính 4', title: 'Tu nghi', hb: '800', hk: '23' },
      { grp: 'Hậu cung', rank: 'Tòng 4', title: 'Tu hoa', hb: '680', hk: '19' },
      { grp: 'Hậu cung', rank: 'Chính 5', title: 'Sung nghi', hb: '560', hk: '15' },
      { grp: 'Hậu cung', rank: 'Tòng 5', title: 'Sung hoa', hb: '470', hk: '12' },
      { grp: 'Hậu cung', rank: 'Chính 6', title: 'Trinh viên', hb: '400', hk: '10' },
      { grp: 'Hậu cung', rank: 'Tòng 6', title: 'Trinh ý', hb: '340', hk: '8' },
      { grp: 'Hậu cung', rank: 'Chính 7', title: 'Minh uyển', hb: '290', hk: '6' },
      { grp: 'Hậu cung', rank: 'Tòng 7', title: 'Diễm uyển', hb: '250', hk: '5' },
      { grp: 'Hậu cung', rank: 'Chính 8', title: 'Mỹ nhân', hb: '215', hk: '4' },
      { grp: 'Hậu cung', rank: 'Tòng 8', title: 'Thải nữ', hb: '185', hk: '3' },
      { grp: 'Nữ quan / Cung nhân', rank: 'Chính 4', title: 'Thượng Cung', hb: '800', hk: '23' },
      { grp: 'Nữ quan / Cung nhân', rank: 'Chính 5', title: 'Thượng Nghi/Thực/Phục/Tẩm/Công', hb: '560', hk: '15' },
      { grp: 'Nữ quan / Cung nhân', rank: 'Chính 4', title: 'Tổng quản thái giám', hb: '560', hk: '16' },
      { grp: 'Nữ quan / Cung nhân', rank: 'Tòng 4', title: 'Phó tổng quản thái giám', hb: '476', hk: '13' },
      { grp: 'Nữ quan / Cung nhân', rank: 'Chính 5', title: 'Chưởng sự cung nữ / Lĩnh thị', hb: '392', hk: '10' },
      { grp: 'Nữ quan / Cung nhân', rank: 'Chính 6', title: 'Quản sự cung nữ / Thị hàm', hb: '280', hk: '7' },
      { grp: 'Nữ quan / Cung nhân', rank: 'Tòng 8', title: 'Cung nữ / Chấp thủ Thị hàm', hb: '130', hk: '2' },
      { grp: 'Quan viên', rank: 'Chánh 1', title: 'Quan viên Chánh nhất phẩm', hb: '2.200', hk: '70' },
      { grp: 'Quan viên', rank: 'Tòng 1', title: 'Quan viên Tòng nhất phẩm', hb: '1.900', hk: '60' },
      { grp: 'Quan viên', rank: 'Chánh 2', title: 'Quan viên Chánh nhị phẩm', hb: '1.600', hk: '50' },
      { grp: 'Quan viên', rank: 'Tòng 2', title: 'Quan viên Tòng nhị phẩm', hb: '1.350', hk: '42' },
      { grp: 'Quan viên', rank: 'Chánh 3', title: 'Quan viên Chánh tam phẩm', hb: '1.150', hk: '35' },
      { grp: 'Quan viên', rank: 'Tòng 3', title: 'Quan viên Tòng tam phẩm', hb: '950', hk: '28' },
      { grp: 'Quan viên', rank: 'Chánh 4', title: 'Quan viên Chánh tứ phẩm', hb: '800', hk: '23' },
      { grp: 'Quan viên', rank: 'Tòng 4', title: 'Quan viên Tòng tứ phẩm', hb: '680', hk: '19' },
      { grp: 'Quan viên', rank: 'Chánh 5', title: 'Quan viên Chánh ngũ phẩm', hb: '560', hk: '15' },
      { grp: 'Quan viên', rank: 'Tòng 5', title: 'Quan viên Tòng ngũ phẩm', hb: '470', hk: '12' },
      { grp: 'Quan viên', rank: 'Chánh 6', title: 'Quan viên Chánh lục phẩm', hb: '400', hk: '10' },
      { grp: 'Quan viên', rank: 'Tòng 6', title: 'Quan viên Tòng lục phẩm', hb: '340', hk: '8' },
      { grp: 'Quan viên', rank: 'Chánh 7', title: 'Quan viên Chánh thất phẩm', hb: '290', hk: '6' },
      { grp: 'Quan viên', rank: 'Tòng 7', title: 'Quan viên Tòng thất phẩm', hb: '250', hk: '5' },
      { grp: 'Quan viên', rank: 'Chánh 8', title: 'Quan viên Chánh bát phẩm', hb: '215', hk: '4' },
      { grp: 'Quan viên', rank: 'Tòng 8', title: 'Quan viên Tòng bát phẩm', hb: '185', hk: '3' },
      { grp: 'Quan viên', rank: 'Chánh 9', title: 'Quan viên Chánh cửu phẩm', hb: '160', hk: '2' },
      { grp: 'Quan viên', rank: 'Tòng 9', title: 'Quan viên Tòng cửu phẩm', hb: '140', hk: '2' }
    ];

    // Helper for pill switching
    function bindSubNav(navId, renderFn, defaultSub) {
      const nav = document.getElementById(navId);
      if (!nav) return;
      const activate = (sub) => {
        nav.querySelectorAll('.sub-pill').forEach(b => b.classList.toggle('active', b.dataset.sub === sub));
        renderFn(sub);
        if (window.lucide) lucide.createIcons();
      };
      nav.querySelectorAll('.sub-pill').forEach(btn => btn.addEventListener('click', () => activate(btn.dataset.sub)));
      activate(defaultSub);
    }

    // ==================== RENDER: HẬU CUNG ====================
    function renderHarem(sub) {
      const el = document.getElementById('harem-content');
      if (sub === 'ranks') {
        el.innerHTML = `
          <div class="paper-card overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-sm border-collapse">
              <thead class="bg-pine text-silk-light">
                <tr>
                  <th class="px-4 py-3 font-semibold">Bậc / Hàm</th>
                  <th class="px-4 py-3 font-semibold">Phẩm trật</th>
                  <th class="px-4 py-3 font-semibold">Phẩm vị</th>
                  <th class="px-4 py-3 font-semibold">Giới hạn</th>
                  <th class="px-4 py-3 font-semibold">Niên bổng (HB / HK)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-ink/10">
                ${HAREM_RANKS.map(r => `
                  <tr class="hover:bg-paper">
                    <td class="px-4 py-3 font-bold text-pine whitespace-nowrap">${r.tier}</td>
                    <td class="px-4 py-3 text-ink-muted whitespace-nowrap">${r.grade}</td>
                    <td class="px-4 py-3">${r.titles}</td>
                    <td class="px-4 py-3 whitespace-nowrap">${r.cap}</td>
                    <td class="px-4 py-3 text-xs font-medium text-seal">${r.annual}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <p class="mt-3 text-xs text-ink-muted">Lưu ý: Tuyển tú sơ phong cao nhất hàm Cửu tần; liên hôn / hòa thân cao nhất hàm Tam tần. Phong hiệu 1 chữ (Cửu tần+), 2 chữ (Phu nhân+).</p>`;
      } else if (sub === 'rules') {
        el.innerHTML = `
          <div class="grid gap-5 md:grid-cols-2">
            <div class="paper-card p-6 space-y-2.5 border-t-4 border-t-pine">
              <h4 class="font-serif-title text-lg font-bold text-ink">Hành lễ &amp; Nghi trượng</h4>
              <ul class="space-y-1.5 text-sm text-ink/85">
                <li>• <strong>4 bậc hành lễ:</strong> Thượng ấp lễ (45°), Trung ấp lễ (30°), Hạ ấp lễ (15°), Đại lễ (quỳ).</li>
                <li>• <strong>Thỉnh an định kỳ:</strong> Mồng 1 thỉnh an Hoàng hậu; ngày 15 thỉnh an Hoàng Thái hậu.</li>
                <li>• <strong>Ấn lệnh:</strong> Phượng ấn, Loan ấn, Cung ấn, Ngọc ấn.</li>
                <li>• <strong>Phương tiện:</strong> Nghi giá (18–20 người), Ngự/Phượng liễn (14), Nghi dư (10), Nghi trượng (8), Địch dư (6), kiệu 4 khi mang thai.</li>
              </ul>
            </div>
            <div class="paper-card p-6 space-y-2.5 border-t-4 border-t-seal">
              <h4 class="font-serif-title text-lg font-bold text-ink">Tỉ lệ hoài thai &amp; Sinh hạ</h4>
              <ul class="space-y-1.5 text-sm text-ink/85">
                <li>• <strong>Hoài thai:</strong> Triệu hạnh (4–6), tự đến giữ lại (5–5), tranh tẩm thành công (6–4).</li>
                <li>• <strong>Giới tính (Nam / Nữ / Song):</strong> Phượng ấn (4/4/2), Loan ấn (4/5/1), Ngọc ấn &amp; Cung ấn (3/6/1), Không giữ ấn (2/8/0; tranh tẩm +1 nam -1 nữ).</li>
                <li>• <strong>Tỉ lệ song thai:</strong> Song long phụng (1), Song long (2), Song phụng (7).</li>
              </ul>
            </div>
          </div>`;
      } else if (sub === 'bureaus') {
        el.innerHTML = `
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            ${HAREM_BUREAUS.map(b => `
              <div class="paper-card p-5 space-y-2 border-l-4 border-l-silk-gold">
                <h4 class="font-serif-title text-base font-bold text-pine">${b.name}</h4>
                <div class="text-xs font-semibold text-seal">${b.dept}</div>
                <p class="text-xs leading-relaxed text-ink-muted">${b.note}</p>
              </div>`).join('')}
          </div>
          <div class="mt-5 paper-card p-5 grid gap-4 md:grid-cols-3 text-xs leading-relaxed">
            <div><strong class="text-pine">Nữ quan:</strong> Thượng Cung (C4), Thượng Nghi/Phục/Thực/Tẩm/Công (C5), Chưởng sự (C6), Điển sự (C7), Chấp sự (C8).</div>
            <div><strong class="text-pine">Thái giám:</strong> Tổng quản (C4), Phó tổng quản (T4, 2–3 người), Cung điện giám chính Lĩnh thị (C5), Thị hàm (C6), Chấp thủ Thị hàm (T8).</div>
            <div><strong class="text-pine">Cung nữ:</strong> Chưởng sự (C5), Quản sự (C6), Cung nữ (T8).</div>
          </div>`;
      } else {
        el.innerHTML = `
          <div class="grid gap-4 md:grid-cols-2">
            ${HAREM_BIOS.map(p => `
              <article class="paper-card p-5 space-y-2 border-t-2 border-t-pine/60">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h4 class="font-serif-title text-base font-bold text-ink">${p.name}</h4>
                  <span class="bg-paper-slip px-2 py-0.5 text-[11px] font-semibold text-pine">${p.role} · ${p.age}</span>
                </div>
                <p class="text-xs leading-6 text-ink/85">${p.text}</p>
                ${Array.isArray(p.full) && p.full.length ? `
                  <details class="group pt-2 border-t border-pine/15">
                    <summary class="cursor-pointer select-none text-[11px] font-semibold text-pine hover:text-seal transition-colors flex items-center gap-1.5">
                      <span>Đọc kịch bản đầy đủ</span>
                      <span class="text-[10px] transition-transform group-open:rotate-180">▼</span>
                    </summary>
                    <div class="mt-2.5 space-y-2 text-xs leading-6 text-ink/85">
                      ${p.full.map(para => `<p>${para}</p>`).join('')}
                    </div>
                  </details>` : ''}
              </article>`).join('')}
          </div>`;
      }
    }

    // ==================== RENDER: TRIỀU ĐÌNH & LUẬT ====================
    // ==================== DỮ LIỆU OC QUAN VIÊN (ĐỒNG BỘ TỪ BẢNG OC QUAN VIÊN) ====================
    const OC_FAMILY_OFFICIALS = [{"group": "family", "tag": "KỶ GIA", "name": "Gia chủ - 58 tuổi", "rank": "Trung quân đô đốc phủ Tả đô đốc - Chính nhất phẩm", "bio": "Xuất thân võ tộc, thuở thiếu thời đã thông thạo cưỡi ngựa bắn cung, tinh tường binh pháp, từng giữ chức phó tướng dưới trướng Vương Việt. Trong những năm tháng binh biến, ông một lòng phò tá chủ soái, nhiều phen xông pha trận mạc, lập được chiến công hiển hách. Đến ngày Đại Hòa khai quốc, luận công ban thưởng, ông được bổ làm Tả đô đốc gia phong Thái Úy, đứng đầu hàng võ tướng trong triều. Tính tình cương nghị, hành sự quyết đoán, ông rất coi trọng quân kỷ và thanh danh gia tộc. Dẫu nữ nhi được phong là Hoàng hậu tôn quý, ông vẫn thường răn dạy con cháu chớ cậy thế ngoại thích mà sinh lòng kiêu mạn. Tuy nhiên, bởi binh quyền trong tay, cố cựu đông đảo, Kỷ gia khó tránh khỏi trở thành đối tượng khiến quân vương phải lưu tâm.", "title": "Định Quốc công"}, {"group": "family", "tag": "KỶ GIA", "name": "Trưởng tử - 35 tuổi", "rank": "Binh bộ Tả thị lang - Chính tam phẩm", "bio": "Là đích trưởng tử của Kỷ gia, từ nhỏ đã được phụ thân nghiêm khắc giáo dưỡng, văn võ đều có sở trường. Tuy sinh trưởng nơi võ tộc, hắn không chỉ am hiểu binh pháp mà còn thông thạo quân chế, quân tịch và việc điều phối quân nhu. Thuở Vương Việt khởi binh, hắn từng theo phụ thân phụ trách vận chuyển lương thảo, lập được một số công trạng. Sau ngày khai quốc, nhờ thực tài và kinh nghiệm quân vụ, hắn được điều vào Binh bộ, từng bước thăng đến chức Tả thị lang. So với phụ thân, hắn trầm ổn, khéo léo, biết tiến biết lui. Là huynh trưởng của Hoàng hậu, hắn hiểu rõ sự thịnh suy nơi hậu cung ít nhiều đều có thể ảnh hưởng đến tiền đồ của Kỷ thị.", "title": ""}, {"group": "family", "tag": "KỶ GIA", "name": "Thứ tử - 27 tuổi", "rank": "Cẩm y vệ Chỉ huy thiêm sự - Chính tứ phẩm", "bio": "Là thứ tử của Kỷ gia chủ, từ nhỏ đã ham thích việc nhà binh, đao thương. Bởi vậy mà tính tình phóng khoáng, chẳng mấy hứng thú với kinh sách. Trong những năm binh biến, hắn từng theo phụ thân chinh chiến, tuy chưa đủ kinh nghiệm để tự mình lĩnh binh nhưng cũng lập được chút quân công. Sau ngày Đại Hòa thành lập, hắn được bổ vào vệ quân đóng tại kinh sư, từng bước thăng đến chức Chỉ huy thiêm sự. Khác với huynh trưởng vốn giỏi đối nhân xử thế, hắn tính tình bộc trực, trọng nghĩa khí, đôi khi hành sự thiếu suy xét. Bởi xuất thân hiển hách, lại có tỷ tỷ làm Hoàng hậu, không ít người chủ động kết giao. Phụ thân thường lo ngại tính khí nóng nảy của hắn sẽ khiến gia tộc vướng vào thị phi.", "title": ""}, {"group": "family", "tag": "TỐNG GIA", "name": "Gia chủ - 68 tuổi", "rank": "Lại bộ Thượng thư - Chính nhị phẩm", "bio": "Thuở thiếu thời nổi danh văn tài, từng đỗ tiến sĩ dưới tiền triều, ôm chí đem sở học phụng sự thiên hạ. Song chứng kiến quan trường mục ruỗng, quyền thần kết đảng, ông chẳng cam lòng đồng lưu hợp ô, bèn cáo quan về quê mở lớp dạy học. Khi Vương Việt khởi binh, nhận thấy đôi bên cùng chung chí lớn, ông rời chốn điền viên, đem sở học phò tá nghĩa quân, góp sức chiêu nạp nhân tài và ổn định những vùng đất mới thu phục. Đến ngày Đại Hòa khai quốc, ông được bổ làm Lại bộ Thượng thư gia hàm Thái Phó. Tuổi đã cao, ông không còn quá tha thiết với công danh, chỉ mong giữ vững gia phong. Chương Hữu Nga Anh là nữ nhi muộn màng, cũng là người được ông hết mực yêu thương.", "title": "Anh Quốc công"}, {"group": "family", "tag": "TỐNG GIA", "name": "Trưởng tử - 43 tuổi", "rank": "Ngự sử đài Tả thiêm đô ngự sử - Chính tứ phẩm", "bio": "Sinh trưởng trong nếp nhà thư hương, từ nhỏ đã theo phụ thân học kinh sử, am hiểu lễ pháp, sớm bộc lộ tư chất hơn người. Thuở tiền triều còn tồn tại, hắn từng đỗ đạt, có chút danh vọng trong giới sĩ phu. Khi phụ thân quyết định phò tá Vương Việt, hắn cũng theo nghĩa quân, phụ trách văn thư và giúp chỉnh đốn kỷ cương tại những vùng đất vừa được bình định. Sau ngày Đại Hòa khai quốc, nhờ tính tình ngay thẳng, thông hiểu luật lệ, hắn được bổ vào Ngự sử đài, từng bước thăng đến chức Tả thiêm đô ngự sử. Đối với muội muội nơi hậu cung, hắn hết lòng thương yêu, song luôn giữ chừng mực, không muốn thanh danh của Tống gia bị tổn hại bởi những cuộc tranh đấu cung đình.", "title": ""}, {"group": "family", "tag": "QUÝ GIA", "name": "Gia chủ - 52 tuổi", "rank": "Đô đốc Thiêm sự kiêm Cẩm y vệ Chưởng vệ sự - Chính nhị phẩm", "bio": "Thuở thiếu thời đã theo Vương Việt, cùng ngài trải qua những năm tháng gian truân, nhiều phen vào sinh ra tử. Khi Vương Việt còn chưa hiển đạt, ông đã một lòng trung thành, chưa từng vì lợi lộc mà sinh ý đổi chủ. Trong thời kỳ binh biến, ông thường được giao những trọng trách liên quan đến an nguy của chủ soái, bởi vậy càng được Vương Việt tin tưởng. Sau ngày Đại Hòa khai quốc, ông được bổ làm Đô đốc thiêm sự, kiêm lĩnh Cẩm y vệ Chưởng vệ sự, phụng mệnh bảo vệ quân vương, tuần sát và xử lý những công việc cơ mật. Tính tình kín đáo, hỷ nộ chẳng dễ biểu lộ, ông hiếm khi kết giao với triều thần ngoài công vụ. Dẫu muội muội Tả Nga Anh được sủng ái, ông vẫn lấy lòng trung với Hoàng đế làm căn bản.", "title": "Định Bắc Hầu"}, {"group": "family", "tag": "QUÝ GIA", "name": "Trưởng tử - 29 tuổi", "rank": "Phủ quân tiền vệ Chỉ huy thiêm sự - Chính tứ phẩm", "bio": "Là trưởng tử của Quý gia chủ, từ nhỏ đã được phụ thân đích thân chỉ dạy võ nghệ và quân kỷ. Những năm Vương Việt chinh chiến, hắn từng theo quân, làm việc dưới trướng các tướng lĩnh thân tín, nhờ đó sớm quen với đời sống quân ngũ. Sau khi Đại Hòa thành lập, hắn được tuyển vào Phủ quân tiền vệ, trải qua nhiều lần khảo xét mới thăng đến chức Chỉ huy thiêm sự. Hắn tính tình trầm mặc, hành sự nghiêm cẩn, đối với quân lệnh chưa từng dám khinh suất. Tuy phụ thân giữ trọng quyền nơi Cẩm y vệ, hắn ít khi mượn danh gia thế để cầu tiến thân. Trong lòng hắn luôn mong một ngày được tự mình lĩnh binh, lập nên công trạng ngoài biên ải.", "title": ""}, {"group": "family", "tag": "TÔ GIA", "name": "Gia chủ - 35 tuổi", "rank": "Binh bộ Hữu Thị Lang - Chính tứ phẩm", "bio": "Vốn sinh trưởng trong nhà tiện tịch, thuở thiếu thời đã được đưa vào phủ tướng quân làm việc, về sau nhờ võ nghệ khá mà trở thành thị vệ theo hầu Vương Việt. Sau khi nữ nhi được Vương Việt thu nhận làm thiếp, Tô gia mới dần thoát khỏi tiện tịch. Đến thời kỳ binh biến, ông theo nghĩa quân chinh chiến, tích lũy được một số quân công. Đặc biệt, nhờ việc Đoan Quý nhân từng liều mình cứu Vương Việt khỏi hiểm cảnh, ông càng được quân vương chiếu cố, nhiều lần cất nhắc, cuối cùng giữ chức Binh bộ Hữu Thị Lang. Từng nếm trải đủ sự khinh miệt của thế nhân, ông rất coi trọng địa vị hiện tại, luôn mong con cháu Tô gia có thể đường đường chính chính bước vào hàng quan lại.", "title": ""}, {"group": "family", "tag": "TÔ GIA", "name": "Bào đệ gia chủ - 30 tuổi", "rank": "Binh bộ Xa giá thanh lại ty Chủ sự - Chính lục phẩm", "bio": "Thuở nhỏ từng theo đại huynh sống trong phủ tướng quân, thân phận thấp kém, thường phải nhìn sắc mặt người khác mà hành sự. Mãi đến khi Tô gia được xóa bỏ tiện tịch, hắn mới có cơ hội theo thầy học chữ, tiếp xúc với kinh sách và lễ nghi. Tuy không có thiên tư xuất chúng, hắn lại rất chịu khó. Những năm binh biến, hắn từng theo đại huynh phụ trách một số công việc liên quan đến quân mã và vận chuyển. Sau ngày Đại Hòa khai quốc, nhờ kinh nghiệm tích lũy cùng sự tiến cử của đại huynh và cháu gái, hắn được bổ vào Xa giá thanh lại ty thuộc Binh bộ. Hiểu rõ cơ hội hôm nay phần nhiều nhờ ân tình của đại huynh, hắn âm thầm mong muốn tự mình gây dựng công danh, để Tô gia không mãi mang tiếng nhờ nữ nhi mà hiển quý.", "title": ""}, {"group": "family", "tag": "NGHIÊM GIA", "name": "Gia chủ - 57 tuổi", "rank": "Lễ bộ Từ tế thanh lại ty Lang trung - Chính ngũ phẩm", "bio": "Xuất thân danh môn thư hương dưới tiền triều, thuở thiếu thời từng đỗ đạt, bước chân vào quan trường, lấy việc giữ gìn lễ giáo và thanh danh tổ nghiệp làm trọng. Tuy có học vấn, ông lại không giỏi đối nhân xử thế, trước nay chẳng muốn cuốn mình vào những cuộc tranh quyền đoạt lợi. Khi binh biến nổ ra, ông cáo bệnh lui về, khép cửa giữ mình, không trực tiếp phò tá bất kỳ bên nào. Đến ngày Đại Hòa khai quốc, nhờ vốn hiểu biết về lễ chế cùng kinh nghiệm làm quan thuở trước, ông được lưu dụng tại Lễ bộ, giữ chức Lang trung thuộc Từ tế thanh lại ty. Tuy vẫn mang phẩm hàm ngũ phẩm, ông không được quân vương đặc biệt trọng dụng, môn sinh cố cựu cũng ngày một thưa thớt. Trước cảnh gia đạo suy vi, ông đành gửi gắm hy vọng vào nữ nhi nơi hậu cung.", "title": ""}, {"group": "family", "tag": "NGHIÊM GIA", "name": "Trưởng tử - 34 tuổi", "rank": "Đại lý tự Tả tự Tự phó - Tòng lục phẩm", "bio": "Là đích trưởng tử của Nghiêm gia, từ nhỏ đã được trưởng bối đặt nhiều kỳ vọng, mong hắn có thể kế thừa thanh danh của tổ tiên. Tuy chẳng có văn tài xuất chúng, hắn lại có tính kiên nhẫn, cẩn trọng, thông hiểu lễ pháp. Sau nhiều năm đèn sách, hắn mới có được công danh khoa bảng. Khi Đại Hòa thành lập, hắn được tuyển bổ vào Đại lý tự, trải qua một thời gian làm việc mới giữ chức Tự phó, phụ trách xem xét lời khai, đối chiếu luật lệ và dự thảo kết luận phúc thẩm hình án. Hắn tính tình ôn hòa, hành sự có phần bảo thủ, chẳng giỏi quyết đoán trước những việc hệ trọng. Tuy có lòng chấn hưng gia nghiệp, hắn lại thiếu bản lĩnh để tranh quyền cùng những thế tộc lớn, bởi vậy vẫn chưa thể trở thành chỗ dựa vững chắc cho Nghiêm thị. So với đệ đệ là thư stwr của hắn, hắn lại chẳng mấy xuất chúng bằng, thường bị đem ra so sánh.", "title": ""}, {"group": "family", "tag": "NGHIÊM GIA", "name": "Thứ tử - 26 tuổi", "rank": "Hình bộ Chủ sự - Chính lục phẩm", "bio": "Là thứ tử của Nghiêm gia chủ, thuở nhỏ sinh trưởng trong cảnh phú quý, từng có phần ham chơi, chẳng mấy chuyên tâm đèn sách. Đến khi tiền triều sụp đổ, gia nghiệp ngày một sa sút, những người từng thân thiết cũng dần xa lánh, hắn mới hiểu được nỗi gian truân của việc duy trì cơ nghiệp tổ tiên. Nhờ sự nghiêm khắc của phụ thân cùng việc được danh sư chỉ dạy, hắn dần chuyên tâm học hành, về sau được tuyển bổ vào Hình bộ, giữ chức Chủ sự, phụ trách văn thư và hồ sơ hình án. So với huynh trưởng vốn ôn hòa, hắn có phần hiếu thắng, rất coi trọng thể diện gia tộc, chẳng cam lòng nhìn Nghiêm thị bị các tân quý vượt mặt. Tuy tài cán chỉ ở mức trung bình, hắn lại có lòng cầu tiến, thường tìm cách kết giao với đồng liêu. Thân là thứ tử lại xuất chúng hơn đích tử, điều này khiến cha hắn không khỏi đau đầu.", "title": ""}, {"group": "family", "tag": "VỆ GIA", "name": "Gia chủ - 37 tuổi", "rank": "Hàn lâm viện Học sĩ - Chính ngũ phẩm", "bio": "Sinh trưởng trong gia đình nhiều đời trọng văn, từ nhỏ đã nổi danh thông tuệ, tinh thông kinh sử, văn chương xuất chúng. Sau nhiều năm đèn sách, ông tham gia khoa cử dưới triều Đại Hòa, nhất cử đoạt khôi, trở thành Trạng nguyên được giới sĩ lâm hết mực ca tụng. Nhờ tài học uyên thâm, ông được tuyển vào Hàn lâm viện làm chức Thị giảng. Trải qua mấy năm phấn đấu không ngừng đã thăng lên Hàn Lâm viện Học sĩ được giao tổng tài biên soạn quốc sử vẫn tham gia công tác giảng giải kinh điển tại Quốc tử. Tuy có thanh danh trong thiên hạ, song Vương Việt vốn trọng võ hơn văn, ông vẫn chưa có cơ hội tham dự sâu vào việc hoạch định quốc chính. Nữ nhi trong nhà tuy đã nhập cung nhưng chẳng được đặc biệt sủng ái.", "title": ""}, {"group": "family", "tag": "VỆ GIA", "name": "Bào đệ - 29 tuổi", "rank": "Ngự sử đài Kinh lịch - Chính lục phẩm", "bio": "Là bào đệ của Vệ gia chủ, thuở nhỏ cùng huynh trưởng theo học kinh sử, tuy văn tài không sánh bằng nhưng lại nổi danh cương trực, am hiểu lễ pháp và có trí nhớ hơn người. Sau khi đỗ đạt, hắn được tuyển bổ vào Ngự sử đài, về sau giữ chức Kinh lịch, phụ trách quản lý văn thư, hồ sơ giám sát và các công vụ liên quan. Tính tình nghiêm cẩn, không dễ bị lợi lộc lay động, hắn thường đặc biệt lưu tâm đến những sai sót trong hồ sơ đàn hặc. Tuy không trực tiếp nắm quyền đàn hặc như các ngự sử, hắn lại thông hiểu nhiều sự việc chốn quan trường nhờ công việc thường ngày. Hắn có hoài bão chỉnh đốn kỷ cương triều chính, song bởi tính tình quá mức ngay thẳng, lại chẳng có thế lực chống lưng, đường quan lộ vẫn còn nhiều trắc trở. Vương Việt trọng võ, trong khi Vương Tài lại là người trọng văn sĩ, bởi vậy dần dần ông cũng có ý nương nhờ Vương Tài.", "title": ""}, {"group": "family", "tag": "YẾN GIA", "name": "Gia chủ - 55 tuổi", "rank": "Lễ bộ Hữu thị lang - Chính tam phẩm", "bio": "Sinh trưởng trong danh môn vọng tộc dưới tiền triều, từ nhỏ đã được giáo dưỡng theo khuôn phép sĩ tộc, sớm đỗ đạt, bước chân vào chốn quan trường. Nhờ gia thế hiển hách cùng mối thông gia với Cao thị, ông có quan hệ sâu rộng trong giới văn thần, môn sinh cố cựu trải khắp nhiều nơi. Khi Vương Việt khởi binh, nhận thấy khí số tiền triều đã suy, ông chủ động dẫn dắt gia tộc quy thuận, nhờ đó bảo toàn được phần lớn cơ nghiệp tổ tiên. Sau ngày Đại Hòa khai quốc, tuy không có công lao phò tá từ thuở đầu, ông vẫn được lưu dụng, về sau giữ chức Lễ bộ Hữu thị lang. Ông tinh thông lễ chế, giỏi nhìn người, hành sự khéo léo. Kể từ khi Yến Hữu Chiêu nghi thất thế, ông càng trở nên thận trọng, tránh để chuyện hậu cung làm lung lay căn cơ trăm năm của Yến thị.", "title": ""}, {"group": "family", "tag": "YẾN GIA", "name": "Bào đệ gia chủ - 47 tuổi", "rank": "Đại lý tự Hữu tự thừa - Chính ngũ phẩm", "bio": "Là bào đệ của Yến gia chủ, thuở thiếu thời đã đặc biệt yêu thích hình danh, luật lệ. Sau khi đỗ tiến sĩ dưới tiền triều, ông từng làm việc tại pháp ty, trải qua nhiều năm xét án, tích lũy được không ít kinh nghiệm trong việc phân định tội danh và áp dụng hình luật. Khi Vương Việt khởi binh, ông theo huynh trưởng quy thuận tân triều. Nhờ sở trường hình pháp cùng kinh nghiệm quan trường, ông được lưu dụng tại Đại lý tự, về sau giữ chức Hữu tự thừa, phụ trách thẩm tra hồ sơ hình án và dự thảo kết quả phúc thẩm. Tính tình thâm trầm, giỏi suy xét lòng người, ông hiếm khi để lộ thái độ trước những tranh chấp giữa các thế lực trong triều. Kể từ biến cố của Yến Hữu Chiêu nghi, ông càng hành sự kín kẽ, không muốn sai sót nơi pháp ty trở thành cái cớ để đối phương công kích gia tộc.", "title": ""}, {"group": "family", "tag": "YẾN GIA", "name": "Trưởng tử - 31 tuổi", "rank": "Lại bộ Khảo công thanh lại ty Viên ngoại lang - Tòng ngũ phẩm", "bio": "Là đích trưởng tử của Yến gia, từ nhỏ đã được định hướng kế thừa gia nghiệp, kinh sử, lễ pháp và đạo xử thế đều được trưởng bối tận tâm truyền dạy. Nhờ tư chất thông tuệ cùng nền tảng học vấn vững chắc, hắn sớm đỗ đạt, được tuyển bổ vào Lại bộ, về sau giữ chức Viên ngoại lang tại Khảo công thanh lại ty. Hắn có phong thái nho nhã, đối nhân xử thế khéo léo, giỏi ghi nhớ lai lịch và quan hệ giữa các quan viên. Dẫu tuổi đời còn trẻ, hắn đã biết tận dụng những mối giao hảo do tổ tiên để lại nhằm gây dựng thanh danh cho bản thân. Sau biến cố của Yến Hữu Chiêu nghi, hắn càng hiểu rằng ân sủng nơi hậu cung vốn khó bề lâu dài, chỉ mong từng bước củng cố ảnh hưởng của Yến gia trong hàng ngũ văn thần.", "title": ""}, {"group": "family", "tag": "TƯỞNG GIA", "name": "Trưởng tử - 29 tuổi", "rank": "Hộ bộ Viên ngoại lang - Tòng ngũ phẩm", "bio": "Là đích trưởng tử của Tưởng gia, từ nhỏ đã được phụ thân bỏ nhiều tâm sức mời danh sư giáo dưỡng, mong hắn bước vào hàng ngũ sĩ phu. Vốn có thiên tư thông tuệ, lại được tiếp xúc với việc kinh thương từ thuở thiếu thời, hắn không chỉ tinh thông kinh sử mà còn có kiến thức sâu rộng về tài chính, thuế khóa và dân sinh. Trong kỳ khoa cử mùa xuân, hắn giành được danh hiệu Bảng nhãn, văn tài xuất chúng, sớm lọt vào mắt xanh của Vương Tài. Sau khi nhập sĩ, hắn được bổ vào Hộ bộ, nhờ năng lực cùng sự trọng dụng của triều đình mà sớm thăng đến chức Viên ngoại lang. Hắn tính tình nhạy bén, có chí tiến thủ, đối nhân xử thế khéo léo. Điều hắn mong muốn không chỉ là hiển đạt nơi quan trường, mà còn gây dựng nền móng để Tưởng thị trở thành danh môn vọng tộc.", "title": ""}, {"group": "family", "tag": "TƯỞNG GIA", "name": "Đường huynh của trưởng tử - 33 tuổi", "rank": "Công bộ Ngu hành thanh lại ty Chủ sự - Chính lục phẩm", "bio": "Là con trai của một chi trong Tưởng thị, thuở nhỏ vừa theo thầy học kinh sử, vừa có dịp tiếp xúc với những công việc kinh thương của gia tộc. Nhờ vậy, ngoài vốn chữ nghĩa, hắn còn am hiểu giá cả vật tư, nguồn cung nguyên liệu, hoạt động thủ công nghiệp và cách thức vận hành các thương lộ. Nhờ tiềm lực kinh tế cũng như quan hệ với Tín Vương, hắn được nâng đỡ từ Văn Tư viện Đại Sứ thăng lên Chủ sự tại Ngu hành thanh lại ty. Những kiến thức tích lũy từ thuở thiếu thời giúp hắn nhanh chóng thích nghi với công vụ. So với vị đường đệ Bảng nhãn đang được triều đình chú ý, hắn không quá nổi bật về văn chương nhưng lại giỏi xử lý những công việc thực tế. Bởi hiểu rõ sự nghi kỵ của quan trường đối với thương hộ giàu có, hắn luôn cẩn trọng phân định công vụ với việc kinh doanh của gia tộc.", "title": ""}, {"group": "family", "tag": "HIỂN GIA", "name": "Gia chủ - 50 tuổi", "rank": "Vệ chỉ huy đồng tri - Tòng tam phẩm", "bio": "Xuất thân quân ngũ, thuở thiếu thời đã theo nghiệp đao thương, về sau trở thành tướng tiên phong dưới trướng Vương Việt. Trong những năm tháng binh biến, ông nhiều phen xông pha nơi tiền tuyến, tuy không lập được chiến công đủ để lưu danh sử sách nhưng luôn tận tụy, chưa từng lùi bước trước quân địch. Đến ngày Đại Hòa khai quốc, nhờ quân công tích lũy cùng lòng trung thành được ghi nhận, ông lần lượt được cất nhắc, cuối cùng giữ chức Vệ chỉ huy đồng tri tại một vệ quân đóng ở kinh sư. Tính tình chất phác, trọng nghĩa khí, ông không giỏi những thủ đoạn tranh quyền nơi triều đường, cũng chẳng có ý kết giao với văn thần để mở rộng thế lực. Tuy nhiên, chứng kiến con cháu những khai quốc quyền quý lần lượt thăng tiến, ông cũng không khỏi mong thế hệ sau của Hiển gia có thể gây dựng một cơ nghiệp lớn hơn.", "title": ""}, {"group": "family", "tag": "HIỂN GIA", "name": "Trưởng tử - 28 tuổi", "rank": "Chính thiên hộ - Chính ngũ phẩm", "bio": "Là trưởng tử của Hiển gia, từ nhỏ đã theo phụ thân rèn luyện võ nghệ, lớn lên trong quân doanh nhiều hơn nơi phủ đệ. Những năm binh biến, hắn từng theo quân, trực tiếp trải qua gian khổ nơi trận mạc, bởi vậy sớm hiểu được cái giá của hai chữ quân công. Sau khi Đại Hòa thành lập, hắn tiếp tục phụng sự trong quân, nhờ kinh nghiệm trận mạc cùng thành tích huấn luyện quân sĩ mà được thăng làm Chính thiên hộ tại một vệ quân đóng ở kinh sư. Hắn tính tình cương trực, có chí lập công, không muốn cả đời chỉ dựa vào phúc ấm của phụ thân. Đối với những con cháu thế tộc được cất nhắc nhờ gia thế, hắn ngoài mặt vẫn giữ lễ nhưng trong lòng khó tránh khỏi bất bình. Mong ước lớn nhất của hắn là được điều ra biên ải, tự mình lập nên chiến công hiển hách.", "title": ""}, {"group": "family", "tag": "HIỂN GIA", "name": "Thứ tử - 23 tuổi", "rank": "Binh bộ Vũ khố thanh lại ty Chủ sự - Chính lục phẩm", "bio": "Khác với phụ thân và huynh trưởng, từ nhỏ hắn có thể chất không mấy khỏe mạnh, chẳng thích hợp với việc xông pha trận mạc. Bởi vậy, tuy sinh trưởng nơi võ tộc, hắn lại dành phần lớn thời gian cho kinh sách, đặc biệt hứng thú với binh pháp, quân giới và phương thức tổ chức quân nhu. Những năm cuối thời kỳ binh biến, hắn từng giúp ghi chép, kiểm kê quân dụng, nhờ đó tích lũy được một số kinh nghiệm thực tế. Sau khi Đại Hòa thành lập, hắn tiếp tục theo đuổi con đường học vấn, trải qua tuyển xét rồi được bổ làm Chủ sự tại Vũ khố thanh lại ty thuộc Binh bộ. Hắn tính tình điềm đạm, giỏi tính toán, thường giúp phụ thân và huynh trưởng xem xét những vấn đề liên quan đến quân chế. Hắn cũng là người mở ra một con đường tiến thân khác cho Hiển thị trong hàng ngũ văn quan.", "title": ""}];
    const OC_SOLO_OFFICIALS = [{"group": "solo", "tag": "", "name": "Trịnh Huy (35 tuổi)", "rank": "Hộ bộ Hữu Thị lang – Chính tam phẩm", "bio": "Xuất thân hàn môn, thuở thiếu thời từng lưu lạc khắp vùng Hoàng Hà, suýt bỏ mạng trong một trận thiên tai, may được Lý Hiếu cứu giúp. Bởi từng nếm trải cảnh đói rét, hắn dốc lòng đèn sách, ôm chí nhập sĩ để cải thiện dân sinh. Sau ngày Đại Hòa khai quốc, nhờ tài tính toán sổ sách mà từng bước được triều đình trọng dụng. Thuở trước, hắn từng có tình ý với một vị công chúa, song bởi thân phận cách biệt, mối duyên ấy cuối cùng chẳng thành. Hay tin người trong lòng phải đến nơi đất khách sau cuộc hòa thân, hắn từ đó chẳng còn thiết tha chuyện hôn phối. Tính tình ôn nhu, nhã nhặn, thường lấy lợi ích bách tính làm trọng, song trong lòng lại chất chứa nhiều bất mãn đối với quân vương. Hắn cho rằng thiên hạ vừa trải qua chiến loạn, việc dưỡng dân an quốc đáng được coi trọng hơn tham vọng mở mang bờ cõi.", "title": ""}, {"group": "solo", "tag": "", "name": "Tôn Luận (46 tuổi)", "rank": "Phủ doãn Kinh sư – Chính tam phẩm", "bio": "Sinh trưởng trong một gia đình thương hộ, thuở nhỏ ông thường theo phụ thân bôn ba khắp các thương lộ, sớm thông hiểu nhân tình thế thái và đạo lý được mất. Dẫu gia cảnh sung túc, thân phận thương hộ vẫn khiến ông nhiều lần chịu sự khinh miệt của giới sĩ phu, bởi vậy từ trẻ đã ôm chí bước chân vào quan trường. Cuối thời Phủ Hách, ông từng giữ một chức quan nhỏ tại địa phương. Khi thiên hạ đổi chủ, ông thức thời quy thuận tân triều, nhờ tài ứng đối và khả năng trị lý địa phương mà được cất nhắc. Ông vốn là người khéo léo, biết tiến biết lui, đối đãi với đồng liêu hòa nhã, hiếm khi để lộ sự yêu ghét. Ngoài mặt coi trọng thanh danh, trong lòng lại đặc biệt lưu tâm đến tiền tài và quyền thế. Đối với ông, quân vương là ai chẳng quan trọng bằng việc bản thân có thể giữ được phú quý, an hưởng tuổi già và để lại sản nghiệp cho hậu thế.", "title": ""}, {"group": "solo", "tag": "", "name": "Phạm Tử Khiêm (49 tuổi)", "rank": "Hình bộ Hữu Thị lang – Chính tam phẩm", "bio": "Sinh trưởng trong một gia đình tiểu lại, từ nhỏ ông đã được tiếp xúc với hình luật và những quy củ chốn công môn. Thuở trẻ đỗ tiến sĩ dưới thời Phủ Hách, từng ôm chí lấy pháp độ chỉnh đốn cương thường, song nhiều năm chìm nổi nơi quan trường đã khiến khí phách năm nào dần bị mài mòn. Trải qua thời kỳ thay triều đổi đại, nhờ sở học vững vàng cùng kinh nghiệm xử lý công vụ, ông được tân triều lưu dụng, về sau thăng đến chức Hình bộ Hữu Thị lang. Ông là người trầm mặc, thận trọng, hiếm khi tùy tiện đưa ra nhận định, càng chẳng thích tranh luận cùng đồng liêu. Dẫu am hiểu hình pháp, ông cũng hiểu rõ luật lệ đôi khi chẳng thể vượt qua quyền thế. Nửa đời trước vì bảo toàn bản thân mà nhiều phen lựa chọn im lặng, nửa đời sau ông chỉ mong có thể hành sự thuận theo lương tâm, chẳng để hậu thế nhắc đến mình như một kẻ hữu học vô đức.", "title": ""}, {"group": "solo", "tag": "", "name": "Thẩm Hoài Chính (53 tuổi)", "rank": "Đại lý tự Khanh – Chính tam phẩm", "bio": "Xuất thân trong một gia đình thầy đồ thanh bần, thuở nhỏ ông được phụ thân giáo dưỡng nghiêm khắc, lấy lễ nghĩa và công đạo làm căn bản lập thân. Sau khi đỗ đạt dưới thời Phủ Hách, ông từng giữ chức huyện lệnh tại nhiều địa phương, nổi tiếng bởi tính tình cương trực, xử sự phân minh. Trong những năm thiên hạ loạn lạc, ông không lựa chọn phò tá bất kỳ thế lực nào mà ở lại địa phương, cùng nha lại duy trì trật tự, bảo hộ bách tính. Sau ngày Đại Hòa khai quốc, nhờ thanh danh trong giới sĩ lâm, ông được triệu về kinh, bổ dụng vào Đại lý tự. Ông vốn nghiêm khắc với bản thân lẫn người dưới quyền, chẳng ưa những kẻ lấy tình riêng mà làm trái phép công, bởi vậy tuy được kính trọng nhưng hiếm có bằng hữu thân thiết. Đối với ông, trung quân không đồng nghĩa với thuận theo mọi ý muốn của quân vương. Điều ông mong mỏi là xây dựng một nền pháp trị mà từ hoàng thân quốc thích đến thứ dân đều chẳng thể tùy tiện chà đạp.", "title": ""}, {"group": "solo", "tag": "", "name": "Đỗ Trọng Ngôn (41 tuổi)", "rank": "Ngự sử đài Hữu Thiêm đô Ngự sử – Chính tứ phẩm", "bio": "Sinh trưởng trong một gia đình nông hộ, thuở nhỏ hắn từng chứng kiến phụ thân chịu cảnh hà hiếp bởi quan lại địa phương. Nhờ được một vị tiên sinh thương tình thu nhận làm môn sinh, hắn mới có cơ hội đèn sách, về sau đỗ đạt dưới thời Đại Hòa. Bởi từng nếm trải sự bất công, hắn đặc biệt căm ghét tham quan ô lại cùng những kẻ cậy quyền thế mà coi thường pháp độ. Hắn tính tình cương nghị, lời lẽ sắc bén, trước mặt quyền quý cũng chẳng chịu khom lưng, nhiều phen khiến đồng liêu lâm vào cảnh khó xử. Tuy được giới sĩ tử ca tụng, hắn lại thường bị những người từng trải chê trách là quá mức cố chấp, chẳng hiểu đạo lý biến thông. Hắn vốn kính phục Vương Việt bởi công lao chấm dứt thời kỳ loạn thế, song chưa từng vì lòng kính phục ấy mà đánh mất chính kiến. Bình sinh hắn chẳng cầu phú quý, chỉ mong lấy lời can gián của bề tôi mà sửa chữa những điều bất cập nơi triều chính.", "title": ""}, {"group": "solo", "tag": "", "name": "Lục Thừa Ân (38 tuổi)", "rank": "Cẩm y vệ Bắc Trấn phủ sứ – Tòng ngũ phẩm", "bio": "Thuở nhỏ là cô nhi lưu lạc nơi biên ải, hắn được quân sĩ dưới trướng Vương Việt thu nhận, lớn lên giữa chốn doanh trại, từ sớm đã thông thạo võ nghệ. Những năm tháng chinh chiến đã hun đúc cho hắn tính tình trầm ổn, ít lời, hành sự quyết đoán, chẳng dễ bị tình cảm chi phối. Sau ngày Đại Hòa khai quốc, hắn được tuyển vào Cẩm y vệ, nhờ lòng trung thành cùng khả năng hành sự kín kẽ mà từng bước được quân vương tín nhiệm. Hắn không có thân tộc hiển quý, chẳng màng kết giao cùng văn võ bá quan, cuộc sống thường ngày cũng hết sức giản dị. Đối với người ngoài, hắn lạnh nhạt đến mức khó gần, song lại hết lòng chăm lo cho những thuộc hạ từng cùng mình vào sinh ra tử. Hắn coi Vương Việt là ân nhân đã ban cho mình cơ hội lập thân, bởi vậy lòng trung thành đối với quân vương còn vượt trên lòng trung thành với triều đại. Bình sinh hắn chẳng cầu quyền cao chức trọng, chỉ mong không phụ ân tình thuở hàn vi.", "title": ""}, {"group": "solo", "tag": "", "name": "Giang Minh Viễn (44 tuổi)", "rank": "Công bộ Đô thủy Thanh lại ty Lang trung – Chính ngũ phẩm", "bio": "Sinh trưởng tại một thôn nhỏ ven Hoàng Hà, phụ thân vốn là thợ đắp đê, mẫu thân quanh năm tần tảo ruộng đồng. Thuở thiếu thời, hắn thường theo phụ thân đi khắp các vùng sông nước, bởi vậy ngoài kinh sử còn am hiểu địa thế, thủy lợi và phương thức xây dựng đê điều. Sau khi đỗ đạt, hắn chủ động xin vào Công bộ, nhiều năm bôn ba tại các địa phương, hiếm khi được an nhàn nơi kinh sư. Hắn tính tình chất phác, thực tế, chẳng giỏi văn chương hoa mỹ, càng không thích những cuộc yến tiệc chốn quyền môn. Đối với hắn, một đoạn đê vững chắc hay một con đường thông suốt còn đáng giá hơn trăm lời ca tụng trên triều đường. Dẫu từng nhiều lần được người khác khuyên tìm chỗ dựa để thuận đường thăng tiến, hắn vẫn giữ nếp sống thanh đạm. Nguyện vọng lớn nhất đời hắn là đem sở học xây dựng những công trình có ích cho bách tính, để người dân quê nhà chẳng còn phải chịu cảnh bỏ xứ tha hương.", "title": ""}, {"group": "solo", "tag": "", "name": "Bùi Kính Nghiêu (39 tuổi)", "rank": "Hộ bộ Lang trung – Chính ngũ phẩm", "bio": "Xuất thân trong một gia đình thợ đúc đồng, thuở nhỏ hắn thường theo phụ thân trông coi lò đúc, sớm bộc lộ tài năng tính toán hơn người. Nhờ mẫu thân hết lòng vun vén, hắn mới có điều kiện theo học kinh sử, về sau đỗ đạt rồi bước chân vào Hộ bộ. Hắn vốn có trí nhớ tốt, làm việc tỉ mỉ, đặc biệt coi trọng sổ sách và quy củ, bởi vậy thường được thượng quan giao phó những công vụ đòi hỏi sự cẩn trọng. Tuy có thực tài, hắn lại thiếu chí tiến thủ, chẳng thích tranh giành quyền thế cùng đồng liêu. Thuở trẻ từng sống trong cảnh thiếu thốn, nay có được bổng lộc ổn định, hắn chỉ mong phụng dưỡng song thân, chăm lo thê nhi và giữ lấy cuộc sống đủ đầy. Tính tình đa nghi, thường suy xét thiệt hơn trước khi hành sự, đôi khi vì quá lo sợ liên lụy mà trở nên do dự. Hắn chẳng phải người đại nghĩa, song cũng chưa từng có ý lấy sự khốn cùng của người khác làm bàn đạp cho bản thân.", "title": ""}, {"group": "solo", "tag": "", "name": "Tần Tế Thế (57 tuổi)", "rank": "Thái y viện Viện sử – Chính ngũ phẩm", "bio": "Sinh trưởng trong một gia đình y hộ, ông từ nhỏ đã theo phụ thân hái thuốc, hành y, được truyền dạy rằng người làm nghề y chẳng nên phân biệt sang hèn. Thuở thanh niên từng bôn ba khắp các châu huyện, cứu chữa cho đủ hạng người, nhờ y thuật cao minh mà được tiến cử vào Thái y viện dưới thời Phủ Hách. Trải qua hai triều đại, ông đã sớm nhìn thấu sự vô thường của phú quý, càng hiểu rằng thân phận ngự y tuy được người đời ngưỡng vọng nhưng cũng chẳng mấy an nhàn. Ông tính tình điềm đạm, đối đãi với hậu bối khoan hòa, duy chỉ đặc biệt nghiêm khắc trong việc dùng thuốc và chẩn trị. Bình sinh không thích kết giao quyền quý, những lúc rảnh rỗi thường nghiên cứu y thư, trồng dược thảo hoặc truyền dạy y thuật cho môn sinh. Nay tuổi đã ngoài ngũ tuần, ông chẳng còn mong cầu công danh, chỉ ôm nguyện vọng biên soạn một bộ y thư dễ hiểu, để người nghèo nơi thôn dã cũng có cơ hội được chữa bệnh.", "title": ""}, {"group": "solo", "tag": "", "name": "Lương Tử Du (43 tuổi)", "rank": "Hồng lô tự Khanh – Chính tứ phẩm", "bio": "Thuở thiếu thời từng theo một vị thúc phụ bôn ba qua nhiều vùng đất thuộc Nam Quốc, hắn sớm thông thạo ngôn ngữ, phong tục và lễ nghi của nước láng giềng. Sau khi trở về quê hương, hắn chuyên tâm kinh sử, về sau đỗ đạt rồi bước chân vào quan trường. Nhờ tài ứng đối cùng kiến thức sâu rộng về các nước, sau ngày Đại Hòa khai quốc, hắn được bổ dụng vào Hồng lô tự, nhiều lần phụng mệnh giao thiệp với sứ thần ngoại bang. Hắn phong thái nho nhã, lời lẽ ôn hòa, giỏi quan sát lòng người, dẫu gặp kẻ ngang ngược cũng hiếm khi thất thố. Từng chứng kiến cảnh dân chúng hai bên biên giới chịu cảnh ly tán, hắn cho rằng chiến tranh chẳng phải phương thức duy nhất để bảo toàn xã tắc. Bởi vậy, chính kiến của hắn thường tương đồng với Vương Tài, tuy chưa từng chính thức quy thuận thân vương. Bình sinh hắn mong Đại Hòa trở thành một quốc gia được ngoại bang kính trọng bởi sự thịnh trị và lễ nghĩa, chứ chẳng đơn thuần bởi binh lực hùng mạnh.", "title": ""}, {"group": "solo", "tag": "", "name": "Hứa Văn Tu (34 tuổi)", "rank": "Hàn lâm viện Thị giảng Học sĩ – Tòng ngũ phẩm", "bio": "Sinh trưởng trong một gia đình thư hương đã suy vi, thuở nhỏ hắn thường theo tổ phụ sưu tầm điển tịch, được nghe kể về những chuyện hưng vong của các triều đại. Vốn có trí nhớ hơn người, lại đặc biệt yêu thích sử học và văn chương, hắn sớm nổi danh trong giới sĩ tử, về sau đỗ tiến sĩ dưới thời Đại Hòa. Sau khi nhập Hàn lâm viện, hắn chuyên tâm nghiên cứu kinh điển, biên soạn văn thư và giảng giải kinh sử. Hắn mang phong thái của một văn nhân thuần túy, yêu thích thi họa, thường cùng bằng hữu đàm đạo bên chén trà hơn là lui tới phủ đệ quyền quý. Tuy bề ngoài ôn hòa, hắn lại có phần kiêu ngạo đối với sở học của mình, chẳng dễ chấp nhận những quan điểm trái với đạo lý mà bản thân tin tưởng. Hắn coi trọng thanh danh hơn bổng lộc, mong một ngày có thể trở thành bậc đại nho được sĩ lâm kính ngưỡng, để những trước tác của mình còn được lưu truyền đến hậu thế.", "title": ""}, {"group": "solo", "tag": "", "name": "Chu Minh Đạt (47 tuổi)", "rank": "Lại bộ Văn tuyển Thanh lại ty Lang trung – Chính ngũ phẩm", "bio": "Xuất thân bình dân, chẳng có quan hệ huyết thống với Chu thị hào tộc Hà Tây. Thuở trẻ hắn từng nhiều lần ứng thí không đỗ, phải sống bằng nghề viết thuê và dạy học cho con cháu các nhà giàu có. Mãi đến cuối thời Phủ Hách, hắn mới có được công danh, song bởi chẳng có người tiến cử, nhiều năm vẫn chỉ giữ một chức quan nhỏ tại địa phương. Khi Vương Việt khởi binh, hắn chủ động phò tá tân chủ, nhờ tài nhìn người và khả năng xử lý nhân sự mà dần được trọng dụng. Từng nếm trải sự lạnh nhạt của quan trường, hắn hiểu rõ tài học chưa chắc đã đổi được công danh nếu phía sau chẳng có người nâng đỡ. Bởi vậy, hắn rất giỏi kết giao, đối đãi hào phóng với những sĩ tử hàn môn và quan viên chưa gặp thời. Tuy ngoài mặt khiêm nhường, trong lòng hắn lại ôm tham vọng chẳng nhỏ. Hắn mong một ngày bước vào hàng ngũ trọng thần, tự mình gây dựng cơ nghiệp để con cháu đời sau chẳng còn chịu cảnh thấp cổ bé họng.", "title": ""}, {"group": "solo", "tag": "", "name": "Ninh Tử Ngọc (27 tuổi)", "rank": "Ngự sử đài Giám sát Ngự sử – Chính lục phẩm", "bio": "Là con trai độc nhất của một vị tú tài nghèo, từ nhỏ hắn đã được phụ thân dạy rằng kẻ đọc sách nhập sĩ trước hết phải biết phân biệt thị phi, sau mới bàn đến công danh. Nhờ tư chất thông tuệ, hắn sớm đỗ đạt trong một kỳ khoa cử dưới thời Đại Hòa, được tuyển vào Ngự sử đài khi tuổi đời còn trẻ. Chưa từng trải qua quá nhiều thăng trầm nơi quan trường, hắn vẫn giữ được sự nhiệt thành và khí phách của người đọc sách. Hắn đặc biệt ngưỡng mộ Đỗ Trọng Ngôn, thường lấy những lời can gián của vị tiền bối làm gương. Tính tình ngay thẳng, đôi lúc nóng nảy, gặp chuyện bất bình thường chẳng nhịn được mà lên tiếng, bởi vậy không ít lần đắc tội đồng liêu. Hắn có phần xem nhẹ những người lấy đạo lý biến thông để giải thích cho sự nhượng bộ của bản thân. Mang trong mình hoài bão chỉnh đốn triều cương, hắn mong có thể trở thành một vị ngôn quan lưu danh sử sách, song vẫn chưa thấu hiểu hết cái giá của hai chữ khí tiết.", "title": ""}, {"group": "solo", "tag": "", "name": "Mạc Định Sơn (55 tuổi)", "rank": "Bắc quân Đô đốc phủ Hữu Đô đốc - Chính nhất phẩm", "bio": "Xuất thân trong một gia đình quân hộ, thuở thiếu thời đã nhập ngũ, từng nhiều năm trấn thủ phương Bắc dưới trướng Hoài Lịch. Nửa đời chinh chiến khiến ông đặc biệt coi trọng tình nghĩa giữa những người từng chung chiến hào. Sau khi Hoài Lịch qua đời, ông mang lòng bất mãn trước sự bạc đãi của tiền triều đối với biên quân, về sau hưởng ứng cuộc khởi binh của Vương Việt. Nhờ chiến công tích lũy qua nhiều năm, sau ngày Đại Hòa khai quốc, ông được ban chức Hữu Đô đốc. Tuy quan vị hiển hách, ông vẫn giữ tính tình hào sảng, bộc trực của người chinh chiến, chẳng mấy hòa hợp với những văn thần giỏi lời lẽ chốn triều đường. Ông kính trọng Vương Việt nhưng không vì thế mà từ bỏ chính kiến của mình. Bình sinh ông ôm chí thu hồi những vùng đất đã mất ở phương Bắc, thường bất bình trước việc triều đình quá chú trọng Nam Quốc. Nay tuổi đã cao, điều ông mong mỏi nhất là trước khi cởi bỏ chiến giáp còn có thể một lần đặt chân lên cố hương.", "title": "Khánh Quận công"}, {"group": "solo", "tag": "", "name": "Lạc Thừa Phong (36 tuổi)", "rank": "Phủ quân Hậu vệ Chỉ huy sứ – Chính tam phẩm", "bio": "Sinh trưởng tại một vùng đất từng chịu cảnh chiến loạn, thuở thiếu thời hắn phải rời quê hương, theo đoàn lưu dân tìm đường sinh sống. Về sau gia nhập quân ngũ, từng phục vụ dưới trướng Tận Trung quân, được các tướng lĩnh chỉ dạy binh pháp và võ nghệ. Những năm cuối Phủ Hách, hắn theo Vương Việt chinh chiến, nhiều phen lập công nơi trận mạc. Đến ngày Đại Hòa khai quốc, hắn được bổ vào vệ quân kinh sư, từng bước thăng đến chức Chỉ huy sứ. Hắn tính tình hào sảng, trọng lời hứa, đối đãi với thuộc hạ như huynh đệ, song đặc biệt không ưa những công tử thế gia chỉ nhờ môn đệ mà được cất nhắc. Bởi từng xuất thân từ hàng ngũ binh tốt, hắn luôn mong quân sĩ dưới quyền được hưởng đãi ngộ xứng đáng với công lao. Đối với những tranh chấp giữa hoàng thân và văn võ bá quan, hắn chưa từng tỏ rõ lập trường. Trong lòng hắn, người đáng để phò tá không nhất thiết là kẻ có danh phận cao quý nhất, mà là người biết trân trọng những tướng sĩ đã đổ máu vì thiên hạ.", "title": ""}, {"group": "solo", "tag": "", "name": "Đường Kính An (42 tuổi)", "rank": "Hộ bộ Hà Tây Thanh lại ty Lang trung – Chính ngũ phẩm", "bio": "Xuất thân trong một gia đình thương hộ từng có chút sản nghiệp tại Hà Tây, thuở nhỏ hắn được phụ thân truyền dạy phép tính toán, quản lý tiền bạc và kinh doanh, sau lại chuyên tâm đèn sách để cầu lấy công danh. Những năm chiến loạn cuối Phủ Hách, gia nghiệp nhiều đời gần như tiêu tán, thân quyến ly tán khắp nơi. Bởi vậy, tuy đã nhập sĩ dưới thời Đại Hòa, hắn vẫn chẳng mấy tán thành việc triều đình tiếp tục dụng binh. Nhờ sở trường tài chính, hắn được bổ vào Hộ bộ, thường có những kiến nghị về việc giảm nhẹ thuế khóa, khuyến khích thương nghiệp và tích lũy quốc khố. Trong một lần được Vương Tài triệu kiến, hắn nhận thấy thân vương có nhiều chính kiến tương đồng với mình, từ đó dần trở thành người thân cận. Hắn tính tình điềm đạm, giỏi cân nhắc lợi hại, tin rằng muốn thiên hạ thái bình, trước hết phải khiến bách tính đủ ăn đủ mặc. Đối với hắn, một vị quân chủ biết dưỡng dân còn đáng kính hơn một vị quân chủ có trăm trận thắng.", "title": ""}, {"group": "solo", "tag": "", "name": "Bành Trấn Vũ (45 tuổi)", "rank": "Vũ Lâm Hữu vệ Chỉ huy Đồng tri – Tòng tam phẩm", "bio": "Xuất thân võ hộ, thuở thiếu thời từng theo phụ thân luyện tập cung mã, sau nhập ngũ dưới thời Phủ Hách. Dẫu có võ nghệ và từng lập được không ít công lao, hắn nhiều năm vẫn chẳng được cất nhắc bởi xuất thân thấp kém, không có thế tộc đứng sau nâng đỡ. Sau ngày Đại Hòa khai quốc, nhờ được Vương Tài tiến cử, hắn mới có cơ hội bước chân vào hàng ngũ võ quan kinh sư, về sau thăng đến chức Chỉ huy Đồng tri. Từng nếm trải đủ sự lạnh nhạt của quan trường, hắn đặc biệt coi trọng ân tình mà thân vương đã dành cho mình. Hắn tính tình cương mãnh, có phần kiêu ngạo, đối với những kẻ từng xem thường bản thân luôn ghi nhớ trong lòng. Tuy đã có địa vị, hắn vẫn chưa thỏa mãn với công danh hiện tại, ôm chí một ngày trở thành trọng thần nắm giữ binh quyền. Hắn tin rằng chỉ khi Vương Tài được trọng dụng, bản thân mới thực sự có cơ hội thi triển hoài bão.", "title": ""}, {"group": "solo", "tag": "", "name": "Nhiếp Hoài Sơn (34 tuổi)", "rank": "Phủ quân Tả vệ Chỉ huy Thiêm sự – Chính tứ phẩm", "bio": "Sinh trưởng trong một gia đình bình dân nơi kinh thành, thuở nhỏ hắn đã yêu thích võ nghệ, thường cùng bằng hữu luyện tập cung mã. Sau khi trưởng thành, hắn đầu quân, nhờ tư chất hơn người cùng tính tình gan dạ mà dần được giao phó trọng trách. Thuở Vương Tài còn chưa có phủ đệ riêng, hắn từng được điều đến phụng sự bên cạnh thân vương, nhiều năm nhận được sự đối đãi hậu hĩnh. Trong một lần mẫu thân lâm trọng bệnh, chính Vương Tài đã sai người mời danh y chữa trị, lại ban bạc giúp hắn an trí gia quyến. Ân tình ấy khiến hắn một lòng kính phục thân vương. Sau khi được bổ vào vệ quân kinh sư, hắn vẫn thường qua lại với những cố hữu trong vương phủ. Hắn là người trọng tình hơn trọng lý, chẳng mấy am hiểu những tranh chấp chính trị trên triều đường. Đối với hắn, Vương Tài là người đáng để tận tâm phò tá, song hắn cũng chưa từng nghĩ đến việc công khai đối nghịch cùng Tân đế.", "title": ""}, {"group": "solo", "tag": "", "name": "La Phúc Thành (38 tuổi)", "rank": "Trường An Thông phán – Chính lục phẩm", "bio": "Vốn sinh trưởng trong một gia đình bình dân, phụ thân làm nghề buôn bán nhỏ, gia cảnh chẳng mấy dư dả. Thuở trẻ hắn từng hết lòng cầu lấy công danh, song sau nhiều năm nhập sĩ vẫn chỉ giữ một chức quan nhỏ, bổng lộc chẳng đủ để hưởng cuộc sống phú quý như hằng mong ước. Về sau, nhờ có người tiến dẫn, hắn được nương nhờ thế lực của Vương Tài, âm thầm thay người trong phe xử lý một số công việc, lại lợi dụng chức quyền mà bớt xén tiền của để thu lợi riêng. Chẳng bao lâu, gia cảnh thay đổi rõ rệt, hắn có được phủ đệ rộng lớn, tôi tớ đông đúc, cuộc sống xa hoa chẳng kém những nhà quyền quý. Hắn vốn là người ham hưởng lạc, sĩ diện, thích được người đời kính nể, song bản tính lại có phần nhát gan. Nay đã quen với cảnh vinh hoa, hắn chỉ mong giữ được chỗ dựa hiện tại, chẳng hay phú quý gây dựng từ những việc bất chính cũng có thể trở thành nguồn cơn tai họa cho chính mình.", "title": ""}, {"group": "solo", "tag": "", "name": "Tạ Hoài Văn (48 tuổi)", "rank": "Thông chính sứ ty Hữu Thông chính – Chính tứ phẩm", "bio": "Xuất thân hàn môn, thuở thiếu thời từng nổi danh văn tài tại quê nhà, song nhiều lần ứng thí chẳng đỗ bởi không có người nâng đỡ. Những năm cuối Phủ Hách, hắn được Vương Việt thu nhận làm môn khách, phụ trách soạn thảo văn thư, từng nhiều phen theo ngài bôn ba giữa thời cuộc rối ren. Khi Vương Việt khởi binh, hắn chẳng chút do dự mà đem sở học phò tá, tin rằng chỉ có minh chủ mới đủ sức chấm dứt cảnh thiên hạ phân tranh. Sau ngày khai quốc, hắn được bổ dụng vào Thông chính sứ ty, từng bước trở thành một trong những văn thần được Tân đế tín nhiệm. Tính tình trầm ổn, giỏi suy xét, đối nhân xử thế có chừng mực, hắn chẳng vì được sủng tín mà tự cao. Bình sinh hắn lấy việc phò tá quân vương làm trọng, mong có thể tận mắt chứng kiến Đại Hòa trở thành một vương triều thịnh trị.", "title": ""}, {"group": "solo", "tag": "", "name": "Từ Cảnh Nghi (37 tuổi)", "rank": "Lễ bộ Nghi chế Thanh lại ty Lang trung – Chính ngũ phẩm", "bio": "Sinh trưởng trong một gia đình thư hương bình thường, thuở nhỏ đã được giáo dưỡng theo khuôn phép Nho gia, đặc biệt am hiểu lễ pháp và điển chương. Những năm cuối Phủ Hách, hắn tận mắt chứng kiến sự suy đồi của lễ giáo, quan lại hữu danh vô thực, bởi vậy chẳng mấy lưu luyến tiền triều. Sau ngày Đại Hòa khai quốc, hắn tham gia khoa cử, nhờ văn tài và những kiến nghị về việc chỉnh đốn lễ chế mà được Tân đế chú ý, bổ dụng vào Lễ bộ. Hắn mang phong thái nho nhã, lời lẽ khiêm cung, song đối với những việc liên quan đến cương thường lại đặc biệt nghiêm khắc. Trong lòng hắn, Vương Việt là bậc quân chủ có công tái lập trật tự thiên hạ, xứng đáng được sĩ phu hết lòng phò tá. Hắn mong có thể dùng lễ giáo củng cố nền móng tân triều, đồng thời xác lập một triều đại có danh phận chính thống, được bách tính và hậu thế công nhận.", "title": ""}, {"group": "solo", "tag": "", "name": "Kha Minh Triết (32 tuổi)", "rank": "Binh bộ Vũ tuyển Thanh lại ty Lang trung – Chính ngũ phẩm", "bio": "Phụ thân vốn là một viên võ quan cấp thấp dưới thời Phủ Hách, từng theo quân trấn thủ biên cương. Khác với phụ thân, hắn từ nhỏ thể chất không mấy cường tráng, chẳng thích hợp theo nghiệp đao thương, bởi vậy chuyên tâm kinh sử, đồng thời nghiên cứu binh thư và phép trị quân. Những năm Vương Việt chinh chiến, hắn từng theo quân làm văn lại, nhờ đầu óc nhạy bén cùng khả năng xử lý quân vụ mà được trọng dụng. Sau ngày Đại Hòa khai quốc, hắn được bổ vào Binh bộ. Tuy là văn thần, hắn lại có nhiều bằng hữu xuất thân quân ngũ, thường thấu hiểu nỗi khổ của tướng sĩ hơn những đồng liêu chỉ quen chốn thư phòng. Tính tình cương nghị, có chí tiến thủ, đặc biệt kính phục tài thao lược của Vương Việt. Hắn ôm chí giúp Tân đế xây dựng một đội quân hùng mạnh, trọng dụng người có thực tài, để Đại Hòa chẳng còn chịu cảnh ngoại bang lấn hiếp.", "title": ""}, {"group": "solo", "tag": "", "name": "Tiêu Trường Canh (39 tuổi)", "rank": "Kim Ngô Hậu vệ Chỉ huy Thiêm sự – Chính tứ phẩm", "bio": "Thuở nhỏ là con của một gia đình quân hộ nghèo khó, hắn nhập ngũ từ sớm, từng theo Vương Việt trải qua những năm tháng chinh chiến khi ngài còn là võ tướng tiền triều. Trong một lần giao tranh, hắn bị trọng thương, may được Vương Việt sai người cứu chữa, từ đó ghi lòng tạc dạ ân tình của chủ tướng. Khi Vương Việt khởi binh, hắn là một trong những người sớm nhất hưởng ứng, nhiều năm tận tâm hộ vệ, chưa từng sinh lòng dao động. Sau ngày khai quốc, hắn được bổ vào Kim Ngô Hậu vệ, phụ trách công việc túc vệ nơi kinh sư. Hắn tính tình trầm mặc, không giỏi ăn nói, hành sự nghiêm cẩn, đặc biệt coi trọng quân kỷ. Dẫu được quân vương tín nhiệm, hắn vẫn giữ nếp sống giản dị, chẳng thích lui tới phủ đệ quyền quý. Đối với hắn, công danh hôm nay đều do Vương Việt ban cho, bởi vậy chỉ mong đem thân này báo đáp ân tri ngộ.", "title": ""}, {"group": "solo", "tag": "", "name": "Tề Dục Thành (31 tuổi)", "rank": "Cẩm y vệ Chính Thiên hộ – Chính ngũ phẩm", "bio": "Vốn là cô nhi lưu lạc giữa thời loạn, thuở nhỏ hắn được người trong quân doanh thu nhận, lớn lên bằng sự cưu mang của những tướng sĩ dưới trướng Vương Việt. Từ sớm đã bộc lộ thiên tư võ học, hắn được tuyển làm thân binh khi tuổi đời còn trẻ, từng nhiều năm theo hầu Vương Việt, nhờ sự lanh lợi và gan dạ mà được chủ tướng ghi nhớ. Sau ngày Đại Hòa khai quốc, hắn được bổ dụng vào Cẩm y vệ, từng bước thăng đến chức Chính Thiên hộ. Khác với những võ quan thường ngày nghiêm nghị, hắn tính tình phóng khoáng, thích kết giao bằng hữu, đối đãi với thuộc hạ khá rộng lượng. Tuy ngoài mặt có phần tùy hứng, một khi đã nhận quân mệnh lại đặc biệt nghiêm túc. Hắn chẳng mấy hứng thú với chuyện tranh quyền nơi triều đường, nhưng đối với những kẻ bất kính cùng Tân đế thường không giữ được thái độ hòa nhã. Trong lòng hắn, Vương Việt không chỉ là quân vương mà còn là người đã cho hắn một mái nhà giữa thời loạn thế.", "title": ""}, {"group": "solo", "tag": "", "name": "Hạ Minh Đức (30 tuổi)", "rank": "Trường An Thôi quan – Tòng lục phẩm", "bio": "Sinh trưởng trong một gia đình bình dân tại kinh thành, phụ thân vốn làm nghề viết đơn thuê cho những người không biết chữ. Thuở nhỏ thường theo phụ thân lui tới nha môn, hắn sớm quen thuộc với những quy củ chốn công đường, bởi vậy đặc biệt hứng thú với hình danh và luật lệ. Sau nhiều năm đèn sách, hắn đỗ đạt dưới thời Đại Hòa, được bổ làm Thôi quan tại kinh phủ. Tuy quan vị chẳng cao, hắn lại am hiểu đường phố, dân tình và sinh kế của bách tính hơn nhiều vị quan xuất thân quyền quý. Hắn tính tình hòa nhã, giỏi quan sát, biết tùy thời mà ứng biến, chẳng quá câu nệ lễ nghi. Bình sinh hắn không có chí trở thành trọng thần, chỉ mong bằng sở học mà dựng nên chút công danh, phụng dưỡng song thân, để gia đình chẳng còn phải chịu cảnh bần hàn.", "title": ""}, {"group": "solo", "tag": "", "name": "Phó Duy Thành (45 tuổi)", "rank": "Ngự sử đài Thị Ngự sử – Chính ngũ phẩm", "bio": "Xuất thân trong một gia đình thư hương đã suy vi, thuở nhỏ được trưởng bối gửi gắm kỳ vọng khôi phục thanh danh tổ nghiệp. Nhờ tư chất thông tuệ, hắn sớm đỗ đạt dưới thời Phủ Hách, bước chân vào chốn quan trường. Trải qua hai triều đại, hắn dần hiểu rằng lời lẽ của ngôn quan tuy có thể lay động triều cương, song cũng đủ khiến bản thân đắc tội với quyền quý. Hắn vốn giỏi văn chương, khéo biện luận, trước mặt đồng liêu thường giữ phong thái thanh cao của người đọc sách. Tuy nhiên, khác với vẻ ngoài chẳng màng danh lợi, hắn đặc biệt coi trọng địa vị và cuộc sống đủ đầy. Sau khi được Vương Tài lưu tâm, hắn thường lui tới vương phủ, dần trở thành một trong những văn thần thân cận. Trong lòng hắn, khí tiết tuy đáng quý, nhưng chẳng đáng để đánh đổi phú quý nửa đời gây dựng.", "title": ""}, {"group": "solo", "tag": "", "name": "Lưu Thế Xương (52 tuổi)", "rank": "Trường An Phủ thừa – Chính tứ phẩm", "bio": "Sinh trưởng trong một gia đình quan lại tầm thường dưới thời Phủ Hách, ông từ nhỏ đã được phụ thân chỉ dạy đạo lý đối nhân xử thế. Thuở thiếu thời từng đỗ tiến sĩ, nhiều năm làm quan tại các châu huyện, bởi vậy am hiểu việc trị dân và những quy củ chốn nha môn. Sau khi Đại Hòa khai quốc, ông được lưu dụng, nhờ kinh nghiệm cùng tài ứng đối mà từng bước thăng đến chức Phủ thừa kinh sư. Ông tính tình điềm đạm, lời lẽ ôn hòa, hiếm khi nổi giận trước mặt thuộc hạ, song trong lòng lại phân định lợi hại hết sức rõ ràng. Những năm gần đây, ông thường qua lại với môn khách của Vương Tài, cho rằng thân vương là người biết trọng dụng những quan viên từng trải. Nay tuổi đã ngoài ngũ tuần, điều ông mong mỏi nhất là giữ vững địa vị hiện tại, gây dựng đủ nhân mạch để con cháu sau này có chỗ dựa nơi quan trường.", "title": ""}, {"group": "solo", "tag": "", "name": "Trình Khắc Lễ (44 tuổi)", "rank": "Trường An Trị trung – Chính ngũ phẩm", "bio": "Xuất thân trong một gia đình có chút điền sản, từ nhỏ hắn đã được song thân hết lòng vun vén đường khoa cử. Tuy văn tài chẳng mấy xuất chúng, hắn lại có trí nhớ tốt, am hiểu những công việc liên quan đến hộ tịch, điền sản và việc trị lý nha môn. Sau khi nhập sĩ, hắn từng nhiều năm phụng sự tại địa phương, về sau nhờ được người tiến cử mà chuyển đến kinh phủ. Hắn tính tình khôn khéo, biết nhìn sắc mặt thượng quan, đối đãi với đồng liêu luôn giữ vẻ thân thiện. Thuở trước từng nhận sự nâng đỡ của Lưu Thế Xương, bởi vậy khá mực kính trọng vị Phủ thừa này, cũng thông qua ông mà có cơ hội tiếp xúc với thế lực của Vương Tài. Hắn chẳng có hoài bão kinh bang tế thế, chỉ mong đường quan lộ thuận lợi, cuộc sống gia quyến ngày một sung túc. Đối với hắn, chọn được người đáng để nương nhờ còn quan trọng hơn tài học của bản thân.", "title": ""}, {"group": "solo", "tag": "", "name": "Hàn Trọng Uy (47 tuổi)", "rank": "Đề đốc Kinh thành Binh mã ty – Chính tứ phẩm", "bio": "Thuở thiếu thời sinh trưởng trong một gia đình quân hộ, ông sớm theo nghiệp đao thương, từng nhiều năm phụng sự dưới trướng Vương Việt khi ngài còn là võ tướng tiền triều. Khác với những tướng lĩnh yêu thích việc chinh chiến, ông đặc biệt có sở trường quản thúc quân sĩ, duy trì trật tự tại những vùng đất vừa được bình định. Sau ngày Đại Hòa khai quốc, nhờ kinh nghiệm cùng tính tình nghiêm cẩn, ông được giao trọng trách bảo an kinh thành. Ông vốn là người cương nghị, ghét nhất những kẻ cậy thế quyền quý mà coi thường phép tắc, đối với thuộc hạ cũng hết sức nghiêm khắc. Tuy chẳng giỏi kết giao với văn thần, ông lại được không ít quân sĩ kính phục bởi sự công bằng trong thưởng phạt. Nửa đời từng chứng kiến cảnh bách tính sống giữa loạn quân, nay ông chẳng còn quá thiết tha với việc lập thêm chiến công, chỉ mong kinh thành dưới quyền mình luôn được yên ổn, không phụ sự tín nhiệm của Tân đế.", "title": ""}, {"group": "solo", "tag": "", "name": "Từ Mậu Tài (37 tuổi)", "rank": "Kinh thành Binh mã ty Phó chỉ huy – Tòng lục phẩm", "bio": "Sinh trưởng trong một gia đình bình dân tại kinh sư, thuở nhỏ hắn thường theo người trong phố học chút võ nghệ, trưởng thành rồi gia nhập đội quân tuần phòng. Nhờ quen thuộc địa thế kinh thành, lại giỏi đối nhân xử thế, hắn nhiều năm được thượng quan tín nhiệm, về sau thăng đến chức Phó chỉ huy. Tuy quan vị không cao, hắn lại có nhiều mối giao hảo với thương hộ, nha dịch và những người thường xuyên lui tới kinh thành. Thuở trước vì gia cảnh túng thiếu, hắn từng nhận sự giúp đỡ của môn khách trong phủ Vương Tài, từ đó dần nương nhờ thế lực thân vương. Hắn tính tình linh hoạt, khéo ăn nói, thường tìm cách tránh những chuyện bất lợi cho bản thân. Khác với những võ quan coi trọng khí tiết, hắn xem việc lập thân và bảo toàn gia quyến là điều quan trọng nhất. Hắn chẳng có chí lớn, chỉ mong tích lũy đủ tiền tài để về sau có thể rời chốn công môn, an hưởng cuộc sống sung túc.", "title": ""}, {"group": "solo", "tag": "", "name": "Mạnh Đức Khang (63 tuổi)", "rank": "Nguyên Công bộ Hữu Thị lang – Nguyên Chính tam phẩm, đã trí sĩ", "bio": "Từng đỗ tiến sĩ dưới thời Phủ Hách, thuở thiếu thời ông nổi danh bởi sự am hiểu địa lý, thủy lợi và việc xây dựng công trình. Nửa đời làm quan tại Công bộ, ông từng được giao nhiều trọng trách, môn sinh cố cựu cũng ngày một đông đảo. Trải qua những năm tháng thay triều đổi đại, nhờ kinh nghiệm cùng sự khôn khéo, ông bảo toàn được phần lớn gia nghiệp, tiếp tục được tân triều lưu dụng một thời gian. Về sau bởi tuổi tác đã cao, ông dâng sớ xin trí sĩ, trở về phủ đệ an hưởng tuổi già. Tuy chẳng còn giữ quan chức, ông vẫn có chút ảnh hưởng trong giới quan lại, thường được những người từng chịu ân đến thăm hỏi. Ông tính tình thâm trầm, đặc biệt coi trọng thanh danh, không muốn những chuyện thị phi chốn quan trường làm tổn hại đến danh tiếng nửa đời gây dựng. Nay ông chỉ mong con cháu thuận đường công danh, bản thân được sống những năm cuối đời trong cảnh phú quý, chẳng còn phải bận lòng vì thế sự.", "title": ""}, {"group": "solo", "tag": "", "name": "Hoài Tín Phương (28 tuổi)", "rank": "Hình bộ Tả Thị lang – Chính tam phẩm", "bio": "Hài tử duy nhất của Hoài Lịch - cố sư phụ mà đương kim thánh thượng rất mực kính trọng. Hoài Lịch và phu nhân năm xưa cố thủ ở Thành An Quân đợi triều Phủ Hách tới cứu trợ không thành, trước khi thất thủ chỉ kịp gửi gắm con tới chỗ Thời tướng quân. Hoài Tín Phương năm đó 15 tuổi, là thiếu niên hoài bão mang theo lý tưởng của thân phụ, cầm theo thanh kiếm tới được Thời Trấn Vũ cưu mang và nuôi dưỡng, được đích thân võ tướng chau chuốt lại đường kiếm, binh mưu, sau cùng các tướng sĩ thề trung thành, theo chân tướng quân trong binh biến. \n\nHoài Tín Phương có tài năng, cũng có bản lĩnh, trong chiến loạn lập được công lớn, cũng nhiều lần dùng trí giúp nghĩa phụ thoát khỏi thế khó. Đại Hoà thế chỗ Phủ Hách, Hoàng Đế nhớ ân sư, cũng nhớ chiến công hiển hách và lòng trung thành của Hoài tử, bèn phong nhất phẩm Quận Vương, ban hào Phúc Sơn - huyện nơi Hoài Lịch bảo vệ bá tính tới cùng, ban tước quan ….", "title": ""}];
    const OC_ALL_OFFICIALS = [...OC_FAMILY_OFFICIALS, ...OC_SOLO_OFFICIALS];
    let ocFilterGroup = 'all';
    let ocFilterTag = 'all';
    let ocFilterQuery = '';
    let ocExpandAll = false;
    function escOc(s) {
      return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }
    function renderOcTab(container) {
      const clans = [...new Set(OC_FAMILY_OFFICIALS.map(x => x.tag))];
      // Chỉ lọc theo gia tộc: trang không hiển thị quan viên thuộc phe nào.
      const tagChoices = ocFilterGroup === 'solo' ? [] : clans;
      const titledCount = OC_ALL_OFFICIALS.filter(x => x.title).length;
      container.innerHTML = `
        <div class="space-y-4">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="paper-card p-3.5 text-center border-t-2 border-t-pine">
              <div class="font-serif-title text-xl font-bold text-pine">${OC_ALL_OFFICIALS.length}</div>
              <div class="text-[11px] text-ink-muted uppercase tracking-wider mt-0.5">Tổng quan viên</div>
            </div>
            <div class="paper-card p-3.5 text-center border-t-2 border-t-pine">
              <div class="font-serif-title text-xl font-bold text-pine">${OC_FAMILY_OFFICIALS.length}</div>
              <div class="text-[11px] text-ink-muted uppercase tracking-wider mt-0.5">Quan gia tộc (${clans.length} họ)</div>
            </div>
            <div class="paper-card p-3.5 text-center border-t-2 border-t-silk-gold">
              <div class="font-serif-title text-xl font-bold text-[#8a5d21]">${OC_SOLO_OFFICIALS.length}</div>
              <div class="text-[11px] text-ink-muted uppercase tracking-wider mt-0.5">Quan viên lẻ</div>
            </div>
            <div class="paper-card p-3.5 text-center border-t-2 border-t-silk-gold">
              <div class="font-serif-title text-xl font-bold text-[#8a5d21]">${titledCount}</div>
              <div class="text-[11px] text-ink-muted uppercase tracking-wider mt-0.5">Bậc có tước vị</div>
            </div>
          </div>
          <div class="paper-card p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5" id="oc-group-pills">
                <button type="button" data-ocg="all" class="sub-pill ${ocFilterGroup==='all'?'active':''} border border-pine/20 px-3 py-1 text-xs font-medium">Tất cả (${OC_ALL_OFFICIALS.length})</button>
                <button type="button" data-ocg="family" class="sub-pill ${ocFilterGroup==='family'?'active':''} border border-pine/20 px-3 py-1 text-xs font-medium">Quan gia tộc (${OC_FAMILY_OFFICIALS.length})</button>
                <button type="button" data-ocg="solo" class="sub-pill ${ocFilterGroup==='solo'?'active':''} border border-pine/20 px-3 py-1 text-xs font-medium">Quan viên lẻ (${OC_SOLO_OFFICIALS.length})</button>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                ${tagChoices.length ? `<select id="oc-tag-select" class="rounded-lg border border-pine/25 bg-[#faf6ee] px-2.5 py-1.5 text-xs text-ink focus:outline-none focus:border-pine">
                  <option value="all">Tất cả gia tộc</option>
                  ${tagChoices.map(t => `<option value="${escOc(t)}" ${ocFilterTag===t?'selected':''}>${escOc(t)}</option>`).join('')}
                </select>` : ''}
                <input id="oc-search-input" type="search" value="${escOc(ocFilterQuery)}" placeholder="Tìm tên, chức quan, tước vị..." class="w-52 sm:w-60 rounded-lg border border-pine/25 bg-[#faf6ee] px-3 py-1.5 text-xs text-ink placeholder:text-ink-muted focus:outline-none focus:border-pine" />
                <button type="button" id="oc-expand-toggle" class="rounded-lg border border-silk-gold/45 bg-[#f3e6c8]/55 px-2.5 py-1.5 text-xs font-medium text-[#6f4a17] hover:bg-[#f3e6c8]">${ocExpandAll?'Thu gọn kịch bản':'Mở toàn văn'}</button>
              </div>
            </div>
            <div id="oc-result-meta" class="text-[11px] text-ink-muted"></div>
          </div>
          <div id="oc-cards-grid" class="grid gap-4 md:grid-cols-2"></div>
        </div>`;
      const renderCards = () => {
        const q = ocFilterQuery.trim().toLowerCase();
        const list = OC_ALL_OFFICIALS.filter(item => {
          if (ocFilterGroup !== 'all' && item.group !== ocFilterGroup) return false;
          if (ocFilterTag !== 'all' && item.tag !== ocFilterTag) return false;
          if (q) {
            const hay = (item.tag + ' ' + item.name + ' ' + item.rank + ' ' + item.title + ' ' + item.bio).toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });
        const meta = document.getElementById('oc-result-meta');
        if (meta) meta.textContent = `Hiển thị ${list.length} / ${OC_ALL_OFFICIALS.length} quan viên.`;
        const grid = document.getElementById('oc-cards-grid');
        if (!grid) return;
        if (!list.length) {
          grid.innerHTML = `<div class="paper-card p-6 md:col-span-2 text-center text-sm text-ink-muted">Không tìm thấy quan viên phù hợp với bộ lọc hiện tại.</div>`;
          return;
        }
        grid.innerHTML = list.map((item, idx) => {
          const isFam = item.group === 'family';
          const accent = isFam ? 'border-t-pine' : 'border-t-silk-gold';
          const badgeCls = isFam ? 'bg-[#e3ece6] text-pine border-pine/20' : 'bg-[#f3e6c8]/70 text-[#724b18] border-silk-gold/40';
          const shortBio = item.bio.length > 230 ? item.bio.slice(0, 230).trim() + '…' : item.bio;
          const showFull = ocExpandAll || item.bio.length <= 230;
          return `
            <article class="paper-card p-5 space-y-2.5 border-t-4 ${accent}">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  ${item.tag ? `<span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${badgeCls}">${escOc(item.tag)}</span>` : ''}
                  ${item.title ? `<span class="inline-flex items-center rounded-full border border-silk-gold/50 bg-[#faf1dd] px-2.5 py-0.5 text-[10px] font-semibold text-[#8a5d21]">${escOc(item.title)}</span>` : ''}
                </div>
                <span class="text-[10px] uppercase tracking-wider text-ink-muted">${isFam ? 'Gia tộc' : 'Quan viên lẻ'}</span>
              </div>
              <div>
                <h4 class="font-serif-title text-base font-bold text-ink">${escOc(item.name)}</h4>
                <p class="text-xs font-medium text-[#8a5d21] mt-0.5">${escOc(item.rank)}</p>
              </div>
              <div class="text-[13px] leading-relaxed text-ink/85">
                <span class="oc-bio-text">${escOc(showFull ? item.bio : shortBio)}</span>
                ${!ocExpandAll && item.bio.length > 230 ? `<button type="button" class="oc-read-more ml-1 text-xs font-semibold text-pine hover:underline" data-idx="${idx}" data-open="0">Đọc toàn văn</button>` : ''}
              </div>
            </article>`;
        }).join('');
        grid.querySelectorAll('.oc-read-more').forEach(btn => {
          btn.addEventListener('click', () => {
            const i = Number(btn.dataset.idx);
            const item = list[i];
            if (!item) return;
            const span = btn.parentElement.querySelector('.oc-bio-text');
            const isOpen = btn.dataset.open === '1';
            if (isOpen) {
              span.textContent = item.bio.slice(0, 230).trim() + '…';
              btn.textContent = 'Đọc toàn văn';
              btn.dataset.open = '0';
            } else {
              span.textContent = item.bio;
              btn.textContent = 'Thu gọn';
              btn.dataset.open = '1';
            }
          });
        });
      };
      container.querySelectorAll('#oc-group-pills [data-ocg]').forEach(btn => {
        btn.addEventListener('click', () => {
          ocFilterGroup = btn.dataset.ocg;
          ocFilterTag = 'all';
          renderOcTab(container);
        });
      });
      const sel = document.getElementById('oc-tag-select');
      if (sel) sel.addEventListener('change', () => { ocFilterTag = sel.value; renderCards(); });
      const inp = document.getElementById('oc-search-input');
      if (inp) inp.addEventListener('input', () => { ocFilterQuery = inp.value; renderCards(); });
      const exp = document.getElementById('oc-expand-toggle');
      if (exp) exp.addEventListener('click', () => { ocExpandAll = !ocExpandAll; renderOcTab(container); });
      renderCards();
    }

    function renderCourt(sub) {
      const el = document.getElementById('court-content');
      if (sub === 'oc') {
        renderOcTab(el);
        return;
      }
      if (sub === 'ceremony') {
        el.innerHTML = `
          <div class="grid gap-5 md:grid-cols-2">
            <div class="paper-card p-6 space-y-2.5 border-t-4 border-t-pine">
              <h4 class="font-serif-title text-lg font-bold text-ink">Thiết triều &amp; Nghi thức</h4>
              <p class="text-sm text-ink/85">• <strong>Đại triều:</strong> Mồng 1 và 15 (chính 1 – tòng 4 vào điện; chính 5 – tòng 9 đứng sân chầu; tả văn hữu võ).</p>
              <p class="text-sm text-ink/85">• <strong>Tiểu triều:</strong> Các ngày 2, 6, 10, 14, 18, 22, 26 hằng tháng.</p>
              <p class="text-sm text-ink/85">• <strong>5 nghi thức hành lễ:</strong> Thượng ấp, Trung ấp, Hạ ấp, Tam quỵ ngũ bái, Tam quỵ cửu khấu.</p>
            </div>
            <div class="paper-card overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-pine text-silk-light"><tr><th class="px-3 py-2.5">Phẩm trật</th><th class="px-3 py-2.5">Bào sắc</th><th class="px-3 py-2.5">Đai</th><th class="px-3 py-2.5">Hốt / Ngư phù</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  ${COURT_RANKS_ATTIRE.map(a => `<tr class="hover:bg-paper"><td class="px-3 py-2 font-semibold">${a.grade}</td><td class="px-3 py-2">${a.color}</td><td class="px-3 py-2">${a.belt}</td><td class="px-3 py-2">${a.tablet}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>`;
      } else if (sub === 'career') {
        el.innerHTML = `
          <div class="grid gap-5 md:grid-cols-2">
            <div class="paper-card p-6 space-y-2 border-l-4 border-l-silk-gold text-sm text-ink/85">
              <h4 class="font-serif-title text-lg font-bold text-ink">Nhập sĩ &amp; Khoa cử</h4>
              <p>• Khoa cử <strong>3 năm/lần</strong> (Hương thí → Hội thí → Điện thí).</p>
              <p>• Bổ nhiệm: Trạng nguyên (C6), Bảng nhãn (T6), Thám hoa (C7), Hoàng giáp (T7), Đồng Tiến sĩ (T8).</p>
              <p>• Đinh ưu: <strong>27 tháng</strong>. Trí sĩ: <strong>70 tuổi</strong> (cáo lão từ 65 tuổi).</p>
              <p>• Tản quan gồm 18 trật văn/võ.</p>
            </div>
            <div class="paper-card overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-pine text-silk-light"><tr><th class="px-3 py-2.5">Tước phong công thần</th><th class="px-3 py-2.5">Thực điền (mẫu)</th><th class="px-3 py-2.5">Thực ấp (hộ)</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  <tr><td class="px-3 py-2 font-semibold">Quốc công</td><td class="px-3 py-2">4.000</td><td class="px-3 py-2">3.000</td></tr>
                  <tr><td class="px-3 py-2 font-semibold">Quận công</td><td class="px-3 py-2">3.500</td><td class="px-3 py-2">2.000</td></tr>
                  <tr><td class="px-3 py-2 font-semibold">Huyện công</td><td class="px-3 py-2">2.500</td><td class="px-3 py-2">1.500</td></tr>
                  <tr><td class="px-3 py-2 font-semibold">Huyện hầu</td><td class="px-3 py-2">1.400</td><td class="px-3 py-2">1.000</td></tr>
                  <tr><td class="px-3 py-2 font-semibold">Huyện bá</td><td class="px-3 py-2">1.100</td><td class="px-3 py-2">700</td></tr>
                  <tr><td class="px-3 py-2 font-semibold">Huyện tử</td><td class="px-3 py-2">800</td><td class="px-3 py-2">500</td></tr>
                  <tr><td class="px-3 py-2 font-semibold">Huyện nam</td><td class="px-3 py-2">500</td><td class="px-3 py-2">300</td></tr>
                </tbody>
              </table>
            </div>
          </div>`;
      } else if (sub === 'creed') {
        el.innerHTML = `
          <div class="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            ${COURT_CREED.map((c, i) => `
              <div class="paper-card p-4 flex items-center gap-3 border-l-4 border-l-pine">
                <span class="font-cjk text-sm font-bold text-[#6e4d23]">${String(i + 1).padStart(2, '0')}</span>
                <span class="font-serif-title text-sm font-semibold text-ink">${c}</span>
              </div>`).join('')}
          </div>`;
      } else if (sub === 'organs') {
        el.innerHTML = `
          <div class="grid gap-4 md:grid-cols-2">
            <div class="paper-card p-5 space-y-2 border-t-4 border-t-pine">
              <h4 class="font-serif-title text-base font-bold text-ink">Hệ thống Văn giai</h4>
              <p class="text-xs leading-6 text-ink/85">Tam công / Tam cô, Nội các, Tông nhân phủ, Vương phủ trưởng sử ty, <strong>Lục bộ</strong> (Lại, Hộ, Lễ, Binh, Hình, Công), Ngự sử đài, Lục khoa, Thông chính sứ ty, Hàn lâm viện, Quốc tử giám, Chiêm sự phủ, <strong>Lục tự</strong> (Thái thường, Quang lộc, Thái bộc, Hồng lô, Đại lý, Thượng bảo), Trung thư khoa, Hành nhân ty, Khâm thiên giám, Thái y viện, Thượng lâm uyển giám, Giáo phường / Tăng lục / Đạo lục ty.</p>
            </div>
            <div class="paper-card p-5 space-y-2 border-t-4 border-t-seal">
              <h4 class="font-serif-title text-base font-bold text-ink">Võ quan, Kinh đô &amp; Địa phương</h4>
              <p class="text-xs leading-6 text-ink/85"><strong>Võ quan:</strong> Ngũ quân đô đốc phủ, Tam đại doanh, Cẩm y vệ &amp; thân quân vệ, Vệ chỉ huy sứ ty / Thiên hộ sở.<br/><strong>Kinh đô:</strong> Trường An quan viên, Ngũ thành binh mã chỉ huy ty.<br/><strong>Địa phương:</strong> Phủ, Án sát ty, Đô chỉ huy sứ ty, Huyện &amp; cơ quan chuyên trách.</p>
            </div>
          </div>`;
      } else {
        el.innerHTML = `
          <div class="grid gap-5 lg:grid-cols-3">
            <div class="paper-card p-5 space-y-2 border-t-4 border-t-pine lg:col-span-2">
              <h4 class="font-serif-title text-lg font-bold text-ink">7 Quyển Quốc triều thông điển (Điều 1 → 180.3)</h4>
              <div class="flex flex-wrap gap-2 text-xs">
                ${['I. Danh lệ luật', 'II. Lại luật', 'III. Hộ luật', 'IV. Lễ luật', 'V. Binh luật', 'VI. Hình luật', 'VII. Công luật'].map(q => `<span class="bg-paper-slip border border-silk-dim/40 px-2.5 py-1 font-semibold text-ink">${q}</span>`).join('')}
              </div>
              <div class="pt-2 space-y-1.5 text-xs leading-6 text-ink/85">
                <p>• <strong>Ngũ hình:</strong> Xuy (10–100 roi), Trượng (20–100), Đồ (1–3 năm), Lưu (2.000–4.000 dặm), Tử hình (giảo, trảm, xa liệt, ngũ mã).</p>
                <p>• <strong>Thập ác (không hưởng Bát nghị/ân xá):</strong> Mưu phản, Mưu đại nghịch, Mưu bạn, Ác nghịch, Bất đạo, Đại bất kính, Bất hiếu, Bất mục, Bất nghĩa, Nội loạn.</p>
                <p>• <strong>Bát nghị:</strong> Nghị thân, Nghị cố, Nghị hiền, Nghị năng, Nghị công, Nghị quý, Nghị cần, Nghị tân.</p>
                <p>• <strong>Lục tang:</strong> Cường đạo, Thiết đạo, Uổng pháp, Bất uổng pháp, Giám thủ tự đạo, Tọa tang.</p>
                <p>• <strong>Tam pháp ty:</strong> Hình bộ (định tội), Đại lý tự (phúc thẩm), Đô sát viện / Ngự sử đài (giám sát, đàn hặc, hội thẩm).</p>
                <p>• <strong>Ngũ phục:</strong> Trảm thôi (27 tháng), Tề thôi (3 năm / 1 năm / 5 tháng / 3 tháng), Đại công (9 tháng), Tiểu công (5 tháng), Ty ma (3 tháng).</p>
              </div>
            </div>
            <div class="paper-card overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-seal text-silk-light"><tr><th class="px-3 py-2.5">Tang vật (Hòa Bạc)</th><th class="px-3 py-2.5">Khung hình phạt</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  <tr><td class="px-3 py-1.5">&lt; 20 HB</td><td class="px-3 py-1.5">Xuy 50</td></tr>
                  <tr><td class="px-3 py-1.5">20 – &lt;50 HB</td><td class="px-3 py-1.5">Trượng 80</td></tr>
                  <tr><td class="px-3 py-1.5">50 – &lt;100 HB</td><td class="px-3 py-1.5">Trượng 100</td></tr>
                  <tr><td class="px-3 py-1.5">100 – &lt;250 HB</td><td class="px-3 py-1.5">Đồ 1 năm</td></tr>
                  <tr><td class="px-3 py-1.5">250 – &lt;500 HB</td><td class="px-3 py-1.5">Đồ 2 năm</td></tr>
                  <tr><td class="px-3 py-1.5">500 – &lt;1.000 HB</td><td class="px-3 py-1.5">Đồ 3 năm</td></tr>
                  <tr><td class="px-3 py-1.5">1.000 – &lt;2.500 HB</td><td class="px-3 py-1.5">Lưu 2.000 dặm</td></tr>
                  <tr><td class="px-3 py-1.5">2.500 – &lt;5.000 HB</td><td class="px-3 py-1.5">Lưu 2.500 dặm</td></tr>
                  <tr><td class="px-3 py-1.5">≥ 5.000 HB</td><td class="px-3 py-1.5">Lưu 3.000 dặm</td></tr>
                </tbody>
              </table>
              <p class="p-3 text-[11px] text-ink-muted">Chỉ dùng Hòa Bạc định giá tang vật; Hòa Kim không quy đổi.</p>
            </div>
          </div>`;
      }
    }

    // ==================== RENDER: HOÀNG THẤT, GIA TỘC & HÔN SỰ ====================
    function renderDynasty(sub) {
      const el = document.getElementById('dynasty-content');
      if (sub === 'royal') {
        el.innerHTML = `
          <div class="grid gap-5 md:grid-cols-2">
            <div class="paper-card p-6 space-y-3 border-t-4 border-t-silk-gold">
              <h4 class="font-serif-title text-lg font-bold text-ink">Đế hệ thi (16 chữ)</h4>
              <div class="bg-pine-deep p-4 text-center space-y-2 border border-silk-gold/40">
                <div class="font-cjk text-lg sm:text-xl text-silk-light">國泰永隆昌 · 江山萬世長</div>
                <div class="font-cjk text-lg sm:text-xl text-silk-light">文明開盛世 · 海宇慶安祥</div>
              </div>
              <p class="text-xs italic text-ink-muted text-center">Quốc thái vĩnh long xương — Giang sơn vạn thế trường — Văn minh khai thịnh thế — Hải vũ khánh an tường.</p>
            </div>
            <div class="paper-card p-6 space-y-2 border-t-4 border-t-pine text-xs leading-6 text-ink/85">
              <h4 class="font-serif-title text-lg font-bold text-ink">Thực ấp &amp; Túc vệ Hoàng thất</h4>
              <p>• <strong>Thân vương (Chính 1):</strong> Thực ấp 10.000 hộ, 800 túc vệ.</p>
              <p>• <strong>Quận vương (Tòng 1):</strong> Thực ấp 6.000 hộ, 600 túc vệ.</p>
              <p>• <strong>Đại Trưởng công chúa (C1):</strong> 4.000 hộ, 400 phủ vệ.</p>
              <p>• <strong>Trưởng công chúa (C1):</strong> 3.000 hộ, 300 phủ vệ.</p>
              <p>• <strong>Công chúa (C1):</strong> 2.000 hộ, 200 phủ vệ.</p>
              <p>• <strong>Đông cung:</strong> Hoàng thái tử phi, Lương đệ, Lương viên, Thừa huy, Chiêu huấn, Phụng nghi.</p>
            </div>
          </div>
          <div class="mt-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-silk-gold/30 pb-2">
              <h4 class="font-serif-title text-lg font-bold text-silk-light">Tông thất &amp; Hoàng duệ công khai</h4>
              <span class="text-[11px] text-ink-mist">Hồ sơ công khai</span>
            </div>
            <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-silk-gold">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Thời Trấn Vũ — Thừa Nguyên Hoàng Đế</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-silk-gold/60 bg-silk-light/50 text-ink">44 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Thiên tử · Hoàng Đế</div>
                <p class="text-xs leading-5 text-ink/85">Đại công tử Thời gia, bái danh tướng Hoài Lịch làm sư phụ; dấy binh lật đổ Phủ Hách, lập triều Đại Hòa, xưng Thừa Nguyên Hoàng Đế.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-pine">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Thời Hoằng Nghị — Thái tử</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-pine/40 bg-jade/15 text-ink">22 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Thượng phẩm Thái tử · Đại hoàng tử (thân mẫu Kỷ Hoàng hậu)</div>
                <p class="text-xs leading-5 text-ink/85">Đích trưởng tử đương triều, tinh thông binh quyền và mưu lược; kề vai cùng phụ hoàng trong binh biến, được sắc lập Thái tử một năm sau khi đăng cơ.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-seal">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Vĩnh Xương Công chúa</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-seal/40 bg-seal/10 text-ink">22 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-seal">Chính nhất phẩm · Nhị hoàng nữ (thân mẫu Kỷ Hoàng hậu)</div>
                <p class="text-xs leading-5 text-ink/85">Đích trưởng công chúa, nổi danh “đệ nhất kỳ nữ kinh thành”, sở trường đánh cờ; từng đi liên hôn Nam quốc rồi được đưa trở về Đại Hòa.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-pine">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Tam Hoàng tử</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-pine/40 bg-jade/15 text-ink">18 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Hoàng tử · Thân mẫu Chương Hữu Nga anh Tống thị</div>
                <p class="text-xs leading-5 text-ink/85">Song thai long phụng cùng Văn Uyên Công chúa; tính ôn hòa, văn chương nổi bật nhất trong ba vị hoàng tử sinh trước binh biến, thường cứu trợ thiên tai.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-silk-gold">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Văn Uyên Công chúa</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-silk-gold/60 bg-silk-light/50 text-ink">18 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Chính nhất phẩm · Tứ hoàng nữ (thân mẫu Chương Hữu Nga anh Tống thị)</div>
                <p class="text-xs leading-5 text-ink/85">Song thai cùng Tam Hoàng tử; tinh thông cầm kỳ thi họa, xuất sắc tài đối thơ, chuyên tâm phò trợ bào huynh.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-pine">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Ngũ Hoàng tử</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-pine/40 bg-jade/15 text-ink">17 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Hoàng tử · Dưỡng mẫu Chiêu Tả Nga anh Quý thị</div>
                <p class="text-xs leading-5 text-ink/85">Sinh mẫu mất sau khi sinh, được Quý thị nuôi dưỡng từ nhỏ; tính cẩn trọng, âm trầm, giỏi mưu kế và giữ mối giao tình sâu với Vĩnh Xương Công chúa.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-pine/60">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Lục Hoàng tử</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-ink/20 bg-paper text-ink">5 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Hoàng tử · Thân mẫu Chương Hữu Nga anh Tống thị</div>
                <p class="text-xs leading-5 text-ink/85">Hoàng tử đầu tiên sinh ra sau khi đăng cơ; sinh non nên thể chất yếu nhưng tính trầm ổn, thông minh, thuộc nhiều thi thư.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-seal/60">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Thất Hoàng nữ</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-ink/20 bg-paper text-ink">4 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-seal">Hoàng nữ · Thân mẫu Kỷ Hoàng hậu</div>
                <p class="text-xs leading-5 text-ink/85">Đích nữ đầu tiên sinh ra sau binh biến; năng động, ham chơi, nhận trọn sự sủng ái của trung cung và thánh thượng.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-pine/60">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Bát Hoàng tử</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-ink/20 bg-paper text-ink">3 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Hoàng tử · Thân mẫu Huệ Quý nhân Nghiêm thị</div>
                <p class="text-xs leading-5 text-ink/85">Khỏe mạnh, thông minh lanh lợi; được thân mẫu xuất thân thư hương Nghiêm gia dạy dỗ lễ nghi từ sớm.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-seal/60">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Cửu Hoàng nữ</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-ink/20 bg-paper text-ink">2 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-seal">Hoàng nữ · Thân mẫu Triệu Trinh viên, nghĩa mẫu Đoan Quý nghi Tô thị</div>
                <p class="text-xs leading-5 text-ink/85">Hoạt bát, ít quấy khóc, bập bẹ thỉnh an; được Đoan Quý nghi chăm sóc chu đáo tại cung.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-silk-gold">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Thời Thuấn Luân — Tín Vương</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-silk-gold/60 bg-silk-light/50 text-ink">39 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Chính nhất phẩm Thân vương · Tả thị lang Lại bộ</div>
                <p class="text-xs leading-5 text-ink/85">Nhị công tử Thời gia, hoàng đệ thánh thượng; xuất thân quan văn nhã nhặn, phò tá huynh trưởng lập triều Đại Hòa.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-silk-gold">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Thời Cảnh Hành — Ninh Vương</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-silk-gold/60 bg-silk-light/50 text-ink">36 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Chính nhất phẩm Thân vương · Tông Nhân lệnh</div>
                <p class="text-xs leading-5 text-ink/85">Tam công tử Thời gia, nổi danh mỹ nam kinh thành, chung thủy với chính thất Kỷ thị (đã mất); Quận chúa được đón vào cung chăm sóc.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-pine">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Hoài Tín Phương — Phúc Sơn Vương</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-pine/40 bg-jade/15 text-ink">28 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-pine">Tòng nhất phẩm Quận vương · Tả thị lang Hình bộ</div>
                <p class="text-xs leading-5 text-ink/85">Đích tử cố danh tướng Hoài Lịch, được Hoàng đế nuôi dưỡng từ năm 15 tuổi; lập công lớn trong binh biến, phong Vương khác họ đầu tiên của Đại Hòa.</p>
              </div>
              <div class="paper-card p-4 space-y-1.5 border-t-4 border-t-seal">
                <div class="flex items-start justify-between gap-2">
                  <div class="font-serif-title text-sm font-bold text-ink">Quý thị — Phúc Sơn Vương phi</div>
                  <span class="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 border border-seal/40 bg-seal/10 text-ink">26 tuổi</span>
                </div>
                <div class="text-[11px] font-medium text-seal">Chính nhất phẩm Phi · Đích nữ Quý thị</div>
                <p class="text-xs leading-5 text-ink/85">Chất nữ Chiêu Tả Nga anh, tính cương trực, từng vung kiếm cứu dân giữa binh biến; kết duyên cùng Phúc Sơn Vương, hiện có hai tiểu thư và đang mang thai con thứ ba.</p>
              </div>
            </div>
          </div>`;
      } else if (sub === 'clan-tier') {
        el.innerHTML = `
          <div class="grid gap-5 md:grid-cols-3">
            <div class="paper-card p-6 space-y-2 border-t-4 border-t-seal">
              <div class="text-xs font-semibold uppercase tracking-wider text-seal">Hạng I</div>
              <h4 class="font-serif-title text-xl font-bold text-ink">Đại tộc</h4>
              <ul class="space-y-1 text-xs leading-6 text-ink/85">
                <li>• Tối thiểu <strong>15 nhân khẩu</strong> chính tộc.</li>
                <li>• Đặc quyền: 1 lô đất loại 1; tối đa 4 quan viên, 3 hậu phi, 3 chính thê tông thất.</li>
                <li>• Duy trì: <strong>10.000 HB / tháng</strong>.</li>
              </ul>
            </div>
            <div class="paper-card p-6 space-y-2 border-t-4 border-t-pine">
              <div class="text-xs font-semibold uppercase tracking-wider text-pine">Hạng II</div>
              <h4 class="font-serif-title text-xl font-bold text-ink">Trung tộc</h4>
              <ul class="space-y-1 text-xs leading-6 text-ink/85">
                <li>• Tối thiểu <strong>10 nhân khẩu</strong> chính tộc.</li>
                <li>• Đặc quyền: 1 lô đất loại 2; tối đa 3 quan viên, 2 hậu phi, 2 chính thê tông thất.</li>
                <li>• Duy trì: <strong>7.000 HB / tháng</strong>.</li>
              </ul>
            </div>
            <div class="paper-card p-6 space-y-2 border-t-4 border-t-silk-gold">
              <div class="text-xs font-semibold uppercase tracking-wider text-[#6e4d23]">Hạng III</div>
              <h4 class="font-serif-title text-xl font-bold text-ink">Tiểu tộc</h4>
              <ul class="space-y-1 text-xs leading-6 text-ink/85">
                <li>• Tối thiểu <strong>5 nhân khẩu</strong> chính tộc.</li>
                <li>• Đặc quyền: 1 lô đất loại 3; tối đa 2 quan viên, 1 hậu phi, 1 chính thê tông thất.</li>
                <li>• Duy trì: <strong>5.000 HB / tháng</strong>.</li>
                <li class="text-ink/70">• Thân quyến/người lưu trú lâu dài chỉ ghi nhận thường trú, không nhập hộ tịch chính tộc.</li>
              </ul>
            </div>
          </div>
          <div class="mt-4 paper-card p-4 border-l-4 border-l-pine text-xs leading-6 text-ink/85 space-y-1.5">
            <p><strong>Nguyên tắc phân loại &amp; duy trì:</strong> Phân loại dựa trên <strong>số lượng nhân khẩu</strong> đăng ký với XX Phủ — không thể hiện địa vị, danh tiếng hay thực quyền. Các vị trí chỉ giới hạn số lượng, không giới hạn phẩm vị; phẩm vị dựa trên kịch bản cá nhân/gia tộc và cần được QTV phê duyệt.</p>
            <p>Nếu không đủ điều kiện duy trì, QTV sẽ quay random <strong>bất lợi</strong> (thu hồi nhà/đất, nộp tiền phạt, nhận tình tiết bất lợi...). Gọi <strong>x</strong> là phần trăm không đạt yêu cầu:</p>
          </div>
          <div class="mt-4 grid gap-4 md:grid-cols-3">
            <div class="paper-card p-5 space-y-2 border-t-4 border-t-pine">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-pine">Mức thấp · x ≤ 50%</div>
              <h5 class="font-serif-title text-base font-bold text-ink">Tổn thất nhỏ</h5>
              <p class="text-[11px] text-ink/70">Ảnh hưởng danh tiếng/lợi ích trước mắt, chưa đe dọa căn cơ.</p>
              <ul class="space-y-1 text-xs leading-5 text-ink/85">
                <li>• Đồng liêu gièm pha</li>
                <li>• Dâng sớ bị bác bỏ (1 lần)</li>
                <li>• Bị giáng trách trước triều (1 lần)</li>
                <li>• Bị cắt giảm bổng lộc</li>
                <li>• Bị hủy bỏ hôn ước</li>
                <li>• Gia nhân phạm lỗi</li>
                <li>• Bị đối thủ tranh công</li>
                <li>• Bị điều chuyển chức vụ</li>
                <li>• Quân lương hoặc vật tư thất thoát ít</li>
              </ul>
            </div>
            <div class="paper-card p-5 space-y-2 border-t-4 border-t-silk-gold">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-[#6e4d23]">Mức trung bình · 50% &lt; x ≤ 80%</div>
              <h5 class="font-serif-title text-base font-bold text-ink">Tổn thất đáng kể</h5>
              <p class="text-[11px] text-ink/70">Ảnh hưởng trực tiếp địa vị, quyền thế, tài sản, tiền đồ.</p>
              <ul class="space-y-1 text-xs leading-5 text-ink/85">
                <li>• Ngự sử đàn hặc</li>
                <li>• Bị tố tham ô</li>
                <li>• Bị điều khỏi kinh thành</li>
                <li>• Bị thu hồi ruộng đất, một phần điền sản</li>
                <li>• Con cháu phạm tội</li>
                <li>• Bị nghi kết bè kết phái, tranh đấu đảng phái</li>
                <li>• Bị đình chỉ chức vụ để chờ tra xét</li>
              </ul>
            </div>
            <div class="paper-card p-5 space-y-2 border-t-4 border-t-seal">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-seal">Mức cao · 80% &lt; x ≤ 100%</div>
              <h5 class="font-serif-title text-base font-bold text-ink">Tổn thất nghiêm trọng</h5>
              <p class="text-[11px] text-ink/70">Đe dọa trực tiếp đến địa vị và căn cơ gia tộc.</p>
              <ul class="space-y-1 text-xs leading-5 text-ink/85">
                <li>• Bị kết tội mưu nghịch, tham gia phản loạn</li>
                <li>• Bị quy kết thông đồng ngoại bang</li>
                <li>• Bị tước đoạt quyền thế tập tước vị</li>
                <li>• Bị tịch biên gia sản</li>
                <li>• Bị lưu đày, ép giải giáp hồi hương</li>
                <li>• Bị truất bỏ quan tịch</li>
                <li>• Bị nghi nuôi dưỡng tư binh, tích trữ binh khí</li>
                <li>• Gia chủ bị cách chức, bắt giữ chờ xét xử</li>
              </ul>
            </div>
          </div>
          <p class="mt-3 text-[11px] leading-5 text-ink/75 italic">Lưu ý: Tình tiết bất lợi được QTV giới hạn theo thân phận, chức vị và hoàn cảnh gia tộc (ví dụ: võ gia gặp biến cố về quân lương, binh quyền; quan gia gặp biến cố về quan trường, công vụ).</p>`;
      } else if (sub === 'clans') {
        el.innerHTML = `
          <div class="grid gap-4 sm:grid-cols-2">
            ${CLANS_DATA.map(c => `
              <article class="paper-card p-5 space-y-2 border-l-4 border-l-pine">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h4 class="font-serif-title text-base font-bold text-ink">${c.id}. ${c.name}</h4>
                  <span class="bg-paper-slip px-2 py-0.5 text-[10px] font-semibold text-pine">${c.tag}</span>
                </div>
                <p class="text-xs leading-6 text-ink/85">${c.summary}</p>
                ${Array.isArray(c.full) && c.full.length ? `
                  <details class="group pt-2 border-t border-pine/15">
                    <summary class="cursor-pointer select-none text-[11px] font-semibold text-pine hover:text-seal transition-colors flex items-center gap-1.5">
                      <span>Đọc kịch bản gia tộc đầy đủ</span>
                      <span class="text-[10px] transition-transform group-open:rotate-180">▼</span>
                    </summary>
                    <div class="mt-2.5 space-y-2 text-xs leading-6 text-ink/85">
                      ${c.full.map(para => `<p>${para}</p>`).join('')}
                    </div>
                  </details>` : ''}
              </article>`).join('')}
          </div>
          <div class="mt-4 paper-card p-4 border-l-4 border-l-silk-gold text-xs leading-6 text-ink/85">
            <strong>Các nhánh ghi chú nhanh trong hồ sơ gốc:</strong>
            <strong>Lương gia</strong> (văn — Diệp Phong, có thể đi lẻ hoặc lập gia) ·
            <strong>Triệu gia</strong> (Thượng — thương) ·
            <strong>Đậu gia</strong> (Bá — thương).
          </div>`;
      } else {
        el.innerHTML = `
          <div class="grid gap-5 md:grid-cols-2">
            <div class="paper-card p-6 space-y-2.5 border-t-4 border-t-pine text-xs leading-6 text-ink/85">
              <h4 class="font-serif-title text-lg font-bold text-ink">Định chế Chính thất &amp; Thiếp thất</h4>
              <p>• <strong>Chính thất chi lễ:</strong> Nam tử chưa thú chính thê không được nạp thiếp. Đầy đủ <strong>Tam thư Lục lễ</strong> (Nạp thái, Vấn danh, Nạp cát, Nạp trưng, Thỉnh kỳ, Thân nghênh), đón qua chính môn, ghi tông phổ.</p>
              <p>• <strong>Thiếp thất chi chế:</strong> Nhập cửa phụ, giản lược nghi lễ, không vượt quyền chủ mẫu. Xuất thân nô tịch phải có thủ tục giải trừ riêng.</p>
              <p>• <strong>Danh phận:</strong> Chính thất và thứ thất phân định rõ ràng theo gia pháp, không được lấy tư tình làm cớ đảo lộn lễ giáo.</p>
              <p>• <strong>Hòa ly / Hưu thê:</strong> Trường hợp thê tử phạm một trong Thất xuất, phu quân có quyền đệ đơn xin hòa ly hoặc hưu thê theo gia pháp. Tuy nhiên, nếu thuộc Tam bất khứ (đã phụng dưỡng cha mẹ chồng mà nay không còn nơi nương tựa; đã cùng phu quân chịu tang ba năm; lấy nhau khi nghèo khó nay phú quý) thì không được tùy tiện xuất thê.</p>
            </div>
            <div class="paper-card p-6 space-y-2.5 border-t-4 border-t-seal text-xs leading-6 text-ink/85">
              <h4 class="font-serif-title text-lg font-bold text-ink">Điều kiện nhận Hôn thư</h4>
              <p>Để được BQT cấp Hôn thư chính thức, đôi bên cần đáp ứng đồng thời:</p>
              <ul class="space-y-1.5 pl-4 list-disc">
                <li>Mỗi người chơi tích lũy tối thiểu <strong>40 cmts role hợp lệ</strong> (không bị khấu trừ sau khi nhận hôn thư).</li>
                <li>Có ít nhất <strong>20 cmts role / người</strong> tương tác trực tiếp với đối phương.</li>
                <li>Có mạch tình cảm hợp lý (gặp mặt trực tiếp, hồi tưởng quá khứ, v.v.).</li>
              </ul>
            </div>
          </div>`;
      }
    }

    // ==================== EMBEDDED DATASETS FROM USER ZIPS ====================
    const MAT_VONG_DATA = [{"id": 1, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "BÓNG MA ÁO TRẮNG", "text": "Đêm nào đúng giờ Hợi tại hoa viên và đình cạnh ao sen cũng vang lên tiếng khóc thút thít ai oán, có bóng người mặc áo trắng lướt qua rồi biến mất.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 2, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "CUNG NHÂN MẤT TÍCH", "text": "Gần đây phòng giặt và phòng quét dọn liên tiếp có vài cung nhân biến mất không rõ tung tích, lời đồn trong cung đều nói bị ma nữ bắt hồn.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 3, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "XUẤT CUNG HÀNG THÁNG", "text": "A Trúc, cung nữ thân cận của Lan phi, mất tích ngay sau ngày cung nhân được phép xuất cung hằng tháng để mua sắm vật dụng.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 4, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "HƯƠNG LIỆU CỬA TÂY", "text": "Chủ quán tạp hóa đối diện cửa Tây nhớ rõ trưa hôm đó A Trúc từng ghé mua hai gói hương liệu rồi vội vã quay về hướng cổng cung.", "time": "Ngày 1 - Ngày 4", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 5, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "TRẦN PHI ÉP CUNG", "text": "Trần phi từng sảy thai, vốn có hiềm khích chuyện cũ trong hậu cung nên đang lấy cớ cung nhân mất tích để gây sức ép đòi Hoàng hậu sớm khép án.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 6, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "PHONG VĂN", "box": "MA MA SỐT SẮNG", "text": "Tào ma ma quản lý phòng giặt tỏ ra vô cùng sốt sắng hỗ trợ tìm kiếm A Trúc, nhưng lại liên tục dặn dò cung nhân không được đồn thổi chuyện ma quỷ.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 7, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "GÀI", "box": "OÁN HỒN CUNG LẠNH", "text": "Đám thái giám quét dọn rỉ tai nhau rằng khu lãnh cung cũ có oán hồn cung phi bị xử tử từ thời Phủ Hách hiện về quấy nhiễu tân triều.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 8, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Hậu cung ma nữ", "lvl": "GÀI", "box": "TRẦN PHI BÁO THÙ", "text": "Lời đồn trà dư tửu hậu trong hậu cung cho rằng Trần phi muốn dằn mặt Hoàng hậu nên đã ngầm sai người bắt cóc cung nữ của Lan phi.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 9, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "SỔ CỬA TÂY SỬA", "text": "Sổ ghi chép xuất nhập tại cửa Tây có tên A Trúc lúc rời cung, nhưng dòng ghi giờ quay trở lại có vết cạo sửa và đè mực mới lên.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "10"}, {"id": 10, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "GIỎ ĐỒ AO SEN", "text": "Dưới đáy ao sen cạnh đình hoa viên vớt được chiếc giỏ mây của A Trúc còn nguyên hai gói hương liệu, mắc kèm một ống tre rỗng buộc dây gai.", "time": "Ngày 2 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "10"}, {"id": 11, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "ỐNG TRE THỦY ĐẠO", "text": "Khu vực quanh đình hoa viên nối thông với hệ thống ống dẫn thủy đạo cũ bỏ hoang; lính tuần từng thấy đoạn ống tre lạ giấu sát miệng cống ngầm.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 12, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "GIẾNG CẠN LÃNH CUNG", "text": "Từ lối mòn hoa viên hướng về khu lãnh cung cũ có vệt bùn rêu kéo dài bất thường, dẫn thẳng tới miệng một chiếc giếng cạn ít người bén mảng.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 13, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "VẢI THÔ MÙI HƯƠNG", "text": "Ở hiện trường sót lại một mảnh vải thô màu trắng dệt theo kiểu riêng của các tín đồ đạo quán, trên sợi vải còn vương mùi hương trầm khá lạ.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 14, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "LƯỢC VỤ", "box": "HẸN HÒ HOA VIÊN", "text": "Cung nhân trực đêm từng thoáng thấy bóng một vị thân vương lén lút ra vào đình nghỉ mát ở hoa viên sau giờ Tuất, trùng lúc Hoàng hậu tạm hoãn lục soát.", "time": "Ngày 2 - Ngày 5", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}, {"id": 15, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "GÀI", "box": "LỆNH CẤM HOÀNG HẬU", "text": "Thị vệ tuần đêm rỉ tai nhau rằng Hoàng hậu từng ban mật lệnh hạn chế lính tuần bén mảng tới khu vực đình hoa viên và ao sen sau giờ Hợi.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 16, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Cung nhân A Trúc", "lvl": "GÀI", "box": "THÂN PHẬN LAN PHI", "text": "Sổ sách cũ ghi nhận Lan phi thực chất là nghĩa nữ của một vị quan thời tiền triều Phủ Hách, gần đây có nhiều biểu hiện bất thường sau vụ mất tích.", "time": "Suốt vụ án", "acc": "18", "canDel": "KHÔNG", "delLim": "0"}, {"id": 17, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "CÂY TRÂM LIỄU MAI", "text": "Dưới khu vực lãnh cung cũ tìm thấy một cây trâm cài tóc kiểu dáng thời Phủ Hách; biên lai Nội vụ phủ ghi nhận kiểu trâm này từng cấp cho cung nhân tên Mai.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}, {"id": 18, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "BI KỊCH NĂM XƯA", "text": "Bà Lưu, cung nhân già về hưu từ thời Phủ Hách, vẫn nhớ mười mấy năm trước từng có một cung nữ họ Liễu biến mất kỳ lạ kèm lời đồn hậu cung có ma ám.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}, {"id": 19, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "TÍN VẬT CAO TAM", "text": "Trong phòng giặt của Tào ma ma có giấu một món tín vật cũ khắc chữ Cao theo lối chế tác thời tiền triều, dường như từng thuộc về một công tử Cao gia.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 20, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "MẬT THƯ YẾN TIỆC", "text": "Một mảnh giấy gửi từ ngôi chùa Thái Bình Đạo ngoài thành nhắc tới việc chờ hậu cung rối loạn để thuận tiện hành sự vào đúng dịp triều đình mở yến tiệc.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 21, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "THỊ VỆ KHAI THẬT", "text": "Thị vệ Trương gác cửa Tây gần đây bỗng dưng có khoản bạc lẻ tiêu xài bất minh và tỏ ra hoảng hốt mỗi khi có người nhắc tới cuốn sổ xuất nhập.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}, {"id": 22, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "PHÁ CỤC", "box": "YẾN PHI TU HÀNH", "text": "Sau biến cố đầu triều, một vị cựu phi tần từng có họ hàng xa với Cao gia đã lui về tu hành tại chùa Thái Bình Đạo ngoài thành nhưng vẫn giữ liên lạc vào cung.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}, {"id": 23, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "GÀI", "box": "GIÁO PHÁI MƯU PHẢN", "text": "Một bức sớ nháp tại chùa ngoài thành nhắc tới việc tập hợp tín đồ cũ của Thái Bình Đạo, dễ khiến người đọc nghi ngờ cả giáo phái đang mưu đồ lớn.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 24, "case": "VỤ ÁN 1A: HẬU CUNG & CHÙA THÁI BÌNH ĐẠO", "kw": "Chùa Thái Bình", "lvl": "GÀI", "box": "ĐỘC DƯỢC TRẦN GIA", "text": "Thầy thuốc thái y viện nhận xét trong số hương liệu vớt dưới ao sen có lẫn mùi thảo dược an thần vốn thường được dùng trong phủ đệ nhà Trần phi.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 25, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "TIN ĐỒN BẢO VẬT", "text": "Giang hồ rộ tin đồn trong hoàng cung đang cất giữ kho báu lớn từ tiền triều, cấm quân lại lơ là nên lính canh phòng vệ các cửa rất lỏng lẻo.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 26, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "YẾN TIỆC MỒI NHỬ", "text": "Triều đình bất ngờ mở đại yến trong cung, tuyên bố bất cứ hào kiệt nào vượt qua vòng lính canh tiến vào sảnh tiệc đều được ban thưởng trọng hậu.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 27, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "TRUYỀN ĐƠN QUÂN KHỐ", "text": "Tại bàn quản kho ở Quân khố hoàng cung xuất hiện nhiều tờ truyền đơn phao tin ma quấy phá hậu cung, khiến tinh thần cấm quân trực đêm dao động.", "time": "Ngày 1 - Ngày 4", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 28, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "PHỦ CAO NIÊM PHONG", "text": "Dinh thự Cao gia tại kinh thành bị niêm phong bỏ hoang từ sau cuộc thanh trừng đầu triều, bên ngoài vẫn còn dấu niêm phong của quân đội tân triều.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 29, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "HÀN HUÂN LẬP CÔNG", "text": "Tướng quân Hàn Huân là người trực tiếp dẫn quân tiêu diệt Cao gia đầu triều và dâng sớ tố cáo gia tộc này tội mưu phản nên được trọng thưởng.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 30, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "PHONG VĂN", "box": "THẨM GIA QUY PHỤC", "text": "Thẩm gia vốn là thế gia quan văn tiền triều Phủ Hách, nhưng ngay khi tân triều thành lập đã lập tức quy phục và được cất nhắc vào vị trí trọng yếu.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 31, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "GÀI", "box": "BẢN ĐỒ KHO BÁU", "text": "Một tấm bản đồ vẽ sơ đồ hầm ngầm dưới Quân khố lan truyền ở chợ đen, chỉ dẫn vị trí được đồn là nơi cất giấu vàng bạc của tiên đế Phủ Hách.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 32, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Bảo vật hoàng cung", "lvl": "GÀI", "box": "DIỆP PHONG TỪ CHỐI", "text": "Quan văn tiền triều Diệp Phong từ chối mọi chức tước tân triều ban tặng và gần đây thường qua lại với nhóm hào kiệt giang hồ mới kéo về kinh thành.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 33, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "LỆNH BÀI CẤM QUÂN", "text": "Sổ sách Quân khố ghi nhận một vài lệnh bài tuần tra của cấm quân bị thất lạc và có dấu hiệu bị làm giả tuồn ra ngoài trước ngày mở đại yến.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "10"}, {"id": 34, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "MẬT CHỈ TÍCH LƯƠNG", "text": "Dưới từ đường phủ Cao gia hoang có dấu hiệu từng tồn tại một căn hầm bí mật cất giữ văn thư đóng ấn riêng của tiên đế Phủ Hách về việc tích lương.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 35, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "NÉT CHỮ TỐ CÁO", "text": "Khi đặt bản sao tờ tố cáo Cao gia mưu phản cạnh sổ sách quân vụ cũ, người trong cuộc nhận ra lối viết và nét bút có điểm tương đồng kỳ lạ với một võ tướng đương triều.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 36, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "BIÊN NHẬN THẨM PHỦ", "text": "Trong thư phòng phủ Thẩm gia có lưu giữ một bản sao tờ tố cáo Cao gia kèm theo ghi chép về một khoản bạc lớn chuyển tới từ một võ tướng.", "time": "Ngày 2 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}, {"id": 37, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "VŨ KHÍ HÀNH LÝ", "text": "Trong đống hành lý của đoàn khách dự yến tiệc có giấu một thanh đoản đao khắc ký hiệu cổ của gia tộc họ Cao, cho thấy có người mang dấu tích Cao gia đã lọt vào cung.", "time": "Ngày 3 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}, {"id": 38, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "LƯỢC VỤ", "box": "HUYẾT THƯ HOÀI LỊCH", "text": "Kho hồ sơ mật Binh bộ còn lưu bản tấu sớ cầu viện đẫm máu gửi từ Thành An Quân năm 885 nhưng có dấu hiệu bị hoạn quan tiền triều gác lại.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 39, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "GÀI", "box": "CỜ RÁCH D CHÂU", "text": "Một cựu binh Tận Trung quân lưu giữ lá cờ rách cuối cùng của Phủ Hách tại D châu, vẫn mang oán hận cho rằng Vương Việt đã bỏ mặc đồng đội năm xưa.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 40, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Oan án Cao gia", "lvl": "GÀI", "box": "THÍCH KHÁCH GIANG HỒ", "text": "Lính gác cổng cung khai báo rằng đám người khả nghi lảng vảng quanh khu vực yến tiệc trông giống băng đảng thảo khấu miền Nam được thuê tới gây rối.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 41, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "THƯ CAO NHỊ GIA", "text": "Tại chòi người giữ mộ nghĩa trang Cao gia có cất một bức thư cũ nhắc tới việc người em thứ trong họ Cao từng qua lại với Hàn Huân vì lo cho con gái gả xa.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}, {"id": 42, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "THƯ CẦU CỨU LỜ", "text": "Trong đống thư từ cũ còn sót lại một phong thư của tiểu thư Cao gia gả sang nhà Chu Thâm gửi về kinh cầu cứu cho phụ thân nhưng không có hồi âm.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}, {"id": 43, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "CON TIN CHU KHẢI", "text": "Chiếu chỉ năm 895 trong kho hồ sơ ghi lại việc triều đình Phủ Hách từng triệu công thần Chu Khải về kinh giữa lúc chiến sự Hà Tây đang căng thẳng.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}, {"id": 44, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "ĐƠN THUỐC CHU THÂM", "text": "Biên bản khám nghiệm và đơn thuốc năm 899 trong kho mật Binh bộ ghi chép những chi tiết bất thường quanh cái chết của công thần Chu Thâm trước khi bị kết tội.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 45, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "BẤT HÒA VƯƠNG TÀI", "text": "Cựu binh Hà Tây kể lại rằng từ thời binh biến, Vương Việt và Vương Tài đã có quan điểm trái ngược nhau về việc dùng vũ lực hay hòa hoãn với Nam Quốc.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}, {"id": 46, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "PHÁ CỤC", "box": "MẬT LỆNH RÚT QUÂN", "text": "Mật lệnh điều quân biên ải năm 885 có ấn triều Phủ Hách cho thấy nguồn cơn dẫn tới thảm cảnh tại Thành An Quân trước khi Vương Việt khởi binh.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}, {"id": 47, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "GÀI", "box": "THƯ CẦU VIỆN GIẢ", "text": "Một bản sao tấu sớ lưu truyền ở quán trọ ngoại thành rêu rao rằng chính Vương Việt đã chặn đường lương thảo của Hoài Lịch để mưu đoạt binh quyền Hà Tây.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 48, "case": "VỤ ÁN 1B: OAN ÁN CAO GIA & YẾN TIỆC THÍCH KHÁCH", "kw": "Binh biến Hà Tây", "lvl": "GÀI", "box": "TÀN DƯ HỌ CAO", "text": "Lời khai của một tên lính gác cổng thành cho rằng người của Cao gia vẫn đang chiêu mộ tử sĩ ngoài thành để tập kích hoàng cung thêm lần nữa.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 49, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "ĐỒNG DAO TRƯỜNG SINH", "text": "Bài đồng dao trẻ con hát khắp chợ Thanh Châu mỉa mai tân đế tích lương cầu thuốc trường sinh, bòn rút từng đồng tiền cũ của dân nghèo.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 50, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "SẠP PHÁT LƯƠNG DÂN", "text": "Lâm Bách bán sạch gia sản dựng sạp phát cháo gạo miễn phí cho dân đói Thanh Châu, ban đêm còn dạy trai tráng quyền cước tự vệ trước gia đinh Thượng gia.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 51, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "TỜ SẤM TRÀ QUÁN", "text": "Tờ sấm truyền lời đồn trường sinh dán tại trà quán Thanh Châu có nét chữ sắc sảo kèm thói quen móc đuôi chữ đặc trưng; người rao tin khai được thuê từ phủ lớn.", "time": "Ngày 1 - Ngày 4", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 52, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "NHÀ BỐN PHÒNG NGỦ", "text": "Nhà riêng của Lâm Bách chỉ có hai mẹ con sinh sống nhưng lại bố trí tới bốn phòng ngủ riêng biệt, trong đó có một căn phòng khóa kín phủ bụi dày.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 53, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "QUAN PHỦ CƯỚP TIỀN", "text": "Nho sinh địa phương tố cáo quan tham Thanh Châu lợi dụng lệnh đổi tiền tỉ giá một phần ba để tịch thu trắng trợn tiền cũ của dân, phạt trượng người làm thơ than oán.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 54, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "PHONG VĂN", "box": "ĐẦU CƠ LƯƠNG THỰC", "text": "Kho lương Thượng gia tại Thanh Châu chất đầy thóc gạo, củi gỗ gom giá rẻ; Thượng gia chủ tỏ ra căm ghét Lâm Bách vì việc phát lương miễn phí làm tụt giá lúa.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 55, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "GÀI", "box": "QUAN THANH QUA LẠI", "text": "Lính tuần khai báo từng bắt gặp một viên thanh quan địa phương lén lút ra vào nhà riêng của Lâm Bách vào ban đêm như đang bàn chuyện kín.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 56, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Lâm Bách Thanh Châu", "lvl": "GÀI", "box": "BÀI THƠ PHẢN LOẠN", "text": "Trong hòm sách của nhóm nho sinh hay tụ tập gần sạp phát lương có nhiều bài thơ châm biếm thời cuộc, bị nghi là văn thư kích động dân biến.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 57, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "BÙA XÓA CHỮ QUYỀN", "text": "Trong chiếc gối ở phòng ngủ bỏ trống của nhà Lâm Bách giấu tấm bùa bình an đã sờn, ngay dòng cầu phúc có vết dao cạo và mực nhòe xóa mất một chữ.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "10"}, {"id": 58, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "BỨC HỌA LIỆT LAO", "text": "Bức tranh thủy mặc giấu dưới tủ giường phòng Lâm Thu vẽ song sắt nhà tù cùng hai biểu tượng giáo phái chồng lên nhau và hình bàn chân có chấm mực đỏ.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 59, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "HỒ SƠ NỮ TÙ", "text": "Biên bản mật tại kho hồ sơ nhà tù Liệt Lao có nhắc tới một nữ tù nhân mang bí danh \"Hoa Mùa Gặt - Hai Mảnh Ngọc\" từng bị giam giữ tại đây năm xưa.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 60, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "NGỌC THẬT KHÁC VÂN", "text": "Nửa mặt dây chuyền ngọc mà Lâm Thu để lại cho Lâm Bách có đường vân tự nhiên sắc nét, trông có vẻ khác biệt so với miếng ngọc gửi kèm tờ tố cáo.", "time": "Ngày 2 - Ngày 5", "acc": "16", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 61, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "SỔ ĐẦU CƠ THƯỢNG", "text": "Sổ sách phòng sư gia Thượng phủ ghi chép các khoản gom lương bất thường kèm vài phong thư trao đổi tin tức quân vụ với người thân làm tướng ngoài biên.", "time": "Ngày 2 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}, {"id": 62, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "LƯỢC VỤ", "box": "LỄ HỘI TẨY TỘI", "text": "Tàn dư tín đồ tại đền Thái Bình Đạo kể rằng năm xưa ở Lễ hội tẩy tội, Lâm Thu vừa nhìn thấy Bách Hải bước lên đài liền biến sắc rồi đổ bệnh sau đó.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "7"}, {"id": 63, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "GÀI", "box": "VŨ KHÍ DƯỚI HẦM", "text": "Lời khai của một gia nhân cũ khẳng định dưới nền đất sạp phát lương của Lâm Bách có chôn giấu binh khí để chuẩn bị cho việc khởi sự.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 64, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Thân phận Lâm Bách", "lvl": "GÀI", "box": "TÀN DƯ HỘI KÍN", "text": "Dân quanh đền Thái Bình Đạo bỏ hoang kể rằng thỉnh thoảng thấy bóng người có dáng dấp giống Lâm Bách lén lui tới khu vực này vào đêm khuya.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 65, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "THƯ TAY TRẦN PHI", "text": "Một mảnh thư mật thu được từ đường dây Thượng gia có đóng dấu ấn riêng của một phi tần trong cung, nhắc tới việc đẩy trách nhiệm sang Lâm Bách.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}, {"id": 66, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "NGÂN PHIẾU VƯƠNG LỘC", "text": "Sổ tài vụ tại một phủ thân vương ở kinh thành có ghi chép khoản ngân phiếu lớn chuyển về Thanh Châu đúng thời điểm bài đồng dao trường sinh xuất hiện.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 67, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "THẤU KÍNH DIỆU VỌNG", "text": "Trên đỉnh Diệu Vọng Tháp thuộc phế tích Chính Giác Cung còn sót lại một mảnh thấu kính pha lê lạ đặt hướng thẳng về phía mặt trời lúc giữa trưa.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}, {"id": 68, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "CAM KẾT HƠ LỬA", "text": "Tờ giấy cam kết tìm thấy trong hang động vùng lân cận nhắc tới việc đổi đôi mắt sáng để hộ tống sứ thần; chất giấy có mùi thuốc đặc biệt như giấu chữ ẩn.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}, {"id": 69, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "MẬT LỆNH SỨ THẦN", "text": "Tài liệu ngoại giao triều Phủ Hách có ghi chép về mật vụ liên quan tới đoàn sứ thần Bắc Quốc năm xưa, có nhắc tới danh hiệu cao nhân Vạn Phúc.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}, {"id": 70, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "PHÁ CỤC", "box": "DI VẬT THỊNH THÔN", "text": "Bộ hỉ phục minh hôn bỏ lại ở Vương phủ cũ cùng cuốn nhật ký chôn dưới đất tại Thịnh gia thôn hé lộ mối liên hệ giữa một cô gái họ Lâm và vùng đất này.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "KHÔNG", "delLim": "0"}, {"id": 71, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "GÀI", "box": "ẤN TÍN BẮC QUỐC", "text": "Tại hang đá ngoại vi Thanh Châu tìm thấy một mảnh thẻ bài bằng đồng khắc hoa văn thảo nguyên Bắc Quốc, nghi là tín vật liên lạc với ngoại bang.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 72, "case": "VỤ ÁN 2: VỤ ÁN LÂM BÁCH & THƯỢNG GIA (THANH CHÂU)", "kw": "Âm mưu Thanh Châu", "lvl": "GÀI", "box": "MẬT THƯ HOÀNG HẬU", "text": "Một phong thư không ký tên tìm thấy ở trạm dịch Thanh Châu nhắc tới việc nội cung sẽ xin giảm tội nếu kế hoạch thất bại, dễ gây hiểu lầm về người đứng sau.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 73, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "TỤC THỈNH LONG VƯƠNG", "text": "Dân làng Bá gia ven sông Hoàng Hà tin rằng năm nào Bá gia lập đàn thỉnh Long Vương hiển linh thì mưa thuận gió hòa, còn năm nào bỏ lễ thì đê vỡ lũ tràn.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 74, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "TIẾNG TRỐNG GÃY TAY", "text": "Lão ngư phủ làng Bá gia kể mười năm trước trong trận đại hồng thủy, nữ lang y Lý Hiểu đã đánh trống cầu cứu triều đình đến gãy tay nhưng không thấy ai tới.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 75, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "BÁ VINH HẾT THUỐC", "text": "Gia chủ Bá Vinh vốn mang bệnh nặng lâu năm, vào đúng đợt lũ lớn mười năm trước đã qua đời trong cảnh kiệt quệ vì trong phủ cạn sạch tiền mua thuốc.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 76, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "CÁI CHẾT NGÀY MƯA", "text": "Lý Hiểu, thê tử của Bá Vinh và là sư phụ của Trịnh Huy, mất tích trong một ngày mưa nhỏ khi đi kiểm tra đê hạ lưu; dân làng sau đó vớt được một thi thể nữ.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 77, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "MỘT MẢNH HỒ SƠ", "text": "Trong thư phòng phủ Bá gia cũ vẫn còn lưu giữ những phong thư cầu cứu đê điều gửi về kinh thành thời Phủ Hách nhưng bị đóng dấu trả về nguyên vẹn.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 78, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "PHONG VĂN", "box": "KỶ LUẬT LÀNG BÁ", "text": "Người dân tại các thôn xóm quanh Bá phủ sống rất đoàn kết và kín tiếng, tuyệt đối không tiết lộ chuyện nội bộ trong làng hay những người từng qua lại với phu nhân.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 79, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "GÀI", "box": "LỜI NGUYỀN HÀ BÁ", "text": "Thầy cúng trong vùng phao tin sở dĩ đê Hoàng Hà hay vỡ là do Lý Hiểu lúc sinh thời tự ý bãi bỏ lễ tế thần cá, chọc giận Long Vương giáng họa xuống dân làng.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 80, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Long Vương Hoàng Hà", "lvl": "GÀI", "box": "THỦY QUÁI HẠ LƯU", "text": "Đám thuyền chài kể vào những đêm sương mù ở khúc sông hạ lưu thường thấy bóng thuyền đen lướt không tiếng động, đồn rằng oan hồn vợ chồng Bá gia hiện về.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 81, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "HŨ THUỐC NHUỘM CÁ", "text": "Trong gian bếp bỏ hoang mười năm của Bá phủ cất giữ hàng chục hũ bột màu thực phẩm đóng mạng nhện kèm một cuốn sách cũ ghi chép về giống cá chép.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "KHÔNG", "delLim": "0"}, {"id": 82, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "CÁ CHÉP VẢY BÙN", "text": "Kiểm tra bể thả lễ vật tại Miếu Long Vương phát hiện con cá chép màu vàng vừa được thay mới, dưới lớp vảy vẫn còn dính bùn đất của ao nuôi bình thường.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "CHO PHÉP", "delLim": "9"}, {"id": 83, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "ĐÊ GỖ MỤC ĐẤT", "text": "Khảo sát thực địa đoạn đê Hoàng Hà cho thấy phần lõi bên trong không được kè đá kiên cố như sổ sách báo cáo mà độn nhiều gỗ mục lẫn đất bùn.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 84, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "SỔ RÚT TIỀN ĐÊ", "text": "Sổ sách tại Kho tiền đê ven sông ghi chép nhiều khoản chi vật liệu đắp đê không khớp thực tế, số bạc chênh lệch đều được chuyển sang một quỹ riêng.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 85, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "CAM KẾT PHỦ HÁCH", "text": "Tờ cam kết cất trong tư phòng Bá phủ ghi rõ triều Phủ Hách hứa ứng cứu khi có tiếng trống cầu viện, phía dưới có dấu lăn tay của hai vị quan thời trước.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 86, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "LƯỢC VỤ", "box": "THƯ MƯU SĨ TRẦN", "text": "Tại Kho tiền đê lưu giữ nhiều bức thư trao đổi giữa Bá gia và một mưu sĩ họ Trần, bàn về cách dẫn dụ đàn cá và giữ kỷ luật ngầm trong các thôn xóm.", "time": "Ngày 2 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}, {"id": 87, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "GÀI", "box": "BẢN VẼ ĐÊ CŨ", "text": "Một bản đồ thủy lợi cũ tìm thấy ở nha môn địa phương nhận định nguyên nhân vỡ đê mười năm trước hoàn toàn do dòng chảy đổi hướng tự nhiên.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 88, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bá phủ đê điều", "lvl": "GÀI", "box": "THƯ BÁ VINH NỢ", "text": "Giấy vay nợ giả mạo mang tên Bá Vinh được cài trong hòm sách cũ nhằm hướng điều tra sang việc Bá gia chủ tự ôm tiền đê đi trả nợ cờ bạc.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 89, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "HỒ CẠN HẠ LƯU", "text": "Khảo sát địa hình cho thấy nhánh sông Hoàng Hà tại đoạn Lý Hiểu mất tích vốn đổ thẳng vào một lòng hồ nhỏ từng cạn trơ đáy vào đúng mùa khô mười năm trước.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}, {"id": 90, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "XÁC NỮ VÔ DANH", "text": "Biên bản khám nghiệm của dân làng mười năm trước ghi rõ thi thể nữ nhặt được trên ghềnh đá đã biến dạng khó nhận diện dung mạo, chỉ dựa vào y phục để chôn cất.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}, {"id": 91, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "THƯ TÌNH VƯƠNG TÀI", "text": "Nhật ký bí mật giấu trong nhà cũ Lý Hiểu nhắc tới mối giao tình thư tín sâu đậm giữa bà và một vị tông thất thời Phủ Hách trước khi về làm dâu Bá gia.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 92, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "BÁN SẢN GIẢ CHẾT", "text": "Sổ chi tiêu cá nhân cho thấy ngay trước trận lũ mười năm trước, Lý Hiểu đã bất ngờ bán sạch toàn bộ gia sản dưới danh nghĩa làm từ thiện cứu dân.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 93, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "MẠNG LƯỚI DÂN BINH", "text": "Thư mật điều phối từ Kho tiền đê nhắc tới việc huấn luyện các đội tự vệ vũ trang dọc tuyến làng từ Hoàng Hà kéo dài về tới trang viên ngoại thành kinh thành.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}, {"id": 94, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "PHÁ CỤC", "box": "SỰ THẬT GẠCH ĐỎ", "text": "Trong đống giấy tờ cũ ở Trịnh phủ có một bức thư cầu cứu vùng Hoàng Hà bị gạch mực đỏ, cho thấy hồ sơ này từng bị chặn lại từ bên trong triều đình.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 95, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "GÀI", "box": "MỘ PHẦN ĐỔI CHỦ", "text": "Lời đồn từ một đạo sĩ vân du cho rằng Lý Hiểu đã được cao nhân Thái Bình Đạo cứu sống và đưa lên núi tu hành ẩn dật, không còn vướng bụi trần.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 96, "case": "ÁN NHÁNH: TUYẾN HOÀNG HÀ – BÁ GIA, LÝ HIỂU & TRẦN TIÊU", "kw": "Bí mật Lý Hiểu", "lvl": "GÀI", "box": "DI CHÚC TRỊNH HUY", "text": "Một tờ giấy nháp nét chữ giống Trịnh Huy viết rằng mọi việc tích lương ở Hoàng Hà đều do một mình hắn tự ý làm để báo thù cho sư phụ.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 97, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "ÁM THỊ PHIẾU ĐEN", "text": "Tại hẻm bến Chợ đen lưu hành loại tiền giấy và thẻ bài giao dịch ngầm gọi là Ám Thị Phiếu, khi soi dưới ánh đèn thấy dấu triện mờ hình đầu gấu ở góc khuất.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 98, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "CHÉN VÀNG SINH TIỀN", "text": "Giang hồ kinh thành xôn xao tin đồn về Kim Sinh Chén có khả năng tự hô biến ra tiền Phủ Bạc thật, vừa xuất hiện gây náo loạn tại Phượng Hoàng Lâu và Chợ kinh thành.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 99, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "ĐỐNG CỦI TẠO KHÓI", "text": "Trong vụ rải tiền gây bạo loạn lần hai giữa Chợ kinh thành, kẻ bịt mặt đã đốt một đống củi khô chuẩn bị sẵn tạo khói dày đặc rồi tẩu thoát về hướng ngoại thành.", "time": "Ngày 1 - Ngày 4", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 100, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "SÁP ONG DƯỚI BÀN", "text": "Dưới gầm bàn diễn trò tại Phượng Hoàng Lâu còn sót lại mảnh giấy dầu, vết sáp ong và mùi dầu thơm đặc trưng, chứng tỏ chiếc chén vàng đã bị mang đi.", "time": "Ngày 1 - Ngày 4", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 101, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "CHỢ ĐÊM NGÀI GẤU", "text": "Bà X ở khu phố nghèo tiết lộ sau giờ Tý tại hẻm lụp xụp gần bến có người của \"Ngài Gấu\" mặc áo đỏ sẫm thêu hình gấu đổi gạo khoai lấy Phủ Bạc tới trước 3 giờ sáng.", "time": "Ngày 1 - Ngày 5", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 102, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "PHONG VĂN", "box": "PHÔI BINH KHÍ MỚI", "text": "Tại lò rèn bỏ hoang ở ngoại thành phát hiện nhiều phôi binh khí đúc dở mép rèn còn mới tinh, làm từ đồng sắt thu gom trong dân và sắt pha kim loại lạ.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 103, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "GÀI", "box": "THẦN VẬT NAM QUỐC", "text": "Thương nhân buôn đường dài truyền tai nhau Kim Sinh Chén là bảo vật trấn quốc của Nam Quốc có linh khí tự sinh tiền bạc, ai sở hữu sẽ nắm giữ thiên mệnh.", "time": "Suốt vụ án", "acc": "30", "canDel": "KHÔNG", "delLim": "0"}, {"id": 104, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kim Sinh Phủ Bạc", "lvl": "GÀI", "box": "BĂNG CƯỚP CHỢ ĐEN", "text": "Lính tuần nha môn Phủ doãn khẳng định hai vụ náo loạn rải tiền ở Phượng Hoàng Lâu và Chợ kinh thành đều do băng đảng buôn tiền giả ở Chợ đen dàn dựng.", "time": "Suốt vụ án", "acc": "25", "canDel": "KHÔNG", "delLim": "0"}, {"id": 105, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "TIỀN SẮT NAM CHÂM", "text": "Khi dùng đá nam châm rà qua số tiền Phủ Bạc thu được ngoài chợ, nhiều đồng tiền bị hút dính chặt do có lõi sắt pha chế khác với tiền đồng đúc thông thường.", "time": "Ngày 1 - Ngày 5", "acc": "18", "canDel": "KHÔNG", "delLim": "0"}, {"id": 106, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "TRANG SỔ BỊ XÉ", "text": "Sổ khách quý đêm diễn trò tại Phượng Hoàng Lâu bị giật rách một trang, nhưng vết mực hằn trên trang sau để lại nét chữ ký quen thuộc của quản sự một phủ thân vương.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 107, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "SỔ PHỦ DOÃN SỬA", "text": "Sổ thu hồi tiền cũ tại Nha môn Phủ doãn bị tẩy xóa đứt đoạn ở mục tỉ lệ đổi một phần ba, có chữ ký và ấn triện của Kinh thành Phủ doãn Tôn Luận.", "time": "Ngày 2 - Ngày 5", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 108, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "TÚI VÀNG CỔNG SAU", "text": "Dưới lớp đất ở cửa sổ hậu Quốc khố chôn giấu một túi vàng; thị vệ khai bị kẻ dáng mảnh khảnh, giọng lơ lớ ép mở đường đúng lúc Công chúa A gọi lính vì gặp ma.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "7"}, {"id": 109, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "THƯ TÌNH VẠT ÁO", "text": "May giấu trong vạt bộ y phục cũ của Công chúa A trước ngày đi hòa thân Nam Quốc có bức thư tình nét chữ quen thuộc của một vị quan trẻ ở Hộ bộ.", "time": "Ngày 2 - Ngày 6", "acc": "14", "canDel": "CHO PHÉP", "delLim": "7"}, {"id": 110, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "LƯỢC VỤ", "box": "KHUÔN ĐÚC TRẢ VÀNG", "text": "Thợ rèn tại xưởng đúc lậu ngoại thành khai nhận có kẻ đeo mặt nạ mang vàng ròng đến thuê rèn đao kiếm giáo mác từ đồng thu gom và sắt pha nhập lậu.", "time": "Ngày 2 - Ngày 6", "acc": "15", "canDel": "CHO PHÉP", "delLim": "8"}, {"id": 111, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "GÀI", "box": "SỔ HỘ BỘ SAI", "text": "Một bản sao kê kho lương ở Hộ bộ bị chỉnh sửa ngày tháng nhằm hướng nghi ngờ rằng chính Hộ bộ Thị lang Trịnh Huy là kẻ cầm đầu đường dây tiền cấm.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 112, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Đường dây Sinh Kim", "lvl": "GÀI", "box": "THỊ VỆ TỰ SÁT", "text": "Lời khai của đội trưởng cấm quân cho rằng viên thị vệ cổng sau Quốc khố làm mất cống phẩm vì ham cờ bạc mắc nợ bên ngoài chứ không có kẻ lạ đột nhập.", "time": "Suốt vụ án", "acc": "20", "canDel": "KHÔNG", "delLim": "0"}, {"id": 113, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "CHÉN HAI ĐÁY XOAY", "text": "Quan sát kỹ cơ chế của Kim Sinh Chén cho thấy phần đáy được chế tác hai lớp rỗng tinh xảo, có thể kết hợp sáp ong và giấy dầu để giấu sẵn tiền bên trong.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "CHO PHÉP", "delLim": "6"}, {"id": 114, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "KÝ HIỆU SỞ THÀNH", "text": "Trên thân một số phôi vũ khí đúc bằng sắt pha tại xưởng ngoại thành có đóng ký hiệu đặc trưng của vùng Sở Thành thuộc Nam Quốc.", "time": "Ngày 3 - Ngày 7", "acc": "12", "canDel": "KHÔNG", "delLim": "0"}, {"id": 115, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "THƯ MƯỢN HOÀNG HẬU", "text": "Một mảnh thư viết tay lưu thông từ nội cung có đóng ấn riêng của Hoàng hậu, nhắc tới việc mượn tạm món cống phẩm quý từ Quốc khố trong vài ngày.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 116, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "MẬT THƯ TÔN PHỦ", "text": "Bức thư giấu sau bức tranh lớn ở thư phòng Tôn phủ nhắc tới thỏa thuận giữ lại hai phần ba tiền Phủ Bạc chuyển về kho Đông ngoại thành, ngự sử đã có người lo.", "time": "Ngày 3 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 117, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "MẬT MÃ NGÀI GẤU", "text": "Mảnh thư cháy xém trong lò sưởi Trịnh phủ ghi dãy ký hiệu \"03-11 | 500-B | K-Đông\", kèm một bài thơ tứ tuyệt đóng dấu Vương Lộc có dấu chấm mực đỏ ở đầu câu.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 118, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "PHÁ CỤC", "box": "LỆNH BÀI KHO VƯƠNG", "text": "Một tấm lệnh bài bằng gỗ khắc dấu kho lương ngoại thành trùng khớp với ký hiệu đầu gấu trên Ám Thị Phiếu thu được tại khu vực Chợ đen.", "time": "Ngày 4 - Ngày 7", "acc": "10", "canDel": "CHO PHÉP", "delLim": "5"}, {"id": 119, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "GÀI", "box": "MẬT CHỈ NAM CHINH", "text": "Một bản thảo chiếu chỉ giả mạo giấu ở trạm dịch ngoại thành bịa đặt rằng Đế Vương Việt cố tình dung túng nạn tiền giả để lấy cớ thanh trừng tông thất.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}, {"id": 120, "case": "VỤ ÁN 3: VỤ ÁN TIỀN GIẢ, PHỦ BẠC & KẾ SINH KIM", "kw": "Kế hoạch Sinh Kim", "lvl": "GÀI", "box": "DI THƯ TÔ KHUYẾT", "text": "Bức thư tuyệt mệnh viết sẵn để lại ở nhà trọ nghèo nhận toàn bộ tội danh trộm cống phẩm và đúc tiền giả về một mình Nam Quốc nhằm cắt đứt dấu vết phía sau.", "time": "Suốt vụ án", "acc": "15", "canDel": "KHÔNG", "delLim": "0"}];

    const TQTP_SLOTS = [
      { label: '50 HB', sub: 'Hòa Bạc', note: 'Vô tình bán được món đồ giá cao hơn.' },
      { label: '100 HB', sub: 'Hòa Bạc', note: 'Thu lại món nợ cũ.' },
      { label: '120 HB', sub: 'Hòa Bạc', note: 'May mắn nhận thêm bạc.' },
      { label: '150 HB', sub: 'Hòa Bạc', note: 'Làm ăn sinh lời may mắn.' },
      { label: '500 HB', sub: 'Hòa Bạc', note: 'Người dưới dâng lễ / người trên ban thưởng.' },
      { label: '5 HK', sub: 'Hòa Kim', note: 'Thân giao cá cược thắng.' },
      { label: '10 HK', sub: 'Hòa Kim', note: 'Vô tình bán đồ giá hời.' },
      { label: '15 HK', sub: 'Hòa Kim', note: 'Thu lại món nợ cũ.' },
      { label: '100 HK', sub: 'Hòa Kim', note: 'Đại tài! Làm ăn sinh lời lớn.' },
      { label: '2 Gia đinh', sub: 'Trường Canh', note: 'Cứu được kẻ hoạn nạn, thu lưu làm gia đinh.' },
      { label: '5 Hộ viện', sub: 'Trường Canh', note: 'Gia tăng bảo hộ địa điểm phủ trạch.' },
      { label: '2 Thị vệ', sub: 'Trường Canh', note: 'Tăng cường hộ tống công khai.' },
      { label: '1 Ám vệ', sub: 'Trường Canh', note: 'Cao thủ ẩn mình bảo hộ cá nhân.' },
      { label: '1 Tử sĩ', sub: 'Trường Canh', note: 'Tuyệt đối trung thành, đỡ đòn chí mạng.' },
      { label: 'Quý nhân I', sub: 'Tương trợ', note: 'NPC giúp sức đỡ đần chuyện nhỏ.' },
      { label: '1 Mật Vọng', sub: 'Lệnh bài', note: 'Dùng phát lệnh điều tra manh mối Phong Văn.' }
    ];

    const RESIDENCES_BHDD = [
      { name: 'Thường dân', gd: 0, hv: 0, tv: 0, tuc: 0, pts: 0 },
      { name: 'Phú hộ', gd: 10, hv: 0, tv: 0, tuc: 0, pts: 30 },
      { name: 'Đại phú hộ', gd: 20, hv: 1, tv: 0, tuc: 0, pts: 65 },
      { name: 'Phủ quan viên Thất phẩm trở xuống', gd: 4, hv: 1, tv: 0, tuc: 0, pts: 17 },
      { name: 'Phủ quan viên Tứ – Lục phẩm', gd: 5, hv: 2, tv: 1, tuc: 0, pts: 33 },
      { name: 'Phủ quan viên Tam phẩm', gd: 6, hv: 4, tv: 3, tuc: 0, pts: 62 },
      { name: 'Phủ quan viên Nhị phẩm', gd: 8, hv: 6, tv: 6, tuc: 0, pts: 102 },
      { name: 'Phủ quan viên Nhất phẩm', gd: 10, hv: 10, tv: 12, tuc: 0, pts: 176 },
      { name: 'Huyện nam', gd: 10, hv: 2, tv: 1, tuc: 30, pts: 54 },
      { name: 'Huyện tử', gd: 15, hv: 4, tv: 2, tuc: 50, pts: 91 },
      { name: 'Huyện bá', gd: 20, hv: 6, tv: 4, tuc: 80, pts: 138 },
      { name: 'Huyện hầu', gd: 30, hv: 10, tv: 8, tuc: 150, pts: 234 },
      { name: 'Quận công', gd: 40, hv: 15, tv: 12, tuc: 250, pts: 341 },
      { name: 'Phủ Quốc công', gd: 15, hv: 20, tv: 30, tuc: 400, pts: 465 },
      { name: 'Phủ Quận vương', gd: 20, hv: 40, tv: 60, tuc: 600, pts: 860 },
      { name: 'Phủ Thân vương', gd: 25, hv: 50, tv: 80, tuc: 800, pts: 1125 },
      { name: 'Huyện chúa', gd: 3, hv: 2, tv: 1, tuc: 60, pts: 39 },
      { name: 'Quận chúa', gd: 5, hv: 4, tv: 2, tuc: 100, pts: 71 },
      { name: 'Công chúa', gd: 8, hv: 8, tv: 5, tuc: 200, pts: 144 },
      { name: 'Trưởng công chúa', gd: 12, hv: 12, tv: 8, tuc: 300, pts: 220 },
      { name: 'Đại trưởng công chúa', gd: 15, hv: 18, tv: 12, tuc: 400, pts: 311 }
    ];

    const HUONG_HOA_ITEMS = [
      { grp: 'Dâng hoa', name: 'Bó hoa', cd: 3, hb: 20 },
      { grp: 'Dâng hoa', name: 'Lẵng hoa', cd: 6, hb: 40 },
      { grp: 'Dâng hoa', name: 'Tràng hoa', cd: 12, hb: 80 },
      { grp: 'Dâng hoa', name: 'Đàn hoa', cd: 22, hb: 150 },
      { grp: 'Dâng hương', name: 'Hương trầm', cd: 1, hb: 10 },
      { grp: 'Dâng hương', name: 'Bình hương', cd: 3, hb: 25 },
      { grp: 'Dâng hương', name: 'Đỉnh hương', cd: 7, hb: 50 },
      { grp: 'Dâng đèn', name: 'Đèn dầu', cd: 1, hb: 8 },
      { grp: 'Dâng đèn', name: 'Đăng sen', cd: 2, hb: 16 },
      { grp: 'Dâng đèn', name: 'Đăng cung', cd: 4, hb: 30 },
      { grp: 'Dâng đèn', name: 'Minh đăng', cd: 5, hb: 35 },
      { grp: 'Cúng chay', name: 'Mâm quả thanh đạm', cd: 5, hb: 35 },
      { grp: 'Cúng chay', name: 'Trà tịnh', cd: 3, hb: 20 },
      { grp: 'Cúng chay', name: 'Mâm chay', cd: 12, hb: 90 },
      { grp: 'Phẩm vật', name: 'Thư pháp', cd: 4, hb: 25 },
      { grp: 'Phẩm vật', name: 'Kinh quyển chép', cd: 4, hb: 35 },
      { grp: 'Phẩm vật', name: 'Ngọc giản', cd: 6, hb: 40 },
      { grp: 'Phẩm vật', name: 'Lụa gấm', cd: 7, hb: 50 },
      { grp: 'Phẩm vật', name: 'Cẩm bào', cd: 9, hb: 80 },
      { grp: 'Phẩm vật', name: 'Khăn lễ', cd: 6, hb: 35 },
      { grp: 'Phẩm vật', name: 'Chuông khánh nhỏ', cd: 15, hb: 90 },
      { grp: 'Lễ nhạc', name: 'Tụng niệm', cd: 5, hb: 0 },
      { grp: 'Lễ nhạc', name: 'Cổ cầm ca xướng', cd: 12, hb: 90 }
    ];

    const LE_TE_LIST = [
      ['I', 'Cầu an lễ (祈安禮)', 80, '10 HK', '185 HB + 10 HK'],
      ['II', 'Cầu duyên lễ (祈緣禮)', 80, '10 HK', '175 HB + 10 HK'],
      ['III', 'Phúc đức lễ (福德禮)', 110, '15 HK', '210 HB + 15 HK'],
      ['IV', 'Quan lộc lễ (官祿禮)', 110, '15 HK', '225 HB + 15 HK'],
      ['V', 'Cầu tài lễ (祈財禮)', 75, '10 HK', '160 HB + 10 HK'],
      ['VI', 'Cầu tự lễ (祈嗣禮)', 80, '10 HK', '175 HB + 10 HK'],
      ['VII', 'Diên Thọ lễ (延壽禮)', 150, '25 HK', '275 HB + 25 HK'],
      ['VIII', 'An Trạch lễ (安宅禮)', 110, '15 HK', '210 HB + 15 HK'],
      ['IX', 'Tiêu Tai Giải Hạn lễ (消災解限禮)', 95, '15 HK', '145 HB + 15 HK'],
      ['X', 'An Linh Cầu Siêu lễ (安靈求超禮)', 150, '25 HK', '265 HB + 25 HK'],
      ['XI', 'Hộ Quốc Đại lễ (護國大禮)', 500, '100 HK', '1.500 HB + 100 HK']
    ];

    // ==================== RENDER: CHÍNH GIÁC CUNG ====================
    // ==================== SHARED QTV & SECRET RATE HELPERS ====================
    window.PHH_IS_QTV = function () {
      try {
        const sid = sessionStorage.getItem('phh_admin_session_v1') || localStorage.getItem('phh_admin_session_v1');
        const raw = localStorage.getItem('phh_admin_state_v1');
        if (!sid || !raw) return false;
        const st = JSON.parse(raw);
        return Boolean((st.accounts || []).find(a => a.id === sid && a.active));
      } catch (e) {
        return false;
      }
    };
    window.PHH_IS_PHU_BAC_OPEN = function () {
      try {
        const raw = localStorage.getItem('phh_admin_state_v1');
        if (!raw) return false;
        const st = JSON.parse(raw);
        return st.showPhuBac === true;
      } catch (e) {
        return false;
      }
    };
    window.PHH_IS_PHU_BAC_CLUE = function (c) {
      if (!c) return false;
      const s = (String(c.case || '') + ' ' + String(c.kw || '') + ' ' + String(c.box || '') + ' ' + String(c.text || '')).toLowerCase();
      return s.includes('phủ bạc') || s.includes('vụ án 3') || s.includes('tiền giả') || s.includes('sinh kim');
    };
    window.PHH_MV_PUBLIC_CLUES = function () {
      const list = (typeof MAT_VONG_DATA !== 'undefined' && Array.isArray(MAT_VONG_DATA)) ? MAT_VONG_DATA : [];
      return window.PHH_IS_PHU_BAC_OPEN() ? list : list.filter(c => !window.PHH_IS_PHU_BAC_CLUE(c));
    };
    window.PHH_IS_SUPER_QTV = function () {
      try {
        const sid = sessionStorage.getItem('phh_admin_session_v1') || localStorage.getItem('phh_admin_session_v1');
        const raw = localStorage.getItem('phh_admin_state_v1');
        if (!sid || !raw) return false;
        const st = JSON.parse(raw);
        const acc = (st.accounts || []).find(a => a.id === sid && a.active);
        if (!acc) return false;
        return acc.id === 'acc_root' || acc.role === 'Siêu QTV' || (Array.isArray(acc.permissions) && acc.permissions.includes('system:supreme'));
      } catch (e) {
        return false;
      }
    };
    window.PHH_GET_TQTP_WEIGHTS = function () {
      if (!window.PHH_CLOUD || !window.PHH_CLOUD.can('cgc:rates')) return null;
      return window.PHH_CLOUD.roulette.settings.tqtpWeights;
    };
    window.PHH_GET_MV_RATES = function () {
      if (!window.PHH_CLOUD || !window.PHH_CLOUD.can('matvong:rates')) return null;
      return window.PHH_CLOUD.roulette.settings.mvRates;
    };
    window.PHH_IS_ADMIN_ACTIVE = function () {
      try {
        const sid = sessionStorage.getItem('phh_admin_session_v1') || localStorage.getItem('phh_admin_session_v1');
        return Boolean(sid && sid.trim());
      } catch (e) {
        return false;
      }
    };
    window.PHH_SYNC_ADMIN_CALCS = function () {
      const isAdm = window.PHH_IS_ADMIN_ACTIVE();
      document.body.classList.toggle('phh-is-admin', isAdm);
      const calcPane = document.getElementById('mtad-pane-calc');
      if (!isAdm && calcPane && !calcPane.classList.contains('hidden')) {
        const rulesBtn = document.querySelector('#mtad-subnav [data-mtad-sub="rules"]');
        if (rulesBtn) rulesBtn.click();
      }
      if (window.lucide && typeof lucide.createIcons === 'function') {
        try { lucide.createIcons(); } catch (e) {}
      }
    };
    document.addEventListener('DOMContentLoaded', () => {
      window.PHH_SYNC_ADMIN_CALCS();
    });
    window.addEventListener('storage', (ev) => {
      if (!ev.key || ev.key === 'phh_admin_session_v1') {
        window.PHH_SYNC_ADMIN_CALCS();
      }
    });
    window.PHH_REFRESH_SECRET_UI = function () {
      window.PHH_SYNC_ADMIN_CALCS();
      try {
        const cgcActive = document.querySelector('#cgc-subnav [data-sub="wheel"]')?.classList.contains('active');
        if (typeof renderCGC === 'function' && (cgcActive || document.getElementById('tqtp-spin-btn'))) {
          renderCGC('wheel');
        }
      } catch (e) {}
      try {
        if (typeof renderMatVong === 'function' && document.getElementById('matvong-content')) {
          renderMatVong();
        }
      } catch (e) {}
    };

    const CGC_OFFERINGS = [{"tt": 1, "tier": "Phàm Lễ", "name": "Thiện Hương (善香)", "hb": 20, "cd": 4, "spec": "Bó hai mươi nén hương tre cuốn bột gỗ mộc thường và vỏ quế vụn.", "meaning": "Khói hương mộc mạc, mùi gỗ nhẹ nhàng. Dâng tại Chính Giác Cung, miếu nhỏ hoặc bàn thờ gia tiên ngày thường, giữ lễ nghi giản dị mà thành tâm."}, {"tt": 2, "tier": "Phàm Lễ", "name": "Ngải Diệp Hương (艾葉香)", "hb": 20, "cd": 4, "spec": "Hộp giấy nhỏ xếp sáu nụ hương ngải cứu khô trộn bồ kết xay mịn.", "meaning": "Đốt dâng lên án thờ vào ngày mùng một, ngày rằm; hương ngải thảo mộc mộc mạc giúp không gian bớt ẩm mốc, giữ tâm thế yên ổn giữa chốn nhiều xô bồ."}, {"tt": 3, "tier": "Phàm Lễ", "name": "Thanh Trà (清茶)", "hb": 30, "cd": 6, "spec": "Ấm đất nung mộc pha trà xanh thường hái ở đồi gần kinh thành, nước trong xanh nhạt.", "meaning": "Dâng thần minh, Chính Giác Cung hoặc bậc trưởng bối theo lối thanh đạm, tỏ lòng trong sáng và chừng mực."}, {"tt": 4, "tier": "Phàm Lễ", "name": "Thanh Tuyền Thủy (清泉水)", "hb": 10, "cd": 2, "spec": "Chén gỗ mộc đựng nước suối trong thả vài lá bạc hà tươi.", "meaning": "Dâng lễ cầu bình an thường nhật của người ít bổng lộc, ngụ ý giữ tâm thanh bạch giữa chốn nhiều xô bồ."}, {"tt": 5, "tier": "Phàm Lễ", "name": "Bố Tế Cân (布祭巾)", "hb": 40, "cd": 8, "spec": "Khăn vải gai dệt thô màu trắng ngà, viền mép thẳng gọn, gấp vuông vức.", "meaning": "Dùng phủ nhẹ trên đĩa lễ vật mộc mạc hoặc lau sạch chén lễ trước khi dâng, thể hiện sự tằn tiện, ngăn nắp và lòng kính cẩn giản dị."}, {"tt": 6, "tier": "Phàm Lễ", "name": "Tố Minh Đăng (素明燈)", "hb": 50, "cd": 10, "spec": "Đèn gốm nhỏ màu đất nung đựng dầu vừng thường và bấc sợi bông se tay.", "meaning": "Thắp sáng trước án thờ bình dân hoặc nơi hành lễ đơn sơ, giữ chút ánh sáng ấm áp và lòng thành kính trước thần linh."}, {"tt": 7, "tier": "Phàm Lễ", "name": "Thảo Quả Bàn (草果盤)", "hb": 30, "cd": 6, "spec": "Đĩa tre đan mộc bày vài trái thảo quả khô thơm nồng cùng ít hạt dẻ rừng.", "meaning": "Lễ vật mộc mạc thường thấy ở vùng ven đồi hoặc gia đình ít bổng lộc, dâng lên tổ tiên và thần linh cầu gia đạo ấm êm, thuận hòa."}, {"tt": 8, "tier": "Phàm Lễ", "name": "Thanh Trúc Khấu (青竹扣)", "hb": 40, "cd": 8, "spec": "Vòng nhỏ tiện từ gốc tre già đánh bóng mịn, xỏ dây gai đỏ.", "meaning": "Dâng cầu bình an và giữ khí tiết ngay thẳng dù xuất thân bần hàn hoặc địa vị thấp kém trong phủ đệ, quan trường."}, {"tt": 9, "tier": "Phàm Lễ", "name": "Hồng Cốc Bàn (紅谷盤)", "hb": 30, "cd": 6, "spec": "Đĩa sành nhỏ đơm hạt kê đỏ và vài hạt đậu đỏ chọn lọc, xếp gọn gàng.", "meaning": "Dâng cúng đầu năm hoặc cuối vụ, cầu mùa màng no đủ, gia đạo yên ấm theo lối chân chất của người ít bổng lộc."}, {"tt": 10, "tier": "Phàm Lễ", "name": "Thanh Lê Bàn (青梨盤)", "hb": 30, "cd": 6, "spec": "Đĩa gốm trắng bày ba trái lê xanh vỏ mỏng, cuống còn tươi.", "meaning": "Dâng tổ tiên hoặc thần linh cầu sự thanh mát, giải bớt phiền muộn và giữ hòa khí trong nhà."}, {"tt": 11, "tier": "Phàm Lễ", "name": "Bạch Mễ Cao (白米糕)", "hb": 20, "cd": 4, "spec": "Khay tre lót lá chuối bày sáu miếng bánh gạo trắng vuông vức.", "meaning": "Dâng tiền nhân hoặc thần linh tạ ơn hạt gạo nuôi thân, cầu no ấm quanh năm theo lối mộc mạc, chân chất."}, {"tt": 12, "tier": "Phàm Lễ", "name": "Đậu Tô Bính (豆酥餅)", "hb": 30, "cd": 6, "spec": "Đĩa sành nhỏ xếp tám chiếc bánh đậu nành rang xay ép khuôn tròn.", "meaning": "Dùng trong lễ tạ ơn giản dị của tiểu thương, thợ thủ công hoặc gia quyến có bổng lộc eo hẹp."}, {"tt": 13, "tier": "Phàm Lễ", "name": "Hổ Phách Đường (琥珀糖)", "hb": 40, "cd": 8, "spec": "Bát sứ nhỏ đặt vài viên kẹo mạch nha màu hổ phách nhạt.", "meaning": "Dâng cúng cầu phúc cho trẻ nhỏ hoặc người thân, gửi lời chúc ngọt ngào, bớt đắng cay giữa cuộc sống nhiều lo toan."}, {"tt": 14, "tier": "Phàm Lễ", "name": "Tố Văn Thiếp (素文帖)", "hb": 30, "cd": 6, "spec": "Tờ giấy vàng nhạt hoặc trắng ngà gấp đôi gọn gàng, viết mực tàu mộc mạc.", "meaning": "Ghi tâm nguyện giản dị dâng lên chốn linh thiêng, thể hiện sự chân thành, thẳng thắn không cầu kỳ hoa mỹ."}, {"tt": 15, "tier": "Phàm Lễ", "name": "Mễ Tửu Hồ (米酒壺)", "hb": 60, "cd": 11, "spec": "Bình gốm nhỏ đựng rượu gạo nấu mới, nút đậy lá chuối khô buộc dây.", "meaning": "(Dùng trong tế tự dân gian & miếu nhỏ) Chén rượu mộc mạc dâng thần linh địa phương hoặc tổ tiên, tỏ lòng hiếu kính chân thành."}, {"tt": 16, "tier": "Phàm Lễ", "name": "Thanh Diệp Bàn (青葉盤)", "hb": 20, "cd": 4, "spec": "Đĩa lá sen hoặc lá dong tươi bày một miếng thịt luộc nhỏ và rau xanh.", "meaning": "(Dùng trong tế tự dân gian) Lễ mặn thu nhỏ cho người ít bổng lộc vẫn muốn giữ lễ tạ ơn thần linh hoặc gia tiên vào dịp lễ tiết."}, {"tt": 17, "tier": "Phàm Lễ", "name": "Mộc Triện Bài (木篆牌)", "hb": 70, "cd": 12, "spec": "Thẻ gỗ xoan nhỏ khắc chữ triện đơn giản, mài nhẵn cạnh, treo dây gai.", "meaning": "Đặt trên án thờ hoặc mang theo khi hành lễ, ngụ ý giữ lời hứa, sống ngay thẳng và ghi nhớ ân nghĩa."}, {"tt": 18, "tier": "Phàm Lễ", "name": "Thu Dã Cúc (秋野菊)", "hb": 20, "cd": 4, "spec": "Bó nhỏ hoa cúc dại vàng nhạt hái ven bờ ruộng, buộc rơm vàng khô.", "meaning": "Dâng tại Chính Giác Cung, bàn thờ hoặc miếu thần, tỏ lòng kính trọng thuần khiết không nề hà sang hèn."}, {"tt": 19, "tier": "Phàm Lễ", "name": "Thanh Thạch Bàn (青石盤)", "hb": 80, "cd": 14, "spec": "Đĩa đá xanh nhẵn mặt mài tay đơn sơ, đặt gọn để kê chén trà hoặc đĩa lễ nhỏ.", "meaning": "Dâng cúng khi gặp trắc trở, ngụ ý giữ vững tâm thế bình thản, kiên nhẫn như đá xanh trước mọi biến cố."}, {"tt": 20, "tier": "Phàm Lễ", "name": "Tố Bố Phiến (素布扇)", "hb": 50, "cd": 9, "spec": "", "meaning": ""}, {"tt": 21, "tier": "Phàm Lễ", "name": "Tùng Lộ Hương (松露香)", "hb": 90, "cd": 15, "spec": "Bó thanh nhang tre mảnh tẩm nhựa thông khô và vỏ cam sấy, buộc chỉ lụa nâu nhạt.", "meaning": "Hương rừng trong trẻo, nhẹ bẫng. Dùng dâng tại Chính Giác Cung hoặc thư phòng tĩnh tâm, ngụ ý giữ lòng sáng suốt, gột bỏ tạp niệm sau những giờ tranh đấu, ứng phó."}, {"tt": 22, "tier": "Phàm Lễ", "name": "Vân Thạch Cẩm (雲石錦)", "hb": 120, "cd": 20, "spec": "Tấm gấm dệt vân mây nhạt khổ nhỏ, mép viền chỉ bạc mảnh, gấp gọn gàng.", "meaning": "Dùng trải dưới lễ vật khi dâng lên án thờ hoặc thần minh, biểu thị lòng tôn kính chừng mực và mong cầu mọi việc êm xuôi, có chốn nương tựa."}, {"tt": 23, "tier": "Phàm Lễ", "name": "Mộc Hương Châu (木香珠)", "hb": 80, "cd": 14, "spec": "Chuỗi mười tám hạt gỗ mộc hương tiện tròn đều, bề mặt mịn màng, xâu dây chỉ đỏ thắt nút đơn.", "meaning": "Dâng cầu sự gắn kết, giữ vững lời thệ ước và sự kiên định trong mối giao hảo hoặc gia đạo giữa chốn nhiều đổi thay."}, {"tt": 24, "tier": "Phàm Lễ", "name": "Thanh Đào Bàn (青桃盤)", "hb": 40, "cd": 7, "spec": "Đĩa sứ men ngọc nhạt bày ba trái đào xanh vỏ mượt, cuống lá còn xanh tươi.", "meaning": "Dâng cúng vào dịp đầu hạ hoặc lễ cầu an, tượng trưng cho sinh khí non tơ, sự khởi đầu thuận lợi và hy vọng mở lối mới."}, {"tt": 25, "tier": "Phàm Lễ", "name": "Tử Ma Tô Bính (紫麻酥餅)", "hb": 60, "cd": 10, "spec": "Đĩa sứ trắng bày sáu chiếc bánh mè đen rang thơm, mặt bánh mịn, vị bùi đậm đà.", "meaning": "Dâng cúng tổ tiên hoặc bậc trưởng thượng, ngụ ý giữ gốc gác vững vàng, tâm niệm sâu sắc và sự đền đáp nghĩa tình."}, {"tt": 26, "tier": "Phàm Lễ", "name": "Thanh Táo Đường (青棗糖)", "hb": 70, "cd": 12, "spec": "Chén gốm nhỏ bày những lát táo xanh rim đường nhạt, sắc xanh vàng trong trẻo, vị chua ngọt dịu.", "meaning": "Dâng cúng cầu hòa giải, xoa dịu hiềm khích hoặc cầu tin vui nhỏ trong gia đình, phủ đệ."}, {"tt": 27, "tier": "Phàm Lễ", "name": "Mặc Triện Tố Chỉ (墨篆素紙)", "hb": 80, "cd": 14, "spec": "Tờ giấy bản dày màu ngà, in khung viền chữ triện nhạt, gấp vuông vức theo nếp lễ nghi.", "meaning": "Dùng ghi chép lời tự vấn, lời sám hối hoặc điều tâm niệm kín đáo trước Chính Giác Cung, ngụ ý soi xét lại bản thân cho ngay thẳng."}, {"tt": 28, "tier": "Phàm Lễ", "name": "Lan Thảo Bàn (蘭草盤)", "hb": 90, "cd": 15, "spec": "Đĩa gốm trắng đặt nhánh lan thảo xanh mướt, dáng lá vươn nhẹ, hương thoảng dịu dàng.", "meaning": "Dâng tại Chính Giác Cung hoặc bàn thờ tổ tiên, ngụ ý giữ phẩm hạnh thanh khiết, lặng lẽ tỏa hương dù ở nơi ít người để ý."}, {"tt": 29, "tier": "Phàm Lễ", "name": "Cổ Đồng Thanh Chung (古銅清鐘)", "hb": 70, "cd": 12, "spec": "Chiếc chuông nhỏ bằng đồng cổ màu xanh rêu trầm, cao chừng ba tấc, tiếng vang trầm ấm, thanh thoát.", "meaning": "Dùng trong nghi thức hành lễ nhỏ hoặc đặt trang trọng trên án, ngụ ý thức tỉnh tâm trí, giữ lời cảnh tỉnh trước cám dỗ và thị phi."}, {"tt": 30, "tier": "Phàm Lễ", "name": "Thanh Mộc Trâm (清木簪)", "hb": 100, "cd": 17, "spec": "", "meaning": ""}, {"tt": 1, "tier": "Quý Lễ", "name": "Bạch Đàn Hương Tháp (白檀香塔)", "hb": 250, "cd": 28, "spec": "Hộp gỗ nam mộc chứa mười hai viên hương nụ chế từ gỗ bạch đàn Lĩnh Nam, tẩm ủ mật ong rừng.", "meaning": "Khi đốt lên làn khói mảnh tựa tơ trời, hương thơm thanh ngọt giúp định thần an tâm, gột rửa ưu phiền. Thường được các phi tần hoặc mệnh phụ dâng tại Chính Giác Cung để giữ tâm thanh tịnh, cầu phúc an khang."}, {"tt": 2, "tier": "Quý Lễ", "name": "Trầm Mộc Đan Hương (沉木丹香)", "hb": 300, "cd": 33, "spec": "Hộp gỗ thông khắc hoa văn mây lành, đựng mười viên hương phối chế từ nhựa cây cổ thụ, dược liệu trầm tính và quế chi.", "meaning": "Hương vị trầm ấm, trang nghiêm, giúp xua tan hàn khí và sự u tịch chốn điện thờ. Thích hợp dùng trong các buổi lễ tịnh tâm, tế tự gia tộc hoặc dâng cúng các bậc tiền hiền."}, {"tt": 3, "tier": "Quý Lễ", "name": "Bích Loa Xuân (碧螺春)", "hb": 400, "cd": 44, "spec": "Hũ sứ men ngọc đựng hai lạng trà búp non hái trước tiết Cốc Vũ vùng Động Đình, cánh trà xoăn mảnh phủ lớp lông tơ trắng.", "meaning": "Nước trà xanh trong, vị ngọt thanh, hương hoa quả thoang thoảng. Là lễ phẩm thanh cao để dâng tại Chính Giác Cung, kính tiên hiền hoặc dùng trong các buổi trà hội thanh đạm nhằm tỏ rõ khí chất tao nhã của người dâng."}, {"tt": 4, "tier": "Quý Lễ", "name": "Mạt Trà Phấn (抹茶粉)", "hb": 350, "cd": 39, "spec": "Hũ thiếc kín khí đựng một lạng trà xanh nghiền mịn tựa sương tuyết, giữ nguyên sắc xanh ngọc tươi tắn.", "meaning": "Khi đánh trà tạo lớp bọt mịn như tuyết, hương cốm non thanh khiết. Thường dùng để dâng lên các vị chủ trì Chính Giác Cung hoặc bày biện trong các nghi thức trà lễ trang trọng chốn tu tập."}, {"tt": 5, "tier": "Quý Lễ", "name": "Thanh Ngọc Khấu (青玉扣)", "hb": 850, "cd": 94, "spec": "Một đôi ngọc bích Thanh Hải màu xanh lục nhạt, đường kính năm tấc, mài nhẵn bóng không tì vết, luồn dây tơ đỏ thắt nút đồng tâm.", "meaning": "Vật phẩm cát tường tượng trưng cho sự viên mãn, bình an. Phi tần trong cung hoặc gia quyến quan viên thường dâng tại Chính Giác Cung để cầu bình an cho người thân nơi biên ải hoặc cầu gia đạo thuận hòa."}, {"tt": 6, "tier": "Quý Lễ", "name": "Lam Ngọc Bút Giá (藍玉筆架)", "hb": 900, "cd": 100, "spec": "Giá gác bút tạo hình dãy núi năm đỉnh chập chùng, tạc từ ngọc Lam Điền vân xanh dịu mắt, bề mặt bóng mịn.", "meaning": "Món lễ vật đặc trưng của giới sĩ tử và quan trường, dùng dâng cúng Văn Xương hoặc tại Văn Miếu để cầu khoa cử đỗ đạt, đường quan lộ hanh thông, văn chương sắc sảo."}, {"tt": 7, "tier": "Quý Lễ", "name": "Hổ Phách Tỳ Hưu (琥珀貔貅)", "hb": 1100, "cd": 122, "spec": "Tượng Tỳ Hưu tạc từ khối hổ phách vàng mật ong dài chừng một đốt ngón tay, đường nét chạm khắc tinh xảo, sắc vàng óng ánh.", "meaning": "Chuyên dùng dâng cúng tại các miếu Tài Lộc hoặc đặt trên án thờ của các phủ đệ thương hộ, quan gia để cầu tài lộc hưng thịnh, giữ vững cơ nghiệp."}, {"tt": 8, "tier": "Quý Lễ", "name": "Bát Bảo Hạp (八寶盒)", "hb": 1150, "cd": 128, "spec": "Hộp gỗ tử đàn khảm bạc, bên trong bày biện tám biểu tượng cát tường thu nhỏ chế tác từ hợp kim mạ bạc và đá quý tự nhiên.", "meaning": "Tượng trưng cho tám điều tốt lành viên mãn. Thường được các gia tộc lớn hoặc chủ vị hậu cung dâng cúng trong các đại lễ cầu an, lễ mừng thọ hoặc dịp đầu năm mới để phô bày lòng thành và gia thế."}, {"tt": 9, "tier": "Quý Lễ", "name": "Đồng Tụ Bảo Bồn (銅聚寶盆)", "hb": 1200, "cd": 133, "spec": "Chậu đồng thanh đúc theo cổ pháp, miệng loe đáy bằng, vành chậu chạm nổi hoa văn sóng nước và tiền cổ, sắc đồng trầm mặc trang nhã.", "meaning": "Lễ vật trọng thể dành cho giới thương gia và gia chủ, dùng dâng cúng tại đền miếu cầu mong phú quý tụ hội, gia sản bền vững qua nhiều thế hệ."}, {"tt": 10, "tier": "Quý Lễ", "name": "Vân Đoạn Tế Y (雲緞祭衣)", "hb": 950, "cd": 105, "spec": "Một xấp lụa tơ tằm Tô Châu dệt trơn màu vàng nghệ hoặc đỏ chu sa, bề mặt bóng mượt như nước, dệt chìm hoa văn mây lành.", "meaning": "Dùng để dâng cúng may lễ y khoác lên tôn tượng tại Chính Giác Cung, làm khăn phủ án thờ hoặc may tràng phan, thể hiện sự tôn kính trang nghiêm và gu thẩm mỹ tinh tế của bậc khuê các."}, {"tt": 11, "tier": "Quý Lễ", "name": "Lưu Ly Liên Đăng (琉璃蓮燈)", "hb": 700, "cd": 78, "spec": "Một cặp chân đèn hình hoa sen tám cánh đúc từ lưu ly màu hổ phách trong suốt, kèm theo bình nhỏ dầu hạt cải ép lạnh tinh khiết, cháy sáng không khói.", "meaning": "Dâng đèn tại Chính Giác Cung mang ý nghĩa soi sáng trí tuệ, cầu phúc lành cho gia quyến. Thường được dâng cúng vào các ngày rằm, mùng một hoặc dịp lễ cầu an cho bậc trưởng bối."}, {"tt": 12, "tier": "Quý Lễ", "name": "Kim Bích Tiên Đào (金碧仙桃)", "hb": 650, "cd": 72, "spec": "Khay sơn mài đỏ bày chín chiếc bánh bao nhân đậu đỏ hạt sen, tạo hình trái đào phớt hồng tinh xảo, trên đỉnh điểm một lá vàng thực phẩm mỏng.", "meaning": "Món lễ vật không thể thiếu trong các dịp lễ đại khánh trong cung cũng như phủ đệ, dâng lên các bậc trưởng thượng hoặc chư thần để cầu chúc phúc lộc viên mãn, an khang dài lâu."}, {"tt": 13, "tier": "Quý Lễ", "name": "Kim Thủ Linh Quả (金手靈果)", "hb": 500, "cd": 56, "spec": "Trái Phật thủ chín vàng rực rỡ, các nhánh xòe đều tựa bàn tay lành, tỏa hương thơm thanh mát bền lâu, bày trên đĩa sứ trắng viền vàng.", "meaning": "Thanh quả quý giá chỉ dùng để trưng bày dâng hương hoa ngày Tết hoặc đại lễ, ngụ ý bàn tay che chở, giữ gìn phước báu và thanh danh cho gia tộc."}, {"tt": 14, "tier": "Quý Lễ", "name": "Bạch Liên Tố Tử (白蓮素子)", "hb": 450, "cd": 50, "spec": "Túi gấm thêu hoa sen đựng hạt sen trắng ngà tuyển chọn kỹ lưỡng, hạt mẩy đều, đã rút tâm để giữ trọn vị bùi ngọt thanh khiết.", "meaning": "Dâng tại Chính Giác Cung hoặc tổ tiên trong các ngày lễ tiết, biểu thị tấm lòng trong sạch giữ mình giữa chốn phồn hoa và lời cầu chúc con cháu sum vầy, nối dõi hưng thịnh."}, {"tt": 15, "tier": "Quý Lễ", "name": "Thập Niên Nữ Nhi Hồng (十年女兒紅)", "hb": 800, "cd": 89, "spec": "Vò sành tráng men nâu cổ kính, miệng niêm phong bằng đất sét đỏ và vải điều, chứa rượu nếp cái hoa vàng ủ đủ mười năm, hương nồng vị êm.", "meaning": "(Chỉ dùng trong tế tự & đàn lễ) Danh tửu dùng dâng cúng các bậc tiền nhân, Võ Thánh hoặc trong các buổi lễ khao thưởng, tế trời đất của quan viên, thể hiện sự hào sảng và trọng lễ nghĩa."}, {"tt": 16, "tier": "Quý Lễ", "name": "Tế Phẩm Tam Sinh (祭品三牲)", "hb": 1050, "cd": 117, "spec": "Mâm gỗ chạm khắc tinh xảo bày biện ba món lễ mặn đã chế biến chỉnh tề: một khối thịt ba chỉ vuông vức, một con gà trống thiến vàng ươm và một con cá chép đỏ.", "meaning": "(Chỉ dùng trong tế tự & đàn lễ) Quy cách lễ vật chuẩn mực trong các dịp tế lễ Điền Thần, Thành Hoàng, lễ khai trương hoặc tạ ơn trời đất sau khi hoàn thành đại sự."}, {"tt": 17, "tier": "Quý Lễ", "name": "Chu Sa Ấn Nê (朱砂印泥)", "hb": 550, "cd": 61, "spec": "Hộp sứ thanh hoa nhỏ chứa một lạng mực chu sa đỏ thẫm nghiền mịn trộn dầu thực vật quý, sắc đỏ tươi tắn bền màu qua năm tháng.", "meaning": "Dâng lên các đàn lễ, đền thờ hoặc dùng trong các nghi thức viết sớ tấu trình, đóng ấn lễ nghi, tượng trưng cho sự trang trọng, chính trực và lời nguyện cầu son sắt."}, {"tt": 18, "tier": "Quý Lễ", "name": "Hồng Chỉ Tấu Chương (紅紙奏章)", "hb": 450, "cd": 50, "spec": "Cuộn giấy tuyên chỉ đỏ tươi viền nhũ vàng, gấp nếp ngay ngắn theo đúng quy cách văn thư lễ nghi triều đình.", "meaning": "Dùng để chép sớ cầu phúc, sớ tạ lễ hoặc ghi lại tâm nguyện dâng lên thần minh trong các dịp đại lễ, thể hiện sự kính cẩn và chỉn chu của người hành lễ."}, {"tt": 19, "tier": "Quý Lễ", "name": "Huyền Thiết Môn Hoàn (玄鐵門環)", "hb": 750, "cd": 83, "spec": "Một cặp vòng gõ cửa đúc từ sắt đen tôi luyện kỹ lưỡng, mặt ngoài chạm nổi hoa văn mây cuộn và cổ triện, buộc kèm dải lụa đỏ cát tường.", "meaning": "Lễ vật đặc biệt dâng lên miếu Thành Hoàng hoặc Môn Thần vào dịp cuối năm, ngụ ý cầu mong gia trạch vững vàng, giữ vững nề nếp và bình yên trước mọi sóng gió bên ngoài."}, {"tt": 20, "tier": "Quý Lễ", "name": "Tùng Bách Chi (松柏枝)", "hb": 250, "cd": 28, "spec": "Bó cành tùng xanh biếc xen lẫn cành bách lá kim cứng cáp, buộc gọn bằng sợi gai tự nhiên, tỏa hương nhựa thông thanh mát.", "meaning": "Dâng cúng trong các buổi tế lễ mùa đông hoặc mừng thọ trưởng bối, tượng trưng cho khí tiết kiên cường, sự trường tồn bền bỉ của gia tộc bất chấp sương gió."}, {"tt": 21, "tier": "Quý Lễ", "name": "Hàn Mai Tuyết Phấn (寒梅雪粉)", "hb": 600, "cd": 67, "spec": "Hũ sứ trắng men ngọc đựng một lạng hương phấn điều chế từ hoa mai trắng, bạch chỉ và cam tùng, nghiền mịn như phấn tuyết.", "meaning": "Hương lạnh thanh khiết, u nhã như mai nở giữa tuyết sương. Thường được khuê tú, phi tần hoặc bậc văn nhân dâng cúng nơi tịnh thất Chính Giác Cung để giữ lòng thanh cao, sáng suốt khi đứng trước biến cố."}, {"tt": 22, "tier": "Quý Lễ", "name": "Hỷ Văn Ngân Bát (喜紋銀鉢)", "hb": 750, "cd": 83, "spec": "Một đôi bát tế bằng sứ thanh hoa vẽ họa tiết hỷ văn và mây tụ, viền miệng khảm bạc mỏng, đáy có lạc khoản triện đỏ.", "meaning": "Dùng dâng cúng chè, quả hoặc lễ vật nhỏ trong các dịp lễ thành thân, cầu tự hoặc chúc phúc gia đạo sum vầy, biểu thị sự hòa hợp, viên mãn đôi đường."}, {"tt": 23, "tier": "Quý Lễ", "name": "Cổ Mộc Bái Đôn (古木拜墩)", "hb": 1000, "cd": 111, "spec": "Đôn ngồi bằng gỗ cổ thụ lâu năm phơi qua sương gió, mặt đôn đánh bóng mộc mạc, chạm chìm vân mây cổ điển.", "meaning": "Đặt tại Chính Giác Cung, từ đường hoặc mang theo khi hành hương dài ngày để làm chỗ quỳ lạy thanh tịnh. Tượng trưng cho sự bền bỉ, vững chãi và lòng kiên nhẫn gánh vác gia sự."}, {"tt": 24, "tier": "Quý Lễ", "name": "Tố Bút Hạp (素筆匣)", "hb": 650, "cd": 72, "spec": "Hộp gỗ lê chạm triện đơn giản, bên trong đặt bốn cây bút lông cán trúc ngà, đầu bút chọn lông chồn vàng mềm mại.", "meaning": "Lễ vật tao nhã dành cho chốn học đường, Văn Miếu hoặc dâng cúng tiên hiền, ngụ ý văn phong chuẩn mực, giữ gìn khí tiết thanh liêm của kẻ sĩ giữa chốn quan trường."}, {"tt": 25, "tier": "Quý Lễ", "name": "Kim Hạnh Tô Bính (金杏酥餅)", "hb": 350, "cd": 39, "spec": "Khay sơn đen bày mười hai chiếc bánh hạnh nhân ép khuôn hình đồng tiền cổ, bề mặt điểm hạt vừng trắng rang thơm.", "meaning": "Món điểm tâm dâng cúng trang nhã trong các ngày lễ tiết hoặc dâng lên trưởng bối, tượng trưng cho tấm lòng hiếu kính trọn vẹn và sự tính toán chu toàn, chừng mực."}, {"tt": 26, "tier": "Quý Lễ", "name": "Phục Linh Trà (茯苓茶)", "hb": 300, "cd": 33, "spec": "Hộp thiếc nhỏ đựng bánh trà ép từ trà xanh thượng hạng phối cùng phục linh thái lát mỏng, tỏa hương thảo mộc dịu nhẹ.", "meaning": "Thường dùng dâng cúng trong các dịp tiết khí giao mùa hoặc cầu an cho người thân đau yếu, ngụ ý thanh lọc khí huyết, dưỡng tâm an thần, cầu mong thân thể kiện khang."}, {"tt": 27, "tier": "Quý Lễ", "name": "Thất Sắc Lễ Tiên (七色禮箋)", "hb": 500, "cd": 56, "spec": "Tập giấy lễ nghi nhuộm thủ công bảy sắc trầm nhã (xanh ngọc, vàng nhạt, hồng phấn, lam nhạt, tím khói, trắng ngà, nâu trầm), gấp nếp ngay ngắn.", "meaning": "Dùng để chép lời nguyện cầu, ghi chép công đức hoặc làm lễ vật dâng cúng trong các ngày đại lễ cầu phúc, thể hiện sự khéo léo, tinh tế và lòng thành kính nhiều tầng bậc."}, {"tt": 28, "tier": "Quý Lễ", "name": "Trấn Khế Hoàn (鎮契環)", "hb": 850, "cd": 94, "spec": "Vòng đồng đúc nặng tay, khắc chữ triện cổ mang ý nghĩa \"Chính trực – Minh bạch\", đi kèm dải lụa đỏ buộc gọn.", "meaning": "Vật phẩm mang sắc thái quan trường và thương đạo, thường được quan viên, gia chủ hoặc thương nhân dâng cúng tại miếu thờ khi ký kết khế ước, nhậm chức hoặc khởi đầu công việc trọng đại để cầu sự công minh, vững bền."}, {"tt": 29, "tier": "Quý Lễ", "name": "Hàn Lộ Cúc (寒露菊)", "hb": 200, "cd": 22, "spec": "Bó hoa cúc vàng nhạt và cúc trắng hái vào tiết Hàn Lộ, cuống dài tươi tắn, hương hoa dịu nhẹ thoang thoảng trong gió thu.", "meaning": "Lễ vật đặc trưng của mùa thu, dâng cúng tổ tiên, Chính Giác Cung hoặc các vị thần linh để bày tỏ lòng biết ơn, giữ khí chất thanh tao và nhắc nhở đạo hiếu kính trọng nguồn cội."}, {"tt": 30, "tier": "Quý Lễ", "name": "Ngân Ty Hương Nang (銀絲香囊)", "hb": 550, "cd": 61, "spec": "Túi thơm dệt bằng chỉ tơ mảnh pha ánh bạc, thêu hoa văn thanh nhã, bên trong chứa thảo mộc khô sấy thơm, đầu túi rủ tua rua mượt mà.", "meaning": "Vật phẩm tinh xảo thường được hậu cung, mệnh phụ hoặc tiểu thư dâng cúng tại Chính Giác Cung để cầu bình an, giữ gìn phẩm hạnh đoan trang và gửi gắm tâm tư kín đáo."}, {"tt": 1, "tier": "Thượng Lễ", "name": "Trầm Thủy Tôn Hương (沉水尊香)", "hb": 3200, "cd": 213, "spec": "Hộp gỗ tử đàn khảm ngà, đựng tám viên hương nén chế từ trầm hương trầm thủy lâu năm cùng nhựa thông già.", "meaning": "Hương trầm sâu lắng, tỏa chậm mà bền lâu, giúp tĩnh tâm an thần trong các đại lễ tại Chính Giác Cung hoặc nghi thức trọng yếu của gia tộc."}, {"tt": 2, "tier": "Thượng Lễ", "name": "Vũ Di Nham Trà (武夷岩茶)", "hb": 2000, "cd": 133, "spec": "Hũ sứ men lam cổ đựng ba lạng nham trà Vũ Di, cánh trà săn chắc, hương mộc và sắc quả chín trầm ấm.", "meaning": "Nước trà trong sáng, hậu vị trầm êm, dùng dâng lên Chính Giác Cung, bậc trưởng thượng cao niên hoặc tiếp đón bậc tôn quý trong những buổi hội họp trang trọng."}, {"tt": 3, "tier": "Thượng Lễ", "name": "Cổ Niên Phổ Trà (古年普茶)", "hb": 2300, "cd": 153, "spec": "Bánh trà phổ nhĩ cổ thụ ép khuôn chặt, lá trà dày dặn, ủ tự nhiên lâu năm, gói giấy bản mộc mạc.", "meaning": "Sắc nước đỏ nâu sẫm, vị trầm dày lắng đọng, hợp dâng trong đại lễ mùa đông hoặc khi cần giữ tâm thế vững vàng, sâu sắc trước biến động."}, {"tt": 4, "tier": "Thượng Lễ", "name": "Thanh Tùng Trọng Chi (青松重枝)", "hb": 1800, "cd": 120, "spec": "Cành tùng cổ thụ xanh biếc chọn lựa kỹ lưỡng, buộc dải lụa cống đoạn màu vàng nhạt, đặt trên khay gỗ mun phẳng mịn.", "meaning": "Dâng trong đại lễ khánh thọ hoặc nghi thức trọng thể, ngụ ý khí tiết kiên cường, sự trường tồn và nề nếp bền vững của gia môn."}, {"tt": 5, "tier": "Thượng Lễ", "name": "Bạch Ngọc Thanh Tuyền (白玉清泉)", "hb": 2800, "cd": 187, "spec": "Bình ngọc Hòa Điền trắng ngà vân mịn đi kèm chén ngọc nhỏ, chứa nước suối tinh lọc dâng theo nếp lễ nghi trang trọng.", "meaning": "Biểu thị sự trong sáng, ngay thẳng và tâm thế điềm đạm khi hành lễ trọng đại hoặc cầu sự minh bạch, giữ gìn thanh danh."}, {"tt": 6, "tier": "Thượng Lễ", "name": "Vân Cẩm Hoa Phục (雲錦華服)", "hb": 3800, "cd": 253, "spec": "Một xấp vân gấm Nam Kinh dệt hoa văn nổi sắc đỏ son trầm, bề mặt dày dặn, bóng mượt, viền chỉ tơ tinh xảo.", "meaning": "Dùng để may lễ phục, tràng phan hoặc khăn phủ án thờ trọng thể tại Chính Giác Cung, thể hiện sự tôn kính cao nhất và gia thế nền nã."}, {"tt": 7, "tier": "Thượng Lễ", "name": "Tống Cẩm Nhã Cân (宋錦雅巾)", "hb": 2500, "cd": 167, "spec": "Khăn lễ dệt từ tống cẩm Tô Châu màu xanh trầm, hoa văn mảnh nhỏ sắc sảo, gấp nếp ngay ngắn.", "meaning": "Dùng phủ nhẹ trên mâm lễ vật hoặc lau sạch ngọc khí trước khi dâng, toát lên sự chỉnh chu, chừng mực và nề nếp quý tộc."}, {"tt": 8, "tier": "Thượng Lễ", "name": "Cống Đoạn Chân Phủ (貢緞真鋪)", "hb": 2400, "cd": 160, "spec": "Tấm vải cống đoạn dệt mật độ cao màu vàng nhạt trầm, mặt vải mượt như mặt nước, viền chỉ tơ mảnh.", "meaning": "Dùng trải dưới lễ vật hoặc bệ dâng lễ tại Chính Giác Cung, giữ sự trang nghiêm, phẳng phiu và tôn trọng nghi thức đại lễ."}, {"tt": 9, "tier": "Thượng Lễ", "name": "Lăng La Trích Bích (綾羅摘璧)", "hb": 2200, "cd": 147, "spec": "Khăn lăng lụa Tô Châu màu ngọc nhạt dệt hoa văn chìm đơn sắc, mềm mại và giữ nếp trang nhã.", "meaning": "Dùng lót chén trà hoặc bọc vật phẩm dâng cúng trong lễ tiết thanh nhã, ngụ ý sự thanh tao, giữ gìn danh tiết."}, {"tt": 10, "tier": "Thượng Lễ", "name": "Ngọc Tôn Vân Khuê (玉尊雲圭)", "hb": 4600, "cd": 307, "spec": "Khối ngọc dương chi Hòa Điền trắng ngà mịn màng, chạm nổi vân mây cổ điển, đặt trên đế gỗ trầm mộc mạc.", "meaning": "Lễ vật bậc cao dành cho các dịp đại khánh, lễ cầu phúc trọng yếu hoặc dâng tại Chính Giác Cung, ngụ ý phẩm hạnh cao khiết và sự viên mãn lâu dài."}, {"tt": 11, "tier": "Thượng Lễ", "name": "Cổ Đồng Chân Đỉnh (古銅真鼎)", "hb": 5000, "cd": 333, "spec": "Đỉnh đồng cổ ba chân kích thước nhỏ gọn để dâng lễ, mặt đỉnh khắc hoa văn cổ triện, sắc đồng trầm ngả xanh rêu tự nhiên.", "meaning": "Vật phẩm mang sắc thái lễ nghi trang nghiêm bậc nhất, dùng trong các buổi tế lễ lớn, tạ ơn trời đất hoặc đánh dấu cột mốc trọng đại của gia tộc, quan trường."}, {"tt": 12, "tier": "Thượng Lễ", "name": "Thanh Thạch Cương Mộc (青石剛木)", "hb": 2600, "cd": 173, "spec": "Phiến đá xanh cổ mài nhẵn, khắc mấy chữ cổ triện ngắn gọn, đặt gọn trên bệ gỗ chắc chắn.", "meaning": "Dâng cúng khi bước vào giai đoạn trọng đại hoặc đối diện thử thách lớn, ngụ ý giữ vững nền tảng, lời thề và sự điềm tĩnh trước biến cố."}, {"tt": 13, "tier": "Thượng Lễ", "name": "Thiệu Hưng Tôn Tửu (紹興尊酒)", "hb": 2500, "cd": 167, "spec": "Vò hoàng tửu Thiệu Hưng ủ lâu năm từ gạo nếp và men truyền thống, màu hổ phách trầm, miệng vò niêm phong vải đỏ.", "meaning": "Dâng trong lễ tế tổ tiên, khánh thọ hoặc nghi thức trang trọng, ngụ ý nghĩa tình sâu dày, ủ càng lâu càng đằm thắm."}, {"tt": 14, "tier": "Thượng Lễ", "name": "Nữ Nhi Trọng Tửu (女兒重酒)", "hb": 2300, "cd": 153, "spec": "Bình gốm men trầm đựng hoàng tửu Nữ Nhi Hồng ủ kín lâu năm, dáng bình cổ kính, nút đậy buộc chỉ tơ.", "meaning": "Dùng trong các dịp trọng đại của gia môn, lễ cầu phúc hoặc chúc tụng trang nghiêm, biểu thị sự gìn giữ tâm ý qua năm tháng."}, {"tt": 15, "tier": "Thượng Lễ", "name": "Ngự Tiên Chân Quả (御仙真果)", "hb": 1700, "cd": 113, "spec": "Mâm sơn son thếp vàng nhạt bày tuyển chọn đào tiên hoặc hồng giòn đúng mùa, xếp lớp ngay ngắn.", "meaning": "Dâng trong các đại lễ tiết, lễ mừng thọ hoặc tế tự gia tộc, cầu chúc phúc lộc dồi dào, gia đạo hưng thịnh và hòa thuận."}, {"tt": 16, "tier": "Thượng Lễ", "name": "Cổ Triện Thanh Sớ (古篆清疏)", "hb": 2700, "cd": 180, "spec": "Cuộn giấy Tuyên Thành cao cấp viền nhũ vàng nhạt, nét chữ triện trang trọng, cột dây lụa quyên nhạt đi kèm ống đựng gỗ tử đàn.", "meaning": "Dùng ghi chép lời nguyện cầu lớn, lễ tạ ơn trọng yếu hoặc lời thề ước trang nghiêm dâng lên chốn điện thờ Chính Giác Cung."}, {"tt": 17, "tier": "Thượng Lễ", "name": "Tùng Yên Trọng Mặc (松煙重墨)", "hb": 1900, "cd": 127, "spec": "Thỏi mực tùng yên đúc khuôn cổ, làm từ bồ hóng gỗ thông già, sắc mực đen sâu, mài ra mùi thơm mộc mạc.", "meaning": "Dùng để chép sớ lễ, lời thệ ước hoặc văn tự trang trọng, ngụ ý lời viết chân thành, nét chữ ngay thẳng, bền bỉ với thời gian."}, {"tt": 18, "tier": "Thượng Lễ", "name": "Chu Sa Minh Ấn (朱砂明印)", "hb": 3000, "cd": 200, "spec": "Hộp sứ men ngọc đựng son chu sa nghiền mịn cùng ấn triện gỗ quý khắc chữ cổ, đặt trên khay gỗ sơn mài.", "meaning": "Dùng điểm son hoặc đóng triện lên sớ lễ, văn thư trọng yếu tại Chính Giác Cung, biểu thị sự xác tín, nghiêm cẩn và giữ trọn lời cam kết."}, {"tt": 19, "tier": "Thượng Lễ", "name": "Sơn Mài Vân Bàn (漆繪雲盤)", "hb": 2900, "cd": 120, "spec": "Mâm sơn mài thủ công nhiều lớp bóng mịn, vẽ họa tiết mây nước cổ điển bằng nhũ vàng nhạt, viền mâm gọn gàng.", "meaning": "Dùng dâng lễ vật quý giá trong các nghi thức lớn, giữ sự trang trọng, chỉnh chu và tôn vinh giá trị lễ vật dâng lên."}, {"tt": 20, "tier": "Thượng Lễ", "name": "Đàn Hương Nhã Trâm (檀香雅簪)", "hb": 2200, "cd": 110, "spec": "Cây trâm gỗ đàn hương già màu nâu trầm, dáng thẳng thanh thoát, đầu trâm khắc nổi hoa văn cổ điển đơn giản.", "meaning": "Vật phẩm dâng cúng mang sắc thái lễ nghi – khuê phòng trang trọng, ngụ ý giữ nếp đoan trang, tự trọng và sự điềm đạm của người hành lễ."}, {"tt": 21, "tier": "Thượng Lễ", "name": "Tỷ Ngọc Chân Khuê (璽玉真圭)", "hb": 4600, "cd": 230, "spec": "Ngọc khuê mài vát đầu nhọn từ ngọc bích cổ, sắc xanh ngọc trầm lắng, đặt trên khay gỗ sơn đen trước án.", "meaning": "Dâng cúng tại Chính Giác Cung hoặc nghi thức trọng thể, lấy dáng lễ khí cổ đại để biểu trưng cho sự đoan chính, giữ lòng ngay thẳng và hành xử chừng mực."}, {"tt": 22, "tier": "Thượng Lễ", "name": "Tuyết Phách Tôn Ngọc (雪魄尊玉)", "hb": 4800, "cd": 240, "spec": "Khối ngọc trắng tinh khôi vân mây mịn, chạm khắc hoa văn cổ điển thanh thoát, đặt trên đế gỗ mun trên bệ cúng.", "meaning": "Dâng trong đại lễ cầu sự sáng tỏ, giữ gìn thanh danh và tâm thế thanh khiết trước biến cố lớn của gia tộc hay quan trường."}, {"tt": 23, "tier": "Thượng Lễ", "name": "Huyền Thạch Trọng Khuê (玄石重圭)", "hb": 3600, "cd": 180, "spec": "Tấm đá huyền thạch đen sẫm mài mịn chế tác dáng khuê cổ, cạnh vát gọn, đặt trang trọng trên án lễ.", "meaning": "Dâng cúng khi bước vào giai đoạn nhiều thử thách, ngụ ý cầu sự kiên định, vững vàng trước sóng gió và giữ trọn nề nếp."}, {"tt": 24, "tier": "Thượng Lễ", "name": "Tố Ngân Nhã Cốc (素銀雅斛)", "hb": 3200, "cd": 160, "spec": "Chén lớn bằng bạc ròng gõ tay theo dáng cổ điển mộc mạc, thành dày, đặt ngay ngắn trên khay lễ cúng.", "meaning": "Dùng rót trà hoặc tửu dâng lên án thờ, tiền nhân và Chính Giác Cung, ngụ ý sự tinh ròng, bền bỉ và giữ gìn nếp thanh liêm."}, {"tt": 25, "tier": "Thượng Lễ", "name": "Cổ Tiền Nhã Bàn (古錢雅盤)", "hb": 2800, "cd": 140, "spec": "Đĩa gỗ quý khảm các đồng tiền cổ đồng đúc tay theo dáng tròn lỗ vuông cổ điển, xếp thành vòng viền đều đặn đặt lên mâm lễ.", "meaning": "Dâng cúng cầu sự hanh thông trong công vụ, gia đạo và giữ sự quân bình giữa tài sản cùng lễ nghĩa."}, {"tt": 26, "tier": "Thượng Lễ", "name": "Bạch Hào Chân Trà (白毫真茶)", "hb": 2500, "cd": 125, "spec": "Hũ thiếc kín khí đựng búp trà bạch hào non phủ lớp lông tơ trắng bạc, mở nắp dâng lên án lễ buổi sớm.", "meaning": "Dâng trà quý hiếm trong nghi thức sáng sớm tại Chính Giác Cung hoặc lễ cúng tiền nhân, tỏ lòng thanh kính và tôn trọng nề nếp."}, {"tt": 27, "tier": "Thượng Lễ", "name": "Tuyết Sơn Nhã Trà (雪山雅茶)", "hb": 2400, "cd": 120, "spec": "Hộp gỗ tuyết tùng đựng trà lá dẹt hái trên sườn núi cao lạnh, đặt trang trọng bên chén cúng.", "meaning": "Dâng cúng khi cần giữ tâm trí sáng suốt, điềm đạm và cầu sự bình ổn trước những bước ngoặt trọng yếu."}, {"tt": 28, "tier": "Thượng Lễ", "name": "Long Tiên Chân Hương (龍涎真香)", "hb": 4400, "cd": 220, "spec": "Hộp gỗ đàn hương nhỏ đựng viên hương ủ theo công thức cổ truyền, đốt dâng trên lư hương trước án.", "meaning": "Hương liệu quý hiếm trong nghi lễ xưa, dùng dâng cúng trong đại lễ hoặc không gian hành lễ trang nghiêm để giữ sự lắng đọng."}, {"tt": 29, "tier": "Thượng Lễ", "name": "Tùng Hương Chân Thán (松香真炭)", "hb": 2000, "cd": 100, "spec": "Hũ gốm nhỏ đựng viên than củi gỗ thông già đốt hồng cùng nhựa thông khô, đặt cạnh lư hương để rắc dâng lễ.", "meaning": "Vật phẩm châm hương – giữ nhiệt có thật trong nghi lễ cổ, dâng cúng ngụ ý gột rửa tạp niệm và giữ lòng thành kính chừng mực."}, {"tt": 30, "tier": "Thượng Lễ", "name": "Nhân Sâm Trọng Căn (人參重根)", "hb": 5200, "cd": 260, "spec": "Hộp gỗ lót lụa tống cẩm đựng củ sâm già dáng đẹp, rễ tơ còn nguyên vẹn, mở nắp đặt lên mâm lễ cúng.", "meaning": "Dâng cúng bậc trưởng thượng đã khuất, dịp lễ mừng thọ hoặc cầu sức khỏe cho gia môn, ngụ ý sự bồi đắp bền bỉ và trường thọ."}, {"tt": 31, "tier": "Thượng Lễ", "name": "Thục Cẩm Hoa Phủ (蜀錦華鋪)", "hb": 4000, "cd": 200, "spec": "Tấm gấm Thục nổi tiếng xưa với sắc đỏ tía và xanh đậm cổ điển, dệt hoa văn tinh xảo, trải ngay ngắn dưới lễ vật cúng.", "meaning": "Dùng lót án thờ hoặc phủ mâm lễ dâng cúng trọng đại, thể hiện bề dày thủ công truyền thống và sự trang trọng."}, {"tt": 32, "tier": "Thượng Lễ", "name": "Triều La Nhã Phục (朝羅雅服)", "hb": 3100, "cd": 155, "spec": "Xấp vải la dệt mắt lưới mảnh đều, màu sắc trầm nhã, gấp vuông vức đặt trên khay dâng lễ.", "meaning": "Dâng trong nghi thức lễ tiết mùa ấm hoặc làm lễ phục dâng cúng trang nhã, giữ nét thanh thoát, đoan chính."}, {"tt": 33, "tier": "Thượng Lễ", "name": "Ngự Tuyên Chân Quyển (御宣真卷)", "hb": 3400, "cd": 170, "spec": "Cuộn giấy Tuyên Thành loại dày, bề mặt mịn mượt, mép viền dệt chỉ lụa nhạt, đặt trên án dâng lời khấn nguyện hoặc ghi chép trọng yếu.", "meaning": "Dùng chép văn tự trang trọng dâng cúng lên Chính Giác Cung hoặc gia từ, ghi dấu những lời nguyện cầu và cột mốc lớn của gia tộc."}, {"tt": 34, "tier": "Thượng Lễ", "name": "Đoan Nghiên Tôn Thạch (端硯尊石)", "hb": 3800, "cd": 190, "spec": "Nghiên mực đá Đoan cổ kính, vân đá tự nhiên mịn màng, đặt trang trọng trên án thờ hoặc bàn lễ.", "meaning": "Dâng cúng ngụ ý giữ nếp học vấn, nét bút ngay thẳng và sự tôn kính đối với văn chương, lễ nghĩa truyền thống."}, {"tt": 35, "tier": "Thượng Lễ", "name": "Hổ Phách Nhã Châu (琥珀雅珠)", "hb": 3700, "cd": 185, "spec": "Chuỗi hạt hổ phách tự nhiên màu vàng mật ong trầm, trong mờ, mài tròn đều tay, đặt gọn trên khay lễ cúng.", "meaning": "Dâng cúng cầu sự bình an, sáng suốt và giữ tâm thế điềm tĩnh giữa chốn nhiều đổi thay, thị phi."}, {"tt": 36, "tier": "Thượng Lễ", "name": "Tuế Nguyệt Chân Tửu (歲月真酒)", "hb": 3500, "cd": 175, "spec": "Vò tửu ủ lâu năm đựng trong bình sứ men nâu, niêm phong giấy đỏ viết niên kỷ ủ, đặt trước án lễ cúng.", "meaning": "Dâng trong đại lễ giỗ tổ, lễ đoàn viên hoặc lễ cúng trọng đại, ngụ ý thời gian thử thách và tình nghĩa bền chặt."}, {"tt": 37, "tier": "Thượng Lễ", "name": "Ngọc Bôi Nhã Tửu (玉杯雅酒)", "hb": 4100, "cd": 205, "spec": "Chén ngọc mỏng nhẹ đi kèm bình nhỏ đựng rượu trắng chưng cất tinh khiết, đặt trên khay sơn mài dâng trước án.", "meaning": "Dùng rót dâng trong nghi thức cúng lễ trang trọng, giữ sự thanh tao, trang nghiêm và chừng mực."}, {"tt": 38, "tier": "Thượng Lễ", "name": "Hồng Tiêu Chân Quả (紅宵真果)", "hb": 2100, "cd": 105, "spec": "Đĩa sứ trắng bày ba trái lê cổ truyền vỏ mượt, cuống lá tươi, đặt trang trọng trên bàn lễ cúng.", "meaning": "Quả dâng lễ thanh đạm trong lịch sử lễ tiết, ngụ ý sự thanh khiết, hòa khí gia đạo và lòng thành kính dâng lên chư vị."}, {"tt": 39, "tier": "Thượng Lễ", "name": "Lạc Thư Trọng Thiếp (洛書重帖)", "hb": 2900, "cd": 145, "spec": "Tập giấy gấp kiểu gấp quạt cổ điển, chép lại đồ thức số học cổ truyền bằng mực tàu ngay ngắn, đặt trên mâm lễ.", "meaning": "Dâng cúng tại Chính Giác Cung khi cầu sự sáng suốt, trật tự và thuận lẽ trong kế hoạch lớn của phủ đệ hay gia tộc."}, {"tt": 40, "tier": "Thượng Lễ", "name": "Kim Ty Tôn Khung (金絲尊框)", "hb": 5500, "cd": 275, "spec": "Khung gỗ quý chạm khắc viền mảnh thếp vàng nhạt, lồng tranh chữ hoặc lời răn cổ điển, đặt trang trọng trên bệ lễ.", "meaning": "Dâng cúng để tôn vinh giá trị gia huấn, nề nếp cổ truyền và giữ vững đạo lý qua các thế hệ."}];
    const CGC_RITUALS = [{"id": "I", "title": "Cầu an lễ 祈安禮", "purpose": "Cầu bình an, sức khỏe, gia đạo yên ổn, tiêu trừ điều bất lợi và tránh tai ương.", "target": "Cá nhân, gia đình hoặc toàn bộ phủ đệ.", "venue": "Cầu An Điện.", "host": "Pháp sư hoặc Thượng sư.", "offerings": "Hương, đèn, hoa trắng, quả thanh, nước tịnh và một tấm An Phúc Sớ ghi tên những người được cầu an.", "steps": ["1. Tịnh đàn: Pháp sư rảy nước tịnh quanh hương án, thắp ba ngọn Minh đăng tượng trưng cho thân an, tâm an và gia an.", "2. Khải lễ: Người thỉnh lễ dâng hương, hành tam bái trước tượng Chính Giác Thánh Tôn.", "3. Cáo an: Pháp sư đọc An Phúc Sớ, xướng tên người thỉnh, nơi cư trú và điều mong cầu.", "4. Hành pháp: Chủ lễ tụng ba lượt An Minh Chân Kinh, đánh chuông chín tiếng, sau đó trao cho người thỉnh một tấm An Phúc Phù.", "5. Viên lễ: Hóa sớ, tắt hai đèn phụ, giữ một đèn chính cháy đến hết tuần hương."], "prayer": "“Minh quang chiếu hộ, bách ách tiêu trừ, thân tâm thường tịnh, gia thất vĩnh an.”", "note": "Ý nghĩa: Ba ngọn đèn tượng trưng cho sự hòa hợp giữa bản thân, tâm thức và gia đình. Lễ chủ về cầu bình an, không mang ý nghĩa bảo đảm người hành lễ sẽ không gặp bệnh tật hay tai nạn."}, {"id": "II", "title": "Cầu duyên lễ 祈緣禮", "purpose": "Cầu gặp nhân duyên tốt đẹp, hôn nhân hòa hợp, hóa giải bất đồng trong tình cảm.", "target": "Người chưa thành hôn, đôi lứa hoặc vợ chồng.", "venue": "Hợp Duyên Điện, phụng thờ Từ Quang Thánh Mẫu.", "host": "Lễ sư hoặc Pháp sư.", "offerings": "Hai ngọn đèn đỏ, hoa sen hồng, một dải lụa đỏ, hương và Hợp Duyên Sớ.", "steps": ["1. Khai duyên: Chủ lễ thắp hai ngọn đèn tượng trưng cho hai tâm nguyện, đặt cách nhau một khoảng trên hương án.", "2. Cáo nguyện: Người thỉnh dâng hương, trình bày mong muốn tìm được lương duyên hoặc giữ gìn hôn nhân.", "3. Kết duyên: Pháp sư dùng dải lụa đỏ nối hai chân đèn, đọc Hợp Duyên Chúc Văn, cầu cho những người hữu duyên được gặp gỡ trong sự thuận hòa.", "4. Thỉnh phúc: Người thỉnh hành ba lạy, nhận một nút chỉ hồng được kết từ dải lụa dùng trong lễ.", "5. Viên lễ: Tháo dải lụa, kết thúc nghi thức và ghi tên người thỉnh vào Duyên Phúc Sổ."], "prayer": "“Lương duyên thuận hợp, đồng tâm tương kính, tình nghĩa trường tồn, gia môn hòa mỹ.”", "note": "Điều cấm kỵ: Cầu Duyên Lễ không được dùng để cưỡng cầu tình cảm của người đã khước từ, phá hoại hôn nhân hoặc ép buộc người khác kết duyên."}, {"id": "III", "title": "Phúc đức lễ 福德禮", "purpose": "Cầu bồi đắp phúc trạch, vun bồi đức hạnh, đem phúc lành đến bản thân và con cháu.", "target": "Cá nhân, gia đình, dòng họ. Đặc biệt phổ biến trong các thế gia vọng tộc.", "venue": "Tích Phúc Điện.", "host": "Pháp sư hoặc Đại Pháp sư.", "offerings": "Chín chén nước trong, hoa quả, hương đèn, Phúc Đức Sớ và phẩm vật bố thí.", "steps": ["1. Thiết phúc đàn: Bày chín chén nước thành hình vòng cung, tượng trưng cho chín phương hội tụ phúc khí.", "2. Cáo đức: Pháp sư đọc Phúc Đức Sớ, ghi nhận những việc thiện mà người thỉnh đã thực hiện và tâm nguyện tu dưỡng về sau.", "3. Cửu nguyện: Người thỉnh thực hiện chín lần cúi đầu, mỗi lần phát nguyện một đức hạnh như nhân ái, chính trực, hiếu thuận, khiêm cung.", "4. Tích phúc: Người thỉnh trao phẩm vật cho Phổ Tế Viện để phân phát cho người nghèo. Pháp sư rót chín chén nước vào một bình Phúc Thủy.", "5. Viên lễ: Chủ lễ tụng Tích Phúc Chân Văn, dùng Phúc Thủy tưới cây trong khuôn viên cung, biểu trưng cho phúc đức sinh trưởng."], "prayer": "“Thiện căn quảng thực, phúc trạch diên trường, tích đức lưu hậu, gia môn cát khánh.”", "note": "Ý nghĩa: Chính Giác Cung quan niệm phúc đức không thể chỉ cầu bằng hương khói. Lễ Tăng Phúc Đức vì vậy bắt buộc có hành vi thiện nguyện thực tế."}, {"id": "IV", "title": "Quan lộc lễ 官祿禮", "purpose": "Cầu công danh thuận lợi, được trọng dụng, sự nghiệp hanh thông và bổng lộc chính đáng gia tăng.", "target": "Quan lại, sĩ tử, người cầu chức, thương nhân và những người chuẩn bị nhận trọng trách.", "venue": "Minh Lộc Điện.", "host": "Đại Pháp sư hoặc Thượng sư.", "offerings": "Một ngọn đèn vàng, bút lông, nghiên mực, lụa vàng, hương và Công Danh Sớ.", "steps": ["1. Khai lộc: Pháp sư thắp Minh Lộc Đăng, đặt bút và nghiên mực trước điện, tượng trưng cho tài năng và công nghiệp.", "2. Cáo danh: Người thỉnh trình họ tên, chức vị hiện tại, điều mong cầu hoặc công việc chuẩn bị thực hiện.", "3. Minh chí: Người thỉnh dùng bút viết một câu thể hiện chí hướng của mình lên lụa vàng, sau đó dâng lên hương án.", "4. Thỉnh lộc: Chủ lễ tụng Minh Công Lộc Văn, đóng Chính Lộc Ấn lên bản sớ, cầu cho người có tài đức gặp thời được sử dụng.", "5. Viên lễ: Công Danh Sớ được hóa, còn dải lụa ghi chí hướng được trả về cho người thỉnh để giữ làm vật nhắc nhở."], "prayer": "“Công danh chính đạt, tài đức tương xứng, quý nhân phù trợ, phúc lộc hanh thông.”", "note": "Điều cấm kỵ: Không được cầu đoạt chức của người khác bằng thủ đoạn bất chính, cầu thắng trong việc tham ô hoặc che giấu tội lỗi. Giáo hội quan niệm lộc bất chính là nguồn của tai họa."}, {"id": "V", "title": "Cầu tài lễ 祈財禮", "purpose": "Cầu buôn bán thuận lợi, sản nghiệp phát triển, tài sản được gìn giữ.", "target": "Thương nhân, chủ điền trang, người mở cửa hàng hoặc lập cơ nghiệp.", "venue": "Tụ Lộc Điện.", "host": "Pháp sư.", "offerings": "Năm đồng tiền tượng trưng, một đấu ngũ cốc, nước trong, hương đèn và Tài Lộc Sớ.", "steps": ["1. Khai tài đàn: Đặt năm đồng tiền ở năm vị trí trên hương án, giữa đặt đấu ngũ cốc.", "2. Cáo nghiệp: Người thỉnh trình bày nghề nghiệp, công việc và điều mong cầu.", "3. Chiêu lộc: Pháp sư đọc Tụ Lộc Chúc Văn, thu năm đồng tiền về giữa đấu ngũ cốc, tượng trưng cho tài khí hội tụ.", "4. Thụ lộc: Người thỉnh nhận một đồng tiền đã hành lễ, bốn đồng còn lại được đưa vào kho lễ của cung.", "5. Viên lễ: Hóa sớ, chia ngũ cốc làm phẩm vật phát cho người nghèo hoặc dùng trong bếp thiện."], "prayer": "“Ngũ phương tụ lộc, chính nghiệp sinh tài, thương hành thuận đạt, tài khố an hòa.”", "note": "Ý nghĩa: Cầu Tài Lễ hướng đến của cải từ lao động và giao thương chính đáng, không dùng để cầu lợi từ hành vi gian trá."}, {"id": "VI", "title": "Cầu tự lễ 祈嗣禮", "purpose": "Cầu con cháu, cầu gia đình được viên mãn và trẻ nhỏ được bình an.", "target": "Vợ chồng mong có con, gia đình chuẩn bị đón trẻ chào đời.", "venue": "Từ Sinh Điện, phụng thờ Từ Quang Thánh Mẫu.", "host": "Pháp sư.", "offerings": "Hoa sen trắng, hạt sen, hai ngọn đèn, nước tịnh và Cầu Tự Sớ.", "steps": ["1. Tịnh tâm: Hai vợ chồng dâng hương, cùng thực hiện ba lạy trước điện.", "2. Cáo tự: Pháp sư đọc sớ, trình bày tâm nguyện có con và nuôi dưỡng con cháu thành người hiền thiện.", "3. Kết phúc: Chủ lễ đặt một hạt sen vào chén nước, tượng trưng cho mầm sống và sự sinh trưởng.", "4. Thụ phúc: Hai vợ chồng cùng nhận một túi vải nhỏ đựng hạt sen khô và lời chúc của chủ lễ.", "5. Viên lễ: Chủ lễ tụng Từ Sinh Phúc Văn, khép lễ bằng chín tiếng chuông."], "prayer": "“Sinh cơ hòa thuận, tử tức an khang, mẫu tử bình an, gia môn hưng thịnh.”", "note": "Lễ này thể hiện tâm nguyện và sự nâng đỡ tinh thần, không được coi là phương pháp bảo đảm sinh con hay thay thế chăm sóc y tế."}, {"id": "VII", "title": "Diên Thọ Lễ 延壽禮", "purpose": "Cầu trường thọ, thân tâm an ổn, tuổi già được con cháu phụng dưỡng.", "target": "Người cao tuổi, cha mẹ hoặc bậc trưởng thượng trong gia tộc.", "venue": "Trường Minh Điện.", "host": "Pháp sư hoặc Thượng sư.", "offerings": "Một ngọn trường minh đăng, đào biểu trưng, nước trong, hoa và Diên Thọ Sớ.", "steps": ["1. Khai thọ: Thắp Trường Minh Đăng ở chính giữa điện.", "2. Cáo thọ: Con cháu xướng tên người được cầu phúc và tuổi thọ hiện tại.", "3. Dâng hiếu: Đại diện con cháu dâng nước, quả, hành lễ kính bái cha mẹ hoặc trưởng thượng.", "4. Chúc thọ: Pháp sư tụng Diên Thọ Chân Văn, trao Thọ Phúc Thiếp ghi lời chúc lành.", "5. Viên lễ: Người được cầu thọ cùng con cháu hành lễ tạ trước chính điện."], "prayer": "“Thân khang thần định, tuế nguyệt an hòa, phúc thọ diên trường, tử tôn hiếu thuận.”", "note": ""}, {"id": "VIII", "title": "An Trạch Lễ 安宅禮", "purpose": "Cầu sự bình an, hòa thuận và thuận lợi khi xây dựng hoặc chuyển vào phủ đệ mới.", "target": "Gia chủ, dòng họ, vương công khai phủ hoặc người xây dựng từ đường.", "venue": "Trực tiếp tại phủ đệ hoặc nhà mới.", "host": "Pháp sư phối hợp với Địa sư.", "offerings": "Hương, đèn, năm chén nước, ngũ cốc, An Trạch Sớ và đèn Minh Phúc.", "steps": ["1. Khảo trạch: Địa sư xem xét hướng cửa, bố cục nhà và vị trí đặt hương án theo nghi thức truyền thống.", "2. Tịnh trạch: Pháp sư đưa nước tịnh qua bốn góc chính của nhà, sau đó trở về chính sảnh.", "3. Cáo trạch: Gia chủ dâng hương, đọc tên phủ đệ và trình bày tâm nguyện.", "4. An phúc: Đặt một bình ngũ cốc tại nơi thờ phụng, thắp Minh Phúc Đăng.", "5. Viên lễ: Pháp sư đọc An Trạch Chúc Văn, gia chủ cùng người thân hành lễ tạ."], "prayer": "“Trạch môn an định, gia khí hòa minh, xuất nhập bình an, phúc trạch trường hưng.”", "note": ""}, {"id": "IX", "title": "Tiêu Tai Giải Hạn Lễ 消災解限禮", "purpose": "Cầu vượt qua vận hạn, xoa dịu bất an và nhắc nhở người thỉnh điều chỉnh những hành vi có thể gây tai họa.", "target": "Người gặp quẻ hung, đại hung hoặc đang trải qua giai đoạn nhiều khó khăn.", "venue": "Giải Ách Điện.", "host": "Thượng sư hoặc Đại Pháp sư.", "offerings": "Ba ngọn đèn trắng, nước tịnh, hương, hoa và Tiêu Tai Sớ.", "steps": ["1. Khải hạn: Người thỉnh trình bày hoàn cảnh, tên quẻ hoặc điều bất lợi đang lo ngại.", "2. Tịnh tâm: Chủ lễ thắp ba ngọn đèn, đọc lời khuyên răn về giữ đức, tránh hiểm và sửa lỗi.", "3. Giải ách: Pháp sư tụng Tiêu Tai Minh Văn, dùng nước tịnh tượng trưng cho việc gột bỏ điều mê lầm.", "4. Phát nguyện: Người thỉnh tự viết ba việc cụ thể mình sẽ sửa đổi hoặc thực hiện để giảm rủi ro.", "5. Viên lễ: Hóa Tiêu Tai Sớ, người thỉnh mang bản phát nguyện về làm theo."], "prayer": "“Ách tận tâm minh, tai tiêu đức trưởng, chuyển nguy thành an, chính niệm thường tồn.”", "note": "Giáo luật: Không được lấy quẻ hung làm căn cứ đe dọa người thỉnh, buộc họ cúng tiền hoặc hứa chắc chắn rằng hành lễ sẽ xóa bỏ tai họa."}, {"id": "X", "title": "An Linh Cầu Siêu Lễ 安靈求超禮", "purpose": "Tưởng niệm người đã mất, cầu cho linh thức được thanh tịnh, thân quyến được an lòng và người sống tiếp nối những điều thiện lành.", "target": "Người mới qua đời, gia đình có tang hoặc dòng họ tổ chức lễ tưởng niệm tổ tiên.", "venue": "An Linh Điện hoặc tại tư gia.", "host": "Đại Pháp sư, Pháp sư thuộc An Linh Viện.", "offerings": "Bài vị, hương, hoa trắng, nước tịnh, đèn dẫn linh và An Linh Sớ.", "steps": ["1. Thiết linh đàn: Đặt bài vị ở chính giữa, hai bên thắp đèn trắng, trước án có hương hoa và nước trong.", "2. Triệu niệm: Pháp sư xướng họ tên, ngày mất và danh phận của người quá cố, mời thân quyến cùng tưởng niệm.", "3. Cáo linh: Chủ lễ đọc An Linh Sớ, tụng Minh Độ Chân Kinh, cầu cho linh thức rời bỏ mọi điều vướng mắc.", "4. Dẫn linh: Chủ lễ nâng đèn dẫn linh, đi ba vòng quanh hương án theo chiều quy định, thân quyến chắp tay tiễn biệt.", "5. Viên lễ: Hóa sớ, an vị bài vị hoặc chuyển đến nơi thờ phụng đã định, kết thúc bằng tiếng chuông dài."], "prayer": "“Trần duyên an tức, linh thức quang minh, ly ưu tịnh niệm, quy hướng Minh Cảnh.”", "note": "Ý nghĩa: Nghi lễ nhấn mạnh sự tưởng nhớ, báo hiếu và an ủi người đang sống. Trong tín ngưỡng Chính Giác Cung, lời cầu siêu biểu đạt ước nguyện cho linh thức được an lành, không phải sự xác nhận rằng linh thức đã đạt một cảnh giới nào đó."}, {"id": "XI", "title": "Hộ Quốc Đại lễ 護國大禮", "purpose": "Cầu quốc thái dân an, mùa màng thuận lợi, xã tắc yên ổn và bách tính được hưởng phúc.", "target": "Hoàng đế, hoàng thất hoặc triều đình thỉnh lễ.", "venue": "Chính Giác Đại Điện.", "host": "Đại Cung chủ, cùng Tả Hữu Cung chính và các vị Đại Thánh sư.", "offerings": "Chín ngọn đại minh đăng, hương trầm, hoa quả, ngũ cốc, nước thanh và Hộ Quốc Kim Sớ.", "steps": ["1. Khai đại đàn: Đại Cung chủ cùng các Thánh sư tiến vào điện, chuông và khánh nổi lên chín hồi.", "2. Nghênh lễ: Hoàng đế hoặc đại diện triều đình dâng hương, hành lễ trước Chính Giác Thánh Tôn.", "3. Cáo quốc: Đại Cung chủ tuyên đọc Hộ Quốc Kim Sớ, xướng quốc hiệu, niên hiệu và điều triều đình mong cầu.", "4. Cửu minh: Chín ngọn đại đăng lần lượt được thắp sáng, các Thánh sư đồng tụng Hộ Quốc Minh Kinh.", "5. Thụ phúc: Đại Cung chủ trao Hộ Quốc Phúc Thiếp cho đại diện triều đình, đồng thời cầu chúc cho bá tánh bình an.", "6. Viên đại lễ: Hóa Kim Sớ, nổi chín tiếng đại chung, các chức sắc và quan viên lần lượt hành lễ tạ."], "prayer": "“Quốc tộ diên trường, sơn hà an định, phong điều vũ thuận, vạn dân hưởng phúc.”", "note": ""}];

    let tqtpHistory = (window.PHH_CLOUD?.roulette.history || []).map(h => TQTP_SLOTS[h.slotIndex]).filter(Boolean);
    let tqtpSpinning = false;
    let offeringCart = {};
    let ritualOfferingCart = {};
    let cgcShopFilter = 'all';
    let cgcShopSearch = '';
    let cgcSelectedRitual = '';

    function cgcEsc(s) {
      return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function cgcOpenRitualModal(idx) {
      const r = CGC_RITUALS[idx];
      if (!r) return;
      const meta = (typeof LE_TE_LIST !== 'undefined' && LE_TE_LIST[idx]) ? LE_TE_LIST[idx] : null;
      let modal = document.getElementById('cgc-ritual-modal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'cgc-ritual-modal';
        modal.className = 'fixed inset-0 z-[90] hidden items-center justify-center bg-[#091713]/80 p-4 backdrop-blur-sm';
        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
          if (e.target === modal) modal.classList.add('hidden'), modal.classList.remove('flex');
        });
      }
      modal.innerHTML = `
        <div class="paper-card max-w-2xl w-full max-h-[88vh] overflow-y-auto border-t-4 border-t-silk-gold shadow-2xl">
          <div class="bg-pine text-silk-light px-5 py-4 flex items-start justify-between gap-3 sticky top-0 z-10">
            <div>
              <div class="text-[10px] uppercase tracking-[0.2em] text-silk-gold">Phúc Lễ · Thánh Lễ Viện</div>
              <h3 class="font-serif-title text-xl font-bold mt-0.5">${cgcEsc(r.id)}. ${cgcEsc(r.title)}</h3>
              ${meta ? `<div class="text-xs text-ink-mist mt-1">Công đức cố định: <strong class="text-silk-gold">+${meta[2]} CĐ</strong> · Phí mời NPC: <strong>${cgcEsc(meta[3])}</strong> · Tổng dự kiến: <strong>${cgcEsc(meta[4])}</strong></div>` : ''}
            </div>
            <button type="button" id="cgc-modal-close" class="shrink-0 whitespace-nowrap border border-silk-gold/40 bg-pine-deep/70 px-2.5 py-1 text-xs text-silk-light hover:border-silk-gold">Đóng</button>
          </div>
          <div class="p-5 space-y-4 text-xs leading-6 text-ink/90">
            <div class="grid sm:grid-cols-2 gap-3 bg-paper border border-ink/10 p-3.5">
              <div><strong class="text-pine">Mục đích:</strong> ${cgcEsc(r.purpose)}</div>
              <div><strong class="text-pine">Đối tượng:</strong> ${cgcEsc(r.target)}</div>
              <div><strong class="text-pine">Nơi hành lễ:</strong> ${cgcEsc(r.venue)}</div>
              <div><strong class="text-pine">Chủ lễ:</strong> ${cgcEsc(r.host)}</div>
            </div>
            <div>
              <h4 class="font-serif-title text-sm font-bold text-ink border-b border-ink/15 pb-1 mb-1.5">Lễ vật chuẩn bị</h4>
              <p>${cgcEsc(r.offerings)}</p>
            </div>
            <div>
              <h4 class="font-serif-title text-sm font-bold text-ink border-b border-ink/15 pb-1 mb-1.5">Trình tự nghi thức</h4>
              <ol class="list-decimal pl-5 space-y-1.5">
                ${r.steps.map(st => `<li>${cgcEsc(st.replace(/^\d+\.\s*/, ''))}</li>`).join('')}
              </ol>
            </div>
            ${r.prayer ? `<div class="bg-[#eae1cf] border-l-4 border-l-silk-gold p-3.5">
              <div class="text-[10px] uppercase tracking-widest text-ink-muted font-semibold mb-1">Lời nguyện</div>
              <p class="font-serif-title italic text-sm text-ink">${cgcEsc(r.prayer)}</p>
            </div>` : ''}
            ${r.note ? `<div class="border border-seal/25 bg-[#f2e6e1] p-3 text-[11px] text-ink/90">
              <strong class="text-seal">Lưu ý / Giáo luật:</strong> ${cgcEsc(r.note)}
            </div>` : ''}
            <div class="flex justify-end gap-2 pt-2 border-t border-ink/10">
              <button type="button" id="cgc-modal-use-ritual" class="bg-pine text-silk-light px-4 py-1.5 text-xs font-semibold hover:bg-pine-deep border border-silk-gold/40">Chọn lễ này để tính công đức</button>
            </div>
          </div>
        </div>`;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.getElementById('cgc-modal-close').onclick = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      };
      document.getElementById('cgc-modal-use-ritual').onclick = () => {
        cgcSelectedRitual = String(idx);
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        const offBtn = document.querySelector('#cgc-subnav [data-sub="offering"]');
        if (offBtn) offBtn.click();
        else renderCGC('offering');
      };
    }

    function renderCGC(sub) {
      const el = document.getElementById('cgc-content');
      if (!el) return;
      if (sub === 'wheel') {
        const canShowTqtpRates = window.PHH_CLOUD?.can('cgc:rates') === true;
        const tqtpWeights = window.PHH_GET_TQTP_WEIGHTS();
        const pos = [
          [0,0],[0,1],[0,2],[0,3],[0,4],
          [1,4],[2,4],[3,4],
          [4,4],[4,3],[4,2],[4,1],[4,0],
          [3,0],[2,0],[1,0]
        ];
        const gridCells = Array.from({length: 5}, () => Array(5).fill(null));
        pos.forEach(([r, c], idx) => { gridCells[r][c] = idx; });
        let gridHtml = '';
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 5; c++) {
            if (r === 1 && c === 1) {
              gridHtml += `<div class="tqtp-hub col-span-3 row-span-3 wave-bg border border-silk-gold/45 flex flex-col items-center justify-center p-4 text-center space-y-2.5">
                <div class="font-cjk text-lg text-silk-gold">天官賜福</div>
                <div class="text-xs text-ink-mist max-w-[210px]">Quỹ đạo hình chữ nhật — mỗi lượt cầu phúc chắc chắn nhận phúc phần.</div>
                ${canShowTqtpRates
                  ? '<div class="text-[10px] text-silk-gold border border-silk-gold/40 bg-pine-deep/70 px-2 py-0.5">Chế độ QTV: đang hiển thị tỷ lệ mật</div>'
                  : ''}
                <button type="button" id="tqtp-spin-btn" class="bg-silk-gold text-pine-deep font-bold px-5 py-2 text-xs uppercase tracking-wider hover:bg-silk-light transition shadow-lg">Quay ngay</button>
                <div id="tqtp-result" class="text-xs text-silk-light min-h-[2.2rem] px-2"></div>
              </div>`;
            } else if (r >= 1 && r <= 3 && c >= 1 && c <= 3) {
              continue;
            } else {
              const idx = gridCells[r][c];
              const s = TQTP_SLOTS[idx];
              gridHtml += `<div data-tqtp-idx="${idx}" class="tqtp-cell paper-card p-2 flex flex-col items-center justify-center text-center min-h-[76px]">
                <div class="font-serif-title text-[11px] sm:text-xs font-bold leading-tight">${s.label}</div>
                <div class="text-[10.5px] text-ink-muted mt-0.5">${s.sub}</div>
                ${canShowTqtpRates ? `<div class="text-[10px] text-seal font-semibold mt-0.5">${Array.isArray(tqtpWeights) ? tqtpWeights[idx] : '—'}% <span class="text-pine font-normal">(QTV)</span></div>` : ''}
              </div>`;
            }
          }
        }
        el.innerHTML = `
          <div class="grid gap-6 lg:grid-cols-12 items-start">
            <div class="lg:col-span-8">
              <div class="tqtp-ring grid grid-cols-5 gap-2">${gridHtml}</div>
            </div>
            <div class="lg:col-span-4 space-y-4">
              <div class="paper-card p-5 space-y-2 border-t-4 border-t-silk-gold text-xs">
                <h4 class="font-serif-title text-base font-bold text-ink">Quý nhân tương trợ (3 cấp)</h4>
                <p>• <strong>Cấp I:</strong> Đỡ đần chuyện nhỏ — NPC giúp sức.</p>
                <p>• <strong>Cấp II:</strong> Đỡ đần mức trung, hóa giải chuyện nhỏ — NPC QTV / nhiệm vụ người chơi khác.</p>
                <p>• <strong>Cấp III:</strong> Đỡ đần nguy cơ cao, hóa giải chuyện nhỏ/trung — NPC giúp sức.</p>
                <p class="text-[11px] text-ink-muted pt-1 border-t border-ink/10">Lưu ý: Không cộng dồn các lượt để nâng cấp độ. Nếu không nắm bắt kịp tình tiết xoay chuyển vẫn tính đã dùng 1 lượt.</p>
              </div>
              <div class="paper-card p-5 space-y-2">
                <div class="flex items-center justify-between">
                  <h4 class="font-serif-title text-base font-bold text-ink">Lịch sử quay</h4>
                  <button type="button" id="tqtp-clear-btn" class="text-[11px] text-seal hover:underline">Xóa</button>
                </div>
                <ul id="tqtp-history" class="space-y-1.5 text-xs text-ink/85 max-h-56 overflow-y-auto"></ul>
              </div>
            </div>
          </div>

          <div class="mt-6 paper-card overflow-hidden">
            <div class="bg-pine px-4 py-3 text-silk-light flex flex-wrap items-center justify-between gap-2">
              <h4 class="font-serif-title text-base font-bold">Danh mục Phúc Phần — Thiên Quan Tứ Phúc</h4>
              <span class="text-[10px] uppercase tracking-wider text-silk-gold">${canShowTqtpRates ? 'Hiển thị cả tỷ lệ mật (QTV có quyền)' : ''}</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted">
                  <tr>
                    <th class="px-3 py-2 border-b border-ink/15">Nhóm phúc phần</th>
                    <th class="px-3 py-2 border-b border-ink/15">Mức thưởng</th>
                    ${canShowTqtpRates ? '<th class="px-3 py-2 border-b border-ink/15 text-seal">Tỷ lệ (QTV)</th>' : ''}
                    <th class="px-3 py-2 border-b border-ink/15">Tình huống / Cơ chế</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-ink/10">
                  ${TQTP_SLOTS.map((slot, i) => `
                    <tr class="hover:bg-paper/60">
                      <td class="px-3 py-2 font-semibold text-ink whitespace-nowrap">${cgcEsc(slot.sub)}</td>
                      <td class="px-3 py-2 text-pine font-semibold">${cgcEsc(slot.label)}</td>
                      ${canShowTqtpRates ? `<td class="px-3 py-2 text-seal font-semibold whitespace-nowrap">${tqtpWeights && tqtpWeights.length === TQTP_SLOTS.length ? ((Number(tqtpWeights[i]) / tqtpWeights.reduce((a, b) => a + b, 0)) * 100).toFixed(2) + '%' : '—'}</td>` : ''}
                      <td class="px-3 py-2 text-ink/85">${cgcEsc(slot.note)}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>`;
        const renderHist = () => {
          document.getElementById('tqtp-history').innerHTML = tqtpHistory.length
            ? tqtpHistory.map(h => `<li class="border-b border-ink/10 pb-1"><strong>${h.label}</strong> <span class="text-ink-muted">(${h.sub})</span> — ${h.note}</li>`).join('')
            : '<li class="text-ink-muted">Chưa có lượt quay nào.</li>';
        };
        renderHist();
        document.getElementById('tqtp-clear-btn').addEventListener('click', async () => {
          const ok = await window.PHH_CLOUD?.roulette.clearTqtpHistory();
          if (ok === false) return;
          tqtpHistory = [];
          renderHist();
        });
        document.getElementById('tqtp-spin-btn').addEventListener('click', async () => {
          if (tqtpSpinning) return;
          tqtpSpinning = true;
          const winIdx = await window.PHH_CLOUD?.roulette.spinTqtp();
          if (typeof winIdx !== 'number' || winIdx < 0 || winIdx >= TQTP_SLOTS.length) {
            tqtpSpinning = false;
            return;
          }
          const cells = Array.from(el.querySelectorAll('[data-tqtp-idx]'));
          cells.forEach(c => c.classList.remove('lit', 'won'));
          const steps = 32 + winIdx;
          let step = 0;
          const tick = () => {
            cells.forEach(c => c.classList.remove('lit'));
            const cur = step % TQTP_SLOTS.length;
            const target = el.querySelector(`[data-tqtp-idx="${cur}"]`);
            if (target) target.classList.add('lit');
            step++;
            if (step <= steps) {
              const delay = step > steps - 8 ? 140 + (step - (steps - 8)) * 35 : 55;
              setTimeout(tick, delay);
            } else {
              cells.forEach(c => c.classList.remove('lit'));
              const wt = el.querySelector(`[data-tqtp-idx="${winIdx}"]`);
              if (wt) wt.classList.add('won');
              const s = TQTP_SLOTS[winIdx];
              document.getElementById('tqtp-result').innerHTML = `<strong>Trúng: ${s.label}</strong> (${s.sub})<br/>${s.note}`;
              if (window.PHH_CLOUD?.user) {
                tqtpHistory = window.PHH_CLOUD.roulette.history.map(h => TQTP_SLOTS[h.slotIndex]).filter(Boolean);
              } else {
                tqtpHistory.unshift(s);
                tqtpHistory = tqtpHistory.slice(0, 100);
              }
              renderHist();
              tqtpSpinning = false;
            }
          };
          tick();
        });
      } else if (sub === 'offering') {
        const ritualCartCount = Object.values(ritualOfferingCart).reduce((a, b) => a + (Number(b) > 0 ? Number(b) : 0), 0);
        el.innerHTML = `
          <div class="grid gap-4 md:grid-cols-3 mb-6">
            <div class="paper-card p-4 border-t-4 border-t-pine text-xs space-y-1.5">
              <div class="font-serif-title text-sm font-bold text-ink">Điều kiện tham gia C1 / C2 / C3</div>
              <p><strong>C1:</strong> Role ≥15 cmt/bài (hoặc đăng bài + ≥10 cmt). Mở cổng tập thể &amp; tích công đức web.</p>
              <p><strong>C2:</strong> Tham gia ≥3 bài &amp; đăng 2 bài (mỗi bài ≥15 cmt). Tự lập đàn tối đa <strong>1 bài/tuần</strong>.</p>
              <p><strong>C3:</strong> Đi cùng bài đăng cá nhân của người khác (không bắt buộc đạt C1, đăng ký phối diễn).</p>
            </div>
            <div class="paper-card p-4 border-t-4 border-t-silk-gold text-xs space-y-1.5">
              <div class="font-serif-title text-sm font-bold text-ink">3 phương thức cầu phúc</div>
              <p><strong>Gia tộc:</strong> Không giới hạn người · 1 lần/tuần · Chủ trì <strong>+100 CĐ</strong> · Lễ vật chia ⅓ riêng / ⅔ gia tộc.</p>
              <p><strong>Cá nhân:</strong> Tối đa 7 người · 2 lần/tuần · Mục tiêu <strong>+50 CĐ</strong>, chủ trì <strong>+50 CĐ</strong>.</p>
              <p><strong>Tập thể:</strong> Tối đa 5 người (chỉ hoàng thất chủ trì) · Chủ trì <strong>+100 CĐ</strong> · ⅔ + CĐ lễ chia đều.</p>
            </div>
            <div class="paper-card p-4 border-t-4 border-t-seal text-xs space-y-1.5">
              <div class="font-serif-title text-sm font-bold text-ink">Lịch &amp; Phí mời NPC (Hòa Kim)</div>
              <p><strong>Tập thể group:</strong> Thứ 6, 19:00 – 12:00 trưa hôm sau (tối đa <strong>150 CĐ/lần</strong>; web: 100 CĐ/lần, 2 lần/tuần).</p>
              <p><strong>10 HK:</strong> Đạo sĩ/Tăng nhân thường · <strong>15 HK:</strong> Chấp sự/Pháp sư.</p>
              <p><strong>25 HK:</strong> Cao tăng/Đạo trưởng · <strong>100 HK:</strong> Quốc sư/Toàn đàn (cần Hoàng đế phê chuẩn).</p>
            </div>
          </div>

          <div class="grid gap-6 lg:grid-cols-12 items-start">
            <div class="lg:col-span-7 paper-card p-5 space-y-4" data-phh-admin-calc="offering">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div class="flex items-center gap-2">
                    <h4 class="font-serif-title text-lg font-bold text-ink">Tính Hương Hỏa, Lễ Vật &amp; Công Đức</h4>
                    <span class="border border-silk-gold/50 bg-[#ebe3d2] px-2 py-0.5 text-[10px] font-semibold text-pine-deep uppercase tracking-wider">QTV</span>
                  </div>
                  <p class="text-[11px] text-ink-muted">Cộng gộp cả Hương Hỏa tập thể (23 món) lẫn Lễ Vật tự lập đàn đã chọn từ Kho Lễ Vật (${ritualCartCount} món).</p>
                </div>
                <button type="button" id="off-reset" class="phh-calc-body text-xs text-seal hover:underline">Đặt lại tất cả</button>
              </div>
              <div class="phh-calc-lock"><span class="inline-flex items-center gap-1.5 font-medium"><i data-lucide="lock" class="w-3.5 h-3.5 text-seal"></i>Công cụ tính toán chỉ dành cho Quản trị viên</span><button type="button" data-tab-trigger="admin" class="phh-calc-lock-btn">Đăng nhập QTV</button></div>
              <div class="phh-calc-body space-y-4">
              <div class="grid sm:grid-cols-2 gap-3 text-xs">
                <div class="flex items-center justify-between bg-paper p-3 border border-ink/10">
                  <span><strong>Quỳ bái thành tâm</strong><br/><span class="text-[10px] text-ink-muted">+10 CĐ / 3 lần bái / cmt</span></span>
                  <input id="off-kneel" type="number" min="0" max="10" value="1" class="w-16 border border-ink/25 bg-[#eae1cf] text-ink px-2 py-1 text-center" />
                </div>
                <div class="bg-paper p-3 border border-ink/10 space-y-1">
                  <label for="off-ritual-sel" class="font-semibold text-ink block">Kèm đàn Lễ Tế (tùy chọn)</label>
                  <select id="off-ritual-sel" class="w-full border border-ink/25 bg-[#eae1cf] text-ink px-2 py-1 text-xs">
                    <option value="">— Không chọn đàn lễ —</option>
                    ${LE_TE_LIST.map((l, idx) => `<option value="${idx}" ${cgcSelectedRitual === String(idx) ? 'selected' : ''}>${l[0]}. ${l[1]} (+${l[2]} CĐ · ${l[3]})</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span class="font-semibold text-ink">Hương Hỏa tập thể (23 món)</span>
                <button type="button" id="off-open-shop" class="border border-pine/40 bg-paper px-2.5 py-1 text-[11px] font-semibold text-pine hover:bg-pine hover:text-silk-light transition">+ Chọn thêm từ Kho 100 Lễ Vật</button>
              </div>
              <div class="grid gap-2 sm:grid-cols-2 max-h-72 overflow-y-auto pr-1">
                ${HUONG_HOA_ITEMS.map((it, i) => `
                  <div class="flex items-center justify-between border border-ink/10 bg-[#eae1cf] px-3 py-2 text-xs text-ink">
                    <div>
                      <div class="font-semibold text-ink">${it.name}</div>
                      <div class="text-[10px] text-ink-muted">${it.grp} · +${it.cd} CĐ · ${it.hb} HB</div>
                    </div>
                    <input type="number" min="0" value="${offeringCart[i]||0}" data-off-idx="${i}" class="w-14 border border-ink/25 px-1.5 py-0.5 text-center" />
                  </div>`).join('')}
              </div>
              <div id="off-ritual-cart-box" class="space-y-1.5"></div>
              <div id="off-summary" class="bg-pine-deep border border-silk-gold/35 p-4 text-ink-light text-xs flex flex-wrap items-center justify-between gap-3"></div>
              </div>
            </div>
            <div class="lg:col-span-5 paper-card overflow-hidden">
              <div class="bg-pine px-4 py-3 text-silk-light flex items-center justify-between">
                <h4 class="font-serif-title text-base font-bold">11 Lễ Tế Chính Giác Cung</h4>
                <span class="text-[10px] text-silk-gold">Nhấn từng lễ để xem nghi thức</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Lễ tế</th><th class="px-3 py-2 border-b border-ink/15">CĐ</th><th class="px-3 py-2 border-b border-ink/15">Tổng chi phí</th></tr></thead>
                  <tbody class="divide-y divide-ink/10">
                    ${LE_TE_LIST.map((l, idx) => `<tr data-ritual-open="${idx}" class="hover:bg-[#eae1cf] cursor-pointer transition"><td class="px-3 py-2 font-semibold text-ink"><span class="text-pine">${l[0]}.</span> ${l[1]} <span class="text-[10px] text-pine underline ml-1">Xem</span></td><td class="px-3 py-2 text-pine font-bold whitespace-nowrap">+${l[2]}</td><td class="px-3 py-2 text-seal whitespace-nowrap">${l[4]}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <p class="p-3 text-[11px] text-ink-muted border-t border-ink/10">Lưu ý: <strong>Hộ Quốc Đại lễ</strong> cần Hoàng đế phê chuẩn. Tư gia muốn làm lễ riêng cần trả phí mời Đạo sĩ (HK) chưa tính tiền lễ vật.</p>
            </div>
          </div>

          <div class="mt-6 grid gap-6 lg:grid-cols-2">
            <div class="paper-card overflow-hidden">
              <div class="bg-pine px-4 py-3 text-silk-light flex flex-wrap items-center justify-between gap-1">
                <h4 class="font-serif-title text-base font-bold">Mốc thưởng Công Đức Cá nhân</h4>
                <span class="text-[10px] tracking-widest uppercase text-silk-gold">8 mốc · 250 – 2.500 CĐ</span>
              </div>
              <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Mốc CĐ</th><th class="px-3 py-2 border-b border-ink/15">Phần thưởng</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">250 CĐ</td><td class="px-3 py-2">2 lượt quay Thiên Quan Tứ Phúc + 300 HB</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">500 CĐ</td><td class="px-3 py-2">3 lượt quay Thiên Quan Tứ Phúc + 20 HK</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">800 CĐ</td><td class="px-3 py-2">1 lần hóa giải xăm Tiểu Hung + 500 HB</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">1.100 CĐ</td><td class="px-3 py-2">4 lượt quay Thiên Quan Tứ Phúc + 35 HK + 1 Mật Vụ lệnh</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">1.400 CĐ</td><td class="px-3 py-2">Quý nhân tương trợ I + 1.000 HB</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">1.750 CĐ</td><td class="px-3 py-2">1 lần hóa giải xăm Đại Hung + 50 HK + 1 Ám vệ</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">2.100 CĐ</td><td class="px-3 py-2">Quý nhân tương trợ II + 5 lượt quay Thiên Quan Tứ Phúc + 1 Tử sĩ</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-seal whitespace-nowrap">2.500 CĐ</td><td class="px-3 py-2">Quý nhân tương trợ III + 100 HK + 2 Ám vệ</td></tr>
                </tbody>
              </table>
              </div>
            </div>

            <div class="paper-card overflow-hidden">
              <div class="bg-pine px-4 py-3 text-silk-light flex flex-wrap items-center justify-between gap-1">
                <h4 class="font-serif-title text-base font-bold">Mốc thưởng Công Đức Gia tộc (Quỹ tộc)</h4>
                <span class="text-[10px] tracking-widest uppercase text-silk-gold">8 mốc · 800 – 7.500 CĐ</span>
              </div>
              <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Mốc CĐ</th><th class="px-3 py-2 border-b border-ink/15">Phần thưởng</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">800 CĐ</td><td class="px-3 py-2">1.000 HB + 1 lượt quay Thiên Quan Tứ Phúc/người</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">1.500 CĐ</td><td class="px-3 py-2">30 HK + 1 lần hóa giải xăm Tiểu Hung</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">2.300 CĐ</td><td class="px-3 py-2">2.500 HB + 3 Mật Vọng lệnh + 2 lượt quay Thiên Quan Tứ Phúc/người</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">3.200 CĐ</td><td class="px-3 py-2">50 HK + 1 lần hóa giải xăm Đại Hung + 1 Quý nhân phù trợ I</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">4.200 CĐ</td><td class="px-3 py-2">2 lần hóa giải xăm Đại Hung + 5 Thị vệ + 80 HK + 2 lượt quay Thiên Quan Tứ Phúc/người</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">5.200 CĐ</td><td class="px-3 py-2">3 lần hóa giải xăm Tiểu Hung + 1 Quý nhân phù trợ II + 2 Ám vệ</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">6.300 CĐ</td><td class="px-3 py-2">100 HK + 5.000 HB + 3 lượt quay Thiên Quan Tứ Phúc/người + 1 Tử sĩ</td></tr>
                  <tr class="hover:bg-paper/60"><td class="px-3 py-2 font-bold text-seal whitespace-nowrap">7.500 CĐ</td><td class="px-3 py-2">2 lần hóa giải xăm Đại Hung + 150 HK + 8.000 HB + 1 Quý nhân phù trợ III</td></tr>
                </tbody>
              </table>
              </div>
            </div>
          </div>
          `;

        const calcOff = () => {
          const kneel = Number(document.getElementById('off-kneel').value) || 0;
          let cd = kneel * 10, hb = 0, hk = 0, ritualLine = '';
          const itemsLines = [];
          const rSel = document.getElementById('off-ritual-sel').value;
          cgcSelectedRitual = rSel;
          if (rSel !== '' && LE_TE_LIST[Number(rSel)]) {
            const l = LE_TE_LIST[Number(rSel)];
            const hkNum = parseInt(String(l[3]).replace(/[^\d]/g, ''), 10) || 0;
            hk += hkNum;
            cd += Number(l[2]) || 0;
            ritualLine = `${l[0]}. ${l[1]} (+${l[2]} CĐ · phí NPC ${l[3]})`;
          }
          Object.entries(offeringCart).forEach(([idx, qty]) => {
            const it = HUONG_HOA_ITEMS[idx];
            if (it && qty > 0) {
              cd += it.cd * qty;
              hb += it.hb * qty;
              itemsLines.push(`  • [Hương hỏa] ${it.name} ×${qty} | ${(it.hb * qty).toLocaleString('vi-VN')} HB | +${it.cd * qty} CĐ`);
            }
          });
          const ritualCartEntries = [];
          Object.entries(ritualOfferingCart).forEach(([idx, qty]) => {
            const it = CGC_OFFERINGS[idx];
            if (it && qty > 0) {
              cd += it.cd * qty;
              hb += it.hb * qty;
              itemsLines.push(`  • [${it.tier}] ${it.name} ×${qty} | ${(it.hb * qty).toLocaleString('vi-VN')} HB | +${it.cd * qty} CĐ`);
              ritualCartEntries.push({ idx, it, qty });
            }
          });
          const rBox = document.getElementById('off-ritual-cart-box');
          if (rBox) {
            rBox.innerHTML = ritualCartEntries.length ? `
              <div class="border border-silk-gold/40 bg-paper p-3 space-y-1.5 text-xs">
                <div class="font-semibold text-ink">Lễ vật tự lập đàn đã chọn từ Kho (${ritualCartEntries.reduce((a, b) => a + b.qty, 0)} món)</div>
                ${ritualCartEntries.map(x => `
                  <div class="flex items-center justify-between gap-2 border-b border-ink/10 pb-1">
                    <span><strong>${cgcEsc(x.it.name)}</strong> <span class="text-[10px] text-ink-muted">(${cgcEsc(x.it.tier)} · +${x.it.cd} CĐ · ${x.it.hb} HB)</span></span>
                    <div class="flex items-center gap-1.5">
                      <input type="number" min="0" value="${x.qty}" data-rcart-idx="${x.idx}" class="w-12 border border-ink/25 bg-[#eae1cf] px-1 py-0.5 text-center text-[11px]" />
                    </div>
                  </div>`).join('')}
              </div>` : '';
            rBox.querySelectorAll('[data-rcart-idx]').forEach(inp => {
              inp.addEventListener('input', () => {
                const v = Math.max(0, Number(inp.value) || 0);
                if (v === 0) delete ritualOfferingCart[inp.dataset.rcartIdx];
                else ritualOfferingCart[inp.dataset.rcartIdx] = v;
                calcOff();
              });
            });
          }
          const selfCd = Math.round(cd / 3), clanCd = cd - selfCd;
          document.getElementById('off-summary').innerHTML = `
            <div><div class="text-silk-gold uppercase text-[10px]">Tổng chi phí</div><div class="text-lg font-bold">${hb.toLocaleString('vi-VN')} HB${hk > 0 ? ' + ' + hk + ' HK' : ''}</div></div>
            <div><div class="text-silk-gold uppercase text-[10px]">Tổng Công Đức</div><div class="text-lg font-bold">+${cd} CĐ</div></div>
            <div class="text-[11px] text-ink-mist">Nếu hồi hướng gia tộc/cá nhân:<br/>Nhận riêng ≈ ${selfCd} CĐ · Hồi hướng ≈ ${clanCd} CĐ</div>`;
        };

        el.querySelectorAll('[data-off-idx]').forEach(inp => inp.addEventListener('input', () => { offeringCart[inp.dataset.offIdx] = Number(inp.value) || 0; calcOff(); }));
        document.getElementById('off-kneel').addEventListener('input', calcOff);
        document.getElementById('off-ritual-sel').addEventListener('change', calcOff);
        document.getElementById('off-reset').addEventListener('click', () => {
          offeringCart = {};
          ritualOfferingCart = {};
          cgcSelectedRitual = '';
          el.querySelectorAll('[data-off-idx]').forEach(i => i.value = 0);
          document.getElementById('off-kneel').value = 1;
          document.getElementById('off-ritual-sel').value = '';
          calcOff();
        });
        document.getElementById('off-open-shop').addEventListener('click', () => {
          const shopBtn = document.querySelector('#cgc-subnav [data-sub="shop"]');
          if (shopBtn) shopBtn.click();
        });
        el.querySelectorAll('[data-ritual-open]').forEach(tr => {
          tr.addEventListener('click', () => cgcOpenRitualModal(Number(tr.dataset.ritualOpen)));
        });
        calcOff();
      } else if (sub === 'shop') {
        const tierBadge = (t) => t === 'Thượng Lễ'
          ? 'bg-seal/15 text-seal border-seal/35'
          : (t === 'Quý Lễ' ? 'bg-silk-gold/25 text-[#6b4816] border-silk-gold/50' : 'bg-pine/10 text-pine border-pine/30');
        const renderShopGrid = () => {
          const q = cgcShopSearch.trim().toLowerCase();
          const filtered = CGC_OFFERINGS.map((it, idx) => ({ it, idx })).filter(({ it }) => {
            if (cgcShopFilter !== 'all' && it.tier !== cgcShopFilter) return false;
            if (!q) return true;
            return (it.name + ' ' + it.spec + ' ' + it.meaning + ' ' + it.tier).toLowerCase().includes(q);
          });
          const countEl = document.getElementById('cgc-shop-count');
          if (countEl) countEl.textContent = `Hiển thị ${filtered.length} / ${CGC_OFFERINGS.length} lễ vật`;
          const grid = document.getElementById('cgc-shop-grid');
          if (!grid) return;
          grid.innerHTML = filtered.length ? filtered.map(({ it, idx }) => {
            const qty = ritualOfferingCart[idx] || 0;
            return `
              <div class="paper-card p-4 flex flex-col justify-between gap-3 border-t-2 ${it.tier==='Thượng Lễ'?'border-t-seal':(it.tier==='Quý Lễ'?'border-t-silk-gold':'border-t-pine')}">
                <div class="space-y-1.5">
                  <div class="flex items-start justify-between gap-2">
                    <span class="border px-1.5 py-0.5 text-[10px] font-semibold ${tierBadge(it.tier)}">${cgcEsc(it.tier)} #${it.tt}</span>
                    <span class="text-xs font-bold text-pine">+${it.cd} CĐ</span>
                  </div>
                  <h5 class="font-serif-title text-sm font-bold text-ink leading-snug">${cgcEsc(it.name)}</h5>
                  ${it.spec ? `<p class="text-[11px] text-ink/80"><strong>Quy cách:</strong> ${cgcEsc(it.spec)}</p>` : ''}
                  ${it.meaning ? `<p class="text-[11px] text-ink-muted leading-relaxed">${cgcEsc(it.meaning)}</p>` : '<p class="text-[11px] text-ink-muted italic">Lễ vật bậc Phàm theo bảng giá Chính Giác Cung.</p>'}
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-ink/10">
                  <span class="text-xs font-bold text-seal">${it.hb.toLocaleString('vi-VN')} HB</span>
                  <div class="flex items-center gap-1.5">
                    ${qty > 0 ? `<button type="button" data-shop-dec="${idx}" class="w-6 h-6 border border-ink/25 bg-paper text-xs font-bold text-ink hover:bg-[#eae1cf]">−</button><span class="text-xs font-bold w-5 text-center">${qty}</span>` : ''}
                    <button type="button" data-shop-add="${idx}" class="bg-pine text-silk-light px-2.5 py-1 text-[11px] font-semibold hover:bg-pine-deep border border-silk-gold/30">${qty > 0 ? '+ Thêm' : 'Chọn lễ'}</button>
                  </div>
                </div>
              </div>`;
          }).join('') : '<div class="col-span-full paper-card p-6 text-center text-xs text-ink-muted">Không tìm thấy lễ vật phù hợp.</div>';
          grid.querySelectorAll('[data-shop-add]').forEach(btn => {
            btn.addEventListener('click', () => {
              const i = btn.dataset.shopAdd;
              ritualOfferingCart[i] = (ritualOfferingCart[i] || 0) + 1;
              renderShopGrid();
              updateCartBanner();
            });
          });
          grid.querySelectorAll('[data-shop-dec]').forEach(btn => {
            btn.addEventListener('click', () => {
              const i = btn.dataset.shopDec;
              const nv = (ritualOfferingCart[i] || 0) - 1;
              if (nv <= 0) delete ritualOfferingCart[i];
              else ritualOfferingCart[i] = nv;
              renderShopGrid();
              updateCartBanner();
            });
          });
        };
        const updateCartBanner = () => {
          const b = document.getElementById('cgc-shop-cart-bar');
          if (!b) return;
          let count = 0, hb = 0, cd = 0;
          Object.entries(ritualOfferingCart).forEach(([idx, qty]) => {
            const it = CGC_OFFERINGS[idx];
            if (it && qty > 0) { count += qty; hb += it.hb * qty; cd += it.cd * qty; }
          });
          b.innerHTML = count > 0
            ? `<span>Đã chọn <strong>${count}</strong> lễ vật · <strong>${hb.toLocaleString('vi-VN')} HB</strong> · <strong>+${cd} CĐ</strong></span>
               <button type="button" id="cgc-go-calc" class="bg-silk-gold text-pine-deep px-3 py-1 text-[11px] font-bold hover:bg-silk-light">Sang tính công đức</button>`
            : `<span class="text-ink-mist">Chưa chọn lễ vật tự lập đàn nào. Nhấn <strong>Chọn lễ</strong> để dùng trong Đảnh Lễ.</span>`;
          const go = document.getElementById('cgc-go-calc');
          if (go) go.addEventListener('click', () => {
            const offBtn = document.querySelector('#cgc-subnav [data-sub="offering"]');
            if (offBtn) offBtn.click();
          });
        };
        el.innerHTML = `
          <div class="paper-card p-4 space-y-3 mb-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 class="font-serif-title text-lg font-bold text-ink">Kho Lễ Vật Tự Lập Đàn (100 món)</h4>
                <p class="text-xs text-ink-muted">Gồm 30 Phàm Lễ · 30 Quý Lễ · 40 Thượng Lễ kèm Quy cách, Ý vị, Hòa Bạc và Công Đức.</p>
              </div>
              <span id="cgc-shop-count" class="text-xs font-semibold text-pine"></span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="flex flex-wrap gap-1.5" id="cgc-shop-filters">
                ${[['all','Tất cả (100)'],['Phàm Lễ','Phàm Lễ (30)'],['Quý Lễ','Quý Lễ (30)'],['Thượng Lễ','Thượng Lễ (40)']].map(([k, lbl]) => `
                  <button type="button" data-sfilter="${k}" class="sub-pill border px-3.5 py-1.5 text-xs font-medium ${cgcShopFilter===k?'active':''}">${lbl}</button>`).join('')}
              </div>
              <input id="cgc-shop-search" type="text" value="${cgcEsc(cgcShopSearch)}" placeholder="Tìm tên lễ, quy cách, công dụng..." class="flex-1 min-w-[200px] border border-ink/25 bg-[#faf6ee] px-3 py-1.5 text-xs text-ink focus:border-pine focus:outline-none" />
            </div>
          </div>
          <div id="cgc-shop-cart-bar" class="mb-4 bg-pine-deep border border-silk-gold/40 px-4 py-2.5 text-xs text-ink-light flex flex-wrap items-center justify-between gap-2"></div>
          <div id="cgc-shop-grid" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"></div>`;
        el.querySelectorAll('[data-sfilter]').forEach(btn => {
          btn.addEventListener('click', () => {
            cgcShopFilter = btn.dataset.sfilter;
            el.querySelectorAll('[data-sfilter]').forEach(b => b.classList.toggle('active', b === btn));
            renderShopGrid();
          });
        });
        document.getElementById('cgc-shop-search').addEventListener('input', (e) => {
          cgcShopSearch = e.target.value;
          renderShopGrid();
        });
        updateCartBanner();
        renderShopGrid();
      } else if (sub === 'lots') {
        el.innerHTML = `
          <div class="paper-card p-5 border-l-4 border-l-seal bg-[#faf6ee] mb-5 text-xs leading-6 text-ink/90">
            <div class="font-serif-title text-base font-bold text-ink mb-1">Quy chế Xin Xăm — Chỉ thực hiện trong Role tại Group</div>
            <p>Website <strong>không tích hợp</strong> tính năng rút/bốc xăm trực tiếp và <strong>không hiển thị các quẻ xăm hay ý nghĩa/lời giải</strong> trên web. Người chơi chỉ thực hiện xin xăm và nhận giải quẻ trong <strong>bài đăng cố định của QTV tại group</strong> (không xin xăm tại bài đăng cá nhân).</p>
          </div>

          <div class="grid gap-5 lg:grid-cols-12">
            <div class="lg:col-span-5 paper-card p-5 space-y-2 border-t-4 border-t-silk-gold text-xs leading-6">
              <h4 class="font-serif-title text-base font-bold text-ink">Lịch &amp; Thời hạn trả quẻ</h4>
              <p>• <strong>Tần suất:</strong> Bắt buộc tối thiểu <strong>1 lần/tuần</strong>, tối đa <strong>2 lần/tuần</strong>.</p>
              <p>• <strong>Lịch mở cổng group:</strong> Thứ 5 &amp; Thứ 7 hàng tuần, <strong>19:00 – 23:59</strong>.</p>
              <p>• <strong>Thời hạn:</strong> QTV trả quẻ trong <strong>12 giờ</strong>; người chơi role trả tình huống (nếu quẻ yêu cầu) trong <strong>48 giờ</strong>.</p>
              <p>• <strong>Ủy quyền:</strong> Nhân vật có chức vị/địa vị cao có thể role NPC cung tỳ, hộ vệ đến thay xin quẻ.</p>
              <p>• <strong>Trả tình huống:</strong> Sự cố mất tiền/thua lỗ tự trừ HB/CĐ; tin tức gợi ý chính tuyến nhắn page nhận tin; cơ duyên chính tuyến phải role bài trả tình huống.</p>
            </div>
            <div class="lg:col-span-7 paper-card overflow-hidden">
              <div class="bg-pine px-4 py-3 text-silk-light flex items-center justify-between">
                <h4 class="font-serif-title text-base font-bold">Bảng xử phạt vi phạm Xin Xăm (3 cấp)</h4>
                <span class="text-[10px] text-silk-gold">Không gia tộc → trừ CĐ cá nhân</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Lần</th><th class="px-3 py-2 border-b border-ink/15">Mức phạt</th><th class="px-3 py-2 border-b border-ink/15">Tình huống</th></tr></thead>
                  <tbody class="divide-y divide-ink/10">
                    <tr><td class="px-3 py-2 font-bold text-ink">I</td><td class="px-3 py-2 text-seal">Trừ 100 CĐ gia tộc, 3 Gia đinh. Khóa lễ tế/cầu phúc <strong>3 ngày</strong>.</td><td class="px-3 py-2">Gia đinh dành dụm đủ tiền từ biệt; người chơi trúng gió ngã bệnh.</td></tr>
                    <tr><td class="px-3 py-2 font-bold text-ink">II</td><td class="px-3 py-2 text-seal">Trừ 200 CĐ gia tộc, 5 Thị vệ. Khóa lễ tế/cầu phúc <strong>5 ngày</strong>.</td><td class="px-3 py-2">Thị vệ dành dụm đủ tiền từ biệt; người chơi trúng gió ngã bệnh.</td></tr>
                    <tr><td class="px-3 py-2 font-bold text-ink">III</td><td class="px-3 py-2 text-seal">Trừ 300 CĐ gia tộc, 3 Ám vệ. Khóa lễ tế/cầu phúc <strong>10 ngày</strong>.</td><td class="px-3 py-2">Ám vệ tử trận không hẹn ngày về; người chơi trúng gió ngã bệnh.</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>`;
      } else {
        el.innerHTML = `
          <div class="paper-card p-6 border-t-4 border-t-silk-gold mb-5 space-y-2 text-xs leading-6 text-ink/90">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="font-serif-title text-lg font-bold text-ink">Nguồn gốc &amp; Địa vị — Hộ Quốc Chính Giác Đại Cung</h4>
              <span class="font-cjk text-sm text-pine">正覺宮</span>
            </div>
            <p class="italic text-ink-muted">“Thiên mệnh có đổi, triều đại có thay, duy Chính Giác trường tồn, giữ phúc cho thiên hạ.” — Minh Giác Thánh Quân</p>
            <p>Tương truyền thời thượng cổ, <strong>Minh Giác Thánh Quân</strong> lập đàn cầu phúc trên núi Vân Minh trước khi hóa kim quang quy ẩn. Trải qua hơn nghìn năm và mười ba triều đại nối tiếp sắc phong, dân gian lưu truyền câu <strong>“Giang sơn thập tam đổi, Chính Giác vạn niên tồn.”</strong> Sang triều Đại Hòa, tân đế xóa lệ chỉ hoàng thất hành lễ, mở cổng cho trăm họ vào đảnh lễ dâng hương. Chính Giác Cung tự quản lễ nghi và nhân sự, nhưng không can thiệp trực tiếp vào việc triều chính.</p>
          </div>

          <div class="grid gap-5 md:grid-cols-2 mb-5">
            <div class="paper-card p-5 space-y-2 border-t-4 border-t-pine text-xs leading-6 text-ink/85">
              <h4 class="font-serif-title text-base font-bold text-ink">I. Năm chức năng chính</h4>
              <ol class="list-decimal pl-5 space-y-1">
                <li><strong>Phụng tự:</strong> Thờ phụng đấng linh thiêng, lễ cầu phúc, cầu an, tạ ơn, giải hạn.</li>
                <li><strong>Chiêm bốc:</strong> Xem quẻ, đoán cát hung, suy xét vận mệnh và giải điềm báo.</li>
                <li><strong>Thiên tượng:</strong> Quan sát tinh tú, thiên văn, lịch pháp, tiết khí, chọn ngày giờ tốt xấu.</li>
                <li><strong>An linh:</strong> Cầu siêu, trấn trạch, an táng, tưởng niệm tổ tiên.</li>
                <li><strong>Hộ quốc:</strong> Đại lễ cầu quốc thái dân an, mưa thuận gió hòa, hoàng thất hưng thịnh.</li>
              </ol>
            </div>
            <div class="paper-card p-5 space-y-2 border-t-4 border-t-silk-gold text-xs leading-6 text-ink/85">
              <h4 class="font-serif-title text-base font-bold text-ink">II. Đối tượng phụng thờ</h4>
              <p>Chính điện thờ <strong>Vô Thượng Chính Giác Thánh Tôn</strong> (ánh sáng, sáng suốt, phúc lành). Phối thờ ba vị Đại Thánh:</p>
              <ul class="list-disc pl-5 space-y-1">
                <li><strong>Thiên Phúc Thánh Tôn:</strong> Chủ phúc lộc, gia vận, thịnh vượng.</li>
                <li><strong>Huyền Mệnh Thánh Tôn:</strong> Chủ mệnh số, cát hung, biến chuyển vận thế.</li>
                <li><strong>Từ Quang Thánh Mẫu:</strong> Chủ bình an, con cháu, gia đạo, bảo hộ sinh linh.</li>
              </ul>
              <p class="text-[11px] text-ink-muted italic pt-1">Quan niệm: mệnh số không hoàn toàn bất biến; hành thiện, giữ đức và chọn đúng thời điểm có thể chuyển hóa vận thế.</p>
            </div>
          </div>

          <div class="grid gap-5 md:grid-cols-2 mb-5">
            <div class="paper-card p-6 space-y-2.5 border-t-4 border-t-pine text-xs leading-6 text-ink/85">
              <h4 class="font-serif-title text-lg font-bold text-ink">IV. 6 Viện chuyên môn</h4>
              <p>• <strong>Thánh Lễ Viện (聖禮院):</strong> Đứng đầu bởi Chưởng Lễ Thượng sư; dưới có Pháp sư, Lễ sư, Cung sinh. Phụ trách cúng bái, cầu phúc, cầu tự, tạ lễ, giải hạn.</p>
              <p>• <strong>Chiêm Mệnh Viện (占命院):</strong> Đứng đầu bởi Chưởng Mệnh Đại sư; dưới có <em>Bốc sư</em>, <em>Mệnh sư</em>, <em>Tướng sư</em>, <em>Mộng sư</em>, <em>Giải quẻ sư</em>. Việc hoàng thất có thể lập Mệnh thư đóng dấu lưu tại cung.</p>
              <p>• <strong>Thiên Tượng Viện (天象院):</strong> Đứng đầu bởi Chưởng Tượng Thượng sư; dưới có <em>Tinh quan</em>, <em>Lịch quan</em>, <em>Trạch nhật sư</em>, <em>Tượng sư</em>. Dự đoán quốc vận phải qua Đại Cung chủ trình triều đình.</p>
              <p>• <strong>Địa Linh Viện (地靈院):</strong> Đứng đầu bởi Chưởng Địa Đại sư; gồm Địa sư phân thành <em>Trạch sư</em> (nhà cửa, phủ đệ) và <em>Mộ sư</em> (lăng mộ, tổ tiên).</p>
              <p>• <strong>An Linh Viện (安靈院):</strong> Cầu an linh thức, an vị bài vị, tế lễ tổ tiên, cầu phúc gia tộc và tưởng niệm.</p>
              <p>• <strong>Cung Vụ Viện (宮務院):</strong> Tài sản, hương hỏa, lễ vật, nhân sự phục dịch, sổ lễ hoàng thất/quý tộc và khu lưu trú khách hành hương.</p>
            </div>
            <div class="paper-card p-6 space-y-2 border-t-4 border-t-silk-gold text-xs leading-6 text-ink/85">
              <h4 class="font-serif-title text-lg font-bold text-ink">III. 9 Phẩm vị chức sắc</h4>
              <ol class="list-decimal pl-5 space-y-1">
                <li><strong>Đại Cung chủ</strong> — Đứng đầu Chính Giác Cung, chủ trì quốc lễ.</li>
                <li><strong>Tả, Hữu Cung chính</strong> — Phụ tá Đại Cung chủ, quản lý mọi hoạt động.</li>
                <li><strong>Đại Thánh sư</strong> — Trưởng lão thông hiểu nghi lễ và huyền thuật.</li>
                <li><strong>Chưởng viện</strong> — Đứng đầu các viện chuyên môn.</li>
                <li><strong>Thượng sư</strong> — Chủ trì đại lễ, giải đoán những việc hệ trọng.</li>
                <li><strong>Pháp sư</strong> — Thực hiện lễ cầu phúc, giải hạn, an linh.</li>
                <li><strong>Chiêm sư</strong> — Chuyên xem quẻ, thiên tượng, vận mệnh.</li>
                <li><strong>Cung sư</strong> — Phụ trách hương đăng, lễ vật và hướng dẫn hành lễ.</li>
                <li><strong>Cung sinh</strong> — Người học việc, chưa được phép độc lập chủ trì nghi thức.</li>
              </ol>
              <p class="text-[11px] text-ink-muted italic pt-1 border-t border-ink/10">Người có tài chiêm bốc không mặc nhiên chủ trì tế lễ, và người giỏi nghi lễ cũng không mặc nhiên có quyền đoán mệnh.</p>
            </div>
          </div>

          <div class="paper-card p-5 border-t-4 border-t-seal text-xs leading-6 text-ink/85 space-y-2">
            <h4 class="font-serif-title text-base font-bold text-ink">V. Chế độ đoán cát hung (4 bước) &amp; Giáo luật</h4>
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              <div class="bg-paper border border-ink/10 p-3"><strong class="text-pine">1. Thỉnh bốc</strong><br/>Trình sự việc, tên, ngày sinh, hoàn cảnh; Bốc sư dùng bộ quẻ chính thức.</div>
              <div class="bg-paper border border-ink/10 p-3"><strong class="text-pine">2. Giải quẻ</strong><br/>5 mức: Đại Cát · Tiểu Cát · Bình · Tiểu Hung · Đại Hung; giải thích rủi ro &amp; cách ứng xử.</div>
              <div class="bg-paper border border-ink/10 p-3"><strong class="text-pine">3. Lập chiêm thư</strong><br/>Việc quan trọng được lập văn thư có chữ ký, ngày tháng, quẻ tượng và kết luận.</div>
              <div class="bg-paper border border-ink/10 p-3"><strong class="text-pine">4. Phúc chiêm</strong><br/>Nếu nghi vấn có thể xin Thượng sư tái xét; việc quốc gia qua nhiều người luận độc lập.</div>
            </div>
            <p class="text-[11px] text-seal pt-1"><strong>Giáo luật:</strong> Nghiêm cấm cố ý phán hung để ép mua lễ vật hoặc trả tiền giải hạn. Chiêm thư không thay thế quyết định của triều đình.</p>
          </div>`;
      }
      if (window.lucide) lucide.createIcons();
    }

    // ==================== RENDER: MECHANICS EXTENDED (UPGRADED) ====================
    let mvUnlocked = false;
    let mvDrawnBoxes = [];
    let settlementRows = [{ name: 'Người mở top', cmts: 6, isHost: true }, { name: 'Thành viên A', cmts: 5, isHost: false }];

    // ==================== HỆ THỐNG MẬT VỌNG LỆNH (密望令) ====================
    let mvActiveTab = 'dispatch';
    let mvPlayerDrawn = [];
    let mvPlayerMeta = null;
    let mvPendingRumorInv = null;
    const MV_PLAYER_KEY = 'phh_matvong_player_v1';
    const MV_ADMIN_KEY = 'phh_admin_state_v1';
    const MV_LEVELS = {
      'Phong Văn': { cost: 1, delHK: 100, redHK: 10, redLimit: 3, matchLvl: 'PHONG VĂN', desc: 'Thông tin bề nổi, lời đồn nhân gian, trà dư tửu hậu.' },
      'Lược Vụ':   { cost: 2, delHK: 150, redHK: 15, redLimit: 3, matchLvl: 'LƯỢC VỤ',   desc: 'Tin điều tra quan lại, người thân cận, lực lượng qua lại.' },
      'Phá Cục':   { cost: 3, delHK: 300, redHK: 50, redLimit: 1, matchLvl: 'PHÁ CỤC',   desc: 'Mắt xích cốt lõi, người liên quan mật thiết, chuyện cũ.' }
    };
    const MV_RUMOR_SCOPES = {
      'Trà dư tửu hậu': { label: 'Trà dư tửu hậu, trà quán nhân gian', audience: 'Toàn người chơi website', post: 50, inv: 70, witness: false },
      'Hậu cung':       { label: 'Hậu cung', audience: 'Toàn bộ phi tần, nữ quan, cung nữ, thái giám', post: 60, inv: 80, witness: true },
      'Quan trường':    { label: 'Quan trường', audience: 'Toàn bộ quan lại', post: 40, inv: 60, witness: true },
      'Thế gia vọng tộc': { label: 'Thế gia vọng tộc', audience: 'Ngẫu nhiên 15 người ở đại tộc, trung tộc', post: 35, inv: 55, witness: false }
    };

    function mvEsc(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function mvGetFridayResetKey(now = new Date()) {
      // Weekly reset at 09:00 Friday (local time), no rollover
      const d = new Date(now.getTime());
      const day = d.getDay(); // 0=Sun..5=Fri..6=Sat
      let diff = (day - 5 + 7) % 7;
      if (diff === 0 && d.getHours() < 9) diff = 7;
      d.setDate(d.getDate() - diff);
      d.setHours(9, 0, 0, 0);
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + ' 09:00';
    }

    function mvLoadPlayerState() {
      const resetKey = mvGetFridayResetKey();
      const def = {
        character: '',
        tokens: 5,
        hk: 500,
        weekKey: resetKey,
        quotas: {
          deleteClue: 1,
          reduceByLvl: { 'Phong Văn': 3, 'Lược Vụ': 3, 'Phá Cục': 1 },
          postRumor: 1,
          invRumor: 2,
          deduction: 2
        },
        history: [],
        rumorInvHistory: []
      };
      try {
        const raw = localStorage.getItem(MV_PLAYER_KEY);
        if (!raw) return def;
        const st = JSON.parse(raw);
        const merged = Object.assign({}, def, st);
        if (!merged.quotas || merged.weekKey !== resetKey) {
          merged.weekKey = resetKey;
          merged.quotas = JSON.parse(JSON.stringify(def.quotas));
        } else {
          merged.quotas = Object.assign({}, def.quotas, merged.quotas);
          merged.quotas.reduceByLvl = Object.assign({}, def.quotas.reduceByLvl, (st.quotas && st.quotas.reduceByLvl) || {});
        }
        if (!Array.isArray(merged.history)) merged.history = [];
        if (!Array.isArray(merged.rumorInvHistory)) merged.rumorInvHistory = [];
        return merged;
      } catch (e) {
        return def;
      }
    }

    function mvSavePlayerState(st) {
      try { localStorage.setItem(MV_PLAYER_KEY, JSON.stringify(st)); } catch (e) {}
    }

    function mvReadAdminState() {
      try {
        const raw = localStorage.getItem(MV_ADMIN_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch (e) { return {}; }
    }

    function mvWriteAdminState(patchFn) {
      try {
        const st = mvReadAdminState();
        patchFn(st);
        localStorage.setItem(MV_ADMIN_KEY, JSON.stringify(st));
        return true;
      } catch (e) { return false; }
    }

    function mvNowStr() {
      const d = new Date();
      return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear() + ' ' +
        String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    }

    function mvGenCode(prefix) {
      return prefix + '-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    }

    function mvDeductionReward(score) {
      const s = Number(score);
      if (!Number.isFinite(s) || s < 5) return 0;
      if (s < 6) return 35;
      if (s < 7) return 50;
      if (s < 8) return 70;
      if (s < 9) return 100;
      if (s < 10) return 200;
      return 300;
    }

    function mvCopyText(text, btn) {
      const done = () => {
        if (!btn) return;
        const old = btn.textContent;
        btn.textContent = 'Đã sao chép ✓';
        setTimeout(() => { btn.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(ta); done();
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta); done();
      }
    }

    function renderMatVong() {
      const el = document.getElementById('matvong-content');
      if (!el) return;

      const isQtvMv = window.PHH_IS_QTV();
      const mvRates = window.PHH_GET_MV_RATES();
      const canViewMvRates = !!mvRates && window.PHH_CLOUD?.can('matvong:rates') === true;
      if (!isQtvMv) mvUnlocked = false;

      const pState = mvLoadPlayerState();
      const admState = mvReadAdminState();
      const keywords = Array.from(new Set(window.PHH_MV_PUBLIC_CLUES().map(c => c.kw))).sort();
      const rumors = Array.isArray(admState.rumors) ? admState.rumors : [];
      const deductions = Array.isArray(admState.deductions) ? admState.deductions : [];
      const traceActions = Array.isArray(admState.traceActions) ? admState.traceActions : [];

      const navTabs = [
        { id: 'dispatch',  label: 'Phát lệnh điều tra', hint: '6 hộp · 3 bậc' },
        { id: 'trace',     label: 'Phong tỏa & Xóa dấu vết', hint: '100–300 HK' },
        { id: 'rumors',    label: 'Tin đồn & Điều tra', hint: 'Vòng quay' },
        { id: 'deduction', label: 'Xác nhận suy luận', hint: 'Toàn án · 0–10đ' },
        { id: 'guide',     label: 'Quy chế & Bảng giá', hint: 'Chuẩn Mật Vọng' }
      ];

      el.innerHTML = `
        <div class="space-y-6">
          <!-- THANH HỒ SƠ & LƯỢT TUẦN CÁ NHÂN -->
          <div class="border border-silk-gold/35 bg-pine-deep/80 p-4 sm:p-5 space-y-4">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-silk-gold">Trạng thái cá nhân · Reset 09:00 thứ Sáu hàng tuần</span>
                  <span class="text-[10px] border border-silk-gold/30 bg-pine-mid/70 px-2 py-0.5 text-ink-mist">Mốc hiện tại: ${mvEsc(pState.weekKey)}</span>
                </div>
                <p class="mt-1 text-xs text-ink-mist">HK riêng do người chơi chỉnh; số lệnh do QTV cấp.</p>
              </div>
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <label class="flex items-center gap-1.5 text-ink-mist">Nhân vật
                  <input id="mv-p-name" type="text" value="${mvEsc(pState.character)}" placeholder="Tên OC / Hiệu" class="w-36 border border-silk-gold/35 bg-pine-deep px-2 py-1 text-xs text-ink-light focus:border-silk-gold focus:outline-none" />
                </label>
                <span class="flex items-center gap-1.5 text-ink-mist">Lệnh <strong class="text-silk-light">${Number(pState.tokens)} · QTV cấp</strong></span>
                <label class="flex items-center gap-1.5 text-ink-mist">HK
                  <input id="mv-p-hk" type="number" min="0" max="99999" value="${Number(pState.hk)}" class="w-20 border border-silk-gold/35 bg-pine-deep px-2 py-1 text-xs text-silk-light font-bold focus:border-silk-gold focus:outline-none" />
                </label>
                <button type="button" id="mv-p-save" class="border border-silk-gold/50 bg-silk-gold px-3 py-1 text-[11px] font-bold text-pine-deep hover:bg-silk-light transition">Lưu</button>
              </div>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 text-[11px]">
              <div class="border border-silk-gold/25 bg-pine-mid/55 px-3 py-2">
                <div class="text-ink-mist">Xóa manh mối</div>
                <div class="font-bold text-silk-light mt-0.5">${pState.quotas.deleteClue}/1 lần/tuần</div>
              </div>
              <div class="border border-silk-gold/25 bg-pine-mid/55 px-3 py-2">
                <div class="text-ink-mist">Giảm tiếp cận (PV/LV/PC)</div>
                <div class="font-bold text-silk-light mt-0.5">${pState.quotas.reduceByLvl['Phong Văn']}/${pState.quotas.reduceByLvl['Lược Vụ']}/${pState.quotas.reduceByLvl['Phá Cục']} người</div>
              </div>
              <div class="border border-silk-gold/25 bg-pine-mid/55 px-3 py-2">
                <div class="text-ink-mist">Tung tin đồn</div>
                <div class="font-bold text-silk-light mt-0.5">${pState.quotas.postRumor}/1 lần/tuần</div>
              </div>
              <div class="border border-silk-gold/25 bg-pine-mid/55 px-3 py-2">
                <div class="text-ink-mist">Điều tra tin đồn</div>
                <div class="font-bold text-silk-light mt-0.5">${pState.quotas.invRumor}/2 lần/tuần</div>
              </div>
              <div class="border border-silk-gold/25 bg-pine-mid/55 px-3 py-2 col-span-2 sm:col-span-1">
                <div class="text-ink-mist">Xác nhận suy luận</div>
                <div class="font-bold text-silk-light mt-0.5">${pState.quotas.deduction}/2 lần/tuần</div>
              </div>
            </div>
          </div>

          <!-- ĐIỀU HƯỚNG PHÂN MỤC MẬT VỌNG -->
          <div id="matvong-subnav" class="flex flex-wrap gap-2">
            ${navTabs.map(t => `
              <button type="button" data-mv-tab="${t.id}" class="sub-pill border px-3.5 py-1.5 text-xs font-medium ${mvActiveTab === t.id ? 'active' : ''}">
                <span>${t.label}</span>
                <span class="ml-1.5 text-[10px]">(${t.hint})</span>
              </button>
            `).join('')}
          </div>

          <div id="mv-panel-body"></div>
        </div>
      `;

      document.getElementById('mv-p-save').addEventListener('click', async () => {
        const st = mvLoadPlayerState();
        st.character = (document.getElementById('mv-p-name').value || '').trim();
        st.hk = Math.max(0, Math.min(99999, Number(document.getElementById('mv-p-hk').value) || 0));
        mvSavePlayerState(st);
        await window.PHH_CLOUD?.flush();
        renderMatVong();
      });

      el.querySelectorAll('[data-mv-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          mvActiveTab = btn.dataset.mvTab;
          renderMatVong();
        });
      });

      const body = document.getElementById('mv-panel-body');

      // ---------- SUB-TAB 1: PHÁT LỆNH ĐIỀU TRA ----------
      if (mvActiveTab === 'dispatch') {
        const drawPool = (kw, lvlName) => {
          const lvlKey = MV_LEVELS[lvlName] ? MV_LEVELS[lvlName].matchLvl : '';
          const normKw = (kw || '').trim().toLowerCase();
          let pool = window.PHH_MV_PUBLIC_CLUES().filter(c => {
            const kwMatch = !normKw || (c.kw + ' ' + c.case + ' ' + c.box).toLowerCase().includes(normKw);
            return kwMatch && (!lvlKey || c.lvl === lvlKey);
          });
          if (pool.length < 6) {
            const kwOnly = window.PHH_MV_PUBLIC_CLUES().filter(c => !normKw || (c.kw + ' ' + c.case + ' ' + c.box).toLowerCase().includes(normKw));
            const seen = new Set(pool.map(x => x.id));
            for (const item of kwOnly) {
              if (!seen.has(item.id)) { pool.push(item); seen.add(item.id); }
            }
          }
          if (pool.length < 6) {
            const lvlOnly = window.PHH_MV_PUBLIC_CLUES().filter(c => !lvlKey || c.lvl === lvlKey);
            const seen = new Set(pool.map(x => x.id));
            for (const item of lvlOnly) {
              if (!seen.has(item.id)) { pool.push(item); seen.add(item.id); }
            }
          }
          const copy = [...pool];
          copy.sort(() => Math.random() - 0.5);
          return copy.slice(0, 6);
        };

        body.innerHTML = `
          <div class="space-y-6">
            <div class="grid gap-5 lg:grid-cols-12">
              <!-- FORM PHÁT LỆNH -->
              <div class="paper-card p-5 space-y-4 border-t-4 border-t-pine lg:col-span-5 text-xs">
                <div class="border-b border-ink/15 pb-2.5">
                  <span class="seal-stamp px-2 py-0.5 text-[10px] font-bold">B1 · Phát lệnh</span>
                  <h4 class="font-serif-title text-lg font-bold text-ink mt-1.5">Phát lệnh điều tra mới</h4>
                  <p class="text-[11px] text-ink-muted mt-0.5">Chỉ áp dụng mảng <strong>chính tuyến</strong>. Cần tình tiết hợp lý, nguyên do chính đáng.</p>
                </div>
                <div class="space-y-3">
                  <label class="block font-semibold text-ink">Bậc điều tra thông tin
                    <select id="mv-disp-lvl" class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs text-ink">
                      <option value="Phong Văn">Phong Văn — 1 Mật Vọng lệnh</option>
                      <option value="Lược Vụ">Lược Vụ — 2 Mật Vọng lệnh</option>
                      <option value="Phá Cục">Phá Cục — 3 Mật Vọng lệnh</option>
                    </select>
                  </label>
                  <div id="mv-disp-lvl-desc" class="bg-paper border border-ink/10 p-2.5 text-[11px] text-ink-muted"></div>
                  <label class="block font-semibold text-ink">Từ khóa điều tra (sự việc / người / địa điểm)
                    <input id="mv-disp-kw" list="mv-kw-datalist" type="text" placeholder="VD: Hậu cung ma nữ, tên gia tộc, tiểu thư..." class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs text-ink" />
                    <datalist id="mv-kw-datalist">
                      ${keywords.map(k => `<option value="${mvEsc(k)}"></option>`).join('')}
                    </datalist>
                  </label>
                  <label class="block font-semibold text-ink">Tình tiết hợp lý / nguyên do chính đáng
                    <textarea id="mv-disp-reason" rows="2" placeholder="Ghi rõ vì sao nhân vật có lý do nghe ngóng, điều tra đầu mối này..." class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs text-ink"></textarea>
                  </label>
                  <div class="flex flex-wrap gap-2">
                    <button type="button" id="mv-disp-submit" class="flex-1 bg-pine text-silk-light px-4 py-2 text-xs font-bold hover:bg-pine-mid transition">Xác nhận &amp; Rút 6 hộp (B2)</button>
                  </div>
                  <div id="mv-disp-msg" class="text-[11px]"></div>
                </div>
              </div>

              <!-- 6 HỘP MANH MỐI NGẪU NHIÊN -->
              <div class="wave-bg p-5 border border-silk-gold/35 text-ink-light lg:col-span-7 space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-silk-gold/25 pb-3">
                  <div>
                    <div class="text-[10px] uppercase tracking-[0.2em] text-silk-gold font-semibold">B2–B4 · Chọn 1 trong 6 hộp manh mối</div>
                    <h4 class="font-serif-title text-xl font-bold mt-0.5">${mvPlayerMeta ? `Từ khóa: “${mvEsc(mvPlayerMeta.kw)}” · ${mvEsc(mvPlayerMeta.lvl)}` : 'Chưa phát lệnh'}</h4>
                  </div>
                  ${mvPlayerMeta ? `<button type="button" id="mv-disp-reroll" class="border border-silk-gold/45 bg-pine-mid/70 px-3 py-1.5 text-[11px] font-semibold text-silk-light hover:border-silk-gold">Rút lại 6 hộp khác (B4)</button>` : ''}
                </div>
                ${!mvPlayerDrawn.length ? `
                  <div class="border border-dashed border-silk-gold/30 bg-pine-deep/45 p-6 text-center text-xs text-ink-mist">
                    Nhập <strong>từ khóa điều tra</strong> và <strong>nguyên do chính đáng</strong> ở bên trái, sau đó bấm <strong>Xác nhận &amp; Rút 6 hộp</strong>. Hệ thống sẽ hiện ngẫu nhiên 6 hộp chứa nhãn 4 chữ để bạn chọn 1.
                  </div>
                ` : `
                  <div id="mv-player-boxes" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    ${mvPlayerDrawn.map((c, i) => `
                      <button type="button" data-mv-pbox="${i}" class="bg-pine border border-silk-gold/40 hover:border-silk-gold hover:bg-pine-mid p-4 text-left transition flex flex-col justify-between min-h-[104px]">
                        <div class="text-[10px] text-silk-gold uppercase tracking-wider">Hộp ${i+1} · ${mvEsc(mvPlayerMeta.lvl)}</div>
                        <div class="mt-1.5 font-serif-title text-sm font-bold text-ink-light">[${mvEsc(c.box)}]</div>
                        <div class="mt-2 text-[10px] text-ink-mist">Dùng ${MV_LEVELS[mvPlayerMeta.lvl].cost} lệnh để mở</div>
                      </button>
                    `).join('')}
                  </div>
                  <p class="text-[11px] text-ink-mist">Lưu ý: Mỗi lượt chỉ chọn <strong>1 trong 6 hộp</strong>. Nếu muốn mua thêm manh mối cùng từ khóa, bấm <strong>Rút lại 6 hộp khác</strong> (B4). ${mvUnlocked ? '<span class="text-silk-gold font-semibold">QTV đang mở khóa spoiler — nội dung thật sẽ hiện ngay khi mở hộp.</span>' : 'Ở chế độ người chơi, hệ thống cấp <strong>phiếu niêm phong</strong> để tránh lộ spoiler; bạn dùng mã phiếu gửi QTV giải niêm.'}</p>
                `}
                <div id="mv-player-reveal" class="hidden paper-card p-4 border-t-4 border-t-seal text-ink space-y-2 text-xs"></div>
              </div>
            </div>

            <!-- LỊCH SỬ PHÁT LỆNH CÁ NHÂN -->
            <div class="paper-card p-5 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2">
                <div>
                  <h4 class="font-serif-title text-base font-bold text-ink">Lịch sử phiếu phát lệnh (${pState.history.length})</h4>
                  <p class="text-[11px] text-ink-muted">Dùng mã phiếu để đối chiếu khi lên bài role suy luận (B5) hoặc gửi QTV giải niêm.</p>
                </div>
                ${pState.history.length ? `<button type="button" id="mv-hist-clear" class="text-[11px] text-seal hover:underline">Xóa lịch sử</button>` : ''}
              </div>
              ${!pState.history.length ? `<p class="text-xs text-ink-muted">Chưa có phiếu phát lệnh nào được ghi nhận.</p>` : `
                <div class="space-y-2 max-h-64 overflow-y-auto pr-1">
                  ${pState.history.slice(0, 20).map((h, idx) => `
                    <div class="border border-ink/15 bg-[#faf6ee] p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div class="space-y-0.5">
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="seal-stamp px-1.5 py-0.5 text-[10px] font-bold">${mvEsc(h.code)}</span>
                          <strong class="text-pine">${mvEsc(h.lvl)}</strong>
                          <span class="text-ink-muted">· ${mvEsc(h.cost)} lệnh · ${mvEsc(h.time)}</span>
                        </div>
                        <div>Từ khóa: <strong>${mvEsc(h.kw)}</strong> · Hộp: <strong>[${mvEsc(h.box)}]</strong></div>
                        <div class="text-[11px] text-ink-muted">Nguyên do: ${mvEsc(h.reason)}</div>
                        ${h.unlockedText && mvUnlocked ? `<div class="mt-1 p-2 bg-paper border-l-2 border-seal text-[11px]">${mvEsc(h.unlockedText)}</div>` : ''}
                      </div>
                      <button type="button" data-mv-copy-hist="${idx}" class="border border-ink/25 bg-[#eae1cf] px-2.5 py-1 text-[10px] font-semibold hover:bg-pine hover:text-silk-light shrink-0">Sao chép phiếu</button>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>

            <!-- KHO MANH MỐI QTV (GIỮ NGUYÊN CÔNG NĂNG CŨ) -->
            <div class="phh-admin-only wave-bg p-6 border border-silk-gold/35 text-ink-light space-y-4">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div class="text-[10px] uppercase tracking-[0.2em] text-silk-gold font-semibold">Bộ manh mối Mật Vọng (120 manh mối · 15 từ khóa)</div>
                  <h4 class="font-serif-title text-xl font-bold mt-0.5">Kho manh mối &amp; Thao tác rút thử (Dành cho QTV)</h4>
                </div>
                <button type="button" id="mv-toggle-lock" class="border border-silk-gold/50 px-4 py-2 text-xs font-semibold ${mvUnlocked?'bg-seal text-silk-light':'bg-silk-gold text-pine-deep'}">
                  ${!isQtvMv ? 'Đăng nhập QTV để mở khóa' : (mvUnlocked ? 'Khóa lại (Ẩn spoiler)' : 'Mở khóa kho manh mối (QTV)')}
                </button>
              </div>
              ${!mvUnlocked ? `<p class="text-xs text-ink-mist">Kho manh mối thật đang được khóa để tránh lộ tình tiết vụ án cho người chơi. ${isQtvMv ? 'Bấm <strong>Mở khóa kho manh mối (QTV)</strong> để rút thử 6 hộp theo từ khóa.' : 'Chỉ <strong>Quản trị viên (QTV)</strong> đã đăng nhập mới có quyền mở khóa kho này.'}</p>` : `
                <div class="flex flex-wrap gap-2 items-center">
                  <select id="mv-kw-select" class="bg-pine-deep border border-silk-gold/40 text-ink-light px-3 py-2 text-xs">
                    ${keywords.map(k => `<option value="${mvEsc(k)}">${mvEsc(k)}</option>`).join('')}
                  </select>
                  <button type="button" id="mv-draw-6" class="bg-silk-gold text-pine-deep font-bold px-4 py-2 text-xs hover:bg-silk-light">Rút ngẫu nhiên 6 hộp</button>
                </div>
                <div id="mv-boxes-grid" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"></div>
                <div id="mv-clue-reveal" class="hidden paper-card p-5 border-t-4 border-t-seal text-ink space-y-2"></div>
              `}
            </div>
          </div>
        `;

        // Bind level description
        const lvlSel = document.getElementById('mv-disp-lvl');
        const lvlDesc = document.getElementById('mv-disp-lvl-desc');
        const syncLvlDesc = () => {
          const info = MV_LEVELS[lvlSel.value];
          lvlDesc.innerHTML = `<strong>${mvEsc(lvlSel.value)} (${info.cost} lệnh):</strong> ${mvEsc(info.desc)}`;
        };
        if (mvPlayerMeta && mvPlayerMeta.lvl) lvlSel.value = mvPlayerMeta.lvl;
        syncLvlDesc();
        lvlSel.addEventListener('change', syncLvlDesc);

        if (mvPlayerMeta) {
          if (mvPlayerMeta.kw) document.getElementById('mv-disp-kw').value = mvPlayerMeta.kw;
          if (mvPlayerMeta.reason) document.getElementById('mv-disp-reason').value = mvPlayerMeta.reason;
        }

        document.getElementById('mv-disp-submit').addEventListener('click', () => {
          const kw = (document.getElementById('mv-disp-kw').value || '').trim();
          const reason = (document.getElementById('mv-disp-reason').value || '').trim();
          const lvl = lvlSel.value;
          const msg = document.getElementById('mv-disp-msg');
          if (!kw) { msg.innerHTML = '<span class="text-seal font-semibold">Vui lòng nhập từ khóa điều tra (B1).</span>'; return; }
          if (!reason) { msg.innerHTML = '<span class="text-seal font-semibold">Vui lòng ghi rõ tình tiết hợp lý / nguyên do chính đáng.</span>'; return; }
          mvPlayerMeta = { kw, reason, lvl };
          mvPlayerDrawn = drawPool(kw, lvl);
          renderMatVong();
        });

        const rerollBtn = document.getElementById('mv-disp-reroll');
        if (rerollBtn) {
          rerollBtn.addEventListener('click', () => {
            if (!mvPlayerMeta) return;
            mvPlayerDrawn = drawPool(mvPlayerMeta.kw, mvPlayerMeta.lvl);
            renderMatVong();
          });
        }

        body.querySelectorAll('[data-mv-pbox]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const c = mvPlayerDrawn[Number(btn.dataset.mvPbox)];
            if (!c || !mvPlayerMeta) return;
            const info = MV_LEVELS[mvPlayerMeta.lvl];
            const before = mvLoadPlayerState();
            const rv = document.getElementById('mv-player-reveal');
            if (before.tokens < info.cost) {
              rv.classList.remove('hidden');
              rv.innerHTML = `<div class="text-seal font-bold">Không đủ Mật Vọng lệnh!</div><p class="text-[11px] text-ink-muted">Bậc <strong>${mvEsc(mvPlayerMeta.lvl)}</strong> cần <strong>${info.cost} lệnh</strong>, bạn hiện còn <strong>${before.tokens} lệnh</strong>. (Lệnh do QTV cấp.)</p>`;
              return;
            }
            const request = {
              kw: mvPlayerMeta.kw,
              reason: mvPlayerMeta.reason,
              lvl: mvPlayerMeta.lvl,
              box: c.box,
              clueId: c.id,
              case: c.case,
              time: c.time,
              acc: c.acc,
              canDel: c.canDel,
              delLim: c.delLim,
              unlockedText: mvUnlocked ? c.text : ''
            };
            const entry = await window.PHH_CLOUD?.matvong.drawClue(request);
            if (!entry) return;
            const st = mvLoadPlayerState();
            const code = String(entry.code || '');
            const cost = Number(entry.cost) || info.cost;
            const slipText = `[PHIẾU MẬT VỌNG LỆNH · ${code}]\nNhân vật: ${st.character || '(Chưa ghi)'}\nTừ khóa: ${entry.kw}\nBậc: ${entry.lvl} (${cost} lệnh)\nHộp đã chọn: [${entry.box}]\nNguyên do: ${entry.reason}\nThời gian: ${entry.time}`;
            rv.classList.remove('hidden');
            rv.innerHTML = `
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="seal-stamp px-2 py-0.5 font-bold">${mvEsc(code)}</span>
                <span class="text-pine font-semibold">Đã trừ ${cost} lệnh · Còn lại: ${st.tokens} lệnh</span>
              </div>
              <h5 class="font-serif-title text-base font-bold text-pine">Đã chọn hộp: [${mvEsc(c.box)}]</h5>
              ${mvUnlocked
                ? `<div class="text-[11px] text-ink-muted">${mvEsc(c.case)} · Thời hạn: ${mvEsc(c.time)} · Tối đa: ${mvEsc(c.acc)} người · Xóa dấu vết: ${mvEsc(c.canDel)}</div><p class="leading-6 text-ink/90">${mvEsc(c.text)}</p>`
                : `<p class="text-[11px] text-ink-muted">Phiếu niêm phong đã được lưu vào <strong>Lịch sử phiếu phát lệnh</strong>. Để bảo mật cốt truyện, nội dung chi tiết sẽ do QTV giải niêm dựa trên mã phiếu <strong>${mvEsc(code)}</strong>. Khi nhận manh mối, bạn cần lên bài role suy luận (B5).</p>`
              }
              <div class="flex flex-wrap gap-2 pt-1">
                <button type="button" id="mv-copy-slip" class="bg-pine text-silk-light px-3 py-1 text-[11px] font-semibold">Sao chép phiếu gửi QTV</button>
              </div>
            `;
            document.getElementById('mv-copy-slip').addEventListener('click', (e) => mvCopyText(slipText, e.currentTarget));
            body.querySelectorAll('[data-mv-pbox]').forEach(b => { b.disabled = true; b.classList.add('opacity-50', 'cursor-not-allowed'); });
          });
        });

        body.querySelectorAll('[data-mv-copy-hist]').forEach(btn => {
          btn.addEventListener('click', () => {
            const h = pState.history[Number(btn.dataset.mvCopyHist)];
            if (!h) return;
            const txt = `[PHIẾU MẬT VỌNG LỆNH · ${h.code}]\nNhân vật: ${pState.character || '(Chưa ghi)'}\nTừ khóa: ${h.kw}\nBậc: ${h.lvl} (${h.cost} lệnh)\nHộp đã chọn: [${h.box}]\nNguyên do: ${h.reason}\nThời gian: ${h.time}`;
            mvCopyText(txt, btn);
          });
        });

        const clrBtn = document.getElementById('mv-hist-clear');
        if (clrBtn) {
          clrBtn.addEventListener('click', async () => {
            if (!(await window.PHH_CLOUD?.matvong.clearHistory())) return;
            renderMatVong();
          });
        }

        // Keep original QTV spoiler vault logic intact
        document.getElementById('mv-toggle-lock').addEventListener('click', () => {
          if (!window.PHH_IS_QTV()) return;
          mvUnlocked = !mvUnlocked;
          renderMatVong();
        });
        if (mvUnlocked) {
          const drawSix = () => {
            const kw = document.getElementById('mv-kw-select').value;
            const pool = [...window.PHH_MV_PUBLIC_CLUES().filter(c => c.kw === kw)];
            pool.sort(() => Math.random() - 0.5);
            mvDrawnBoxes = pool.slice(0, 6);
            document.getElementById('mv-clue-reveal').classList.add('hidden');
            document.getElementById('mv-boxes-grid').innerHTML = mvDrawnBoxes.map((c, i) => `
              <button type="button" data-mv-box="${i}" class="bg-pine border border-silk-gold/40 hover:border-silk-gold hover:bg-pine-mid p-4 text-left transition">
                <div class="text-[10px] text-silk-gold uppercase tracking-wider">Hộp ${i+1} · ${mvEsc(c.lvl)}</div>
                <div class="mt-1 font-serif-title text-sm font-bold text-ink-light">[${mvEsc(c.box)}]</div>
                <div class="mt-1 text-[10px] text-ink-mist">Bấm để mở hộp</div>
              </button>`).join('');
            body.querySelectorAll('[data-mv-box]').forEach(btn => btn.addEventListener('click', () => {
              const c = mvDrawnBoxes[Number(btn.dataset.mvBox)];
              const rv = document.getElementById('mv-clue-reveal');
              rv.classList.remove('hidden');
              rv.innerHTML = `<div class="flex flex-wrap justify-between gap-2 text-[11px]"><span class="seal-stamp px-2 py-0.5 font-bold">${mvEsc(c.lvl)}</span><span class="text-ink-muted">${mvEsc(c.case)} · Thời hạn: ${mvEsc(c.time)} · Tối đa: ${mvEsc(c.acc)} người · Xóa dấu vết: ${mvEsc(c.canDel)}</span></div><h5 class="font-serif-title text-base font-bold text-pine">[${mvEsc(c.box)}]</h5><p class="text-xs leading-6 text-ink/85">${mvEsc(c.text)}</p>`;
            }));
          };
          document.getElementById('mv-draw-6').addEventListener('click', drawSix);
          drawSix();
        }
      }

      // ---------- SUB-TAB 2: PHONG TỎA & XÓA DẤU VẾT ----------
      else if (mvActiveTab === 'trace') {
        body.innerHTML = `
          <div class="grid gap-5 lg:grid-cols-12">
            <div class="paper-card p-5 space-y-4 border-t-4 border-t-seal lg:col-span-6 text-xs">
              <div class="border-b border-ink/15 pb-2">
                <h4 class="font-serif-title text-lg font-bold text-ink">Phong tỏa thông tin &amp; Xóa sạch dấu vết</h4>
                <p class="text-[11px] text-ink-muted mt-0.5">Dành cho người chơi chính tuyến muốn xóa manh mối hoặc giảm số người tiếp cận. Không phải manh mối nào cũng có thể phong tỏa.</p>
              </div>
              <div class="grid gap-3 sm:grid-cols-2">
                <label class="block font-semibold">Loại thao tác
                  <select id="mv-tr-type" class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs">
                    <option value="delete">Xóa sạch manh mối</option>
                    <option value="reduce">Giảm người tiếp cận</option>
                  </select>
                </label>
                <label class="block font-semibold">Cấp bậc manh mối
                  <select id="mv-tr-lvl" class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs">
                    <option value="Phong Văn">Phong Văn</option>
                    <option value="Lược Vụ">Lược Vụ</option>
                    <option value="Phá Cục">Phá Cục</option>
                  </select>
                </label>
              </div>
              <div class="grid gap-3 sm:grid-cols-3">
                <label class="block font-semibold sm:col-span-2">Mã phiếu / Tên hộp manh mối
                  <input id="mv-tr-target" type="text" placeholder="VD: [BÓNG MA ÁO TRẮNG] hoặc MVL-..." class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs" />
                </label>
                <label id="mv-tr-count-wrap" class="hidden block font-semibold">Số người giảm
                  <input id="mv-tr-count" type="number" min="1" max="3" value="1" class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs" />
                </label>
              </div>
              <label class="block font-semibold">Lý do / tình tiết che đậy
                <textarea id="mv-tr-reason" rows="2" placeholder="Mô tả tình tiết nhân vật che giấu hoặc xóa dấu vết..." class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs"></textarea>
              </label>
              <div id="mv-tr-cost-box" class="bg-paper border border-ink/15 p-3 flex flex-wrap items-center justify-between gap-2"></div>
              <button type="button" id="mv-tr-submit" class="w-full bg-seal text-silk-light px-4 py-2 text-xs font-bold hover:bg-seal-bright transition">Gửi yêu cầu phong tỏa / xóa dấu vết</button>
              <div id="mv-tr-msg" class="text-[11px]"></div>
            </div>

            <div class="space-y-5 lg:col-span-6">
              <div class="paper-card overflow-x-auto">
                <div class="bg-pine px-4 py-2.5 text-silk-light text-xs font-bold uppercase tracking-wider">Bảng giá &amp; Giới hạn tuần</div>
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Cấp bậc</th><th class="px-3 py-2 border-b border-ink/15">Xóa manh mối</th><th class="px-3 py-2 border-b border-ink/15">Giảm 1 người</th><th class="px-3 py-2 border-b border-ink/15">Giới hạn / tuần</th></tr></thead>
                  <tbody class="divide-y divide-ink/10">
                    <tr><td class="px-3 py-2 font-semibold">Phong Văn</td><td class="px-3 py-2 text-seal font-bold">100 HK</td><td class="px-3 py-2">10 HK</td><td class="px-3 py-2">1 lần xóa · 3 người</td></tr>
                    <tr><td class="px-3 py-2 font-semibold">Lược Vụ</td><td class="px-3 py-2 text-seal font-bold">150 HK</td><td class="px-3 py-2">15 HK</td><td class="px-3 py-2">Chung 1 lần · 3 người</td></tr>
                    <tr><td class="px-3 py-2 font-semibold">Phá Cục</td><td class="px-3 py-2 text-seal font-bold">300 HK</td><td class="px-3 py-2">50 HK</td><td class="px-3 py-2">Chung 1 lần · 1 người</td></tr>
                  </tbody>
                </table>
                <p class="p-3 text-[11px] text-ink-muted">Lượt được cập nhật vào <strong>09:00 thứ Sáu hàng tuần</strong>, không cộng dồn giữa các tuần.</p>
              </div>

              <div class="paper-card p-4 space-y-2.5 text-xs">
                <h5 class="font-serif-title text-base font-bold text-ink border-b border-ink/15 pb-1.5">Yêu cầu phong tỏa gần đây (${traceActions.length})</h5>
                ${!traceActions.length ? `<p class="text-ink-muted text-[11px]">Chưa có yêu cầu phong tỏa hoặc xóa dấu vết nào.</p>` : `
                  <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
                    ${traceActions.slice(0, 15).map(t => `
                      <div class="border border-ink/15 bg-[#faf6ee] p-2.5 space-y-0.5 text-[11px]">
                        <div class="flex flex-wrap justify-between gap-1">
                          <strong>${mvEsc(t.author || 'Ẩn danh')} · ${mvEsc(t.typeLabel || t.action || 'Phong tỏa')}</strong>
                          <span class="text-seal font-bold">${mvEsc(t.costHK || 0)} HK</span>
                        </div>
                        <div>${mvEsc(t.lvl || '')} — ${mvEsc(t.target || '')} ${t.count ? `(−${t.count} người)` : ''}</div>
                        <div class="text-ink-muted">${mvEsc(t.status || 'Chờ QTV')} · ${mvEsc(t.createdAt || '')}</div>
                      </div>
                    `).join('')}
                  </div>
                `}
              </div>
            </div>
          </div>
        `;

        const trType = document.getElementById('mv-tr-type');
        const trLvl = document.getElementById('mv-tr-lvl');
        const trCountWrap = document.getElementById('mv-tr-count-wrap');
        const trCount = document.getElementById('mv-tr-count');
        const trCostBox = document.getElementById('mv-tr-cost-box');
        const syncTrCost = () => {
          const info = MV_LEVELS[trLvl.value];
          const isDel = trType.value === 'delete';
          trCountWrap.classList.toggle('hidden', isDel);
          trCount.max = String(info.redLimit);
          if (Number(trCount.value) > info.redLimit) trCount.value = String(info.redLimit);
          const cnt = isDel ? 1 : Math.max(1, Math.min(info.redLimit, Number(trCount.value) || 1));
          const cost = isDel ? info.delHK : info.redHK * cnt;
          const rem = isDel ? pState.quotas.deleteClue : pState.quotas.reduceByLvl[trLvl.value];
          trCostBox.innerHTML = `<span>Chi phí dự kiến: <strong class="text-seal text-sm">${cost} HK</strong></span><span class="text-[11px] text-ink-muted">Lượt còn lại tuần này: <strong>${rem}</strong></span>`;
        };
        trType.addEventListener('change', syncTrCost);
        trLvl.addEventListener('change', syncTrCost);
        trCount.addEventListener('input', syncTrCost);
        syncTrCost();

        document.getElementById('mv-tr-submit').addEventListener('click', async () => {
          const target = (document.getElementById('mv-tr-target').value || '').trim();
          const reason = (document.getElementById('mv-tr-reason').value || '').trim();
          const isDel = trType.value === 'delete';
          const lvl = trLvl.value;
          const info = MV_LEVELS[lvl];
          const cnt = isDel ? 1 : Math.max(1, Math.min(info.redLimit, Number(trCount.value) || 1));
          const msg = document.getElementById('mv-tr-msg');
          if (!target) { msg.innerHTML = '<span class="text-seal font-semibold">Vui lòng nhập mã phiếu hoặc tên hộp manh mối.</span>'; return; }
          const ok = await window.PHH_CLOUD?.matvong.submitTrace({ action: isDel ? 'delete' : 'reduce', level: lvl, target, count: cnt, reason });
          if (!ok) return;
          renderMatVong();
        });
      }

      // ---------- SUB-TAB 3: TIN ĐỒN & ĐIỀU TRA ----------
      else if (mvActiveTab === 'rumors') {
        body.innerHTML = `
          <div class="space-y-6">
            <div class="grid gap-5 lg:grid-cols-12">
              <!-- FORM TUNG TIN ĐỒN -->
              <div class="paper-card p-5 space-y-3 border-t-4 border-t-pine lg:col-span-6 text-xs">
                <div class="border-b border-ink/15 pb-2">
                  <h4 class="font-serif-title text-lg font-bold text-ink">Loan truyền tin tức (Tung tin đồn)</h4>
                  <p class="text-[11px] text-ink-muted mt-0.5">Tin đồn chỉ mang thông tin trong mạch diễn, giải quyết kiểm duyệt trong vòng <strong>48 giờ</strong>. Giới hạn: <strong>1 lần/tuần</strong>.</p>
                </div>
                <label class="block font-semibold">Phạm vi tung tin ban đầu
                  <select id="mv-rm-scope" class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs">
                    ${Object.keys(MV_RUMOR_SCOPES).map(k => `<option value="${mvEsc(k)}">${mvEsc(MV_RUMOR_SCOPES[k].label)} — ${MV_RUMOR_SCOPES[k].post} HK</option>`).join('')}
                  </select>
                </label>
                <div id="mv-rm-scope-info" class="bg-paper border border-ink/10 p-2.5 text-[11px] text-ink-muted"></div>
                <label class="block font-semibold">Nội dung tin đồn trong mạch diễn
                  <textarea id="mv-rm-content" rows="3" placeholder="Chỉ tung tin liên quan sự kiện/nhân vật trong mạch diễn chính tuyến hoặc phổ thông..." class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs"></textarea>
                </label>
                <label class="flex items-start gap-2 text-[11px] text-ink-muted">
                  <input id="mv-rm-overstep" type="checkbox" class="mt-0.5" />
                  <span>Ghi chú nếu tin đồn này vượt quá phạm vi thân phận.</span>
                </label>
                <button type="button" id="mv-rm-submit" class="w-full bg-pine text-silk-light px-4 py-2 text-xs font-bold hover:bg-pine-mid transition">Gửi tin đồn chờ QTV duyệt</button>
                <div id="mv-rm-msg" class="text-[11px]"></div>
              </div>

              <!-- VÒNG QUAY THỬ NHANH (GIỮ NGUYÊN CÔNG NĂNG CŨ) -->
              <div class="paper-card p-5 space-y-3 border-t-4 border-t-seal lg:col-span-6 text-xs leading-6">
                <div class="border-b border-ink/15 pb-2">
                  <h4 class="font-serif-title text-lg font-bold text-ink">Thử vòng quay Điều tra tin đồn</h4>
                  <p class="text-[11px] text-ink-muted mt-0.5">Kiểm tra nhanh kết quả vòng quay. Tỷ lệ thật do hệ thống vận hành bí mật${canViewMvRates ? '' : ' (người chơi không thấy xác suất)'}. </p>
                </div>
                <div class="flex flex-wrap gap-2 items-center">
                  <select id="rumor-mode" class="border border-ink/20 bg-[#eae1cf] text-ink px-2.5 py-1.5 text-xs">
                    <option value="normal">${canViewMvRates ? `Bình thường (QTV: ${mvRates.normal}%)` : 'Bình thường'}</option>
                    <option value="overstep">${canViewMvRates ? `Người tung vượt cấp (QTV: ${mvRates.overstep}%)` : 'Người tung vượt cấp'}</option>
                  </select>
                  <button type="button" id="rumor-spin-btn" class="bg-seal text-silk-light px-3.5 py-1.5 text-xs font-semibold hover:bg-seal-bright">Quay điều tra</button>
                </div>
                <div id="rumor-spin-out" class="p-3 bg-paper border border-ink/10 min-h-[3.2rem]">Chọn chế độ rồi bấm quay (giới hạn thực tế: 2 lần/tuần/người chơi).</div>
                <div class="text-[11px] text-ink-muted pt-1">
                  <strong>Khả năng thuê NPC làm chứng:</strong> Có ở phạm vi <em>Hậu cung</em> &amp; <em>Quan trường</em> (chụp màn hình kết quả điều tra liên hệ QTV).
                </div>
              </div>
            </div>

            <!-- DANH SÁCH TIN ĐỒN & ĐIỀU TRA TRỰC TIẾP -->
            <div class="paper-card p-5 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2">
                <div>
                  <h4 class="font-serif-title text-lg font-bold text-ink">Bảng tin đồn &amp; Điều tra nguồn tin (${rumors.length})</h4>
                  <p class="text-[11px] text-ink-muted">Bấm <strong>Điều tra</strong> ở tin đồn để xem phí HK và quay vòng quay xác định nguồn tung.</p>
                </div>
                <span class="text-[11px] font-semibold text-pine">Lượt điều tra còn lại: ${pState.quotas.invRumor}/2 tuần</span>
              </div>

              ${mvPendingRumorInv ? (() => {
                const targetRm = rumors.find(x => x.id === mvPendingRumorInv);
                if (!targetRm) return '';
                const sc = MV_RUMOR_SCOPES[targetRm.scope] || MV_RUMOR_SCOPES['Trà dư tửu hậu'];
                return `
                  <div class="border-2 border-seal bg-[#f9f1e4] p-4 space-y-2.5 text-xs">
                    <div class="font-serif-title text-base font-bold text-seal">Xác nhận điều tra tin đồn</div>
                    <p>Phạm vi: <strong>${mvEsc(targetRm.scope)}</strong> · Chi phí điều tra: <strong class="text-seal">${sc.inv} HK</strong> · Thuê NPC làm chứng: <strong>${sc.witness ? 'Có' : 'Không'}</strong>.</p>
                    <p class="italic text-ink-muted">“${mvEsc(targetRm.content)}”</p>
                    <div class="flex flex-wrap gap-2">
                      <button type="button" id="mv-inv-confirm" class="bg-seal text-silk-light px-4 py-1.5 font-bold hover:bg-seal-bright">Chấp nhận chi ${sc.inv} HK &amp; Quay</button>
                      <button type="button" id="mv-inv-cancel" class="border border-ink/25 bg-[#faf6ee] px-3 py-1.5 font-semibold">Hủy</button>
                    </div>
                  </div>
                `;
              })() : ''}

              ${!rumors.length ? `<p class="text-xs text-ink-muted">Chưa có tin đồn nào trong hệ thống.</p>` : `
                <div class="grid gap-3 md:grid-cols-2">
                  ${rumors.map(r => {
                    const sc = MV_RUMOR_SCOPES[r.scope] || MV_RUMOR_SCOPES['Trà dư tửu hậu'];
                    const canInv = r.status === 'Đã duyệt' || isQtvMv;
                    return `
                      <div class="border border-ink/15 bg-[#faf6ee] p-3.5 text-xs space-y-2 flex flex-col justify-between">
                        <div class="space-y-1.5">
                          <div class="flex flex-wrap items-center justify-between gap-1">
                            <strong class="text-pine">${mvEsc(r.scope)}</strong>
                            <span class="px-2 py-0.5 text-[10px] font-bold border ${r.status === 'Đã duyệt' ? 'bg-[#e3ece6] text-pine border-pine/30' : (r.status === 'Từ chối' ? 'bg-[#f2e6e1] text-seal border-seal/30' : 'bg-[#f3ead3] text-[#7a5219] border-silk-gold/50')}">${mvEsc(r.status)}</span>
                          </div>
                          <p class="leading-5 text-ink/90">${mvEsc(r.content)}</p>
                          <div class="text-[10px] text-ink-muted">Đăng lúc: ${mvEsc(r.createdAt || '')} · Điều tra: <strong>${sc.inv} HK</strong> · NPC làm chứng: <strong>${sc.witness ? 'Có' : 'Không'}</strong></div>
                          ${r.spinResult ? `<div class="p-2 bg-paper border-l-2 border-pine text-[11px] font-semibold text-pine">${mvEsc(r.spinResult)}</div>` : ''}
                        </div>
                        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                          ${canInv
                            ? `<button type="button" data-mv-inv="${mvEsc(r.id)}" class="bg-seal text-silk-light px-3 py-1 text-[11px] font-semibold hover:bg-seal-bright">Điều tra (${sc.inv} HK)</button>`
                            : `<span class="text-[10px] text-ink-muted italic">Đang chờ QTV duyệt để điều tra</span>`}
                          ${isQtvMv ? `<span class="text-[10px] text-ink-muted">Người tung (QTV): ${mvEsc(r.author)}</span>` : ''}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `}

              ${pState.rumorInvHistory.length ? `
                <div class="pt-3 border-t border-ink/15 space-y-2 text-xs">
                  <div class="font-bold text-ink">Biên nhận điều tra gần đây của bạn</div>
                  ${pState.rumorInvHistory.slice(0, 6).map((h, i) => `
                    <div class="border border-ink/10 bg-paper p-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <div><strong>${mvEsc(h.code)}</strong> · ${mvEsc(h.scope)} · <span class="${h.ok ? 'text-pine font-bold' : 'text-seal font-bold'}">${mvEsc(h.result)}</span> · ${mvEsc(h.time)}</div>
                      <button type="button" data-mv-copy-rinv="${i}" class="border border-ink/20 bg-[#eae1cf] px-2 py-0.5 text-[10px]">Sao chép</button>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        `;

        const rmScope = document.getElementById('mv-rm-scope');
        const rmScopeInfo = document.getElementById('mv-rm-scope-info');
        const syncRmInfo = () => {
          const sc = MV_RUMOR_SCOPES[rmScope.value];
          rmScopeInfo.innerHTML = `Đối tượng nghe thấy: <strong>${mvEsc(sc.audience)}</strong> · Phí tung: <strong class="text-seal">${sc.post} HK</strong> · Phí người khác điều tra: <strong>${sc.inv} HK</strong> · NPC làm chứng: <strong>${sc.witness ? 'Có' : 'Không'}</strong>.`;
        };
        rmScope.addEventListener('change', syncRmInfo);
        syncRmInfo();

        document.getElementById('mv-rm-submit').addEventListener('click', async () => {
          const scope = rmScope.value;
          const content = (document.getElementById('mv-rm-content').value || '').trim();
          const overstep = document.getElementById('mv-rm-overstep').checked;
          const msg = document.getElementById('mv-rm-msg');
          if (!content) { msg.innerHTML = '<span class="text-seal font-semibold">Vui lòng nhập nội dung tin đồn.</span>'; return; }
          const ok = await window.PHH_CLOUD?.matvong.submitRumor({ scope, content, overstep });
          if (!ok) return;
          renderMatVong();
        });

        // Quick simulator spin (kept intact)
        document.getElementById('rumor-spin-btn').addEventListener('click', async () => {
          const mode = document.getElementById('rumor-mode').value;
          const ok = await window.PHH_CLOUD?.roulette.testMvSpin(mode === 'overstep');
          if (ok === null || ok === undefined) return;
          const qtvNote = canViewMvRates
            ? ` <span class="text-ink-muted">(QTV: ${mode === 'overstep' ? mvRates.overstep : mvRates.normal}%)</span>`
            : '';
          document.getElementById('rumor-spin-out').innerHTML = ok
            ? `<strong class="text-pine">Điều tra chính xác!</strong> Bạn đã xác định được nguồn tung tin đồn.${qtvNote}`
            : `<strong class="text-seal">Không có manh mối.</strong> Dấu vết đã bị xóa hoặc quá mờ nhạt.${qtvNote}`;
        });

        body.querySelectorAll('[data-mv-inv]').forEach(btn => {
          btn.addEventListener('click', () => {
            mvPendingRumorInv = btn.dataset.mvInv;
            renderMatVong();
          });
        });

        const invCancel = document.getElementById('mv-inv-cancel');
        if (invCancel) invCancel.addEventListener('click', () => { mvPendingRumorInv = null; renderMatVong(); });

        const invConfirm = document.getElementById('mv-inv-confirm');
        if (invConfirm) {
          invConfirm.addEventListener('click', async () => {
            const targetRm = rumors.find(x => x.id === mvPendingRumorInv);
            if (!targetRm) { mvPendingRumorInv = null; renderMatVong(); return; }
            const result = await window.PHH_CLOUD?.matvong.investigateRumor(String(targetRm.id));
            if (!result) return;
            mvPendingRumorInv = null;
            showToast(`${result.code}: ${result.result}`);
            renderMatVong();
          });
        }

        body.querySelectorAll('[data-mv-copy-rinv]').forEach(btn => {
          btn.addEventListener('click', () => {
            const h = pState.rumorInvHistory[Number(btn.dataset.mvCopyRinv)];
            if (!h) return;
            mvCopyText(`[KẾT QUẢ ĐIỀU TRA TIN ĐỒN · ${h.code}]\nPhạm vi: ${h.scope}\nChi phí: ${h.costHK} HK\nKết quả: ${h.result}\nThuê NPC làm chứng: ${h.witness ? 'Có' : 'Không'}\nThời gian: ${h.time}`, btn);
          });
        });
      }

      // ---------- SUB-TAB 4: XÁC NHẬN SUY LUẬN ----------
      else if (mvActiveTab === 'deduction') {
        body.innerHTML = `
          <div class="grid gap-5 lg:grid-cols-12">
            <div class="paper-card p-5 space-y-3 border-t-4 border-t-pine lg:col-span-6 text-xs">
              <div class="border-b border-ink/15 pb-2">
                <h4 class="font-serif-title text-lg font-bold text-ink">Gửi bài Xác nhận suy luận (Toàn bộ vụ án)</h4>
                <p class="text-[11px] text-ink-muted mt-0.5">Chỉ dùng khi xác nhận <strong>sự thật của toàn bộ vụ án</strong>. Các suy luận nhỏ lẻ phải lên bài role riêng. Giới hạn: <strong>2 lần/tuần</strong>.</p>
              </div>
              <label class="block font-semibold">Tiêu đề / Vụ án cần xác nhận
                <input id="mv-dd-title" type="text" placeholder="VD: Chân tướng vụ án Hậu cung & Chùa Thái Bình Đạo" class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs" />
              </label>
              <label class="block font-semibold">Manh mối xác thực đã trích dẫn (mã phiếu / bài role)
                <input id="mv-dd-clues" type="text" placeholder="VD: MVL-XXXXX, bài role suy luận ngày..." class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs" />
                ${pState.history.length ? `<div class="mt-1.5 flex flex-wrap gap-1">${pState.history.slice(0, 5).map(h => `<button type="button" data-mv-add-clue="${mvEsc(h.code + ' [' + h.box + ']')}" class="border border-ink/20 bg-paper px-2 py-0.5 text-[10px] hover:bg-pine hover:text-silk-light">+ ${mvEsc(h.code)}</button>`).join('')}</div>` : ''}
              </label>
              <label class="block font-semibold">Nội dung suy luận chi tiết
                <textarea id="mv-dd-body" rows="5" placeholder="Trình bày đầy đủ chuỗi luận điểm, động cơ, hung thủ/mắt xích cốt lõi dựa trên manh mối xác thực..." class="mt-1 w-full border border-ink/20 bg-[#faf6ee] px-2.5 py-2 text-xs"></textarea>
              </label>
              <button type="button" id="mv-dd-submit" class="w-full bg-pine text-silk-light px-4 py-2 text-xs font-bold hover:bg-pine-mid transition">Gửi suy luận chờ QTV chấm điểm (Còn ${pState.quotas.deduction}/2 lượt)</button>
              <div id="mv-dd-msg" class="text-[11px]"></div>
            </div>

            <div class="space-y-5 lg:col-span-6">
              <div class="paper-card overflow-x-auto">
                <div class="bg-pine px-4 py-2.5 text-silk-light text-xs font-bold uppercase tracking-wider">Thang điểm thưởng Hòa Kim (Thang 10)</div>
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Điểm số</th><th class="px-3 py-2 border-b border-ink/15">Thưởng Hòa Kim (HK)</th></tr></thead>
                  <tbody class="divide-y divide-ink/10">
                    <tr><td class="px-3 py-1.5">Dưới 5</td><td class="px-3 py-1.5 text-ink-muted">—</td></tr>
                    <tr><td class="px-3 py-1.5">5 – 5.9</td><td class="px-3 py-1.5 font-bold">35 HK</td></tr>
                    <tr><td class="px-3 py-1.5">6 – 6.9</td><td class="px-3 py-1.5 font-bold">50 HK</td></tr>
                    <tr><td class="px-3 py-1.5">7 – 7.9</td><td class="px-3 py-1.5 font-bold">70 HK</td></tr>
                    <tr><td class="px-3 py-1.5">8 – 8.9</td><td class="px-3 py-1.5 font-bold">100 HK</td></tr>
                    <tr><td class="px-3 py-1.5">9 – 9.9</td><td class="px-3 py-1.5 font-bold text-seal">200 HK</td></tr>
                    <tr><td class="px-3 py-1.5 font-bold">10</td><td class="px-3 py-1.5 font-bold text-seal">300 HK</td></tr>
                  </tbody>
                </table>
              </div>

              <div class="paper-card p-4 space-y-2.5 text-xs">
                <h5 class="font-serif-title text-base font-bold text-ink border-b border-ink/15 pb-1.5">Danh sách bài suy luận (${deductions.length})</h5>
                ${!deductions.length ? `<p class="text-[11px] text-ink-muted">Chưa có bài xác nhận suy luận nào.</p>` : `
                  <div class="space-y-2 max-h-64 overflow-y-auto pr-1">
                    ${deductions.slice(0, 15).map(d => `
                      <div class="border border-ink/15 bg-[#faf6ee] p-2.5 space-y-1 text-[11px]">
                        <div class="flex flex-wrap justify-between gap-1">
                          <strong>${mvEsc(d.title)}</strong>
                          <span class="px-1.5 py-0.5 text-[10px] font-bold border ${d.status === 'Đã thưởng' ? 'bg-[#e3ece6] text-pine border-pine/30' : (d.status === 'Đã hủy' ? 'bg-[#f2e6e1] text-seal border-seal/30' : 'bg-[#f3ead3] text-[#7a5219] border-silk-gold/50')}">${mvEsc(d.status)}</span>
                        </div>
                        <div class="text-ink-muted">${mvEsc(d.author)} · Điểm: <strong>${d.score}/10</strong> · Thưởng: <strong class="text-seal">${d.rewardHK} HK</strong></div>
                        ${d.note ? `<div class="text-ink/80">${mvEsc(d.note)}</div>` : ''}
                      </div>
                    `).join('')}
                  </div>
                `}
              </div>
            </div>
          </div>
        `;

        body.querySelectorAll('[data-mv-add-clue]').forEach(btn => {
          btn.addEventListener('click', () => {
            const inp = document.getElementById('mv-dd-clues');
            const val = btn.dataset.mvAddClue;
            inp.value = inp.value.trim() ? inp.value.trim() + ', ' + val : val;
          });
        });

        document.getElementById('mv-dd-submit').addEventListener('click', async () => {
          const title = (document.getElementById('mv-dd-title').value || '').trim();
          const clues = (document.getElementById('mv-dd-clues').value || '').trim();
          const content = (document.getElementById('mv-dd-body').value || '').trim();
          const msg = document.getElementById('mv-dd-msg');
          if (!title || !content) { msg.innerHTML = '<span class="text-seal font-semibold">Vui lòng nhập đầy đủ tiêu đề vụ án và nội dung suy luận.</span>'; return; }
          const ok = await window.PHH_CLOUD?.matvong.submitDeduction({ title, clues, content });
          if (!ok) return;
          renderMatVong();
        });
      }

      // ---------- SUB-TAB 5: QUY CHẾ & BẢNG GIÁ ----------
      else if (mvActiveTab === 'guide') {
        body.innerHTML = `
          <div class="space-y-5">
            <div class="paper-card p-5 space-y-3 border-t-4 border-t-pine text-xs leading-6">
              <h4 class="font-serif-title text-xl font-bold text-ink">Mật Vọng — Hệ thống Phát lệnh điều tra</h4>
              <p>Mật Vọng nổi danh giang hồ nhờ khả năng thu thập tin báo tình báo. <em>“Mật Vọng lệnh truyền, duy nhất thanh — ắt tứ phương phục mệnh.”</em></p>
              <p><strong>Nguồn nhận Mật Vọng lệnh:</strong> Sự kiện Truyền thông, thưởng <strong>Thiên Quan Tứ Phúc</strong> từ Chính Giác Cung.</p>
              <div class="grid gap-3 md:grid-cols-5 pt-2">
                <div class="bg-paper border border-ink/10 p-2.5"><strong>B1 · Nhập từ khóa</strong><div class="text-[11px] text-ink-muted mt-1">Liên quan vụ án, gia tộc, nhân vật cần điều tra.</div></div>
                <div class="bg-paper border border-ink/10 p-2.5"><strong>B2 · Hiện 6 hộp</strong><div class="text-[11px] text-ink-muted mt-1">Ngẫu nhiên 6 hộp 4 chữ trong bộ manh mối khớp từ khóa.</div></div>
                <div class="bg-paper border border-ink/10 p-2.5"><strong>B3 · Dùng lệnh</strong><div class="text-[11px] text-ink-muted mt-1">Chọn 1 trong 6 hộp bằng Mật Vọng lệnh (1/2/3).</div></div>
                <div class="bg-paper border border-ink/10 p-2.5"><strong>B4 · Mua tiếp</strong><div class="text-[11px] text-ink-muted mt-1">Phải random lại 6 hộp khác, không cần nhập lại từ khóa.</div></div>
                <div class="bg-paper border border-ink/10 p-2.5"><strong>B5 · Lên bài role</strong><div class="text-[11px] text-ink-muted mt-1">Dẫn manh mối đã nhận để suy luận; QTV chấm &amp; thưởng ngầm.</div></div>
              </div>
              <div class="bg-[#f9f1e4] border-l-4 border-seal p-3 text-[11px] space-y-1">
                <div><strong>Thời hạn manh mối:</strong> Một số manh mối tồn tại cố định, một số có giới hạn thời gian hoặc có thể bị người khác xóa sạch dấu vết.</div>
                <div><strong>Suy luận trên nền tảng người khác:</strong> Chỉ hợp lệ khi cùng có mặt ở bài role suy luận của chính chủ hoặc có tình tiết đã nhận thông tin.</div>
                <div><strong>Sử dụng manh mối không xác thực:</strong> QTV sẽ hủy bài đăng và toàn bộ thưởng suy luận.</div>
              </div>
            </div>

            <div class="paper-card overflow-x-auto">
              <div class="bg-pine px-4 py-2.5 text-silk-light text-xs font-bold uppercase tracking-wider">Ba bậc điều tra thông tin (Chính tuyến)</div>
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Cấp bậc</th><th class="px-3 py-2 border-b border-ink/15">Giá</th><th class="px-3 py-2 border-b border-ink/15">Mức độ</th><th class="px-3 py-2 border-b border-ink/15">Thông tin nhận được</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  <tr>
                    <td class="px-3 py-2.5 font-bold text-pine">Phong Văn</td>
                    <td class="px-3 py-2.5 font-bold text-seal whitespace-nowrap">1 lệnh</td>
                    <td class="px-3 py-2.5">Thông tin bề nổi, dễ tìm hiểu, lời đồn nhân gian, trà dư tửu hậu.</td>
                    <td class="px-3 py-2.5">Vị trí mục tiêu, tiếp xúc công khai, thù oán/tranh chấp cá nhân. Vụ án: thời điểm xảy ra, hung khí/độc dược phổ thông (chưa rõ hung thủ).</td>
                  </tr>
                  <tr>
                    <td class="px-3 py-2.5 font-bold text-pine">Lược Vụ</td>
                    <td class="px-3 py-2.5 font-bold text-seal whitespace-nowrap">2 lệnh</td>
                    <td class="px-3 py-2.5">Điều tra của quan lại các cấp, tin từ người thân cận, lực lượng &amp; cơ quan qua lại.</td>
                    <td class="px-3 py-2.5">Địa điểm bí mật thường lui tới, giao dịch ngầm, giao hảo, đầu mối tiếp theo, thói quen/dự định. Vụ án: đặc điểm nhận dạng, thói quen ra tay, nguồn cơn liên quan nơi nào.</td>
                  </tr>
                  <tr>
                    <td class="px-3 py-2.5 font-bold text-pine">Phá Cục</td>
                    <td class="px-3 py-2.5 font-bold text-seal whitespace-nowrap">3 lệnh</td>
                    <td class="px-3 py-2.5">Dẫn đến người liên quan mật thiết, chuyện cũ từ người xưa, mắt xích cốt lõi.</td>
                    <td class="px-3 py-2.5">Góc khuất sau mục tiêu (tín vật, thế lực chống lưng), dấu hiệu bất thường/sơ hở. Vụ án: nhân vật liên quan mật thiết (người quen cũ, thân tín, nhân chứng then chốt) và chuyện cũ.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="grid gap-5 lg:grid-cols-2">
              <div class="paper-card overflow-x-auto">
                <div class="bg-pine px-4 py-2.5 text-silk-light text-xs font-bold uppercase tracking-wider">Phong tỏa thông tin &amp; Xóa sạch dấu vết</div>
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Cấp bậc</th><th class="px-3 py-2 border-b border-ink/15">Xóa manh mối</th><th class="px-3 py-2 border-b border-ink/15">Giảm 1 người tiếp cận</th><th class="px-3 py-2 border-b border-ink/15">Giới hạn / tuần</th></tr></thead>
                  <tbody class="divide-y divide-ink/10">
                    <tr><td class="px-3 py-2 font-semibold">Phong Văn</td><td class="px-3 py-2 text-seal font-bold">100 HK</td><td class="px-3 py-2">10 HK</td><td class="px-3 py-2">1 lần xóa · 3 người</td></tr>
                    <tr><td class="px-3 py-2 font-semibold">Lược Vụ</td><td class="px-3 py-2 text-seal font-bold">150 HK</td><td class="px-3 py-2">15 HK</td><td class="px-3 py-2">Chung 1 lần · 3 người</td></tr>
                    <tr><td class="px-3 py-2 font-semibold">Phá Cục</td><td class="px-3 py-2 text-seal font-bold">300 HK</td><td class="px-3 py-2">50 HK</td><td class="px-3 py-2">Chung 1 lần · 1 người</td></tr>
                  </tbody>
                </table>
                <p class="p-3 text-[11px] text-ink-muted">Cập nhật lượt lúc 09:00 thứ Sáu hàng tuần, không cộng dồn.</p>
              </div>
              <div class="paper-card overflow-x-auto">
                <div class="bg-pine px-4 py-2.5 text-silk-light text-xs font-bold uppercase tracking-wider">Tung &amp; Điều tra tin đồn · Xác nhận suy luận</div>
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Phạm vi</th><th class="px-3 py-2 border-b border-ink/15">Tung tin</th><th class="px-3 py-2 border-b border-ink/15">Điều tra</th><th class="px-3 py-2 border-b border-ink/15">Làm chứng</th></tr></thead>
                  <tbody class="divide-y divide-ink/10">
                    <tr><td class="px-3 py-2">Trà dư tửu hậu (toàn web)</td><td class="px-3 py-2 font-bold">50 HK</td><td class="px-3 py-2">70 HK</td><td class="px-3 py-2">Không</td></tr>
                    <tr><td class="px-3 py-2">Hậu cung</td><td class="px-3 py-2 font-bold">60 HK</td><td class="px-3 py-2">80 HK</td><td class="px-3 py-2 text-pine font-semibold">Có</td></tr>
                    <tr><td class="px-3 py-2">Quan trường</td><td class="px-3 py-2 font-bold">40 HK</td><td class="px-3 py-2">60 HK</td><td class="px-3 py-2 text-pine font-semibold">Có</td></tr>
                    <tr><td class="px-3 py-2">Thế gia vọng tộc (15 người)</td><td class="px-3 py-2 font-bold">35 HK</td><td class="px-3 py-2">55 HK</td><td class="px-3 py-2">Không</td></tr>
                  </tbody>
                </table>
                <p class="p-3 text-[11px] text-ink-muted">${canViewMvRates ? `<strong>Tỷ lệ nội bộ (QTV):</strong> Bình thường ${mvRates.normal}% · Vượt cấp ${mvRates.overstep}%.` : 'Tỷ lệ vòng quay điều tra do hệ thống vận hành bí mật.'} <strong>Xác nhận suy luận (2 lần/tuần):</strong> 5–5.9đ: 35 HK · 6–6.9đ: 50 HK · 7–7.9đ: 70 HK · 8–8.9đ: 100 HK · 9–9.9đ: 200 HK · 10đ: 300 HK.</p>
              </div>
            </div>
          </div>
        `;
      }

      if (window.lucide) lucide.createIcons();
    }

    function renderMechExt(sub) {
      const el = document.getElementById('mech-ext-content');
      if (sub === 'combat') {
        el.innerHTML = `
          <div class="grid gap-5 lg:grid-cols-12">
            <div class="paper-card p-5 space-y-3 lg:col-span-6 border-t-4 border-t-seal text-xs" data-phh-admin-calc="mech-combat">
              <div class="flex items-center justify-between gap-2">
                <h4 class="font-serif-title text-lg font-bold text-ink">Máy tính Minh Tranh Ám Đấu (ĐBH &amp; Δ)</h4>
                <span class="border border-silk-gold/50 bg-[#ebe3d2] px-2 py-0.5 text-[10px] font-semibold text-pine-deep uppercase tracking-wider">QTV</span>
              </div>
              <div class="phh-calc-lock"><span class="inline-flex items-center gap-1.5 font-medium"><i data-lucide="lock" class="w-3.5 h-3.5 text-seal"></i>Công cụ tính toán chỉ dành cho Quản trị viên</span><button type="button" data-tab-trigger="admin" class="phh-calc-lock-btn">Đăng nhập QTV</button></div>
              <div class="phh-calc-body space-y-3">
              <p class="text-ink-muted">Công thức: <strong>ĐBH = TVCN + BHCN + BHDD</strong> &nbsp;|&nbsp; <strong>Δ = ĐCK − ĐBH</strong></p>
              <div class="grid grid-cols-2 gap-2.5">
                <label>TVCN mục tiêu<input id="c-tvcn" type="number" value="25" class="mt-1 w-full border border-ink/25 bg-[#eae1cf] px-2.5 py-1 text-sm text-ink"/></label>
                <label>Số người bị ám sát<input id="c-targets" type="number" value="1" min="1" max="2" class="mt-1 w-full border border-ink/25 bg-[#eae1cf] px-2.5 py-1 text-sm text-ink"/></label>
                <label class="col-span-2">Phủ trạch (BHDD)
                  <select id="c-bhdd" class="mt-1 w-full border border-ink/25 bg-[#eae1cf] px-2.5 py-1.5 text-xs text-ink">
                    ${RESIDENCES_BHDD.map(r => `<option value="${r.pts}">${r.name} — ${r.pts} điểm (GĐ:${r.gd}, HV:${r.hv}, TV:${r.tv}, Túc:${r.tuc})</option>`).join('')}
                  </select>
                </label>
                <label>BHCN thêm (Tử sĩ×20, Ám vệ×12, Thị vệ×8)<input id="c-bhcn" type="number" value="24" class="mt-1 w-full border border-ink/25 bg-[#eae1cf] px-2.5 py-1 text-sm text-ink"/></label>
                <label>ĐCK (Đoạn Huyền Cục)<input id="c-dck" type="number" value="110" class="mt-1 w-full border border-ink/25 bg-[#eae1cf] px-2.5 py-1 text-sm text-ink"/></label>
              </div>
              <label class="flex items-center gap-2"><input id="c-royal" type="checkbox"/> Mục tiêu là Hoàng thất (áp dụng luật Mưu đại nghịch)</label>
              <div id="c-delta-out" class="p-3 border border-ink/15 bg-paper leading-6"></div>
              </div>
            </div>
            <div class="lg:col-span-6 space-y-4">
              <div class="paper-card overflow-x-auto">
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-pine text-silk-light"><tr><th class="px-3 py-2">Đoạn Huyền Cục (Cấp sát thủ)</th><th class="px-3 py-2">ĐCK</th><th class="px-3 py-2">Giá</th></tr></thead>
                  <tbody class="divide-y divide-ink/10">
                    <tr><td class="px-3 py-1.5">Thích khách phổ thông</td><td class="px-3 py-1.5 font-bold">20</td><td class="px-3 py-1.5">30 HK + 200 HB</td></tr>
                    <tr><td class="px-3 py-1.5">Sát thủ được huấn luyện</td><td class="px-3 py-1.5 font-bold">35</td><td class="px-3 py-1.5">55 HK + 300 HB</td></tr>
                    <tr><td class="px-3 py-1.5">Sát thủ tinh nhuệ</td><td class="px-3 py-1.5 font-bold">55</td><td class="px-3 py-1.5">95 HK + 500 HB</td></tr>
                    <tr><td class="px-3 py-1.5">Sát thủ hàng đầu</td><td class="px-3 py-1.5 font-bold">80</td><td class="px-3 py-1.5">145 HK + 700 HB</td></tr>
                    <tr><td class="px-3 py-1.5">Thủ lĩnh sát thủ</td><td class="px-3 py-1.5 font-bold">110</td><td class="px-3 py-1.5">210 HK + 1.000 HB</td></tr>
                    <tr><td class="px-3 py-1.5 font-semibold text-seal">Ám tử Huyền Cục (Thủ tịch)</td><td class="px-3 py-1.5 font-bold text-seal">145</td><td class="px-3 py-1.5">320 HK + 1.500 HB</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="paper-card p-4 text-[11px] leading-relaxed text-ink/85 space-y-1">
                <div><strong>Trường Canh Lệnh:</strong> Tử sĩ (20đ · 65 HK+1.000 HB), Ám vệ (12đ · 40 HK+500 HB), Thị vệ (8đ · 15 HK+400 HB), Hộ vệ (5đ BHDD · 10 HK+250 HB), Gia đinh (3đ BHDD · 5 HK+200 HB), Túc vệ (0.2đ BHDD ban theo tước vị).</div>
                <div class="text-seal">Hóa đơn mua cho gia tộc quá 72 giờ không thanh toán sẽ tự hủy. Lượt ám sát: 1 lượt/tuần, tối đa 2 mục tiêu cùng 1 địa điểm.</div>
              </div>
            </div>
          </div>`;
        const upd = () => {
          const tvcn = Number(document.getElementById('c-tvcn').value) || 0;
          const x = Math.max(1, Number(document.getElementById('c-targets').value) || 1);
          const bhddRaw = Number(document.getElementById('c-bhdd').value) || 0;
          const bhdd = Math.round((bhddRaw / x) * 10) / 10;
          const bhcn = Number(document.getElementById('c-bhcn').value) || 0;
          const dbh = Math.round((tvcn + bhcn + bhdd) * 10) / 10;
          const dck = Number(document.getElementById('c-dck').value) || 0;
          const d = Math.round((dck - dbh) * 10) / 10;
          const royal = document.getElementById('c-royal').checked;
          let msg = '', clue = '';
          if (d < -30) { msg = 'An toàn, thích khách tử trận.'; clue = 'Bắt tối đa 2 sát thủ · 50% ra manh mối kết tội chủ mưu.'; }
          else if (d <= -20) { msg = 'An toàn, thích khách bị thương nặng.'; clue = 'Bắt tối đa 1 sát thủ · 25% ra manh mối đề phòng.'; }
          else if (d < 0) { msg = 'An toàn, thích khách bị thương nhẹ.'; clue = 'Không lộ đầu mối (tự sát do độc).'; }
          else if (d === 0) { msg = 'Giằng co, không gây thương tích.'; clue = 'Không lộ đầu mối.'; }
          else if (d <= 9) { msg = 'Thương nhẹ (−5 ĐTV cá nhân).'; clue = 'Không lộ đầu mối.'; }
          else if (d <= 19) { msg = 'Thương nặng (−10 ĐTV cá nhân).'; clue = 'Không lộ đầu mối.'; }
          else if (d <= 29) { msg = 'Trọng thương nguy hiểm (−15 ĐTV cá nhân).'; clue = 'Không lộ đầu mối.'; }
          else { msg = 'Có khả năng sát hại mục tiêu (cần QTV xác nhận).'; clue = 'Không lộ đầu mối.'; }
          const warn = royal ? `<div class="mt-1 text-seal font-semibold">⚠ Ám sát hoàng thân = Mưu đại nghịch: ${d <= -20 ? 'Đủ bằng chứng quy tội!' : 'Chủ nhân vẫn bị điều tra ngay cả khi Δ ≥ −19.'}</div>` : '';
          document.getElementById('c-delta-out').innerHTML = `<div class="font-bold text-pine text-sm">ĐBH = ${dbh} (BHDD chia ${x} = ${bhdd}) &nbsp;→&nbsp; Δ = ${d > 0 ? '+'+d : d}</div><div>${msg}</div><div class="text-ink-muted">${clue}</div>${warn}`;
        };
        ['c-tvcn','c-targets','c-bhdd','c-bhcn','c-dck','c-royal'].forEach(id => {
          document.getElementById(id).addEventListener('input', upd);
          document.getElementById(id).addEventListener('change', upd);
        });
        upd();
      } else if (sub === 'economy') {
        el.innerHTML = `
          <div class="space-y-5">
            <div class="grid gap-4 md:grid-cols-3 text-xs">
              <div class="paper-card p-4 border-t-4 border-t-silk-gold"><strong class="text-pine text-sm">Hòa Kim (HK)</strong><p class="mt-1 text-ink/85">Giao dịch với QTV. Quà tân thủ: <strong>10 HK</strong>. Không chuyển nhượng hay đổi chéo sang Hòa Bạc.</p></div>
              <div class="paper-card p-4 border-t-4 border-t-pine"><strong class="text-pine text-sm">Hòa Bạc (HB)</strong><p class="mt-1 text-ink/85">Giao dịch P2P. <strong>1 cmt (≥50 chữ) = 30 HB</strong>, <strong>1 bài role = 100 HB</strong>. Top &gt;100 cmt: +200 HB (+100 HB mỗi 50 cmt tiếp).</p></div>
              <div class="paper-card p-4 border-t-4 border-t-seal"><strong class="text-seal text-sm">${window.PHH_IS_PHU_BAC_OPEN() ? "Phủ Bạc &amp; Tráp lễ" : "Tráp lễ"}</strong><p class="mt-1 text-ink/85">${window.PHH_IS_PHU_BAC_OPEN() ? "Phủ Bạc (tiền giả) đổi 1 chiều từ HB. " : ""}Bán lại Tráp lễ cho hệ thống: <strong>70% giá trị</strong> (tối đa 5.000 HB/tuần).</p></div>
            </div>

            <!-- Interactive Phiếu Kết Toán Generator -->
            <div class="phh-admin-only paper-card p-5 space-y-3 border-t-4 border-t-pine">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h4 class="font-serif-title text-lg font-bold text-ink">Tạo nhanh Phiếu Kết Toán</h4>
                <button type="button" id="st-add-row" class="bg-pine text-silk-light px-3 py-1 text-xs font-semibold hover:bg-pine-mid">+ Thêm người chơi</button>
              </div>
              <div class="grid gap-2 sm:grid-cols-2 text-xs">
                <input id="st-host" type="text" placeholder="Tên người mở top" value="Kinh Trung" class="border border-ink/20 bg-[#eae1cf] text-ink px-3 py-1.5" />
                <input id="st-link" type="text" placeholder="Link top" value="https://..." class="border border-ink/20 bg-[#eae1cf] text-ink px-3 py-1.5" />
              </div>
              <div id="st-rows" class="space-y-2 text-xs"></div>
              <div class="relative">
                <pre id="st-preview" class="bg-pine-deep text-ink-light p-4 text-[11px] leading-relaxed overflow-x-auto whitespace-pre-wrap"></pre>
                <button type="button" id="st-copy" class="mt-2 bg-silk-gold text-pine-deep px-4 py-1.5 text-xs font-bold hover:bg-silk-light">Sao chép Phiếu Kết Toán</button>
              </div>
            </div>

            <!-- Full TỔNG HỢP BỔNG LỘC.xlsx (5 Sheets · 857 dòng) -->
            <div class="paper-card p-5 space-y-3 border-t-4 border-t-silk-gold">
              <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-ink/15 pb-2.5">
                <div>
                  <h4 class="font-serif-title text-lg font-bold text-ink">Bảng tra cứu Bổng lộc toàn triều (857 mục)</h4>
                </div>
                <span id="bl-count" class="inline-block border border-pine/25 bg-[#e5d8c0] px-2.5 py-1 text-[11px] font-semibold text-pine rounded-[2px]"></span>
              </div>
              <div class="flex flex-wrap gap-1.5" id="bl-sheet-tabs">
                <button type="button" data-bl-sheet="co-quan" class="bl-tab-btn border border-pine bg-pine px-3 py-1.5 text-xs font-semibold text-ink-light shadow-sm">Cơ quan (761)</button>
                <button type="button" data-bl-sheet="tan-quan" class="bl-tab-btn border border-ink/25 bg-[#e5d8c0] px-3 py-1.5 text-xs font-medium text-ink hover:bg-[#d8cbb0]">Tản quan (34)</button>
                <button type="button" data-bl-sheet="hoang-that" class="bl-tab-btn border border-ink/25 bg-[#e5d8c0] px-3 py-1.5 text-xs font-medium text-ink hover:bg-[#d8cbb0]">Hoàng thất (18)</button>
                <button type="button" data-bl-sheet="hau-vien" class="bl-tab-btn border border-ink/25 bg-[#e5d8c0] px-3 py-1.5 text-xs font-medium text-ink hover:bg-[#d8cbb0]">Hậu viện - Đông cung (10)</button>
                <button type="button" data-bl-sheet="hau-cung" class="bl-tab-btn border border-ink/25 bg-[#e5d8c0] px-3 py-1.5 text-xs font-medium text-ink hover:bg-[#d8cbb0]">Hậu cung (34)</button>
              </div>
              <div class="flex flex-wrap gap-2 items-center">
                <input id="bl-search" type="text" placeholder="Tìm cơ quan, chức quan, tước vị, phẩm vị..." class="rounded-[2px] border border-ink/25 bg-[#faf6ee] px-3 py-1.5 text-xs flex-1 min-w-[200px] text-ink placeholder:text-ink-muted focus:border-pine focus:outline-none" />
                <select id="bl-rank-filter" class="rounded-[2px] border border-ink/25 bg-[#faf6ee] px-3 py-1.5 text-xs text-ink focus:border-pine focus:outline-none">
                  <option value="all">Tất cả phẩm trật</option>
                </select>
              </div>
              <div class="bl-table-wrap overflow-x-auto max-h-96">
                <table class="w-full text-left text-xs border-collapse bg-paper-light text-ink">
                  <thead class="sticky top-0 z-10 bg-pine text-ink-light border-b-2 border-silk-gold/55">
                    <tr>
                      <th class="px-3 py-2.5 font-semibold text-ink-light whitespace-nowrap">Cơ quan / Nhóm</th>
                      <th class="px-3 py-2.5 font-semibold text-ink-light whitespace-nowrap">Chức phận</th>
                      <th class="px-3 py-2.5 font-semibold text-ink-light">Chức quan / Tước vị / Phẩm vị</th>
                      <th class="px-3 py-2.5 font-semibold text-ink-light whitespace-nowrap">Phẩm trật</th>
                      <th class="px-3 py-2.5 font-semibold text-ink-light text-right whitespace-nowrap">Bổng lộc</th>
                    </tr>
                  </thead>
                  <tbody id="bl-tbody" class="divide-y divide-ink/10"></tbody>
                </table>
              </div>
            </div>
          </div>`;

        const renderStRows = () => {
          document.getElementById('st-rows').innerHTML = settlementRows.map((r, i) => `
            <div class="flex flex-wrap gap-2 items-center">
              <input type="text" value="${r.name}" data-st-name="${i}" class="border border-ink/20 bg-[#eae1cf] text-ink px-2.5 py-1 flex-1 min-w-[140px]" />
              <label class="flex items-center gap-1">Cmt:<input type="number" min="0" value="${r.cmts}" data-st-cmt="${i}" class="w-16 border border-ink/20 bg-[#eae1cf] text-ink px-2 py-1"/></label>
              <label class="flex items-center gap-1"><input type="checkbox" ${r.isHost?'checked':''} data-st-host="${i}"/> Mở top</label>
              ${settlementRows.length>1?`<button type="button" data-st-del="${i}" class="text-seal px-2 py-1 hover:underline">Xóa</button>`:''}
            </div>`).join('');
          el.querySelectorAll('[data-st-name]').forEach(x => x.addEventListener('input', () => { settlementRows[x.dataset.stName].name = x.value; updPreview(); }));
          el.querySelectorAll('[data-st-cmt]').forEach(x => x.addEventListener('input', () => { settlementRows[x.dataset.stCmt].cmts = Number(x.value)||0; updPreview(); }));
          el.querySelectorAll('[data-st-host]').forEach(x => x.addEventListener('change', () => { settlementRows[x.dataset.stHost].isHost = x.checked; updPreview(); }));
          el.querySelectorAll('[data-st-del]').forEach(x => x.addEventListener('click', () => { settlementRows.splice(Number(x.dataset.stDel), 1); renderStRows(); updPreview(); }));
        };
        const updPreview = () => {
          const host = document.getElementById('st-host').value.trim() || '...';
          const link = document.getElementById('st-link').value.trim() || '...';
          const totalCmt = settlementRows.reduce((a, b) => a + (Number(b.cmts)||0), 0);
          const milestone = totalCmt >= 100 ? 200 + Math.floor((totalCmt - 100) / 50) * 100 : 0;
          const lines = [
            'PHIẾU KẾT TOÁN',
            `Người mở top: ${host}`,
            `Link top: ${link}`,
            '━━━━━━━━━━━━━━',
            'I. THƯỞNG MỐC TOP',
            `- Tổng số cmt role hợp lệ: ${totalCmt}`,
            `- Mốc thưởng đạt được: ${milestone > 0 ? milestone + ' HB/người' : 'Chưa đạt mốc (>100 cmt)'}`,
            '━━━━━━━━━━━━━━',
            'II. KẾT TOÁN HÒA BẠC CÁ NHÂN'
          ];
          settlementRows.forEach((r, idx) => {
            const openBonus = r.isHost ? 100 : 0;
            const cmtPay = (Number(r.cmts)||0) * 30;
            const sum = openBonus + cmtPay + milestone;
            lines.push(`${idx+1}. ${r.name}${r.isHost?' (Mở top)':''}: ${openBonus?`Mở top 100 HB + `:''}${r.cmts}×30=${cmtPay} HB + Mốc ${milestone} HB = ${sum.toLocaleString('vi-VN')} HB`);
          });
          document.getElementById('st-preview').textContent = lines.join('\n');
        };
        document.getElementById('st-add-row').addEventListener('click', () => { settlementRows.push({ name: `Thành viên ${settlementRows.length}`, cmts: 3, isHost: false }); renderStRows(); updPreview(); });
        document.getElementById('st-host').addEventListener('input', updPreview);
        document.getElementById('st-link').addEventListener('input', updPreview);
        document.getElementById('st-copy').addEventListener('click', () => {
          const txt = document.getElementById('st-preview').textContent;
          const fb = () => { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');showToast('Đã sao chép Phiếu Kết Toán');}catch{} document.body.removeChild(ta); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => showToast('Đã sao chép Phiếu Kết Toán')).catch(fb);
          else fb();
        });
        renderStRows(); updPreview();

        let activeBLSheet = 'co-quan';
        const refreshBLRanks = () => {
          const sel = document.getElementById('bl-rank-filter');
          if (!sel) return;
          const ranks = [...new Set((BONG_LOC_FULL[activeBLSheet] || []).map(r => r[3]).filter(Boolean))];
          sel.innerHTML = '<option value="all">Tất cả phẩm trật</option>' + ranks.map(rk => `<option value="${rk}">${rk}</option>`).join('');
        };
        const renderBL = () => {
          const q = (document.getElementById('bl-search')?.value || '').trim().toLowerCase();
          const rk = document.getElementById('bl-rank-filter')?.value || 'all';
          const list = BONG_LOC_FULL[activeBLSheet] || [];
          const rows = list.filter(r => (rk === 'all' || r[3] === rk) && (!q || `${r[0]} ${r[1]} ${r[2]} ${r[3]} ${r[4]}`.toLowerCase().includes(q)));
          const cntEl = document.getElementById('bl-count');
          if (cntEl) cntEl.textContent = `Hiển thị ${rows.length} / ${list.length} mục`;
          const tbody = document.getElementById('bl-tbody');
          if (!tbody) return;
          tbody.innerHTML = rows.map((r, i) => `<tr class="${i % 2 === 0 ? 'bg-paper-light' : 'bg-[#eae1cf]/75'} hover:bg-[#dfd4bf]/75 transition-colors"><td class="px-3 py-2 text-ink-muted whitespace-nowrap">${r[0] || '—'}</td><td class="px-3 py-2 text-ink-muted whitespace-nowrap">${r[1] || '—'}</td><td class="px-3 py-2 font-medium text-ink">${r[2] || '—'}</td><td class="px-3 py-2 text-ink whitespace-nowrap">${r[3] || '—'}</td><td class="px-3 py-2 text-right font-semibold text-pine tabular-nums whitespace-nowrap">${r[4] || '—'}</td></tr>`).join('') || '<tr><td colspan="5" class="px-3 py-4 text-center text-ink-muted bg-paper-light">Không có kết quả phù hợp.</td></tr>';
        };
        el.querySelectorAll('.bl-tab-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            activeBLSheet = btn.dataset.blSheet;
            el.querySelectorAll('.bl-tab-btn').forEach(b => {
              const on = b === btn;
              b.classList.toggle('bg-pine', on);
              b.classList.toggle('text-ink-light', on);
              b.classList.toggle('border-pine', on);
              b.classList.toggle('font-semibold', on);
              b.classList.toggle('shadow-sm', on);
              b.classList.toggle('bg-[#e5d8c0]', !on);
              b.classList.toggle('text-ink', !on);
              b.classList.toggle('border-ink/25', !on);
              b.classList.toggle('font-medium', !on);
              b.classList.toggle('hover:bg-[#d8cbb0]', !on);
            });
            refreshBLRanks();
            renderBL();
          });
        });
        document.getElementById('bl-search').addEventListener('input', renderBL);
        document.getElementById('bl-rank-filter').addEventListener('change', renderBL);
        refreshBLRanks();
        renderBL();
        const econMore = document.createElement('div');
        econMore.className = 'mt-6 grid gap-5 lg:grid-cols-2';
        econMore.innerHTML = `
          <div class="paper-card overflow-x-auto">
            <div class="bg-pine border-b-2 border-silk-gold/50 px-4 py-2.5 text-ink-light text-xs font-bold uppercase tracking-wider">Thưởng Nhiệm vụ &amp; Suy luận (HK / HB)</div>
            <table class="w-full text-left text-xs border-collapse bg-paper-light">
              <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Hạng mục</th><th class="px-3 py-2 border-b border-ink/15">Mức thưởng</th></tr></thead>
              <tbody class="divide-y divide-ink/10">
                <tr><td class="px-3 py-1.5 font-semibold">Quẻ xăm (Đại Cát / Đại Hung)</td><td class="px-3 py-1.5 text-seal font-bold">10 HK</td></tr>
                <tr><td class="px-3 py-1.5 font-semibold">Quẻ xăm (Cát / Bình / Tiểu Hung)</td><td class="px-3 py-1.5">5 HK</td></tr>
                <tr><td class="px-3 py-1.5 font-semibold">Quý Nhân Tương Trợ (CGC)</td><td class="px-3 py-1.5">Quý nhân: 10 HK · Người làm NV: 5 HK</td></tr>
                <tr><td class="px-3 py-1.5 font-semibold">Nhiệm vụ Chính tuyến / Phụ</td><td class="px-3 py-1.5 text-pine font-bold">100 HK + 150 HB &nbsp;/&nbsp; 50 HK + 100 HB</td></tr>
                <tr><td class="px-3 py-1.5 font-semibold">Đăng bài suy luận từ manh mối</td><td class="px-3 py-1.5">QTV chấm điểm và thưởng Hòa Kim theo từng bài</td></tr>
                <tr><td class="px-3 py-1.5 font-semibold">Xác nhận suy luận toàn vụ án</td><td class="px-3 py-1.5">5–5.9đ: 35 · 6–6.9đ: 50 · 7–7.9đ: 70 · 8–8.9đ: 100 · 9–9.9đ: 200 · 10đ: 300 HK</td></tr>
              </tbody>
            </table>
            <p class="p-3 text-[11px] text-ink-muted"><strong>Tài sản ban đầu:</strong> Tân thủ 10 HK · Nhận bổng lộc: 25% bổng lộc tháng (HB) · Bá tánh/gia quyến không chức: 120 HB · Quỹ tộc: Đại 1.500 HB, Trung 1.000 HB, Tiểu 500 HB.</p>
          </div>
          <div class="paper-card p-5 space-y-2 text-xs leading-6 text-ink/85">
            <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">Ngân hàng Gia tộc, Kiểm toán &amp; Xử phạt</div>
            <p>• <strong>Tài khoản chung gia tộc:</strong> Duy trì từ sau 30/1 (Tiểu 5.000 · Trung 7.000 · Đại 10.000 HB; miễn giảm 15–29/1). Tối đa 2 người quản lý (bắt buộc có gia chủ). Giải ngân trong 24h; vắng quá 72h được yêu cầu QTV thay thế.</p>
            <p>• <strong>Tráp lễ &amp; Địa bạ:</strong> Vật phẩm ngự ban chỉ truyền cho hậu duệ; quý lễ mua cửa hàng bán lại hệ thống <strong>70%</strong> (≤5.000 HB/tuần). Địa bạ được chuyển nhượng, không cầm cố hay cho thuê.</p>
            <p>• <strong>Kiểm toán &amp; Kết toán:</strong> Trả phiếu kiểm toán sau 48h đóng top. KDV kiểm toán cố định <strong>Thứ Hai &amp; Thứ Sáu</strong>. Quy đổi roleplay chuẩn: <strong>1 cmt = 30 HB · 1 bài role = 100 HB</strong> (trên 100 cmt +200 HB, mỗi 50 cmt tiếp +100 HB).</p>
            <p>• <strong>Xử phạt OOC/gian lận:</strong> Spam trừ 50–100% HB · Xác nhận khống thu hồi 100% + phạt 50% HB hiện có · Đạo văn / lặp câu / &gt;3 NPC tự dựng / sai chủ đề thu hồi 100% thưởng · Khai khống đóng băng cả HB &amp; HK.</p>
          </div>`;
        el.appendChild(econMore);

        const econExtra = document.createElement('div');
        econExtra.className = 'space-y-5 mt-5';
        econExtra.innerHTML = `
          <div class="grid gap-5 lg:grid-cols-2">
            <div class="paper-card p-5 space-y-2.5 text-xs leading-6 text-ink/85">
              <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">${window.PHH_IS_PHU_BAC_OPEN() ? "Phủ Bạc, Quy đổi &amp; Tiêu chuẩn hợp lệ" : "Quy đổi &amp; Tiêu chuẩn hợp lệ"}</div>
              ${window.PHH_IS_PHU_BAC_OPEN() ? `<p>• <strong>Phủ Bạc (tiền giả):</strong> Đổi <strong>một chiều từ Hòa Bạc → Phủ Bạc</strong> (không đổi ngược lại, không đổi từ Hòa Kim). Xuất hiện trong <strong>tuần 2</strong> của quốc với thời hạn nhất định; quá hạn ai đã xài tiền giả sẽ phải lãnh án. Tuyệt đối <strong>không quy đổi chéo</strong> giữa Hòa Kim và Hòa Bạc.</p>` : ''}
              <p>• <strong>Quà tặng tân thủ:</strong> Mỗi người chơi nhận <strong>10 Hòa Kim</strong> ngay sau khi đăng ký OC. Giao dịch P2P bắt buộc có đoạn roleplay dẫn dắt hợp lý.</p>
              <p>• <strong>Tiêu chuẩn comment &amp; bài role hợp lệ:</strong> Comment đúng vai, không <code>#lề</code>/spam, tối thiểu <strong>50 chữ</strong> (5 dòng điện thoại / 3 dòng máy tính). Bài role đủ <em>Thời gian, Địa điểm, Đồng diễn, Ký chức</em> và tối thiểu <strong>10 dòng</strong>.</p>
              <p>• <strong>Xử phạt mạch diễn:</strong> Giáng phạt phẩm cấp làm giảm/mất bổng lộc định kỳ (cả HB &amp; HK). Dính án/điều tra bị phong tỏa tạm thời; kết tội nặng/diệt môn/đày ải bị tịch thu vào Ngân khố Hoàng thất (<strong>chỉ phong tỏa Hòa Bạc</strong>).</p>
            </div>
            <div class="paper-card p-5 space-y-2.5 text-xs leading-6 text-ink/85">
              <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">TNHT Cá nhân &amp; TNHT Gia tộc (Quyền thao tác)</div>
              <p class="text-[11px] italic text-seal">Mọi thao tác trên hệ thống không được dùng làm bằng chứng hoặc vật chứng buộc tội trong mạch diễn.</p>
              <p>• <strong>TNHT Cá nhân:</strong> Hiển thị riêng tư gồm <em>Hòa Bạc – Hòa Kim, Điểm bảo hộ (tự vệ + cá nhân), Điểm công kích, Công đức, Tuyến</em>. Hiển thị công khai: <em>Mảng chính</em>. Công đức cá nhân không chuyển giao; điểm công kích chỉ chuyển cho người cùng phe sát thủ/thích khách.</p>
              <p>• <strong>Chuyển giao lực lượng (Trường Canh Lệnh):</strong> <strong>Tử sĩ</strong> (khóa chuyển giao) · <strong>Ám vệ / Thị vệ</strong> (chuyển giao cho OC khác, chuyển điểm tự vệ) · <strong>Hộ vệ</strong> (chuyển giao cho địa điểm khác, phải điền địa điểm khi mua) · <strong>Gia đinh</strong> (khóa chuyển giao địa điểm). Có thể thu hồi theo yêu cầu người chuyển giao.</p>
              <p>• <strong>TNHT Gia tộc:</strong> Chỉ tộc nhân thấy <em>Hòa Bạc &amp; lịch sử, Điểm bảo hộ địa điểm, Công đức</em>. <strong>Tráp lễ công quỹ</strong> chỉ gửi tặng qua role hợp thức hóa (gửi đơn phương không tình tiết bị QTV thu hồi, không hoàn trả). <strong>Lực lượng bảo hộ gia tộc:</strong> Tử sĩ/Ám vệ/Thị vệ chưa nhận chủ = vô hiệu; chỉ <strong>gia chủ &amp; chủ mẫu</strong> mới được phân phối nhận chủ OC hoặc điều Hộ vệ sang địa điểm khác.</p>
            </div>
          </div>
        `;
        el.appendChild(econExtra);
      } else if (sub === 'defense') {
        const TVCN_ROLES = [
          ['Bách tính, thường dân', 10], ['Công tử nhà thường dân (phú hộ)', 12], ['Tiểu thư nhà thường dân (phú hộ)', 11],
          ['Cung nữ', 10], ['Thư sinh, văn nhân', 12], ['Tiểu thư thế gia – quan gia (văn)', 8],
          ['Công tử thế gia – quan gia (văn)', 16], ['Tiểu thư thế gia – quan gia (võ)', 11], ['Công tử thế gia – quan gia (võ)', 23],
          ['Quan viên', 16], ['Võ sinh', 20], ['Hậu duệ hoàng thất (nam tử)', 25], ['Thị vệ, hộ vệ', 20],
          ['Hoàng tử', 25], ['Công chúa', 8], ['Thái tử', 30], ['Hoàng hậu', 12], ['Võ tướng', 35], ['Võ tướng tinh nhuệ', 40]
        ];
        const BHDD_PLACES = [
          ['Rời phủ / Thường dân', 0], ['Phú hộ (10 GĐ)', 30], ['Đại phú hộ (20 GĐ, 1 HV)', 65],
          ['Phủ quan ≤ Thất phẩm (4 GĐ, 1 HV)', 17], ['Phủ quan Tứ – Lục phẩm (5 GĐ, 2 HV, 1 TV)', 33],
          ['Phủ quan Tam phẩm (6 GĐ, 4 HV, 3 TV)', 62], ['Phủ quan Nhị phẩm (8 GĐ, 6 HV, 6 TV)', 102],
          ['Phủ quan Nhất phẩm (10 GĐ, 10 HV, 12 TV)', 176],
          ['Huyện nam (10 GĐ, 2 HV, 1 TV, 30 Túc vệ)', 54], ['Huyện tử (15 GĐ, 4 HV, 2 TV, 50 Túc vệ)', 91],
          ['Huyện bá (20 GĐ, 6 HV, 4 TV, 80 Túc vệ)', 138], ['Huyện hầu (30 GĐ, 10 HV, 8 TV, 150 Túc vệ)', 234],
          ['Quận công (40 GĐ, 15 HV, 12 TV, 250 Túc vệ)', 341], ['Phủ Quốc công (15 GĐ, 20 HV, 30 TV, 400 Túc vệ)', 465],
          ['Phủ Quận vương (20 GĐ, 40 HV, 60 TV, 600 Túc vệ)', 860], ['Phủ Thân vương (25 GĐ, 50 HV, 80 TV, 800 Túc vệ)', 1125],
          ['Huyện chúa (3 GĐ, 2 HV, 1 TV, 60 Túc vệ)', 39], ['Quận chúa (5 GĐ, 4 HV, 2 TV, 100 Túc vệ)', 71],
          ['Công chúa (8 GĐ, 8 HV, 5 TV, 200 Túc vệ)', 144], ['Trưởng công chúa (12 GĐ, 12 HV, 8 TV, 300 Túc vệ)', 220],
          ['Đại trưởng công chúa (15 GĐ, 18 HV, 12 TV, 400 Túc vệ)', 311]
        ];
        el.innerHTML = `
          <div class="grid gap-6 lg:grid-cols-12 items-start">
            <div class="lg:col-span-7 paper-card p-5 space-y-4" data-phh-admin-calc="mech-defense">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h4 class="font-serif-title text-lg font-bold text-ink">Máy tính ĐBH (Trường Canh Lệnh) &amp; ĐCK (Đoạn Huyền Cục)</h4>
                <span class="border border-silk-gold/50 bg-[#ebe3d2] px-2 py-0.5 text-[10px] font-semibold text-pine-deep uppercase tracking-wider">QTV</span>
              </div>
              <div class="phh-calc-lock"><span class="inline-flex items-center gap-1.5 font-medium"><i data-lucide="lock" class="w-3.5 h-3.5 text-seal"></i>Công cụ tính toán chỉ dành cho Quản trị viên</span><button type="button" data-tab-trigger="admin" class="phh-calc-lock-btn">Đăng nhập QTV</button></div>
              <div class="phh-calc-body space-y-4">
              <div class="text-[11px] font-semibold text-seal">ĐBH = TVCN + BHCN + (BHDD ÷ X)</div>
              <div class="grid gap-3 sm:grid-cols-3 text-xs">
                <label class="space-y-1 sm:col-span-2"><span class="font-semibold">Thân phận cá nhân (TVCN)</span>
                  <select id="dtv-role" class="w-full border border-ink/25 bg-[#eae1cf] text-ink px-2.5 py-1.5">${TVCN_ROLES.map(r => `<option value="${r[1]}">${r[0]} (${r[1]}đ)</option>`).join('')}</select>
                </label>
                <label class="space-y-1"><span class="font-semibold">Xê dịch (±3)</span>
                  <input id="dtv-mod" type="number" min="-3" max="3" value="0" class="w-full border border-ink/25 bg-[#eae1cf] text-ink px-2.5 py-1.5" />
                </label>
                <label class="space-y-1 sm:col-span-2"><span class="font-semibold">Địa điểm cư trú (BHDD · 21 loại phủ trạch)</span>
                  <select id="dtv-place" class="w-full border border-ink/25 bg-[#eae1cf] text-ink px-2.5 py-1.5">${BHDD_PLACES.map(p => `<option value="${p[1]}">${p[0]} (+${p[1]}đ)</option>`).join('')}</select>
                </label>
                <label class="space-y-1"><span class="font-semibold">Số mục tiêu (X = 1–2)</span>
                  <select id="dtv-targets" class="w-full border border-ink/25 bg-[#eae1cf] text-ink px-2.5 py-1.5"><option value="1">1 người (BHDD nguyên)</option><option value="2">2 người (BHDD ÷ 2)</option></select>
                </label>
              </div>
              <div class="space-y-1">
                <div class="text-[11px] font-semibold text-pine uppercase tracking-wider">Trường Canh Lệnh (bảo hộ)</div>
                <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                  <label class="bg-paper p-2 border border-ink/10 text-center">Tử sĩ<br/><span class="text-[10px] text-ink-muted">+20 BHCN</span><input id="dtv-ts" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                  <label class="bg-paper p-2 border border-ink/10 text-center">Ám vệ<br/><span class="text-[10px] text-ink-muted">+12 BHCN</span><input id="dtv-av" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                  <label class="bg-paper p-2 border border-ink/10 text-center">Thị vệ<br/><span class="text-[10px] text-ink-muted">+8 BHCN</span><input id="dtv-tv" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                  <label class="bg-paper p-2 border border-ink/10 text-center">Hộ vệ<br/><span class="text-[10px] text-ink-muted">+5 BHDD</span><input id="dtv-hv" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                  <label class="bg-paper p-2 border border-ink/10 text-center">Gia đinh<br/><span class="text-[10px] text-ink-muted">+3 BHDD</span><input id="dtv-gd" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                </div>
              </div>
              <div class="space-y-1 border-t border-ink/10 pt-3">
                <div class="text-[11px] font-semibold text-seal uppercase tracking-wider">Đoạn Huyền Cục (sát thủ · 6 cấp, chỉ cá nhân thanh toán)</div>
                <div class="grid grid-cols-2 sm:grid-cols-6 gap-2 text-xs">
                  <label class="bg-[#e5d8c0] p-2 border border-seal/20 text-center">Phổ thông<br/><span class="text-[10px] text-seal">20 ĐCK</span><input id="atk-1" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                  <label class="bg-[#e5d8c0] p-2 border border-seal/20 text-center">Huấn luyện<br/><span class="text-[10px] text-seal">35 ĐCK</span><input id="atk-2" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                  <label class="bg-[#e5d8c0] p-2 border border-seal/20 text-center">Tinh nhuệ<br/><span class="text-[10px] text-seal">55 ĐCK</span><input id="atk-3" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                  <label class="bg-[#e5d8c0] p-2 border border-seal/20 text-center">Hàng đầu<br/><span class="text-[10px] text-seal">80 ĐCK</span><input id="atk-4" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                  <label class="bg-[#e5d8c0] p-2 border border-seal/20 text-center">Thủ lĩnh<br/><span class="text-[10px] text-seal">110 ĐCK</span><input id="atk-5" type="number" min="0" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                  <label class="bg-[#e5d4c0] p-2 border border-seal/40 text-center font-semibold">Ám tử HC<br/><span class="text-[10px] text-seal">145 ĐCK (≤1)</span><input id="atk-6" type="number" min="0" max="1" value="0" class="mt-1 w-full border border-ink/25 px-1 py-0.5 text-center" /></label>
                </div>
              </div>
              <div id="dtv-result" class="bg-pine-deep border border-silk-gold/35 p-4 text-ink-light text-xs"></div>
              </div>
            </div>
            <div class="lg:col-span-5 space-y-4">
              <div class="paper-card overflow-x-auto">
                <div class="bg-pine px-4 py-2.5 text-silk-light text-xs font-bold uppercase tracking-wider">Phân định kết quả (Δ = ĐCK − ĐBH)</div>
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-paper text-ink-muted"><tr><th class="px-3 py-2 border-b border-ink/15">Mức Δ</th><th class="px-3 py-2 border-b border-ink/15">Thương tích</th><th class="px-3 py-2 border-b border-ink/15">Điều tra</th></tr></thead>
                  <tbody class="divide-y divide-ink/10">
                    <tr><td class="px-3 py-1.5 font-bold text-pine">Δ &lt; -30</td><td class="px-3 py-1.5">An toàn, thích khách tử trận</td><td class="px-3 py-1.5">Bắt ≤2 · 50% đủ kết tội</td></tr>
                    <tr><td class="px-3 py-1.5 font-bold text-pine">-29 → -20</td><td class="px-3 py-1.5">An toàn, thương nặng</td><td class="px-3 py-1.5">Bắt ≤1 · 25% đề phòng</td></tr>
                    <tr><td class="px-3 py-1.5 font-semibold">-19 → -1</td><td class="px-3 py-1.5">An toàn, thương nhẹ</td><td class="px-3 py-1.5">Không lộ đầu mối</td></tr>
                    <tr><td class="px-3 py-1.5 font-semibold">Δ = 0</td><td class="px-3 py-1.5">Giằng co / bất thành</td><td class="px-3 py-1.5">Không lộ đầu mối</td></tr>
                    <tr><td class="px-3 py-1.5 font-semibold text-[#6e4d23]">1 → 9</td><td class="px-3 py-1.5">Thương nhẹ (−5 TVCN)</td><td class="px-3 py-1.5">Không lộ đầu mối</td></tr>
                    <tr><td class="px-3 py-1.5 font-semibold text-[#6e4d23]">10 → 19</td><td class="px-3 py-1.5">Thương nặng (−10 TVCN)</td><td class="px-3 py-1.5">Không lộ đầu mối</td></tr>
                    <tr><td class="px-3 py-1.5 font-bold text-seal">20 → 29</td><td class="px-3 py-1.5">Trọng thương (−15 TVCN)</td><td class="px-3 py-1.5">Không lộ đầu mối</td></tr>
                    <tr><td class="px-3 py-1.5 font-bold text-seal">Δ &gt; 30</td><td class="px-3 py-1.5">Có khả năng bị sát hại</td><td class="px-3 py-1.5">Cần QTV xác nhận</td></tr>
                  </tbody>
                </table>
                <p class="p-3 text-[11px] text-ink-muted">1 lượt/tuần, tối đa 2 mục tiêu tại 1 địa điểm. Báo trước ≥24h (không role), công bố kết quả ≤12h. Ám tử Huyền Cục chỉ dùng cho hoàng thất hoặc tước Công trở lên. Ám sát hoàng thân: Δ ≤ -20 đủ quy tội mưu đại nghịch.</p>
              </div>
              <div class="paper-card p-4 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div class="text-xs font-bold text-ink uppercase tracking-wider">Mẫu đăng ký đặt lệnh (gửi Kinh Trung)</div>
                  <button type="button" id="atk-tpl-copy" class="bg-pine text-silk-light px-2.5 py-1 text-[11px] font-semibold hover:bg-pine-deep">Sao chép</button>
                </div>
                <pre id="atk-tpl-preview" class="bg-paper border border-ink/15 p-3 text-[11px] leading-5 text-ink whitespace-pre-wrap font-mono"></pre>
              </div>
            </div>
          </div>`;
        const calcDtv = () => {
          const val = id => Number(document.getElementById(id).value) || 0;
          const x = val('dtv-targets') || 1;
          const tvcn = val('dtv-role') + val('dtv-mod');
          const bhcn = val('dtv-ts')*20 + val('dtv-av')*12 + val('dtv-tv')*8;
          const bhddExtra = val('dtv-hv')*5 + val('dtv-gd')*3;
          const bhddTotal = val('dtv-place') + bhddExtra;
          const bhddEff = Math.round((bhddTotal / x) * 10) / 10;
          const dbh = Math.round((tvcn + bhcn + bhddEff) * 10) / 10;
          const a1=val('atk-1'), a2=val('atk-2'), a3=val('atk-3'), a4=val('atk-4'), a5=val('atk-5'), a6=Math.min(1, val('atk-6'));
          const dck = a1*20 + a2*35 + a3*55 + a4*80 + a5*110 + a6*145;
          const costHK = a1*30 + a2*55 + a3*95 + a4*145 + a5*210 + a6*320;
          const costHB = a1*200 + a2*300 + a3*500 + a4*700 + a5*1000 + a6*1500;
          const delta = Math.round((dck - dbh) * 10) / 10;
          const verdict = delta < -30 ? 'An toàn · bắt ≤2 sát thủ (50% manh mối kết tội)'
            : delta <= -20 ? 'An toàn · thương nặng (25% manh mối đề phòng)'
            : delta < 0 ? 'An toàn · thích khách thương nhẹ'
            : delta === 0 ? 'Giằng co / đột nhập bất thành'
            : delta <= 9 ? 'Thương nhẹ (−5 TVCN)'
            : delta <= 19 ? 'Thương nặng (−10 TVCN)'
            : delta <= 29 ? 'Trọng thương (−15 TVCN)'
            : 'Có khả năng bị sát hại (cần QTV xác nhận)';
          document.getElementById('dtv-result').innerHTML = `
            <div class="flex flex-wrap justify-between gap-3">
              <div><div class="text-silk-gold text-[10px] uppercase">Tổng ĐBH</div><div class="text-xl font-bold">${dbh.toLocaleString('vi-VN')}</div><div class="text-[11px] text-ink-mist">TVCN ${tvcn} + BHCN ${bhcn} + (BHDD ${bhddTotal}÷${x}=${bhddEff})</div></div>
              <div><div class="text-silk-gold text-[10px] uppercase">Tổng ĐCK</div><div class="text-xl font-bold">${dck.toLocaleString('vi-VN')}</div><div class="text-[11px] text-ink-mist">${costHK} HK + ${costHB.toLocaleString('vi-VN')} HB</div></div>
              <div><div class="text-silk-gold text-[10px] uppercase">Chênh lệch Δ</div><div class="text-xl font-bold ${delta > 0 ? 'text-[#e8c5a8]' : 'text-[#c2d1bc]'}">${delta > 0 ? '+' : ''}${delta}</div></div>
            </div>
            <div class="mt-2 pt-2 border-t border-silk-gold/25 text-silk-light font-semibold">${verdict}</div>`;
          const forceLines = [
            a6 ? `- ${a6} Ám tử Huyền Cục (Thủ tịch)` : '',
            a5 ? `- ${a5} Thủ lĩnh sát thủ` : '',
            a4 ? `- ${a4} Sát thủ hàng đầu` : '',
            a3 ? `- ${a3} Sát thủ tinh nhuệ` : '',
            a2 ? `- ${a2} Sát thủ được huấn luyện` : '',
            a1 ? `- ${a1} Thích khách phổ thông` : '',
          ].filter(Boolean).join('\n') || '- (Chưa chọn sát thủ)';
          document.getElementById('atk-tpl-preview').textContent = `Đối tượng: [Tên OC mục tiêu]\nNgười đặt lệnh: [Tên OC]\nTính hợp lý từ mạch diễn: [Link/lý do]\nNhân lực:\n${forceLines}\nTổng điểm công kích: ${dck} (Chi phí: ${costHK} HK + ${costHB.toLocaleString('vi-VN')} HB)\nThời gian hành động: [Cách tối thiểu 24 giờ]\nĐịa điểm hành động: [1 địa điểm duy nhất]\nNếu không có đối tượng/nhầm lẫn: [Vẫn hành động / Rút lui]`;
        };
        el.querySelectorAll('select, input').forEach(i => i.addEventListener('input', calcDtv));
        document.getElementById('atk-tpl-copy').addEventListener('click', (ev) => {
          const txt = document.getElementById('atk-tpl-preview').textContent;
          const btn = ev.currentTarget;
          const done = () => { const o = btn.textContent; btn.textContent = 'Đã sao chép ✓'; setTimeout(() => btn.textContent = o, 1400); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(() => { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); });
          else { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); done(); }
        });
        calcDtv();
      }
    }



    // ==================== HERO INTERACTIONS ====================
    const heroScrollToChapters = () => {
      const el = document.getElementById('chapters-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const heroEnterBtn = document.getElementById('hero-enter-btn');
    if (heroEnterBtn) heroEnterBtn.addEventListener('click', heroScrollToChapters);
    const heroChaptersBtn = document.getElementById('hero-chapters-btn');
    if (heroChaptersBtn) heroChaptersBtn.addEventListener('click', heroScrollToChapters);
    document.querySelectorAll('[data-hero-ch]').forEach(btn => {
      btn.addEventListener('click', () => openChapter(CHAPTERS[Number(btn.dataset.heroCh)]));
    });


    // ==================== TÀNG KINH CÁC (9 TÀI LIỆU GỐC TỪ GÓI LOVABLE) ====================
    // The list is here; the text of every document is in ref-docs.json, fetched when the library is opened.
    const REF_DOCS = [
      {"slug": "quy-dinh-chung", "title": "Giới thiệu & Quy định chung", "group": "Khởi đầu", "tab": "rules"},
      {"slug": "huong-dan-choi", "title": "Cơ chế vận hành & Hướng dẫn cách chơi", "group": "Khởi đầu", "tab": "mechanics"},
      {"slug": "mau-ghi-danh", "title": "Mẫu ghi danh, báo danh & xuất nhập cung", "group": "Khởi đầu", "tab": "account"},
      {"slug": "pham-vi", "title": "Phẩm Vị", "group": "Hậu cung", "tab": "harem"},
      {"slug": "cung-quy", "title": "Cung Quy", "group": "Hậu cung", "tab": "harem"},
      {"slug": "luc-cuc-cung-nhan", "title": "Lục Cục – Cung Nhân", "group": "Hậu cung", "tab": "harem"},
      {"slug": "bong-loc-hau-cung", "title": "Bổng lộc hậu cung", "group": "Hậu cung", "tab": "harem"},
      {"slug": "thiet-trieu", "title": "Thiết Triều & Y quan", "group": "Quan chế", "tab": "court"},
      {"slug": "hanh-le-quan-vien", "title": "Hành lễ triều bái của quan viên", "group": "Quan chế", "tab": "court"},
      {"slug": "he-thong-quan-che", "title": "Hệ thống quan chế (cơ quan & chức quan)", "group": "Quan chế", "tab": "court"},
      {"slug": "bong-loc-quan-vien", "title": "Bổng lộc quan viên bản triều", "group": "Quan chế", "tab": "court"},
      {"slug": "nhap-si", "title": "Nhập Sĩ", "group": "Quan chế", "tab": "court"},
      {"slug": "tuoc-phong-tan-chuc", "title": "Tước Phong - Tản Chức", "group": "Quan chế", "tab": "court"},
      {"slug": "si-hoan-cham-quy", "title": "Sĩ Hoạn Châm Quy", "group": "Quan chế", "tab": "court"},
      {"slug": "quy-che-hanh-le-tong-that", "title": "Quy chế Tông thất & Tước phong", "group": "Hoàng thất & Gia tộc", "tab": "dynasty"},
      {"slug": "hanh-le-tong-that", "title": "Hành lễ của Tông thất", "group": "Hoàng thất & Gia tộc", "tab": "dynasty"},
      {"slug": "hau-vien-dong-cung", "title": "Hậu viện & Đông cung", "group": "Hoàng thất & Gia tộc", "tab": "dynasty"},
      {"slug": "bong-loc-hoang-that", "title": "Bổng lộc Hoàng thất", "group": "Hoàng thất & Gia tộc", "tab": "dynasty"},
      {"slug": "phan-loai-kich-ban-gia-toc", "title": "Phân loại & Kịch bản Gia tộc", "group": "Hoàng thất & Gia tộc", "tab": "dynasty"},
      {"slug": "quy-dinh-hon-le-hon-thu", "title": "Quy định Hôn lễ & Hôn thư", "group": "Hoàng thất & Gia tộc", "tab": "dynasty"},
      {"slug": "he-thong-tien-te", "title": "Tiền tệ, Kết toán & Ngân hàng gia tộc", "group": "Cơ chế & Pháp điển", "tab": "mechanics"},
      {"slug": "mat-vong-lenh", "title": "Mật Vọng Lệnh: điều tra, tin đồn & suy luận", "group": "Cơ chế & Pháp điển", "tab": "matvong"},
      {"slug": "am-ve-tay-sai-combat", "title": "Minh Tranh Ám Đấu (ĐBH, Trường Canh Lệnh & Đoạn Huyền Cục)", "group": "Cơ chế & Pháp điển", "tab": "minhtranh"},
      {"slug": "chinh-giac-cung", "title": "Chính Giác Cung: cầu phúc, lễ tế & xin xăm", "group": "Cơ chế & Pháp điển", "tab": "chinhgiac"},
      {"slug": "kinh-thuong", "title": "Kinh Thương (Quy chế & Thương hộ)", "group": "Cơ chế & Pháp điển", "tab": "kinhthuong"},
      {"slug": "quoc-trieu-thong-dien", "title": "Quốc triều thông điển (Đại Luật Điển)", "group": "Cơ chế & Pháp điển", "tab": "rules"},
      {"slug": "dia-do-hoang-thanh", "title": "Hoàng thành: Ngoại đình & Nội đình", "group": "Địa đồ", "tab": "map"},
      {"slug": "dia-do-kinh-thanh", "title": "Kinh thành Trường An", "group": "Địa đồ", "tab": "map"},
      {"slug": "dia-do-hai-phu", "title": "Hai phủ Trường Tín & Trường Ninh", "group": "Địa đồ", "tab": "map"}
    ];
    let refDocsLoading = null;
    function loadRefDocs() {
      if (!refDocsLoading) {
        refDocsLoading = fetch('/phh/ref-docs.json').then(res => {
          if (!res.ok) throw new Error('ref-docs ' + res.status);
          return res.json();
        }).then(texts => {
          REF_DOCS.forEach(d => {
            d.blocks = texts[d.slug] || [];
            d.plain = extractRefPlain(d);
          });
          renderRefDocList();
        }).catch(err => {
          console.error(err);
          refDocsLoading = null;
          const viewer = document.getElementById('ref-doc-viewer');
          if (!viewer) return;
          viewer.innerHTML = '<p class="text-sm text-ink">Chưa tải được tài liệu. Kiểm tra mạng rồi thử lại.</p><button type="button" id="ref-retry" class="border border-pine/30 bg-pine/10 px-3 py-1.5 text-sm font-semibold text-pine">Tải lại</button>';
          document.getElementById('ref-retry').addEventListener('click', loadRefDocs);
        });
      }
      return refDocsLoading;
    }
    let currentRefGroup = 'all';
    let activeRefSlug = REF_DOCS[0] ? REF_DOCS[0].slug : null;

    function escRef(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function renderRefRuns(runs, isHeader = false) {
      if (!Array.isArray(runs)) return '';
      const boldCls = isHeader ? 'font-semibold text-ink-light' : 'font-semibold text-ink';
      return runs.map(r => {
        if (typeof r === 'string') return escRef(r);
        if (r && typeof r === 'object' && r.b != null) return `<strong class="${boldCls}">${escRef(r.b)}</strong>`;
        return '';
      }).join('');
    }

    function extractRefPlain(doc) {
      const parts = [doc.title, doc.group];
      for (const b of (doc.blocks || [])) {
        if (b.t === 'h') parts.push(b.x || '');
        else if (b.t === 'p') parts.push((b.r || []).map(r => typeof r === 'string' ? r : (r && r.b) || '').join(''));
        else if (b.t === 'l') (b.i || []).forEach(it => parts.push(it.map(r => typeof r === 'string' ? r : (r && r.b) || '').join('')));
        else if (b.t === 'tb') b.rows.forEach(row => row.forEach(cell => cell.p.forEach(p => parts.push(p.map(r => typeof r === 'string' ? r : r.b).join('')))));
      }
      return parts.join(' ').toLowerCase();
    }

    function renderRefDocViewer(slug) {
      const viewer = document.getElementById('ref-doc-viewer');
      const doc = REF_DOCS.find(d => d.slug === slug);
      if (!viewer || !doc) return;
      activeRefSlug = doc.slug;
      if (!doc.blocks) {
        viewer.innerHTML = '<p class="text-sm text-ink-muted">Đang mở tài liệu…</p>';
        if (!document.getElementById('tab-guide').classList.contains('hidden')) loadRefDocs();
        return;
      }
      const html = (doc.blocks || []).map(b => {
        if (b.t === 'h') {
          if (b.l === 1) return `<h4 class="pt-4 font-serif-title text-lg font-bold text-pine border-b border-silk-dim/40 pb-1">${escRef(b.x)}</h4>`;
          if (b.l === 2) return `<h5 class="pt-3 font-serif-title text-base font-bold text-ink">${escRef(b.x)}</h5>`;
          return `<h6 class="pt-2 text-sm font-semibold text-seal">${escRef(b.x)}</h6>`;
        }
        if (b.t === 'p') {
          return `<p class="text-sm leading-7 text-ink/90">${renderRefRuns(b.r)}</p>`;
        }
        if (b.t === 'l') {
          const tag = b.o ? 'ol' : 'ul';
          const cls = b.o ? 'list-decimal pl-5 space-y-1.5 text-sm leading-7 text-ink/90' : 'list-disc pl-5 space-y-1.5 text-sm leading-7 text-ink/90';
          const startAttr = b.o && b.s ? ` start="${Number(b.s)}"` : '';
          return `<${tag} class="${cls}"${startAttr}>${(b.i || []).map(it => `<li>${renderRefRuns(it)}</li>`).join('')}</${tag}>`;
        }
        if (b.t === 'tb') {
          const rows = b.rows || [];
          if (!rows.length) return '';
          const bodyRows = rows.map((row, ri) => `<tr class="${ri === 0 ? 'bg-pine text-ink-light font-semibold' : (ri % 2 ? 'bg-paper-light' : 'bg-paper/60')}">${row.map(cell => {
            const cellHtml = (cell.p || []).map(p => renderRefRuns(p, ri === 0)).join('<br>');
            const cellCls = ri === 0 ? 'px-3 py-2 text-left text-xs font-semibold text-ink-light border border-silk-gold/30' : 'px-3 py-2 text-xs leading-relaxed text-ink border border-ink/10 align-top';
            return `<${ri === 0 ? 'th' : 'td'}${cell.cs ? ` colspan="${cell.cs}"` : ''} class="${cellCls}">${cellHtml || '&nbsp;'}</${ri === 0 ? 'th' : 'td'}>`;
          }).join('')}</tr>`).join('');
          return `<div class="overflow-x-auto my-3 border border-ink/15"><table class="w-full border-collapse">${bodyRows}</table></div>`;
        }
        return '';
      }).join('');

      viewer.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3">
          <div>
            <span class="inline-block bg-pine/10 border border-pine/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-pine">${escRef(doc.group)}</span>
            <h4 class="mt-1.5 font-serif-title text-2xl font-bold text-ink">${escRef(doc.title)}</h4>
          </div>
          <button type="button" id="ref-jump-tab-btn" class="border border-pine/30 bg-pine/10 px-2.5 py-1 text-[11px] font-semibold text-pine hover:bg-pine hover:text-ink-light transition">Tới mục tóm tắt →</button>
        </div>
        <div class="space-y-2.5">${html}</div>
      `;
      document.getElementById('ref-jump-tab-btn')?.addEventListener('click', () => {
        const target = doc.tab;
        if (target) switchTab(target);
      });
      viewer.scrollTop = 0;
    }

    function renderRefDocList() {
      const list = document.getElementById('ref-doc-list');
      const q = (document.getElementById('ref-search')?.value || '').trim().toLowerCase();
      if (!list) return;
      const filtered = REF_DOCS.filter(d => {
        const grpOk = currentRefGroup === 'all' || d.group === currentRefGroup;
        const qOk = !q || (d.plain || d.title.toLowerCase()).includes(q);
        return grpOk && qOk;
      });
      if (!filtered.length) {
        list.innerHTML = `<div class="bg-paper border border-ink/15 p-4 text-sm text-ink-muted">Không tìm thấy tài liệu phù hợp.</div>`;
        return;
      }
      if (!filtered.some(d => d.slug === activeRefSlug)) activeRefSlug = filtered[0].slug;
      list.innerHTML = filtered.map(d => {
        const active = d.slug === activeRefSlug;
        return `<button type="button" data-ref-slug="${d.slug}" class="w-full text-left p-3.5 border transition ${active ? 'bg-silk-gold text-pine-deep border-silk-gold shadow-md' : 'bg-pine-deep/75 text-ink-light border-silk-gold/25 hover:border-silk-gold'}">
          <div class="text-[10px] uppercase tracking-wider ${active ? 'text-pine-deep font-semibold' : 'text-silk-gold'}">${escRef(d.group)}</div>
          <div class="mt-1 font-serif-title text-sm font-bold">${escRef(d.title)}</div>
        </button>`;
      }).join('');
      list.querySelectorAll('[data-ref-slug]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeRefSlug = btn.dataset.refSlug;
          renderRefDocList();
          renderRefDocViewer(activeRefSlug);
        });
      });
      renderRefDocViewer(activeRefSlug);
    }

    document.getElementById('ref-search')?.addEventListener('input', renderRefDocList);
    document.querySelectorAll('.ref-group-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        currentRefGroup = pill.dataset.refGroup;
        document.querySelectorAll('.ref-group-pill').forEach(p => {
          const active = p === pill;
          p.classList.toggle('bg-silk-gold', active);
          p.classList.toggle('text-pine-deep', active);
          p.classList.toggle('border-silk-gold', active);
          p.classList.toggle('font-semibold', active);
          p.classList.toggle('bg-pine-mid/60', !active);
          p.classList.toggle('text-ink-mist', !active);
          p.classList.toggle('border-silk-gold/30', !active);
          p.classList.toggle('font-medium', !active);
        });
        renderRefDocList();
      });
    });


    // ==================== KINH THÀNH TRƯỜNG AN (TỪ [PHH] TỔNG HỢP TÀI LIỆU) ====================
    const CAPITAL_PLACES = [
      {
        id: 'tuong-hoai', zone: 'Huyện · Tây Bắc kinh thành', name: 'Huyện Tương Hoài',
        desc: 'Nằm ở phía Tây Bắc kinh thành, tiếp giáp sông Nguyệt Hà, là đầu mối giao thương thủy bộ quan trọng bậc nhất. Dọc bờ sông là bến cảng, bến thuyền và kho hàng quy mô lớn đón thuyền buôn từ khắp nơi.',
        subs: ['Chính Giác cung: Bảo sát tiền triều mở cửa cho trăm họ đảnh lễ, xin xăm.', 'Bách Hý lâu: Tổ chức tạp kỹ, ảo thuật, múa rối, xiếc, kịch và tiết mục dân gian.']
      },
      {
        id: 'ngu-luong', zone: 'Huyện · Đông Bắc kinh thành', name: 'Huyện Ngu Lương',
        desc: 'Nổi danh bởi sự phồn hoa tinh xảo, tập trung thương hội lâu đời và cửa hiệu cung cấp tơ lụa, gấm vóc, ngọc khí, châu báu, hương liệu, trà phẩm, đồ cổ và thư họa. Là nơi lui tới thường xuyên của thế gia đại tộc và phú thương.',
        subs: ['Kính Hoa đài: Hoa viên từ thời Phủ Hách, mỗi độ xuân tổ chức hội thưởng hoa.', 'Ngọc Khuê các: Nơi trưng bày và đấu giá ngọc khí, cổ vật, thư họa quý hiếm.']
      },
      {
        id: 'tu-khe', zone: 'Huyện · Phía Nam kinh thành', name: 'Huyện Từ Khê',
        desc: 'Nhịp sống yên bình với nhiều học quán, thư viện, y quán, hiệu thuốc và phố nghề thủ công. Thu hút đông đảo sĩ tử khắp nơi tìm về cầu học, ôn luyện chờ ngày ứng thí.',
        subs: ['Tụ Hiền viên (Thanh Đàm các, Hương Vấn trai, Kỳ viện): Hai tháng một lần mở hội thi thơ, bình họa, đấu cờ.', 'Hiến Khoa viện: Học viện tư thục luyện kinh sử, sách luận, dùng chung thư viện với Tụ Hiền viên.']
      },
      {
        id: 'vinh-xuong', zone: 'Huyện · Tây Nam kinh thành', name: 'Huyện Vĩnh Xương',
        desc: 'Trung tâm sản xuất thủ công và buôn bán dân sinh: xưởng mộc, lò rèn, lò gốm, tiệm may cùng khu dân cư lâu đời, khách điếm bình dân và hàng quán phục vụ lao động.',
        subs: ['Khu dân cư Bách Công: Tập trung nghệ nhân tay nghề cao chế tác gốm sứ, kim khí, giấy mực, sơn mài.', 'Giáo Phường ty: Đào tạo vũ công chính quy phục vụ yến tiệc, đại điển hoàng thất và quý tộc.']
      },
      {
        id: 'cho-dong', zone: 'Hệ thống chợ · Xa xỉ phẩm', name: 'Chợ Đông',
        desc: 'Khu thương thị lớn và sầm uất bậc nhất, ưu tiên thương hiệu lớn, cửa hiệu lâu đời kinh doanh tơ lụa, trang sức, son phấn, hương liệu, trà phẩm và đồ ngọc quý hiếm.',
        subs: ['Giờ mở cửa: Tảo 7 giờ – Dạ 19 giờ.', 'Chịu sự quản lý của triều đình về quầy hiệu, nguồn gốc, giá cả và chất lượng hàng hóa.']
      },
      {
        id: 'cho-tay', zone: 'Hệ thống chợ · Dân sinh', name: 'Chợ Tây',
        desc: 'Phục vụ nhu cầu sinh hoạt thường nhật của bách tính: lương thực, rau củ, thịt cá, vải vóc, dược liệu, nông cụ, quán ăn và sạp hàng nhỏ tấp nập.',
        subs: ['Giờ mở cửa: Tảo 5 giờ – Dạ 22 giờ.', 'Tiếp nhận cả cửa hiệu cố định lẫn quầy hàng nhỏ lẻ phục vụ đông đảo tầng lớp dân chúng.']
      },
      {
        id: 'nguyet-ha', zone: 'Sông · Chảy từ Tây sang Đông', name: 'Sông Nguyệt Hà',
        desc: 'Khởi nguồn từ ngoại ô phía Tây, men theo chân thành xuôi về phía Đông. Đằng sau vẻ thơ mộng hàng liễu rủ là ký ức giao tranh khốc liệt thời lưỡng triều.',
        subs: ['Lễ hội hoa đăng tháng 3 âm lịch: Ngàn ngọn hoa đăng trôi trên mặt nước tưởng nhớ người khuất.', 'Nối liền trực tiếp với bến cảng huyện Tương Hoài và thủy đạo ngoài hoàng thành.']
      },
      {
        id: 'tuhien-vien', zone: 'Danh thắng · Huyện Từ Khê', name: 'Tụ Hiền viên',
        desc: 'Nơi quy tụ hiền sĩ, văn nhân và người có học thức. Định kỳ hai tháng một lần, thế gia đứng ra tổ chức thi thơ, thưởng hoa, bình họa.',
        subs: ['Thanh Đàm các: Bình văn, luận thơ, bàn kinh sử và tranh biện học thuật.', 'Hương Vấn trai: Sưu tầm, sao chép, hiệu đính thư tịch cổ bản.', 'Kỳ viện: Nơi kỳ thủ tụ hội luận cờ vây và so tài.']
      },
      {
        id: 'ngoc-khue', zone: 'Danh thắng · Huyện Ngu Lương', name: 'Ngọc Khuê các',
        desc: 'Nơi trưng bày và đấu giá các loại ngọc khí, châu báu, cổ vật, thư họa và vật phẩm quý hiếm có lai lịch đặc biệt từ vùng đất xa xôi.',
        subs: ['Thuộc huyện Ngu Lương (Đông Bắc kinh thành).']
      },
      {
        id: 'giao-phuong', zone: 'Cơ quan · Huyện Vĩnh Xương', name: 'Giáo Phường ty',
        desc: 'Cơ quan chuyên quản lý và đào tạo vũ công chính quy phục vụ yến tiệc, lễ nghi và đại điển của hoàng thất, quý tộc.',
        subs: ['Vũ sinh được huấn luyện nghiêm ngặt về vũ đạo, lễ nghi, nhạc luật và biểu diễn.']
      }
    ];

    const CAP_PIN_COORDS = {
      'tuong-hoai':  [27.5, 22.0, '#b5904b'],
      'ngu-luong':   [73.5, 21.5, '#b5904b'],
      'ngoc-khue':   [86.0, 32.0, '#2d594a'],
      'cho-tay':     [35.5, 56.5, '#9b3a34'],
      'nguyet-ha':   [55.5, 50.0, '#3a5b59'],
      'cho-dong':    [72.5, 45.0, '#9b3a34'],
      'vinh-xuong':  [20.5, 74.5, '#b5904b'],
      'giao-phuong': [38.5, 81.0, '#2d594a'],
      'tu-khe':      [76.0, 74.0, '#b5904b'],
      'tuhien-vien': [85.0, 66.5, '#2d594a']
    };

    function renderCapPins() {
      const layer = document.getElementById('cap-pins-layer');
      if (!layer) return;
      layer.innerHTML = CAPITAL_PLACES.map(p => {
        const coord = CAP_PIN_COORDS[p.id];
        if (!coord) return '';
        const [x, y, col] = coord;
        const shortName = p.name.replace('Huyện ', '').replace('Sông ', '');
        return `<button type="button" data-cap-id="${p.id}" class="arch-pin cap-node" style="left:${x}%;top:${y}%;" aria-label="${p.name}">
          <span class="pin-dot" style="background:${col};"></span>
          <span class="pin-lbl">${shortName}</span>
        </button>`;
      }).join('');
    }
    renderCapPins();

    let capShowLabels = true;
    const capLblBtn = document.getElementById('cap-toggle-labels');
    if (capLblBtn) {
      capLblBtn.addEventListener('click', () => {
        capShowLabels = !capShowLabels;
        document.getElementById('cap-pins-layer')?.classList.toggle('hide-labels', !capShowLabels);
        capLblBtn.textContent = capShowLabels ? 'Ẩn nhãn' : 'Hiện nhãn';
        fitCapLabels();
      });
    }

    const capViewport = document.getElementById('cap-viewport');
    const capTooltip = document.getElementById('cap-tooltip');
    const capView = window.PHH_MAP_VIEW.create({
      ids: { viewport: 'cap-viewport', stage: 'cap-stage', zoomIn: 'cap-zoom-in', zoomOut: 'cap-zoom-out', reset: 'cap-zoom-reset', label: 'cap-zoom-label' },
      ratio: 4 / 3, pins: '.cap-node',
      onPan: () => capTooltip?.classList.add('hidden')
    });
    function fitCapLabels() {
      const layer = document.getElementById('cap-pins-layer');
      if (!layer) return;
      const nodes = [...layer.querySelectorAll('.cap-node')].sort((a, b) => b.classList.contains('selected') - a.classList.contains('selected'));
      window.PHH_MAP_LABELS.declutter(layer,
        nodes.map(n => ({ el: n.querySelector('.pin-lbl'), pin: n, always: n.classList.contains('selected') })),
        layer.querySelectorAll('.pin-dot'));
    }
    window.PHH_MAP_LABELS.watch(document.getElementById('cap-pins-layer'), fitCapLabels);

    if (capViewport) {
      capViewport.addEventListener('pointermove', e => {
        const pin = e.target.closest('.cap-node');
        if (!pin || !capTooltip || capViewport.classList.contains('grabbing')) { if (capTooltip) capTooltip.classList.add('hidden'); return; }
        const p = CAPITAL_PLACES.find(x => x.id === pin.dataset.capId);
        if (!p) return;
        document.getElementById('cap-tt-zone').textContent = p.zone;
        document.getElementById('cap-tt-name').textContent = p.name;
        document.getElementById('cap-tt-desc').textContent = p.desc;
        const rect = capViewport.getBoundingClientRect();
        capTooltip.style.left = Math.min(rect.width - 245, Math.max(12, e.clientX - rect.left + 16)) + 'px';
        capTooltip.style.top = Math.min(rect.height - 95, Math.max(12, e.clientY - rect.top + 16)) + 'px';
        capTooltip.classList.remove('hidden');
      });
      capViewport.addEventListener('pointerleave', () => { if (capTooltip) capTooltip.classList.add('hidden'); });
    }

    let activeCapId = 'tuong-hoai';
    function selectCapitalPlace(id) {
      const p = CAPITAL_PLACES.find(x => x.id === id);
      if (!p) return;
      activeCapId = id;
      document.querySelectorAll('.cap-node').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.capId === id);
      });
      fitCapLabels();
      capView.reveal(document.querySelector('.cap-node.selected'));
      document.querySelectorAll('[data-cap-pick]').forEach(chip => {
        const active = chip.dataset.capPick === id;
        chip.classList.toggle('bg-silk-gold', active);
        chip.classList.toggle('text-pine-deep', active);
        chip.classList.toggle('border-silk-gold', active);
        chip.classList.toggle('font-semibold', active);
        chip.classList.toggle('bg-pine-mid/60', !active);
        chip.classList.toggle('text-ink-mist', !active);
        chip.classList.toggle('border-silk-gold/30', !active);
      });
      document.getElementById('cap-detail-zone').textContent = p.zone;
      document.getElementById('cap-detail-name').textContent = p.name;
      document.getElementById('cap-detail-desc').textContent = p.desc;
      document.getElementById('cap-detail-subs').innerHTML = p.subs.map(x => `<li class="flex gap-2"><span class="text-silk-gold">•</span><span>${x}</span></li>`).join('');
    }
    const capChips = document.getElementById('cap-landmark-chips');
    if (capChips) {
      capChips.innerHTML = CAPITAL_PLACES.map(p => `<button type="button" data-cap-pick="${p.id}" class="border border-silk-gold/30 bg-pine-mid/60 px-2.5 py-1 text-[11px] text-ink-mist hover:border-silk-gold hover:text-silk-light transition">${p.name}</button>`).join('');
      capChips.querySelectorAll('[data-cap-pick]').forEach(b => b.addEventListener('click', () => selectCapitalPlace(b.dataset.capPick)));
    }
    document.querySelectorAll('.cap-node').forEach(n => n.addEventListener('click', () => selectCapitalPlace(n.dataset.capId)));
    document.querySelectorAll('.map-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mapMode;
        document.getElementById('map-palace-view').classList.toggle('hidden', mode !== 'palace');
        document.getElementById('map-capital-view').classList.toggle('hidden', mode !== 'capital');
        const prefV = document.getElementById('map-prefectures-view');
        if (prefV) prefV.classList.toggle('hidden', mode !== 'prefectures');
        const outerV = document.getElementById('map-outer-view');
        if (outerV) outerV.classList.toggle('hidden', mode !== 'outer');
        const lotsV = document.getElementById('map-lots-view');
        if (lotsV) lotsV.classList.toggle('hidden', mode !== 'lots');
        document.querySelectorAll('.map-mode-btn').forEach(b => {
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
        if (mode === 'capital') selectCapitalPlace(activeCapId);
        if (typeof hidePrefTooltip === 'function') hidePrefTooltip();
        if (mode === 'prefectures') { selectPrefChau(activePrefChau); }
        if (mode === 'outer' && typeof renderOuterMap === 'function') { renderOuterMap(); }
      });
    });


    // ==================== DỮ LIỆU ĐỊA ĐỒ HAI PHỦ & BỔNG LỘC TOÀN TRIỀU ====================
    const PREFECTURES_DATA = {"prefectures": [{"id": "truong-tin", "name": "Trường Tín Phủ", "han": "長信府", "side": "Bờ tây dòng Nguyệt Hà · giáp Bắc Quốc", "population": "Khoảng 254.000 người (50 vạn hộ)", "summary": "Phủ có diện tích lớn hơn giữa hai phủ Đại Hòa. Mạn đông giáp Nguyệt Hà và kinh thành Trường An bằng phẳng, giao thương phát triển; mạn tây giáp Bắc Quốc núi cao rừng rậm hiểm trở. Tự cung cấp phần lớn nhu yếu phẩm với lương thực, gỗ, sắt, đá, dược liệu và gia súc."}, {"id": "truong-ninh", "name": "Trường Ninh Phủ", "han": "長寧府", "side": "Bờ đông dòng Nguyệt Hà · ven biển", "population": "144.000 người (24 vạn hộ)", "summary": "Địa hình thấp dần từ vùng đồi núi Ôn Châu xuống đồng bằng ven biển Quý Châu. Hệ thống đường thủy phát triển, nhiều cửa sông và cảng biển quan trọng nơi sông Nguyệt Hà đổ ra biển."}], "chaus": [{"id": "do-chau", "name": "Đô Châu", "prefecture": "truong-tin", "population": "72.000 người (15 vạn hộ)", "countLabel": "8 huyện", "desc": "Nằm dọc bờ tây Nguyệt Hà, địa hình bằng phẳng nhất Trường Tín, chủ yếu là đồng bằng phù sa, bãi bồi và nhiều nhánh sông nhỏ đan xen. Trung tâm giao thương và vận tải của toàn phủ Trường Tín.", "econ": "Trồng dâu, nuôi tằm, dệt lụa, đánh cá, đóng thuyền, trồng lương thực và vận chuyển hàng hóa.", "districts": [{"name": "Trường Phong", "desc": "Nằm ở đông bắc của Đô Châu, bên một dòng phụ lưu lớn Trường Phong có bến thuyền lớn, là điểm thuyền bè tụ hội, thương nhân tấp nập lâu đời. Mỗi khi vào vụ mùa, lương thực từ các huyện lân cận thường được tập kết về đây trước khi vận chuyển đến những vùng khác", "landmarks": "- Đông Bình bến: Bến thuyền lớn - Hà khẩu trấn: thị trấn lớn nhất huyện, có chợ Hà khẩu bán chế phẩm từ sông rất đắt khách. - Vọng Hà lâu: nằm cách thị trấn một đoạn không xa, trên một ngọn đồi nhỏ, nơi có thể thấy trọn khúc sông uốn lượn quanh huyện, từ đầu bến tàu tấp nập, tới nơi nước lặng tĩnh bình"}, {"name": "Văn Uyên", "desc": "Nằm ở đông nam của Đô Châu, Văn Uyên có những bãi đất ven sông màu mỡ, thích hợp cho việc trồng dâu nuôi tằm. Nghề ươm tơ, dệt lụa từ lâu đã thành truyền thống, trong huyện có không ít hộ gia đình nối nghiệp nhiều đời, từ trồng dâu, nuôi tằm đến kéo tơ, dệt vải. Lụa Văn Uyên tuy không thuộc hàng thượng phẩm, song chất vải bền đẹp, giá cả phải chăng, được thương nhân các vùng ưa chuộng.", "landmarks": "- Tang Viên trang: Trang trại trồng dâu lớn của Văn Uyên, xung quanh tập trung nhiều thợ may lành nghề. - Văn Uyên Cẩm phường: phường dệt, chợ đầu mối, là nơi sản xuất chính lụa Văn Uyên làm nên tên tuổi huyện - Dâu Giang thôn: thôn nhỏ, số hộ không đông, xong dân làng hầu như đều nối nghiệp dệt vải. Nơi này ngoài sở hữu những trang trồng dâu nuôi tằm chất lượng, còn có những nghệ nhân được săn đón."}, {"name": "Vĩnh Ninh", "desc": "Nằm ở trung nam Đô Châu, Vĩnh Ninh sát sườn bãi ven sông, có địa thế rộng mà thoáng, đất đai màu mỡ thích hợp trồng ngô, đậu và nhiều loại hoa màu theo mùa. Cư dân nơi này phần lớn sống dự vào canh tác, sản lượng nông nghiệp tương đối ổn định, ít có hoạt động thương nghiệp lớn.", "landmarks": "Kim Ngô trang: Vùng canh tác ngô rộng lớn, đất đai màu mỡ, sản lượng lớn nhất cả huyện. Bình Lương thôn: Thôn nhỏ nằm gần kim Ngô trang, người dân thôn chất phác, hầu hết sinh sống nhờ làm nông Thu Phong đình: Đình thôn Bình Lương, ngoài thờ cúng, còn được biết đến với lễ hội cầu mùa màng"}, {"name": "An Thịnh", "desc": "Nằm ở đông nam Đô Châu, An Thịnh là huyện có đông dân cư nhất Đô Châu, nằm dọc theo dòng chính của sông Nguyệt Hà, tiếp giáp trực tiếp với kinh thành, phát triển mạnh hoạt động vận chuyển hàng hóa, đóng sửa thuyền buồm và buôn bán nông sản, thương nghiệp.", "landmarks": "An Thịnh bến: Bến sông lớn Lưỡng Ngạn thôn: Thôn dọc bên bờ sông, dân thôn chủ yếu làm nghề đánh cá; chế, lái thuyền và canh tác trên những bãi đất ven sông. Quan Hà kiều: Là cây cầu đá bắc qua một dòng phụ lưu của Nguyệt Hà, nhìn được cảnh non nước hữu tình. Nhiều thi nhân tới đây tìm cảm hứng."}, {"name": "Điền Thế", "desc": "Nằm ở trung tây Đô Châu, Điền Thế có địa hình trung bình thấp, nhiều bãi bồi và đồi đất được hình thành qua năm tháng bồi đắp của dòng sông. Bách tính tận dụng những vùng đất cao để dựng nhà, lập kho, còn những khoảng đất màu mỡ ven bãi lại được khai khẩn thành ruộng đồng và vườn tược. Do địa thế phù hợp, Điền Thế cũng là điểm tập kết nông sản, chứa lương thực và trung chuyển hàng hóa trước khi đưa xuống các bến lớn", "landmarks": "Bình Sa thương khố: Hệ thống kho hàng và kho lương được xây dựng gần vùng bãi bồi,. Sa Châu trại: Là khu tập kết hàng hóa nằm gần cả tuyến đường bộ lẫn đường sông, thường được thương nhân và phu khuân vác sử dụng làm nơi lưu trữ hàng trước khi đưa đi các huyện khác. Lạc Bình thôn: Thôn hình thành trên vùng đất bãi bồi ven sông, đất đai tương đối phì nhiêu, dân thôn thường làm nghề trồng trọt các loại hoa màu."}, {"name": "Nghiêu Lạc", "desc": "Nằm ở trung đông Đô Châu, Nghiêu Lạc có hoạt động buôn bán tương đối sầm uất, nổi bật với hệ thống bến thuyền và các khu chợ sông. So với Trường Phong vốn có lịch sử lâu đời, Nghiêu Lạc lại mang dáng vẻ trẻ trung và phát triển hơn, là điểm nhiều nhà buôn mới đến lập nghiệp, mở kho và dựng hiệu buôn, thu hút cả thương nhân trong phủ lẫn khách buôn từ phương xa.", "landmarks": "Nghiêu Lạc bến: Bến cảng chính của huyện, nơi thuyền buôn từ nhiều địa phương tụ tập, giao thương nhộn nhịp quanh năm. Tân Phong Phố: Khu phố buôn bán nằm sát bến cảng, tập trung nhiều cửa hiệu của, chủ thuyền, môi giới và các hộ kinh doanh dịch vụ vận tải. Đông Thương hội quán: Hội quán hoạt động mạnh ở huyện Nghiêu Lạc, mở cửa từ mỗi sáng, tụ họp đủ loại thương nhân,, chủ trương tương đối ôn hòa."}, {"name": "Tê Hà", "desc": "Nằm ở tây nam Đô Châu, Tê Hà có địa thế nằm dọc theo những khe suối nhỏ, đồng ruộng, vườn cây xen kẽ nhau, đặc biệt được biết đến từng hàng liễu rủ hai bên các khe suối. Dân cư nơi này phần lớn sống bằng nghề trồng lúa, rau và cây ăn quả. Các dòng suối quanh năm cung cấp nguồn nước tưới tiêu giúp việc canh tác tương đối thuận lợi, tuy quy mô sản xuất không lớn nhưng đời sống dân quê khá ổn định.", "landmarks": "Liễu Khê thôn: Làng nhỏ nằm dọc theo một dòng suối trong, xung quanh có nhiều cây liễu già, non nước hữu tình. Cư dân thôn chủ yếu sinh sống bằng nghề nông và làm tượng mộc Thanh Liễu lâm: Khu rừng có nhiều cây liễu mọc thành từng dải dọc theo bờ nước, là thắng cảnh nổi bật của huyện. Bích Thủy kiều: Cây cầu đá bắc ngang dòng suối Bích Thủy được mệnh danh là “trong nhất”, nằm khá gần thôn Liễu Khê"}, {"name": "Dự Khánh", "desc": "Nằm ở tây bắc Đô Châu, Dự Khánh cũng là một huyện ven sông, có nhiều khúc nước sâu và những bãi lau sậy trải dài theo triền bờ. Nghề đánh bắt cá, nuôi thủy sản và buôn bán sản vật sông nước là nguồn sinh kế chủ yếu của cư dân. Cá khô, tôm nước ngọt cùng các loại thủy sản theo mùa thường được đưa đến những phiên chợ lớn trong vùng.", "landmarks": "Thanh Giang bến: Bến nước phục vụ hoạt động đánh bắt, thuyền đánh cá thường tập trung tại đây trước và sau mỗi chuyến ra khơi. Ngư Lân thôn: Là làng chài nằm ven dòng Thanh Giang, cư dân nhiều đời gắn bó với nghề đánh cá, đánh bắt thủy sản và buôn bán sản vật sông nước. Thanh Giang thị: Chợ phiên lớn nhất huyện, bày bán đủ loại thủy sản tươi sống tới các loại nhu yếu phẩm"}]}, {"id": "thuy-chau", "name": "Thụy Châu", "prefecture": "truong-tin", "population": "46.000 người (9 vạn hộ)", "countLabel": "7 huyện", "desc": "Cực tây đất nước, giáp trực tiếp Bắc Quốc. Địa hình hiểm trở nhất phủ Trường Tín với nhiều núi cao, rừng rậm, đèo hiểm và thung lũng nhỏ. Khí hậu mát, mùa đông khá lạnh.", "econ": "Gỗ, dược liệu, đá xây dựng, mật ong, thú rừng và phòng thủ biên ải.", "districts": [{"name": "Lăng Sơn", "desc": "Nằm ở trung đông Thụy Châu, Lăng Sơn có nhiều núi đá vôi, vách núi dựng đứng và những triền đất khô cằn, song bên trong lòng núi lại ẩn chứa không ít tài nguyên khoáng sản. Nghề khai thác đá, đào quặng và nung vôi đã hình thành từ lâu, trở thành nguồn sinh kế quan trọng của dân cư. Những thôn làng trong huyện thường nằm dưới chân núi hoặc men theo các thung lũng, nhà cửa xây dựng kiên cố để chống chọi với gió núi và thời tiết khắc nghiệt.", "landmarks": "Thạch Môn sơn: Dãy núi đá lớn với nhiều vách núi dựng đứng và địa hình hiểm trở, tạo thành một bức tường tự nhiên ngăn cách Lăng Sơn khỏi vùng lân cận. Thanh Thạch động: Hang đá tự nhiên nằm sâu trong núi, bên trong có nhiều thạch nhũ và những khoảng hang rộng, Thạch Kiều thôn: Thôn nằm dưới chân núi đá, cư dân chủ yếu làm nghề khai thác, vận chuyển và chế tác đá."}, {"name": "Phù Lê", "desc": "Nằm ở tây bắc Thụy Châu, Phù Lê được bao phủ bởi những cánh rừng thông rộng lớn, quanh năm xanh thẫm, khí hậu mát lạnh và có phần ẩm thấp. Gỗ thông, nhựa cây, măng rừng cùng các loại lâm sản là nguồn sản vật chủ yếu. Cư dân thường làm nghề thác rừng, đốn gỗ chế tác sản vật từ gỗ. Tuy đường xá khó đi, nơi đây lại có nguồn nguyên liệu dồi dào, được xem là vùng cung cấp lâm sản quan trọng của Thụy Châu.", "landmarks": "Vạn Tùng lâm: Khu rừng thông rộng lớn trải dài trên những triền núi, cây mọc dày, cung cấp nguồn gỗ và lâm sản đáng kể cho toàn huyện. Tùng Lĩnh thôn: Thôn nằm giữa rừng núi, cư dân phần lớn sinh sống bằng nghề khai thác gỗ, thu chế lâm sản và chăn nuôi. Mộc Hương trại: Khu tập kết và chế biến gỗ nằm gần tuyến đường vận chuyển lớn, nơi thợ mộc và thương nhân tập trung để thu mua, gia công các loại gỗ"}, {"name": "Thạch Cừ", "desc": "Nằm ở đông bắc Thụy Châu, Thạch Cừ nằm giữa những dãy núi cao, địa thế quanh co, thường có sương mù kín lối vào mỗi sớm. Đại lộ xuyên qua huyện là một trong những tuyến giao thông núi quan trọng, nối vùng biên cảnh với nội địa Trường Tín. Dọc đường có các trạm nghỉ, quán trà và điểm đổi ngựa phục vụ khách bộ hành, thương đội. Do vị trí hiểm yếu, những đoạn đường đèo và lối núi quanh đây luôn được quan phủ chú trọng tuần tra, canh giữ.", "landmarks": "Vân Quan: Cửa ải được xây dựng trên tuyến đường núi hiểm trở, kiểm soát người và phương tiện qua lại Bạch Vân lĩnh: Dãy núi cao thường bị mây trắng bao phủ, địa thế quanh co, nhiều đoạn đường núi dốc và khó đi. Hàn Phong dịch: Trạm nghỉ chân được dựng trên đường đèo Bạch Vân, phục vụ khách bộ hành, thương nhân và quan sai đi lại qua vùng núi."}, {"name": "Kim Lăng", "desc": "Nằm ở trung tây Thụy Châu, Kim Lăng là huyện quan trọng nhất nhì vùng biên giới. Kim Lăng có tường thành, doanh trại và các cơ sở quân sự được bố trí tương đối hoàn chỉnh. Nơi đây tập trung quan binh, quân hộ và một bộ phận dân cư chuyên cung cấp lương thực, vật dụng cho quân đội. Chợ trong trấn bán nhiều ngựa, da thuộc, binh phục và vật tư đường dài. Nhờ vị trí chiến lược, Kim Lăng vừa là trung tâm hành chính, vừa giữ vai trò đầu mối phòng thủ và điều phối quân nhu của khu vực phía tây.", "landmarks": "Kim Lăng thành: Thành trấn quan trọng của Thụy Châu, có tường thành kiên cố và hệ thống phố xá tương đối phát triển, vừa đảm nhiệm chức năng hành chính vừa giữ vai trò phòng thủ khu vực. Tân Trung đại doanh: Đại doanh đóng quân của Tân Trung quân, được xây dựng làm căn cứ huấn luyện, tập kết Tây Thiên Đức Phố: Khu phố buôn bán nằm gần cửa Tây của huyện, tập trung các cửa hiệu, quán trọ và những hoạt động trao đổi hàng hóa của huyện, phần nhiều là phục vụ quân nhu."}, {"name": "Quản Chính", "desc": "Nằm ở tây nam Thụy Châu, Quản Chính có những dãy núi chứa quặng sắt, đất đá sẫm màu, nhiều nơi còn lưu lại dấu tích của các mỏ khai thác cũ. Nghề đào quặng, luyện sắt và rèn nông cụ đã phát triển qua nhiều thế hệ, một số lò rèn trong huyện còn nhận chế tác vật dụng cho các doanh trại quân đội. Tuy dân số không đông, địa phương lại có vị trí đáng kể trong chuỗi cung ứng kim loại của Trường Tín.", "landmarks": "Thiết Sơn mỏ: Khu vực khai thác quặng sắt nằm sâu trong vùng núi, cung cấp nguyên liệu cho hoạt động luyện kim và chế tạo nông cụ, binh khí. Vĩnh Thọ trang: Khu luyện và chế tác kim loại, tập trung nhiều lò luyện cùng các hộ thợ thủ công chuyên xử lý quặng và rèn đúc sản phẩm từ sắt. Hắc Thạch làng: Ngôi làng của những gia đình thợ mỏ, phần lớn cư dân làm việc trong các khu khai thác hoặc tham gia vận chuyển quặng từ núi xuống."}, {"name": "Tân Lĩnh", "desc": "Nằm ở đông nam Thụy Châu, Tân Lĩnh dân cư thưa thớt, phần lớn thôn làng nằm ven những dòng suối trong chảy xuống từ núi cao. Đất canh tác không nhiều, ruộng nương thường được khai khẩn thành từng khoảnh nhỏ bên sườn đồi hoặc trong các thung lũng. Cư dân chủ yếu sống bằng săn bắt và thu hái sản vật núi rừng. Đường xá xa xôi nên Tân Lĩnh ít chịu ảnh hưởng của sự phồn hoa bên ngoài, vẫn giữ được nhiều tập tục sinh hoạt lâu đời.", "landmarks": "Bạch Khê thôn: Là cụm dân cư nằm ven dòng suối Bạch Khê, tương đối biệt lập, cư dân chủ yếu sinh sống dựa vào dòng suối và khu rừng lân cận, ít giao thiệp bên ngoài. Thịnh gia thôn: Thôn làng nhỏ.nằm gần một con suối nhỏ. Người dân thôn tương đối sùng đạo.. Diệu Vọng tháp: Tòa tháp năm xưa từng chứng kiến thánh nhân Vạn Phúc tỏa ra hào quang ngời ngời, là địa điểm thiêng liêng trong mắt tín đồ Chính Giác Cung Chính Giác Cung sơn: Là ngọn núi tương đối rộng và biệt lập, từng là nơi Chính Giác cung tập hợp tín đồ, xây dựng cơ sở và mở rộng ảnh hưởng trong khu vực."}, {"name": "Hoài Sơn", "desc": "Nằm ở tây bắc Thụy Châu, Hoài Sơn nằm tại một cửa ải hiểm yếu, địa thế cao, hai bên là núi dựng, chỉ có một số lối đi hẹp thông qua. Đây là địa phương có dân số ít nhất Thụy Châu, phần lớn cư dân là quân hộ, binh dịch và những gia đình sinh sống lâu đời quanh khu vực quan ải. Thành lũy, trạm gác và các điểm tuần phòng được bố trí dọc tuyến đường núi, khiến Quan Lĩnh trở thành một mắt xích quan trọng trong hệ thống phòng thủ biên giới của Đại Hòa", "landmarks": "Quan Lĩnh quan: Là cửa ải nằm trên tuyến biên giới, có vị trí trọng yếu trong việc kiểm soát đường núi và phòng ngừa những mối đe dọa từ bên ngoài. Phong Hỏa đài: Là công trình quan sát được xây dựng trên điểm cao, có nhiệm vụ theo dõi động tĩnh vùng biên và truyền tin giữa các cứ điểm phòng thủ. Thủ Sơn bảo: Là công trình phòng thủ được xây dựng giữa vùng núi, vừa làm nơi đồn trú cho binh lính vừa đảm nhiệm việc bảo vệ những tuyến đường trọng yếu."}]}, {"id": "luong-chau", "name": "Lương Châu", "prefecture": "truong-tin", "population": "78.000 người (16 vạn hộ)", "countLabel": "8 huyện", "desc": "Phía nam Trường Tín phủ — vựa lúa của đất nước. Đồng bằng rộng lớn, đất đai màu mỡ, sông ngòi thuận lợi tưới tiêu; nhiều nơi canh tác hai vụ lúa mỗi năm.", "econ": "Trồng lúa, ngô, mía, cây ăn quả, sen, chăn nuôi gia súc và thủy sản.", "districts": [{"name": "Tuyên An", "desc": "Nằm ở trung đông Lương Châu, Tuyên An có địa hình bằng phẳng, thổ nhưỡng thích hợp cho việc trồng lúa nướ, là vùng đất với những cánh đồng miên man,. Ruộng đồng nối tiếp nhau đến tận chân trời, mỗi năm có thể tiến hành nhiều vụ canh tác tùy theo điều kiện thời tiết. Đây là một trong những huyện có sản lượng lương thực đáng kể nhất Lương Châu, thường xuyên cung cấp thóc gạo cho các kho lương của phủ.", "landmarks": "Vạn Mẫu điền: Cánh đồng lúa rộng lớn trải dài trên vùng đất bằng phẳng, được khai thác thành nhiều khu canh tác liên tiếp, một trong những vùng sản xuất lương thực quan trọng của Lương Châu. An Lạc làng: Ngôi làng lớn trong huyện, dân làng chuyên trồng lúa nước Phú Điền thương khố: Kho chứa thóc gạo lớn"}, {"name": "Thuận Ninh", "desc": "Nằm ở đông bắc Lương Châu, Thuận Ninh có nhiều bãi đất cao thoai thoải, thích hợp trồng mía và các loại cây lấy đường. Ngoài việc cung cấp mía làm nguyên liệu, Thuận Ninh còn có những lò nấu đường thủ công, sản xuất đường phèn, mật mía và các loại thực phẩm chế biến từ đường. Sản vật được thương nhân thu mua để đưa đến các chợ lớn, góp phần tạo nên nguồn thu đáng kể ngoài hoạt động trồng trọt thông thường.", "landmarks": "Mía Sơn trang: Trang trại trồng mía trên những vùng đất cao thoai thoải, cung cấp nguyên liệu cho các cơ sở chế biến đường trong huyện. An Phú phường: Khu sản xuất tập trung các lò nấu đường và xưởng chế biến, nơi mía sau thu hoạch được đưa đến ép lấy nước, cô đặc và chế thành đường. Cam Đường trấn: Thị trấn nằm ở trung tâm huyện. chuyên buôn bán sản vật từ Đường, có chợ Cam Đường bán kẹo Thuận Ninh nức tiếng Đại Hòa."}, {"name": "Lạc Tân", "desc": "Nằm ở trung nam Lương Châu, Lạc Tân nổi tiếng với những đầm nước và hồ lớn, mùa hạ sen nở phủ kín mặt nước, hương thơm lan tỏa khắp các thôn xóm ven hồ. Cư dân ngoài việc trồng sen lấy hạt, ngó và hoa còn sinh sống bằng nghề đánh bắt cá, nuôi vịt cùng các hoạt động thủy sản khác. Hạt sen, trà sen và những sản phẩm chế biến từ sen là đặc sản được nhiều nơi ưa chuộng", "landmarks": "Liên Hoa hồ: Hồ nước rộng lớn có nhiều sen mọc thành từng vùng, mặt hồ trong xanh, vào mùa hạ thường phủ kín những đóa sen nở rộ, là danh lam thắng cảnh nổi tiếng. Sương Liên thôn: Thôn làng nằm ven hồ sen, quanh năm thơm ngát hương sen. Nguyệt Liên đình: Đình ngắm cảnh được dựng bên hồ Liên Hoa, điểm thưởng ngoạn cảnh sắc sen nở dưới ánh trăng."}, {"name": "Bồ Lăng", "desc": "Nằm ở trung tây Lương Châu, Bồ Lăng sở hữu những cánh đồng bằng phẳng, đất đai phì nhiêu, nguồn nước thuận lợi, rất thích hợp cho việc phát triển nông nghiệp quy mô lớn. Thôn làng đông, ruộng đất được khai khẩn và phân chia thành từng vùng canh tác rõ ràng. Ngoài lúa gạo, cư dân còn trồng đậu, kê và các loại rau màu, nên sản lượng nông nghiệp của huyện vô cùng ổn định", "landmarks": "Bình Điền trang: Khu trang trại quy mô lớn, gồm nhiều vùng canh tác và khu chăn nuôi, dân cư Bồ Lăng làm việc ở đây nhiều Ngũ Cốc làng: Ngôi làng lớn ở trung tâm huyện, chuyên trồng các loại ngũ cốc, cư dân có kinh nghiệm canh tác lâu đời An Nông trấn: Thị trấn hình thành quanh hoạt động trao đổi nông sản, nơi nông dân và thương nhân thường xuyên lui tới để mua bán lương thực, hạt giống và nông cụ."}, {"name": "Huyền Đô", "desc": "Nằm ở đông nam Lương Châu, Huyền Đô nằm gần dòng sông lớn, thường xuyên được bồi đắp bởi lớp đất phù sa màu mỡ sau những mùa nước lên. Ruộng lúa tại đây có năng suất khá cao, ngoài ra còn có nhiều vườn cây ăn quả và những vùng trồng rau theo mùa. Cư dân đã quen với nhịp nước lên xuống của dòng sông, biết tận dụng những khoảng đất bồi để mở rộng diện tích canh tác.", "landmarks": "Phù Sa bãi: Là vùng đất bồi nằm ven sông, được hình thành từ phù sa tích tụ qua nhiều năm, đất đai màu mỡ và thích hợp cho việc trồng trọt. Kim Hà thôn: Thôn nằm gần dòng sông, cư dân chủ yếu canh tác trên những thửa ruộng ven nước và tận dụng nguồn thủy sản tự nhiên để cải thiện sinh kế. Tích Thủy đê: Tuyến đê được xây dựng dọc theo vùng đất canh tác,"}, {"name": "Tân Kiều", "desc": "Nằm ở tây bắc Lương Châu, Tân Kiều có những cánh đồng cỏ dài bất tận,, địa thế thoáng đãng, thích hợp cho việc chăn thả gia súc. Trâu, bò, dê và ngựa được nuôi tương đối phổ biến, bên cạnh đó còn có các hộ chuyên cung cấp cỏ khô, thức ăn chăn nuôi và sản phẩm từ sữa. Địa phương cũng có một phần diện tích trồng lúa và hoa màu, song nghề chăn nuôi mới là thế mạnh nổi bật", "landmarks": "Thanh Dã nguyên: Thảo nguyên rộng lớn trải dài trên những khoảng đất thoáng, thích hợp cho hoạt động chăn thả gia súc và phát triển các trang trại quy mô lớn. Bạch Dương trang: Trang trại chăn nuôi nằm giữa vùng đồng cỏ, chuyên nuôi dưỡng gia súc và cung cấp các chế phẩm khác Mục Dương thôn: Thôn có truyền thống chăn nuôi lâu đời, cư dân phần lớn làm nghề chăn nuôi gia súc"}, {"name": "Bình Sa", "desc": "Nằm ở tây nam Lương Châu, Bình Sa có các vùng dân cư lâu đời, thôn xóm tập trung thành từng cụm, nhà cửa và ruộng vườn được sắp xếp ngay ngắn. Đời sống nơi đây tương đối ổn định, người dân chủ yếu làm nông, kết hợp trồng rau, nuôi gia cầm và chăn nuôi gia súc nhỏ. Trong huyện có những phiên chợ định kỳ, tương đối yên bình", "landmarks": "An Điền làng: Làng nông nghiệp lâu đời, có hình thành từ rất lâu về trước, cư dân chủ yếu sinh sống bằng nghề trồng trọt và duy trì những tập tục truyền thống của địa phương. Trường Phúc từ: Từ đường cổ của dòng họ …, tới giờ vẫn được dùng để thờ phụng tổ tiên, tụ họp con cháu trong những dịp tế lễ quan trọng. Bình An tự: Ngôi chùa Chính Giác Cung nằm trong khu dân cư, thanh tĩnh, là nơi người dân Bình Sa thường lui tới dâng hương và cầu bình an."}, {"name": "Trường Ninh", "desc": "Nằm ở đông nam Lương Châu, Trường Ninh trải dài theo những dòng sông nhỏ và khe suối, nguồn nước phong phú, hai bên bờ thường có ruộng vườn và những xóm làng rải rác. Ngoài trồng lúa, cư dân còn tận dụng nguồn nước để nuôi cá, trồng rau và phát triển các nghề thủ công. Trường Ninh, nhìn chung, là một vùng quê sông nước thanh bình", "landmarks": "Trường Khê thủy: Dòng suối chính chảy qua địa phận huyện Thủy Mộc làng: Ngôi làng nằm dọc theo dòng nước, xung quanh có nhiều cây cối, cư dân chủ yếu làm nghề nông và đánh bắt thủy sản. Trường Khê kiều: Cây cầu bắc qua dòng suối Trường Khê, nối liền hai bờ."}]}, {"id": "giang-chau", "name": "Giang Châu", "prefecture": "truong-tin", "population": "58.000 người (11 vạn hộ)", "countLabel": "7 huyện", "desc": "Phía bắc Trường Tín, địa hình đồi núi thấp xen kẽ thung lũng, đồng cỏ và khe suối. Khí hậu mát tới lạnh quanh năm, mùa đông khắc nghiệt.", "econ": "Chăn nuôi, trồng chè, cây dược liệu và cây ăn quả ôn đới.", "districts": [{"name": "Định Bắc", "desc": "Nằm ở đông bắc Giang Châu, Định Bắc có địa hình đồi thoải, đất đai thích hợp cho việc trồng chè, những nương chè xanh trải dài trên các triền đồi, tạo nên cảnh sắc đặc trưng. Người dân có kinh nghiệm lâu đời trong việc thu hái, sao chế và bảo quản trà. Chè Định Bắc là đắc sản địa phương tuy không quá quý hiếm, song hương vị thanh dịu, được tiêu thụ rộng rãi tại các chợ trong phủ và những vùng lân cận.", "landmarks": "Bích Trà lĩnh: Vùng đồi thoai thoải được bao phủ bởi những nương chè xanh, là khu vực trồng trà lớn của huyện. Thanh Trà trang: Là trang trại chuyên trồng và thu hái chè, có quy mô tương đối lớn, chỉ thua Bạch Trà lĩnh. Trà Hương trấn: Thị trấn của Định Bắc, có chợ Trà Hương chuyên buôn bán chè,"}, {"name": "Thanh Khê", "desc": "Nằm ở trung tây Giang Châu, Thanh Khê nằm giữa những dãy đồi núi thấp, tương đối kín gió, đất đai bằng phẳng và có nguồn nước thuận lợi. Thôn xóm tập trung dọc theo những khoảng đất thấp, xung quanh là ruộng đồng, vườn cây và những bãi cỏ nhỏ. Nhờ địa hình được núi đồi che chắn, đời sống cư dân khá ổn định, chủ yếu dựa vào trồng trọt, chăn nuôi và trao đổi sản vật giữa các thôn.", "landmarks": "Thù La làng: Ngôi làng nhỏ có lịch sử lâu đời Bạch Lộc cốc: Là thung lũng nằm giữa những triền núi, bên trong có nhiều dòng suối nhỏ chảy qua, cảnh sắc tương đối thanh bình và tách biệt với khu dân cư đông đúc. Tam Mộc thôn: Thôn cổ nằm dưới chân núi, có lịch sử hình thành lâu đời"}, {"name": "Quý Chương", "desc": "Nằm ở tây bắc Giang Châu, Quý Chương nổi tiếng với những dòng suối trong chảy từ vùng núi phía bắc. Hai bên bờ suối là ruộng nhỏ, vườn rau và những thửa đất thích hợp trồng cây ăn quả. Người dân tận dụng nguồn nước để tưới tiêu, xay xát nông sản và nuôi trồng thủy sản quy mô hộ gia đình. Cảnh sắc nơi đây thanh tĩnh, ngoài mùa đông lạnh giá thì khí hậu tương đối dễ chịu, đặc biệt vào những tháng mùa hạ", "landmarks": "Ngọc tuyền:Dòng suối có nguồn nước trong vắt, chảy qua vùng núi thấp. Thanh Tuyền làng: Ngôi làng nằm ven suối, cư dân chủ yếu làm nông, tận dụng nguồn nước tự nhiên để canh tác và sinh hoạt. Tẩy Tâm lâu: Quán nghỉ chân được dựng cạnh nguồn nước, xung quanh có cảnh quan thanh nhã, thường được khách bộ hành sử dụng làm nơi ngơi chân ."}, {"name": "Thanh Lâm", "desc": "Nằm ở trung đông Giang Châu, Thanh Lâm nằm ở vị trí cao hơn những huyện đồng bằng lân cận, nhiều vùng đất rộng và thoáng, xen kẽ các bãi cỏ tự nhiên. Khí hậu mát lạnh quanh năm, thích hợp cho việc chăn nuôi gia súc và trồng một số loại cây chịu lạnh. Ngoài các đàn trâu bò được chăn thả trên đồng cỏ, huyện còn có những nông hộ trồng kê, ngô và cây lương thực ngắn ngày.", "landmarks": "Vĩnh Phúc nguyên: Thảo nguyên có địa thế cao, tương đối bằng phẳng, xong vẫn có xen lẫn những khoảng đồng cỏ rộng, thích hợp cho hoạt động chăn nuôi và canh tác. Hạc Minh thôn: Thôn nằm ven vùng đồng cỏ, cư dân chủ yếu làm nông và chăn nuôi gia súc. Phong Lộ dịch: Là trạm nghỉ được xây dựng trên tuyến đường miền núi, phục vụ khách bộ hành, thương nhân và quan sai qua lại giữa các huyện."}, {"name": "Phúc Khê", "desc": "Nằm ở trung nam Giang Châu, Phúc Khê nằm giữa những dãy đồi nối tiếp nhau, có nhiều con đường men theo sườn núi, nối liền các huyện phía bắc với vùng trung tâm. Một số tuyến đường được sử dụng làm đường vận chuyển quân nhu và điều động binh lực, bởi vậy trong huyện có các trạm dịch, điểm nghỉ chân và cơ sở hậu cần. Ngoài hoạt động giao thông, cư dân vẫn duy trì việc trồng trọt, khai thác lâm sản và chăn nuôi, song do vị trí đặc biệt nên huyện chịu sự quản lý khá chặt chẽ của quan phủ.", "landmarks": "Thanh Lĩnh sơn: Dãy ngọn núi xanh trải dài qua địa phận huyện, cây cối mọc dày trên những triền núi, làm thắng cảnh nổi tiếng của vùng Tùng quan: Cửa quan nằm trên tuyến đường núi, có vị trí thuận lợi để kiểm soát việc đi lại và bảo vệ tuyến giao thông xuyên vùng. Thanh Phong trại: Là khu dân cư nằm dưới chân núi, cư dân chủ yếu sinh sống bằng nghề nông, khai thác lâm sản và các hoạt động trao đổi nhỏ."}, {"name": "Tân Ninh", "desc": "Nằm ở tây nam Giang Châu, Tân Ninh có nhiều khe suối nhỏ len lỏi giữa núi rừng, có nhiều dược liệu quý, những buổi sáng thường xuất hiện sương mù mờ ảo bao phủ thôn làng. Dân cư phân bố rải rác, sinh sống bằng nghề trồng trọt, đốn củi, thu hái dược liệu và các sản vật tự nhiên. Địa hình không quá hiểm trở nhưng đường đi quanh co, khiến việc giao thương với các huyện khác có phần hạn chế. Bù lại, rừng núi nơi đây còn lưu giữ nhiều loại cây thuốc và lâm sản có giá trị.", "landmarks": "Vân Khê làng: Ngôi làng nằm ven khe núi, xung quanh có nhiều cây rừng và dòng nước nhỏ chảy qua. An Vinh tự: Ngôi chùa nằm trong khu vực núi rừng, từng là nơi Yến phi đến tu hành, Tàng Kinh các: Thư các nằm trong khuôn viên chùa An Vinh, nơi lưu giữ kinh sách, văn thư và những bản chép tay có giá trị đối với tăng chúng. Thanh Yên sơn: Ngọn núi cao nhất Tân Ninh, nơi có nhiều dược liệu quý treo leo trên cao"}, {"name": "Phúc Sơn", "desc": "Nằm ở đông nam Giang Châu, Phúc Sơn có thành trì và hệ thống phòng thủ tương đối hoàn chỉnh, nằm tại vị trí thuận lợi để kiểm soát các tuyến đường dẫn vào miền bắc Trường Tín. Thành trấn không quá lớn nhưng tường lũy được tu sửa thường xuyên, bên trong có doanh trại, kho lương và các cơ sở phục vụ quân đội. Dân cư chủ yếu tập trung quanh thành, một bộ phận làm nông nghiệp, số khác buôn bán lương thực, vải vóc và vật dụng phục vụ binh lính. Phúc Sơn vừa là trung tâm cư trú, vừa giữ vai trò phòng tuyến quan trọng của Giang Châu", "landmarks": "An cổ thành: Tòa thành cũ của Châu, từng giữ vai trò quan trọng trong hệ thống phòng thủ và quản lý vùng đất này trước khi Trường Tín được thu phục. Thành An Quân: Cứ điểm phòng thủ nơi Hoài Lịch cùng tàn quân Phủ Hách cố thủ, gắn liền với một giai đoạn biến động trong lịch sử địa phương. Hiện tại vẫn còn được sử dùng là cứ điểm phòng thủ quan trọng. Hoài Lịch từ:Từ đường Hoài Lịch và Hoài gia."}]}, {"id": "on-chau", "name": "Ôn Châu", "prefecture": "truong-ninh", "population": "68.000 người (11 vạn hộ)", "countLabel": "6 huyện", "desc": "Phía bắc phủ Trường Ninh (vùng thượng nguồn), địa hình chủ yếu là đồi thấp, thung lũng và dãy núi thấp. Khí hậu quanh năm mát mẻ.", "econ": "Cây công nghiệp, quế, tre trúc, dược liệu (Dược Vương cốc), cây ăn quả, chè và chăn nuôi.", "districts": [{"name": "Thượng Ninh", "desc": "Nằm ở đông bắc Ôn Châu, Thượng Ninh nổi danh với những cánh rừng quế trải dài trên các triền đồi, cây quế được trồng thành từng vùng rộng lớn, vừa cung cấp vỏ quế, vừa lấy tinh dầu và gỗ. Nghề thu hoạch, phơi sấy và chế biến quế đã hình thành qua nhiều thế hệ, nhiều hộ gia đình chuyên kinh doanh chế phẩm từ quế, sản lượng cũng tương đối đáng kể", "landmarks": "Quế Lâm sơn: Dãy đồi có nhiều cây quế mọc tự nhiên và được khai thác thành những vùng trồng quế tập trung Hương Quế trang: Trang trại chuyên trồng và thu hoạch quế, các hộ dân tại đây có kinh nghiệm lâu đời trong việc chăm sóc, thu hái và sơ chế vỏ quế. Quế Hương trấn: Thị trấn chuyên buôn chế quế, tập trung nhiều cửa hiệu thu mua dược liệu, hương liệu từ quế."}, {"name": "Lĩnh Mai", "desc": "Nằm ở tây bắc Ôn Châu, Lĩnh Mai địa thế đan xen giữa những dòng suối nhỏ và thung lũng xanh mát, đất đai màu mỡ, nguồn nước dồi dào. Hai bên khe suối Lĩnh mai thường là những vườn cây ăn quả, nổi bật với các loại cam, lê, đào và mận theo mùa. Vào mùa thu hoạch, sản vật được tập kết tại các phiên chợ địa phương rồi vận chuyển đến những vùng lân cận. Nhờ cảnh quan tươi đẹp và khí hậu ôn hòa, Lĩnh Mai còn là một trong những huyện có nhiều thôn làng trù phú của Ôn Châu.", "landmarks": "Thanh Khê thủy: Dòng suối chính chảy qua địa phận huyện, nước trong và bình ổn, cung cấp nước sinh hoạt cũng như tưới tiêu cho các thôn canh tác ven bờ. Bích Khê làng: Một trong những làng nằm dọc theo dòng suối Thanh Khê, cư dân chủ yếu làm nghề nông và tận dụng nguồn nước tự nhiên để phát triển sản xuất. Đào Nguyên trang: Trang trại chuyên trồng các loại cây ăn quả, đặc biệt là đào và những giống cây thích hợp với khí hậu mát mẻ của vùng đồi núi."}, {"name": "Lũng Tây", "desc": "Nằm ở tây nam Ôn Châu, Lũng Tây được bao phủ bởi những rừng tre trúc rộng lớn, cây cối mọc thành từng bụi dày trên các triền đồi và ven khe suối. Tre nứa được sử dụng rộng rãi trong đời sống, từ dựng nhà, làm nông cụ, đan lát cho đến chế tác đồ gia dụng và vật dụng vận chuyển. Trong huyện có nhiều phường nghề thủ công, sản phẩm đan tre và đồ mộc được đưa đến các chợ lớn tiêu thụ.", "landmarks": "Trúc Sơn lâm: khu rừng tre trúc rộng lớn trải dài trên triền núi Lũng Tây Vạn Trúc thôn: Thôn có truyền thống làm nghề tre nứa, cư dân chuyên khai thác, đan lát và chế tác những vật dụng phục vụ sinh hoạt. Trúc Khê phường: khu sản xuất thủ công tập trung nhiều xưởng chế tác tre trúc, chuyên làm đồ gia dụng, vật dụng nông nghiệp và các sản phẩm mỹ nghệ."}, {"name": "Đức Hàm", "desc": "Nằm ở trung tây Ôn Châu, Đức Hàm nằm trong một vùng thung lũng được núi đồi bao bọc, khí hậu ẩm mát, thích hợp cho sự sinh trưởng của nhiều loại cây thuốc. Trong huyện có những vườn dược liệu được chăm sóc theo mùa, bên cạnh đó là những vùng núi chuyên thu hái thảo dược tự nhiên. Người dân không chỉ trồng và thu hoạch mà còn biết sơ chế, phơi sấy, bảo quản các loại dược liệu trước khi đưa đến hiệu thuốc và thương nhân. Dược Cốc chính là vùng chuyên cung cấp thuốc nam của Trường Ninh.", "landmarks": "Dược Vương cốc: Thung lũng có điều kiện thổ nhưỡng và khí hậu thích hợp cho việc trồng nhiều loại dược liệu quý, vùng cung ứng dược thảo quan trọng của Ôn Châu. Bách Thảo viên: khu vườn bảo tồn, gieo trồng và nghiên cứu các loại thảo dược, tập trung nhiều giống cây thuốc được thu thập từ các vùng khác nhau. Dược Hương làng: Ngôi làng chuyên thu hái, sơ chế và chế biến dược liệu, cư dân phần lớn sinh sống bằng nghề làm thuốc và cung cấp nguyên liệu cho các hiệu thuốc trong vùng."}, {"name": "Thương Hà", "desc": "Nằm ở đông nam Ôn Châu, Bình Lăng có nhiều triền đồi thoai thoải, khí hậu mát mẻ, thích hợp cho việc trồng chè và các loại cây công nghiệp. Những nương chè được phân bố quanh các thôn làng, xen kẽ với vườn cây và bãi chăn thả gia súc. Ngoài sản xuất nông nghiệp, người dân còn phát triển nghề chăn nuôi trâu bò, dê và gia cầm, tận dụng những vùng đất cao ít thích hợp cho canh tác. Nhờ kết hợp nhiều ngành sinh kế, đời sống tại Bình Lăng tương đối sung túc và ổn định.", "landmarks": "Bình Lăng trấn: Thị trấn miền đồi có quy mô tương đối phát triển, là trung tâm trao đổi hàng hóa và cung ứng nhu yếu phẩm cho các khu dân cư xung quanh. Thanh Trà lĩnh: Vùng đồi trồng chè nằm trên triền đất cao, khí hậu mát mẻ tạo điều kiện thuận lợi cho việc canh tác và thu hoạch trà. Lăng Nguyệt hồ: Hồ nước nằm giữa những triền đồi dốc, gần Thanh Trà lĩnh, mặt hồ tương đối tĩnh lặng, xung quanh có cây cối bao phủ, là cảnh quan nổi bật"}, {"name": "Ôn Khâu", "desc": "Nằm ở tây nam Ôn Châu, Ôn Khâu là huyện có diện tích rừng núi tương lớn nhất toàn Châu, địa thế kéo dài qua nhiều thung lũng và triền đồi. Rừng cung cấp gỗ, mây, tre, nấm cùng nhiều loại lâm sản khác, trong khi những khoảng đất bằng giữa các thung lũng được tận dụng để trồng trọt và chăn nuôi. Dân cư phân bố thành từng thôn nhỏ, phần lớn sống dựa vào sản vật núi rừng và nông nghiệp tự cung tự cấp. Địa phương có nhiều đường mòn nối sang các vùng lân cận, thuận tiện cho việc vận chuyển lâm sản.", "landmarks": "Trường Sơn lâm: khu rừng núi rộng lớn trải dài trên nhiều núi, có nguồn lâm sản phong phú và là một trong những khu vực cung cấp gỗ quan trọng của Ôn Châu. Mục Trường nguyên: Bãi chăn thả gia súc rộng lớn nằm giữa vùng đất thoáng, được các hộ dân sử dụng làm nơi nuôi dưỡng và chăn thả đàn gia súc theo mùa. Trường Sơn đồn: Đồn trú được xây dựng trên tuyến đường miền đồi, có nhiệm vụ bảo vệ giao thông và duy trì an ninh tại khu vực núi rừng."}]}, {"id": "quy-chau", "name": "Quý Châu", "prefecture": "truong-ninh", "population": "76.000 người (13 vạn hộ)", "countLabel": "8 huyện", "desc": "Phía nam phủ Trường Ninh, nơi sông Nguyệt Hà đổ ra biển. Địa hình thấp bằng phẳng với đầm phá, cửa sông và đường biển dài — trung tâm thương mại biển của toàn phủ.", "econ": "Thương nghiệp, buôn thuyền, vận tải biển, đánh bắt thủy sản, làm muối và nuôi trồng thủy sản.", "districts": [{"name": "Thượng Dương", "desc": "Nằm ở đông bắc Quý Châu, Thượng Dương là cảng thị lớn nhất Quý Châu, có bến nước sâu, thuận lợi cho những thuyền buôn cỡ lớn cập bờ và neo đậu. Dọc bến cảng là những dãy kho hàng, hiệu buôn, quán trọ và các cửa tiệm chuyên kinh doanh hàng hóa đường biển. Thương nhân từ nhiều địa phương thường tập trung tại đây để trao đổi tơ lụa, trà, đồ gốm, hương liệu và các sản vật quý. Nhờ hoạt động giao thương nhộn nhịp, Thượng Dương trở thành địa phương có nguồn thu thương mại đáng kể, đồng thời là trung tâm kinh tế quan trọng nhất của Quý Châu.", "landmarks": "Thượng Dương cảng: Cảng biển lớn nhất Trường Ninh phủ, có bến đỗ rộng và khả năng tiếp nhận nhiều thuyền buôn, giữ vai trò trung tâm giao thương đường biển của toàn vùng. Nguyệt Hài phố: khu phố thương mại nằm sát cảng, tập trung đông đảo thương nhân, chủ thuyền, người môi giới và các cửa hiệu chuyên cung cấp hàng hóa phục vụ hoạt động hàng hải. Hải Cảng thương hội: Điểm hội họp của giới thương nhân đường biển, để bàn bạc việc buôn bán, thống nhất quy ước giao thương và giải quyết những vấn đề liên quan đến vận tải đường biển. Thủy quân doanh: Căn cứ đóng quân chính của thủy quân Trường Ninh, có vị trí gần cảng biển để thuận tiện cho việc tuần tra, điều động thuyền chiến và bảo vệ vùng duyên hải. Long Môn xưởng: khu xưởng chuyên đóng, sửa và bảo dưỡng thuyền bè, tập trung nhiều thợ mộc, thợ đóng thuyền cùng những người thợ thủ công có tay nghề cao."}, {"name": "Minh Giang", "desc": "Nằm ở đông nam Quý Châu, Minh Giang có nhiều bãi đất ven biển bằng phẳng, khí hậu nắng nhiều, thích hợp cho việc dẫn nước biển vào ruộng muối và phơi kết tinh. Nghề làm muối đã tồn tại từ lâu, từng thửa ruộng muối được chia thành những ô vuông ngay ngắn, trải rộng dưới ánh mặt trời. Ngoài việc sản xuất muối hạt, cư dân còn chế biến và bảo quản một số loại hải sản bằng muối, tạo thành nguồn hàng cung cấp cho các vùng nội địa.", "landmarks": "Diêm trường: Vùng ruộng muối rộng lớn nằm gần bờ biển, người dân tận dụng nước biển và điều kiện nắng gió để sản xuất muối theo phương pháp phơi kết tinh. Bạch Diêm thôn: Thôn có truyền thống làm muối lâu đời, phần lớn cư dân sinh sống bằng nghề dẫn nước biển vào ruộng, phơi muối và thu hoạch muối Diêm Quan thương khố: kho chứa và phân phối muối của huyện, chuyên tiếp nhận sản phẩm từ các ruộng muối rồi vận chuyển đến địa phương khác"}, {"name": "Cô Nham", "desc": "Nằm ở tây nam Quý Châu, Cô Nham là vùng cư dân ven biển, người dân từ nhỏ đã quen với sóng nước và nghề đánh bắt ngoài khơi. Thuyền cá thường rời bến từ lúc trời chưa sáng, đến khi mặt trời lên cao mới trở về với đầy ắp cá, tôm và các loại hải sản theo mùa. Ngoài đánh bắt, trong huyện còn có những cơ sở làm mắm, phơi cá khô và chế biến thủy sản, giúp bảo quản sản vật để vận chuyển đi xa..", "landmarks": "Quảng Hòa làng: Cụm làng chài nằm ven biển, cư dân nhiều đời gắn bó với nghề đánh bắt thủy sản và sinh hoạt theo nhịp điệu của những chuyến thuyền ra khơi. Cô Nham bến: Bến cá chính của huyện, thuyền đánh cá thường xuyên cập bờ để đưa hải sản lên bến. Vĩnh Lộc phường: khu chế biến và trao đổi thủy sản, tập trung các cơ sở phơi khô, ướp muối và bảo quản cá tôm"}, {"name": "Vân Trung", "desc": "Nằm ở trung nam Quý Châu, Vân Trung nằm tại nơi dòng sông Nguyệt Hà đổ ra biển, có nhiều nhánh nước và luồng lạch đan xen, tạo điều kiện thuận lợi cho giao thông đường thủy. Thuyền từ vùng nội địa có thể xuôi theo sông đến đây để chuyển hàng hóa sang các tuyến vận tải ven biển. Dọc cửa sông có nhiều bến đò, kho hàng và khu chợ chuyên trao đổi lương thực, thủy sản cùng vật tư đi biển. Nhờ vị trí giao thoa giữa đường sông và đường biển, Vân Trung giữ vai trò trung chuyển quan trọng, chỉ đứng sau Thượng Dương về hoạt động thương mại.", "landmarks": "Nguyệt Hà thủy khẩu: Cửa sông nơi dòng Nguyệt Hà đổ ra vùng biển, có vị trí quan trọng đối với hoạt động vận tải đường thủy và lưu thông hàng hóa giữa nội địa với duyên hải. thương đường thủy. Thủy Vận trấn: Thị trấn hình thành quanh tuyến giao thông đường sông, tập trung nhiều bến hàng, cửa hiệu và quán trọ phục vụ thương nhân đi lại giữa nội địa và vùng biển. Quan Hà kiều: Cây cầu bắc qua một nhánh sông gần Thủy Vận trấn, nối liền hai bờ."}, {"name": "Bách Lý", "desc": "Nằm ở tây bắc Quý Châu, Bách Lý có những bãi biển trải dài, bờ cát tương đối bằng phẳng, phía trong là các thôn chài và vườn cây chịu mặn. Cư dân chủ yếu sống bằng nghề đánh cá ven bờ, thu nhặt hải sản và làm các sản phẩm thủ công phục vụ nghề biển. Những mái nhà thấp nằm san sát bên bờ, trước cửa thường phơi lưới, vá thuyền và hong khô hải sản sau mỗi chuyến đánh bắt. So với các cảng thị lớn, Bách Lý có nhịp sống bình dị hơn, song vẫn là địa phương cung cấp lượng thủy sản đáng kể cho Quý Châu.", "landmarks": "Bình Hải trấn: Thị trấn ven biển có hoạt động đánh bắt và trao đổi thủy sản tương đối phát triển, đồng thời là nơi tập trung dân cư sinh sống dọc theo vùng duyên hải. Bạch Sa thôn: Thôn chài nằm trên dải bãi cát trắng ven biển, cư dân chủ yếu làm nghề đánh cá, thu lưới và buôn bán những sản vật từ biển. Hải Thần miếu: Ngôi miếu thờ thần biển của cư dân địa phương, thường thực hiện các nghi lễ cầu bình an và thuận lợi cho những chuyến ra khơi."}, {"name": "Hàm Đan", "desc": "Nằm ở trung đông Quý Châu, Hàm Đan có địa thế thấp, nhiều đầm phá và vùng nước lợ được bao bọc bởi những dải đất ven bờ. Đây là điều kiện thuận lợi để phát triển nghề nuôi tôm, cá, cua và các loại thủy sản nước lợ. Trong huyện có những vùng đầm được phân chia thành khu nuôi trồng riêng, bên cạnh các thôn xóm chuyên làm nghề đánh bắt và thu hoạch thủy sản. Vào mùa nước thuận, sản vật từ Hàm Đan thường được vận chuyển đến các chợ lớn, trở thành nguồn hàng có giá trị đối với thương nhân địa phương.", "landmarks": "Vân Đầm: Đầm phá rộng lớn nằm gần vùng cửa biển, có hệ thống mặt nước và những dải bãi bồi đan xen, tạo điều kiện thuận lợi cho hoạt động đánh bắt và nuôi trồng thủy sản. Thủy Liên làng: Ngôi làng nằm ven đầm, cư dân chủ yếu sinh sống bằng nghề đánh bắt cá, thu hoạch thủy sản và khai thác những sản vật tự nhiên trong vùng nước lợ. Bích Vân hồ: Hồ nước nằm gần đầm phá, có dòng nước thông nối với hệ thống thủy vực xung quanh, vừa phục vụ sinh hoạt vừa là thắng cảnh Ngư Liên trại: khu nuôi trồng thủy sản tập trung, được hình thành ven vùng đầm nước, chuyên nuôi cá và những giống thủy sản thích hợp với môi trường nước lợ."}, {"name": "Tân An", "desc": "Nằm ở trung tây Quý Châu, Tân An nổi bật với những bãi cát rộng, bãi bồi ven biển và các khoảng đất thấp được hình thành qua quá trình bồi đắp tự nhiên. Ngoài nghề làm muối, cư dân còn khai thác cát, thu nhặt hải sản ven bờ và tận dụng những vùng đất bồi để trồng các loại cây chịu mặn. Những cánh đồng muối trắng trải dài dưới nắng tạo nên cảnh sắc đặc trưng của địa phương. Do nằm xa các cảng thị lớn, Tân An vẫn giữ được dáng vẻ thôn quê ven biển, dân cư sống tương đối giản dị và gắn bó với nghề truyền thống.", "landmarks": "Nam Sa bãi: Vùng bãi cát và bãi bồi trải dài ven biển, địa hình thay đổi theo thủy triều, một số khu vực được tận dụng cho hoạt động đánh bắt và khai thác sản vật ven bờ. Hải Sa thôn: Thôn nằm sát vùng duyên hải, cư dân chủ yếu sinh sống bằng nghề đánh cá, thu nhặt hải sản và các hoạt động buôn bán nhỏ phục vụ người đi biển. Nam Sa đồn: Đồn phòng thủ được xây dựng tại khu vực ven biển, bảo vệ địa phận duyên hải và duy trì an ninh trên những tuyến đường ven bờ. Triều Sinh đình: Đình ven biển được dựng làm nơi tổ chức các nghi lễ cầu an trước mùa ra khơi, người dân thường tụ họp tại đây để cầu mong biển lặng, trời yên và những chuyến đánh bắt thuận lợi."}, {"name": "Bình Lĩnh", "desc": "Nằm ở đông nam Quý Châu, Bình Lĩnh là huyện có địa thế đặc biệt, bao gồm một hòn đảo nhỏ cùng những khu dân cư ven bờ và các bến thuyền nối liền với đất liền. Cư dân chủ yếu sinh sống bằng nghề đánh bắt hải sản, nuôi trồng thủy sản ven đảo và cung cấp dịch vụ cho thuyền bè qua lại. Những vịnh nhỏ quanh đảo là nơi neo đậu tự nhiên, giúp thuyền tránh gió khi thời tiết ngoài khơi chuyển biến bất lợi. Tuy dân số không đông, Bình Lĩnh lại có vị trí đáng kể trong hệ thống giao thông và khai thác hải sản ven biển của Quý Châu.", "landmarks": "Bình Lĩnh cảng: Bến cảng nhỏ nằm ven đảo, chủ yếu phục vụ thuyền đánh cá và những chuyến vận chuyển hàng hóa giữa đảo với đất liền. Bạch Âu đảo: Hhòn đảo có nhiều chim biển sinh sống, đặc biệt là những đàn chim âu thường xuất hiện dọc theo bờ đá và các dải cát ven đảo. Thanh Đảo thủy trại: Căn cứ tuần tra được bố trí trên khu vực đảo, có nhiệm vụ theo dõi hoạt động thuyền bè và bảo vệ vùng biển lân cận. Hải Nguyệt miếu: Ngôi miếu thờ thần biển của cư dân trên đảo, thường được người dân lui tới dâng hương và cầu bình an trước những chuyến ra khơi"}]}]};
    const BONG_LOC_FULL = {"co-quan": [["TÔNG NHÂN PHỦ", "Đường quan", "Tông nhân lệnh", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["TÔNG NHÂN PHỦ", "Thuộc quan", "Tả tông chính", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["TÔNG NHÂN PHỦ", "Thuộc quan", "Hữu tông chính", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["TÔNG NHÂN PHỦ", "Thuộc quan", "Tả tông nhân", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["TÔNG NHÂN PHỦ", "Thuộc quan", "Hữu tông nhân", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["TÔNG NHÂN PHỦ", "Kinh lịch ty", "Kinh lịch", "Chính ngũ phẩm", "560 HB + 15 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Đường quan", "Tả trưởng sử", "Chính ngũ phẩm", "560 HB + 15 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Đường quan", "Hữu trưởng sử", "Chính ngũ phẩm", "560 HB + 15 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thuộc quan", "Điển bạ", "Chính cửu phẩm", "160 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thẩm lý sở", "Thẩm lý chính", "Chính lục phẩm", "400 HB + 10 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thẩm lý sở", "Thẩm lý phó", "Chính thất phẩm", "290 HB + 6 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Điển thiện sở", "Điển thiện chính", "Chính bát phẩm", "215 HB + 4 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Điển thiện sở", "Điển thiện phó", "Tòng bát phẩm", "185 HB + 3 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Phụng từ sở", "Phụng từ chính", "Chính bát phẩm", "215 HB + 4 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Phụng từ sở", "Phụng từ phó", "Tòng bát phẩm", "185 HB + 3 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Phụng từ sở", "Điển nhạc", "Chính cửu phẩm", "160 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Điển bảo sở", "Điển bảo chính", "Chính bát phẩm", "215 HB + 4 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Điển bảo sở", "Điển bảo phó", "Tòng bát phẩm", "185 HB + 3 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Kỷ thiện sở", "Kỷ thiện", "Chính bát phẩm", "215 HB + 4 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Kỷ thiện sở", "Kỷ thiện", "Chính bát phẩm", "215 HB + 4 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Lương y sở", "Lương y chính", "Chính bát phẩm", "215 HB + 4 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Lương y sở", "Lương y phó", "Tòng bát phẩm", "185 HB + 3 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Điển nghi sở", "Điển nghi chính", "Chính cửu phẩm", "160 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Điển nghi sở", "Điển nghi phó", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Công chính sở", "Công chính", "Chính bát phẩm", "215 HB + 4 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Công chính sở", "Công phó", "Tòng bát phẩm", "185 HB + 3 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thuộc quan khác", "Bạn độc", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thuộc quan khác", "Bạn độc", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thuộc quan khác", "Bạn độc", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thuộc quan khác", "còn 1 vị trí", "", ""], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thuộc quan khác", "Giáo thụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thuộc viên", "Dẫn lễ xá nhân", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thuộc viên", "Dẫn lễ xá nhân", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thương, khố", "Đại sứ", "Tạp lưu", ""], ["VƯƠNG PHỦ TRƯỞNG SỬ TY", "Thương, khố", "Phó sứ", "Tạp lưu", ""], ["TAM CÔNG VÀ TAM CÔ", "Tam công", "Thái sư", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["TAM CÔNG VÀ TAM CÔ", "Tam công", "Thái phó", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["TAM CÔNG VÀ TAM CÔ", "Tam công", "Thái bảo", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["TAM CÔNG VÀ TAM CÔ", "Tam cô", "Thiếu sư", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["TAM CÔNG VÀ TAM CÔ", "Tam cô", "Thiếu phó", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["TAM CÔNG VÀ TAM CÔ", "Tam cô", "Thiếu bảo", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["NỘI CÁC", "Nội các", "Trung Cực điện đại học sĩ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["NỘI CÁC", "Nội các", "Kiến Cực điện đại học sĩ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["NỘI CÁC", "Nội các", "Văn Hoa điện đại học sĩ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["NỘI CÁC", "Nội các", "Vũ Anh điện đại học sĩ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["NỘI CÁC", "Nội các", "Văn Uyên các đại học sĩ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["NỘI CÁC", "Nội các", "Đông các đại học sĩ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["NỘI CÁC", "Nội các", "Thủ phụ", "Theo chức quan kiêm nhiệm riêng", ""], ["NỘI CÁC", "Nội các", "Thứ phụ", "Theo chức quan kiêm nhiệm riêng", ""], ["NỘI CÁC", "Cáo sắc phòng", "Trung thư xá nhân", "Tòng thất phẩm", "250 HB + 5 HK"], ["NỘI CÁC", "Cáo sắc phòng", "Trung thư xá nhân", "Chính thất phẩm", "290 HB + 6 HK"], ["LẠI BỘ", "Đường quan", "Thượng thư", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["LẠI BỘ", "Thuộc quan", "Tả thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["LẠI BỘ", "Thuộc quan", "Hữu thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["LẠI BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["LẠI BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["LẠI BỘ", "Văn tuyển Thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["LẠI BỘ", "Văn tuyển Thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["LẠI BỘ", "Văn tuyển Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LẠI BỘ", "Văn tuyển Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LẠI BỘ", "Nghiệm phong Thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["LẠI BỘ", "Nghiệm phong Thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["LẠI BỘ", "Nghiệm phong Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LẠI BỘ", "Kê huân Thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["LẠI BỘ", "Kê huân Thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["LẠI BỘ", "Kê huân Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LẠI BỘ", "Khảo công thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["LẠI BỘ", "Khảo công thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["LẠI BỘ", "Khảo công thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LẠI BỘ", "Khảo công thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["HỘ BỘ", "Đường quan", "Thượng thư", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["HỘ BỘ", "Thuộc quan", "Tả thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["HỘ BỘ", "Thuộc quan", "Hữu thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["HỘ BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỘ BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỘ BỘ", "Ty vụ sảnh", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["HỘ BỘ", "Ty vụ sảnh", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["HỘ BỘ", "Ty vụ sảnh", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["HỘ BỘ", "Ty vụ sảnh", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["HỘ BỘ", "Chiếu ma sở", "Chiếu ma", "Chính bát phẩm", "215 HB + 4 HK"], ["HỘ BỘ", "Chiếu ma sở", "Kiểm hiệu", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Bảo sao đề cử ty", "Đề cử", "Chính bát phẩm", "215 HB + 4 HK"], ["HỘ BỘ", "Sao chỉ cục", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Bảo sao Quảng Huệ khố", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Quảng Tích khố", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Tang phạt khố", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Giáp, Ất, Bính, Đinh, Mậu tự khố", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Giáp, Ất, Bính, Đinh, Mậu tự khố", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Giáp, Ất, Bính, Đinh, Mậu tự khố", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Giáp, Ất, Bính, Đinh, Mậu tự khố", "còn 2 vị trí", "", ""], ["HỘ BỘ", "Giáp, Bính, Đinh tự khố", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỘ BỘ", "Giáp, Bính, Đinh tự khố", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỘ BỘ", "Giáp, Bính, Đinh tự khố", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỘ BỘ", "Quảng Doanh khố", "Đại sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỘ BỘ", "Thừa Vận khố", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Thái Thương ngân khố", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỘ BỘ", "Ngự Mã thương", "Đại sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["LỄ BỘ", "Đường quan", "Thượng thư", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["LỄ BỘ", "Thuộc quan", "Tả thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["LỄ BỘ", "Thuộc quan", "Hữu thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["LỄ BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["LỄ BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["LỄ BỘ", "Nghi chế Thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["LỄ BỘ", "Nghi chế Thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["LỄ BỘ", "Nghi chế Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LỄ BỘ", "Nghi chế Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LỄ BỘ", "Nghi chế Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LỄ BỘ", "Từ tế thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["LỄ BỘ", "Từ tế thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["LỄ BỘ", "Từ tế thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LỄ BỘ", "Từ tế thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LỄ BỘ", "Chủ khách Thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["LỄ BỘ", "Chủ khách Thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["LỄ BỘ", "Chủ khách Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LỄ BỘ", "Chủ khách Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LỄ BỘ", "Tinh thiện Thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["LỄ BỘ", "Tinh thiện Thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["LỄ BỘ", "Tinh thiện Thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["LỄ BỘ", "Chú ấn cục", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["LỄ BỘ", "Chú ấn cục", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["BINH BỘ", "Đường quan", "Thượng thư", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["BINH BỘ", "Thuộc quan", "Tả thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["BINH BỘ", "Thuộc quan", "Hữu thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["BINH BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["BINH BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["BINH BỘ", "Vũ tuyển thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["BINH BỘ", "Vũ tuyển thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["BINH BỘ", "Vũ tuyển thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["BINH BỘ", "Vũ tuyển thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["BINH BỘ", "Chức phương thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["BINH BỘ", "Chức phương thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["BINH BỘ", "Chức phương thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["BINH BỘ", "Chức phương thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["BINH BỘ", "Xa giá thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["BINH BỘ", "Xa giá thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["BINH BỘ", "Xa giá thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["BINH BỘ", "Xa giá thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["BINH BỘ", "Vũ khố thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["BINH BỘ", "Vũ khố thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["BINH BỘ", "Vũ khố thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["BINH BỘ", "Vũ khố thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["BINH BỘ", "Hội Đồng quán", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["BINH BỘ", "Hội Đồng quán", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["BINH BỘ", "Hội Đồng quán", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["BINH BỘ", "Đại Thông quan", "Đại sứ", "Tạp lưu", ""], ["BINH BỘ", "Đại Thông quan", "Phó sứ", "Tạp lưu", ""], ["HÌNH BỘ", "Đường quan", "Thượng thư", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["HÌNH BỘ", "Thuộc quan", "Tả thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["HÌNH BỘ", "Thuộc quan", "Hữu thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["HÌNH BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HÌNH BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HÌNH BỘ", "Ty vụ sảnh", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["HÌNH BỘ", "Ty vụ sảnh", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["HÌNH BỘ", "Ty vụ sảnh", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["HÌNH BỘ", "Ty vụ sảnh", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["HÌNH BỘ", "Ty vụ sảnh", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["HÌNH BỘ", "Chiếu ma sở", "Chiếu ma", "Chính bát phẩm", "215 HB + 4 HK"], ["HÌNH BỘ", "Chiếu ma sở", "Kiểm hiệu", "Chính cửu phẩm", "160 HB + 2 HK"], ["HÌNH BỘ", "Ty ngục ty", "Ty ngục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HÌNH BỘ", "Ty ngục ty", "Ty ngục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HÌNH BỘ", "Ty ngục ty", "Ty ngục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HÌNH BỘ", "Ty ngục ty", "còn 3 vị trí", "", ""], ["CÔNG BỘ", "Đường quan", "Thượng thư", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["CÔNG BỘ", "Thuộc quan", "Tả thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["CÔNG BỘ", "Thuộc quan", "Hữu thị lang", "Chính tam phẩm", "1.150 HB + 35 HK"], ["CÔNG BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CÔNG BỘ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CÔNG BỘ", "Doanh thiện thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["CÔNG BỘ", "Doanh thiện thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CÔNG BỘ", "Doanh thiện thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["CÔNG BỘ", "Doanh thiện thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["CÔNG BỘ", "Ngu hành thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["CÔNG BỘ", "Ngu hành thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CÔNG BỘ", "Ngu hành thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["CÔNG BỘ", "Ngu hành thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["CÔNG BỘ", "Đô thủy thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["CÔNG BỘ", "Đô thủy thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CÔNG BỘ", "Đô thủy thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["CÔNG BỘ", "Đô thủy thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["CÔNG BỘ", "Đồn điền thanh lại ty", "Lang trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["CÔNG BỘ", "Đồn điền thanh lại ty", "Viên ngoại lang", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CÔNG BỘ", "Đồn điền thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["CÔNG BỘ", "Đồn điền thanh lại ty", "Chủ sự", "Chính lục phẩm", "400 HB + 10 HK"], ["CÔNG BỘ", "Doanh thiện sở", "Sở chính", "Chính thất phẩm", "290 HB + 6 HK"], ["CÔNG BỘ", "Doanh thiện sở", "Sở phó", "Chính bát phẩm", "215 HB + 4 HK"], ["CÔNG BỘ", "Doanh thiện sở", "Sở phó", "Chính bát phẩm", "215 HB + 4 HK"], ["CÔNG BỘ", "Doanh thiện sở", "Sở thừa", "Chính cửu phẩm", "160 HB + 2 HK"], ["CÔNG BỘ", "Doanh thiện sở", "Sở thừa", "Chính cửu phẩm", "160 HB + 2 HK"], ["CÔNG BỘ", "Văn Tư viện", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["CÔNG BỘ", "Văn Tư viện", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CÔNG BỘ", "Văn Tư viện", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CÔNG BỘ", "Bảo Nguyên cục", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["CÔNG BỘ", "Quân khí cục", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["CÔNG BỘ", "Quân khí cục", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CÔNG BỘ", "Tiết Thận khố", "Đại sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CÔNG BỘ", "Chức nhiễm sở", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["CÔNG BỘ", "Tạp tạo cục", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["CÔNG BỘ", "Chức nhiễm sở", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CÔNG BỘ", "Tạp tạo cục", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["NGỰ SỬ ĐÀI", "Đường quan", "Tả đô ngự sử", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["NGỰ SỬ ĐÀI", "Đường quan", "Hữu đô ngự sử", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["NGỰ SỬ ĐÀI", "Thuộc quan", "Tả phó đô ngự sử", "Chính tam phẩm", "1.150 HB + 35 HK"], ["NGỰ SỬ ĐÀI", "Thuộc quan", "Hữu phó đô ngự sử", "Chính tam phẩm", "1.150 HB + 35 HK"], ["NGỰ SỬ ĐÀI", "Thuộc quan", "Tả thiêm đô ngự sử", "Chính tứ phẩm", "800 HB + 23 HK"], ["NGỰ SỬ ĐÀI", "Thuộc quan", "Hữu thiêm đô ngự sử", "Chính tứ phẩm", "800 HB + 23 HK"], ["NGỰ SỬ ĐÀI", "Kinh lịch ty", "Kinh lịch", "Chính lục phẩm", "400 HB + 10 HK"], ["NGỰ SỬ ĐÀI", "Kinh lịch ty", "Đô sự", "Chính thất phẩm", "290 HB + 6 HK"], ["NGỰ SỬ ĐÀI", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["NGỰ SỬ ĐÀI", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["NGỰ SỬ ĐÀI", "Chiếu ma sở", "Chiếu ma", "Chính bát phẩm", "215 HB + 4 HK"], ["NGỰ SỬ ĐÀI", "Chiếu ma sở", "Kiểm hiệu", "Chính cửu phẩm", "160 HB + 2 HK"], ["NGỰ SỬ ĐÀI", "Ty ngục ty", "Ty ngục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["NGỰ SỬ ĐÀI", "Ty ngục ty", "Giám sát ngự sử", "Chính thất phẩm", "290 HB + 6 HK"], ["NGỰ SỬ ĐÀI", "Ty ngục ty", "Giám sát ngự sử", "Chính thất phẩm", "290 HB + 6 HK"], ["NGỰ SỬ ĐÀI", "Ty ngục ty", "Giám sát ngự sử", "Chính thất phẩm", "290 HB + 6 HK"], ["NGỰ SỬ ĐÀI", "Ty ngục ty", "còn 7 vị trí", "", ""], ["NGỰ SỬ ĐÀI", "Ngoại phái", "Tuần án ngự sử", "Chính thất phẩm - Theo kỳ sai phái", "290 HB + 6 HK"], ["NGỰ SỬ ĐÀI", "Ngoại phái", "Tuần diêm, tuần tào, thanh quân ngự sử", "Chính thất phẩm - Theo kỳ sai phái", "290 HB + 6 HK"], ["LỤC KHOA", "Lại khoa", "Đô cấp sự trung", "Chính thất phẩm", "290 HB + 6 HK"], ["LỤC KHOA", "Lại khoa", "Tả cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lại khoa", "Hữu cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lại khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lại khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lại khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lại khoa", "còn 1 vị trí", "", ""], ["LỤC KHOA", "Hộ khoa", "Đô cấp sự trung", "Chính thất phẩm", "290 HB + 6 HK"], ["LỤC KHOA", "Hộ khoa", "Tả cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hộ khoa", "Hữu cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hộ khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hộ khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hộ khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hộ khoa", "còn 5 vị trí", "", ""], ["LỤC KHOA", "Lễ khoa", "Đô cấp sự trung", "Chính thất phẩm", "290 HB + 6 HK"], ["LỤC KHOA", "Lễ khoa", "Tả cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lễ khoa", "Hữu cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lễ khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lễ khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lễ khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Lễ khoa", "còn 3 vị trí", "", ""], ["LỤC KHOA", "Binh khoa", "Đô cấp sự trung", "Chính thất phẩm", "290 HB + 6 HK"], ["LỤC KHOA", "Binh khoa", "Tả cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Binh khoa", "Hữu cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Binh khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Binh khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Binh khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Binh khoa", "còn 7 vị trí", "", ""], ["LỤC KHOA", "Hình khoa", "Đô cấp sự trung", "Chính thất phẩm", "290 HB + 6 HK"], ["LỤC KHOA", "Hình khoa", "Tả cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hình khoa", "Hữu cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hình khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hình khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hình khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Hình khoa", "còn 5 vị trí", "", ""], ["LỤC KHOA", "Công khoa", "Đô cấp sự trung", "Chính thất phẩm", "290 HB + 6 HK"], ["LỤC KHOA", "Công khoa", "Tả cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Công khoa", "Hữu cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Công khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Công khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Công khoa", "Cấp sự trung", "Tòng thất phẩm", "250 HB + 5 HK"], ["LỤC KHOA", "Công khoa", "còn 1 vị trí", "", ""], ["THÔNG CHÍNH SỨ TY", "Đường quan", "Thông chính sứ", "Chính tam phẩm", "1.150 HB + 35 HK"], ["THÔNG CHÍNH SỨ TY", "Thuộc quan", "Tả thông chính", "Chính tứ phẩm", "800 HB + 23 HK"], ["THÔNG CHÍNH SỨ TY", "Thuộc quan", "Hữu thông chính", "Chính tứ phẩm", "800 HB + 23 HK"], ["THÔNG CHÍNH SỨ TY", "Thuộc quan", "Đằng hoàng hữu thông chính", "Chính tứ phẩm", "800 HB + 23 HK"], ["THÔNG CHÍNH SỨ TY", "Thuộc quan", "Tả tham nghị", "Chính ngũ phẩm", "560 HB + 15 HK"], ["THÔNG CHÍNH SỨ TY", "Thuộc quan", "Hữu tham nghị", "Chính ngũ phẩm", "560 HB + 15 HK"], ["THÔNG CHÍNH SỨ TY", "Kinh lịch ty", "Kinh lịch", "Chính thất phẩm", "290 HB + 6 HK"], ["THÔNG CHÍNH SỨ TY", "Kinh lịch ty", "Tri sự", "Chính bát phẩm", "215 HB + 4 HK"], ["HÀN LÂM VIỆN", "Đường quan", "Học sĩ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["HÀN LÂM VIỆN", "Thuộc quan", "Thị độc học sĩ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["HÀN LÂM VIỆN", "Thuộc quan", "Thị độc học sĩ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["HÀN LÂM VIỆN", "Thuộc quan", "Thị giảng học sĩ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["HÀN LÂM VIỆN", "Thuộc quan", "Thị giảng học sĩ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["HÀN LÂM VIỆN", "Thuộc quan", "Thị độc", "Chính lục phẩm", "400 HB + 10 HK"], ["HÀN LÂM VIỆN", "Thuộc quan", "Thị độc", "Chính lục phẩm", "400 HB + 10 HK"], ["HÀN LÂM VIỆN", "Thuộc quan", "Thị giảng", "Chính lục phẩm", "400 HB + 10 HK"], ["HÀN LÂM VIỆN", "Thuộc quan", "Thị giảng", "Chính lục phẩm", "400 HB + 10 HK"], ["HÀN LÂM VIỆN", "Sử quan", "Tu soạn", "Tòng lục phẩm", "340 HB + 8 HK"], ["HÀN LÂM VIỆN", "Sử quan", "Biên tu", "Chính thất phẩm", "290 HB + 6 HK"], ["HÀN LÂM VIỆN", "Sử quan", "Kiểm thảo", "Tòng thất phẩm", "250 HB + 5 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Ngũ kinh bác sĩ", "Chính bát phẩm", "215 HB + 4 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Ngũ kinh bác sĩ", "Chính bát phẩm", "215 HB + 4 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Ngũ kinh bác sĩ", "Chính bát phẩm", "215 HB + 4 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "còn 6 vị trí", "", ""], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Điển tịch", "Tòng bát phẩm", "185 HB + 3 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Điển tịch", "Tòng bát phẩm", "185 HB + 3 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Thị thư", "Chính cửu phẩm", "160 HB + 2 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Thị thư", "Chính cửu phẩm", "160 HB + 2 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Đãi chiếu", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Đãi chiếu", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "Đãi chiếu", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HÀN LÂM VIỆN", "Thuộc quan khác", "còn 3 vị trí", "", ""], ["QUỐC TỬ GIÁM", "Đường quan", "Tế tửu", "Tòng tứ phẩm", "680 HB + 19 HK"], ["QUỐC TỬ GIÁM", "Thuộc quan", "Tư nghiệp", "Chính lục phẩm", "400 HB + 10 HK"], ["QUỐC TỬ GIÁM", "Thằng khiên sảnh", "Giám thừa", "Chính bát phẩm", "215 HB + 4 HK"], ["QUỐC TỬ GIÁM", "Bác sĩ sảnh", "Ngũ kinh bác sĩ", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUỐC TỬ GIÁM", "Bác sĩ sảnh", "Ngũ kinh bác sĩ", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUỐC TỬ GIÁM", "Bác sĩ sảnh", "Ngũ kinh bác sĩ", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUỐC TỬ GIÁM", "Bác sĩ sảnh", "còn 2 vị trí", "", ""], ["QUỐC TỬ GIÁM", "Suất Tính, Tu Đạo, Thành Tâm, Chính Nghĩa, Sùng Chí, Quảng Nghiệp đường", "Trợ giáo", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUỐC TỬ GIÁM", "Suất Tính, Tu Đạo, Thành Tâm, Chính Nghĩa, Sùng Chí, Quảng Nghiệp đường", "Trợ giáo", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUỐC TỬ GIÁM", "Suất Tính, Tu Đạo, Thành Tâm, Chính Nghĩa, Sùng Chí, Quảng Nghiệp đường", "Trợ giáo", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUỐC TỬ GIÁM", "Suất Tính, Tu Đạo, Thành Tâm, Chính Nghĩa, Sùng Chí, Quảng Nghiệp đường", "còn 12 vị trí", "", ""], ["QUỐC TỬ GIÁM", "Lục đường", "Học chính", "Chính cửu phẩm", "160 HB + 2 HK"], ["QUỐC TỬ GIÁM", "Lục đường", "Học chính", "Chính cửu phẩm", "160 HB + 2 HK"], ["QUỐC TỬ GIÁM", "Lục đường", "Học chính", "Chính cửu phẩm", "160 HB + 2 HK"], ["QUỐC TỬ GIÁM", "Lục đường", "còn 7 vị trí", "", ""], ["QUỐC TỬ GIÁM", "Lục đường", "Học lục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["QUỐC TỬ GIÁM", "Lục đường", "Học lục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["QUỐC TỬ GIÁM", "Lục đường", "Học lục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["QUỐC TỬ GIÁM", "Lục đường", "còn 4 vị trí", "", ""], ["QUỐC TỬ GIÁM", "Điển bạ sảnh", "Điển bạ", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUỐC TỬ GIÁM", "Điển tịch sảnh", "Điển tịch", "Tòng cửu phẩm", "140 HB + 2 HK"], ["QUỐC TỬ GIÁM", "Chưởng soạn sảnh", "Chưởng soạn", "Chưa nhập lưu", ""], ["QUỐC TỬ GIÁM", "Chưởng soạn sảnh", "Chưởng soạn", "Chưa nhập lưu", ""], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Đông cung Tam sư", "Thái tử thái sư", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Đông cung Tam sư", "Thái tử thái phó", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Đông cung Tam sư", "Thái tử thái bảo", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Đông cung Tam thiếu", "Thái tử thiếu sư", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Đông cung Tam thiếu", "Thái tử thiếu phó", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Đông cung Tam thiếu", "Thái tử thiếu bảo", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Phụ đạo quan", "Thái tử tân khách", "Chính tam phẩm", "1.150 HB + 35 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Chiêm sự", "Chính tam phẩm", "1.150 HB + 35 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Thiếu chiêm sự", "Chính tứ phẩm", "800 HB + 23 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Thiếu chiêm sự", "Chính tứ phẩm", "800 HB + 23 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Phủ thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Phủ thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Chủ bạ", "Tòng thất phẩm", "250 HB + 5 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Lục sự", "Chính cửu phẩm", "160 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Lục sự", "Chính cửu phẩm", "160 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Thông sự xá nhân", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Chiêm sự phủ", "Thông sự xá nhân", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Đại học sĩ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Đại học sĩ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Thứ tử", "Chính ngũ phẩm", "560 HB + 15 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Thứ tử", "Chính ngũ phẩm", "560 HB + 15 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Dụ đức", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Dụ đức", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Trung doãn", "Chính lục phẩm", "400 HB + 10 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Trung doãn", "Chính lục phẩm", "400 HB + 10 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Trung doãn", "Chính lục phẩm", "400 HB + 10 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "còn 1 vị trí", "", ""], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Tán thiện", "Tòng lục phẩm", "340 HB + 8 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Tán thiện", "Tòng lục phẩm", "340 HB + 8 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Tán thiện", "Tòng lục phẩm", "340 HB + 8 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "còn 1 vị trí", "", ""], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Ty trực lang", "Tòng lục phẩm - Không thường đặt", "340 HB + 8 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Ty trực lang", "Tòng lục phẩm - Không thường đặt", "340 HB + 8 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Ty trực lang", "Tòng lục phẩm - Không thường đặt", "340 HB + 8 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "còn 1 vị trí", "", ""], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Thanh kỷ lang", "Tòng bát phẩm - Không thường đặt", "185 HB + 3 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Thanh kỷ lang", "Tòng bát phẩm - Không thường đặt", "185 HB + 3 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Ty gián", "Tòng cửu phẩm - Không thường đặt", "140 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Ty gián", "Tòng cửu phẩm - Không thường đặt", "140 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "Ty gián", "Tòng cửu phẩm - Không thường đặt", "140 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Tả, Hữu Xuân phường", "còn 1 vị trí", "", ""], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Ty kinh cục", "Tẩy mã", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Ty kinh cục", "Hiệu thư", "Chính cửu phẩm", "160 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Ty kinh cục", "Hiệu thư", "Chính cửu phẩm", "160 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Ty kinh cục", "Chính tự", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CHIÊM SỰ PHỦ VÀ ĐÔNG CUNG QUAN", "Ty kinh cục", "Chính tự", "Tòng cửu phẩm", "140 HB + 2 HK"], ["THÁI THƯỜNG TỰ", "Đường quan", "Khanh", "Chính tam phẩm", "1.150 HB + 35 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan", "Thiếu khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan", "Thiếu khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan", "Tự thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan", "Tự thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["THÁI THƯỜNG TỰ", "Điển bạ sảnh", "Điển bạ", "Chính thất phẩm", "290 HB + 6 HK"], ["THÁI THƯỜNG TỰ", "Điển bạ sảnh", "Điển bạ", "Chính thất phẩm", "290 HB + 6 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Bác sĩ", "Chính bát phẩm", "215 HB + 4 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Bác sĩ", "Chính bát phẩm", "215 HB + 4 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Hiệp luật lang", "Chính bát phẩm", "215 HB + 4 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Hiệp luật lang", "Chính bát phẩm", "215 HB + 4 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Tán lễ lang", "Chính cửu phẩm", "160 HB + 2 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Tán lễ lang", "Chính cửu phẩm", "160 HB + 2 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Tán lễ lang", "Chính cửu phẩm", "160 HB + 2 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "còn 6 vị trí", "", ""], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Ty nhạc", "Tòng cửu phẩm", "140 HB + 2 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Ty nhạc", "Tòng cửu phẩm", "140 HB + 2 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "Ty nhạc", "Tòng cửu phẩm", "140 HB + 2 HK"], ["THÁI THƯỜNG TỰ", "Thuộc quan của Điển bạ sảnh", "còn 17 vị trí", "", ""], ["THÁI THƯỜNG TỰ", "Các từ tế thự tại đàn, miếu và lăng", "Phụng tự", "Tòng thất phẩm - Mỗi thự 1 người", "250 HB + 5 HK"], ["THÁI THƯỜNG TỰ", "Các từ tế thự tại đàn, miếu và lăng", "Tự thừa", "Tòng bát phẩm - Mỗi thự 2 người", "185 HB + 3 HK"], ["THÁI THƯỜNG TỰ", "Các từ tế thự tại đàn, miếu và lăng", "Tự thừa", "Tòng bát phẩm - Mỗi thự 2 người", "185 HB + 3 HK"], ["THÁI THƯỜNG TỰ", "Hy sinh sở", "Lại mục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["THÁI THƯỜNG TỰ", "Tứ di quán", "Đề đốc thiếu khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["THÁI THƯỜNG TỰ", "Thần Lạc quán", "Đề điểm", "Chính lục phẩm", "400 HB + 10 HK"], ["QUANG LỘC TỰ", "Đường quan", "Khanh", "Tòng tam phẩm", "950 HB + 28 HK"], ["QUANG LỘC TỰ", "Thuộc quan", "Thiếu khanh", "Chính ngũ phẩm", "560 HB + 15 HK"], ["QUANG LỘC TỰ", "Thuộc quan", "Thiếu khanh", "Chính ngũ phẩm", "560 HB + 15 HK"], ["QUANG LỘC TỰ", "Thuộc quan", "Tự thừa", "Tòng lục phẩm", "340 HB + 8 HK"], ["QUANG LỘC TỰ", "Thuộc quan", "Tự thừa", "Tòng lục phẩm", "340 HB + 8 HK"], ["QUANG LỘC TỰ", "Điển bạ sảnh", "Điển bạ", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Điển bạ sảnh", "Điển bạ", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Điển bạ sảnh", "Lục sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Đại quan thự", "Thự chính", "Tòng lục phẩm", "340 HB + 8 HK"], ["QUANG LỘC TỰ", "Đại quan thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Đại quan thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Đại quan thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Đại quan thự", "còn 1 vị trí", "", ""], ["QUANG LỘC TỰ", "Đại quan thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Đại quan thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Đại quan thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Đại quan thự", "còn 1 vị trí", "", ""], ["QUANG LỘC TỰ", "Trân tu thự", "Thự chính", "Tòng lục phẩm", "340 HB + 8 HK"], ["QUANG LỘC TỰ", "Trân tu thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Trân tu thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Trân tu thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Trân tu thự", "còn 1 vị trí", "", ""], ["QUANG LỘC TỰ", "Trân tu thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Trân tu thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Trân tu thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Trân tu thự", "còn 1 vị trí", "", ""], ["QUANG LỘC TỰ", "Lương uẩn thự", "Thự chính", "Tòng lục phẩm", "340 HB + 8 HK"], ["QUANG LỘC TỰ", "Lương uẩn thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Lương uẩn thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Lương uẩn thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Lương uẩn thự", "còn 1 vị trí", "", ""], ["QUANG LỘC TỰ", "Lương uẩn thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Lương uẩn thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Lương uẩn thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Lương uẩn thự", "còn 1 vị trí", "", ""], ["QUANG LỘC TỰ", "Chưởng hải thự", "Thự chính", "Tòng lục phẩm", "340 HB + 8 HK"], ["QUANG LỘC TỰ", "Chưởng hải thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Chưởng hải thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Chưởng hải thự", "Thự thừa", "Tòng thất phẩm", "250 HB + 5 HK"], ["QUANG LỘC TỰ", "Chưởng hải thự", "còn 1 vị trí", "", ""], ["QUANG LỘC TỰ", "Chưởng hải thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Chưởng hải thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Chưởng hải thự", "Giám sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["QUANG LỘC TỰ", "Chưởng hải thự", "còn 1 vị trí", "", ""], ["QUANG LỘC TỰ", "Ty sinh ty", "Đại sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["QUANG LỘC TỰ", "Ngân khố", "Đại sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["THÁI BỘC TỰ", "Đường quan", "Khanh", "Tòng tam phẩm", "950 HB + 28 HK"], ["THÁI BỘC TỰ", "Thuộc quan", "Thiếu khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["THÁI BỘC TỰ", "Thuộc quan", "Thiếu khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["THÁI BỘC TỰ", "Thuộc quan", "Tự thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["THÁI BỘC TỰ", "Thuộc quan", "Tự thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["THÁI BỘC TỰ", "Thuộc quan", "Tự thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["THÁI BỘC TỰ", "Thuộc quan", "còn 1 vị trí", "", ""], ["THÁI BỘC TỰ", "Chủ bạ sảnh", "Chủ bạ", "Tòng thất phẩm", "250 HB + 5 HK"], ["THÁI BỘC TỰ", "Thường Doanh khố", "Đại sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỒNG LÔ TỰ", "Đường quan", "Khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["HỒNG LÔ TỰ", "Thuộc quan", "Tả thiếu khanh", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["HỒNG LÔ TỰ", "Thuộc quan", "Hữu thiếu khanh", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["HỒNG LÔ TỰ", "Thuộc quan", "Tả tự thừa", "Tòng lục phẩm", "340 HB + 8 HK"], ["HỒNG LÔ TỰ", "Thuộc quan", "Hữu tự thừa", "Tòng lục phẩm", "340 HB + 8 HK"], ["HỒNG LÔ TỰ", "Chủ bạ sảnh", "Chủ bạ", "Tòng bát phẩm", "185 HB + 3 HK"], ["HỒNG LÔ TỰ", "Ty nghi thự", "Thự thừa", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỒNG LÔ TỰ", "Ty tân thự", "Thự thừa", "Chính cửu phẩm", "160 HB + 2 HK"], ["HỒNG LÔ TỰ", "Ty tân thự", "Minh tán", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỒNG LÔ TỰ", "Ty tân thự", "Minh tán", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỒNG LÔ TỰ", "Ty tân thự", "Minh tán", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỒNG LÔ TỰ", "Ty tân thự", "còn 1 vị trí", "", ""], ["HỒNG LÔ TỰ", "Ty tân thự", "Tự ban", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỒNG LÔ TỰ", "Ty tân thự", "Tự ban", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỒNG LÔ TỰ", "Ty tân thự", "Tự ban", "Tòng cửu phẩm", "140 HB + 2 HK"], ["HỒNG LÔ TỰ", "Ty tân thự", "còn 47 vị trí", "", ""], ["ĐẠI LÝ TỰ", "Đường quan", "Đại lý tự khanh", "Chính tam phẩm", "1.150 HB + 35 HK"], ["ĐẠI LÝ TỰ", "Thuộc quan", "Tả thiếu khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["ĐẠI LÝ TỰ", "Thuộc quan", "Hữu thiếu khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["ĐẠI LÝ TỰ", "Thuộc quan", "Tả tự thừa", "Chính ngũ phẩm", "560 HB + 15 HK"], ["ĐẠI LÝ TỰ", "Thuộc quan", "Hữu tự thừa", "Chính ngũ phẩm", "560 HB + 15 HK"], ["ĐẠI LÝ TỰ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["ĐẠI LÝ TỰ", "Ty vụ sảnh", "Ty vụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["ĐẠI LÝ TỰ", "Tả tự", "Tự chính", "Chính lục phẩm", "400 HB + 10 HK"], ["ĐẠI LÝ TỰ", "Tả tự", "Tự phó", "Tòng lục phẩm", "340 HB + 8 HK"], ["ĐẠI LÝ TỰ", "Tả tự", "Tự phó", "Tòng lục phẩm", "340 HB + 8 HK"], ["ĐẠI LÝ TỰ", "Tả tự", "Bình sự", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐẠI LÝ TỰ", "Tả tự", "Bình sự", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐẠI LÝ TỰ", "Tả tự", "Bình sự", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐẠI LÝ TỰ", "Tả tự", "còn 1 vị trí", "", ""], ["ĐẠI LÝ TỰ", "Hữu tự", "Tự chính", "Chính lục phẩm", "400 HB + 10 HK"], ["ĐẠI LÝ TỰ", "Hữu tự", "Tự phó", "Tòng lục phẩm", "340 HB + 8 HK"], ["ĐẠI LÝ TỰ", "Hữu tự", "Bình sự", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐẠI LÝ TỰ", "Hữu tự", "Bình sự", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐẠI LÝ TỰ", "Hữu tự", "Bình sự", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐẠI LÝ TỰ", "Hữu tự", "còn 1 vị trí", "", ""], ["THƯỢNG BẢO TY", "Đường quan", "Khanh", "Chính ngũ phẩm", "560 HB + 15 HK"], ["THƯỢNG BẢO TY", "Thuộc quan", "Thiếu khanh", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["THƯỢNG BẢO TY", "Thuộc quan", "Ty thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["THƯỢNG BẢO TY", "Thuộc quan", "Ty thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["THƯỢNG BẢO TY", "Thuộc quan", "Ty thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["TRUNG THƯ KHOA", "Trung thư khoa", "Trung thư xá nhân", "Tòng thất phẩm", "250 HB + 5 HK"], ["TRUNG THƯ KHOA", "Trung thư khoa", "Trung thư xá nhân", "Tòng thất phẩm", "250 HB + 5 HK"], ["TRUNG THƯ KHOA", "Trung thư khoa", "Trung thư xá nhân", "Tòng thất phẩm", "250 HB + 5 HK"], ["TRUNG THƯ KHOA", "Trung thư khoa", "còn 17 vị trí", "", ""], ["TRUNG THƯ KHOA", "Văn Hoa điện đông phòng", "Trung thư xá nhân", "Tòng thất phẩm", "250 HB + 5 HK"], ["TRUNG THƯ KHOA", "Vũ Anh điện tây phòng", "Trung thư xá nhân", "Tòng thất phẩm", "250 HB + 5 HK"], ["TRUNG THƯ KHOA", "Nội các cáo sắc, chế sắc phòng", "Trung thư xá nhân", "Tòng thất phẩm", "250 HB + 5 HK"], ["HÀNH NHÂN TY", "Đường quan", "Ty chính", "Chính thất phẩm", "290 HB + 6 HK"], ["HÀNH NHÂN TY", "Thuộc quan", "Tả ty phó", "Tòng thất phẩm", "250 HB + 5 HK"], ["HÀNH NHÂN TY", "Thuộc quan", "Hữu ty phó", "Tòng thất phẩm", "250 HB + 5 HK"], ["HÀNH NHÂN TY", "Thuộc quan", "Hành nhân", "Chính bát phẩm", "215 HB + 4 HK"], ["HÀNH NHÂN TY", "Thuộc quan", "Hành nhân", "Chính bát phẩm", "215 HB + 4 HK"], ["HÀNH NHÂN TY", "Thuộc quan", "Hành nhân", "Chính bát phẩm", "215 HB + 4 HK"], ["HÀNH NHÂN TY", "Thuộc quan", "còn 34 vị trí", "", ""], ["KHÂM THIÊN GIÁM", "Đường quan", "Giám chính", "Chính ngũ phẩm", "560 HB + 15 HK"], ["KHÂM THIÊN GIÁM", "Thuộc quan", "Giám phó", "Chính lục phẩm", "400 HB + 10 HK"], ["KHÂM THIÊN GIÁM", "Thuộc quan", "Giám phó", "Chính lục phẩm", "400 HB + 10 HK"], ["KHÂM THIÊN GIÁM", "Chủ bạ sảnh", "Chủ bạ", "Chính bát phẩm", "215 HB + 4 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Xuân quan chính", "Chính lục phẩm", "400 HB + 10 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Hạ quan chính", "Chính lục phẩm", "400 HB + 10 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Trung quan chính", "Chính lục phẩm", "400 HB + 10 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Thu quan chính", "Chính lục phẩm", "400 HB + 10 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Đông quan chính", "Chính lục phẩm", "400 HB + 10 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Linh đài lang", "Tòng thất phẩm", "250 HB + 5 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Linh đài lang", "Tòng thất phẩm", "250 HB + 5 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Bảo chương chính", "Chính bát phẩm", "215 HB + 4 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Bảo chương chính", "Chính bát phẩm", "215 HB + 4 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Khiết hồ chính", "Tòng bát phẩm", "185 HB + 3 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Khiết hồ chính", "Tòng bát phẩm", "185 HB + 3 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Giám hậu", "Chính cửu phẩm", "160 HB + 2 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Giám hậu", "Chính cửu phẩm", "160 HB + 2 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Ty lịch", "Chính cửu phẩm", "160 HB + 2 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Ty lịch", "Chính cửu phẩm", "160 HB + 2 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Ty thần", "Tòng cửu phẩm", "140 HB + 2 HK"], ["KHÂM THIÊN GIÁM", "Ngũ quan", "Ty thần", "Tòng cửu phẩm", "140 HB + 2 HK"], ["THÁI Y VIỆN", "Đường quan", "Viện sứ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["THÁI Y VIỆN", "Thuộc quan", "Viện phán", "Chính lục phẩm", "400 HB + 10 HK"], ["THÁI Y VIỆN", "Thuộc quan", "Viện phán", "Chính lục phẩm", "400 HB + 10 HK"], ["THÁI Y VIỆN", "Thuộc quan", "Ngự y", "Chính bát phẩm", "215 HB + 4 HK"], ["THÁI Y VIỆN", "Thuộc quan", "Ngự y", "Chính bát phẩm", "215 HB + 4 HK"], ["THÁI Y VIỆN", "Thuộc quan", "Ngự y", "Chính bát phẩm", "215 HB + 4 HK"], ["THÁI Y VIỆN", "Thuộc quan", "còn 7 vị trí", "", ""], ["THÁI Y VIỆN", "Sinh dược khố", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["THÁI Y VIỆN", "Sinh dược khố", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Đường quan", "Tả giám chính", "Chính ngũ phẩm", "560 HB + 15 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Đường quan", "Hữu giám chính", "Chính ngũ phẩm", "560 HB + 15 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Thuộc quan", "Tả giám phó", "Chính lục phẩm", "400 HB + 10 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Thuộc quan", "Hữu giám phó", "Chính lục phẩm", "400 HB + 10 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Thuộc quan", "Tả giám thừa", "Chính thất phẩm", "290 HB + 6 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Thuộc quan", "Hữu giám thừa", "Chính thất phẩm", "290 HB + 6 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Điển bạ sảnh", "Điển bạ", "Chính cửu phẩm", "160 HB + 2 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Lương mục thự", "Điển thự", "Chính thất phẩm", "290 HB + 6 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Lương mục thự", "Thự thừa", "Chính bát phẩm", "215 HB + 4 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Lương mục thự", "Lục sự", "Chính cửu phẩm", "160 HB + 2 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Phiên dục thự", "Điển thự", "Chính thất phẩm", "290 HB + 6 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Phiên dục thự", "Thự thừa", "Chính bát phẩm", "215 HB + 4 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Phiên dục thự", "Lục sự", "Chính cửu phẩm", "160 HB + 2 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Lâm hành thự", "Điển thự", "Chính thất phẩm", "290 HB + 6 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Lâm hành thự", "Thự thừa", "Chính bát phẩm", "215 HB + 4 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Lâm hành thự", "Lục sự", "Chính cửu phẩm", "160 HB + 2 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Gia sơ thự", "Điển thự", "Chính thất phẩm", "290 HB + 6 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Gia sơ thự", "Thự thừa", "Chính bát phẩm", "215 HB + 4 HK"], ["THƯỢNG LÂM UYỂN GIÁM", "Gia sơ thự", "Lục sự", "Chính cửu phẩm", "160 HB + 2 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Giáo phường ty", "Phụng loan", "Chính cửu phẩm", "160 HB + 2 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Giáo phường ty", "Tả thiều vũ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Giáo phường ty", "Hữu thiều vũ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Giáo phường ty", "Tả ty nhạc", "Tòng cửu phẩm", "140 HB + 2 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Giáo phường ty", "Hữu ty nhạc", "Tòng cửu phẩm", "140 HB + 2 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Tăng lục ty", "Tả thiện thế", "Chính lục phẩm", "400 HB + 10 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Tăng lục ty", "Hữu thiện thế", "Chính lục phẩm", "400 HB + 10 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Tăng lục ty", "Tả xiển giáo", "Tòng lục phẩm", "340 HB + 8 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Tăng lục ty", "Hữu xiển giáo", "Tòng lục phẩm", "340 HB + 8 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Tăng lục ty", "Tả giảng kinh", "Chính bát phẩm", "215 HB + 4 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Tăng lục ty", "Hữu giảng kinh", "Chính bát phẩm", "215 HB + 4 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Tăng lục ty", "Tả giác nghĩa", "Tòng bát phẩm", "185 HB + 3 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Tăng lục ty", "Hữu giác nghĩa", "Tòng bát phẩm", "185 HB + 3 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Đạo lục ty", "Tả chính nhất", "Chính lục phẩm", "400 HB + 10 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Đạo lục ty", "Hữu chính nhất", "Chính lục phẩm", "400 HB + 10 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Đạo lục ty", "Tả diễn pháp", "Tòng lục phẩm", "340 HB + 8 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Đạo lục ty", "Hữu diễn pháp", "Tòng lục phẩm", "340 HB + 8 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Đạo lục ty", "Tả chí linh", "Chính bát phẩm", "215 HB + 4 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Đạo lục ty", "Hữu chí linh", "Chính bát phẩm", "215 HB + 4 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Đạo lục ty", "Tả huyền nghĩa", "Tòng bát phẩm", "185 HB + 3 HK"], ["GIÁO PHƯỜNG TY, TĂNG LỤC TY VÀ ĐẠO LỤC TY", "Đạo lục ty", "Hữu huyền nghĩa", "Tòng bát phẩm", "185 HB + 3 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Trung, Tả, Hữu, Tiền, Hậu quân đô đốc phủ", "Tả đô đốc", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Trung, Tả, Hữu, Tiền, Hậu quân đô đốc phủ", "Hữu đô đốc", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Ngũ quân đô đốc phủ", "Đô đốc đồng tri", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Ngũ quân đô đốc phủ", "Đô đốc thiêm sự", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Kinh lịch ty", "Kinh lịch", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Kinh lịch ty", "Kinh lịch", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Kinh lịch ty", "Kinh lịch", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Kinh lịch ty", "còn 2 vị trí", "", ""], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Kinh lịch ty", "Đô sự", "Tòng thất phẩm", "250 HB + 5 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Kinh lịch ty", "Đô sự", "Tòng thất phẩm", "250 HB + 5 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Kinh lịch ty", "Đô sự", "Tòng thất phẩm", "250 HB + 5 HK"], ["NGŨ QUÂN ĐÔ ĐỐC PHỦ", "Kinh lịch ty", "còn 2 vị trí", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Kinh doanh", "Đề đốc tổng binh quan", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Kinh doanh", "Hiệp lý nhung chính", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Ngũ quân doanh", "Tả phó tướng", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Ngũ quân doanh", "Hữu phó tướng", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Thần xu doanh", "Tả phó tướng", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Thần xu doanh", "Hữu phó tướng", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Thần cơ doanh", "Tả phó tướng", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Thần cơ doanh", "Hữu phó tướng", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Tam đại doanh", "Tham tướng, Du kích, Tá kích", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Tam đại doanh", "Tọa doanh quan, Hiệu đầu quan, Trung quân quan", "", ""], ["CÁC KINH DOANH TRONG QUÂN", "Tam đại doanh", "Thiên tổng, Bả tổng", "", ""], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Cẩm y vệ", "Chưởng vệ sự", "Chính nhị phẩm riêng", "1.600 HB + 50 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Thân quân vệ", "Danh mục 26 vệ", "12 vệ", ""], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Cẩm y vệ và các thân quân vệ", "Chỉ huy sứ", "Chính tam phẩm - Theo từng vệ", "1.150 HB + 35 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Cẩm y vệ và các thân quân vệ", "Chỉ huy đồng tri", "Tòng tam phẩm - Theo từng vệ", "950 HB + 28 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Cẩm y vệ và các thân quân vệ", "Chỉ huy thiêm sự", "Chính tứ phẩm - Theo từng vệ", "800 HB + 23 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Kinh lịch ty", "Kinh lịch", "Tòng thất phẩm - Theo từng vệ", "250 HB + 5 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Cẩm y vệ - Bắc trấn phủ ty", "Trấn phủ", "Tòng ngũ phẩm - Theo từng trấn", "470 HB + 12 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Cẩm y vệ - Nam trấn phủ ty", "Trấn phủ", "Tòng ngũ phẩm - Theo từng trấn", "470 HB + 12 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Cẩm y vệ - các thiên hộ sở", "Chính thiên hộ", "Chính ngũ phẩm - Theo từng sở", "560 HB + 15 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Cẩm y vệ - các thiên hộ sở", "Phó thiên hộ", "Tòng ngũ phẩm - Theo từng sở", "470 HB + 12 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Cẩm y vệ - các bách hộ sở", "Bách hộ", "Chính lục phẩm - Theo từng sở", "400 HB + 10 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Chỉ huy sứ", "Chính tam phẩm", "1.150 HB + 35 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Chỉ huy sứ", "Chính tam phẩm", "1.150 HB + 35 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Chỉ huy sứ", "Chính tam phẩm", "1.150 HB + 35 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "còn 2 vị trí", "", ""], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Chỉ huy đồng tri", "Tòng tam phẩm", "950 HB + 28 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Chỉ huy đồng tri", "Tòng tam phẩm", "950 HB + 28 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Chỉ huy đồng tri", "Tòng tam phẩm", "950 HB + 28 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "còn 7 vị trí", "", ""], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Chỉ huy thiêm sự", "Chính tứ phẩm", "800 HB + 23 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Chỉ huy thiêm sự", "Chính tứ phẩm", "800 HB + 23 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Chỉ huy thiêm sự", "Chính tứ phẩm", "800 HB + 23 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "còn 17 vị trí", "", ""], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Vệ trấn phủ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Vệ trấn phủ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Vệ trấn phủ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "còn 7 vị trí", "", ""], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Kinh lịch", "Tòng thất phẩm", "250 HB + 5 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Kinh lịch", "Tòng thất phẩm", "250 HB + 5 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "Kinh lịch", "Tòng thất phẩm", "250 HB + 5 HK"], ["CẨM Y VỆ VÀ CÁC THÂN QUÂN VỆ", "Phủ quân tiền vệ", "còn 2 vị trí", "", ""], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Vệ chỉ huy sứ ty", "Chỉ huy sứ", "Chính tam phẩm", "1.150 HB + 35 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Vệ chỉ huy sứ ty", "Chỉ huy đồng tri", "Tòng tam phẩm", "950 HB + 28 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Vệ chỉ huy sứ ty", "Chỉ huy đồng tri", "Tòng tam phẩm", "950 HB + 28 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Vệ chỉ huy sứ ty", "Chỉ huy thiêm sự", "Chính tứ phẩm", "800 HB + 23 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Vệ chỉ huy sứ ty", "Chỉ huy thiêm sự", "Chính tứ phẩm", "800 HB + 23 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Vệ chỉ huy sứ ty", "Chỉ huy thiêm sự", "Chính tứ phẩm", "800 HB + 23 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Vệ chỉ huy sứ ty", "còn 1 vị trí", "", ""], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Trấn phủ ty", "Vệ trấn phủ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Trấn phủ ty", "Vệ trấn phủ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Kinh lịch ty", "Kinh lịch", "Tòng thất phẩm", "250 HB + 5 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Kinh lịch ty", "Tri sự", "Chính bát phẩm", "215 HB + 4 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Kinh lịch ty", "Lại mục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Thương", "Đại sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Thương", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Thiên hộ sở", "Chính thiên hộ", "Chính ngũ phẩm", "560 HB + 15 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Thiên hộ sở", "Phó thiên hộ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Thiên hộ sở", "Phó thiên hộ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Thiên hộ sở", "Trấn phủ", "Tòng lục phẩm", "340 HB + 8 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Thiên hộ sở", "Trấn phủ", "Tòng lục phẩm", "340 HB + 8 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Thiên hộ sở", "Lại mục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "Bách hộ", "Chính lục phẩm", "400 HB + 10 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "Bách hộ", "Chính lục phẩm", "400 HB + 10 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "Bách hộ", "Chính lục phẩm", "400 HB + 10 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "còn 7 vị trí", "", ""], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "Tổng kỳ", "Chính cửu phẩm", "160 HB + 2 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "Tổng kỳ", "Chính cửu phẩm", "160 HB + 2 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "Tiểu kỳ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "Tiểu kỳ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "Tiểu kỳ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["VỆ CHỈ HUY SỨ TY VÀ THIÊN HỘ SỞ", "Bách hộ sở", "còn 7 vị trí", "", ""], ["TÂY KINH QUAN VIÊN", "Đường quan", "Phủ doãn", "Chính tam phẩm", "1.150 HB + 35 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan", "Phủ thừa", "Chính tứ phẩm", "800 HB + 23 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan", "Trị trung", "Chính ngũ phẩm", "560 HB + 15 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan", "Thông phán", "Chính lục phẩm", "400 HB + 10 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan", "Thông phán", "Chính lục phẩm", "400 HB + 10 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan", "Thông phán", "Chính lục phẩm", "400 HB + 10 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan", "còn 3 vị trí", "", ""], ["TÂY KINH QUAN VIÊN", "Thuộc quan", "Thôi quan", "Tòng lục phẩm", "340 HB + 8 HK"], ["TÂY KINH QUAN VIÊN", "Kinh lịch ty", "Kinh lịch", "Tòng thất phẩm", "250 HB + 5 HK"], ["TÂY KINH QUAN VIÊN", "Kinh lịch ty", "Tri sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["TÂY KINH QUAN VIÊN", "Chiếu ma sở", "Chiếu ma", "Tòng cửu phẩm", "140 HB + 2 HK"], ["TÂY KINH QUAN VIÊN", "Chiếu ma sở", "Kiểm hiệu", "Tòng cửu phẩm", "140 HB + 2 HK"], ["TÂY KINH QUAN VIÊN", "Nho học", "Giáo thụ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["TÂY KINH QUAN VIÊN", "Nho học", "Huấn đạo", "Tòng cửu phẩm", "140 HB + 2 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan các huyện", "Tri huyện", "Chính lục phẩm - Mỗi huyện 1 người", "400 HB + 10 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan các huyện", "Huyện thừa", "Chính thất phẩm - Mỗi huyện 2 người", "290 HB + 6 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan các huyện", "Huyện thừa", "Chính thất phẩm - Mỗi huyện 2 người", "290 HB + 6 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan các huyện", "Chủ bạ", "Chính bát phẩm", "215 HB + 4 HK"], ["TÂY KINH QUAN VIÊN", "Thuộc quan các huyện", "Điển sử", "Tòng cửu phẩm - Mỗi huyện 1 người", "140 HB + 2 HK"], ["TÂY KINH QUAN VIÊN", "Ty ngục ty", "Ty ngục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["TÂY KINH QUAN VIÊN", "Đô thuế ty", "Đại sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["TÂY KINH QUAN VIÊN", "Đô thuế ty", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "Chỉ huy", "Chính lục phẩm", "400 HB + 10 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "Chỉ huy", "Chính lục phẩm", "400 HB + 10 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "Chỉ huy", "Chính lục phẩm", "400 HB + 10 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "còn 2 vị trí", "", ""], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "Phó chỉ huy", "Chính thất phẩm", "290 HB + 6 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "Phó chỉ huy", "Chính thất phẩm", "290 HB + 6 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "Phó chỉ huy", "Chính thất phẩm", "290 HB + 6 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "còn 17 vị trí", "", ""], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "Lại mục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "Lại mục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "Lại mục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["NGŨ THÀNH BINH MÃ CHỈ HUY TY", "Trung, Đông, Tây, Nam, Bắc thành", "còn 2 vị trí", "", ""], ["PHỦ", "Đường quan", "Tả bố chính sứ", "Tòng nhị phẩm", "1.350 HB + 42 HK"], ["PHỦ", "Đường quan", "Hữu bố chính sứ", "Tòng nhị phẩm", "1.350 HB + 42 HK"], ["PHỦ", "Thuộc quan", "Tả tham chính", "Tòng tam phẩm", "950 HB + 28 HK"], ["PHỦ", "Thuộc quan", "Hữu tham chính", "Tòng tam phẩm", "950 HB + 28 HK"], ["PHỦ", "Thuộc quan", "Tả tham nghị", "Tòng tứ phẩm", "680 HB + 19 HK"], ["PHỦ", "Thuộc quan", "Hữu tham nghị", "Tòng tứ phẩm", "680 HB + 19 HK"], ["PHỦ", "Kinh lịch ty", "Kinh lịch", "Tòng lục phẩm", "340 HB + 8 HK"], ["PHỦ", "Kinh lịch ty", "Đô sự", "Tòng thất phẩm", "250 HB + 5 HK"], ["PHỦ", "Chiếu ma sở", "Chiếu ma", "Tòng bát phẩm", "185 HB + 3 HK"], ["PHỦ", "Chiếu ma sở", "Kiểm hiệu", "Chính cửu phẩm", "160 HB + 2 HK"], ["PHỦ", "Lý vấn sở", "Lý vấn", "Tòng lục phẩm", "340 HB + 8 HK"], ["PHỦ", "Lý vấn sở", "Phó lý vấn", "Tòng thất phẩm", "250 HB + 5 HK"], ["PHỦ", "Lý vấn sở", "Đề khống án độc", "Chính cửu phẩm", "160 HB + 2 HK"], ["PHỦ", "Ty ngục ty", "Ty ngục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["PHỦ", "Kho, thương", "Đại sứ", "Chính cửu phẩm - Mỗi đơn vị 1 người", "160 HB + 2 HK"], ["PHỦ", "Kho, thương", "Phó sứ", "Tòng cửu phẩm - Mỗi đơn vị 1 người", "140 HB + 2 HK"], ["PHỦ", "Tạp tạo, Quân khí, Bảo Tuyền, Chức nhiễm cục", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["PHỦ", "Tạp tạo, Quân khí, Bảo Tuyền, Chức nhiễm cục", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["PHỦ", "Tạp tạo, Quân khí, Bảo Tuyền, Chức nhiễm cục", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["PHỦ", "Tạp tạo, Quân khí, Bảo Tuyền, Chức nhiễm cục", "còn 1 vị trí", "", ""], ["PHỦ", "Tạp tạo, Quân khí, Bảo Tuyền, Chức nhiễm cục", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["PHỦ", "Tạp tạo, Quân khí, Bảo Tuyền, Chức nhiễm cục", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["PHỦ", "Tạp tạo, Quân khí, Bảo Tuyền, Chức nhiễm cục", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"], ["PHỦ", "Tạp tạo, Quân khí, Bảo Tuyền, Chức nhiễm cục", "còn 1 vị trí", "", ""], ["ĐỀ HÌNH ÁN SÁT SỨ TY", "Đường quan", "Án sát sứ", "Chính tam phẩm", "1.150 HB + 35 HK"], ["ĐỀ HÌNH ÁN SÁT SỨ TY", "Thuộc quan", "Phó sứ", "Chính tứ phẩm", "800 HB + 23 HK"], ["ĐỀ HÌNH ÁN SÁT SỨ TY", "Thuộc quan", "Thiêm sự", "Chính ngũ phẩm", "560 HB + 15 HK"], ["ĐỀ HÌNH ÁN SÁT SỨ TY", "Kinh lịch ty", "Kinh lịch", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐỀ HÌNH ÁN SÁT SỨ TY", "Kinh lịch ty", "Tri sự", "Chính bát phẩm", "215 HB + 4 HK"], ["ĐỀ HÌNH ÁN SÁT SỨ TY", "Chiếu ma sở", "Chiếu ma", "Chính cửu phẩm", "160 HB + 2 HK"], ["ĐỀ HÌNH ÁN SÁT SỨ TY", "Chiếu ma sở", "Kiểm hiệu", "Tòng cửu phẩm", "140 HB + 2 HK"], ["ĐỀ HÌNH ÁN SÁT SỨ TY", "Ty ngục ty", "Ty ngục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Đường quan", "Đô chỉ huy sứ", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Thuộc quan", "Đô chỉ huy đồng tri", "Tòng nhị phẩm", "1.350 HB + 42 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Thuộc quan", "Đô chỉ huy đồng tri", "Tòng nhị phẩm", "1.350 HB + 42 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Thuộc quan", "Đô chỉ huy thiêm sự", "Chính tam phẩm", "1.150 HB + 35 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Thuộc quan", "Đô chỉ huy thiêm sự", "Chính tam phẩm", "1.150 HB + 35 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Thuộc quan", "Đô chỉ huy thiêm sự", "Chính tam phẩm", "1.150 HB + 35 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Thuộc quan", "còn 1 vị trí", "", ""], ["ĐÔ CHỈ HUY SỨ TY", "Kinh lịch ty", "Kinh lịch", "Chính lục phẩm", "400 HB + 10 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Kinh lịch ty", "Đô sự", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Đoán sự ty", "Đoán sự", "Chính lục phẩm", "400 HB + 10 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Đoán sự ty", "Phó đoán sự", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Đoán sự ty", "Lại mục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Ty ngục ty", "Ty ngục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Kho, thương, thảo trường", "Đại sứ", "Tòng cửu phẩm - Mỗi chức 1 người mỗi đơn vị", "140 HB + 2 HK"], ["ĐÔ CHỈ HUY SỨ TY", "Kho, thương, thảo trường", "Phó sứ", "Tòng cửu phẩm - Mỗi chức 1 người mỗi đơn vị", "140 HB + 2 HK"], ["HUYỆN", "Huyện", "Tri huyện", "Chính thất phẩm", "290 HB + 6 HK"], ["HUYỆN", "Huyện", "Huyện thừa", "Chính bát phẩm", "215 HB + 4 HK"], ["HUYỆN", "Huyện", "Chủ bạ", "Chính cửu phẩm", "160 HB + 2 HK"], ["HUYỆN", "Huyện", "Điển sử", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Hành Thái bộc tự", "Khanh", "Tòng tam phẩm", "950 HB + 28 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Hành Thái bộc tự", "Thiếu khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Hành Thái bộc tự", "Tự thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Hành Thái bộc tự", "Chủ bạ", "Tòng thất phẩm", "250 HB + 5 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Uyển mã tự", "Khanh", "Tòng tam phẩm", "950 HB + 28 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Uyển mã tự", "Thiếu khanh", "Chính tứ phẩm", "800 HB + 23 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Uyển mã tự", "Tự thừa", "Chính lục phẩm", "400 HB + 10 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Uyển mã tự", "Chủ bạ", "Tòng thất phẩm", "250 HB + 5 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Mục giám thuộc Uyển mã tự", "Giám chính", "Chính cửu phẩm - Mỗi giám 1 người", "160 HB + 2 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Mục giám thuộc Uyển mã tự", "Giám phó", "Tòng cửu phẩm - Mỗi giám 1 người", "140 HB + 2 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Mục giám thuộc Uyển mã tự", "Lục sự", "Tòng cửu phẩm - Mỗi giám 1 người", "140 HB + 2 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Các uyển", "Ngự trưởng", "Tòng cửu phẩm - Mỗi uyển 1 người", "140 HB + 2 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Đô chuyển vận diêm sứ ty", "Đô chuyển vận sứ", "Tòng tam phẩm", "950 HB + 28 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Đô chuyển vận diêm sứ ty", "Đồng tri", "Tòng tứ phẩm", "680 HB + 19 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Đô chuyển vận diêm sứ ty", "Phó sứ", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Đô chuyển vận diêm sứ ty", "Phán quan", "Tòng lục phẩm", "340 HB + 8 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Kinh lịch ty thuộc Diêm vận ty", "Kinh lịch", "Tòng thất phẩm", "250 HB + 5 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Kinh lịch ty thuộc Diêm vận ty", "Tri sự", "Tòng bát phẩm", "185 HB + 3 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Diêm khóa ty, diêm thương, phê nghiệm sở", "Đại sứ", "Chưa nhập lưu - Mỗi chức 1 người mỗi đơn vị", ""], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Diêm khóa ty, diêm thương, phê nghiệm sở", "Phó sứ", "Chưa nhập lưu - Mỗi chức 1 người mỗi đơn vị", ""], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Thị bạc đề cử ty", "Đề cử", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Thị bạc đề cử ty", "Phó đề cử", "Tòng lục phẩm", "340 HB + 8 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Thị bạc đề cử ty", "Phó đề cử", "Tòng lục phẩm", "340 HB + 8 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Thị bạc đề cử ty", "Lại mục", "Tòng cửu phẩm", "140 HB + 2 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Trà mã ty", "Đại sứ", "Chính cửu phẩm", "160 HB + 2 HK"], ["CÁC CƠ QUAN CHUYÊN TRÁCH TẠI ĐỊA PHƯƠNG", "Trà mã ty", "Phó sứ", "Tòng cửu phẩm", "140 HB + 2 HK"]], "tan-quan": [["VĂN TẢN QUAN", "", "Khai phủ Nghi đồng tam ty", "Tòng nhất phẩm", "950 HB + 30 HK"], ["VĂN TẢN QUAN", "", "Đặc tiến", "Chính nhị phẩm", "800 HB + 25 HK"], ["VĂN TẢN QUAN", "", "Quang lộc Đại phu", "Tòng nhị phẩm", "675 HB + 21 HK"], ["VĂN TẢN QUAN", "", "Kim tử Quang lộc Đại phu", "Chính tam phẩm", "575 HB + 17 HK"], ["VĂN TẢN QUAN", "", "Ngân thanh Quang lộc Đại phu", "Tòng tam phẩm", "475 HB + 14 HK"], ["VĂN TẢN QUAN", "", "Chính nghị Đại phu", "Chính tứ phẩm", "400 HB + 11 HK"], ["VĂN TẢN QUAN", "", "Thông nghị Đại phu", "Tòng tứ phẩm", "340 HB + 9 HK"], ["VĂN TẢN QUAN", "", "Trung tán Đại phu", "Chính ngũ phẩm", "280 HB + 7 HK"], ["VĂN TẢN QUAN", "", "Triều nghị Đại phu", "Tòng ngũ phẩm", "235 HB + 6 HK"], ["VĂN TẢN QUAN", "", "Triều nghị Lang", "Chính lục phẩm", "200 HB + 5 HK"], ["VĂN TẢN QUAN", "", "Thừa nghị Lang", "Tòng lục phẩm", "170 HB + 4 HK"], ["VĂN TẢN QUAN", "", "Triều thỉnh Lang", "Chính thất phẩm", "145 HB + 3 HK"], ["VĂN TẢN QUAN", "", "Tuyên đức Lang", "Tòng thất phẩm", "125 HB + 2 HK"], ["VĂN TẢN QUAN", "", "Cấp sự Lang", "Chính bát phẩm", "107 HB + 2 HK"], ["VĂN TẢN QUAN", "", "Trưng sự Lang", "Tòng bát phẩm", "92 HB + 1 HK"], ["VĂN TẢN QUAN", "", "Nho lâm Lang", "Chính cửu phẩm", "80 HB + 1 HK"], ["VĂN TẢN QUAN", "", "Đăng sĩ Lang", "Tòng cửu phẩm hạ", "70 HB + 1 HK"], ["VÕ TẢN QUAN", "", "Phiêu Kỵ Đại tướng quân", "Tòng nhất phẩm", "950 HB + 30 HK"], ["VÕ TẢN QUAN", "", "Phụ Quốc Đại tướng quân", "Chính nhị phẩm", "800 HB + 25 HK"], ["VÕ TẢN QUAN", "", "Trấn Quân Đại tướng quân", "Tòng nhị phẩm", "675 HB + 21 HK"], ["VÕ TẢN QUAN", "", "Quán Quân Đại tướng quân", "Chính tam phẩm", "575 HB + 17 HK"], ["VÕ TẢN QUAN", "", "Vân Huy Tướng quân", "Tòng tam phẩm", "475 HB + 14 HK"], ["VÕ TẢN QUAN", "", "Trung Võ Tướng quân", "Chính tứ phẩm", "400 HB + 11 HK"], ["VÕ TẢN QUAN", "", "Tráng Võ Tướng quân", "Tòng tứ phẩm", "340 HB + 9 HK"], ["VÕ TẢN QUAN", "", "Định Viễn Tướng quân", "Chính ngũ phẩm", "280 HB + 7 HK"], ["VÕ TẢN QUAN", "", "Ninh Viễn Tướng quân", "Tòng ngũ phẩm", "235 HB + 6 HK"], ["VÕ TẢN QUAN", "", "Chiêu Võ Hiệu úy", "Chính lục phẩm", "200 HB + 5 HK"], ["VÕ TẢN QUAN", "", "Chấn Uy Phó úy", "Tòng lục phẩm", "170 HB + 4 HK"], ["VÕ TẢN QUAN", "", "Trí Quả Hiệu úy", "Chính thất phẩm", "145 HB + 3 HK"], ["VÕ TẢN QUAN", "", "Ngự Võ Phó úy", "Tòng thất phẩm", "125 HB + 2 HK"], ["VÕ TẢN QUAN", "", "Tuyên Tiết Hiệu úy", "Chính bát phẩm", "107 HB + 2 HK"], ["VÕ TẢN QUAN", "", "Dục Huy Phó úy", "Tòng bát phẩm", "92 HB + 1 HK"], ["VÕ TẢN QUAN", "", "Nhân Dũng Hiệu úy", "Chính cửu phẩm", "80 HB + 1 HK"], ["VÕ TẢN QUAN", "", "Bồi Nhung Phó úy", "Tòng cửu phẩm hạ", "70 HB + 1 HK"]], "hoang-that": [["TƯỚC PHONG TÔNG THÂN", "", "Hoàng thái tử", "(Trên chư vương)", "4.500 HB + 150 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Thân vương", "Chính nhất phẩm", "3.600 HB + 115 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Tự vương", "Tòng nhất phẩm", "3.000 HB + 95 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Quận vương", "Tòng nhất phẩm", "3.000 HB + 95 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Quốc công", "Tòng nhất phẩm", "2.500 HB + 80 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Quận công", "Chính nhị phẩm", "2.000 HB + 65 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Huyện công", "Tòng nhị phẩm", "1.500 HB + 48 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Huyện hầu", "Tòng tam phẩm", "1.100 HB + 35 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Huyện bá", "Chính tứ phẩm", "800 HB + 25 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Huyện tử", "Chính ngũ phẩm thượng", "550 HB + 16 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Huyện nam", "Tòng ngũ phẩm", "380 HB + 10 HK"], ["TƯỚC PHONG TÔNG THÂN", "", "Hoàng tử", "Đặc biệt", "600 HB + 18 HK"], ["TƯỚC PHONG TÔNG NỮ", "", "Đại Trưởng Công chúa", "Chính nhất phẩm", "3.200 HB + 100 HK"], ["TƯỚC PHONG TÔNG NỮ", "", "Trưởng Công chúa", "Chính nhất phẩm", "2.800 HB + 90 HK"], ["TƯỚC PHONG TÔNG NỮ", "", "Công chúa", "Chính nhất phẩm", "2.400 HB + 75 HK"], ["TƯỚC PHONG TÔNG NỮ", "", "Quận chúa", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["TƯỚC PHONG TÔNG NỮ", "", "Huyện chúa", "Chính nhị phẩm", "1.500 HB + 48 HK"], ["TƯỚC PHONG TÔNG NỮ", "", "Hoàng nữ", "Đặc biệt", "550 HB + 16 HK"]], "hau-vien": [["HẬU VIỆN", "", "Phi", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["HẬU VIỆN", "", "Lương đệ", "Chính tứ phẩm", "800 HB + 23 HK"], ["HẬU VIỆN", "", "Nhụ nhân", "Chính ngũ phẩm", "560 HB + 15 HK"], ["HẬU VIỆN", "", "Dắng thiếp", "Chính cửu phẩm", "160 HB + 2 HK"], ["ĐÔNG CUNG", "", "Hoàng thái tử phi", "Thượng phẩm", "2.800 HB + 90 HK"], ["ĐÔNG CUNG", "", "Lương đệ", "Chính tam phẩm", "1.150 HB + 35 HK"], ["ĐÔNG CUNG", "", "Lương viên", "Chính tứ phẩm", "800 HB + 23 HK"], ["ĐÔNG CUNG", "", "Thừa huy", "Chính ngũ phẩm", "560 HB + 15 HK"], ["ĐÔNG CUNG", "", "Chiêu huấn", "Chính thất phẩm", "290 HB + 6 HK"], ["ĐÔNG CUNG", "", "Phụng nghi", "Chính cửu phẩm", "160 HB + 2 HK"]], "hau-cung": [["BỔNG LỘC HẬU CUNG", "", "Hoàng Thái hậu", "Siêu phẩm", "4.500 HB + 150 HK"], ["BỔNG LỘC HẬU CUNG", "", "Hoàng hậu", "Siêu phẩm", "3.600 HB + 115 HK"], ["BỔNG LỘC HẬU CUNG", "", "Hoàng Quý phi", "Thượng phẩm", "2.800 HB + 90 HK"], ["BỔNG LỘC HẬU CUNG", "", "Tả Chiêu nghi", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["BỔNG LỘC HẬU CUNG", "", "Hữu Chiêu nghi", "Chính nhất phẩm", "2.200 HB + 70 HK"], ["BỔNG LỘC HẬU CUNG", "", "Tả Nga anh", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["BỔNG LỘC HẬU CUNG", "", "Hữu Nga anh", "Tòng nhất phẩm", "1.900 HB + 60 HK"], ["BỔNG LỘC HẬU CUNG", "", "Quý nghi", "Chính nhị phẩm", "1.600 HB + 50 HK"], ["BỔNG LỘC HẬU CUNG", "", "Quý tần", "Tòng nhị phẩm", "1.350 HB + 42 HK"], ["BỔNG LỘC HẬU CUNG", "", "Quý nhân", "Chính tam phẩm", "1.150 HB + 35 HK"], ["BỔNG LỘC HẬU CUNG", "", "Quý hoa", "Tòng tam phẩm", "950 HB + 28 HK"], ["BỔNG LỘC HẬU CUNG", "", "Tu nghi", "Chính tứ phẩm", "800 HB + 23 HK"], ["BỔNG LỘC HẬU CUNG", "", "Tu hoa", "Tòng tứ phẩm", "680 HB + 19 HK"], ["BỔNG LỘC HẬU CUNG", "", "Sung nghi", "Chính ngũ phẩm", "560 HB + 15 HK"], ["BỔNG LỘC HẬU CUNG", "", "Sung hoa", "Tòng ngũ phẩm", "470 HB + 12 HK"], ["BỔNG LỘC HẬU CUNG", "", "Trinh viên", "Chính lục phẩm", "400 HB + 10 HK"], ["BỔNG LỘC HẬU CUNG", "", "Trinh ý", "Tòng lục phẩm", "340 HB + 8 HK"], ["BỔNG LỘC HẬU CUNG", "", "Minh uyển", "Chính thất phẩm", "290 HB + 6 HK"], ["BỔNG LỘC HẬU CUNG", "", "Diễm uyển", "Tòng thất phẩm", "250 HB + 5 HK"], ["BỔNG LỘC HẬU CUNG", "", "Mỹ nhân", "Chính bát phẩm", "215 HB + 4 HK"], ["BỔNG LỘC HẬU CUNG", "", "Thải nữ", "Tòng bát phẩm", "185 HB + 3 HK"], ["BỔNG LỘC NỮ QUAN", "", "Thượng Cung", "Chính tứ phẩm", "800 HB + 23 HK"], ["BỔNG LỘC NỮ QUAN", "", "Thượng Nghi - Thượng Thực - Thượng Phục - Thượng Tẩm - Thượng Công", "Chính ngũ phẩm", "560 HB + 15 HK"], ["BỔNG LỘC NỮ QUAN", "", "Chưởng sự", "Chính lục phẩm", "400 HB + 10 HK"], ["BỔNG LỘC NỮ QUAN", "", "Điển sự", "Chính thất phẩm", "290 HB + 6 HK"], ["BỔNG LỘC NỮ QUAN", "", "Chấp sự", "Chính bát phẩm", "215 HB + 4 HK"], ["BỔNG LỘC THÁI GIÁM", "", "Tổng quản thái giám", "Chính tứ phẩm", "560 HB + 16 HK"], ["BỔNG LỘC THÁI GIÁM", "", "Phó tổng quản thái giám", "Tòng tứ phẩm", "476 HB + 13 HK"], ["BỔNG LỘC THÁI GIÁM", "", "Cung điện giám chính Lĩnh thị", "Chính ngũ phẩm", "392 HB + 10 HK"], ["BỔNG LỘC THÁI GIÁM", "", "Cung điện giám chính Thị hàm", "Chính lục phẩm", "280 HB + 7 HK"], ["BỔNG LỘC THÁI GIÁM", "", "Chấp thủ Thị hàm", "Tòng bát phẩm", "130 HB + 2 HK"], ["BỔNG LỘC CUNG NHÂN", "", "Chưởng sự cung nữ", "Chính ngũ phẩm", "392 HB + 10 HK"], ["BỔNG LỘC CUNG NHÂN", "", "Quản sự cung nữ", "Chính lục phẩm", "280 HB + 7 HK"], ["BỔNG LỘC CUNG NHÂN", "", "Cung nữ", "Tòng bát phẩm", "130 HB + 2 HK"]]};

    let activePrefChau = 'do-chau';
    let showAllChaus = false;
    let prefShowLabels = true;

    // Coordinates precisely aligned to the Song-dynasty antique-parchment artwork
    const PREF_PIN_COORDS = {
      'thuy-chau':  [19, 36, '#2c5d4c'],
      'giang-chau': [40, 28, '#2c5d4c'],
      'do-chau':    [34, 47, '#2c5d4c'],
      'luong-chau': [31, 74, '#2c5d4c'],
      'on-chau':    [75, 34, '#9b6b2f'],
      'quy-chau':   [74, 58, '#9b6b2f']
    };

    function hidePrefTooltip() {
      const tt = document.getElementById('pref-tooltip');
      if (tt) tt.classList.add('hidden');
    }

    const prefView = window.PHH_MAP_VIEW.create({
      ids: { viewport: 'pref-art-viewport', stage: 'pref-stage', zoomIn: 'pref-zoom-in', zoomOut: 'pref-zoom-out', reset: 'pref-zoom-reset', label: 'pref-zoom-label' },
      ratio: 4 / 3, pins: '.pref-pin-btn',
      onPan: hidePrefTooltip
    });
    function fitPrefLabels() {
      const stage = document.getElementById('pref-stage');
      if (!stage) return;
      const pins = [...stage.querySelectorAll('.pref-pin-btn')].sort((a, b) => b.classList.contains('active') - a.classList.contains('active'));
      window.PHH_MAP_LABELS.declutter(stage, [
        ...pins.map(p => ({ el: p.querySelector('.pref-pin-label'), pin: p, always: p.classList.contains('active') })),
        ...[...stage.querySelectorAll('.pref-cartouche'), ...stage.querySelectorAll('.pref-geo-badge')].map(el => ({ el }))
      ], stage.querySelectorAll('.pref-pin-marker'));
    }
    window.PHH_MAP_LABELS.watch(document.getElementById('pref-stage'), fitPrefLabels);

    function renderPrefPins() {
      const layer = document.getElementById('pref-pins-layer');
      if (!layer) return;
      layer.innerHTML = PREFECTURES_DATA.chaus.map(c => {
        const coord = PREF_PIN_COORDS[c.id];
        if (!coord) return '';
        const [x, y, col] = coord;
        const on = !showAllChaus && c.id === activePrefChau;
        return `<button type="button" data-pref-pin="${c.id}" class="pref-pin-btn ${on ? 'active' : ''}" style="left:${x}%;top:${y}%;" aria-label="${c.name}">
          <span class="pref-pin-marker" style="background:${on ? '#9b2f2c' : col};"></span>
          <span class="pref-pin-label">${c.name}</span>
        </button>`;
      }).join('');

      const tt = document.getElementById('pref-tooltip');
      const vp = document.getElementById('pref-art-viewport');
      layer.querySelectorAll('[data-pref-pin]').forEach(btn => {
        const cid = btn.dataset.prefPin;
        const c = PREFECTURES_DATA.chaus.find(x => x.id === cid);
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          showAllChaus = false;
          selectPrefChau(cid);
        });
        btn.addEventListener('mouseenter', (e) => {
          if (!tt || !vp || !c) return;
          const pref = PREFECTURES_DATA.prefectures.find(p => p.id === c.prefecture);
          {
            const ttPref = document.getElementById('pref-tt-pref');
            ttPref.textContent = pref ? `${pref.name} · ` : '';
            if (pref) {
              const ttHan = document.createElement('span');
              ttHan.className = 'font-cjk';
              ttHan.textContent = pref.han;
              ttPref.appendChild(ttHan);
            }
          }
          document.getElementById('pref-tt-name').textContent = c.name;
          document.getElementById('pref-tt-meta').textContent = `${c.population} · ${c.countLabel}`;
          document.getElementById('pref-tt-desc').textContent = c.desc;
          tt.classList.remove('hidden');
        });
        btn.addEventListener('mousemove', (e) => {
          if (!tt || !vp) return;
          const r = vp.getBoundingClientRect();
          const left = Math.min(r.width - 258, Math.max(12, e.clientX - r.left + 16));
          const top = Math.min(r.height - 120, Math.max(12, e.clientY - r.top + 16));
          tt.style.left = left + 'px';
          tt.style.top = top + 'px';
        });
        btn.addEventListener('mouseleave', () => {
          if (tt) tt.classList.add('hidden');
        });
      });
      fitPrefLabels();
      prefView.reveal(layer.querySelector('.pref-pin-btn.active'));
    }

    document.getElementById('pref-toggle-labels')?.addEventListener('click', (e) => {
      prefShowLabels = !prefShowLabels;
      document.getElementById('pref-stage')?.classList.toggle('hide-labels', !prefShowLabels);
      e.currentTarget.textContent = prefShowLabels ? 'Ẩn nhãn' : 'Hiện nhãn';
    });
    document.getElementById('pref-jump-districts')?.addEventListener('click', () => {
      document.getElementById('pref-districts-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    function renderPrefPills() {
      const wrap = document.getElementById('pref-quick-pills');
      if (!wrap) return;
      const pillBtn = (c) => {
        const on = !showAllChaus && c.id === activePrefChau;
        const dotCol = c.prefecture === 'truong-tin' ? '#4a8970' : '#c99446';
        return `<button type="button" data-pref-pill="${c.id}" class="inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-medium transition rounded-[2px] ${on ? 'border-silk-gold bg-silk-gold text-pine-deep font-bold shadow-md' : 'border-silk-gold/35 bg-pine-deep/85 text-[#e4ebe2] hover:border-silk-gold hover:text-silk-light'}">
          <span class="h-2 w-2 rounded-full" style="background:${on ? '#8e2b28' : dotCol};"></span>${c.name}
        </button>`;
      };
      const tinChaus = PREFECTURES_DATA.chaus.filter(c => c.prefecture === 'truong-tin');
      const ninhChaus = PREFECTURES_DATA.chaus.filter(c => c.prefecture === 'truong-ninh');
      wrap.innerHTML = `
        <span class="inline-flex items-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#c4dccf] mr-0.5">Trường Tín:</span>
        ${tinChaus.map(pillBtn).join('')}
        <span class="hidden sm:inline-block h-4 w-px bg-silk-gold/25 mx-1"></span>
        <span class="inline-flex items-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f0d9ac] mr-0.5">Trường Ninh:</span>
        ${ninhChaus.map(pillBtn).join('')}
      `;
      wrap.querySelectorAll('[data-pref-pill]').forEach(btn => {
        btn.addEventListener('click', () => {
          showAllChaus = false;
          selectPrefChau(btn.dataset.prefPill);
        });
      });
    }

    function renderPrefDistricts() {
      const tbody = document.getElementById('pref-district-tbody');
      const cnt = document.getElementById('pref-district-count');
      if (!tbody) return;
      const q = (document.getElementById('pref-search')?.value || '').trim().toLowerCase();
      const targetChaus = (showAllChaus || q) ? PREFECTURES_DATA.chaus : PREFECTURES_DATA.chaus.filter(c => c.id === activePrefChau);
      let rows = [];
      targetChaus.forEach(c => {
        c.districts.forEach(dist => {
          const hay = `${c.name} ${dist.name} ${dist.desc} ${dist.landmarks}`.toLowerCase();
          if (!q || hay.includes(q)) {
            rows.push({ cid: c.id, chau: c.name, isTin: c.prefecture === 'truong-tin', pref: c.prefecture === 'truong-tin' ? 'Trường Tín' : 'Trường Ninh', ...dist });
          }
        });
      });
      if (cnt) cnt.textContent = `Hiển thị ${rows.length} huyện` + (q ? ` khớp từ khóa "${q}"` : (showAllChaus ? ' (cả 6 châu)' : ''));
      tbody.innerHTML = rows.map(r => `
        <tr class="hover:bg-[#f2eadc] transition align-top">
          <td class="px-3 py-2.5 whitespace-nowrap">
            <button type="button" data-row-chau="${r.cid}" class="text-left group">
              <div class="font-semibold group-hover:underline ${r.isTin ? 'text-[#285042]' : 'text-[#6e4d23]'}">${r.chau}</div>
              <span class="inline-block mt-0.5 px-1.5 py-0.5 text-[10.5px] font-semibold rounded-sm ${r.isTin ? 'bg-[#e3ece6] text-[#1e3e33] border border-[#1f4438]/25' : 'bg-[#e5d8c0] text-[#5c4322] border border-[#9e804b]/35'}">${r.pref}</span>
            </button>
          </td>
          <td class="px-3 py-2.5 font-bold text-ink whitespace-nowrap">${r.name}</td>
          <td class="px-3 py-2.5 text-ink/85 leading-relaxed">${r.desc}</td>
          <td class="px-3 py-2.5 text-ink/80 leading-relaxed">${r.landmarks}</td>
        </tr>`).join('') || '<tr><td colspan="4" class="px-3 py-6 text-center text-ink-muted">Không tìm thấy huyện hay địa danh phù hợp.</td></tr>';

      tbody.querySelectorAll('[data-row-chau]').forEach(btn => {
        btn.addEventListener('click', () => {
          showAllChaus = false;
          selectPrefChau(btn.dataset.rowChau);
          document.getElementById('map-prefectures-view')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    function selectPrefChau(cid) {
      activePrefChau = cid;
      const c = PREFECTURES_DATA.chaus.find(x => x.id === cid) || PREFECTURES_DATA.chaus[0];
      const pref = PREFECTURES_DATA.prefectures.find(p => p.id === c.prefecture);
      const isTin = c.prefecture === 'truong-tin';
      const box = document.getElementById('pref-chau-detail');
      if (box) {
        box.innerHTML = `
          <div class="relative flex items-start justify-between gap-2 border-b border-ink/15 pb-3.5 overflow-hidden">
            <span class="pointer-events-none select-none absolute right-14 -top-2 font-cjk text-5xl font-bold opacity-[0.06] ${isTin ? 'text-[#285042]' : 'text-[#6e4d23]'}">${pref ? pref.han : ''}</span>
            <div class="relative">
              <div class="text-[11px] font-semibold uppercase tracking-[0.16em] ${isTin ? 'text-[#2c5d4c]' : 'text-[#6e4d23]'}">${pref ? pref.name : ''} · <span class="font-cjk">${pref ? pref.han : ''}</span></div>
              <h3 class="mt-1 font-serif-title text-2xl font-bold text-ink tracking-tight">${c.name}</h3>
            </div>
            <span class="seal-stamp px-2.5 py-1 text-[11px] font-bold shrink-0 relative">${c.countLabel}</span>
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="bg-[#eae1cf] border border-ink/10 p-2.5 text-ink"><div class="text-[10px] uppercase text-ink-muted">Dân số châu</div><div class="font-bold text-pine mt-0.5">${c.population}</div></div>
            <div class="bg-[#eae1cf] border border-ink/10 p-2.5 text-ink"><div class="text-[10px] uppercase text-ink-muted">Bờ Nguyệt Hà</div><div class="font-bold ${isTin ? 'text-[#285042]' : 'text-[#6e4d23]'} mt-0.5">${isTin ? 'Bờ tây · Giáp Bắc' : 'Bờ đông · Giáp biển'}</div></div>
          </div>
          <div class="text-xs leading-relaxed text-ink/90"><strong>Địa thế &amp; đặc điểm:</strong> ${c.desc}</div>
          <div class="text-xs leading-relaxed text-ink/90 bg-[#eae1cf] border-l-4 ${isTin ? 'border-l-[#2c5d4c]' : 'border-l-[#9b6b2f]'} p-3 border border-ink/10"><strong>Ngành nghề &amp; sản vật:</strong> ${c.econ}</div>
          ${pref ? `<div class="text-[11px] leading-relaxed text-ink-muted bg-[#f2eadc] border border-ink/10 p-3"><strong>Tổng quan ${pref.name} (${pref.population}):</strong> ${pref.summary}</div>` : ''}
        `;
      }
      const jl = document.getElementById('pref-jump-label');
      if (jl) jl.textContent = `Xem danh lục ${c.countLabel} của ${c.name}`;
      renderPrefPins();
      renderPrefPills();
      renderPrefDistricts();
    }

    document.getElementById('pref-search')?.addEventListener('input', renderPrefDistricts);
    document.getElementById('pref-show-all')?.addEventListener('click', () => {
      showAllChaus = true;
      const inp = document.getElementById('pref-search');
      if (inp) inp.value = '';
      renderPrefPins();
      renderPrefPills();
      renderPrefDistricts();
    });


    // ==================== INIT ====================
    selectCapitalPlace('tuong-hoai');
    selectPrefChau('do-chau');
    renderRefDocList();
    renderChapters();
    updateClock();
    setInterval(updateClock, 30000);
    selectPlace('can-chinh');
    renderRules();
    bindSubNav('harem-subnav', renderHarem, 'ranks');
    bindSubNav('court-subnav', renderCourt, 'ceremony');
    bindSubNav('dynasty-subnav', renderDynasty, 'royal');
    // ==================== KINH THƯƠNG CALCULATOR ====================
    function updateKinhThuongCalc() {
      const typeEl = document.getElementById('kt-calc-type');
      const revEl = document.getElementById('kt-calc-rev');
      const outEl = document.getElementById('kt-calc-out');
      if (!typeEl || !revEl || !outEl) return;
      const rev = Math.max(0, Number(revEl.value) || 0);
      const isSys = typeEl.value === 'system';
      const tax = isSys ? Math.round(rev * 0.30) : 0;
      const net = rev - tax;
      const pen1 = Math.round(rev * 0.70);
      const pen2 = Math.round(rev * 1.20);
      outEl.innerHTML = `
        <div class="space-y-1">
          <div>• Thuế tuần (${isSys ? '30%' : '0%'}): <strong class="text-seal">${tax.toLocaleString('vi-VN')} HB</strong> · Thực nhận: <strong class="text-pine">${net.toLocaleString('vi-VN')} HB</strong></div>
          <div>• Phạt vượt hạn mức lần 1 (70% + đình chỉ 1 tuần): <strong>${pen1.toLocaleString('vi-VN')} HB</strong></div>
          <div>• Phạt vượt hạn mức lần 2 / đứng tên quá số tiệm (120% + hủy tư cách): <strong class="text-seal">${pen2.toLocaleString('vi-VN')} HB</strong></div>
        </div>`;
    }
    const ktTypeEl = document.getElementById('kt-calc-type');
    const ktRevEl = document.getElementById('kt-calc-rev');
    if (ktTypeEl) ktTypeEl.addEventListener('change', updateKinhThuongCalc);
    if (ktRevEl) ktRevEl.addEventListener('input', updateKinhThuongCalc);
    const ktDocBtn = document.getElementById('kt-open-doc-btn');
    if (ktDocBtn) ktDocBtn.addEventListener('click', () => {
      activeRefSlug = 'kinh-thuong';
      currentRefGroup = 'all';
      document.querySelectorAll('.ref-group-pill').forEach(p => {
        const isAll = p.dataset.refGroup === 'all';
        p.classList.toggle('bg-silk-gold', isAll);
        p.classList.toggle('text-pine-deep', isAll);
        p.classList.toggle('border-silk-gold', isAll);
        p.classList.toggle('bg-pine-mid/60', !isAll);
        p.classList.toggle('text-ink-mist', !isAll);
      });
      switchTab('guide');
      renderRefDocList();
      const targetEl = document.getElementById('tang-kinh-cac');
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
    });

    renderMatVong();
    updateKinhThuongCalc();
    bindSubNav('mech-ext-subnav', renderMechExt, 'combat');
    bindSubNav('cgc-subnav', renderCGC, 'wheel');
    if (window.lucide) lucide.createIcons();
