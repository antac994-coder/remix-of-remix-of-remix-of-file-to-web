// Doanh tạo kiến trúc — the isometric builder behind /kien-truc. Its sprites arrive in
// window.PHH_ARCH_IMAGES and saving goes through window.PHH_ARCH_CLOUD, both set by
// src/lib/phh-arch.ts before this script is injected.
(function () {
    const ARCH_IMAGES = window.PHH_ARCH_IMAGES || {};
    // =========================================================
    // 1. CATALOG 51 TÀI NGUYÊN TỪ 10 THƯ MỤC GOOGLE DRIVE
    // =========================================================
    const ASSETS = [
      // --- LÁT NỀN (9 mẫu) ---
      { id: 'n1', name: 'Lối đá cuội sân vườn', category: 'ground', style: 'Thôn dã', w: 1, h: 1, fengShui: 1, scale: 1.02, yOffset: 0, src: ARCH_IMAGES['n1'] },
      { id: 'n2', name: 'Lối đá phiến bậc thềm', category: 'ground', style: 'Giang Nam', w: 1, h: 1, fengShui: 1, scale: 1.02, yOffset: 0, src: ARCH_IMAGES['n2'] },
      { id: 'n3', name: 'Ao nước xanh viền đá', category: 'ground', style: 'Giang Nam', w: 1, h: 1, fengShui: 2, scale: 1.02, yOffset: 0, src: ARCH_IMAGES['n3'] },
      { id: 'n4', name: 'Ao sen viền đá', category: 'ground', style: 'Cung đình', w: 1, h: 1, fengShui: 2, scale: 1.02, yOffset: 0, isWater: true, src: ARCH_IMAGES['n4'] },
      { id: 'n5', name: 'Hồ đá tự nhiên', category: 'ground', style: 'Thôn dã', w: 1, h: 1, fengShui: 1, scale: 1.02, yOffset: 0, isWater: true, src: ARCH_IMAGES['n5'] },
      { id: 'n6', name: 'Sân đá trắng lát phẳng', category: 'ground', style: 'Giang Nam', w: 1, h: 1, fengShui: 2, scale: 1.02, yOffset: 0, src: ARCH_IMAGES['n6'] },
      { id: 'n7', name: 'Sân gạch hoa văn cổ', category: 'ground', style: 'Cung đình', w: 1, h: 1, fengShui: 2, scale: 1.02, yOffset: 0, src: ARCH_IMAGES['n7'] },
      { id: 'n8', name: 'Ao cạn đặt chum', category: 'ground', style: 'Thôn dã', w: 1, h: 1, fengShui: 1, scale: 1.02, yOffset: 0, src: ARCH_IMAGES['n8'] },
      { id: 'n9', name: 'Ao cạn thuyền nhỏ', category: 'ground', style: 'Thôn dã', w: 1, h: 1, fengShui: 2, scale: 1.02, yOffset: 0, isWater: true, src: ARCH_IMAGES['n9'] },

      // --- TƯỜNG (11 mẫu) ---
      { id: 't1', name: 'Lan can gỗ chạm khắc', category: 'rail', style: 'Giang Nam', w: 1, h: 2, fengShui: 6, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['t1'] },
      { id: 't2', name: 'Bảng cáo thị tre trúc', category: 'decor', style: 'Thôn dã', w: 1, h: 3, fengShui: 10, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['t2'] },
      { id: 't3', name: 'Lan can bạch ngọc', category: 'rail', style: 'Cung đình', w: 1, h: 3, fengShui: 12, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['t3'] },
      { id: 't4', name: 'Tường đá rêu cổ', category: 'wall', style: 'Thôn dã', w: 2, h: 1, fengShui: 5, scale: 1.02, yOffset: 4, src: ARCH_IMAGES['t4'] },
      { id: 't5', name: 'Tường trắng ngói đen', category: 'wall', style: 'Giang Nam', w: 3, h: 1, fengShui: 8, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['t5'] },
      { id: 't6', name: 'Cổng vòm ngói đen', category: 'gate', style: 'Giang Nam', w: 3, h: 1, fengShui: 18, scale: 1.02, yOffset: 4, src: ARCH_IMAGES['t6'] },
      { id: 't7', name: 'Bình phong hoa viên', category: 'wall', style: 'Giang Nam', w: 3, h: 1, fengShui: 20, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['t7'] },
      { id: 't8', name: 'Tường lượn Thái Hồ thạch', category: 'decor', style: 'Giang Nam', w: 3, h: 1, fengShui: 24, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['t8'] },
      { id: 't9', name: 'Tường son ngói lưu ly', category: 'wall', style: 'Cung đình', w: 1, h: 3, fengShui: 15, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['t9'] },
      { id: 't10', name: 'Cổng cung đình long phượng', category: 'gate', style: 'Cung đình', w: 1, h: 2, fengShui: 28, scale: 1.05, yOffset: 6, src: ARCH_IMAGES['t10'] },
      { id: 't11', name: 'Bình phong son vàng hoàng gia', category: 'wall', style: 'Giang Nam', w: 3, h: 1, fengShui: 14, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['t11'] },

      // --- RÀO (7 mẫu) ---
      { id: 'r1', name: 'Cổng rào gỗ mái rêu', category: 'gate', style: 'Thôn dã', w: 1, h: 2, fengShui: 4, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['r1'] },
      { id: 'r2', name: 'Rào tre đan dây leo', category: 'rail', style: 'Thôn dã', w: 2, h: 1, fengShui: 6, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['r2'] },
      { id: 'r3', name: 'Rào trúc hoa hồng leo', category: 'rail', style: 'Giang Nam', w: 1, h: 2, fengShui: 7, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['r3'] },
      { id: 'r4', name: 'Cổng rào tre phủ lá', category: 'gate', style: 'Thôn dã', w: 2, h: 1, fengShui: 11, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['r4'] },
      { id: 'r5', name: 'Hàng rào gỗ đỏ', category: 'rail', style: 'Giang Nam', w: 2, h: 1, fengShui: 5, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['r5'] },
      { id: 'r6', name: 'Cổng rào gỗ đỏ mái ngói', category: 'gate', style: 'Cung đình', w: 2, h: 1, fengShui: 8, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['r6'] },
      { id: 'r7', name: 'Lan can gỗ chạm khắc', category: 'rail', style: 'Giang Nam', w: 1, h: 2, fengShui: 9, scale: 1.0, yOffset: 4, src: ARCH_IMAGES['r7'] },

      // --- CỔNG (9 mẫu) ---
      { id: 'c1', name: 'Cổng đá phủ tuyết', category: 'gate', style: 'Thôn dã', w: 2, h: 2, fengShui: 22, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['c1'] },
      { id: 'c2', name: 'Cầu mái ngói bắc suối', category: 'gate', style: 'Giang Nam', w: 2, h: 2, fengShui: 26, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['c2'] },
      { id: 'c3', name: 'Cổng cổ mái ngói rêu', category: 'gate', style: 'Thôn dã', w: 1, h: 2, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['c3'] },
      { id: 'c4', name: 'Cổng đá tam quan rêu', category: 'gate', style: 'Giang Nam', w: 2, h: 2, fengShui: 20, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['c4'] },
      { id: 'c5', name: 'Đại môn đá sư tử', category: 'gate', style: 'Cung đình', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['c5'] },
      { id: 'c6', name: 'Đại môn đá sư tử (đôi)', category: 'gate', style: 'Cung đình', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['c6'] },
      { id: 'c7', name: 'Cổng gỗ giàn cao', category: 'gate', style: 'Thôn dã', w: 2, h: 1, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['c7'] },
      { id: 'c8', name: 'Lầu cổng vọng gác', category: 'gate', style: 'Cung đình', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['c8'] },
      { id: 'c9', name: 'Cổng nghi môn cột đỏ', category: 'gate', style: 'Cung đình', w: 2, h: 2, fengShui: 25, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['c9'] },

      // --- BỒN HOA (16 mẫu) ---
      { id: 'bh1', name: 'Bồn hoa vàng viền đỏ', category: 'flower', style: 'Cung đình', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh1'] },
      { id: 'bh2', name: 'Tiểu cảnh hồ nước đá', category: 'flower', style: 'Giang Nam', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, isWater: true, src: ARCH_IMAGES['bh2'] },
      { id: 'bh3', name: 'Bồn lau sậy viền đỏ', category: 'flower', style: 'Thôn dã', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh3'] },
      { id: 'bh4', name: 'Thảm hoa trắng', category: 'flower', style: 'Giang Nam', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh4'] },
      { id: 'bh5', name: 'Bồn hoa cảnh mẫu 5', category: 'flower', style: 'Cung đình', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh5'] },
      { id: 'bh6', name: 'Bồn hoa cảnh mẫu 6', category: 'flower', style: 'Giang Nam', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh6'] },
      { id: 'bh7', name: 'Bồn hoa cảnh mẫu 7', category: 'flower', style: 'Thôn dã', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh7'] },
      { id: 'bh8', name: 'Bồn hoa cảnh mẫu 8', category: 'flower', style: 'Cung đình', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh8'] },
      { id: 'bh9', name: 'Bồn hoa cảnh mẫu 9', category: 'flower', style: 'Giang Nam', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh9'] },
      { id: 'bh10', name: 'Bồn hoa cảnh mẫu 10', category: 'flower', style: 'Thôn dã', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh10'] },
      { id: 'bh11', name: 'Bồn hoa cảnh mẫu 11', category: 'flower', style: 'Cung đình', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh11'] },
      { id: 'bh12', name: 'Bồn hoa cảnh mẫu 12', category: 'flower', style: 'Giang Nam', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh12'] },
      { id: 'bh13', name: 'Bồn hoa cảnh mẫu 13', category: 'flower', style: 'Thôn dã', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh13'] },
      { id: 'bh14', name: 'Bồn hoa cảnh mẫu 14', category: 'flower', style: 'Cung đình', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh14'] },
      { id: 'bh15', name: 'Bồn hoa cảnh mẫu 15', category: 'flower', style: 'Giang Nam', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh15'] },
      { id: 'bh16', name: 'Giàn hoa tử đằng', category: 'flower', style: 'Thôn dã', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bh16'] },

      // --- CÂY CỎ (32 mẫu) ---
      { id: 'cay1', name: 'Cây xanh & thảo mộc 1', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay1'] },
      { id: 'cay2', name: 'Cây ngân hạnh vàng', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay2'] },
      { id: 'cay3', name: 'Cây xanh & thảo mộc 3', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay3'] },
      { id: 'cay4', name: 'Cây xanh & thảo mộc 4', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay4'] },
      { id: 'cay5', name: 'Cây phong đỏ bonsai', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay5'] },
      { id: 'cay6', name: 'Cây xanh & thảo mộc 6', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay6'] },
      { id: 'cay7', name: 'Cây xanh & thảo mộc 7', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay7'] },
      { id: 'cay8', name: 'Cây xanh & thảo mộc 8', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay8'] },
      { id: 'cay9', name: 'Cây xanh & thảo mộc 9', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay9'] },
      { id: 'cay10', name: 'Cây xanh & thảo mộc 10', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay10'] },
      { id: 'cay11', name: 'Cây xanh & thảo mộc 11', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay11'] },
      { id: 'cay12', name: 'Cây xanh & thảo mộc 12', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay12'] },
      { id: 'cay13', name: 'Cây đào xuân nở rộ', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay13'] },
      { id: 'cay14', name: 'Bụi trúc xanh', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay14'] },
      { id: 'cay15', name: 'Cây tùng thế bonsai', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 5, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay15'] },
      { id: 'cay16', name: 'Rừng phong đỏ mùa thu', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay16'] },
      { id: 'cay17', name: 'Cụm hoa sen mặt nước', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, isWaterDecor: true, src: ARCH_IMAGES['cay17'] },
      { id: 'cay18', name: 'Cây xanh & thảo mộc 18', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay18'] },
      { id: 'cay19', name: 'Cây xanh & thảo mộc 19', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay19'] },
      { id: 'cay20', name: 'Cây thông cổ thụ', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay20'] },
      { id: 'cay21', name: 'Cây xanh & thảo mộc 21', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay21'] },
      { id: 'cay22', name: 'Cây xanh & thảo mộc 22', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay22'] },
      { id: 'cay23', name: 'Cây xanh & thảo mộc 23', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay23'] },
      { id: 'cay24', name: 'Cây liễu rủ ven hồ', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay24'] },
      { id: 'cay25', name: 'Cây xanh & thảo mộc 25', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay25'] },
      { id: 'cay26', name: 'Cây xanh & thảo mộc 26', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay26'] },
      { id: 'cay27', name: 'Cây xanh & thảo mộc 27', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay27'] },
      { id: 'cay28', name: 'Cây xanh & thảo mộc 28', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay28'] },
      { id: 'cay29', name: 'Hoa sen nở rộ', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, isWaterDecor: true, src: ARCH_IMAGES['cay29'] },
      { id: 'cay30', name: 'Cây xanh & thảo mộc 30', category: 'tree', style: 'Giang Nam', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay30'] },
      { id: 'cay31', name: 'Chậu bonsai tùng đá', category: 'tree', style: 'Thôn dã', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay31'] },
      { id: 'cay32', name: 'Cây xanh & thảo mộc 32', category: 'tree', style: 'Cung đình', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['cay32'] },

      // --- TRANG TRÍ (34 mẫu) ---
      { id: 'tt1', name: 'Mẹt phơi nông sản', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt1'] },
      { id: 'tt2', name: 'Non bộ đá mây phủ', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt2'] },
      { id: 'tt3', name: 'Ao sen góc lan can đá', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, isWater: true, src: ARCH_IMAGES['tt3'] },
      { id: 'tt4', name: 'Đèn đá cổ sân vườn', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt4'] },
      { id: 'tt5', name: 'Thuyền buồm cổ', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, requiresWater: true, src: ARCH_IMAGES['tt5'] },
      { id: 'tt6', name: 'Cầu đá bắc qua suối', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt6'] },
      { id: 'tt7', name: 'Tiểu cảnh trang trí 7', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt7'] },
      { id: 'tt8', name: 'Thuyền chài bến nước', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, requiresWater: true, src: ARCH_IMAGES['tt8'] },
      { id: 'tt9', name: 'Tiểu cảnh trang trí 9', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt9'] },
      { id: 'tt10', name: 'Thác nước non bộ', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt10'] },
      { id: 'tt11', name: 'Tiểu cảnh trang trí 11', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt11'] },
      { id: 'tt12', name: 'Tượng đá thiền sư', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt12'] },
      { id: 'tt13', name: 'Tượng đá văn quan', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt13'] },
      { id: 'tt14', name: 'Tiểu cảnh trang trí 14', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt14'] },
      { id: 'tt15', name: 'Giàn phơi tôm lớn', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt15'] },
      { id: 'tt16', name: 'Tiểu cảnh trang trí 16', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt16'] },
      { id: 'tt17', name: 'Tiểu cảnh trang trí 17', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt17'] },
      { id: 'tt18', name: 'Tiểu cảnh trang trí 18', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt18'] },
      { id: 'tt19', name: 'Tiểu cảnh trang trí 19', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt19'] },
      { id: 'tt20', name: 'Tiểu cảnh trang trí 20', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt20'] },
      { id: 'tt21', name: 'Tiểu cảnh trang trí 21', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt21'] },
      { id: 'tt22', name: 'Tiểu cảnh trang trí 22', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt22'] },
      { id: 'tt23', name: 'Tiểu cảnh trang trí 23', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt23'] },
      { id: 'tt24', name: 'Tiểu cảnh trang trí 24', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt24'] },
      { id: 'tt25', name: 'Tiểu cảnh trang trí 25', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt25'] },
      { id: 'tt26', name: 'Hồ trúc cầu đá nhỏ', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt26'] },
      { id: 'tt27', name: 'Tiểu cảnh trang trí 27', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt27'] },
      { id: 'tt28', name: 'Tiểu cảnh trang trí 28', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt28'] },
      { id: 'tt29', name: 'Đèn đá cổ điển', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt29'] },
      { id: 'tt30', name: 'Cột đèn lồng phố cổ', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt30'] },
      { id: 'tt31', name: 'Tiểu cảnh trang trí 31', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt31'] },
      { id: 'tt32', name: 'Tiểu cảnh trang trí 32', category: 'decor', style: 'Cung đình', w: 1, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt32'] },
      { id: 'tt33', name: 'Tiểu cảnh trang trí 33', category: 'decor', style: 'Giang Nam', w: 1, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt33'] },
      { id: 'tt34', name: 'Tiểu cảnh trang trí 34', category: 'decor', style: 'Thôn dã', w: 1, h: 1, fengShui: 8, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tt34'] },

      // --- BÁCH TÍNH (171 mẫu) ---
      { id: 'bt1', name: 'Kiến trúc Bách tính 1', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt1'] },
      { id: 'bt2', name: 'Kiến trúc Bách tính 2', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt2'] },
      { id: 'bt3', name: 'Kiến trúc Bách tính 3', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt3'] },
      { id: 'bt4', name: 'Kiến trúc Bách tính 4', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt4'] },
      { id: 'bt5', name: 'Nhà tranh sân vườn', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt5'] },
      { id: 'bt6', name: 'Kiến trúc Bách tính 6', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt6'] },
      { id: 'bt7', name: 'Kiến trúc Bách tính 7', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt7'] },
      { id: 'bt8', name: 'Xưởng nhuộm vải dân dã', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt8'] },
      { id: 'bt9', name: 'Kiến trúc Bách tính 9', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt9'] },
      { id: 'bt10', name: 'Kiến trúc Bách tính 10', category: 'building', style: 'Thôn dã', w: 3, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt10'] },
      { id: 'bt11', name: 'Kiến trúc Bách tính 11', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt11'] },
      { id: 'bt12', name: 'Nhà gỗ mái ngói sân gạch', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt12'] },
      { id: 'bt13', name: 'Kiến trúc Bách tính 13', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt13'] },
      { id: 'bt14', name: 'Kiến trúc Bách tính 14', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt14'] },
      { id: 'bt15', name: 'Chòi gỗ bến thuyền', category: 'building', style: 'Thôn dã', w: 2, h: 1, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt15'] },
      { id: 'bt16', name: 'Kiến trúc Bách tính 16', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt16'] },
      { id: 'bt17', name: 'Nhà tranh thôn dã', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt17'] },
      { id: 'bt18', name: 'Thuyền rồng lễ hội', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, requiresWater: true, src: ARCH_IMAGES['bt18'] },
      { id: 'bt19', name: 'Kiến trúc Bách tính 19', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt19'] },
      { id: 'bt20', name: 'Kiến trúc Bách tính 20', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt20'] },
      { id: 'bt21', name: 'Kiến trúc Bách tính 21', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt21'] },
      { id: 'bt22', name: 'Kiến trúc Bách tính 22', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt22'] },
      { id: 'bt23', name: 'Kiến trúc Bách tính 23', category: 'building', style: 'Thôn dã', w: 3, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt23'] },
      { id: 'bt24', name: 'Kiến trúc Bách tính 24', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt24'] },
      { id: 'bt25', name: 'Thư phòng sân vườn', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt25'] },
      { id: 'bt26', name: 'Kiến trúc Bách tính 26', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt26'] },
      { id: 'bt27', name: 'Kiến trúc Bách tính 27', category: 'building', style: 'Thôn dã', w: 2, h: 1, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt27'] },
      { id: 'bt28', name: 'Kiến trúc Bách tính 28', category: 'building', style: 'Thôn dã', w: 3, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt28'] },
      { id: 'bt29', name: 'Kiến trúc Bách tính 29', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt29'] },
      { id: 'bt30', name: 'Kiến trúc Bách tính 30', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt30'] },
      { id: 'bt31', name: 'Kiến trúc Bách tính 31', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt31'] },
      { id: 'bt32', name: 'Kiến trúc Bách tính 32', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt32'] },
      { id: 'bt33', name: 'Thuyền rước đèn lồng', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, requiresWater: true, src: ARCH_IMAGES['bt33'] },
      { id: 'bt34', name: 'Kiến trúc Bách tính 34', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt34'] },
      { id: 'bt35', name: 'Thủy đình ven hồ', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt35'] },
      { id: 'bt36', name: 'Kiến trúc Bách tính 36', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt36'] },
      { id: 'bt37', name: 'Kiến trúc Bách tính 37', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt37'] },
      { id: 'bt38', name: 'Nhà tranh cây xanh', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt38'] },
      { id: 'bt39', name: 'Kiến trúc Bách tính 39', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt39'] },
      { id: 'bt40', name: 'Kiến trúc Bách tính 40', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt40'] },
      { id: 'bt41', name: 'Kiến trúc Bách tính 41', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt41'] },
      { id: 'bt42', name: 'Kiến trúc Bách tính 42', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt42'] },
      { id: 'bt43', name: 'Kiến trúc Bách tính 43', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt43'] },
      { id: 'bt44', name: 'Kiến trúc Bách tính 44', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt44'] },
      { id: 'bt45', name: 'Chòi trà rừng trúc', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt45'] },
      { id: 'bt46', name: 'Kiến trúc Bách tính 46', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt46'] },
      { id: 'bt47', name: 'Trà lâu hai tầng', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt47'] },
      { id: 'bt48', name: 'Kiến trúc Bách tính 48', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt48'] },
      { id: 'bt49', name: 'Kiến trúc Bách tính 49', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt49'] },
      { id: 'bt50', name: 'Kiến trúc Bách tính 50', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt50'] },
      { id: 'bt51', name: 'Kiến trúc Bách tính 51', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt51'] },
      { id: 'bt52', name: 'Kiến trúc Bách tính 52', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt52'] },
      { id: 'bt53', name: 'Kiến trúc Bách tính 53', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt53'] },
      { id: 'bt54', name: 'Kiến trúc Bách tính 54', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt54'] },
      { id: 'bt55', name: 'Kiến trúc Bách tính 55', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt55'] },
      { id: 'bt56', name: 'Kiến trúc Bách tính 56', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt56'] },
      { id: 'bt57', name: 'Kiến trúc Bách tính 57', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt57'] },
      { id: 'bt58', name: 'Kiến trúc Bách tính 58', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt58'] },
      { id: 'bt59', name: 'Kiến trúc Bách tính 59', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt59'] },
      { id: 'bt60', name: 'Kiến trúc Bách tính 60', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt60'] },
      { id: 'bt61', name: 'Kiến trúc Bách tính 61', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt61'] },
      { id: 'bt62', name: 'Kiến trúc Bách tính 62', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt62'] },
      { id: 'bt63', name: 'Kiến trúc Bách tính 63', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt63'] },
      { id: 'bt64', name: 'Kiến trúc Bách tính 64', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt64'] },
      { id: 'bt65', name: 'Kiến trúc Bách tính 65', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt65'] },
      { id: 'bt66', name: 'Kiến trúc Bách tính 66', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt66'] },
      { id: 'bt67', name: 'Kiến trúc Bách tính 67', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt67'] },
      { id: 'bt68', name: 'Kiến trúc Bách tính 68', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt68'] },
      { id: 'bt69', name: 'Kiến trúc Bách tính 69', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt69'] },
      { id: 'bt70', name: 'Kiến trúc Bách tính 70', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt70'] },
      { id: 'bt71', name: 'Kiến trúc Bách tính 71', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt71'] },
      { id: 'bt72', name: 'Kiến trúc Bách tính 72', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt72'] },
      { id: 'bt73', name: 'Kiến trúc Bách tính 73', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt73'] },
      { id: 'bt74', name: 'Kiến trúc Bách tính 74', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt74'] },
      { id: 'bt75', name: 'Kiến trúc Bách tính 75', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt75'] },
      { id: 'bt76', name: 'Kiến trúc Bách tính 76', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt76'] },
      { id: 'bt77', name: 'Kiến trúc Bách tính 77', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt77'] },
      { id: 'bt78', name: 'Kiến trúc Bách tính 78', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt78'] },
      { id: 'bt79', name: 'Kiến trúc Bách tính 79', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt79'] },
      { id: 'bt80', name: 'Kiến trúc Bách tính 80', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt80'] },
      { id: 'bt81', name: 'Kiến trúc Bách tính 81', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt81'] },
      { id: 'bt82', name: 'Kiến trúc Bách tính 82', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt82'] },
      { id: 'bt83', name: 'Kiến trúc Bách tính 83', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt83'] },
      { id: 'bt84', name: 'Kiến trúc Bách tính 84', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt84'] },
      { id: 'bt85', name: 'Kiến trúc Bách tính 85', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt85'] },
      { id: 'bt86', name: 'Kiến trúc Bách tính 86', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt86'] },
      { id: 'bt87', name: 'Kiến trúc Bách tính 87', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt87'] },
      { id: 'bt88', name: 'Kiến trúc Bách tính 88', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt88'] },
      { id: 'bt89', name: 'Kiến trúc Bách tính 89', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt89'] },
      { id: 'bt90', name: 'Kiến trúc Bách tính 90', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt90'] },
      { id: 'bt91', name: 'Kiến trúc Bách tính 91', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt91'] },
      { id: 'bt92', name: 'Kiến trúc Bách tính 92', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt92'] },
      { id: 'bt93', name: 'Kiến trúc Bách tính 93', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt93'] },
      { id: 'bt94', name: 'Kiến trúc Bách tính 94', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt94'] },
      { id: 'bt95', name: 'Kiến trúc Bách tính 95', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt95'] },
      { id: 'bt96', name: 'Kiến trúc Bách tính 96', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt96'] },
      { id: 'bt97', name: 'Kiến trúc Bách tính 97', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt97'] },
      { id: 'bt98', name: 'Kiến trúc Bách tính 98', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt98'] },
      { id: 'bt99', name: 'Kiến trúc Bách tính 99', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt99'] },
      { id: 'bt100', name: 'Kiến trúc Bách tính 100', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt100'] },
      { id: 'bt101', name: 'Kiến trúc Bách tính 101', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt101'] },
      { id: 'bt102', name: 'Kiến trúc Bách tính 102', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt102'] },
      { id: 'bt103', name: 'Kiến trúc Bách tính 103', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt103'] },
      { id: 'bt104', name: 'Kiến trúc Bách tính 104', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt104'] },
      { id: 'bt105', name: 'Kiến trúc Bách tính 105', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt105'] },
      { id: 'bt106', name: 'Kiến trúc Bách tính 106', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt106'] },
      { id: 'bt107', name: 'Kiến trúc Bách tính 107', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt107'] },
      { id: 'bt108', name: 'Kiến trúc Bách tính 108', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt108'] },
      { id: 'bt109', name: 'Kiến trúc Bách tính 109', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt109'] },
      { id: 'bt110', name: 'Kiến trúc Bách tính 110', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt110'] },
      { id: 'bt111', name: 'Kiến trúc Bách tính 111', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt111'] },
      { id: 'bt112', name: 'Kiến trúc Bách tính 112', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt112'] },
      { id: 'bt113', name: 'Kiến trúc Bách tính 113', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt113'] },
      { id: 'bt114', name: 'Kiến trúc Bách tính 114', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt114'] },
      { id: 'bt115', name: 'Kiến trúc Bách tính 115', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt115'] },
      { id: 'bt116', name: 'Kiến trúc Bách tính 116', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt116'] },
      { id: 'bt117', name: 'Kiến trúc Bách tính 117', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt117'] },
      { id: 'bt118', name: 'Kiến trúc Bách tính 118', category: 'building', style: 'Thôn dã', w: 2, h: 1, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt118'] },
      { id: 'bt119', name: 'Kiến trúc Bách tính 119', category: 'building', style: 'Thôn dã', w: 2, h: 1, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt119'] },
      { id: 'bt120', name: 'Kiến trúc Bách tính 120', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt120'] },
      { id: 'bt121', name: 'Kiến trúc Bách tính 121', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt121'] },
      { id: 'bt122', name: 'Kiến trúc Bách tính 122', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt122'] },
      { id: 'bt123', name: 'Kiến trúc Bách tính 123', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt123'] },
      { id: 'bt124', name: 'Kiến trúc Bách tính 124', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt124'] },
      { id: 'bt125', name: 'Kiến trúc Bách tính 125', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt125'] },
      { id: 'bt126', name: 'Kiến trúc Bách tính 126', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt126'] },
      { id: 'bt127', name: 'Kiến trúc Bách tính 127', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt127'] },
      { id: 'bt128', name: 'Kiến trúc Bách tính 128', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt128'] },
      { id: 'bt129', name: 'Kiến trúc Bách tính 129', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt129'] },
      { id: 'bt130', name: 'Kiến trúc Bách tính 130', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt130'] },
      { id: 'bt131', name: 'Kiến trúc Bách tính 131', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt131'] },
      { id: 'bt132', name: 'Kiến trúc Bách tính 132', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt132'] },
      { id: 'bt133', name: 'Kiến trúc Bách tính 133', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt133'] },
      { id: 'bt134', name: 'Kiến trúc Bách tính 134', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt134'] },
      { id: 'bt135', name: 'Kiến trúc Bách tính 135', category: 'building', style: 'Thôn dã', w: 2, h: 1, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt135'] },
      { id: 'bt136', name: 'Kiến trúc Bách tính 136', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt136'] },
      { id: 'bt137', name: 'Kiến trúc Bách tính 137', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt137'] },
      { id: 'bt138', name: 'Kiến trúc Bách tính 138', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt138'] },
      { id: 'bt139', name: 'Kiến trúc Bách tính 139', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt139'] },
      { id: 'bt140', name: 'Kiến trúc Bách tính 140', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt140'] },
      { id: 'bt141', name: 'Kiến trúc Bách tính 141', category: 'building', style: 'Thôn dã', w: 3, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt141'] },
      { id: 'bt142', name: 'Kiến trúc Bách tính 142', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt142'] },
      { id: 'bt143', name: 'Kiến trúc Bách tính 143', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt143'] },
      { id: 'bt144', name: 'Kiến trúc Bách tính 144', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt144'] },
      { id: 'bt145', name: 'Kiến trúc Bách tính 145', category: 'building', style: 'Thôn dã', w: 3, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt145'] },
      { id: 'bt146', name: 'Kiến trúc Bách tính 146', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt146'] },
      { id: 'bt147', name: 'Kiến trúc Bách tính 147', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt147'] },
      { id: 'bt148', name: 'Kiến trúc Bách tính 148', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt148'] },
      { id: 'bt149', name: 'Kiến trúc Bách tính 149', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt149'] },
      { id: 'bt150', name: 'Kiến trúc Bách tính 150', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt150'] },
      { id: 'bt151', name: 'Kiến trúc Bách tính 151', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt151'] },
      { id: 'bt152', name: 'Kiến trúc Bách tính 152', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt152'] },
      { id: 'bt153', name: 'Kiến trúc Bách tính 153', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt153'] },
      { id: 'bt154', name: 'Kiến trúc Bách tính 154', category: 'building', style: 'Thôn dã', w: 3, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt154'] },
      { id: 'bt155', name: 'Kiến trúc Bách tính 155', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt155'] },
      { id: 'bt156', name: 'Kiến trúc Bách tính 156', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt156'] },
      { id: 'bt157', name: 'Kiến trúc Bách tính 157', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt157'] },
      { id: 'bt158', name: 'Kiến trúc Bách tính 158', category: 'building', style: 'Thôn dã', w: 3, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt158'] },
      { id: 'bt159', name: 'Kiến trúc Bách tính 159', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt159'] },
      { id: 'bt160', name: 'Kiến trúc Bách tính 160', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt160'] },
      { id: 'bt161', name: 'Kiến trúc Bách tính 161', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt161'] },
      { id: 'bt162', name: 'Kiến trúc Bách tính 162', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt162'] },
      { id: 'bt163', name: 'Kiến trúc Bách tính 163', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt163'] },
      { id: 'bt164', name: 'Kiến trúc Bách tính 164', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt164'] },
      { id: 'bt165', name: 'Kiến trúc Bách tính 165', category: 'building', style: 'Thôn dã', w: 2, h: 1, fengShui: 17, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt165'] },
      { id: 'bt166', name: 'Kiến trúc Bách tính 166', category: 'building', style: 'Thôn dã', w: 1, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt166'] },
      { id: 'bt167', name: 'Kiến trúc Bách tính 167', category: 'building', style: 'Thôn dã', w: 2, h: 3, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt167'] },
      { id: 'bt168', name: 'Kiến trúc Bách tính 168', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt168'] },
      { id: 'bt169', name: 'Kiến trúc Bách tính 169', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt169'] },
      { id: 'bt170', name: 'Kiến trúc Bách tính 170', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt170'] },
      { id: 'bt171', name: 'Kiến trúc Bách tính 171', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 15, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt171'] },

      // --- TRUNG LƯU QUAN LẠI (25 mẫu) ---
      { id: 'tl1', name: 'Phủ viện Giang Nam', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 23, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl1'] },
      { id: 'tl2', name: 'Lầu gác đèn lồng đỏ', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 24, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl2'] },
      { id: 'tl3', name: 'Quần thể nhà cổ bậc thang', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 25, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl3'] },
      { id: 'tl4', name: 'Phủ đệ Trung lưu 4', category: 'building', style: 'Giang Nam', w: 1, h: 2, fengShui: 26, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl4'] },
      { id: 'tl5', name: 'Tứ hợp viện hồ trung tâm', category: 'building', style: 'Giang Nam', w: 2, h: 1, fengShui: 27, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl5'] },
      { id: 'tl6', name: 'Phủ đệ Trung lưu 6', category: 'building', style: 'Giang Nam', w: 1, h: 2, fengShui: 28, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl6'] },
      { id: 'tl7', name: 'Thủy đình bát giác', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 26, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl7'] },
      { id: 'tl8', name: 'Phủ đệ Trung lưu 8', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 22, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl8'] },
      { id: 'tl9', name: 'Phủ đệ Trung lưu 9', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 23, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl9'] },
      { id: 'tl10', name: 'Đình hóng mát bên hồ', category: 'building', style: 'Giang Nam', w: 1, h: 2, fengShui: 24, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl10'] },
      { id: 'tl11', name: 'Phủ đệ Trung lưu 11', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 25, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl11'] },
      { id: 'tl12', name: 'Phủ đệ Trung lưu 12', category: 'building', style: 'Giang Nam', w: 2, h: 3, fengShui: 26, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl12'] },
      { id: 'tl13', name: 'Sơn trang mái ngói đỏ', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 24, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl13'] },
      { id: 'tl14', name: 'Phủ đệ Trung lưu 14', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 28, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl14'] },
      { id: 'tl15', name: 'Phủ đệ Trung lưu 15', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 29, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl15'] },
      { id: 'tl16', name: 'Phủ đệ Trung lưu 16', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 22, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl16'] },
      { id: 'tl17', name: 'Phủ đệ Trung lưu 17', category: 'building', style: 'Giang Nam', w: 2, h: 3, fengShui: 23, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl17'] },
      { id: 'tl18', name: 'Phủ đệ Trung lưu 18', category: 'building', style: 'Giang Nam', w: 2, h: 3, fengShui: 24, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl18'] },
      { id: 'tl19', name: 'Phủ đệ Trung lưu 19', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 25, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl19'] },
      { id: 'tl20', name: 'Phủ đệ Trung lưu 20', category: 'building', style: 'Giang Nam', w: 2, h: 3, fengShui: 26, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl20'] },
      { id: 'tl21', name: 'Phủ đệ Trung lưu 21', category: 'building', style: 'Giang Nam', w: 2, h: 3, fengShui: 27, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl21'] },
      { id: 'tl22', name: 'Phủ đệ Trung lưu 22', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 28, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl22'] },
      { id: 'tl23', name: 'Phủ đệ Trung lưu 23', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 29, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl23'] },
      { id: 'tl24', name: 'Phủ đệ Trung lưu 24', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 22, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl24'] },
      { id: 'tl25', name: 'Phủ đệ Trung lưu 25', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 23, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['tl25'] },

      // --- HOÀNG THẤT (64 mẫu) ---
      { id: 'ht1', name: 'Ngự uyển song đình', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 33, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht1'] },
      { id: 'ht2', name: 'Đình lục giác ngói lưu ly', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 34, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht2'] },
      { id: 'ht3', name: 'Đình tứ giác mái ngọc', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 35, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht3'] },
      { id: 'ht4', name: 'Điện các Hoàng thất 4', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 36, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht4'] },
      { id: 'ht5', name: 'Thủy tạ Hoàng thất có cầu', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 37, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht5'] },
      { id: 'ht6', name: 'Điện các Hoàng thất 6', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 38, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht6'] },
      { id: 'ht7', name: 'Điện các Hoàng thất 7', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 39, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht7'] },
      { id: 'ht8', name: 'Long thuyền ngự du', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 40, scale: 1.0, yOffset: 0, requiresWater: true, src: ARCH_IMAGES['ht8'] },
      { id: 'ht9', name: 'Điện các Hoàng thất 9', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 41, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht9'] },
      { id: 'ht10', name: 'Điện các Hoàng thất 10', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 32, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht10'] },
      { id: 'ht11', name: 'Hành lang cung đình đèn lồng', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 33, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht11'] },
      { id: 'ht12', name: 'Điện các Hoàng thất 12', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 34, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht12'] },
      { id: 'ht13', name: 'Thuyền rồng hoàng gia', category: 'building', style: 'Cung đình', w: 3, h: 2, fengShui: 35, scale: 1.0, yOffset: 0, requiresWater: true, src: ARCH_IMAGES['ht13'] },
      { id: 'ht14', name: 'Đội thuyền rồng', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 36, scale: 1.0, yOffset: 0, requiresWater: true, src: ARCH_IMAGES['ht14'] },
      { id: 'ht15', name: 'Điện các Hoàng thất 15', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 37, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht15'] },
      { id: 'ht16', name: 'Bảo tháp đá chín tầng', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 38, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht16'] },
      { id: 'ht17', name: 'Thuyền lầu thưởng ngoạn', category: 'building', style: 'Cung đình', w: 1, h: 2, fengShui: 39, scale: 1.0, yOffset: 0, requiresWater: true, src: ARCH_IMAGES['ht17'] },
      { id: 'ht18', name: 'Điện các Hoàng thất 18', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 40, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht18'] },
      { id: 'ht19', name: 'Điện các Hoàng thất 19', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 41, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht19'] },
      { id: 'ht20', name: 'Điện các Hoàng thất 20', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 32, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht20'] },
      { id: 'ht21', name: 'Điện các Hoàng thất 21', category: 'building', style: 'Cung đình', w: 1, h: 2, fengShui: 33, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht21'] },
      { id: 'ht22', name: 'Điện các Hoàng thất 22', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 34, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht22'] },
      { id: 'ht23', name: 'Điện các Hoàng thất 23', category: 'building', style: 'Cung đình', w: 3, h: 2, fengShui: 35, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht23'] },
      { id: 'ht24', name: 'Điện các Hoàng thất 24', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 36, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht24'] },
      { id: 'ht25', name: 'Bảo tháp bát giác 2 tầng', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 38, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht25'] },
      { id: 'ht26', name: 'Điện các Hoàng thất 26', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 38, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht26'] },
      { id: 'ht27', name: 'Điện các Hoàng thất 27', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 39, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht27'] },
      { id: 'ht28', name: 'Điện các Hoàng thất 28', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 40, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht28'] },
      { id: 'ht29', name: 'Điện các Hoàng thất 29', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 41, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht29'] },
      { id: 'ht30', name: 'Điện các Hoàng thất 30', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 32, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht30'] },
      { id: 'ht31', name: 'Điện các Hoàng thất 31', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 33, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht31'] },
      { id: 'ht32', name: 'Điện các Hoàng thất 32', category: 'building', style: 'Cung đình', w: 3, h: 2, fengShui: 34, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht32'] },
      { id: 'ht33', name: 'Điện các Hoàng thất 33', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 35, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht33'] },
      { id: 'ht34', name: 'Kỳ Niên Điện tròn hoàng thất', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 36, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht34'] },
      { id: 'ht35', name: 'Điện các Hoàng thất 35', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 37, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht35'] },
      { id: 'ht36', name: 'Điện các Hoàng thất 36', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 38, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht36'] },
      { id: 'ht37', name: 'Điện các Hoàng thất 37', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 39, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht37'] },
      { id: 'ht38', name: 'Điện các Hoàng thất 38', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 40, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht38'] },
      { id: 'ht39', name: 'Điện các Hoàng thất 39', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 41, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht39'] },
      { id: 'ht40', name: 'Điện các Hoàng thất 40', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 32, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht40'] },
      { id: 'ht41', name: 'Điện các Hoàng thất 41', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 33, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht41'] },
      { id: 'ht42', name: 'Điện các Hoàng thất 42', category: 'building', style: 'Cung đình', w: 3, h: 2, fengShui: 34, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht42'] },
      { id: 'ht43', name: 'Cổng nghi môn hoàng gia', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 35, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht43'] },
      { id: 'ht44', name: 'Điện các Hoàng thất 44', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 36, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht44'] },
      { id: 'ht45', name: 'Điện các Hoàng thất 45', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 37, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht45'] },
      { id: 'ht46', name: 'Điện các Hoàng thất 46', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 38, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht46'] },
      { id: 'ht47', name: 'Điện các Hoàng thất 47', category: 'building', style: 'Cung đình', w: 3, h: 2, fengShui: 39, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht47'] },
      { id: 'ht48', name: 'Điện các Hoàng thất 48', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 40, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht48'] },
      { id: 'ht49', name: 'Điện các Hoàng thất 49', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 41, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht49'] },
      { id: 'ht50', name: 'Điện các Hoàng thất 50', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 32, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht50'] },
      { id: 'ht51', name: 'Điện các Hoàng thất 51', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 33, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht51'] },
      { id: 'ht52', name: 'Điện các Hoàng thất 52', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 34, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht52'] },
      { id: 'ht53', name: 'Điện các Hoàng thất 53', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 35, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht53'] },
      { id: 'ht54', name: 'Điện các Hoàng thất 54', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 36, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht54'] },
      { id: 'ht55', name: 'Điện các Hoàng thất 55', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 37, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht55'] },
      { id: 'ht56', name: 'Điện các Hoàng thất 56', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 38, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht56'] },
      { id: 'ht57', name: 'Điện các Hoàng thất 57', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 39, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht57'] },
      { id: 'ht58', name: 'Điện các Hoàng thất 58', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 40, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht58'] },
      { id: 'ht59', name: 'Điện các Hoàng thất 59', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 41, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht59'] },
      { id: 'ht60', name: 'Điện các Hoàng thất 60', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 32, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht60'] },
      { id: 'ht61', name: 'Hành lang đỏ ngói đen', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 33, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht61'] },
      { id: 'ht62', name: 'Điện các Hoàng thất 62', category: 'building', style: 'Cung đình', w: 2, h: 2, fengShui: 34, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht62'] },
      { id: 'ht63', name: 'Cổng son ngói vàng', category: 'building', style: 'Cung đình', w: 2, h: 3, fengShui: 35, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht63'] },
      { id: 'ht64', name: 'Điện các Hoàng thất 64', category: 'building', style: 'Cung đình', w: 1, h: 2, fengShui: 36, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['ht64'] },
      // --- NHÀ GIANG NAM MỚI THÊM (13 mẫu) ---
      { id: 'bt172', name: 'Nhà ngói sân hoa đào', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt172'] },
      { id: 'bt173', name: 'Nhà ngói cổng vòm tùng xanh', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt173'] },
      { id: 'bt174', name: 'Nhà hai tầng phơi áo', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 20, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt174'] },
      { id: 'bt175', name: 'Nhà dân dã bậc đá', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 21, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt175'] },
      { id: 'bt176', name: 'Bạch tường Hắc ngói tùng cổ', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 22, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt176'] },
      { id: 'bt177', name: 'Bạch tường Hắc ngói mai hồng', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 23, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt177'] },
      { id: 'bt178', name: 'Tiểu viện sân phơi Giang Nam', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt178'] },
      { id: 'bt179', name: 'Nhà phố cửa son Giang Nam', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt179'] },
      { id: 'bt180', name: 'Nhà cối xay đá cây phong', category: 'building', style: 'Thôn dã', w: 2, h: 2, fengShui: 20, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt180'] },
      { id: 'bt181', name: 'Nhà cổ treo đèn lồng (Mẫu A)', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 21, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt181'] },
      { id: 'bt182', name: 'Nhà cổ giàn nho xanh (Mẫu B)', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 22, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt182'] },
      { id: 'bt183', name: 'Nhà cổ mái rợp dây leo (Mẫu C)', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 23, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt183'] },
      { id: 'bt184', name: 'Nhà cổ hiên phơi nắng (Mẫu D)', category: 'building', style: 'Giang Nam', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, src: ARCH_IMAGES['bt184'] }
    ];


    // =========================================================
    // 1B. THƯ VIỆN CẤU KIỆN, 12 LOẠI MÁI, CẢNH QUAN & NỘI THẤT CỔ ĐẠI
    // =========================================================
    const PROCEDURAL_ASSETS = [
      // --- IV. CẤU KIỆN KIẾN TRÚC ---
      { id: 'mod_pillar', name: 'Cột gỗ lim đế đá', category: 'component', style: 'Minh phong', w: 1, h: 1, fengShui: 3, scale: 1.0, yOffset: 0, procedural: true, kind: 'pillar', room: 'Kết cấu' },
      { id: 'mod_beam', name: 'Xà ngang & Đấu củng', category: 'component', style: 'Đường phong', w: 2, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, procedural: true, kind: 'beam', room: 'Kết cấu' },
      { id: 'mod_rafter', name: 'Vì kèo & Đòn tay gỗ', category: 'component', style: 'Tống phong', w: 2, h: 1, fengShui: 5, scale: 1.0, yOffset: 0, procedural: true, kind: 'rafter', room: 'Kết cấu' },
      { id: 'mod_lattice_wall', name: 'Vách ngăn hoa cách gỗ', category: 'component', style: 'Minh phong', w: 2, h: 1, fengShui: 7, scale: 1.0, yOffset: 0, procedural: true, kind: 'lattice_wall', room: 'Kết cấu' },
      { id: 'mod_wood_door', name: 'Cửa gỗ song cổ điển', category: 'component', style: 'Tống phong', w: 1, h: 1, fengShui: 6, scale: 1.0, yOffset: 0, procedural: true, kind: 'wood_door', room: 'Kết cấu' },
      { id: 'mod_moon_gate', name: 'Cửa nguyệt tường trắng', category: 'gate', style: 'Giang Nam', w: 2, h: 1, fengShui: 16, scale: 1.0, yOffset: 0, procedural: true, kind: 'moon_gate', room: 'Kết cấu' },
      { id: 'mod_stair', name: 'Cầu thang gỗ nối tầng', category: 'component', style: 'Minh phong', w: 1, h: 2, fengShui: 8, scale: 1.0, yOffset: 0, procedural: true, kind: 'stair', room: 'Kết cấu' },
      { id: 'mod_stone_step', name: 'Bậc thềm đá chạm rồng', category: 'component', style: 'Cổ điển hoàng gia', w: 2, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, procedural: true, kind: 'stone_step', room: 'Kết cấu' },
      { id: 'mod_corridor', name: 'Hành lang có mái che', category: 'component', style: 'Giang Nam', w: 2, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, procedural: true, kind: 'corridor', room: 'Kết cấu' },
      { id: 'mod_screen', name: 'Bình phong đá chạm khắc', category: 'component', style: 'Thanh phong', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, procedural: true, kind: 'stone_screen', room: 'Kết cấu' },

      // --- V. 12 LOẠI MÁI CỔ ĐIỂN ---
      { id: 'roof_dan', name: 'Mái hiên đơn', category: 'roof', style: 'Tống phong', w: 2, h: 2, fengShui: 10, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'dan', room: 'Mái cổ' },
      { id: 'roof_kep', name: 'Mái hiên kép', category: 'roof', style: 'Minh phong', w: 2, h: 2, fengShui: 14, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'kep', room: 'Mái cổ' },
      { id: 'roof_huuson', name: 'Mái hưu sơn (Xieshan)', category: 'roof', style: 'Đường phong', w: 2, h: 2, fengShui: 18, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'huuson', room: 'Mái cổ' },
      { id: 'roof_huyenson', name: 'Mái huyền sơn', category: 'roof', style: 'Văn nhân nhã cư', w: 2, h: 2, fengShui: 12, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'huyenson', room: 'Mái cổ' },
      { id: 'roof_quyenbang', name: 'Mái quyển bằng', category: 'roof', style: 'Giang Nam', w: 2, h: 2, fengShui: 13, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'quyenbang', room: 'Mái cổ' },
      { id: 'roof_trunghien', name: 'Mái trùng hiên hoàng gia', category: 'roof', style: 'Cổ điển hoàng gia', w: 2, h: 2, fengShui: 26, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'trunghien', room: 'Mái cổ' },
      { id: 'roof_lucgiac', name: 'Mái đình lục giác', category: 'roof', style: 'Tống phong', w: 2, h: 2, fengShui: 16, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'lucgiac', room: 'Mái cổ' },
      { id: 'roof_batgiac', name: 'Mái đình bát giác', category: 'roof', style: 'Thanh phong', w: 2, h: 2, fengShui: 20, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'batgiac', room: 'Mái cổ' },
      { id: 'roof_daudao', name: 'Mái cong đầu đao', category: 'roof', style: 'Giang Nam', w: 2, h: 2, fengShui: 17, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'daudao', room: 'Mái cổ' },
      { id: 'roof_hanhlang', name: 'Mái hành lang dài', category: 'roof', style: 'Minh phong', w: 2, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'hanhlang', room: 'Mái cổ' },
      { id: 'roof_cong', name: 'Mái cổng phủ', category: 'roof', style: 'Cổ điển hoàng gia', w: 2, h: 1, fengShui: 14, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'cong', room: 'Mái cổ' },
      { id: 'roof_thuyta', name: 'Mái thủy tạ ven hồ', category: 'roof', style: 'Tiên hiệp cổ phong', w: 2, h: 2, fengShui: 19, scale: 1.0, yOffset: 0, procedural: true, kind: 'roof', roofType: 'thuyta', room: 'Mái cổ' },

      // --- VI. CẢNH QUAN CHUYÊN SÂU ---
      { id: 'land_lotus_pond', name: 'Hồ sen đá cổ', category: 'landscape', style: 'Giang Nam', w: 2, h: 2, fengShui: 24, scale: 1.0, yOffset: 0, procedural: true, kind: 'pond_lotus', room: 'Hoa viên' },
      { id: 'land_koi_pond', name: 'Hồ cá chép cảnh', category: 'landscape', style: 'Thanh phong', w: 2, h: 2, fengShui: 22, scale: 1.0, yOffset: 0, procedural: true, kind: 'pond_koi', room: 'Hoa viên' },
      { id: 'land_stream', name: 'Suối nhỏ uốn lượn', category: 'landscape', style: 'Văn nhân nhã cư', w: 2, h: 1, fengShui: 14, scale: 1.0, yOffset: 0, procedural: true, kind: 'stream', room: 'Hoa viên' },
      { id: 'land_bridge', name: 'Cầu đá vòm qua hồ', category: 'landscape', style: 'Giang Nam', w: 2, h: 1, fengShui: 18, scale: 1.0, yOffset: 0, procedural: true, kind: 'bridge', room: 'Hoa viên' },
      { id: 'land_rockery', name: 'Hòn non bộ & Giả sơn', category: 'landscape', style: 'Tiên hiệp cổ phong', w: 2, h: 2, fengShui: 20, scale: 1.0, yOffset: 0, procedural: true, kind: 'rockery', room: 'Hoa viên' },
      { id: 'land_waterfall', name: 'Thác nước giả sơn', category: 'landscape', style: 'Tiên hiệp cổ phong', w: 2, h: 2, fengShui: 26, scale: 1.0, yOffset: 0, procedural: true, kind: 'waterfall', room: 'Hoa viên' },
      { id: 'land_willow', name: 'Cây liễu rủ ven hồ', category: 'landscape', style: 'Giang Nam', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, procedural: true, kind: 'willow', room: 'Hoa viên' },
      { id: 'land_plum', name: 'Cây mai cổ thụ', category: 'landscape', style: 'Văn nhân nhã cư', w: 1, h: 1, fengShui: 13, scale: 1.0, yOffset: 0, procedural: true, kind: 'plum', room: 'Hoa viên' },
      { id: 'land_begonia', name: 'Khóm hoa hải đường', category: 'landscape', style: 'Tống phong', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, procedural: true, kind: 'begonia', room: 'Hoa viên' },
      { id: 'land_stone_table', name: 'Bàn đá & Ghế đá sân vườn', category: 'landscape', style: 'Văn nhân nhã cư', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, procedural: true, kind: 'stone_table', room: 'Hoa viên' },

      // --- VII. NỘI THẤT CỔ ĐẠI (CHIA THEO PHÒNG) ---
      { id: 'int_bed', name: 'Giường La Hán khắc gỗ', category: 'interior', style: 'Minh phong', w: 2, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, procedural: true, kind: 'bed', room: 'Phòng ngủ' },
      { id: 'int_sap', name: 'Sập gụ khảm trai', category: 'interior', style: 'Thanh phong', w: 2, h: 1, fengShui: 14, scale: 1.0, yOffset: 0, procedural: true, kind: 'sap', room: 'Chính sảnh' },
      { id: 'int_taisu', name: 'Ghế thái sư & Bàn trà', category: 'interior', style: 'Cổ điển hoàng gia', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, procedural: true, kind: 'taisu', room: 'Chính sảnh' },
      { id: 'int_desk', name: 'Bàn thư án & Tranh thủy mặc', category: 'interior', style: 'Văn nhân nhã cư', w: 2, h: 1, fengShui: 15, scale: 1.0, yOffset: 0, procedural: true, kind: 'desk', room: 'Thư phòng' },
      { id: 'int_bookshelf', name: 'Kệ sách cổ & Giá cắm bình', category: 'interior', style: 'Tống phong', w: 1, h: 1, fengShui: 10, scale: 1.0, yOffset: 0, procedural: true, kind: 'bookshelf', room: 'Thư phòng' },
      { id: 'int_tea_set', name: 'Bàn trà đạo & Ấm tử sa', category: 'interior', style: 'Văn nhân nhã cư', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, procedural: true, kind: 'tea_set', room: 'Phòng trà' },
      { id: 'int_vanity', name: 'Bàn trang điểm & Gương đồng', category: 'interior', style: 'Thanh phong', w: 1, h: 1, fengShui: 9, scale: 1.0, yOffset: 0, procedural: true, kind: 'vanity', room: 'Phòng nữ quyến' },
      { id: 'int_silk_screen', name: 'Bình phong thêu & Rèm lụa', category: 'interior', style: 'Giang Nam', w: 1, h: 1, fengShui: 11, scale: 1.0, yOffset: 0, procedural: true, kind: 'silk_screen', room: 'Phòng nữ quyến' },
      { id: 'int_porcelain', name: 'Tủ trưng bày đồ sứ & đồ đồng', category: 'interior', style: 'Cổ điển hoàng gia', w: 1, h: 1, fengShui: 13, scale: 1.0, yOffset: 0, procedural: true, kind: 'porcelain', room: 'Khu tiếp khách' },
      { id: 'int_palace_lantern', name: 'Đèn cung đình chạm rồng', category: 'interior', style: 'Cổ điển hoàng gia', w: 1, h: 1, fengShui: 14, scale: 1.0, yOffset: 0, procedural: true, kind: 'palace_lantern', room: 'Chính sảnh', isLight: true },
      { id: 'int_incense', name: 'Lư hương đồng cổ', category: 'interior', style: 'Đường phong', w: 1, h: 1, fengShui: 12, scale: 1.0, yOffset: 0, procedural: true, kind: 'incense', room: 'Chính sảnh', isLight: true }
    ];
    ASSETS.push(...PROCEDURAL_ASSETS);
    const ASSET_MAP = Object.fromEntries(ASSETS.map(a => [a.id, a]));

    // =========================================================
    // PHÂN LOẠI CÔNG NĂNG & LOGIC NỘI THẤT CHO TOÀN BỘ 391 TÀI NGUYÊN
    // =========================================================
    function classifyAssetFunction(a) {
      const name = (a.name || '').toLowerCase();
      const id = a.id || '';
      const cat = a.category || '';

      if (cat === 'ground') {
        if (['n3', 'n4', 'n5', 'n8', 'n9'].includes(id) || name.includes('ao ') || name.includes('hồ ')) {
          return { role: 'Mặt nước', group: 'water', cls: 'bg-[#e6f3f8] text-[#1c5f78]' };
        }
        return { role: 'Nền / Lối đi', group: 'ground', cls: 'bg-[#e5d8c0] text-[#5c5546]' };
      }
      if ((name.includes('thuyền') || name.includes('long thuyền')) && !name.includes('chòi')) {
        return { role: 'Thuyền (mặt nước)', group: 'boat', requiresWater: true, cls: 'bg-[#e6f3f8] text-[#1c5f78]' };
      }
      if (name.includes('cầu mái') || name.includes('cầu đá') || name.includes('cầu ')) {
        return { role: 'Cầu / Nối bờ', group: 'bridge', cls: 'bg-[#e9f0f4] text-[#2d576e]' };
      }
      if (cat === 'gate' || name.includes('cổng') || name.includes('đại môn') || name.includes('nghi môn')) {
        return { role: 'Cổng ra vào', group: 'gate', cls: 'bg-[#fbeee9] text-[#75221f]' };
      }
      if (name.includes('bình phong')) {
        return { role: 'Bình phong / Chắn', group: 'screen', cls: 'bg-[#f4eee2] text-[#7a5418]' };
      }
      if (cat === 'wall' || name.includes('tường')) {
        return { role: 'Tường bao', group: 'wall', cls: 'bg-[#efece6] text-[#46574f]' };
      }
      if (cat === 'rail' || name.includes('rào') || name.includes('lan can')) {
        return { role: 'Rào / Lan can', group: 'rail', cls: 'bg-[#efece6] text-[#46574f]' };
      }
      if (name.includes('đèn') || name.includes('lồng')) {
        return { role: 'Chiếu sáng', group: 'light', cls: 'bg-[#fdf6e2] text-[#8f6714]' };
      }
      if (name.includes('xưởng') || name.includes('phơi') || name.includes('cáo thị') || name.includes('cối xay')) {
        return { role: 'Phụ trợ / Nghề', group: 'work', cls: 'bg-[#f4ece3] text-[#6d4c2f]' };
      }
      if (name.includes('bảo tháp') || name.includes('tượng') || name.includes('điện')) {
        return { role: 'Công trình lễ nghi', group: 'ceremony', cls: 'bg-[#f8eae8] text-[#8f2d22]' };
      }
      if (name.includes('đình') || name.includes('lầu') || name.includes('chòi') || name.includes('trà') || name.includes('thư phòng')) {
        return { role: 'Đình / Nghỉ & Trà', group: 'rest', cls: 'bg-[#e3ebe0] text-[#2e5f4f]' };
      }
      if (name.includes('hành lang')) {
        return { role: 'Hành lang kết nối', group: 'corridor', cls: 'bg-[#f3eee5] text-[#5c5244]' };
      }
      if (cat === 'flower' || name.includes('hoa') || name.includes('sen') || name.includes('lau')) {
        return { role: 'Hoa & Cảnh quan', group: 'nature', cls: 'bg-[#fceef2] text-[#9c3e5e]' };
      }
      if (cat === 'tree' || name.includes('cây') || name.includes('trúc') || name.includes('tùng') || name.includes('bonsai') || name.includes('phong') || name.includes('liễu') || name.includes('đào')) {
        return { role: 'Cây xanh', group: 'nature', cls: 'bg-[#eaf3ea] text-[#2e6334]' };
      }
      if (cat === 'building') {
        return { role: 'Công trình ở', group: 'dwelling', cls: 'bg-[#eef1f6] text-[#2f4566]' };
      }
      return { role: 'Tiểu cảnh / Trang trí', group: 'decor', cls: 'bg-[#f1eff5] text-[#54466e]' };
    }

    ASSETS.forEach(a => {
      const f = classifyAssetFunction(a);
      a.funcRole = f.role;
      a.funcGroup = f.group;
      a.funcCls = f.cls;
      if (f.requiresWater) a.requiresWater = true;
    });

    const loadedImages = {};

    // =========================================================
    // 2. TRẠNG THÁI ỨNG DỤNG & LỊCH SỬ (UNDO/REDO)
    // =========================================================
    const TILE_W = 64;
    const TILE_H = 32;
    const MIN_ZOOM = 0.25;

    const state = {
      gridSize: 20,
      plaques: [],
      showPlaques: true,
      showFrame: true,
      ground: {}, // { "x,y": assetId }
      items: [],  // { uid, assetId, x, y, flipped }
      tool: 'place', // 'place' | 'select' | 'erase' | 'pan'
      selectedAssetId: 't6',
      flipped: false,
      selectedUid: null,
      movingUid: null,
      hoverCell: null,
      showGrid: true,
      showFootprints: true,
      snap: true,       // hút dính khi xếp đồ
      snapBypass: false, // giữ Alt để tạm tắt
      activeZone: 'tien_vien',
      zones: {}, // { "x,y": zoneId }
      showZones: true,
      activeCategory: 'all',
      searchQuery: '',
      camera: { x: 0, y: 0, zoom: 1 },
      history: [],
      historyIndex: -1,
      isDraggingPan: false,
      isPainting: false,
      lastMouse: { x: 0, y: 0 }
    };

    const canvas = document.getElementById('isoCanvas');
    const ctx = canvas.getContext('2d');

    // =========================================================
    // 3. HÀM TOÁN HỌC ISOMETRIC & LOGIC HẬU VIỆN
    // =========================================================
    function gridToScreen(gx, gy) {
      const isoX = (gx - gy) * (TILE_W / 2);
      const isoY = (gx + gy) * (TILE_H / 2);
      return {
        x: isoX * state.camera.zoom + state.camera.x,
        y: isoY * state.camera.zoom + state.camera.y
      };
    }

    function screenToGrid(sx, sy) {
      const wx = (sx - state.camera.x) / state.camera.zoom;
      const wy = (sy - state.camera.y) / state.camera.zoom;
      const gx = (wx / (TILE_W / 2) + wy / (TILE_H / 2)) / 2;
      const gy = (wy / (TILE_H / 2) - wx / (TILE_W / 2)) / 2;
      return { x: Math.floor(gx), y: Math.floor(gy) };
    }

    function getFootprint(assetId, flipped) {
      const asset = ASSET_MAP[assetId];
      if (!asset) return { w: 1, h: 1 };
      return flipped ? { w: asset.h, h: asset.w } : { w: asset.w, h: asset.h };
    }

    function getOccupiedCells(item) {
      const { w, h } = getFootprint(item.assetId, item.flipped);
      const cells = [];
      for (let dx = 0; dx < w; dx++) {
        for (let dy = 0; dy < h; dy++) {
          cells.push({ x: item.x + dx, y: item.y + dy });
        }
      }
      return cells;
    }

    function canPlace(assetId, gx, gy, flipped, ignoreUid = null) {
      const asset = ASSET_MAP[assetId];
      if (!asset) return { ok: false, reason: 'Không tìm thấy mẫu', blockedCells: [] };
      if (asset.category === 'ground') {
        if (gx < 0 || gy < 0 || gx >= state.gridSize || gy >= state.gridSize) {
          return { ok: false, reason: 'Ngoài phạm vi lưới', blockedCells: [] };
        }
        return { ok: true, reason: 'Lát nền hợp lệ', blockedCells: [] };
      }

      const { w, h } = getFootprint(assetId, flipped);
      const outOfBounds = [];
      const blockedCells = [];
      const blockerNames = new Set();

      const targetFloor = 1;
      const occupiedBy = new Map();
      const belowSupport = new Set();
      for (const it of state.items) {
        if (it.uid === ignoreUid) continue;
        const itAsset = ASSET_MAP[it.assetId];
        const itFloor = it.floor || 1;
        for (const c of getOccupiedCells(it)) {
          if (itFloor === targetFloor) {
            occupiedBy.set(`${c.x},${c.y}`, itAsset ? itAsset.name : 'Vật thể');
          }
          if (itFloor === targetFloor - 1 && itAsset && (itAsset.category === 'building' || itAsset.category === 'component' || itAsset.category === 'wall' || itAsset.category === 'gate')) {
            belowSupport.add(`${c.x},${c.y}`);
          }
        }
      }

      for (let dx = 0; dx < w; dx++) {
        for (let dy = 0; dy < h; dy++) {
          const cx = gx + dx, cy = gy + dy;
          if (cx < 0 || cy < 0 || cx >= state.gridSize || cy >= state.gridSize) {
            outOfBounds.push({ x: cx, y: cy });
          } else if (occupiedBy.has(`${cx},${cy}`)) {
            blockedCells.push({ x: cx, y: cy });
            blockerNames.add(occupiedBy.get(`${cx},${cy}`));
          }
        }
      }

      if (outOfBounds.length > 0) {
        return { ok: false, reason: `Vượt biên lưới (${w}×${h})`, blockedCells: [...blockedCells, ...outOfBounds] };
      }
      if (blockedCells.length > 0) {
        const firstBlocker = Array.from(blockerNames)[0];
        return { ok: false, reason: `Bị chặn bởi: ${firstBlocker}`, blockedCells };
      }
      return { ok: true, reason: `Hợp lệ (${w}×${h} ô • Tầng ${targetFloor})`, blockedCells: [] };
    }

    // Hút dính: tường/cổng/rào nối liền nhau, khối khác áp khít vào nhau (quy tắc ở arch-snap.js).
    const SNAP_LINEAR = new Set(['wall', 'gate', 'rail']);
    let snapMemo = { key: '', value: null };
    function snapPlacement(assetId, gx, gy, flipped, ignoreUid = null) {
      const asset = ASSET_MAP[assetId];
      const plain = { x: gx, y: gy, flipped: !!flipped, snapped: false, links: [] };
      if (!asset || asset.category === 'ground' || !window.PHH_ARCH_SNAP) return plain;
      const linear = SNAP_LINEAR.has(asset.category);
      const enabled = state.snap && !state.snapBypass && !(state.isPainting && !linear);
      const key = [assetId, gx, gy, !!flipped, ignoreUid, enabled, state.items.length, state.historyIndex, state.history.length, state.rev].join('|');
      if (snapMemo.key === key) return snapMemo.value;
      const value = window.PHH_ARCH_SNAP.resolveSnap({
        gridSize: state.gridSize,
        items: state.items.map(it => {
          const f = getFootprint(it.assetId, it.flipped);
          const a = ASSET_MAP[it.assetId];
          return { uid: it.uid, x: it.x, y: it.y, w: f.w, h: f.h, linear: !!a && SNAP_LINEAR.has(a.category) };
        }),
        piece: { w: asset.w, h: asset.h, linear },
        x: gx, y: gy, flipped: !!flipped, ignoreUid, enabled
      });
      snapMemo = { key, value };
      return value;
    }

    function setFlipped(flipped) {
      state.flipped = !!flipped;
      document.getElementById('flipBadge').textContent = state.flipped ? 'Bắc-Nam' : 'Đông-Tây';
    }

    function toggleSnap() {
      state.snap = !state.snap;
      const b = document.getElementById('btnToggleSnap');
      b.classList.toggle('bg-[#244c3f]', state.snap);
      b.classList.toggle('text-white', state.snap);
      b.classList.toggle('text-[#1e2d27]', !state.snap);
      b.setAttribute('aria-pressed', String(state.snap));
      showToast(state.snap ? 'Đã bật hút dính' : 'Đã tắt hút dính — đặt tự do từng ô');
      render();
    }

    function findItemAt(gx, gy) {
      for (let i = state.items.length - 1; i >= 0; i--) {
        const it = state.items[i];
        const cells = getOccupiedCells(it);
        if (cells.some(c => c.x === gx && c.y === gy)) {
          return it;
        }
      }
      return null;
    }

    function evaluateConstructionLogic(items, ground, gridSize, wallOrGateCells) {
      const groundKeys = Object.keys(ground);
      const groundCount = groundKeys.length;
      const errorCells = new Set();
      const asymCells = new Set();
      const misalignedWallCoords = [];
      const ungroundedBuildingNames = [];
      let gatesWithPath = 0;
      let totalGates = 0;

      // 1. Kiểm tra tường/rào/cổng lệch nền
      if (groundCount > 0) {
        const dirs = [[0,0],[1,0],[-1,0],[0,1],[0,-1]];
        for (const it of items) {
          const asset = ASSET_MAP[it.assetId];
          if (!asset) continue;
          const cells = getOccupiedCells(it);

          if (asset.category === 'wall' || asset.category === 'rail' || asset.category === 'gate') {
            let itemHasMisaligned = false;
            let hasPathTouch = false;
            for (const c of cells) {
              const nearGround = dirs.some(([ox, oy]) => !!ground[`${c.x + ox},${c.y + oy}`]);
              if (!nearGround) {
                errorCells.add(`${c.x},${c.y}`);
                itemHasMisaligned = true;
              }
              if (nearGround) hasPathTouch = true;
            }
            if (itemHasMisaligned) {
              misalignedWallCoords.push(`(${it.x},${it.y})`);
            }
            if (asset.category === 'gate') {
              totalGates++;
              if (hasPathTouch) gatesWithPath++;
            }
          } else if (asset.category === 'building') {
            let grounded = 0;
            for (const c of cells) {
              if (ground[`${c.x},${c.y}`]) grounded++;
            }
            if (grounded === 0) {
              ungroundedBuildingNames.push(`${asset.name} (${it.x},${it.y})`);
              for (const c of cells) errorCells.add(`${c.x},${c.y}`);
            }
          }
        }
      } else {
        for (const it of items) {
          const asset = ASSET_MAP[it.assetId];
          if (asset && asset.category === 'gate') totalGates++;
        }
      }


      // Kiểm tra chồng lấn cấu kiện
      const overlapSeen = new Map();
      let overlapCount = 0;
      for (const it of items) {
        for (const c of getOccupiedCells(it)) {
          const k = `${c.x},${c.y}`;
          if (overlapSeen.has(k)) {
            overlapCount++;
            errorCells.add(k);
          } else {
            overlapSeen.set(k, it.uid || it.assetId);
          }
        }
      }

      let dryBoats = 0;
      for (const it of items) {
        const asset = ASSET_MAP[it.assetId];
        if (asset && asset.requiresWater) {
          const cells = getOccupiedCells(it);
          const onWater = cells.some(c => ['n3', 'n4', 'n5', 'n8', 'n9'].includes(ground[`${c.x},${c.y}`]));
          if (!onWater) {
            dryBoats++;
            for (const c of cells) errorCells.add(`${c.x},${c.y}`);
          }
        }
      }

      // 2. Kiểm tra đối xứng trục (Nền & Tường/Rào/Cổng)
      let minX = gridSize, maxX = -1;
      for (const k of groundKeys) {
        const x = parseInt(k.split(',')[0], 10);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
      for (const k of wallOrGateCells) {
        const x = parseInt(k.split(',')[0], 10);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }

      let groundSymPct = 100;
      let wallSymPct = 100;
      let axisX = (gridSize - 1) / 2;

      if (maxX >= minX) {
        axisX = (minX + maxX) / 2;
        if (groundCount > 0) {
          let gMatch = 0;
          for (const k of groundKeys) {
            const [x, y] = k.split(',').map(Number);
            const mx = Math.round(2 * axisX - x);
            if (ground[`${mx},${y}`]) gMatch++;
            else asymCells.add(k);
          }
          groundSymPct = Math.round((gMatch / groundCount) * 100);
        }
        if (wallOrGateCells.size > 0) {
          let wMatch = 0;
          for (const k of wallOrGateCells) {
            const [x, y] = k.split(',').map(Number);
            const mx = Math.round(2 * axisX - x);
            if (wallOrGateCells.has(`${mx},${y}`)) wMatch++;
            else asymCells.add(k);
          }
          wallSymPct = Math.round((wMatch / wallOrGateCells.size) * 100);
        }
      }

      const hasEnoughForSym = groundCount >= 4 && wallOrGateCells.size >= 2;
      const isSymmetric = hasEnoughForSym && groundSymPct >= 85 && wallSymPct >= 85;

      return {
        errorCells,
        asymCells,
        misalignedWallCoords,
        ungroundedBuildingNames,
        overlapCount,
        dryBoats,
        gatesWithPath,
        totalGates,
        groundSymPct,
        wallSymPct,
        axisX,
        hasEnoughForSym,
        isSymmetric
      };
    }

    function analyzeCourtyardLogic() {
      const items = state.items;
      const groundCount = Object.keys(state.ground).length;
      const totalCells = state.gridSize * state.gridSize;
      const occupiedSet = new Set();
      const wallOrGateCells = new Set();

      let gates = 0, walls = 0, natureOrDecor = 0, buildings = 0;
      let baseFengShui = 0;
      const styleCounts = {};

      for (const gid of Object.values(state.ground)) {
        const ga = ASSET_MAP[gid];
        if (ga) baseFengShui += ga.fengShui;
      }

      for (const it of items) {
        const asset = ASSET_MAP[it.assetId];
        if (!asset) continue;
        baseFengShui += asset.fengShui;
        styleCounts[asset.style] = (styleCounts[asset.style] || 0) + 1;

        if (asset.category === 'gate') gates++;
        else if (asset.category === 'wall' || asset.category === 'rail') walls++;
        else if (asset.category === 'building') buildings++;
        else natureOrDecor++;

        for (const c of getOccupiedCells(it)) {
          const key = `${c.x},${c.y}`;
          occupiedSet.add(key);
          if (asset.category === 'wall' || asset.category === 'gate' || asset.category === 'rail') {
            wallOrGateCells.add(key);
          }
        }
      }

      // Kiểm tra khép kín (Flood-fill từ viền ngoài)
      let enclosedCount = 0;
      if (wallOrGateCells.size >= 4) {
        const visited = new Set();
        const queue = [];
        for (let i = 0; i < state.gridSize; i++) {
          [[i, 0], [i, state.gridSize - 1], [0, i], [state.gridSize - 1, i]].forEach(([bx, by]) => {
            const k = `${bx},${by}`;
            if (!wallOrGateCells.has(k) && !visited.has(k)) {
              visited.add(k);
              queue.push([bx, by]);
            }
          });
        }
        let head = 0;
        const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
        while (head < queue.length) {
          const [cx, cy] = queue[head++];
          for (const [dx, dy] of dirs) {
            const nx = cx + dx, ny = cy + dy;
            if (nx < 0 || ny < 0 || nx >= state.gridSize || ny >= state.gridSize) continue;
            const nk = `${nx},${ny}`;
            if (!wallOrGateCells.has(nk) && !visited.has(nk)) {
              visited.add(nk);
              queue.push([nx, ny]);
            }
          }
        }
        for (let x = 0; x < state.gridSize; x++) {
          for (let y = 0; y < state.gridSize; y++) {
            const k = `${x},${y}`;
            if (!wallOrGateCells.has(k) && !visited.has(k)) enclosedCount++;
          }
        }
      }

      let bonus = 0;
      if (gates >= 1 && walls >= 2) bonus += 20;
      if (natureOrDecor >= 2) bonus += 10;
      if (buildings >= 1) bonus += 15;
      if (enclosedCount >= 4) bonus += 30;
      if (groundCount >= 6) bonus += 10;
      const dominantStyle = Object.entries(styleCounts).sort((a, b) => b[1] - a[1])[0];
      if (dominantStyle && dominantStyle[1] >= 4) bonus += 15;

      const logic = evaluateConstructionLogic(items, state.ground, state.gridSize, wallOrGateCells);
      if (logic.isSymmetric) bonus += 25;
      if (logic.misalignedWallCoords.length === 0 && (walls + gates) > 0 && groundCount > 0) bonus += 10;

      const rules = [
        {
          status: logic.overlapCount > 0 ? 'error' : 'pass',
          text: logic.overlapCount > 0
            ? `Lỗi: Phát hiện ${logic.overlapCount} ô chồng lấn cấu kiện (cần tách vị trí)`
            : 'Không chồng lấn: 100% cấu kiện đặt đúng ô lưới'
        },
        {
          status: (groundCount === 0 && (walls + gates) > 0) ? 'error' : (logic.misalignedWallCoords.length > 0 ? 'error' : ((walls + gates) > 0 ? 'pass' : 'warn')),
          text: (groundCount === 0 && (walls + gates) > 0)
            ? 'Lỗi: Đã đặt tường/cổng nhưng chưa lát nền khuôn viên'
            : (logic.misalignedWallCoords.length > 0
              ? `Lỗi: ${logic.misalignedWallCoords.length} đoạn tường/cổng lệch nền tại ${logic.misalignedWallCoords.slice(0, 3).join(', ')}`
              : ((walls + gates) > 0 ? 'Tường & cổng khớp chuẩn với nền' : 'Đặt tường/rào bám sát vùng nền đã lát'))
        },
        {
          status: logic.ungroundedBuildingNames.length > 0 ? 'error' : (buildings >= 1 ? 'pass' : 'warn'),
          text: logic.ungroundedBuildingNames.length > 0
            ? `Lỗi: Công trình thiếu nền móng (${logic.ungroundedBuildingNames.slice(0, 2).join(', ')})`
            : (buildings >= 1 ? `Đã bố trí ${buildings} công trình có nền móng vững` : 'Thêm 1 Công trình chính trên nền đã lát')
        },
        {
          status: logic.isSymmetric ? 'pass' : 'warn',
          text: logic.hasEnoughForSym
            ? (logic.isSymmetric
              ? `Nền & tường đối xứng chuẩn (Nền ${logic.groundSymPct}%, Tường ${logic.wallSymPct}%)`
              : `Chưa đối xứng trục: Nền ${logic.groundSymPct}%, Tường ${logic.wallSymPct}%`)
            : 'Xây nền & tường đối xứng hai bên trục'
        },
        {
          status: (gates >= 1 && (groundCount === 0 || logic.gatesWithPath >= 1)) ? 'pass' : 'warn',
          text: gates >= 1
            ? (groundCount > 0 && logic.gatesWithPath === 0 ? 'Cảnh báo: Cổng chính chưa nối liền với lối đi lát nền' : `Có ${gates} cổng chính thông lối đi vào hậu viện`)
            : 'Cần ít nhất 1 Cổng chính dẫn vào hậu viện'
        },
        {
          status: enclosedCount >= 4 ? 'pass' : 'warn',
          text: enclosedCount >= 4 ? `Sân trong khép kín (${enclosedCount} ô nội viện)` : 'Khép kín tường/rào quanh sân'
        }
      ];


      
      // Kiểm tra logic công năng & nội thất tổng thể (không chặn người chơi xếp tự do)
      const fnCounts = { water: 0, boat: 0, light: 0, rest: 0, work: 0, nature: 0, decor: 0, dwelling: 0, screen: 0 };
      for (const gid of Object.values(state.ground)) {
        const ga = ASSET_MAP[gid];
        if (ga && ga.funcGroup === 'water') fnCounts.water++;
      }
      for (const it of items) {
        const a = ASSET_MAP[it.assetId];
        if (!a) continue;
        if (a.funcGroup === 'boat') fnCounts.boat++;
        else if (a.funcGroup === 'light') fnCounts.light++;
        else if (a.funcGroup === 'rest') fnCounts.rest++;
        else if (a.funcGroup === 'work') fnCounts.work++;
        else if (a.funcGroup === 'nature') fnCounts.nature++;
        else if (a.funcGroup === 'dwelling' || a.funcGroup === 'ceremony') fnCounts.dwelling++;
        else if (a.funcGroup === 'screen') fnCounts.screen++;
        else if (a.funcGroup === 'decor' || a.funcGroup === 'bridge') fnCounts.decor++;
      }

      if (fnCounts.boat > 0) {
        if (logic.dryBoats === 0) {
          rules.push({ status: 'pass', text: `Thuyền hợp lệ: ${fnCounts.boat} thuyền đều nằm trên nền mặt nước` });
          bonus += 10;
        } else {
          rules.push({ status: 'error', text: `Logic nội thất: ${logic.dryBoats} thuyền đang đặt trên cạn (cần nền nước n3/n4/n5/n8/n9)` });
        }
      }

      if (items.length > 0) {
        const missingFn = [];
        if (gates === 0) missingFn.push('Cổng');
        if (buildings === 0) missingFn.push('Công trình');
        if (fnCounts.nature === 0) missingFn.push('Cây/Hoa');
        if (fnCounts.light === 0 && fnCounts.decor === 0) missingFn.push('Đèn/Trang trí');
        if (missingFn.length === 0) {
          rules.push({ status: 'pass', text: 'Công năng hoàn chỉnh: đủ Cổng, Công trình, Cây/Hoa và Đèn/Trang trí' });
          bonus += 20;
        } else {
          rules.push({ status: 'warn', text: `Gợi ý bổ sung công năng: ${missingFn.join(', ')}` });
        }
      }

      if (fnCounts.rest > 0 && fnCounts.nature > 0) {
        rules.push({ status: 'pass', text: `Không gian thư giãn hợp lý: ${fnCounts.rest} đình/lầu/trà đi kèm cảnh quan` });
        bonus += 10;
      }


      // Kiểm tra quy hoạch phân khu
      const zoneKeys = Object.keys(state.zones || {});
      if (zoneKeys.length > 0) {
        const distinctZones = new Set(Object.values(state.zones)).size;
        rules.push({ status: 'pass', text: `Quy hoạch không gian: ${distinctZones}/7 phân khu (${zoneKeys.length} ô)` });
        if (distinctZones >= 3) bonus += 20;
      }

      return {
        count: items.length,
        groundCount,
        occupied: occupiedSet.size,
        totalCells,
        fengShui: baseFengShui + bonus,
        bonus,
        enclosedCount,
        logic,
        rules
      };
    }

    // =========================================================
    // 4. LỊCH SỬ UNDO / REDO & PRESET
    // =========================================================
    // One drag (laying a row of tiles, erasing a row) is one step back, not one per cell.
    function beginStroke() {
      endStroke();
      state.stroke = { changed: false };
    }
    function endStroke() {
      const stroke = state.stroke;
      state.stroke = null;
      if (stroke && stroke.changed) pushHistory();
    }

    function pushHistory() {
      archMarkDirty();
      state.rev = (state.rev || 0) + 1;
      if (state.stroke) {
        state.stroke.changed = true;
        return;
      }
      const snapshot = JSON.stringify({ gridSize: state.gridSize, items: state.items, ground: state.ground, zones: state.zones });
      state.history = state.history.slice(0, state.historyIndex + 1);
      state.history.push(snapshot);
      if (state.history.length > 50) state.history.shift();
      state.historyIndex = state.history.length - 1;
      updateHistoryButtons();
    }

    // A step back or forward also brings back the plot size it was made on, so no piece
    // returns outside the plot (those would be dropped when the plan is saved).
    function restoreSnapshot(snap) {
      state.items = snap.items;
      state.ground = snap.ground || {};
      state.zones = snap.zones || {};
      state.selectedUid = null;
      state.movingUid = null;
      if (snap.gridSize && snap.gridSize !== state.gridSize) {
        state.gridSize = snap.gridSize;
        document.getElementById('gridSizeSelect').value = String(snap.gridSize);
        centerCamera();
        showToast('Khu đất trở lại cỡ ' + snap.gridSize + '×' + snap.gridSize);
      }
      updateHistoryButtons();
      refreshLogicUI();
      render();
    }

    function undo() {
      endStroke();
      if (state.historyIndex <= 0) return;
      state.historyIndex--;
      archMarkDirty();
      restoreSnapshot(JSON.parse(state.history[state.historyIndex]));
    }

    function redo() {
      endStroke();
      if (state.historyIndex >= state.history.length - 1) return;
      state.historyIndex++;
      archMarkDirty();
      restoreSnapshot(JSON.parse(state.history[state.historyIndex]));
    }

    function updateHistoryButtons() {
      document.getElementById('btnUndo').disabled = state.historyIndex <= 0;
      document.getElementById('btnRedo').disabled = state.historyIndex >= state.history.length - 1;
    }

    function buildGroundRect(x1, y1, x2, y2, mainTile, pathTile = null) {
      const g = {};
      for (let x = x1; x <= x2; x++) {
        for (let y = y1; y <= y2; y++) {
          g[`${x},${y}`] = (pathTile && (x === 7 || x === 8)) ? pathTile : mainTile;
        }
      }
      return g;
    }

    function loadSamplePreset() {
      state.ground = {};
      state.items = [];
      state.plaques = [];
      state.selectedUid = null;
      state.movingUid = null;
      pushHistory();
      centerCamera();
      refreshLogicUI();
      render();
      showToast('Khuôn viên trống sẵn sàng để bạn tự thiết kế');
    }

    // =========================================================
    // 5. VẼ CANVAS ISOMETRIC
    // =========================================================
    function resizeCanvas() {
      const parent = canvas.parentElement;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    }

    function centerCamera() {
      const parent = canvas.parentElement;
      const mid = Math.floor(state.gridSize / 2);
      // The whole plot in view where the screen allows it; never so small that pieces are specks.
      const fit = Math.min((parent.clientWidth - 16) / (state.gridSize * TILE_W), (parent.clientHeight - 16) / (state.gridSize * TILE_H));
      const z = Math.max(0.4, Math.min(fit, state.gridSize >= 24 ? 0.72 : (state.gridSize >= 20 ? 0.85 : 1)));
      state.camera.zoom = z;
      state.camera.x = parent.clientWidth / 2;
      state.camera.y = parent.clientHeight / 2 - mid * TILE_H * z;
      document.getElementById('btnZoomReset').textContent = Math.round(z * 100) + '%';
    }

    function drawIsoDiamond(gx, gy, fillStyle, strokeStyle, lineWidth = 1) {
      const p0 = gridToScreen(gx, gy);
      const p1 = gridToScreen(gx + 1, gy);
      const p2 = gridToScreen(gx + 1, gy + 1);
      const p3 = gridToScreen(gx, gy + 1);

      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.closePath();
      if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    }

    function drawGroundSprite(gx, gy, assetId, alpha = 1) {
      const asset = ASSET_MAP[assetId];
      const img = loadedImages[assetId];
      if (!asset || !img) return;
      const imgW = img.naturalWidth || img.width;
      const imgH = img.naturalHeight || img.height;
      if (!imgW || !imgH) return;

      const pTop = gridToScreen(gx, gy);
      const pRight = gridToScreen(gx + 1, gy);
      const pBottom = gridToScreen(gx + 1, gy + 1);
      const pLeft = gridToScreen(gx, gy + 1);
      const cx = (pTop.x + pBottom.x) / 2;
      const cy = (pTop.y + pBottom.y) / 2;
      const pad = 0.75;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(pTop.x, pTop.y - pad);
      ctx.lineTo(pRight.x + pad, pRight.y);
      ctx.lineTo(pBottom.x, pBottom.y + pad);
      ctx.lineTo(pLeft.x - pad, pLeft.y);
      ctx.closePath();
      ctx.clip();

      const drawW = TILE_W * state.camera.zoom + pad * 2;
      const drawH = TILE_H * state.camera.zoom + pad * 2;
      ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
      ctx.restore();
    }

    const FLOOR_HEIGHT_PX = 28;
    const COURTYARD_ZONES = [
      { id: 'tien_vien', name: 'Tiền viện', color: 'rgba(184, 138, 40, 0.24)', border: '#9c7e4b' },
      { id: 'chinh_vien', name: 'Chính viện', color: 'rgba(184, 59, 44, 0.24)', border: '#9b2f2c' },
      { id: 'hau_vien', name: 'Hậu viện', color: 'rgba(43, 110, 91, 0.24)', border: '#2e5f4f' },
      { id: 'dong_tay', name: 'Đông/Tây viện', color: 'rgba(92, 100, 95, 0.22)', border: '#46574f' },
      { id: 'noi_that', name: 'Nội thất', color: 'rgba(142, 92, 130, 0.24)', border: '#8e5c82' },
      { id: 'hoa_vien', name: 'Hoa viên', color: 'rgba(65, 138, 92, 0.24)', border: '#418a5c' },
      { id: 'phu_tro', name: 'Khu phụ trợ', color: 'rgba(130, 100, 68, 0.24)', border: '#826444' }
    ];
    const ZONE_MAP = Object.fromEntries(COURTYARD_ZONES.map(z => [z.id, z]));

    function drawProceduralIso(c, asset, cx, cy, z, fp, flipped, timeMs) {
      c.save();
      c.translate(cx, cy);
      if (flipped) c.scale(-1, 1);
      const s = z;
      const sway = 0;
      const shimmer = 0;
      const k = asset.kind;

      if (k === 'pillar') {
        c.fillStyle = '#cfc7b4'; c.beginPath(); c.ellipse(0, 0, 8*s, 4*s, 0, 0, Math.PI*2); c.fill();
        c.fillStyle = '#7c2d20'; c.fillRect(-3.5*s, -34*s, 7*s, 34*s);
        c.fillStyle = '#9c7e4b'; c.fillRect(-5*s, -36*s, 10*s, 3*s);
      } else if (k === 'beam') {
        c.fillStyle = '#5c2418';
        c.beginPath(); c.moveTo(-28*s, -22*s); c.lineTo(28*s, -36*s); c.lineTo(28*s, -28*s); c.lineTo(-28*s, -14*s); c.closePath(); c.fill();
        c.fillStyle = '#9c7e4b'; c.fillRect(-18*s, -24*s, 6*s, 5*s); c.fillRect(10*s, -32*s, 6*s, 5*s);
      } else if (k === 'rafter') {
        c.strokeStyle = '#6b3622'; c.lineWidth = 2.5*s;
        c.beginPath(); c.moveTo(-26*s, -16*s); c.lineTo(0, -34*s); c.lineTo(26*s, -28*s); c.stroke();
        c.beginPath(); c.moveTo(-16*s, -22*s); c.lineTo(16*s, -30*s); c.stroke();
      } else if (k === 'lattice_wall') {
        c.fillStyle = '#efe5d1';
        c.beginPath(); c.moveTo(-28*s, 0); c.lineTo(28*s, -14*s); c.lineTo(28*s, -44*s); c.lineTo(-28*s, -30*s); c.closePath(); c.fill();
        c.strokeStyle = '#6b3622'; c.lineWidth = 2*s; c.stroke();
        c.strokeStyle = '#8b5336'; c.lineWidth = 1*s;
        for (let i = -20; i <= 20; i += 10) {
          c.beginPath(); c.moveTo(i*s, -6*s - i*0.25*s); c.lineTo(i*s, -28*s - i*0.25*s); c.stroke();
        }
      } else if (k === 'wood_door') {
        c.fillStyle = '#73311e'; c.fillRect(-12*s, -34*s, 24*s, 34*s);
        c.strokeStyle = '#d4a94d'; c.lineWidth = 1.2*s; c.strokeRect(-10*s, -32*s, 9*s, 30*s); c.strokeRect(1*s, -32*s, 9*s, 30*s);
      } else if (k === 'moon_gate') {
        c.fillStyle = '#f2ede2';
        c.beginPath(); c.moveTo(-34*s, 2*s); c.lineTo(34*s, -15*s); c.lineTo(34*s, -52*s); c.lineTo(-34*s, -35*s); c.closePath(); c.fill();
        c.strokeStyle = '#33453d'; c.lineWidth = 3*s;
        c.beginPath(); c.moveTo(-36*s, -35*s); c.lineTo(36*s, -52*s); c.stroke();
        c.fillStyle = '#2d3a34'; c.beginPath(); c.arc(0, -18*s, 13*s, 0, Math.PI*2); c.fill();
        c.strokeStyle = '#6b3622'; c.lineWidth = 2*s; c.stroke();
      } else if (k === 'stair') {
        c.fillStyle = '#8a5232';
        for (let st = 0; st < 6; st++) {
          const y0 = -st * 5 * s, x0 = (st - 2.5) * 5 * s;
          c.fillRect(x0 - 10*s, y0 - 4*s, 20*s, 5*s);
          c.strokeStyle = '#4e2a16'; c.lineWidth = 0.8*s; c.strokeRect(x0 - 10*s, y0 - 4*s, 20*s, 5*s);
        }
      } else if (k === 'stone_step') {
        c.fillStyle = '#d9d3c3';
        for (let st = 0; st < 3; st++) {
          c.fillRect((-24+st*3)*s, (-4-st*4)*s, (48-st*6)*s, 5*s);
        }
        c.fillStyle = '#9c7e4b'; c.fillRect(-5*s, -14*s, 10*s, 12*s);
      } else if (k === 'corridor') {
        c.fillStyle = '#7c2d20';
        c.fillRect(-26*s, -32*s, 4*s, 32*s); c.fillRect(22*s, -42*s, 4*s, 32*s);
        c.fillStyle = '#38403c';
        c.beginPath(); c.moveTo(-34*s, -28*s); c.lineTo(32*s, -44*s); c.lineTo(26*s, -56*s); c.lineTo(-28*s, -40*s); c.closePath(); c.fill();
      } else if (k === 'stone_screen') {
        c.fillStyle = '#b8b09c'; c.fillRect(-16*s, -34*s, 32*s, 34*s);
        c.strokeStyle = '#6f6858'; c.lineWidth = 1.5*s; c.strokeRect(-13*s, -31*s, 26*s, 24*s);
        c.fillStyle = '#92a89a'; c.beginPath(); c.arc(0, -19*s, 7*s, 0, Math.PI*2); c.fill();
      } else if (k === 'roof') {
        const rt = asset.roofType || 'dan';
        const isRoyal = (rt === 'trunghien' || rt === 'cong' || rt === 'batgiac');
        const tileMain = isRoyal ? '#d49a2a' : (rt === 'thuyta' ? '#3d6b66' : '#323a38');
        const tileDark = isRoyal ? '#a87214' : '#1f2422';
        const wSpan = (fp.w + fp.h) * 16 * s;
        if (rt === 'lucgiac' || rt === 'batgiac') {
          c.fillStyle = tileMain;
          c.beginPath(); c.moveTo(0, -48*s); c.lineTo(wSpan*0.65, -12*s); c.lineTo(0, 6*s); c.lineTo(-wSpan*0.65, -12*s); c.closePath(); c.fill();
          c.strokeStyle = tileDark; c.lineWidth = 1.5*s; c.stroke();
          c.fillStyle = '#e5b84b'; c.beginPath(); c.arc(0, -50*s, 4*s, 0, Math.PI*2); c.fill();
        } else if (rt === 'trunghien' || rt === 'kep') {
          for (let tier = 0; tier < 2; tier++) {
            const ty = -tier * 18 * s;
            const tw = wSpan * (tier === 0 ? 0.85 : 0.65);
            c.fillStyle = tier === 0 ? tileDark : tileMain;
            c.beginPath(); c.moveTo(0, ty - 28*s); c.lineTo(tw, ty - 6*s); c.lineTo(0, ty + 8*s); c.lineTo(-tw, ty - 6*s); c.closePath(); c.fill();
            c.strokeStyle = '#e5b84b'; c.lineWidth = 1.2*s; c.stroke();
          }
        } else {
          c.fillStyle = tileMain;
          c.beginPath();
          c.moveTo(-wSpan*0.75, -6*s);
          c.quadraticCurveTo(-wSpan*0.3, -24*s, 0, -34*s);
          c.quadraticCurveTo(wSpan*0.3, -24*s, wSpan*0.75, -6*s);
          c.lineTo(0, 8*s);
          c.closePath(); c.fill();
          c.strokeStyle = tileDark; c.lineWidth = 1.8*s; c.stroke();
          // Ridge
          c.strokeStyle = isRoyal ? '#f0c75e' : '#636e6a'; c.lineWidth = 3*s;
          c.beginPath(); c.moveTo(-wSpan*0.28, -32*s); c.lineTo(wSpan*0.28, -32*s); c.stroke();
        }
      } else if (k === 'pond_lotus' || k === 'pond_koi') {
        c.fillStyle = '#4e8a8c';
        c.beginPath(); c.moveTo(0, -28*s); c.lineTo(54*s, 0); c.lineTo(0, 28*s); c.lineTo(-54*s, 0); c.closePath(); c.fill();
        c.strokeStyle = '#9e9784'; c.lineWidth = 4*s; c.stroke();
        c.strokeStyle = `rgba(255,255,255,${0.25 + shimmer*0.35})`; c.lineWidth = 1.2*s;
        c.beginPath(); c.ellipse(-10*s, -2*s, 14*s, 6*s, 0, 0, Math.PI*2); c.stroke();
        if (k === 'pond_lotus') {
          c.fillStyle = '#4d8a52'; c.beginPath(); c.ellipse(12*s, 4*s, 8*s, 4*s, 0, 0, Math.PI*2); c.fill();
          c.fillStyle = '#e87a90'; c.beginPath(); c.arc(12*s, 2*s, 3.5*s, 0, Math.PI*2); c.fill();
        } else {
          c.fillStyle = '#e65c2e'; c.beginPath(); c.ellipse(8*s + sway*0.5, 2*s, 4*s, 2*s, 0.3, 0, Math.PI*2); c.fill();
        }
      } else if (k === 'stream') {
        c.fillStyle = '#539499';
        c.beginPath(); c.moveTo(-30*s, -8*s); c.quadraticCurveTo(0, -20*s, 30*s, -4*s); c.lineTo(30*s, 8*s); c.quadraticCurveTo(0, -6*s, -30*s, 6*s); c.closePath(); c.fill();
        c.strokeStyle = `rgba(255,255,255,${0.3+shimmer*0.4})`; c.lineWidth = 1.2*s;
        c.beginPath(); c.moveTo(-18*s, -2*s); c.lineTo(14*s, -4*s); c.stroke();
      } else if (k === 'bridge') {
        c.fillStyle = '#c8c0ad';
        c.beginPath(); c.moveTo(-30*s, 2*s); c.quadraticCurveTo(0, -22*s, 30*s, -12*s); c.lineTo(30*s, -4*s); c.quadraticCurveTo(0, -14*s, -30*s, 10*s); c.closePath(); c.fill();
        c.strokeStyle = '#756e5f'; c.lineWidth = 1.5*s; c.stroke();
      } else if (k === 'rockery' || k === 'waterfall') {
        c.fillStyle = '#7b807a';
        c.beginPath(); c.moveTo(-26*s, 6*s); c.lineTo(-10*s, -38*s); c.lineTo(6*s, -24*s); c.lineTo(22*s, -44*s); c.lineTo(32*s, 4*s); c.closePath(); c.fill();
        if (k === 'waterfall') {
          c.fillStyle = `rgba(140, 215, 225, ${0.65 + shimmer*0.25})`;
          c.fillRect(-4*s, -30*s, 10*s, 32*s);
        }
      } else if (k === 'willow' || k === 'plum' || k === 'begonia') {
        if (k !== 'begonia') {
          c.strokeStyle = '#5c3c24'; c.lineWidth = 4*s;
          c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(4*s, -18*s, sway*0.5, -30*s); c.stroke();
        }
        c.fillStyle = k === 'willow' ? '#6da35b' : (k === 'plum' ? '#e88aa1' : '#d94c64');
        c.beginPath(); c.ellipse(sway, -30*s, 16*s, 12*s, 0, 0, Math.PI*2); c.fill();
      } else if (k === 'stone_table') {
        c.fillStyle = '#c2baa8'; c.fillRect(-8*s, -10*s, 16*s, 4*s); c.fillRect(-3*s, -6*s, 6*s, 6*s);
        c.beginPath(); c.arc(-14*s, -2*s, 4*s, 0, Math.PI*2); c.arc(14*s, -2*s, 4*s, 0, Math.PI*2); c.fill();
      } else if (k === 'bed' || k === 'sap') {
        c.fillStyle = '#5c2c18'; c.fillRect(-24*s, -14*s, 48*s, 12*s);
        c.fillStyle = k === 'bed' ? '#d4b886' : '#8e2d24'; c.fillRect(-20*s, -18*s, 40*s, 6*s);
        c.fillStyle = '#421e10'; c.fillRect(-24*s, -32*s, 3*s, 18*s); c.fillRect(21*s, -32*s, 3*s, 18*s);
      } else if (k === 'taisu' || k === 'tea_set' || k === 'vanity') {
        c.fillStyle = '#6b341c'; c.fillRect(-12*s, -14*s, 24*s, 12*s);
        if (k === 'vanity') { c.fillStyle = '#d9b85b'; c.beginPath(); c.arc(0, -22*s, 6*s, 0, Math.PI*2); c.fill(); }
        if (k === 'tea_set') { c.fillStyle = '#2e5f4f'; c.beginPath(); c.arc(-3*s, -16*s, 3*s, 0, Math.PI*2); c.fill(); }
      } else if (k === 'desk' || k === 'bookshelf' || k === 'porcelain') {
        c.fillStyle = '#5c2e16'; c.fillRect(-16*s, -26*s, 32*s, 24*s);
        c.fillStyle = k === 'porcelain' ? '#5897a6' : '#e6dcc5';
        c.fillRect(-12*s, -22*s, 8*s, 8*s); c.fillRect(4*s, -22*s, 8*s, 8*s);
      } else if (k === 'silk_screen') {
        c.fillStyle = '#e8d7b7'; c.fillRect(-14*s, -30*s, 28*s, 28*s);
        c.strokeStyle = '#9b2f2c'; c.lineWidth = 2*s; c.strokeRect(-14*s, -30*s, 28*s, 28*s);
      } else if (k === 'palace_lantern' || k === 'incense') {
        c.fillStyle = k === 'palace_lantern' ? '#d93829' : '#9c7d3c';
        c.beginPath(); c.arc(0, -20*s, 8*s, 0, Math.PI*2); c.fill();
      }
      c.restore();
    }

    function drawAssetSprite(item, alpha = 1, tintColor = null) {
      const asset = ASSET_MAP[item.assetId];
      const img = loadedImages[item.assetId];
      if (!asset) return;

      const fp = getFootprint(item.assetId, item.flipped);
      const centerGridX = item.x + fp.w / 2;
      const centerGridY = item.y + fp.h / 2;
      const anchor = gridToScreen(centerGridX, centerGridY);
      const floorOffset = ((item.floor || 1) - 1) * FLOOR_HEIGHT_PX * state.camera.zoom;
      anchor.y -= floorOffset;

      if (asset.procedural) {
        ctx.save();
        ctx.globalAlpha = alpha;
        drawProceduralIso(ctx, asset, anchor.x, anchor.y + (fp.w + fp.h) * (TILE_H / 4) * state.camera.zoom, state.camera.zoom, fp, item.flipped, performance.now());
        ctx.restore();
        return;
      }

      const baseSpanW = (fp.w + fp.h) * (TILE_W / 2) * state.camera.zoom;
      const drawW = baseSpanW * asset.scale;

      const imgW = img ? (img.naturalWidth || img.width) : 0;
      const imgH = img ? (img.naturalHeight || img.height) : 0;
      if (img && imgW > 0 && imgH > 0) {
        const aspect = imgH / imgW;
        let finalW = drawW;
        let drawH = finalW * aspect;
        if ((asset.category === 'decor' || asset.category === 'flower') && fp.w === 1 && fp.h === 1) {
          const maxH = TILE_W * 0.88 * state.camera.zoom;
          if (drawH > maxH) {
            const ratio = maxH / drawH;
            drawH = maxH;
            finalW *= ratio;
          }
        }

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(anchor.x, anchor.y + (fp.w + fp.h) * (TILE_H / 4) * state.camera.zoom - asset.yOffset * state.camera.zoom);
        if (item.flipped) ctx.scale(-1, 1);
        ctx.drawImage(img, -finalW / 2, -drawH, finalW, drawH);

        if (tintColor) {
          ctx.globalCompositeOperation = 'source-atop';
          ctx.fillStyle = tintColor;
          ctx.fillRect(-finalW / 2, -drawH, finalW, drawH);
        }
        ctx.restore();
      } else {
        for (let dx = 0; dx < fp.w; dx++) for (let dy = 0; dy < fp.h; dy++) drawIsoDiamond(item.x + dx, item.y + dy, "rgba(180,170,150,0.22)", "rgba(120,110,90,0.35)", 1);
      }
    }

    function render() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const n = state.gridSize;
      const top = gridToScreen(0, 0);
      const right = gridToScreen(n, 0);
      const bottom = gridToScreen(n, n);
      const left = gridToScreen(0, n);

      ctx.beginPath();
      ctx.moveTo(top.x, top.y);
      ctx.lineTo(right.x, right.y);
      ctx.lineTo(bottom.x, bottom.y);
      ctx.lineTo(left.x, left.y);
      ctx.closePath();
      ctx.fillStyle = '#ede6d6';
      ctx.fill();
      ctx.strokeStyle = '#c6bca4';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Lớp 1: Lưới & Lát nền (Ground Layer)
      for (let x = 0; x < n; x++) {
        for (let y = 0; y < n; y++) {
          const gid = state.ground[`${x},${y}`];
          if (gid) {
            drawGroundSprite(x, y, gid, 1);
          }
          if (state.showGrid) {
            const checker = gid ? null : ((x + y) % 2 === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.015)');
            drawIsoDiamond(x, y, checker, 'rgba(155, 144, 120, 0.32)', 1);
          }
        }
      }

      if (state.selectedUid) {
        const sel = state.items.find(i => i.uid === state.selectedUid);
        if (sel) {
          for (const c of getOccupiedCells(sel)) {
            drawIsoDiamond(c.x, c.y, 'rgba(184, 138, 40, 0.35)', '#9c7e4b', 2);
          }
        }
      }

      // Preview đặt mới / di chuyển
      let previewItem = null;
      let previewValid = true;
      if (state.hoverCell && (state.tool === 'place' || state.movingUid)) {
        const assetId = state.movingUid
          ? state.items.find(i => i.uid === state.movingUid)?.assetId
          : state.selectedAssetId;
        const flipped = state.movingUid
          ? state.items.find(i => i.uid === state.movingUid)?.flipped
          : state.flipped;

        if (assetId && ASSET_MAP[assetId]) {
          const asset = ASSET_MAP[assetId];
          const tgt = snapPlacement(assetId, state.hoverCell.x, state.hoverCell.y, flipped, state.movingUid);
          const check = canPlace(assetId, tgt.x, tgt.y, tgt.flipped, state.movingUid);
          previewValid = check.ok;

          if (asset.category === 'ground') {
            if (check.ok) {
              drawGroundSprite(state.hoverCell.x, state.hoverCell.y, assetId, 0.7);
              drawIsoDiamond(state.hoverCell.x, state.hoverCell.y, 'rgba(43, 110, 91, 0.18)', '#2e5f4f', 1.5);
            }
          } else {
            previewItem = { uid: '__preview__', assetId, x: tgt.x, y: tgt.y, flipped: tgt.flipped, floor: 1 };
            const fp = getFootprint(assetId, tgt.flipped);
            const blockedSet = new Set((check.blockedCells || []).map(c => `${c.x},${c.y}`));
            for (let dx = 0; dx < fp.w; dx++) {
              for (let dy = 0; dy < fp.h; dy++) {
                const cx = tgt.x + dx;
                const cy = tgt.y + dy;
                if (cx >= 0 && cy >= 0 && cx < n && cy < n) {
                  const isBlocked = blockedSet.has(`${cx},${cy}`);
                  drawIsoDiamond(
                    cx, cy,
                    isBlocked ? 'rgba(184, 59, 44, 0.48)' : (previewValid ? 'rgba(43, 110, 91, 0.30)' : 'rgba(217, 119, 6, 0.25)'),
                    isBlocked ? '#9b2f2c' : (previewValid ? '#2e5f4f' : '#d97706'),
                    isBlocked ? 2 : 1.5
                  );
                  if (isBlocked) {
                    const p0 = gridToScreen(cx, cy), p2 = gridToScreen(cx + 1, cy + 1);
                    const p1 = gridToScreen(cx + 1, cy), p3 = gridToScreen(cx, cy + 1);
                    ctx.save();
                    ctx.strokeStyle = '#991b1b';
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo((p0.x + p1.x)/2, (p0.y + p1.y)/2);
                    ctx.lineTo((p2.x + p3.x)/2, (p2.y + p3.y)/2);
                    ctx.moveTo((p1.x + p2.x)/2, (p1.y + p2.y)/2);
                    ctx.lineTo((p3.x + p0.x)/2, (p3.y + p0.y)/2);
                    ctx.stroke();
                    ctx.restore();
                  }
                }
              }
            }
          }
          if (check.ok && asset.category !== 'ground') {
            // Ô của đồ bên cạnh mà khối sắp đặt sẽ dính vào
            for (const c of tgt.links) drawIsoDiamond(c.x, c.y, 'rgba(201, 162, 39, 0.30)', '#b8860b', 2);
          }
          document.getElementById('placementStatus').textContent =
            check.ok && tgt.links.length ? (tgt.snapped ? 'Hút dính: khít với đồ bên cạnh' : 'Khít với đồ bên cạnh') : check.reason;
          document.getElementById('placementStatus').className =
            'hidden sm:inline font-medium ' + (check.ok ? 'text-[#2e5f4f]' : 'text-[#9b2f2c]');
        }
      }

      // Hiển thị viền ô chiếm dụng của từng vật thể nếu bật
      if (state.showFootprints) {
        for (const it of state.items) {
          if (it.uid === state.movingUid || it.uid === state.selectedUid) continue;
          const fp = getFootprint(it.assetId, it.flipped);
          const p0 = gridToScreen(it.x, it.y);
          const p1 = gridToScreen(it.x + fp.w, it.y);
          const p2 = gridToScreen(it.x + fp.w, it.y + fp.h);
          const p3 = gridToScreen(it.x, it.y + fp.h);
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y);
          ctx.closePath();
          ctx.fillStyle = 'rgba(43, 110, 91, 0.08)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(43, 110, 91, 0.45)';
          ctx.lineWidth = 1.25;
          ctx.stroke();
          ctx.restore();
        }
      }

      // Vẽ lớp phủ Quy hoạch phân khu (Zones)
      if (state.showZones && state.zones) {
        for (const [key, zid] of Object.entries(state.zones)) {
          const zObj = ZONE_MAP[zid];
          if (!zObj) continue;
          const [zx, zy] = key.split(',').map(Number);
          if (zx >= 0 && zy >= 0 && zx < state.gridSize && zy < state.gridSize) {
            drawIsoDiamond(zx, zy, zObj.color, zObj.border, 1);
          }
        }
      }

      // Lớp 2: Kiến trúc (Painter's Algorithm)
      const renderQueue = [...state.items];
      if (previewItem) renderQueue.push(previewItem);

      // Topological isometric depth sort so multi-tile walls/buildings never clip trees/decor
      const qLen = renderQueue.length;
      const fps = renderQueue.map(it => getFootprint(it.assetId, it.flipped));
      const adj = Array.from({ length: qLen }, () => []);
      const indeg = new Int32Array(qLen);

      for (let i = 0; i < qLen; i++) {
        const a = renderQueue[i], fa = fps[i];
        for (let j = i + 1; j < qLen; j++) {
          const b = renderQueue[j], fb = fps[j];
          const overlapX = !(a.x + fa.w <= b.x || b.x + fb.w <= a.x);
          const overlapY = !(a.y + fa.h <= b.y || b.y + fb.h <= a.y);
          let aBeforeB = null;
          if (overlapX && !overlapY) {
            aBeforeB = (a.y + fa.h <= b.y);
          } else if (overlapY && !overlapX) {
            aBeforeB = (a.x + fa.w <= b.x);
          } else if (!overlapX && !overlapY) {
            if (a.x + fa.w <= b.x && a.y + fa.h <= b.y) aBeforeB = true;
            else if (b.x + fb.w <= a.x && b.y + fb.h <= a.y) aBeforeB = false;
          }
          if (aBeforeB === true) { adj[i].push(j); indeg[j]++; }
          else if (aBeforeB === false) { adj[j].push(i); indeg[i]++; }
        }
      }

      const depthKey = (idx) => {
        const it = renderQueue[idx], f = fps[idx];
        return (it.x + f.w + it.y + f.h) * 100 + it.x;
      };
      const ready = [];
      for (let i = 0; i < qLen; i++) if (indeg[i] === 0) ready.push(i);
      const sortedQueue = [];
      while (ready.length > 0) {
        ready.sort((i, j) => depthKey(i) - depthKey(j));
        const u = ready.shift();
        sortedQueue.push(renderQueue[u]);
        for (const v of adj[u]) {
          indeg[v]--;
          if (indeg[v] === 0) ready.push(v);
        }
      }
      if (sortedQueue.length < qLen) {
        const seen = new Set(sortedQueue);
        for (const it of renderQueue) if (!seen.has(it)) sortedQueue.push(it);
      }
      renderQueue.length = 0;
      renderQueue.push(...sortedQueue);

      for (const it of renderQueue) {
        if (it.uid === '__preview__') {
          drawAssetSprite(it, 0.72, previewValid ? null : 'rgba(220, 38, 38, 0.35)');
        } else if (it.uid === state.movingUid) {
          drawAssetSprite(it, 0.35);
        } else {
          drawAssetSprite(it, 1);
        }
      }

      // Vẽ biển tên khu vực (Nhãn ngang & Bảng hiệu tinh gọn, chuẩn tiếng Việt)
      if (state.showPlaques && state.plaques && state.plaques.length) {
        const roundRectPath = (x, y, rw, rh, r) => {
          ctx.beginPath();
          ctx.moveTo(x + r, y);
          ctx.lineTo(x + rw - r, y);
          ctx.quadraticCurveTo(x + rw, y, x + rw, y + r);
          ctx.lineTo(x + rw, y + rh - r);
          ctx.quadraticCurveTo(x + rw, y + rh, x + rw - r, y + rh);
          ctx.lineTo(x + r, y + rh);
          ctx.quadraticCurveTo(x, y + rh, x, y + rh - r);
          ctx.lineTo(x, y + r);
          ctx.quadraticCurveTo(x, y, x + r, y);
          ctx.closePath();
        };
        state.plaques.forEach(pq => {
          const sp = gridToScreen(pq.x, pq.y);
          ctx.save();
          if (pq.style === 'title') {
            ctx.font = '700 13px "Noto Serif", "Be Vietnam Pro", serif';
            const tw = ctx.measureText(pq.text).width;
            const boxW = Math.max(96, tw + 30);
            const boxH = 30;
            const rx = sp.x - boxW / 2;
            const ry = sp.y - boxH / 2;
            ctx.shadowColor = 'rgba(30, 36, 33, 0.16)';
            ctx.shadowBlur = 8;
            ctx.shadowOffsetY = 2;
            ctx.fillStyle = 'rgba(251, 248, 240, 0.96)';
            roundRectPath(rx, ry, boxW, boxH, 6);
            ctx.fill();
            ctx.shadowColor = 'transparent';
            ctx.strokeStyle = '#9c7e4b';
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.fillStyle = '#9b2f2c';
            ctx.beginPath();
            ctx.arc(rx + 11, ry + boxH / 2, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#1e2d27';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(pq.text, sp.x + 4, ry + boxH / 2 + 0.5);
          } else {
            ctx.font = '600 11px "Be Vietnam Pro", "Noto Sans", sans-serif';
            const tw = ctx.measureText(pq.text).width;
            const boxW = Math.max(64, tw + 22);
            const boxH = 22;
            const rx = sp.x - boxW / 2;
            const ry = sp.y - boxH / 2 - 14;
            ctx.shadowColor = 'rgba(30, 36, 33, 0.12)';
            ctx.shadowBlur = 5;
            ctx.shadowOffsetY = 1;
            ctx.fillStyle = 'rgba(250, 247, 239, 0.94)';
            roundRectPath(rx, ry, boxW, boxH, 11);
            ctx.fill();
            ctx.shadowColor = 'transparent';
            ctx.strokeStyle = '#6f8255';
            ctx.lineWidth = 1.2;
            ctx.stroke();
            ctx.fillStyle = '#2e5f4f';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(pq.text, sp.x, ry + boxH / 2 + 0.5);
          }
          ctx.restore();
        });
      }

      // La bàn Tứ Tượng (Đông - Tây - Nam - Bắc) góc dưới phải
      if (state.showPlaques) {
        ctx.save();
        const cx = w - 62, cy = h - 62;
        ctx.strokeStyle = 'rgba(80, 72, 56, 0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.stroke();
        // Mũi kim đỏ hướng Bắc
        ctx.fillStyle = '#9b2f2c';
        ctx.beginPath(); ctx.moveTo(cx, cy - 16); ctx.lineTo(cx - 4, cy); ctx.lineTo(cx + 4, cy); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#5a5244';
        ctx.beginPath(); ctx.moveTo(cx, cy + 16); ctx.lineTo(cx - 4, cy); ctx.lineTo(cx + 4, cy); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#4a4337';
        ctx.font = 'bold 10px "Be Vietnam Pro", "Noto Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Bắc', cx, cy - 22);
        ctx.fillText('Nam', cx, cy + 30);
        ctx.fillText('Tây', cx - 29, cy + 3);
        ctx.fillText('Đông', cx + 31, cy + 3);
        ctx.restore();
      }

      // Khung viền cổ phong
      // Hiệu ứng Ánh sáng Ngày / Hoàng hôn / Đêm & Sương mù

      if (state.showFrame) {
        ctx.save();
        ctx.strokeStyle = 'rgba(138, 109, 59, 0.45)';
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, w - 6, h - 6);
        ctx.strokeStyle = '#2d2922';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.restore();
      }
    }

    // =========================================================
    // 6. TƯƠNG TÁC CHUỘT, PHÍM TẮT & GIAO DIỆN
    // =========================================================
    function setTool(toolName) {
      state.tool = toolName;
      if (toolName !== 'select') state.movingUid = null;
      document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
      const map = { place: 'toolPlace', select: 'toolSelect', erase: 'toolErase', pan: 'toolPan', zone: 'toolZone' };
      document.getElementById(map[toolName])?.classList.add('active');
      // The zone colours belong to the zone tool only, however the tool was chosen.
      document.getElementById('zonePickerBox')?.classList.toggle('hidden', toolName !== 'zone');
      canvas.style.cursor = toolName === 'pan' ? 'grab' : toolName === 'erase' ? 'not-allowed' : 'crosshair';
      render();
    }

    function toggleFlip() {
      if (state.tool === 'select' && state.selectedUid) {
        const it = state.items.find(i => i.uid === state.selectedUid);
        if (it) {
          const check = canPlace(it.assetId, it.x, it.y, !it.flipped, it.uid);
          if (check.ok) {
            it.flipped = !it.flipped;
            pushHistory();
            refreshLogicUI();
            render();
            return;
          } else {
            showToast('Không đủ chỗ để lật hướng tại ô này');
            return;
          }
        }
      }
      setFlipped(!state.flipped);
      render();
    }

    function handleGridClick(gx, gy) {
      if (gx < 0 || gy < 0 || gx >= state.gridSize || gy >= state.gridSize) return;

      if (state.movingUid) {
        const it = state.items.find(i => i.uid === state.movingUid);
        if (it) {
          const tgt = snapPlacement(it.assetId, gx, gy, it.flipped, it.uid);
          const check = canPlace(it.assetId, tgt.x, tgt.y, tgt.flipped, it.uid);
          if (check.ok) {
            it.x = tgt.x;
            it.y = tgt.y;
            it.flipped = tgt.flipped;
            state.movingUid = null;
            pushHistory();
            refreshLogicUI();
            render();
          } else {
            showToast(check.reason);
          }
        }
        return;
      }

      if (state.tool === 'zone') {
        if (gx < 0 || gy < 0 || gx >= state.gridSize || gy >= state.gridSize) return;
        const k = `${gx},${gy}`;
        if (state.activeZone === null) {
          if (state.zones[k]) { delete state.zones[k]; pushHistory(); refreshLogicUI(); render(); }
        } else {
          if (state.zones[k] !== state.activeZone) { state.zones[k] = state.activeZone; pushHistory(); refreshLogicUI(); render(); }
        }
        return;
      }
      if (state.tool === 'place') {
        const asset = ASSET_MAP[state.selectedAssetId];
        if (!asset) return;
        if (asset.category === 'ground') {
          if (state.ground[`${gx},${gy}`] === asset.id) return;
          state.ground[`${gx},${gy}`] = asset.id;
          pushHistory();
          refreshLogicUI();
          render();
          return;
        }
        const tgt = snapPlacement(state.selectedAssetId, gx, gy, state.flipped);
        const check = canPlace(state.selectedAssetId, tgt.x, tgt.y, tgt.flipped);
        if (check.ok) {
          const newItem = {
            uid: 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            assetId: state.selectedAssetId,
            x: tgt.x,
            y: tgt.y,
            flipped: tgt.flipped,
            floor: 1
          };
          state.items.push(newItem);
          state.selectedUid = newItem.uid;
          pushHistory();
          refreshLogicUI();
          render();
        } else if (!state.isPainting) {
          showToast(check.reason);
        }
      } else if (state.tool === 'erase') {
        const hit = findItemAt(gx, gy);
        if (hit) {
          state.items = state.items.filter(i => i.uid !== hit.uid);
          if (state.selectedUid === hit.uid) state.selectedUid = null;
          pushHistory();
          refreshLogicUI();
          render();
        } else if (state.ground[`${gx},${gy}`]) {
          delete state.ground[`${gx},${gy}`];
          pushHistory();
          refreshLogicUI();
          render();
        }
      } else if (state.tool === 'select') {
        const hit = findItemAt(gx, gy);
        state.selectedUid = hit ? hit.uid : null;
        refreshLogicUI();
        render();
      }
    }

    canvas.addEventListener('contextmenu', e => e.preventDefault());

    canvas.addEventListener('mousedown', e => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      state.lastMouse = { x: e.clientX, y: e.clientY };

      if (e.button === 2 || e.button === 1 || state.tool === 'pan') {
        state.isDraggingPan = true;
        canvas.style.cursor = 'grabbing';
        return;
      }

      if (e.button === 0) {
        state.snapBypass = e.altKey;
        const cell = screenToGrid(sx, sy);
        state.hoverCell = cell;
        beginStroke();
        handleGridClick(cell.x, cell.y);
        if (state.tool === 'place' || state.tool === 'erase') state.isPainting = true;
        else endStroke();
      }
    });

    window.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;

      if (state.isDraggingPan) {
        state.camera.x += e.clientX - state.lastMouse.x;
        state.camera.y += e.clientY - state.lastMouse.y;
        state.lastMouse = { x: e.clientX, y: e.clientY };
        render();
        return;
      }

      if (e.target === canvas) {
        const cell = screenToGrid(sx, sy);
        const changed = !state.hoverCell || state.hoverCell.x !== cell.x || state.hoverCell.y !== cell.y || state.snapBypass !== e.altKey;
        state.snapBypass = e.altKey;
        state.hoverCell = cell;
        if (cell.x >= 0 && cell.y >= 0 && cell.x < state.gridSize && cell.y < state.gridSize) {
          document.getElementById('coordReadout').textContent = `Ô: (${cell.x}, ${cell.y})`;
        } else {
          document.getElementById('coordReadout').textContent = 'Ô: (-, -)';
        }
        if (state.isPainting && changed) handleGridClick(cell.x, cell.y);
        if (changed) render();
      }
    });

    window.addEventListener('mouseup', () => {
      if (state.isDraggingPan) {
        state.isDraggingPan = false;
        canvas.style.cursor = state.tool === 'pan' ? 'grab' : state.tool === 'erase' ? 'not-allowed' : 'crosshair';
      }
      state.isPainting = false;
      endStroke();
    });

    // Touch screens: one finger works the current tool (tap, or drag to lay a row / erase a
    // row; with Chọn or Kéo a drag moves the map), two fingers move and pinch-zoom the map.
    const touch = { mode: null, x: 0, y: 0, cell: null, dist: 0, hinted: false };
    function touchPos(t) {
      const rect = canvas.getBoundingClientRect();
      return { x: t.clientX - rect.left, y: t.clientY - rect.top };
    }
    function pinchInfo(e) {
      const a = touchPos(e.touches[0]);
      const b = touchPos(e.touches[1]);
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, dist: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
    }
    function endTouch() {
      touch.mode = null;
      state.isPainting = false;
      endStroke();
      state.hoverCell = null;
      render();
    }
    canvas.addEventListener('touchstart', e => {
      e.preventDefault();
      if (e.touches.length === 1) {
        const p = touchPos(e.touches[0]);
        touch.mode = state.tool === 'pan' ? 'pan' : 'tap';
        touch.x = p.x;
        touch.y = p.y;
        touch.cell = screenToGrid(p.x, p.y);
        state.snapBypass = false;
        state.hoverCell = touch.cell;
        render();
        if (!touch.hinted) {
          touch.hinted = true;
          showToast('Dùng hai ngón tay để kéo và thu phóng bản vẽ');
        }
      } else if (e.touches.length === 2) {
        const pin = pinchInfo(e);
        touch.mode = 'pinch';
        touch.x = pin.x;
        touch.y = pin.y;
        touch.dist = pin.dist;
        state.hoverCell = null;
        render();
      }
    }, { passive: false });
    canvas.addEventListener('touchmove', e => {
      e.preventDefault();
      if (touch.mode === 'pinch' && e.touches.length >= 2) {
        const pin = pinchInfo(e);
        const newZoom = Math.min(2.2, Math.max(MIN_ZOOM, state.camera.zoom * (pin.dist / touch.dist)));
        const ratio = newZoom / state.camera.zoom;
        state.camera.x = pin.x - (touch.x - state.camera.x) * ratio;
        state.camera.y = pin.y - (touch.y - state.camera.y) * ratio;
        state.camera.zoom = newZoom;
        touch.x = pin.x;
        touch.y = pin.y;
        touch.dist = pin.dist;
        document.getElementById('btnZoomReset').textContent = Math.round(newZoom * 100) + '%';
        render();
        return;
      }
      if (e.touches.length !== 1 || !touch.mode || touch.mode === 'pinch') return;
      const p = touchPos(e.touches[0]);
      if (touch.mode === 'tap') {
        if (Math.hypot(p.x - touch.x, p.y - touch.y) < 10) return;
        if (state.tool === 'place' || state.tool === 'erase') {
          touch.mode = 'paint';
          beginStroke();
          handleGridClick(touch.cell.x, touch.cell.y);
        } else {
          touch.mode = 'pan';
          state.hoverCell = null;
        }
      }
      if (touch.mode === 'pan') {
        state.camera.x += p.x - touch.x;
        state.camera.y += p.y - touch.y;
        touch.x = p.x;
        touch.y = p.y;
        render();
      } else if (touch.mode === 'paint') {
        const cell = screenToGrid(p.x, p.y);
        if (cell.x !== touch.cell.x || cell.y !== touch.cell.y) {
          touch.cell = cell;
          state.hoverCell = cell;
          handleGridClick(cell.x, cell.y);
          render();
        }
      }
    }, { passive: false });
    canvas.addEventListener('touchend', e => {
      e.preventDefault();
      if (e.touches.length > 0) {
        // A finger of a pinch lifted: wait for the other one, nothing is placed.
        touch.mode = 'pinch-end';
        return;
      }
      if (touch.mode === 'tap') handleGridClick(touch.cell.x, touch.cell.y);
      endTouch();
    }, { passive: false });
    canvas.addEventListener('touchcancel', endTouch);

    // The bars above the drawing wrap on narrow screens, so the drawing area changes size
    // without the window doing so.
    if (window.ResizeObserver) new ResizeObserver(() => resizeCanvas()).observe(canvas.parentElement);

    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      const newZoom = Math.min(2.2, Math.max(MIN_ZOOM, state.camera.zoom * factor));
      state.camera.x = mx - (mx - state.camera.x) * (newZoom / state.camera.zoom);
      state.camera.y = my - (my - state.camera.y) * (newZoom / state.camera.zoom);
      state.camera.zoom = newZoom;
      document.getElementById('btnZoomReset').textContent = Math.round(newZoom * 100) + '%';
      render();
    }, { passive: false });

    window.addEventListener('keydown', e => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      const k = e.key.toLowerCase();
      if (e.ctrlKey || e.metaKey) {
        // Only undo and redo use Ctrl/Cmd; every other combination belongs to the browser.
        if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
        else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); redo(); }
        return;
      }
      if (e.altKey) return;
      if (k === 'r') toggleFlip();
      else if (k === 'g') toggleSnap();
      else if (k === 'b') setTool('place');
      else if (k === 'v') setTool('select');
      else if (k === 'e') setTool('erase');
      else if (k === 'h') setTool('pan');
      else if (k === 'escape') { state.movingUid = null; state.selectedUid = null; refreshLogicUI(); render(); }
      else if ((k === 'delete' || k === 'backspace') && state.selectedUid) {
        state.items = state.items.filter(i => i.uid !== state.selectedUid);
        state.selectedUid = null;
        pushHistory();
        refreshLogicUI();
        render();
      }
    });

    // =========================================================
    // 7. CẬP NHẬT UI DANH SÁCH TÀI NGUYÊN & LOGIC PANEL
    // =========================================================
    function renderAssetPalette() {
      const container = document.getElementById('assetList');
      const q = state.searchQuery.trim().toLowerCase();

      const filtered = ASSETS.filter(a => {
        let matchCat = false;
        if (state.activeCategory === 'all') matchCat = true;
        else if (state.activeCategory === 'building_bt') matchCat = a.category === 'building' && a.id.startsWith('bt');
        else if (state.activeCategory === 'building_tl') matchCat = a.category === 'building' && a.id.startsWith('tl');
        else if (state.activeCategory === 'building_ht') matchCat = a.category === 'building' && a.id.startsWith('ht');
        else matchCat = a.category === state.activeCategory;
        const matchQ = !q || a.name.toLowerCase().includes(q) || (a.funcRole || '').toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      container.innerHTML = filtered.map(a => {
        const isActive = a.id === state.selectedAssetId;
        return `
          <button data-asset="${a.id}" class="asset-card w-full text-left p-2 rounded-xl border border-[#dfd4bf] bg-[#f8f3e8] hover:border-[#9b2f2c]/50 transition flex items-center gap-2.5 ${isActive ? 'active' : ''}">
            <div class="w-12 h-12 rounded-lg bg-[#eae1cf] border border-[#dfd4bf] flex items-center justify-center shrink-0 overflow-hidden p-1">
              <img src="${a.src || getProceduralThumb(a)}" alt="${a.name}" class="max-w-full max-h-full object-contain" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-xs font-semibold text-[#1e2d27] truncate">${a.name}</div>
              <div class="flex items-center gap-1 mt-1 flex-wrap">
                <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#e5d8c0] text-[#46574f] font-medium">${a.w}×${a.h}</span>
                <span class="text-[10px] px-1.5 py-0.5 rounded bg-[#e3ebe0] text-[#2e5f4f] font-medium">${a.funcRole || 'Trang trí'}</span>
              </div>
            </div>
          </button>
        `;
      }).join('') || '<div class="text-xs text-center text-[#46574f] py-6">Không tìm thấy mẫu phù hợp</div>';

      container.querySelectorAll('.asset-card').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedAssetId = btn.dataset.asset;
          setTool('place');
          document.getElementById('activeItemReadout').textContent =
            'Đang chọn: ' + ASSET_MAP[state.selectedAssetId].name;
          renderAssetPalette();
        });
      });
    }

    function refreshLogicUI() {
      const inspBox = document.getElementById('inspectorBox');
      const sel = state.items.find(i => i.uid === state.selectedUid);
      document.getElementById('inspectorEmpty').classList.toggle('hidden', !!sel);
      // Below the desktop layout the inspector is a sheet: it follows the selection.
      const selUid = sel && state.tool === 'select' ? sel.uid : null;
      if (selUid !== refreshLogicUI.lastUid) {
        refreshLogicUI.lastUid = selUid;
        document.getElementById('rightSidebar').classList.toggle('arch-open', selUid !== null);
      }
      if (sel) {
        const asset = ASSET_MAP[sel.assetId];
        const fp = getFootprint(sel.assetId, sel.flipped);
        inspBox.classList.remove('hidden');
        document.getElementById('inspectorContent').innerHTML = `
          <div><b>Tên:</b> ${asset.name}</div>
          <div><b>Tọa độ:</b> (${sel.x}, ${sel.y}) — Kích thước: ${fp.w}×${fp.h}</div>
          <div><b>Hướng:</b> ${sel.flipped ? 'Đã lật' : 'Mặc định'}</div>
          <div><b>Công năng:</b> <span class="px-1.5 py-0.5 rounded text-[10px] font-medium ${asset.funcCls || 'bg-[#e5d8c0] text-[#5c5546]'}">${asset.funcRole || 'Trang trí'}</span></div>
          <button onclick="duplicateSelected()" class="mt-1.5 w-full py-1 px-2 rounded bg-[#e3ebe0] hover:bg-[#d5e0d2] text-[#2e5f4f] font-semibold text-[11px] transition">Nhân bản cấu kiện (D)</button>
        `;
      } else {
        inspBox.classList.add('hidden');
      }
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.style.opacity = '1';
      clearTimeout(t._timer);
      t._timer = setTimeout(() => { t.style.opacity = '0'; }, 2200);
    }

    // =========================================================
    // 8. GẮN SỰ KIỆN, NẠP THÊM PNG & TẢI ẢNH
    // =========================================================
    document.getElementById('toolPlace').addEventListener('click', () => setTool('place'));
    document.getElementById('toolSelect').addEventListener('click', () => setTool('select'));
    document.getElementById('toolErase').addEventListener('click', () => setTool('erase'));
    document.getElementById('toolPan').addEventListener('click', () => setTool('pan'));
    document.getElementById('btnFlip').addEventListener('click', toggleFlip);
    document.getElementById('btnUndo').addEventListener('click', undo);
    document.getElementById('btnRedo').addEventListener('click', redo);

    document.getElementById('btnClear').addEventListener('click', () => {
      if (state.items.length === 0 && Object.keys(state.ground).length === 0 && Object.keys(state.zones || {}).length === 0) return;
      state.items = [];
      state.ground = {};
      state.zones = {};
      state.selectedUid = null;
      state.movingUid = null;
      pushHistory();
      refreshLogicUI();
      render();
      showToast('Đã dọn trống mặt bằng');
    });

    document.getElementById('gridSizeSelect').addEventListener('change', e => {
      state.gridSize = parseInt(e.target.value, 10);
      const before = state.items.length + Object.keys(state.ground).length + Object.keys(state.zones || {}).length;
      state.items = state.items.filter(it => {
        const fp = getFootprint(it.assetId, it.flipped);
        return it.x + fp.w <= state.gridSize && it.y + fp.h <= state.gridSize;
      });
      // Floor tiles and zone cells outside the smaller plot go too, like the buildings.
      [state.ground, state.zones || {}].forEach(cells => {
        Object.keys(cells).forEach(k => {
          const [cx, cy] = k.split(',').map(Number);
          if (!(cx < state.gridSize && cy < state.gridSize)) delete cells[k];
        });
      });
      const removed = before - state.items.length - Object.keys(state.ground).length - Object.keys(state.zones || {}).length;
      if (state.selectedUid && !state.items.some(it => it.uid === state.selectedUid)) state.selectedUid = null;
      state.movingUid = null;
      centerCamera();
      pushHistory();
      refreshLogicUI();
      render();
      if (removed > 0) showToast('Đã bỏ ' + removed + ' món nằm ngoài khu đất mới — bấm Hoàn tác để lấy lại');
    });

    document.getElementById('btnZoomIn').addEventListener('click', () => {
      state.camera.zoom = Math.min(2.2, state.camera.zoom * 1.15);
      document.getElementById('btnZoomReset').textContent = Math.round(state.camera.zoom * 100) + '%';
      render();
    });
    document.getElementById('btnZoomOut').addEventListener('click', () => {
      state.camera.zoom = Math.max(MIN_ZOOM, state.camera.zoom / 1.15);
      document.getElementById('btnZoomReset').textContent = Math.round(state.camera.zoom * 100) + '%';
      render();
    });
    document.getElementById('btnZoomReset').addEventListener('click', () => { centerCamera(); render(); });
    document.getElementById('btnCenterView').addEventListener('click', () => { centerCamera(); render(); });

    document.getElementById('btnToggleGrid').addEventListener('click', e => {
      state.showGrid = !state.showGrid;
      e.currentTarget.classList.toggle('bg-[#244c3f]', state.showGrid);
      e.currentTarget.classList.toggle('text-white', state.showGrid);
      render();
    });

    document.getElementById('btnToggleSnap').addEventListener('click', toggleSnap);

    document.getElementById('btnToggleFootprint').addEventListener('click', e => {
      state.showFootprints = !state.showFootprints;
      e.currentTarget.classList.toggle('bg-[#2e5f4f]', state.showFootprints);
      e.currentTarget.classList.toggle('text-white', state.showFootprints);
      e.currentTarget.classList.toggle('bg-[#f8f3e8]', !state.showFootprints);
      e.currentTarget.classList.toggle('text-[#46574f]', !state.showFootprints);
      render();
    });

    document.getElementById('assetSearch').addEventListener('input', e => {
      state.searchQuery = e.target.value;
      renderAssetPalette();
    });

    document.querySelectorAll('.cat-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.activeCategory = tab.dataset.cat;
        document.querySelectorAll('.cat-tab').forEach(t => {
          t.className = 'cat-tab px-2 py-1 rounded text-[11px] font-medium bg-[#e5d8c0] text-[#46574f] hover:bg-[#dfd4bf]';
        });
        tab.className = 'cat-tab px-2 py-1 rounded text-[11px] font-medium bg-[#244c3f] text-white';
        renderAssetPalette();
      });
    });

    document.getElementById('btnDeleteSelected').addEventListener('click', () => {
      if (!state.selectedUid) return;
      state.items = state.items.filter(i => i.uid !== state.selectedUid);
      state.selectedUid = null;
      pushHistory();
      refreshLogicUI();
      render();
    });

    document.getElementById('btnFlipSelected').addEventListener('click', toggleFlip);
    document.getElementById('btnMoveSelected').addEventListener('click', () => {
      // The sheet would cover the cell the block is moved to.
      document.getElementById('rightSidebar').classList.remove('arch-open');
      if (!state.selectedUid) return;
      state.movingUid = state.selectedUid;
      showToast('Nhấp vào ô mới trên lưới để di chuyển');
      render();
    });

    document.getElementById('btnExportPNG').addEventListener('click', () => {
      // Xuất trọn khuôn viên ở tỉ lệ 100%, không phụ thuộc góc nhìn đang mở trên màn hình.
      const n = state.gridSize;
      const margin = 48;
      const headroom = 280; // chỗ cho công trình cao ở mép trên
      const scale = 2;
      const outW = n * TILE_W + margin * 2;
      const outH = n * TILE_H + headroom + margin * 2;
      const saved = {
        zoom: state.camera.zoom, x: state.camera.x, y: state.camera.y,
        hover: state.hoverCell, sel: state.selectedUid, mov: state.movingUid,
        css: canvas.style.cssText
      };
      let url = '';
      try {
        canvas.style.flex = 'none';
        canvas.style.width = outW + 'px';
        canvas.style.height = outH + 'px';
        canvas.width = outW * scale;
        canvas.height = outH * scale;
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        state.camera.zoom = 1;
        state.camera.x = outW / 2;
        state.camera.y = margin + headroom;
        state.hoverCell = null;
        state.selectedUid = null;
        state.movingUid = null;
        render();
        url = canvas.toDataURL('image/png');
      } finally {
        canvas.style.cssText = saved.css;
        state.camera.zoom = saved.zoom;
        state.camera.x = saved.x;
        state.camera.y = saved.y;
        state.hoverCell = saved.hover;
        state.selectedUid = saved.sel;
        state.movingUid = saved.mov;
        resizeCanvas();
      }
      const link = document.createElement('a');
      link.download = 'ban-ve-kien-truc.png';
      link.href = url;
      link.click();
      showToast('Đã xuất ảnh bản vẽ PNG');
    });

    const rightSidebar = document.getElementById('rightSidebar');
    document.getElementById('btnToggleLogicMobile').addEventListener('click', () => {
      rightSidebar.classList.toggle('arch-open');
    });
    document.getElementById('btnCloseRightMobile').addEventListener('click', () => {
      rightSidebar.classList.remove('arch-open');
    });

    // Phones: the asset palette is a sheet over the bottom of the drawing (arch.css), opened
    // from "Chọn mẫu" and closed again once a piece is picked.
    const archRoot = document.getElementById('phh-arch-root');
    const phoneLayout = window.matchMedia('(max-width: 767px), (max-height: 520px)');
    function setPaletteOpen(open) {
      archRoot.classList.toggle('palette-open', open);
      document.getElementById('btnOpenPalette').setAttribute('aria-expanded', String(open));
      if (open) rightSidebar.classList.remove('arch-open');
    }
    document.getElementById('btnOpenPalette').addEventListener('click', () => {
      setPaletteOpen(!archRoot.classList.contains('palette-open'));
    });
    document.getElementById('btnClosePalette').addEventListener('click', () => setPaletteOpen(false));
    document.getElementById('assetList').addEventListener('click', e => {
      if (phoneLayout.matches && e.target.closest('.asset-card')) setPaletteOpen(false);
    });

    function cleanWhiteBg(img) {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const cctx = c.getContext('2d');
      cctx.drawImage(img, 0, 0);
      const imgData = cctx.getImageData(0, 0, w, h);
      const d = imgData.data;
      if (d[3] < 250 || d[0] < 240 || d[1] < 240 || d[2] < 240) return img;
      const visited = new Uint8Array(w * h);
      const stack = [0, w - 1, (h - 1) * w, h * w - 1];
      while (stack.length > 0) {
        const idx = stack.pop();
        if (visited[idx]) continue;
        visited[idx] = 1;
        const p = idx * 4;
        if (d[p] > 238 && d[p + 1] > 238 && d[p + 2] > 238 && d[p + 3] > 200) {
          d[p + 3] = 0;
          const x = idx % w;
          const y = (idx - x) / w;
          if (x > 0) stack.push(idx - 1);
          if (x < w - 1) stack.push(idx + 1);
          if (y > 0) stack.push(idx - w);
          if (y < h - 1) stack.push(idx + w);
        }
      }
      cctx.putImageData(imgData, 0, 0);
      return c;
    }

    function preloadAssets() {
      let loaded = 0;
      const spriteAssets = ASSETS.filter(a => !a.procedural && a.src);
      spriteAssets.forEach(a => {
        const img = new Image();
        img.onload = () => {
          loadedImages[a.id] = a.isCustom ? cleanWhiteBg(img) : img;
          loaded++;
          if (loaded === spriteAssets.length) {
            document.getElementById('loadingStatus').textContent = `Sẵn sàng (${ASSETS.length}/${ASSETS.length})`;
            render();
          } else {
            document.getElementById('loadingStatus').textContent = `Đang tải (${loaded}/${spriteAssets.length})`;
            if (loaded % 40 === 0) render();
          }
        };
        img.onerror = () => {
          loaded++;
          if (loaded === spriteAssets.length) {
            document.getElementById('loadingStatus').textContent = `Sẵn sàng (${ASSETS.length}/${ASSETS.length})`;
            render();
          }
        };
        img.src = a.src;
        loadedImages[a.id] = img;
      });
    }

    window.addEventListener('resize', resizeCanvas);

    // =========================================================
    // 9. THUMBNAIL PROCEDURAL, XÂY THEO GIAN, PHÂN KHU & ANIMATION
    // =========================================================
    const procThumbCache = {};
    function getProceduralThumb(asset) {
      if (procThumbCache[asset.id]) return procThumbCache[asset.id];
      const c = document.createElement('canvas');
      c.width = 96; c.height = 96;
      const g = c.getContext('2d');
      drawProceduralIso(g, asset, 48, 74, 0.9, { w: asset.w, h: asset.h }, false, 0);
      procThumbCache[asset.id] = c.toDataURL('image/png');
      return procThumbCache[asset.id];
    }

    function duplicateSelected() {
      const sel = state.items.find(i => i.uid === state.selectedUid);
      if (!sel) return;
      state.selectedAssetId = sel.assetId;
      setFlipped(sel.flipped);
      setTool('place');
      renderAssetPalette();
      showToast('Đã sao chép cấu kiện — click lên bản đồ để đặt');
    }

    function renderZoneBrushes() {
      const el = document.getElementById('zoneBrushList');
      el.innerHTML = COURTYARD_ZONES.map(z => `
        <button data-zone="${z.id}" class="zone-brush px-2 py-1 rounded border text-left flex items-center gap-1.5 ${state.activeZone === z.id ? 'border-[#1e2d27] bg-[#f8f3e8] font-semibold' : 'border-[#cdbf9f] bg-white/60'}">
          <span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background:${z.border}"></span>
          <span class="truncate">${z.name}</span>
        </button>
      `).join('');
      el.querySelectorAll('.zone-brush').forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeZone = btn.dataset.zone;
          renderZoneBrushes();
        });
      });
    }

    // Bind new UI controls
    document.getElementById('toolZone').addEventListener('click', () => {
      setTool('zone');
      renderZoneBrushes();
    });
    document.getElementById('btnClearZoneBrush').addEventListener('click', () => {
      state.activeZone = null;
      renderZoneBrushes();
      showToast('Chế độ tẩy ô phân khu');
    });
    document.getElementById('btnToggleZones').addEventListener('click', e => {
      state.showZones = !state.showZones;
      e.target.className = 'px-2 py-1 rounded-lg text-[11px] font-medium transition ' + (state.showZones ? 'bg-[#e3ebe0] text-[#2e5f4f]' : 'text-[#46574f] hover:bg-[#e5d8c0]');
      render();
    });

    window.addEventListener('keydown', e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.toLowerCase() === 'd') duplicateSelected();
      if (e.key.toLowerCase() === 'z') document.getElementById('toolZone').click();
    });
    
    // =========================================================
    // 10. BẢN VẼ: LƯU & NẠP TỪ TÀI KHOẢN PHỦ HÁCH HÒA
    // =========================================================
    const ARCH_GRID_SIZES = [12, 16, 18, 20, 24];
    const archCloud = window.PHH_ARCH_CLOUD || null;
    // loadFailed: the saved plan could not be read, so what is on screen must not replace it.
    const arch = { key: null, canEdit: false, dirty: false, busy: false, ready: false, loadFailed: false, opening: 0 };
    // Not while a plan is still opening: the drawing on screen may belong to the previous one.
    const archCanSave = () => arch.canEdit && !arch.loadFailed && arch.ready;

    function archMarkDirty() {
      if (!arch.ready) return;
      arch.dirty = true;
      updateArchBar();
    }

    function serializePlan() {
      return {
        gridSize: state.gridSize,
        ground: state.ground,
        zones: state.zones,
        items: state.items
          .map(({ assetId, x, y, flipped, floor }) => ({ assetId, x, y, flipped: Boolean(flipped), floor: floor || 1 }))
      };
    }

    function applyPlan(plan, keepHistory) {
      const p = plan && typeof plan === 'object' ? plan : {};
      if (ARCH_GRID_SIZES.includes(p.gridSize)) state.gridSize = p.gridSize;
      document.getElementById('gridSizeSelect').value = String(state.gridSize);
      const cells = obj => {
        const out = {};
        if (obj && typeof obj === 'object') {
          Object.keys(obj).forEach(k => { if (typeof obj[k] === 'string') out[k] = obj[k]; });
        }
        return out;
      };
      state.ground = cells(p.ground);
      Object.keys(state.ground).forEach(k => { if (!ASSET_MAP[state.ground[k]]) delete state.ground[k]; });
      state.zones = cells(p.zones);
      state.items = (Array.isArray(p.items) ? p.items : [])
        .filter(it => it && ASSET_MAP[it.assetId])
        .map((it, idx) => ({
          uid: 'u_' + Date.now() + '_' + idx,
          assetId: it.assetId,
          x: Number(it.x) || 0,
          y: Number(it.y) || 0,
          flipped: Boolean(it.flipped),
          floor: Number(it.floor) || 1
        }));
      state.selectedUid = null;
      state.movingUid = null;
      if (!keepHistory) {
        state.history = [];
        state.historyIndex = -1;
      }
      pushHistory();
      centerCamera();
      refreshLogicUI();
      render();
    }

    function archTarget() {
      return archCloud ? archCloud.targets.find(t => t.key === arch.key) || null : null;
    }

    function updateArchBar() {
      const status = document.getElementById('archSaveStatus');
      const save = document.getElementById('archSave');
      const name = document.getElementById('archPlanName');
      const target = archTarget();
      save.disabled = arch.busy || !archCanSave();
      name.disabled = !archCanSave();
      // A plan cannot be swapped while it is being saved or another one is still opening.
      document.getElementById('archPlanSelect').disabled = arch.busy || !arch.ready;
      if (!archCloud || !archCloud.signedIn) {
        status.textContent = 'Bản nháp — đăng nhập ở trang chính để lưu';
      } else if (!arch.ready) {
        status.textContent = 'Đang mở bản vẽ…';
      } else if (arch.loadFailed) {
        status.textContent = 'Chưa tải được bản vẽ đã lưu — tải lại trang để thử lại';
      } else if (!arch.canEdit) {
        status.textContent = target && target.scope === 'clan'
          ? 'Chỉ xem — Gia chủ và Quản lý A mới lưu được'
          : 'Tài khoản chưa được duyệt nên chưa lưu được';
      } else if (arch.busy) {
        status.textContent = 'Đang lưu…';
      } else {
        status.textContent = arch.dirty ? 'Có thay đổi chưa lưu' : (archCloud.offline ? 'Đã lưu trên trình duyệt này' : 'Đã lưu');
      }
    }

    async function openArchPlan(key) {
      const opening = ++arch.opening;
      arch.ready = false;
      arch.key = key;
      const target = archTarget();
      arch.canEdit = Boolean(target && target.canEdit);
      document.getElementById('archPlanSelect').value = key;
      updateArchBar();
      let saved = null;
      if (archCloud && archCloud.signedIn) {
        const result = await archCloud.load(key);
        // A newer request to open a plan took over while this one was loading.
        if (opening !== arch.opening) return;
        arch.loadFailed = !result.ok;
        if (result.ok) saved = result.plan;
      } else {
        arch.loadFailed = false;
      }
      document.getElementById('archPlanName').value = saved ? saved.name : '';
      applyPlan(saved ? saved.data : { gridSize: 20 }, false);
      arch.dirty = false;
      arch.ready = true;
      updateArchBar();
      showToast(arch.loadFailed
        ? 'Chưa tải được bản vẽ đã lưu. Hãy tải lại trang; bản nháp lúc này không lưu được.'
        : saved ? 'Đã mở bản vẽ đã lưu' : 'Khuôn viên trống sẵn sàng để bạn tự thiết kế');
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '/kien-truc?plan=' + encodeURIComponent(key));
      }
    }

    async function saveArchPlan() {
      if (!archCloud || !arch.canEdit || arch.busy || !arch.ready) return;
      if (arch.loadFailed) {
        showToast('Chưa tải được bản vẽ đã lưu nên chưa lưu được. Hãy tải lại trang.');
        return;
      }
      arch.busy = true;
      updateArchBar();
      const key = arch.key;
      const savedState = JSON.stringify([document.getElementById('archPlanName').value, serializePlan()]);
      const result = await archCloud.save(key, document.getElementById('archPlanName').value, serializePlan());
      arch.busy = false;
      if (result.ok) {
        // Changes made while the save was on its way are still unsaved.
        const nowState = JSON.stringify([document.getElementById('archPlanName').value, serializePlan()]);
        if (arch.key === key && nowState === savedState) arch.dirty = false;
        showToast(result.dropped > 0
          ? 'Đã lưu bản vẽ, nhưng ' + result.dropped + ' món không lưu được vì nằm ngoài khu đất'
          : archCloud.offline ? 'Đã lưu bản vẽ trên trình duyệt này (chưa lưu lên tài khoản)' : 'Đã lưu bản vẽ');
      } else {
        const reasons = {
          not_signed_in: 'Hãy đăng nhập ở trang chính rồi lưu lại.',
          not_allowed: 'Bạn không có quyền lưu bản vẽ này.',
          too_large: 'Bản vẽ quá lớn, hãy bớt công trình rồi lưu lại.',
          not_loaded: 'Chưa tải được bản vẽ đã lưu nên chưa lưu được. Hãy tải lại trang.',
          failed: 'Chưa lưu được bản vẽ. Hãy thử lại.'
        };
        showToast(reasons[result.reason] || reasons.failed);
      }
      updateArchBar();
    }

    const archSelect = document.getElementById('archPlanSelect');
    const archTargets = archCloud ? archCloud.targets : [{ key: 'personal', label: 'Hậu viện cá nhân', canEdit: false, scope: 'personal' }];
    archTargets.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.key;
      opt.textContent = t.label + (t.scope === 'clan' && !t.canEdit ? ' (chỉ xem)' : '');
      archSelect.appendChild(opt);
    });
    archSelect.addEventListener('change', () => {
      if (arch.dirty && archCanSave() && !window.confirm('Bản vẽ đang mở có thay đổi chưa lưu. Chuyển sang bản vẽ khác và bỏ các thay đổi này?')) {
        archSelect.value = arch.key;
        return;
      }
      openArchPlan(archSelect.value);
    });
    document.getElementById('archSave').addEventListener('click', saveArchPlan);
    document.getElementById('archPlanName').addEventListener('input', archMarkDirty);
    document.getElementById('gridSizeSelect').addEventListener('change', archMarkDirty);
    document.getElementById('archBack').addEventListener('click', () => {
      try { window.sessionStorage.setItem('phh_open_tab', 'account'); } catch (err) { /* storage unavailable */ }
    });
    window.addEventListener('beforeunload', e => {
      if (arch.dirty && archCanSave()) e.preventDefault();
    });
    window.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveArchPlan();
      }
    });

    // Buttons rendered with inline onclick handlers look these up on window.
    window.duplicateSelected = duplicateSelected;

    if (window.lucide) lucide.createIcons();
    document.getElementById('archAssetSummary').textContent = `${ASSETS.length} mẫu kiến trúc`;
    document.getElementById('assetCountLabel').textContent = `Tài nguyên (${ASSETS.length})`;
    renderAssetPalette();
    preloadAssets();
    resizeCanvas();
    openArchPlan(archCloud && archTargets.some(t => t.key === archCloud.initialKey) ? archCloud.initialKey : archTargets[0].key);

})();
