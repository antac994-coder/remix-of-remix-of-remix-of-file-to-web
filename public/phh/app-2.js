  (function () {
    'use strict';

    const ADM_STORE_KEY = 'phh_admin_state_v1';
    const ADM_SESSION_KEY = 'phh_admin_session_v1';

    const ALL_PERMISSIONS = [
      // 1. Minh Tranh Ám Đấu
      { id: 'mtad:read', group: 'Minh Tranh Ám Đấu', label: 'Xem hồ sơ TVCN & lệnh ám sát' },
      { id: 'mtad:tvcn', group: 'Minh Tranh Ám Đấu', label: 'Ấn định / sửa TVCN, bảo hộ & cờ Hoàng thất' },
      { id: 'mtad:orders', group: 'Minh Tranh Ám Đấu', label: 'Tiếp nhận, duyệt, công bố kết quả Δ & đóng lệnh' },
      { id: 'mtad:spin', group: 'Minh Tranh Ám Đấu', label: 'Chạy vòng quay bắt sát thủ / tra chủ nhân (50%)' },
      // 2. Mật Vọng Lệnh
      { id: 'matvong:clues', group: 'Mật Vọng Lệnh', label: 'Thêm, sửa, xóa kho 120 manh mối & chỉnh acc/thời hạn' },
      { id: 'matvong:spoiler', group: 'Mật Vọng Lệnh', label: 'Mở khóa / khóa kho spoiler trên trang Mật Vọng' },
      { id: 'matvong:rumor', group: 'Mật Vọng Lệnh', label: 'Kiểm duyệt tin đồn, gắn cờ vượt cấp & cấp NPC làm chứng' },
      { id: 'matvong:deduction', group: 'Mật Vọng Lệnh', label: 'Chấm điểm suy luận (0–10), thưởng HK hoặc hủy bài' },
      { id: 'matvong:trace', group: 'Mật Vọng Lệnh', label: 'Xóa dấu vết, giảm người tiếp cận & reset 09:00 thứ Sáu' },
      { id: 'matvong:rates', group: 'Mật Vọng Lệnh', label: 'Xem & chỉnh sửa tỷ lệ quay Mật Vọng Lệnh (Mật — chỉ QTV)' },
      // 3. Kinh Thương
      { id: 'kinhthuong:shops', group: 'Kinh Thương', label: 'Quản lý 5 thương hộ hệ thống & thương hộ tư nhân' },
      { id: 'kinhthuong:stock', group: 'Kinh Thương', label: 'Cấp phát kho vật phẩm & kiểm soát trần giá/số lượng' },
      { id: 'kinhthuong:takeover', group: 'Kinh Thương', label: 'Chế độ QTV tiếp quản tiệm (giữ tên & ảnh quán)' },
      { id: 'kinhthuong:tax', group: 'Kinh Thương', label: 'Thu thuế 30%, phạt 70%/120%, đình chỉ & hủy tư cách' },
      // 4. Chính Giác Cung & Nhiệm vụ
      { id: 'cgc:offering', group: 'Chính Giác Cung & Nhiệm vụ', label: 'Mở khóa dâng hương & duyệt minh chứng (trần 100 CĐ/lễ, 2 lễ/tuần)' },
      { id: 'cgc:wheel', group: 'Chính Giác Cung & Nhiệm vụ', label: 'Cấp / trừ lượt quay Thiên Quan Tứ Phúc & ghi nhận thưởng' },
      { id: 'cgc:merit', group: 'Chính Giác Cung & Nhiệm vụ', label: 'Điều chỉnh công đức & xét duyệt mốc thưởng cá nhân / cộng đồng' },
      { id: 'cgc:quests', group: 'Chính Giác Cung & Nhiệm vụ', label: 'Giao, theo dõi & nghiệm thu nhiệm vụ Cơ duyên kỳ ngộ (NPC QTV NV)' },
      { id: 'quests:manage', group: 'Chính Giác Cung & Nhiệm vụ', label: 'Quản lý nhiệm vụ & hint ẩn: tạo, giao cho OC, nghiệm thu & trả thưởng HK' },
      { id: 'cgc:rates', group: 'Chính Giác Cung & Nhiệm vụ', label: 'Xem & chỉnh sửa tỷ lệ quay Thiên Quan Tứ Phúc (Mật — chỉ QTV)' },
      // 5. Kết toán & Tiền tệ / Bổng lộc
      { id: 'economy:ledger', group: 'Kết toán & Tiền tệ', label: 'Xem & cộng / trừ số dư Hòa bạc (HB), Hòa kim (HK) người chơi' },
      { id: 'economy:stipend', group: 'Kết toán & Tiền tệ', label: 'Phát bổng lộc định kỳ (Hậu cung & Quan viên) & phụ cấp' },
      { id: 'economy:exchange', group: 'Kết toán & Tiền tệ', label: 'Duyệt giao dịch quy đổi, khấu trừ & hoàn tiền' },
      { id: 'economy:settlement', group: 'Kết toán & Tiền tệ', label: 'Đối soát đóng top, chốt & khóa sổ kỳ kết toán' },
      { id: 'clans:supreme', group: 'Kết toán & Tiền tệ', label: 'Toàn quyền tối cao Ngân khố Thế Lực (tạo/sửa/xóa, bổ nhiệm & cưỡng chế điều chỉnh quỹ)' },
      // 6. Kiểm duyệt & Kỷ luật (KDV)
      { id: 'mod:posts', group: 'Kiểm duyệt & Kỷ luật (KDV)', label: 'Kiểm tra bài role, bình luận hợp lệ khi đóng top (tag KDV/QTV)' },
      { id: 'mod:violations', group: 'Kiểm duyệt & Kỷ luật (KDV)', label: 'Ghi nhận, phân loại & thống kê vi phạm (lần 1/2/3+, nộp phạt ĐTT)' },
      { id: 'mod:sanctions', group: 'Kiểm duyệt & Kỷ luật (KDV)', label: 'Ban hành cảnh cáo, tạm khóa quyền, đình chỉ & xử lý kháng cáo' },
      // 7. Nhân sự, OC & Chức sắc
      { id: 'roster:oc_review', group: 'Nhân sự, OC & Chức sắc', label: 'Sơ duyệt / phê duyệt hồ sơ OC mới & cấp quyền chính tuyến' },
      { id: 'roster:ranks', group: 'Nhân sự, OC & Chức sắc', label: 'Phong / giáng tước vị & phẩm hàm (Hậu cung, Hoàng thất, Quan chế)' },
      { id: 'roster:factions', group: 'Nhân sự, OC & Chức sắc', label: 'Chuyển đổi gia tộc / phe phái & gán chức danh quản lý nội bộ' },
      { id: 'players:manage', group: 'Nhân sự, OC & Chức sắc', label: 'Toàn quyền quản lý tài khoản người chơi (sửa hồ sơ, HB/HK/CĐ, khóa/mở & xóa)' },
      // 8. Nội dung, Quy định & Bản đồ
      { id: 'content:rules', group: 'Nội dung & Bản đồ', label: 'Cập nhật thông báo, điều luật, biểu mẫu & hướng dẫn chung' },
      { id: 'content:map', group: 'Nội dung & Bản đồ', label: 'Quản lý trạng thái / ghi chú 25 cung thất Nội Đình & 10 địa điểm' },
      { id: 'content:docs', group: 'Nội dung & Bản đồ', label: 'Quản lý mục lục tài liệu tra cứu (Tàng Kinh Các) & ghi chú vận hành' },
      { id: 'lots:supreme', group: 'Nội dung & Bản đồ', label: 'Toàn quyền tối cao Chợ Đất & Lô Đất (duyệt/hủy/thu hồi lệnh, sang tên & đặt lại lô đất)' },
      // 9. Hệ thống & Phân quyền
      { id: 'system:accounts', group: 'Hệ thống & Phân quyền', label: 'Tạo, sửa, khóa / mở khóa tài khoản QTV' },
      { id: 'system:rbac', group: 'Hệ thống & Phân quyền', label: 'Cấp / thu hồi chi tiết từng quyền hạn & đổi vai trò tài khoản' },
      { id: 'system:backup', group: 'Hệ thống & Phân quyền', label: 'Sao lưu / phục hồi dữ liệu JSON & đặt lại mặc định' },
      { id: 'system:logs', group: 'Hệ thống & Phân quyền', label: 'Xem, lọc và xóa nhật ký kiểm toán hoạt động QTV' },
      { id: 'system:supreme', group: 'Hệ thống & Phân quyền', label: 'Toàn quyền tối cao (vượt mọi khóa kiểm soát, xem dữ liệu mật & can thiệp toàn bộ phân hệ)' }
    ];

    const ROLE_PERMS = {
      'Siêu QTV': ALL_PERMISSIONS.map(p => p.id),
      'QTV Thẩm án': [
        'mtad:read', 'mtad:tvcn', 'mtad:orders', 'mtad:spin',
        'matvong:clues', 'matvong:spoiler', 'matvong:rumor', 'matvong:deduction', 'matvong:trace',
        'mod:posts', 'mod:violations', 'roster:oc_review', 'system:logs'
      ],
      'QTV Nhiệm vụ': [
        'mtad:read',
        'matvong:clues', 'matvong:rumor', 'matvong:deduction', 'matvong:trace',
        'cgc:offering', 'cgc:wheel', 'cgc:merit', 'cgc:quests', 'quests:manage',
        'system:logs'
      ],
      'QTV Kinh thương': [
        'kinhthuong:shops', 'kinhthuong:stock', 'kinhthuong:takeover', 'kinhthuong:tax',
        'economy:ledger', 'economy:stipend', 'economy:exchange', 'economy:settlement',
        'cgc:wheel', 'cgc:merit', 'system:logs'
      ],
      'Kiểm duyệt viên (KDV)': [
        'mtad:read', 'matvong:rumor',
        'mod:posts', 'mod:violations', 'mod:sanctions',
        'roster:oc_review', 'content:rules', 'system:logs'
      ],
      'QTV Nhân sự & Chức sắc': [
        'mtad:read', 'mtad:tvcn',
        'roster:oc_review', 'roster:ranks', 'roster:factions',
        'economy:stipend', 'mod:violations', 'system:logs'
      ],
      'QTV Nội dung & Bản đồ': [
        'content:rules', 'content:map', 'content:docs', 'system:logs'
      ]
    };

    const ROLE_DESCS = {
      'Siêu QTV': 'Toàn quyền tối cao 41/41 trên mọi phân hệ (bao gồm tỷ lệ quay mật, tài khoản người chơi, Ngân khố Thế Lực, Chợ Đất & Lô Đất), quản lý tài khoản QTV, phân quyền chi tiết và sao lưu hệ thống.',
      'QTV Thẩm án': 'Phụ trách Minh Tranh Ám Đấu, vụ án Mật Vọng Lệnh, kho 120 manh mối, chấm suy luận và sơ duyệt liên quan.',
      'QTV Nhiệm vụ': 'Phụ trách Chính Giác Cung (dâng hương, vòng quay Thiên Quan Tứ Phúc, công đức), nhiệm vụ Cơ duyên kỳ ngộ, nhiệm vụ & hint ẩn của OC, Mật Vọng.',
      'QTV Kinh thương': 'Phụ trách Kinh Thương (5 thương hộ hệ thống & tư nhân), tiền tệ HB/HK, bổng lộc & chốt kỳ kết toán.',
      'Kiểm duyệt viên (KDV)': 'Phụ trách duyệt bài/đóng top, ghi nhận & thống kê vi phạm, cảnh cáo, kháng cáo và sơ duyệt OC.',
      'QTV Nhân sự & Chức sắc': 'Phụ trách duyệt OC, quyền chính tuyến, phong/giáng phẩm hàm, gia tộc & bổng lộc định kỳ.',
      'QTV Nội dung & Bản đồ': 'Phụ trách thông báo, điều luật, hướng dẫn, trạng thái bản đồ Nội Đình & Kinh thành.'
    };

    const ASSASSIN_LEVELS = [
      { key: 'a1', name: 'Thích khách phổ thông', val: 20 },
      { key: 'a2', name: 'Sát thủ huấn luyện', val: 35 },
      { key: 'a3', name: 'Sát thủ tinh nhuệ', val: 55 },
      { key: 'a4', name: 'Sát thủ hàng đầu', val: 80 },
      { key: 'a5', name: 'Thủ lĩnh sát thủ', val: 110 },
      { key: 'a6', name: 'Ám tử Huyền Cục', val: 145 }
    ];

    const PRICE_LIMITS = {
      system: {
        'Thượng phẩm': { maxItems: 7, min: 5000, max: 15000, weeklyCap: 1, note: 'Tối đa 1 món 15.000 HB; 4 món 10.000–15.000 HB' },
        'Trung phẩm': { maxItems: 10, min: 200, max: 700, weeklyCap: 3, note: 'Tối đa 1 món 700 HB' },
        'Thường phẩm': { maxItems: 15, min: 5, max: 200, weeklyCap: 7, note: 'Tối đa 10 món 200 HB' }
      },
      private: {
        'Trung phẩm': { maxItems: 5, min: 200, max: 700, weeklyCap: 5, note: 'Tối đa 1 món 700 HB' },
        'Thường phẩm': { maxItems: 5, min: 5, max: 200, weeklyCap: 10, note: 'Tối đa 3 món 200 HB' }
      }
    };

    const RUMOR_SCOPES = {
      'Trà dư tửu hậu': { post: 50, inv: 70, witness: false },
      'Hậu cung': { post: 60, inv: 80, witness: true },
      'Quan trường': { post: 40, inv: 60, witness: true },
      'Thế gia vọng tộc': { post: 35, inv: 55, witness: false }
    };

    // Deterministic SHA-256 hex (uses Web Crypto if available, pure fallback otherwise)
    async function hashPass(str) {
      const salt = 'PHH_LOCAL_ADMIN_V1::';
      const data = salt + str;
      try {
        if (window.crypto && window.crypto.subtle) {
          const enc = new TextEncoder().encode(data);
          const buf = await window.crypto.subtle.digest('SHA-256', enc);
          return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
      } catch (e) {}
      let h = 2166136261;
      for (let i = 0; i < data.length; i++) {
        h ^= data.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return 'fnv_' + (h >>> 0).toString(16).padStart(8, '0');
    }

    function escapeHtml(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function fmtNum(n) {
      return Number(n || 0).toLocaleString('vi-VN');
    }

    function nowStr() {
      const d = new Date();
      return d.toLocaleString('vi-VN', { hour12: false });
    }

    function calcMtadOutcome(dbh, dck, isRoyal) {
      const delta = dck - dbh;
      let injury = '', trace = '', severity = 'ok';
      if (delta < -30) {
        injury = 'Nhân vật an toàn, thích khách tử trận.';
        trace = isRoyal ? 'Hoàng thất: Đủ bằng chứng kết tội mưu đại nghịch (bắt tối đa 2 sát thủ, 50% tra ra chủ nhân).' : 'Phe thủ bắt tối đa 2 sát thủ · 50% có manh mối tra ra chủ nhân.';
        severity = 'ok';
      } else if (delta <= -20) {
        injury = 'Nhân vật an toàn, thích khách rút lui thất bại một phần.';
        trace = isRoyal ? 'Hoàng thất: Chưa tới ngưỡng −19 nhưng cần lưu hồ sơ cảnh giác.' : 'Chưa đủ manh mối kết tội chủ nhân phía sau.';
        severity = 'ok';
      } else if (delta <= -1) {
        injury = 'Nhân vật an toàn hoặc xây xát nhẹ, không tổn hại căn cơ.';
        trace = isRoyal ? 'Hoàng thất (Δ ≥ −19): Kích hoạt điều tra tội mưu đại nghịch!' : 'Chưa đủ bằng chứng trực tiếp; có thể điều tra thêm qua Mật Vọng.';
        severity = isRoyal ? 'warn' : 'ok';
      } else if (delta === 0) {
        injury = 'Cân bằng: Xây xát nhẹ / thương nhẹ ngắn hạn.';
        trace = isRoyal ? 'Hoàng thất (Δ ≥ −19): Điều tra ngay tội mưu đại nghịch!' : 'Thích khách có thể bị truy dấu vết tại hiện trường.';
        severity = 'warn';
      } else if (delta <= 15) {
        injury = 'Bị thương nhẹ (tự quyết có thể chọn thương nặng hơn).';
        trace = isRoyal ? 'Hoàng thất: Điều tra khẩn cấp tội mưu đại nghịch!' : 'Được quyền giữ kín hoặc mở điều tra Mật Vọng.';
        severity = 'warn';
      } else if (delta <= 30) {
        injury = 'Bị thương vừa — suy giảm ĐTV tạm thời (−5).';
        trace = isRoyal ? 'Hoàng thất: Truy nã toàn kinh thành tội mưu đại nghịch!' : 'QTV thông báo riêng tư chi tiết thương thế cho người chơi.';
        severity = 'warn';
      } else if (delta <= 50) {
        injury = 'Bị thương nặng — suy giảm ĐTV (−10), hạn chế hành động.';
        trace = isRoyal ? 'Hoàng thất: Đại án triều đình!' : 'QTV báo riêng tư; người chơi có thể chọn mức nặng hơn.';
        severity = 'bad';
      } else {
        injury = 'Nguy kịch / Tử vong (chỉ áp dụng khi QTV xác nhận công bố).';
        trace = isRoyal ? 'Hoàng thất: Chấn động triều đình — kích hoạt điều tra đặc biệt!' : 'Người chơi dừng hoạt động OC nếu QTV xác nhận tử vong.';
        severity = 'bad';
      }
      return { delta, injury, trace, severity };
    }

    function calcDeductionReward(score) {
      const s = Number(score);
      if (isNaN(s) || s < 5) return 0;
      if (s < 6) return 35;
      if (s < 7) return 50;
      if (s < 8) return 70;
      if (s < 9) return 100;
      if (s < 10) return 200;
      return 300;
    }

    function defaultState() {
      return {
        lastReset: 'Chưa thực hiện reset tuần (mốc 09:00 thứ Sáu)',
        accounts: [
          {
            id: 'acc_root',
            username: 'qtv_phh',
            displayName: 'Đại Quản Trị Phủ Hách Hòa',
            role: 'Siêu QTV',
            passHash: null, // populated async on init
            active: true,
            permissions: [...ALL_PERMISSIONS.map(p => p.id)],
            createdAt: nowStr()
          }
        ],
        mtadProfiles: [
          { id: 'mp_1', name: 'Mục tiêu mẫu — Hoàng thất', role: 'Hoàng tử / Hậu duệ hoàng thất nam', tvcn: 25, bhdd: 860, tusi: 0, amve: 2, thive: 0, penalty: 0, royal: true, note: 'Phủ Quận vương' },
          { id: 'mp_2', name: 'Mục tiêu mẫu — Triều thần', role: 'Quan viên / Công tử văn', tvcn: 16, bhdd: 62, tusi: 0, amve: 1, thive: 2, penalty: 0, royal: false, note: 'Phủ quan Tam phẩm' }
        ],
        mtadOrders: [
          {
            id: 'ord_101',
            requester: 'Ẩn danh (Mẫu)',
            targetName: 'Mục tiêu mẫu — Triều thần',
            targets: 1,
            location: 'Phủ quan Tam phẩm',
            reason: 'Mạch diễn tranh chấp quyền lực tại bộ Hộ.',
            dbh: 106,
            dck: 110,
            isRoyal: false,
            assassins: { a1: 0, a2: 0, a3: 2, a4: 0, a5: 0, a6: 0 },
            status: 'Chờ duyệt',
            spinResult: '',
            privateNote: 'Báo trước 24h · QTV công bố tối đa sau 12h.',
            createdAt: nowStr()
          }
        ],
        rumors: [
          { id: 'rm_1', author: 'Mẫu kiểm thử', scope: 'Hậu cung', content: 'Có cung nhân trông thấy đèn sáng lạ tại Tây cung giờ Tý.', overstep: false, status: 'Chờ duyệt', spinResult: '', witnessGranted: false, createdAt: nowStr() }
        ],
        deductions: [
          { id: 'dd_1', author: 'Mẫu kiểm thử', title: 'Suy luận về dấu chân tại ao sen', score: 7.5, rewardHK: 70, validClue: true, status: 'Chờ xác nhận', note: 'Khớp manh mối Phong Văn #1', createdAt: nowStr() }
        ],
        traceActions: [],
        clueOverrides: {}, // id -> modified clue object or { _deleted: true }
        customClues: [],
        systemShops: [
          { id: 'shop_vai', category: 'Vải', name: 'Cẩm Tú Phường (Chưa đặt)', owner: '', ownerRestricted: false, status: 'Đang mở đăng ký', revenue: 0, fine: 0, items: [] },
          { id: 'shop_ts', category: 'Trang sức', name: 'Kim Hoàn Các (Chưa đặt)', owner: '', ownerRestricted: false, status: 'Đang mở đăng ký', revenue: 0, fine: 0, items: [] },
          { id: 'shop_ngoc', category: 'Ngọc', name: 'Bích Ngọc Đường (Chưa đặt)', owner: '', ownerRestricted: false, status: 'Đang mở đăng ký', revenue: 0, fine: 0, items: [] },
          { id: 'shop_tranh', category: 'Tứ bảo', name: 'Đan Thanh Hiên (Chưa đặt)', owner: '', ownerRestricted: false, status: 'Đang mở đăng ký', revenue: 0, fine: 0, items: [] },
          { id: 'shop_su', category: 'Đồ sứ', name: 'Thanh Từ Phường (Chưa đặt)', owner: '', ownerRestricted: false, status: 'Đang mở đăng ký', revenue: 0, fine: 0, items: [] }
        ],
        privateShops: [],
        cgcPlayers: [
          { id: 'cp_1', ocName: 'Thẩm Thanh Lan (Mẫu)', group: 'Hậu cung', offeringUnlocked: true, weeklyOfferings: 1, spins: 2, merit: 120, lastNote: 'Đã nộp minh chứng lễ vật hợp lệ tuần này.' },
          { id: 'cp_2', ocName: 'Lý Minh Hiên (Mẫu)', group: 'Quan viên', offeringUnlocked: false, weeklyOfferings: 0, spins: 1, merit: 60, lastNote: 'Chờ QTV NV mở khóa dâng hương.' }
        ],
        cgcQuests: [
          { id: 'cq_1', ocName: 'Thẩm Thanh Lan (Mẫu)', type: 'Quý nhân tương trợ I', npc: 'QTV NV', reward: '1 lượt quay + 50 HB', status: 'Đang thực hiện', createdAt: nowStr() },
          { id: 'cq_2', ocName: 'Lý Minh Hiên (Mẫu)', type: 'Cơ duyên kỳ ngộ (chức sắc cao hơn)', npc: 'QTV NV', reward: '1 Mật Vọng Lệnh', status: 'Chờ nghiệm thu', createdAt: nowStr() }
        ],
        wallets: [
          { id: 'wl_1', ocName: 'Thẩm Thanh Lan (Mẫu)', group: 'Hậu cung', rank: 'Tần (Tòng Tam phẩm)', hb: 1200, hk: 25, stipendHB: 300, note: 'Đã nhận bổng kỳ trước' },
          { id: 'wl_2', ocName: 'Lý Minh Hiên (Mẫu)', group: 'Quan viên', rank: 'Tri phủ (Tòng Tứ phẩm)', hb: 850, hk: 10, stipendHB: 220, note: '' }
        ],
        ledgerTx: [
          { id: 'tx_1', time: nowStr(), ocName: 'Thẩm Thanh Lan (Mẫu)', currency: 'HB', amount: 300, type: 'Phát bổng lộc', reason: 'Bổng lộc kỳ mẫu', actor: 'qtv_phh' },
          { id: 'tx_2', time: nowStr(), ocName: 'Lý Minh Hiên (Mẫu)', currency: 'HK', amount: 10, type: 'Thưởng nhiệm vụ', reason: 'Thưởng suy luận đạt ngưỡng', actor: 'qtv_phh' }
        ],
        settlements: [
          { id: 'st_1', period: 'Kỳ kết toán mẫu (Thứ Sáu)', closedAt: 'Đang mở', totalHB: 300, totalHK: 10, status: 'Đang đối soát', note: 'Chờ KDV xác nhận danh sách đóng top.' }
        ],
        violations: [
          { id: 'vl_1', ocName: 'Tài khoản mẫu A', link: '', time: nowStr(), count: 1, content: 'Nộp thiếu bằng chứng khi đóng top', postUrl: '', evidence: '', penalty: 'Nộp cho ĐTT 50K', status: 'Đang xử lý' }
        ],
        postChecks: [
          { id: 'pc_1', ocName: 'Thẩm Thanh Lan (Mẫu)', title: 'Top đối thoại Ngự Hoa Viên', wordCount: 850, valid: true, status: 'Hợp lệ', reviewer: 'qtv_phh', createdAt: nowStr() }
        ],
        ocRoster: [
          { id: 'oc_1', ocName: 'Thẩm Thanh Lan (Mẫu)', faction: 'Hậu cung', rank: 'Tần · Tòng Tam phẩm', mainline: true, approved: true, note: 'Đủ điều kiện tham gia Mật Vọng Lệnh' },
          { id: 'oc_2', ocName: 'Lý Minh Hiên (Mẫu)', faction: 'Quan viên', rank: 'Tri phủ · Tòng Tứ phẩm', mainline: true, approved: true, note: 'Thuộc bộ Hộ' },
          { id: 'oc_3', ocName: 'Trần Uyển Nghi (Mẫu)', faction: 'Thế gia', rank: 'Chờ phân phong', mainline: false, approved: false, note: 'Hồ sơ OC mới chờ KDV/Nhân sự duyệt' }
        ],
        siteNotices: [
          { id: 'nt_1', title: 'Lịch reset tuần Mật Vọng Lệnh', category: 'Hệ thống', body: 'Reset hoạt động lúc 00:00 thứ Sáu; xóa dấu vết reset lúc 09:00 thứ Sáu (giờ Việt Nam).', pinned: true, updatedAt: nowStr() },
          { id: 'nt_2', title: 'Lưu ý quy định Chính Giác Cung', category: 'Quy định', body: 'Dâng hương tối đa 2 lễ/tuần (trần 100 công đức/lễ). Web không tích hợp tính năng xin xăm trực tiếp.', pinned: true, updatedAt: nowStr() }
        ],
        mapOverrides: [
          { id: 'mo_1', area: 'Nội Đình', place: 'Chính Giác Cung', status: 'Mở cửa bình thường', note: 'Đón tiếp lễ vật & công đức theo lịch tuần.' },
          { id: 'mo_2', area: 'Nội Đình', place: 'Thái Hòa Điện', status: 'Hạn chế (Nghi lễ)', note: 'Chỉ mở cho thiết triều & đại sự triều đình.' }
        ],
        logs: []
      };
    }

    let state = null;
    let currentUser = null;
    let activeAdmSub = 'overview';
    let mvOriginalClues = null;

    function loadState() {
      try {
        const raw = localStorage.getItem(ADM_STORE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          state = Object.assign(defaultState(), parsed);
          if (!Array.isArray(state.accounts) || state.accounts.length === 0) state.accounts = defaultState().accounts;
          state.accounts.forEach(a => {
            if (a.id === 'acc_root' || a.role === 'Siêu QTV') {
              a.role = 'Siêu QTV';
              a.permissions = [...ALL_PERMISSIONS.map(p => p.id)];
            } else if (!Array.isArray(a.permissions)) {
              a.permissions = [...(ROLE_PERMS[a.role] || [])];
            }
          });
          return;
        }
      } catch (e) {}
      state = defaultState();
    }

    function saveState() {
      try {
        localStorage.setItem(ADM_STORE_KEY, JSON.stringify(state));
      } catch (e) {
        showToast('Cảnh báo: Không thể lưu vào localStorage (có thể đầy dung lượng).');
      }
    }

    function addLog(module, action, detail) {
      if (!state) return;
      state.logs.unshift({
        time: nowStr(),
        user: currentUser ? currentUser.username : 'system',
        module,
        action,
        detail: String(detail || '')
      });
      if (state.logs.length > 300) state.logs.length = 300;
      saveState();
    }

    function hasPerm(permId) {
      if (!currentUser) return false;
      if (currentUser.id === 'acc_root' || currentUser.role === 'Siêu QTV') return true;
      if (Array.isArray(currentUser.permissions) && currentUser.permissions.includes('system:supreme')) return true;
      return Array.isArray(currentUser.permissions) && currentUser.permissions.includes(permId);
    }

    // Admin rights live on the server; these explain why it refused a change.
    const ADMIN_ERRORS = {
      not_found: 'Không tìm thấy tài khoản có tên đăng nhập này. Người đó cần đăng ký trước.',
      self: 'Bạn không thể tự đổi, tự khóa hoặc tự xóa quyền QTV của chính mình.',
      not_allowed: 'Tài khoản của bạn không đủ quyền để thực hiện thay đổi này (chỉ cấp được những quyền mình đang có; chỉ Siêu QTV mới thay đổi được Siêu QTV).',
      bad_role: 'Vai trò không hợp lệ.',
      bad_permission: 'Danh sách quyền không hợp lệ.'
    };
    function adminError(reason) {
      return ADMIN_ERRORS[reason] || 'Chưa lưu được thay đổi quyền QTV lên máy chủ. Hãy thử lại.';
    }
    async function saveQtvRights(entryId, role, permissions) {
      const id = String(entryId || '').startsWith('qtv_') ? String(entryId).slice(4) : '';
      if (!window.PHH_CLOUD || !id) return false;
      const res = await window.PHH_CLOUD.admin.update(id, role, permissions);
      if (!res.ok) showToast(adminError(res.reason));
      return res.ok;
    }

    function hasAnyPerm(ids) {
      return ids.some(id => hasPerm(id));
    }

    function renderLocked(el, label, requiredPerms) {
      el.innerHTML = `
        <div class="paper-card p-6 border-t-4 border-t-seal text-center space-y-2">
          <div class="inline-flex h-10 w-10 items-center justify-center border border-seal/40 bg-[#f2e6e1] font-cjk text-lg font-bold text-seal">禁</div>
          <h3 class="font-serif-title text-lg font-bold text-ink">Chưa được cấp quyền truy cập: ${escapeHtml(label)}</h3>
          <p class="text-xs text-ink-muted max-w-lg mx-auto">Tài khoản <strong>${escapeHtml(currentUser ? currentUser.username : '')}</strong> (${escapeHtml(currentUser ? currentUser.role : '')}) chưa có quyền thao tác ở phân hệ này. Vui lòng liên hệ <strong>Siêu QTV</strong> để cấp quyền.</p>
          <div class="flex flex-wrap justify-center gap-1.5 pt-2">
            ${requiredPerms.map(id => `<span class="adm-badge adm-badge-bad font-mono">${escapeHtml(id)}</span>`).join('')}
          </div>
        </div>
      `;
    }

    function showToast(msg) {
      const el = document.getElementById('adm-toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window.__admToastTimer);
      window.__admToastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
    }

    function openModal(title, bodyHtml) {
      const m = document.getElementById('adm-modal');
      document.getElementById('adm-modal-title').textContent = title;
      document.getElementById('adm-modal-body').innerHTML = bodyHtml;
      m.classList.remove('hidden');
    }

    function closeModal() {
      document.getElementById('adm-modal').classList.add('hidden');
    }

    // Sync Admin clue edits directly with the live MAT_VONG_DATA array on the public tab
    function syncMatVongLive() {
      if (typeof MAT_VONG_DATA === 'undefined' || !Array.isArray(MAT_VONG_DATA)) return;
      if (!mvOriginalClues) {
        mvOriginalClues = MAT_VONG_DATA.map(c => Object.assign({}, c));
      }
      const next = [];
      mvOriginalClues.forEach(c => {
        const ov = state.clueOverrides && state.clueOverrides[String(c.id)];
        if (ov && ov._deleted) return;
        next.push(ov ? Object.assign({}, c, ov) : Object.assign({}, c));
      });
      (state.customClues || []).forEach(c => next.push(Object.assign({}, c)));
      MAT_VONG_DATA.splice(0, MAT_VONG_DATA.length, ...next);
      if (typeof renderMatVong === 'function') {
        try { renderMatVong(); } catch (e) {}
      }
    }

    function updateAuthUI() {
      const gate = document.getElementById('adm-login-gate');
      const ws = document.getElementById('adm-workspace');
      const ctrls = document.getElementById('adm-header-controls');
      const badge = document.getElementById('adm-user-badge');
      if (!gate || !ws || !ctrls) return;
      if (currentUser) {
        gate.classList.add('hidden');
        ws.classList.remove('hidden');
        ctrls.classList.remove('hidden');
        ctrls.classList.add('flex');
        const permCount = currentUser.role === 'Siêu QTV' ? ALL_PERMISSIONS.length : (currentUser.permissions || []).length;
        badge.textContent = `${currentUser.displayName} · ${currentUser.role} (${permCount}/${ALL_PERMISSIONS.length} quyền)`;
        renderAdmTab(activeAdmSub);
      } else {
        gate.classList.remove('hidden');
        ws.classList.add('hidden');
        ctrls.classList.add('hidden');
        ctrls.classList.remove('flex');
      }
      if (window.PHH_SYNC_ACCOUNT_NAV) window.PHH_SYNC_ACCOUNT_NAV();
    }

    // Real player accounts still waiting for approval; the demo sheet is not one.
    function waitingPlayers() {
      try {
        const list = JSON.parse(localStorage.getItem('phh_player_accounts_v1') || '[]');
        return Array.isArray(list) ? list.filter(a => a && a.id !== 'plr_demo' && !a.approved && !a.suspended) : [];
      } catch (e) { return []; }
    }

    // New sign-ups appear by themselves. The list is only replaced while nobody is editing it.
    async function refreshPlayerList() {
      const panel = document.getElementById('tab-admin');
      const idle = () => Boolean(currentUser) && !document.hidden && panel && !panel.classList.contains('hidden')
        && ['overview', 'accounts'].includes(activeAdmSub)
        && document.getElementById('adm-modal').classList.contains('hidden')
        && ![...document.querySelectorAll('#adm-content input, #adm-content textarea')].some(i => i.value !== i.defaultValue || i.checked !== i.defaultChecked);
      if (!idle() || !window.PHH_CLOUD?.admin) return;
      try {
        if (await window.PHH_CLOUD.admin.refreshPlayers(idle)) renderAdmTab(activeAdmSub);
      } catch (e) {
        console.error('[phh-admin] could not refresh the player list', e);
      }
    }
    setInterval(refreshPlayerList, 8000);

    function renderAdmTab(sub) {
      activeAdmSub = sub;
      const waiting = waitingPlayers().length;
      const waitingBadge = document.getElementById('adm-waiting-count');
      if (waitingBadge) waitingBadge.textContent = waiting ? ` (${waiting} chờ duyệt)` : '';
      document.querySelectorAll('#adm-subnav .adm-pill').forEach(b => {
        b.classList.toggle('active', b.dataset.admSub === sub);
      });
      const el = document.getElementById('adm-content');
      if (!el) return;
      if (sub === 'overview') renderAdmOverview(el);
      else if (sub === 'mtad') renderAdmMtad(el);
      else if (sub === 'matvong') renderAdmMatVong(el);
      else if (sub === 'kinhthuong') renderAdmKinhThuong(el);
      else if (sub === 'cgc') renderAdmCgc(el);
      else if (sub === 'economy') renderAdmEconomy(el);
      else if (sub === 'moderation') renderAdmModeration(el);
      else if (sub === 'roster') renderAdmRoster(el);
      else if (sub === 'content') renderAdmContent(el);
      else if (sub === 'accounts') renderAdmAccounts(el);
      else if (sub === 'logs') renderAdmLogs(el);
      else if (sub === 'quests') renderAdmQuests(el);
    }

    // The quest screen lives in app-8.js, which loads later and shares these helpers.
    // Panels that read and change real accounts (rules-ui.js) sit on top of these two screens.
    function withRulesPanel(draw, kind, perms, ctx) {
      return function (el) {
        draw(el);
        if (!window.PHH_RULES_UI || !hasAnyPerm(perms)) return;
        el.insertAdjacentHTML('afterbegin', `<div data-rules="${kind}" class="mb-5"></div>`);
        window.PHH_RULES_UI.scan(el, Object.assign({ say: showToast }, ctx()));
      };
    }
    renderAdmMtad = withRulesPanel(renderAdmMtad, 'adm-dhc', ['mtad:read', 'mtad:orders'], () => ({ canDecide: hasPerm('mtad:orders') }));
    renderAdmCgc = withRulesPanel(renderAdmCgc, 'adm-cgc', ['cgc:offering', 'cgc:wheel', 'cgc:merit'], () => ({ canOffer: hasPerm('cgc:offering'), canWheel: hasPerm('cgc:wheel'), canMerit: hasPerm('cgc:merit') }));

    renderAdmMatVong = withRulesPanel(renderAdmMatVong, 'adm-cases', ['matvong:clues', 'matvong:deduction'], () => ({}));

    window.PHH_ADMIN_UI = { hasPerm, openModal, closeModal, showToast, addLog, escapeHtml, fmtNum, openTab: renderAdmTab, activeTab: () => activeAdmSub };
    function renderAdmQuests(el) {
      if (!hasPerm('quests:manage')) return renderLocked(el, 'Quản lý Nhiệm vụ', ['quests:manage']);
      window.PHH_RENDER_QUEST_ADMIN?.(el);
    }

    // ==================== 1. OVERVIEW & PERMISSIONS ====================
    function renderAdmOverview(el) {
      const pendingOrders = state.mtadOrders.filter(o => o.status === 'Chờ duyệt').length;
      const clueCount = typeof MAT_VONG_DATA !== 'undefined' ? MAT_VONG_DATA.length : 0;
      const pendingRumors = state.rumors.filter(r => r.status === 'Chờ duyệt').length;
      const totalRev = state.systemShops.reduce((s, x) => s + (Number(x.revenue) || 0), 0);
      const totalTax = Math.round(totalRev * 0.30);
      const activeShops = state.systemShops.filter(x => x.owner).length;
      const totalHK = state.deductions.filter(d => d.status === 'Đã thưởng').reduce((s, d) => s + (Number(d.rewardHK) || 0), 0);

      const permGroups = {};
      ALL_PERMISSIONS.forEach(p => {
        if (!permGroups[p.group]) permGroups[p.group] = [];
        permGroups[p.group].push(p);
      });

      el.innerHTML = `
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div class="paper-card p-4 border-t-4 border-t-seal">
            <div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Minh Tranh Ám Đấu</div>
            <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${state.mtadOrders.length} lệnh</div>
            <div class="text-xs text-seal font-medium">${pendingOrders} chờ duyệt · ${state.mtadProfiles.length} hồ sơ TVCN</div>
          </div>
          <div class="paper-card p-4 border-t-4 border-t-pine">
            <div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Mật Vọng Lệnh</div>
            <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${clueCount} manh mối</div>
            <div class="text-xs text-pine font-medium">${pendingRumors} tin đồn chờ duyệt · ${fmtNum(totalHK)} HK đã thưởng</div>
          </div>
          <div class="paper-card p-4 border-t-4 border-t-silk-gold">
            <div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Kinh Thương (Hệ thống)</div>
            <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${activeShops}/5 tiệm</div>
            <div class="text-xs text-ink-muted">Doanh thu ${fmtNum(totalRev)} HB · Thuế 30%: <strong class="text-seal">${fmtNum(totalTax)} HB</strong></div>
          </div>
          <div class="paper-card p-4 border-t-4 border-t-pine">
            <div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Tài khoản &amp; Quyền hạn</div>
            <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${state.accounts.length} QTV · ${currentUser.role === 'Siêu QTV' ? ALL_PERMISSIONS.length : (currentUser.permissions||[]).length}/${ALL_PERMISSIONS.length}</div>
            <div class="text-xs text-ink-muted"><strong class="text-seal">${waitingPlayers().length} hồ sơ chờ duyệt</strong> · <strong class="text-pine">${escapeHtml(currentUser.role)}</strong></div>
          </div>
          <div class="paper-card p-4 border-t-4 border-t-silk-gold">
            <div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Chính Giác Cung</div>
            <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${(state.cgcPlayers||[]).length} hồ sơ lễ</div>
            <div class="text-xs text-ink-muted">${(state.cgcQuests||[]).filter(q=>q.status!=='Hoàn tất').length} nhiệm vụ mở · Không xin xăm</div>
          </div>
          <div class="paper-card p-4 border-t-4 border-t-pine">
            <div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Kết toán &amp; Tiền tệ</div>
            <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${fmtNum((state.wallets||[]).reduce((s,w)=>s+(Number(w.hb)||0),0))} HB</div>
            <div class="text-xs text-ink-muted">${fmtNum((state.wallets||[]).reduce((s,w)=>s+(Number(w.hk)||0),0))} HK · ${(state.settlements||[]).filter(s=>s.status!=='Đã khóa sổ').length} kỳ đang mở</div>
          </div>
          <div class="paper-card p-4 border-t-4 border-t-seal">
            <div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Kiểm duyệt (KDV)</div>
            <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${(state.violations||[]).length} vi phạm</div>
            <div class="text-xs text-seal font-medium">${(state.violations||[]).filter(v=>v.status!=='Xử lý thành công').length} đang xử lý · ${(state.postChecks||[]).length} top đã rà</div>
          </div>
          <div class="paper-card p-4 border-t-4 border-t-pine">
            <div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Nhân sự &amp; Nội dung</div>
            <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${(state.ocRoster||[]).length} OC</div>
            <div class="text-xs text-ink-muted">${(state.ocRoster||[]).filter(o=>!o.approved).length} chờ duyệt · ${(state.siteNotices||[]).length} thông báo</div>
          </div>
        </div>

        <div class="paper-card p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3">
            <div>
              <h3 class="font-serif-title text-lg font-bold text-ink">Ma trận toàn quyền của tài khoản hiện tại</h3>
              <p class="text-xs text-ink-muted">Tài khoản <strong>${escapeHtml(currentUser.username)}</strong> đang nắm giữ quyền thực thi trên toàn bộ chức năng của Phủ Hách Hòa.</p>
            </div>
            <button type="button" id="adm-reset-default-btn" class="border border-seal/50 bg-[#f2e6e1] px-3 py-1.5 text-[11px] font-semibold text-seal hover:bg-seal hover:text-silk-light transition">Đặt lại dữ liệu quản trị mặc định</button>
          </div>
          <div class="grid gap-4 md:grid-cols-2">
            ${Object.entries(permGroups).map(([grp, list]) => `
              <div class="border border-ink/15 bg-[#faf6ee] p-3.5 space-y-2">
                <div class="text-xs font-bold uppercase tracking-wider text-pine border-b border-ink/10 pb-1.5">${escapeHtml(grp)}</div>
                ${list.map(p => {
                  const ok = hasPerm(p.id);
                  return `<div class="flex items-start justify-between gap-2 text-xs">
                    <span>${escapeHtml(p.label)}</span>
                    <span class="adm-badge ${ok ? 'adm-badge-ok' : 'adm-badge-bad'} shrink-0">${ok ? 'Đã cấp' : 'Khóa'}</span>
                  </div>`;
                }).join('')}
              </div>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('adm-reset-default-btn').addEventListener('click', async () => {
        if (!confirm('Bạn chắc chắn muốn đặt lại toàn bộ dữ liệu quản trị về mặc định? (Danh sách tài khoản QTV được giữ nguyên)')) return;
        const fresh = defaultState();
        fresh.accounts = state.accounts;
        state = fresh;
        saveState();
        syncMatVongLive();
        addLog('Hệ thống', 'Đặt lại dữ liệu', 'Khôi phục dữ liệu quản trị mặc định');
        showToast('Đã đặt lại dữ liệu quản trị mặc định.');
        updateAuthUI();
      });
    }

    // ==================== 2. MINH TRANH ÁM ĐẤU ====================
    function renderAdmMtad(el) {
      if (!hasAnyPerm(['mtad:read','mtad:tvcn','mtad:orders','mtad:spin'])) return renderLocked(el, 'Minh Tranh Ám Đấu', ['mtad:read','mtad:tvcn','mtad:orders','mtad:spin']);
      el.innerHTML = `
        <div class="grid gap-5 lg:grid-cols-5">
          <div class="lg:col-span-2 paper-card p-5 space-y-3 border-t-4 border-t-seal">
            <h3 class="font-serif-title text-lg font-bold text-ink">Tiếp nhận lệnh ám sát mới</h3>
            <form id="adm-mt-order-form" class="space-y-2.5 text-xs">
              <div class="grid grid-cols-2 gap-2">
                <div><label class="font-semibold text-ink-muted">Người đặt lệnh</label><input name="requester" required placeholder="Tên OC / Ẩn danh" class="adm-input mt-1" /></div>
                <div><label class="font-semibold text-ink-muted">Mục tiêu</label><input name="targetName" required placeholder="Tên OC mục tiêu" class="adm-input mt-1" /></div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div><label class="font-semibold text-ink-muted">TVCN</label><input name="tvcn" type="number" min="0" value="20" class="adm-input mt-1" /></div>
                <div><label class="font-semibold text-ink-muted">BHDD phủ</label><input name="bhdd" type="number" min="0" value="62" class="adm-input mt-1" /></div>
                <div><label class="font-semibold text-ink-muted">Số mục tiêu</label><input name="targets" type="number" min="1" max="2" value="1" class="adm-input mt-1" /></div>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div><label class="font-semibold text-ink-muted">Tử sĩ (20)</label><input name="tusi" type="number" min="0" value="0" class="adm-input mt-1" /></div>
                <div><label class="font-semibold text-ink-muted">Ám vệ (12)</label><input name="amve" type="number" min="0" value="1" class="adm-input mt-1" /></div>
                <div><label class="font-semibold text-ink-muted">Thị vệ (8)</label><input name="thive" type="number" min="0" value="0" class="adm-input mt-1" /></div>
                <div><label class="font-semibold text-ink-muted">Giảm ĐTV</label><input name="penalty" type="number" min="0" value="0" class="adm-input mt-1" /></div>
              </div>
              <div>
                <div class="font-semibold text-ink-muted mb-1">Lực lượng Đoạn Huyền Cục cử đi</div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  ${ASSASSIN_LEVELS.map(a => `<label class="flex flex-col"><span class="text-[10px] text-ink-muted">${a.name} (${a.val})</span><input name="${a.key}" type="number" min="0" value="${a.key === 'a3' ? 1 : 0}" class="adm-input mt-0.5" /></label>`).join('')}
                </div>
              </div>
              <div><label class="font-semibold text-ink-muted">Địa điểm</label><input name="location" placeholder="VD: Phủ quan Tam phẩm" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Tính hợp lý mạch diễn</label><textarea name="reason" rows="2" placeholder="Lý do ám sát để QTV xét duyệt..." class="adm-input mt-1"></textarea></div>
              <label class="flex items-center gap-2 pt-1"><input name="royal" type="checkbox" class="accent-[#9b2f2c]" /><span>Mục tiêu là <strong>Hoàng thất</strong> (mưu đại nghịch nếu Δ ≥ −19)</span></label>
              <button type="submit" class="w-full bg-seal text-silk-light font-bold py-2 hover:bg-seal-bright transition">Tạo &amp; Tự tính Δ</button>
            </form>
          </div>

          <div class="lg:col-span-3 space-y-4">
            <div class="paper-card p-5 space-y-3">
              <div class="flex items-center justify-between border-b border-ink/15 pb-2">
                <h3 class="font-serif-title text-lg font-bold text-ink">Danh sách lệnh ám sát (${state.mtadOrders.length})</h3>
                <span class="text-[11px] text-ink-muted">Hạn báo: 24h · Công bố: tối đa 12h</span>
              </div>
              <div class="space-y-3">
                ${state.mtadOrders.length === 0 ? '<p class="text-xs text-ink-muted">Chưa có lệnh ám sát nào.</p>' : state.mtadOrders.map(o => {
                  const res = calcMtadOutcome(o.dbh, o.dck, o.isRoyal);
                  const bCls = o.status === 'Đã công bố' ? 'adm-badge-ok' : (o.status === 'Đã nhận lệnh (12h)' ? 'adm-badge-info' : (o.status === 'Đã đóng' ? 'adm-badge-bad' : 'adm-badge-warn'));
                  return `
                    <div class="border border-ink/15 bg-[#faf6ee] p-3.5 text-xs space-y-2">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <strong class="text-ink">${escapeHtml(o.targetName)}</strong>
                          ${o.isRoyal ? '<span class="adm-badge adm-badge-bad ml-1">Hoàng thất</span>' : ''}
                          <div class="text-[11px] text-ink-muted">Đặt lệnh: ${escapeHtml(o.requester)} · Địa điểm: ${escapeHtml(o.location || 'Chưa ghi')}</div>
                        </div>
                        <span class="adm-badge ${bCls}">${escapeHtml(o.status)}</span>
                      </div>
                      <div class="flex flex-wrap gap-3 text-[11px] bg-[#eae1cf]/70 px-2.5 py-1.5 border border-ink/10">
                        <span>ĐBH: <strong>${o.dbh}</strong></span>
                        <span>ĐCK: <strong>${o.dck}</strong></span>
                        <span>Δ: <strong class="${res.delta > 0 ? 'text-seal' : 'text-pine'}">${res.delta > 0 ? '+' + res.delta : res.delta}</strong></span>
                        <span>${escapeHtml(res.injury)}</span>
                      </div>
                      ${o.spinResult ? `<div class="text-[11px] text-pine font-semibold">Vòng quay bắt sát thủ: ${escapeHtml(o.spinResult)}</div>` : ''}
                      <div class="text-[11px] text-ink-muted">Mạch diễn: ${escapeHtml(o.reason || '—')}</div>
                      <div class="flex flex-wrap gap-1.5 pt-1">
                        <button type="button" data-mt-status="Đã nhận lệnh (12h)" data-id="${o.id}" class="border border-pine/40 px-2 py-1 text-[11px] hover:bg-pine hover:text-silk-light">Nhận lệnh (12h)</button>
                        <button type="button" data-mt-status="Đã công bố" data-id="${o.id}" class="bg-pine text-silk-light px-2 py-1 text-[11px] font-semibold">Công bố kết quả</button>
                        <button type="button" data-mt-spin="${o.id}" class="border border-silk-gold bg-[#f3ead3] px-2 py-1 text-[11px] font-semibold text-[#7a5219]">Quay tra chủ nhân (50%)</button>
                        <button type="button" data-mt-status="Đã đóng" data-id="${o.id}" class="border border-ink/25 px-2 py-1 text-[11px]">Đóng hồ sơ</button>
                        <button type="button" data-mt-del="${o.id}" class="border border-seal/40 text-seal px-2 py-1 text-[11px]">Xóa</button>
                      </div>
                    </div>`;
                }).join('')}
              </div>
            </div>

            <div class="paper-card p-5 space-y-3">
              <div class="flex items-center justify-between border-b border-ink/15 pb-2">
                <h3 class="font-serif-title text-lg font-bold text-ink">Hồ sơ ấn định TVCN (${state.mtadProfiles.length})</h3>
                <button type="button" id="adm-add-profile-btn" class="bg-pine text-silk-light px-3 py-1 text-[11px] font-semibold">+ Thêm hồ sơ OC</button>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-paper text-ink-muted"><tr><th class="px-2.5 py-2 border-b border-ink/15">Nhân vật</th><th class="px-2.5 py-2 border-b border-ink/15">Thân phận</th><th class="px-2.5 py-2 border-b border-ink/15">TVCN</th><th class="px-2.5 py-2 border-b border-ink/15">BHDD</th><th class="px-2.5 py-2 border-b border-ink/15">Bảo hộ</th><th class="px-2.5 py-2 border-b border-ink/15"></th></tr></thead>
                  <tbody class="divide-y divide-ink/10">
                    ${state.mtadProfiles.map(p => `
                      <tr>
                        <td class="px-2.5 py-2 font-semibold">${escapeHtml(p.name)} ${p.royal ? '<span class="adm-badge adm-badge-bad">HT</span>' : ''}</td>
                        <td class="px-2.5 py-2">${escapeHtml(p.role)}</td>
                        <td class="px-2.5 py-2 font-bold">${p.tvcn}</td>
                        <td class="px-2.5 py-2">${p.bhdd}</td>
                        <td class="px-2.5 py-2 text-[11px]">TS:${p.tusi} · AV:${p.amve} · TV:${p.thive}</td>
                        <td class="px-2.5 py-2 text-right whitespace-nowrap">
                          <button type="button" data-mp-del="${p.id}" class="text-seal hover:underline text-[11px]">Xóa</button>
                        </td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;

      document.getElementById('adm-mt-order-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const tvcn = Math.max(0, Number(fd.get('tvcn')) || 0);
        const bhddRaw = Math.max(0, Number(fd.get('bhdd')) || 0);
        const targets = Math.max(1, Math.min(2, Number(fd.get('targets')) || 1));
        const bhdd = Math.round(bhddRaw / targets);
        const bhcn = (Number(fd.get('tusi')) || 0) * 20 + (Number(fd.get('amve')) || 0) * 12 + (Number(fd.get('thive')) || 0) * 8;
        const penalty = Math.max(0, Number(fd.get('penalty')) || 0);
        const dbh = Math.max(0, tvcn - penalty + bhcn + bhdd);
        const assassins = {};
        let dck = 0;
        ASSASSIN_LEVELS.forEach(a => {
          const n = Math.max(0, Number(fd.get(a.key)) || 0);
          assassins[a.key] = n;
          dck += n * a.val;
        });
        const ord = {
          id: 'ord_' + Date.now(),
          requester: String(fd.get('requester')).trim(),
          targetName: String(fd.get('targetName')).trim(),
          targets,
          location: String(fd.get('location') || '').trim(),
          reason: String(fd.get('reason') || '').trim(),
          dbh,
          dck,
          isRoyal: fd.get('royal') === 'on',
          assassins,
          status: 'Chờ duyệt',
          spinResult: '',
          privateNote: '',
          createdAt: nowStr()
        };
        state.mtadOrders.unshift(ord);
        addLog('Minh Tranh', 'Tạo lệnh ám sát', `${ord.requester} -> ${ord.targetName} (Δ=${dck - dbh})`);
        showToast('Đã tiếp nhận lệnh ám sát và tự tính Δ.');
        renderAdmMtad(el);
      });

      el.querySelectorAll('[data-mt-status]').forEach(btn => btn.addEventListener('click', () => {
        const o = state.mtadOrders.find(x => x.id === btn.dataset.id);
        if (!o) return;
        o.status = btn.dataset.mtStatus;
        addLog('Minh Tranh', 'Đổi trạng thái lệnh', `${o.targetName} -> ${o.status}`);
        showToast(`Đã cập nhật: ${o.status}`);
        renderAdmMtad(el);
      }));

      el.querySelectorAll('[data-mt-spin]').forEach(btn => btn.addEventListener('click', async () => {
        const o = state.mtadOrders.find(x => x.id === btn.dataset.mtSpin);
        if (!o) return;
        const result = await window.PHH_CLOUD?.roulette.spinMtadAdmin(o.id);
        if (!result) return;
        o.spinResult = result.result;
        showToast(o.spinResult);
        renderAdmMtad(el);
      }));

      el.querySelectorAll('[data-mt-del]').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.mtDel;
        state.mtadOrders = state.mtadOrders.filter(x => x.id !== id);
        addLog('Minh Tranh', 'Xóa lệnh ám sát', id);
        renderAdmMtad(el);
      }));

      el.querySelectorAll('[data-mp-del]').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.mpDel;
        state.mtadProfiles = state.mtadProfiles.filter(x => x.id !== id);
        addLog('Minh Tranh', 'Xóa hồ sơ TVCN', id);
        renderAdmMtad(el);
      }));

      document.getElementById('adm-add-profile-btn').addEventListener('click', () => {
        openModal('Thêm hồ sơ TVCN nhân vật', `
          <form id="adm-mp-form" class="space-y-2.5">
            <div><label class="font-semibold text-ink-muted">Tên OC</label><input name="name" required class="adm-input mt-1" /></div>
            <div><label class="font-semibold text-ink-muted">Thân phận / chức nghiệp</label><input name="role" required class="adm-input mt-1" /></div>
            <div class="grid grid-cols-2 gap-2">
              <div><label class="font-semibold text-ink-muted">TVCN ấn định</label><input name="tvcn" type="number" min="0" value="16" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">BHDD phủ trạch</label><input name="bhdd" type="number" min="0" value="33" class="adm-input mt-1" /></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div><label class="font-semibold text-ink-muted">Tử sĩ</label><input name="tusi" type="number" min="0" value="0" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Ám vệ</label><input name="amve" type="number" min="0" value="0" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Thị vệ</label><input name="thive" type="number" min="0" value="0" class="adm-input mt-1" /></div>
            </div>
            <label class="flex items-center gap-2"><input name="royal" type="checkbox" class="accent-[#9b2f2c]" /><span>Thuộc Hoàng thất</span></label>
            <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Lưu hồ sơ TVCN</button>
          </form>
        `);
        document.getElementById('adm-mp-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const p = {
            id: 'mp_' + Date.now(),
            name: String(fd.get('name')).trim(),
            role: String(fd.get('role')).trim(),
            tvcn: Number(fd.get('tvcn')) || 0,
            bhdd: Number(fd.get('bhdd')) || 0,
            tusi: Number(fd.get('tusi')) || 0,
            amve: Number(fd.get('amve')) || 0,
            thive: Number(fd.get('thive')) || 0,
            penalty: 0,
            royal: fd.get('royal') === 'on',
            note: ''
          };
          state.mtadProfiles.unshift(p);
          addLog('Minh Tranh', 'Thêm hồ sơ TVCN', `${p.name} (TVCN=${p.tvcn})`);
          closeModal();
          renderAdmMtad(el);
        });
      });
    }

    // ==================== 3. MẬT VỌNG LỆNH & 120 MANH MỐI ====================
    let admMvSearch = '';
    let admMvLvl = 'ALL';

    function renderAdmMatVong(el) {
      if (!hasAnyPerm(['matvong:clues','matvong:spoiler','matvong:rumor','matvong:deduction','matvong:trace','matvong:rates'])) return renderLocked(el, 'Mật Vọng & Manh mối', ['matvong:clues','matvong:rumor','matvong:deduction','matvong:trace','matvong:rates']);
      const clues = typeof MAT_VONG_DATA !== 'undefined' ? MAT_VONG_DATA : [];
      const filtered = clues.filter(c => {
        if (admMvLvl !== 'ALL' && c.lvl !== admMvLvl) return false;
        if (admMvSearch) {
          const q = admMvSearch.toLowerCase();
          return (c.box + ' ' + c.kw + ' ' + c.text + ' ' + c.case).toLowerCase().includes(q);
        }
        return true;
      });
      const spoilerUnlocked = typeof mvUnlocked !== 'undefined' ? mvUnlocked : false;
      const canMvRates = hasPerm('matvong:rates');
      const mvRatesAdm = window.PHH_CLOUD?.roulette.settings.mvRates || null;

      el.innerHTML = `
        ${canMvRates ? `
        <div class="paper-card p-5 border-t-4 border-t-seal bg-[#faf6ee] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2">
            <div>
              <h3 class="font-serif-title text-base font-bold text-ink">Tỷ lệ quay Mật Vọng Lệnh (Mật — chỉ QTV)</h3>
              <p class="text-[11px] text-ink-muted">Người chơi hoàn toàn không nhìn thấy xác suất này trên trang Mật Vọng công khai.</p>
            </div>
            <span class="adm-badge adm-badge-bad">Bảo mật</span>
          </div>
          <div class="grid gap-3 sm:grid-cols-4 items-end text-xs">
            <label>Bình thường (%)
              <input id="adm-mv-rate-normal" type="number" min="0" max="100" step="1" value="${mvRatesAdm ? mvRatesAdm.normal : ''}" class="adm-input mt-1" />
            </label>
            <label>Người tung vượt cấp (%)
              <input id="adm-mv-rate-overstep" type="number" min="0" max="100" step="1" value="${mvRatesAdm ? mvRatesAdm.overstep : ''}" class="adm-input mt-1" />
            </label>
            <button type="button" id="adm-mv-rate-save" class="bg-pine text-silk-light font-bold py-2 px-3 hover:bg-pine-mid">Lưu tỷ lệ</button>
            <button type="button" id="adm-mv-rate-reset" class="border border-ink/25 bg-[#eae1cf] py-2 px-3 font-semibold hover:bg-seal hover:text-silk-light">Mặc định</button>
          </div>
        </div>` : ''}
        <div class="paper-card p-4 flex flex-wrap items-center justify-between gap-3 border-l-4 border-l-silk-gold">
          <div class="text-xs">
            <strong>Đồng bộ trực tiếp với tab Mật Vọng công khai.</strong>
            <div class="text-ink-muted">Mốc reset tuần: ${escapeHtml(state.lastReset)}</div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="adm-toggle-phu-bac" class="border border-silk-gold/60 ${state.showPhuBac === true ? 'bg-pine text-silk-light' : 'bg-[#eae1cf] text-ink'} px-3 py-1.5 text-xs font-semibold hover:bg-pine hover:text-silk-light transition">
              ${state.showPhuBac === true ? 'Đang mở Phủ Bạc (bấm để ẩn)' : 'Mở hiển thị Phủ Bạc (Án 3)'}
            </button>
            <button type="button" id="adm-mv-toggle-spoiler" class="border border-ink/25 bg-[#eae1cf] px-3 py-1.5 text-xs font-semibold hover:bg-pine hover:text-silk-light transition">
              ${spoilerUnlocked ? 'Khóa lại kho spoiler công khai' : 'Mở khóa kho spoiler công khai'}
            </button>
            <button type="button" id="adm-mv-reset-week" class="bg-seal text-silk-light px-3 py-1.5 text-xs font-semibold hover:bg-seal-bright">Reset tuần (09:00 thứ Sáu)</button>
          </div>
        </div>

        <div class="grid gap-5 lg:grid-cols-2">
          <!-- TIN ĐỒN -->
          <div class="paper-card p-5 space-y-3 border-t-4 border-t-seal">
            <div class="flex items-center justify-between border-b border-ink/15 pb-2">
              <h3 class="font-serif-title text-lg font-bold text-ink">Kiểm duyệt Tin đồn (${state.rumors.length})</h3>
              <button type="button" id="adm-add-rumor-btn" class="bg-pine text-silk-light px-2.5 py-1 text-[11px] font-semibold">+ Thêm tin đồn</button>
            </div>
            <div class="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              ${state.rumors.map(r => {
                const sc = RUMOR_SCOPES[r.scope] || { post: 50, inv: 70, witness: false };
                return `<div class="border border-ink/15 bg-[#faf6ee] p-3 text-xs space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-1">
                    <strong>${escapeHtml(r.author)} · <span class="text-pine">${escapeHtml(r.scope)}</span></strong>
                    <span class="adm-badge ${r.status === 'Đã duyệt' ? 'adm-badge-ok' : (r.status === 'Từ chối' ? 'adm-badge-bad' : 'adm-badge-warn')}">${escapeHtml(r.status)}</span>
                  </div>
                  <p class="text-ink/85">${escapeHtml(r.content)}</p>
                  <div class="text-[10px] text-ink-muted">Phí tung: ${sc.post} HK · Điều tra: ${sc.inv} HK · ${canMvRates && mvRatesAdm ? (r.overstep ? `<strong class="text-seal">Vượt cấp (${mvRatesAdm.overstep}% lộ danh tính)</strong>` : `Bình thường (${mvRatesAdm.normal}%)`) : (r.overstep ? 'Vượt cấp' : 'Bình thường')} ${sc.witness ? '· Hỗ trợ NPC làm chứng' : ''}</div>
                  ${r.spinResult ? `<div class="text-[11px] font-semibold text-pine">${escapeHtml(r.spinResult)}</div>` : ''}
                  <div class="flex flex-wrap gap-1.5">
                    <button type="button" data-rm-status="Đã duyệt" data-id="${r.id}" class="bg-pine text-silk-light px-2 py-0.5 text-[10px] font-semibold">Duyệt</button>
                    <button type="button" data-rm-status="Từ chối" data-id="${r.id}" class="border border-seal/40 text-seal px-2 py-0.5 text-[10px]">Từ chối</button>
                    ${hasPerm('matvong:rumor') ? `<button type="button" data-rm-spin="${r.id}" class="border border-silk-gold bg-[#f3ead3] px-2 py-0.5 text-[10px] font-semibold text-[#7a5219]">Quay điều tra</button>` : ''}
                    ${sc.witness ? `<button type="button" data-rm-wit="${r.id}" class="border border-pine/40 px-2 py-0.5 text-[10px]">${r.witnessGranted ? 'Đã cấp NPC' : 'Cấp NPC làm chứng'}</button>` : ''}
                    <button type="button" data-rm-del="${r.id}" class="text-seal text-[10px] ml-auto">Xóa</button>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </div>

          <!-- CHẤM ĐIỂM SUY LUẬN -->
          <div class="paper-card p-5 space-y-3 border-t-4 border-t-pine">
            <div class="flex items-center justify-between border-b border-ink/15 pb-2">
              <h3 class="font-serif-title text-lg font-bold text-ink">Chấm điểm Suy luận &amp; Hòa Kim (${state.deductions.length})</h3>
              <button type="button" id="adm-add-ded-btn" class="bg-pine text-silk-light px-2.5 py-1 text-[11px] font-semibold">+ Chấm bài mới</button>
            </div>
            <div class="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              ${state.deductions.map(d => `
                <div class="border border-ink/15 bg-[#faf6ee] p-3 text-xs space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-1">
                    <strong>${escapeHtml(d.author)} — ${escapeHtml(d.title)}</strong>
                    <span class="adm-badge ${d.status === 'Đã thưởng' ? 'adm-badge-ok' : (d.status === 'Đã hủy' ? 'adm-badge-bad' : 'adm-badge-warn')}">${escapeHtml(d.status)}</span>
                  </div>
                  <div class="text-[11px]">Điểm: <strong>${d.score}/10</strong> · Thưởng: <strong class="text-seal">${d.rewardHK} HK</strong> · ${d.validClue ? 'Manh mối xác thực' : '<strong class="text-seal">Manh mối không xác thực</strong>'}</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${d.userId ? (d.status === 'Chờ xác nhận' ? `<button type="button" data-dd-score="${d.id}" class="bg-pine text-silk-light px-2.5 py-1 text-[11px] font-semibold">Đọc bài và chấm điểm</button>` : (d.content ? `<button type="button" data-dd-read="${d.id}" class="border border-ink/25 px-2.5 py-1 text-[11px]">Đọc bài</button>` : '')) : `
                    <button type="button" data-dd-status="Đã thưởng" data-id="${d.id}" class="bg-pine text-silk-light px-2 py-0.5 text-[10px] font-semibold">Xác nhận thưởng HK</button>
                    <button type="button" data-dd-status="Đã hủy" data-id="${d.id}" class="border border-seal/40 text-seal px-2 py-0.5 text-[10px]">Hủy bài (sai manh mối)</button>`}
                    <button type="button" data-dd-del="${d.id}" class="text-seal text-[10px] ml-auto">Xóa</button>
                  </div>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <!-- QUẢN LÝ KHO 120 MANH MỐI -->
        <div class="paper-card p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3">
            <div>
              <h3 class="font-serif-title text-lg font-bold text-ink">Kho manh mối Mật Vọng (${filtered.length}/${clues.length})</h3>
              <p class="text-[11px] text-ink-muted">Sửa trực tiếp hộp, từ khóa, giới hạn người tiếp cận (acc), thời hạn và quyền xóa dấu vết.</p>
            </div>
            <div class="flex flex-wrap gap-2 items-center">
              <input id="adm-mv-search" type="text" value="${escapeHtml(admMvSearch)}" placeholder="Tìm hộp / từ khóa / nội dung..." class="adm-input w-52" />
              <select id="adm-mv-lvl" class="adm-input w-36">
                <option value="ALL" ${admMvLvl==='ALL'?'selected':''}>Tất cả bậc</option>
                <option value="PHONG VĂN" ${admMvLvl==='PHONG VĂN'?'selected':''}>PHONG VĂN</option>
                <option value="LƯỢC VỤ" ${admMvLvl==='LƯỢC VỤ'?'selected':''}>LƯỢC VỤ</option>
                <option value="PHÁ CỤC" ${admMvLvl==='PHÁ CỤC'?'selected':''}>PHÁ CỤC</option>
                <option value="GÀI" ${admMvLvl==='GÀI'?'selected':''}>GÀI</option>
              </select>
              <button type="button" id="adm-add-clue-btn" class="bg-pine text-silk-light px-3 py-1.5 text-xs font-semibold">+ Thêm manh mối</button>
            </div>
          </div>
          <div class="overflow-x-auto max-h-96 overflow-y-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead class="bg-paper text-ink-muted sticky top-0">
                <tr>
                  <th class="px-2.5 py-2 border-b border-ink/15">ID</th>
                  <th class="px-2.5 py-2 border-b border-ink/15">Từ khóa / Bậc</th>
                  <th class="px-2.5 py-2 border-b border-ink/15">Hộp manh mối</th>
                  <th class="px-2.5 py-2 border-b border-ink/15">Acc / Xóa</th>
                  <th class="px-2.5 py-2 border-b border-ink/15 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-ink/10">
                ${filtered.map(c => `
                  <tr>
                    <td class="px-2.5 py-2 font-mono text-[11px]">#${c.id}</td>
                    <td class="px-2.5 py-2"><strong>${escapeHtml(c.kw)}</strong><div class="text-[10px] text-ink-muted">${escapeHtml(c.lvl)}</div></td>
                    <td class="px-2.5 py-2"><strong>[${escapeHtml(c.box)}]</strong><div class="text-[11px] text-ink/75 line-clamp-2">${escapeHtml(c.text)}</div></td>
                    <td class="px-2.5 py-2 text-[11px] whitespace-nowrap">Max: ${escapeHtml(c.acc)}<br/>Xóa: ${escapeHtml(c.canDel)}</td>
                    <td class="px-2.5 py-2 text-right whitespace-nowrap space-x-2">
                      <button type="button" data-clue-edit="${c.id}" class="text-pine font-semibold hover:underline">Sửa</button>
                      <button type="button" data-clue-del="${c.id}" class="text-seal hover:underline">Xóa</button>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
            ${filtered.length > 80 ? `<p class="p-2 text-[11px] text-ink-muted">Đang hiển thị 80/${filtered.length} kết quả đầu. Hãy nhập từ khóa tìm kiếm để lọc hẹp hơn.</p>` : ''}
          </div>
        </div>
      `;

      document.getElementById('adm-mv-rate-save')?.addEventListener('click', async () => {
        if (!mvRatesAdm) { showToast('Chưa tải được tỷ lệ từ máy chủ. Hãy tải lại trang.'); return; }
        const n = Math.min(100, Math.max(0, Number(document.getElementById('adm-mv-rate-normal').value)));
        const o = Math.min(100, Math.max(0, Number(document.getElementById('adm-mv-rate-overstep').value)));
        const saved = await window.PHH_CLOUD?.roulette.setMvRates(Number.isFinite(n) ? n : mvRatesAdm.normal, Number.isFinite(o) ? o : mvRatesAdm.overstep);
        if (!saved) return;
        addLog('Mật Vọng', 'Cập nhật tỷ lệ quay mật', 'Đã lưu tỷ lệ trên máy chủ.');
        if (window.PHH_REFRESH_SECRET_UI) window.PHH_REFRESH_SECRET_UI();
        showToast('Đã lưu tỷ lệ quay Mật Vọng Lệnh.');
        renderAdmMatVong(el);
      });
      document.getElementById('adm-mv-rate-reset')?.addEventListener('click', async () => {
        const saved = await window.PHH_CLOUD?.roulette.resetMvRates();
        if (!saved) return;
        addLog('Mật Vọng', 'Khôi phục tỷ lệ quay mật', 'Đã khôi phục mặc định trên máy chủ.');
        if (window.PHH_REFRESH_SECRET_UI) window.PHH_REFRESH_SECRET_UI();
        showToast('Đã khôi phục tỷ lệ Mật Vọng mặc định.');
        renderAdmMatVong(el);
      });
      document.getElementById('adm-toggle-phu-bac')?.addEventListener('click', () => {
        state.showPhuBac = !(state.showPhuBac === true);
        saveState();
        addLog('Mật Vọng', 'Hiển thị Phủ Bạc (Án 3)', state.showPhuBac ? 'Đã mở hiển thị công khai' : 'Đã ẩn khỏi người chơi');
        showToast(state.showPhuBac ? 'Đã mở hiển thị Phủ Bạc trên toàn web.' : 'Đã ẩn toàn bộ Phủ Bạc khỏi người chơi.');
        if (typeof renderMatVong === 'function') try { renderMatVong(); } catch (e) {}
        if (typeof renderMechExt === 'function') try { renderMechExt(); } catch (e) {}
        if (typeof renderAccount === 'function') try { renderAccount(); } catch (e) {}
        renderAdmMatVong(el);
      });

      document.getElementById('adm-mv-toggle-spoiler').addEventListener('click', () => {
        if (typeof mvUnlocked !== 'undefined') {
          mvUnlocked = !mvUnlocked;
          if (typeof renderMatVong === 'function') renderMatVong();
          addLog('Mật Vọng', 'Đổi khóa spoiler', mvUnlocked ? 'Mở khóa' : 'Đã khóa');
          showToast(mvUnlocked ? 'Đã mở khóa kho spoiler trên tab Mật Vọng.' : 'Đã khóa kho spoiler.');
          renderAdmMatVong(el);
        }
      });

      document.getElementById('adm-mv-reset-week').addEventListener('click', () => {
        state.lastReset = nowStr() + ' (đã reset lượt tuần)';
        addLog('Mật Vọng', 'Reset tuần', 'Đặt lại lượt xóa dấu vết & giảm tiếp cận (09:00 thứ Sáu)');
        showToast('Đã ghi nhận reset lượt tuần Mật Vọng.');
        renderAdmMatVong(el);
      });

      document.getElementById('adm-mv-search').addEventListener('input', (e) => {
        admMvSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderAdmMatVong(el);
        const inp = document.getElementById('adm-mv-search');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      });

      document.getElementById('adm-mv-lvl').addEventListener('change', (e) => {
        admMvLvl = e.target.value;
        renderAdmMatVong(el);
      });

      document.getElementById('adm-add-rumor-btn').addEventListener('click', () => {
        openModal('Thêm tin đồn cần kiểm duyệt', `
          <form id="adm-rm-form" class="space-y-2.5">
            <div class="grid grid-cols-2 gap-2">
              <div><label class="font-semibold text-ink-muted">Người tung</label><input name="author" required class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Phạm vi</label>
                <select name="scope" class="adm-input mt-1">
                  ${Object.keys(RUMOR_SCOPES).map(k => `<option value="${k}">${k}</option>`).join('')}
                </select>
              </div>
            </div>
            <div><label class="font-semibold text-ink-muted">Nội dung tin đồn</label><textarea name="content" required rows="3" class="adm-input mt-1"></textarea></div>
            <label class="flex items-center gap-2"><input name="overstep" type="checkbox" class="accent-[#9b2f2c]" /><span>Người tung vượt cấp (nguy cơ lộ danh tính cao hơn)</span></label>
            <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Lưu tin đồn</button>
          </form>
        `);
        document.getElementById('adm-rm-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          state.rumors.unshift({
            id: 'rm_' + Date.now(),
            author: String(fd.get('author')).trim(),
            scope: String(fd.get('scope')),
            content: String(fd.get('content')).trim(),
            overstep: fd.get('overstep') === 'on',
            status: 'Chờ duyệt',
            spinResult: '',
            witnessGranted: false,
            createdAt: nowStr()
          });
          addLog('Mật Vọng', 'Thêm tin đồn', `${fd.get('author')} (${fd.get('scope')})`);
          closeModal();
          renderAdmMatVong(el);
        });
      });

      el.querySelectorAll('[data-rm-status]').forEach(btn => btn.addEventListener('click', () => {
        const r = state.rumors.find(x => x.id === btn.dataset.id);
        if (!r) return;
        r.status = btn.dataset.rmStatus;
        addLog('Mật Vọng', 'Duyệt tin đồn', `${r.author} -> ${r.status}`);
        renderAdmMatVong(el);
      }));

      el.querySelectorAll('[data-rm-spin]').forEach(btn => btn.addEventListener('click', async () => {
        const r = state.rumors.find(x => x.id === btn.dataset.rmSpin);
        if (!r) return;
        const result = await window.PHH_CLOUD?.roulette.spinMatVongAdmin(r.id);
        if (!result) return;
        r.spinResult = result.result;
        showToast(result.result);
        renderAdmMatVong(el);
      }));

      el.querySelectorAll('[data-rm-wit]').forEach(btn => btn.addEventListener('click', () => {
        const r = state.rumors.find(x => x.id === btn.dataset.rmWit);
        if (!r) return;
        r.witnessGranted = !r.witnessGranted;
        addLog('Mật Vọng', 'NPC làm chứng', `${r.author}: ${r.witnessGranted ? 'Đã cấp' : 'Đã thu hồi'}`);
        renderAdmMatVong(el);
      }));

      el.querySelectorAll('[data-rm-del]').forEach(btn => btn.addEventListener('click', () => {
        state.rumors = state.rumors.filter(x => x.id !== btn.dataset.rmDel);
        renderAdmMatVong(el);
      }));

      document.getElementById('adm-add-ded-btn').addEventListener('click', () => {
        openModal('Chấm điểm suy luận & tính thưởng Hòa Kim', `
          <form id="adm-dd-form" class="space-y-2.5">
            <div class="grid grid-cols-2 gap-2">
              <div><label class="font-semibold text-ink-muted">Người chơi / OC</label><input name="author" required class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Điểm (0–10)</label><input name="score" type="number" step="0.1" min="0" max="10" value="7.0" required class="adm-input mt-1" /></div>
            </div>
            <div><label class="font-semibold text-ink-muted">Tiêu đề bài suy luận</label><input name="title" required class="adm-input mt-1" /></div>
            <label class="flex items-center gap-2"><input name="validClue" type="checkbox" checked class="accent-[#1f4438]" /><span>Dùng manh mối xác thực (bỏ tích nếu muốn hủy bài)</span></label>
            <div class="bg-[#eae1cf] p-2.5 text-[11px]">Khung thưởng: &lt;5đ: 0 · 5–5.9đ: 35 HK · 6–6.9đ: 50 HK · 7–7.9đ: 70 HK · 8–8.9đ: 100 HK · 9–9.9đ: 200 HK · 10đ: 300 HK.</div>
            <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Lưu kết quả chấm</button>
          </form>
        `);
        document.getElementById('adm-dd-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const score = Number(fd.get('score')) || 0;
          const validClue = fd.get('validClue') === 'on';
          const rewardHK = validClue ? calcDeductionReward(score) : 0;
          state.deductions.unshift({
            id: 'dd_' + Date.now(),
            author: String(fd.get('author')).trim(),
            title: String(fd.get('title')).trim(),
            score,
            rewardHK,
            validClue,
            status: validClue ? 'Chờ xác nhận' : 'Đã hủy',
            note: '',
            createdAt: nowStr()
          });
          addLog('Mật Vọng', 'Chấm điểm suy luận', `${fd.get('author')}: ${score}đ (${rewardHK} HK)`);
          closeModal();
          renderAdmMatVong(el);
        });
      });

      el.querySelectorAll('[data-dd-status]').forEach(btn => btn.addEventListener('click', () => {
        const d = state.deductions.find(x => x.id === btn.dataset.id);
        if (!d) return;
        d.status = btn.dataset.ddStatus;
        if (d.status === 'Đã hủy') d.rewardHK = 0;
        addLog('Mật Vọng', 'Cập nhật suy luận', `${d.author}: ${d.status}`);
        renderAdmMatVong(el);
      }));

      el.querySelectorAll('[data-dd-score]').forEach(btn => btn.addEventListener('click', () => {
        const d = state.deductions.find(x => x.id === btn.dataset.ddScore);
        if (d && window.PHH_RULES_UI) window.PHH_RULES_UI.scoreCase(d, () => { loadState(); renderAdmMatVong(el); });
      }));
      el.querySelectorAll('[data-dd-read]').forEach(btn => btn.addEventListener('click', () => {
        const d = state.deductions.find(x => x.id === btn.dataset.ddRead);
        if (d) openModal(`${escapeHtml(d.author)} — ${escapeHtml(d.title)}`, `<div class="text-xs space-y-2"><div class="text-ink-muted">Manh mối viện dẫn: ${escapeHtml(d.clues || '—')}</div><div class="max-h-80 overflow-y-auto border border-ink/15 bg-[#faf6ee] p-3 whitespace-pre-wrap leading-relaxed">${escapeHtml(d.content)}</div>${d.verdict ? `<div><strong>Nhận xét:</strong> ${escapeHtml(d.verdict)}</div>` : ''}</div>`);
      }));

      el.querySelectorAll('[data-dd-del]').forEach(btn => btn.addEventListener('click', () => {
        state.deductions = state.deductions.filter(x => x.id !== btn.dataset.ddDel);
        renderAdmMatVong(el);
      }));

      document.getElementById('adm-add-clue-btn').addEventListener('click', () => openClueModal(null, el));
      el.querySelectorAll('[data-clue-edit]').forEach(btn => btn.addEventListener('click', () => {
        const id = Number(btn.dataset.clueEdit);
        const clue = clues.find(c => Number(c.id) === id);
        if (clue) openClueModal(clue, el);
      }));
      el.querySelectorAll('[data-clue-del]').forEach(btn => btn.addEventListener('click', () => {
        const id = Number(btn.dataset.clueDel);
        if (!confirm(`Xóa manh mối #${id} khỏi kho manh mối?`)) return;
        const customIdx = state.customClues.findIndex(c => Number(c.id) === id);
        if (customIdx !== -1) state.customClues.splice(customIdx, 1);
        else state.clueOverrides[String(id)] = { _deleted: true };
        syncMatVongLive();
        addLog('Mật Vọng', 'Xóa manh mối', `#${id}`);
        showToast(`Đã xóa manh mối #${id}.`);
        renderAdmMatVong(el);
      }));
    }

    function openClueModal(clue, parentEl) {
      const isEdit = !!clue;
      openModal(isEdit ? `Chỉnh sửa manh mối #${clue.id}` : 'Thêm manh mối Mật Vọng mới', `
        <form id="adm-clue-form" class="space-y-2.5">
          <div class="grid grid-cols-2 gap-2">
            <div><label class="font-semibold text-ink-muted">Vụ án</label><input name="case" value="${escapeHtml(isEdit ? clue.case : 'VỤ ÁN MỚI')}" required class="adm-input mt-1" /></div>
            <div><label class="font-semibold text-ink-muted">Từ khóa</label><input name="kw" value="${escapeHtml(isEdit ? clue.kw : '')}" required class="adm-input mt-1" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div><label class="font-semibold text-ink-muted">Cấp bậc</label>
              <select name="lvl" class="adm-input mt-1">
                ${['PHONG VĂN', 'LƯỢC VỤ', 'PHÁ CỤC', 'GÀI'].map(lv => `<option value="${lv}" ${isEdit && clue.lvl === lv ? 'selected' : ''}>${lv}</option>`).join('')}
              </select>
            </div>
            <div><label class="font-semibold text-ink-muted">Max tiếp cận (acc)</label><input name="acc" value="${escapeHtml(isEdit ? clue.acc : '15')}" class="adm-input mt-1" /></div>
            <div><label class="font-semibold text-ink-muted">Cho phép xóa dấu vết</label>
              <select name="canDel" class="adm-input mt-1">
                <option value="CHO PHÉP" ${isEdit && (clue.canDel === 'CHO PHÉP' || clue.canDel === 'CÓ') ? 'selected' : ''}>CHO PHÉP</option>
                <option value="KHÔNG" ${!isEdit || clue.canDel === 'KHÔNG' ? 'selected' : ''}>KHÔNG</option>
              </select>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div><label class="font-semibold text-ink-muted">Tên hộp</label><input name="box" value="${escapeHtml(isEdit ? clue.box : '')}" required class="adm-input mt-1" /></div>
            <div><label class="font-semibold text-ink-muted">Thời hạn</label><input name="time" value="${escapeHtml(isEdit ? clue.time : 'Suốt vụ án')}" class="adm-input mt-1" /></div>
          </div>
          <div><label class="font-semibold text-ink-muted">Nội dung manh mối</label><textarea name="text" rows="4" required class="adm-input mt-1">${escapeHtml(isEdit ? clue.text : '')}</textarea></div>
          <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">${isEdit ? 'Lưu thay đổi & Đồng bộ tab Mật Vọng' : 'Thêm vào kho & Đồng bộ tab Mật Vọng'}</button>
        </form>
      `);
      document.getElementById('adm-clue-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const obj = {
          id: isEdit ? clue.id : Math.floor(1000 + Math.random() * 9000),
          case: String(fd.get('case')).trim(),
          kw: String(fd.get('kw')).trim(),
          lvl: String(fd.get('lvl')),
          box: String(fd.get('box')).trim(),
          text: String(fd.get('text')).trim(),
          time: String(fd.get('time')).trim(),
          acc: String(fd.get('acc')).trim(),
          canDel: String(fd.get('canDel')),
          delLim: isEdit ? (clue.delLim || '0') : '0'
        };
        if (isEdit) {
          const ci = state.customClues.findIndex(c => Number(c.id) === Number(clue.id));
          if (ci !== -1) state.customClues[ci] = obj;
          else state.clueOverrides[String(clue.id)] = obj;
          addLog('Mật Vọng', 'Sửa manh mối', `#${obj.id} [${obj.box}]`);
        } else {
          state.customClues.push(obj);
          addLog('Mật Vọng', 'Thêm manh mối', `#${obj.id} [${obj.box}]`);
        }
        syncMatVongLive();
        closeModal();
        showToast('Đã cập nhật & đồng bộ sang tab Mật Vọng.');
        renderAdmMatVong(parentEl);
      });
    }

    // ==================== 4. KINH THƯƠNG & THƯƠNG HỘ ====================
    function renderAdmKinhThuong(el) {
      if (!hasAnyPerm(['kinhthuong:shops','kinhthuong:stock','kinhthuong:takeover','kinhthuong:tax'])) return renderLocked(el, 'Kinh Thương & Thương hộ', ['kinhthuong:shops','kinhthuong:stock','kinhthuong:takeover','kinhthuong:tax']);
      el.innerHTML = `
        <div class="paper-card p-5 space-y-4 border-t-4 border-t-silk-gold">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3">
            <div>
              <h3 class="font-serif-title text-lg font-bold text-ink">5 Thương hộ hệ thống (Thuế 30% doanh thu)</h3>
              <p class="text-[11px] text-ink-muted">Ràng buộc: Không thuộc Gia tộc / Hậu cung / Hậu viện / Hoàng thất · Tối đa 1 tiệm hệ thống + 2 tiệm tư nhân / người.</p>
            </div>
          </div>
          <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            ${state.systemShops.map(sh => {
              const tax = Math.round((Number(sh.revenue) || 0) * 0.30);
              const net = Math.max(0, (Number(sh.revenue) || 0) - tax - (Number(sh.fine) || 0));
              const bCls = sh.status === 'Đang hoạt động' ? 'adm-badge-ok' : (sh.status === 'Đình chỉ 1 tuần' || sh.status === 'Hủy tư cách' ? 'adm-badge-bad' : (sh.status === 'Bàn giao QTV' ? 'adm-badge-info' : 'adm-badge-warn'));
              return `
                <div class="border border-ink/15 bg-[#faf6ee] p-4 text-xs space-y-2.5 flex flex-col">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <div class="text-[10px] uppercase tracking-wider text-[#7a5219] font-bold">${escapeHtml(sh.category)}</div>
                      <h4 class="font-serif-title text-base font-bold text-ink">${escapeHtml(sh.name)}</h4>
                    </div>
                    <span class="adm-badge ${bCls}">${escapeHtml(sh.status)}</span>
                  </div>
                  <div class="text-[11px] space-y-0.5">
                    <div>Chủ tiệm: <strong>${escapeHtml(sh.owner || 'Trống')}</strong> ${sh.ownerRestricted ? '<span class="adm-badge adm-badge-bad">Vi phạm thân phận!</span>' : ''}</div>
                    <div>Doanh thu tuần: <strong>${fmtNum(sh.revenue)} HB</strong> · Thuế 30%: <strong class="text-seal">${fmtNum(tax)} HB</strong></div>
                    <div>Phạt: <strong class="text-seal">${fmtNum(sh.fine)} HB</strong> · Thực nhận: <strong class="text-pine">${fmtNum(net)} HB</strong></div>
                    <div>Kho đã cấp phát: <strong>${(sh.items || []).length} món</strong></div>
                  </div>
                  <div class="mt-auto flex flex-wrap gap-1.5 pt-2 border-t border-ink/10">
                    <button type="button" data-sh-edit="${sh.id}" class="bg-pine text-silk-light px-2.5 py-1 text-[10px] font-semibold">Sửa / Thuế</button>
                    <button type="button" data-sh-stock="${sh.id}" class="border border-pine/40 px-2.5 py-1 text-[10px] font-semibold">Kho hàng (${(sh.items||[]).length})</button>
                    <button type="button" data-sh-takeover="${sh.id}" class="border border-silk-gold bg-[#f3ead3] px-2.5 py-1 text-[10px] font-semibold text-[#7a5219]">QTV tiếp quản</button>
                    <button type="button" data-sh-pen1="${sh.id}" class="border border-seal/40 text-seal px-2 py-1 text-[10px]">Phạt 70%</button>
                    <button type="button" data-sh-pen2="${sh.id}" class="border border-seal text-seal font-bold px-2 py-1 text-[10px]">Phạt 120%</button>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>

        <div class="paper-card p-5 space-y-3">
          <div class="flex items-center justify-between border-b border-ink/15 pb-2">
            <div>
              <h3 class="font-serif-title text-lg font-bold text-ink">Thương hộ tư nhân (${state.privateShops.length})</h3>
              <p class="text-[11px] text-ink-muted">Chỉ bán Trung phẩm (5 món · 5 lượt/tuần) &amp; Thường phẩm (5 món · 10 lượt/tuần) · Không đóng thuế · Giao dịch RP.</p>
            </div>
            <button type="button" id="adm-add-pshop-btn" class="bg-pine text-silk-light px-3 py-1.5 text-xs font-semibold">+ Thêm tiệm tư nhân</button>
          </div>
          ${state.privateShops.length === 0 ? '<p class="text-xs text-ink-muted">Chưa có thương hộ tư nhân nào được ghi nhận.</p>' : `
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted"><tr><th class="px-2.5 py-2 border-b border-ink/15">Tên tiệm</th><th class="px-2.5 py-2 border-b border-ink/15">Chủ tiệm</th><th class="px-2.5 py-2 border-b border-ink/15">Đất bán</th><th class="px-2.5 py-2 border-b border-ink/15">Doanh thu (0% thuế)</th><th class="px-2.5 py-2 border-b border-ink/15">Trạng thái</th><th class="px-2.5 py-2 border-b border-ink/15"></th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  ${state.privateShops.map(ps => `
                    <tr>
                      <td class="px-2.5 py-2 font-semibold">${escapeHtml(ps.name)}</td>
                      <td class="px-2.5 py-2">${escapeHtml(ps.owner)}</td>
                      <td class="px-2.5 py-2">${escapeHtml(ps.land || '—')}</td>
                      <td class="px-2.5 py-2">${fmtNum(ps.revenue)} HB</td>
                      <td class="px-2.5 py-2"><span class="adm-badge adm-badge-ok">${escapeHtml(ps.status)}</span></td>
                      <td class="px-2.5 py-2 text-right"><button type="button" data-ps-del="${ps.id}" class="text-seal hover:underline text-[11px]">Xóa</button></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>
      `;

      el.querySelectorAll('[data-sh-edit]').forEach(btn => btn.addEventListener('click', () => {
        const sh = state.systemShops.find(x => x.id === btn.dataset.shEdit);
        if (!sh) return;
        openModal(`Quản trị tiệm: ${sh.category}`, `
          <form id="adm-sh-form" class="space-y-2.5">
            <div><label class="font-semibold text-ink-muted">Tên cửa tiệm</label><input name="name" value="${escapeHtml(sh.name)}" required class="adm-input mt-1" /></div>
            <div><label class="font-semibold text-ink-muted">Chủ tiệm (để trống nếu chưa cấp slot)</label><input name="owner" value="${escapeHtml(sh.owner)}" class="adm-input mt-1" /></div>
            <div class="grid grid-cols-2 gap-2">
              <div><label class="font-semibold text-ink-muted">Doanh thu tuần (HB)</label><input name="revenue" type="number" min="0" value="${sh.revenue || 0}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Trạng thái</label>
                <select name="status" class="adm-input mt-1">
                  ${['Đang mở đăng ký', 'Đang hoạt động', 'Đình chỉ 1 tuần', 'Bàn giao QTV', 'Hủy tư cách'].map(st => `<option value="${st}" ${sh.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                </select>
              </div>
            </div>
            <label class="flex items-center gap-2"><input name="ownerRestricted" type="checkbox" ${sh.ownerRestricted ? 'checked' : ''} class="accent-[#9b2f2c]" /><span>Cảnh báo: Chủ tiệm thuộc Gia tộc / Hậu cung / Hậu viện / Hoàng thất</span></label>
            <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Lưu thông tin tiệm</button>
          </form>
        `);
        document.getElementById('adm-sh-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          sh.name = String(fd.get('name')).trim();
          sh.owner = String(fd.get('owner')).trim();
          sh.revenue = Math.max(0, Number(fd.get('revenue')) || 0);
          sh.status = String(fd.get('status'));
          sh.ownerRestricted = fd.get('ownerRestricted') === 'on';
          addLog('Kinh Thương', 'Cập nhật thương hộ hệ thống', `${sh.category}: ${sh.name} (${sh.status}, DT=${sh.revenue} HB)`);
          closeModal();
          renderAdmKinhThuong(el);
        });
      }));

      el.querySelectorAll('[data-sh-stock]').forEach(btn => btn.addEventListener('click', () => {
        const sh = state.systemShops.find(x => x.id === btn.dataset.shStock);
        if (!sh) return;
        const renderStockModal = () => {
          openModal(`Kho vật phẩm cấp phát — ${sh.name}`, `
            <div class="text-[11px] bg-[#eae1cf] p-2.5 border border-ink/10 space-y-0.5">
              <div>• <strong>Thượng phẩm:</strong> tối đa 7 món (5.000–15.000 HB · 1 lượt bán/sản phẩm/tuần)</div>
              <div>• <strong>Trung phẩm:</strong> tối đa 10 món (200–700 HB · 3 lượt bán/sản phẩm/tuần)</div>
              <div>• <strong>Thường phẩm:</strong> tối đa 15 món (5–200 HB · 7 lượt bán/sản phẩm/tuần)</div>
            </div>
            <form id="adm-stock-form" class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
              <div class="sm:col-span-5"><label class="font-semibold text-ink-muted">Tên món</label><input name="item" required class="adm-input mt-1" /></div>
              <div class="sm:col-span-3"><label class="font-semibold text-ink-muted">Cấp</label>
                <select name="tier" class="adm-input mt-1">
                  <option>Thượng phẩm</option><option>Trung phẩm</option><option>Thường phẩm</option>
                </select>
              </div>
              <div class="sm:col-span-2"><label class="font-semibold text-ink-muted">Giá (HB)</label><input name="price" type="number" min="5" value="200" class="adm-input mt-1" /></div>
              <div class="sm:col-span-2"><button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Thêm</button></div>
            </form>
            <div class="divide-y divide-ink/10 max-h-60 overflow-y-auto">
              ${(sh.items || []).length === 0 ? '<p class="py-3 text-ink-muted">Kho đang trống.</p>' : sh.items.map((it, idx) => `
                <div class="flex items-center justify-between py-2">
                  <span><strong>${escapeHtml(it.name)}</strong> · <span class="text-ink-muted">${escapeHtml(it.tier)}</span> · <strong class="text-pine">${fmtNum(it.price)} HB</strong></span>
                  <button type="button" data-it-del="${idx}" class="text-seal hover:underline">Xóa</button>
                </div>`).join('')}
            </div>
          `);
          document.getElementById('adm-stock-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const tier = String(fd.get('tier'));
            const price = Number(fd.get('price')) || 0;
            const rule = PRICE_LIMITS.system[tier];
            const tierCount = (sh.items || []).filter(i => i.tier === tier).length;
            if (tierCount >= rule.maxItems) {
              alert(`Đã đạt giới hạn ${rule.maxItems} món cho bậc ${tier}!`);
              return;
            }
            if (price < rule.min || price > rule.max) {
              alert(`Giá bậc ${tier} phải nằm trong khoảng ${fmtNum(rule.min)} – ${fmtNum(rule.max)} HB.`);
              return;
            }
            sh.items.push({ name: String(fd.get('item')).trim(), tier, price });
            addLog('Kinh Thương', 'Cấp phát vật phẩm', `${sh.name}: +${fd.get('item')} (${price} HB)`);
            renderStockModal();
            renderAdmKinhThuong(el);
          });
          document.querySelectorAll('[data-it-del]').forEach(b => b.addEventListener('click', () => {
            sh.items.splice(Number(b.dataset.itDel), 1);
            saveState();
            renderStockModal();
            renderAdmKinhThuong(el);
          }));
        };
        renderStockModal();
      }));

      el.querySelectorAll('[data-sh-takeover]').forEach(btn => btn.addEventListener('click', () => {
        const sh = state.systemShops.find(x => x.id === btn.dataset.shTakeover);
        if (!sh) return;
        sh.status = 'Bàn giao QTV';
        addLog('Kinh Thương', 'QTV tiếp quản tiệm', `${sh.name} (giữ nguyên tên & ảnh quán)`);
        showToast(`Đã chuyển ${sh.name} sang chế độ QTV tiếp quản.`);
        renderAdmKinhThuong(el);
      }));

      el.querySelectorAll('[data-sh-pen1]').forEach(btn => btn.addEventListener('click', () => {
        const sh = state.systemShops.find(x => x.id === btn.dataset.shPen1);
        if (!sh) return;
        sh.fine = Math.round((Number(sh.revenue) || 0) * 0.70);
        sh.status = 'Đình chỉ 1 tuần';
        addLog('Kinh Thương', 'Phạt vượt hạn mức lần 1', `${sh.name}: Phạt ${fmtNum(sh.fine)} HB + đình chỉ 1 tuần`);
        showToast(`Đã áp phạt 70% (${fmtNum(sh.fine)} HB) & đình chỉ 1 tuần.`);
        renderAdmKinhThuong(el);
      }));

      el.querySelectorAll('[data-sh-pen2]').forEach(btn => btn.addEventListener('click', () => {
        const sh = state.systemShops.find(x => x.id === btn.dataset.shPen2);
        if (!sh) return;
        sh.fine = Math.round((Number(sh.revenue) || 0) * 1.20);
        sh.status = 'Hủy tư cách';
        addLog('Kinh Thương', 'Phạt 120% & hủy tư cách', `${sh.name}: Phạt ${fmtNum(sh.fine)} HB`);
        showToast(`Đã áp phạt 120% (${fmtNum(sh.fine)} HB) & hủy tư cách kinh doanh.`);
        renderAdmKinhThuong(el);
      }));

      document.getElementById('adm-add-pshop-btn').addEventListener('click', () => {
        openModal('Thêm thương hộ tư nhân', `
          <form id="adm-ps-form" class="space-y-2.5">
            <div><label class="font-semibold text-ink-muted">Tên tiệm</label><input name="name" required class="adm-input mt-1" /></div>
            <div><label class="font-semibold text-ink-muted">Chủ tiệm (tối đa 2 tiệm tư nhân/người)</label><input name="owner" required class="adm-input mt-1" /></div>
            <div class="grid grid-cols-2 gap-2">
              <div><label class="font-semibold text-ink-muted">Địa điểm / đất bán</label><input name="land" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Doanh thu (HB)</label><input name="revenue" type="number" min="0" value="0" class="adm-input mt-1" /></div>
            </div>
            <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Lưu tiệm tư nhân</button>
          </form>
        `);
        document.getElementById('adm-ps-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const owner = String(fd.get('owner')).trim();
          const count = state.privateShops.filter(x => x.owner.toLowerCase() === owner.toLowerCase()).length;
          if (count >= 2) {
            alert(`CẢNH BÁO VI PHẠM: "${owner}" đã đứng tên ${count} thương hộ tư nhân (giới hạn tối đa 2). Quá giới hạn sẽ hủy toàn bộ tư cách & phạt 120%!`);
          }
          state.privateShops.unshift({
            id: 'ps_' + Date.now(),
            name: String(fd.get('name')).trim(),
            owner,
            land: String(fd.get('land') || '').trim(),
            revenue: Math.max(0, Number(fd.get('revenue')) || 0),
            status: 'Đang hoạt động'
          });
          addLog('Kinh Thương', 'Thêm tiệm tư nhân', `${fd.get('name')} (chủ: ${owner})`);
          closeModal();
          renderAdmKinhThuong(el);
        });
      });

      el.querySelectorAll('[data-ps-del]').forEach(btn => btn.addEventListener('click', () => {
        state.privateShops = state.privateShops.filter(x => x.id !== btn.dataset.psDel);
        renderAdmKinhThuong(el);
      }));
    }

    // ==================== 4B. CHÍNH GIÁC CUNG & NHIỆM VỤ ====================
    function renderAdmCgc(el) {
      if (!hasAnyPerm(['cgc:offering','cgc:wheel','cgc:merit','cgc:quests','cgc:rates'])) return renderLocked(el, 'Chính Giác Cung & Nhiệm vụ', ['cgc:offering','cgc:wheel','cgc:merit','cgc:quests','cgc:rates']);
      if (!Array.isArray(state.cgcPlayers)) state.cgcPlayers = [];
      if (!Array.isArray(state.cgcQuests)) state.cgcQuests = [];
      const canOffer = hasPerm('cgc:offering');
      const canWheel = hasPerm('cgc:wheel');
      const canMerit = hasPerm('cgc:merit');
      const canQuest = hasPerm('cgc:quests');
      const canRates = hasPerm('cgc:rates');
      const tqtpList = typeof TQTP_SLOTS !== 'undefined' ? TQTP_SLOTS : [];
      const storedTqtpWeights = window.PHH_CLOUD?.roulette.settings.tqtpWeights;
      const rateSettingsReady = Array.isArray(storedTqtpWeights) && storedTqtpWeights.length === tqtpList.length;
      const curTqtpW = rateSettingsReady ? storedTqtpWeights : [];
      const tqtpTotalW = curTqtpW.reduce((a, b) => a + b, 0);

      el.innerHTML = `
        <div class="paper-card p-4 border-l-4 border-l-silk-gold bg-[#faf6ee] text-xs text-ink/85 flex flex-wrap items-center justify-between gap-2">
          <span><strong>Phạm vi quản trị Chính Giác Cung:</strong> Mở khóa dâng hương (tối đa 2 lễ/tuần, trần 100 công đức/lễ), cấp/trừ lượt quay Thiên Quan Tứ Phúc, cộng/trừ công đức và nghiệm thu nhiệm vụ Cơ duyên kỳ ngộ. <em>Không tích hợp tính năng xin xăm trực tiếp trên web.</em></span>
          <span class="adm-badge adm-badge-ok">Đúng quy ước PHH</span>
        </div>

        ${canWheel ? `<form id="adm-cgc-grant-form" class="paper-card p-5 border-t-4 border-t-silk-gold space-y-3 text-xs">
          <div>
            <h3 class="font-serif-title text-lg font-bold text-ink">Cấp lượt quay cho tài khoản</h3>
            <p class="text-ink-muted">Người chơi dùng lượt này ở vòng quay Thiên Quan Tứ Phúc. Nhập số âm để trừ.</p>
          </div>
          <div class="grid gap-2 sm:grid-cols-3">
            <input name="username" required aria-label="Tên đăng nhập" placeholder="Tên đăng nhập" class="adm-input" />
            <input name="delta" type="number" required min="-100" max="100" value="1" aria-label="Số lượt" class="adm-input" />
            <button type="submit" class="bg-pine text-silk-light font-bold py-2 hover:bg-pine-mid">Cấp lượt</button>
          </div>
        </form>` : ''}

        <div class="grid gap-5 lg:grid-cols-5">
          <div class="lg:col-span-3 paper-card p-5 space-y-3 border-t-4 border-t-silk-gold">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2.5">
              <h3 class="font-serif-title text-lg font-bold text-ink">Sổ ghi chép tay (${state.cgcPlayers.length}) <span class="text-[11px] font-normal text-ink-muted">· không đổi tài khoản thật</span></h3>
              ${canMerit ? `<button type="button" id="adm-cgc-add-player" class="bg-pine text-silk-light px-3 py-1 text-[11px] font-semibold">+ Thêm hồ sơ</button>` : ''}
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted"><tr><th class="px-2 py-2 border-b border-ink/15">OC</th><th class="px-2 py-2 border-b border-ink/15">Dâng hương</th><th class="px-2 py-2 border-b border-ink/15">Lượt quay</th><th class="px-2 py-2 border-b border-ink/15">Công đức</th><th class="px-2 py-2 border-b border-ink/15 text-right">Thao tác</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  ${state.cgcPlayers.map(p => `
                    <tr>
                      <td class="px-2 py-2"><strong>${escapeHtml(p.ocName)}</strong><div class="text-[11px] text-ink-muted">${escapeHtml(p.group)}</div></td>
                      <td class="px-2 py-2"><span class="adm-badge ${p.offeringUnlocked ? 'adm-badge-ok' : 'adm-badge-warn'}">${p.offeringUnlocked ? 'Mở' : 'Khóa'}</span><div class="text-[10px] text-ink-muted mt-0.5">${p.weeklyOfferings}/2 lễ tuần</div></td>
                      <td class="px-2 py-2 font-semibold">${p.spins} lượt</td>
                      <td class="px-2 py-2 font-semibold text-pine">${fmtNum(p.merit)} CĐ</td>
                      <td class="px-2 py-2 text-right whitespace-nowrap space-x-1.5">
                        ${canOffer ? `<button type="button" data-cgc-toggle="${p.id}" class="text-pine font-semibold hover:underline">${p.offeringUnlocked ? 'Khóa lễ' : 'Mở lễ'}</button>` : ''}
                        ${canWheel ? `<button type="button" data-cgc-spin="${p.id}" class="text-[#7a5219] font-semibold hover:underline">±Lượt</button>` : ''}
                        ${canMerit ? `<button type="button" data-cgc-merit="${p.id}" class="text-seal font-semibold hover:underline">±CĐ</button>` : ''}
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="lg:col-span-2 paper-card p-5 space-y-3 border-t-4 border-t-pine">
            <h3 class="font-serif-title text-lg font-bold text-ink">Nhiệm vụ Cơ duyên kỳ ngộ</h3>
            ${canQuest ? `
            <form id="adm-cgc-quest-form" class="space-y-2 text-xs">
              <input name="ocName" required placeholder="Tên OC nhận nhiệm vụ" class="adm-input" />
              <select name="type" class="adm-input">
                <option>Quý nhân tương trợ I</option>
                <option>Quý nhân tương trợ II</option>
                <option>Quý nhân tương trợ III</option>
                <option>Cơ duyên kỳ ngộ (hint ẩn phù hợp)</option>
                <option>Cơ duyên kỳ ngộ (chức sắc cao hơn)</option>
                <option>Cơ duyên kỳ ngộ (có tính trợ lực)</option>
                <option>Manh mối (1–2 Mật Vọng Lệnh)</option>
              </select>
              <input name="reward" required placeholder="Phần thưởng (vd: 1 lượt quay + 50 HB)" class="adm-input" />
              <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Giao nhiệm vụ (NPC QTV NV)</button>
            </form>` : '<p class="text-xs text-ink-muted">Bạn không có quyền giao nhiệm vụ (<code>cgc:quests</code>).</p>'}
            <div class="space-y-2 max-h-72 overflow-y-auto pt-2 border-t border-ink/10">
              ${state.cgcQuests.map(q => `
                <div class="border border-ink/15 bg-[#faf6ee] p-2.5 text-xs space-y-1">
                  <div class="flex items-center justify-between gap-2"><strong>${escapeHtml(q.ocName)}</strong><span class="adm-badge ${q.status==='Hoàn tất'?'adm-badge-ok':'adm-badge-info'}">${escapeHtml(q.status)}</span></div>
                  <div class="text-ink/80">${escapeHtml(q.type)} · Thưởng: <strong>${escapeHtml(q.reward)}</strong></div>
                  ${canQuest && q.status !== 'Hoàn tất' ? `<button type="button" data-cgc-qdone="${q.id}" class="text-pine font-semibold hover:underline text-[11px]">Đánh dấu Hoàn tất</button>` : ''}
                </div>`).join('')}
            </div>
          </div>
        </div>

        ${canRates && tqtpList.length && rateSettingsReady ? `
        <div class="paper-card p-5 space-y-3 border-t-4 border-t-seal">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2">
            <div>
              <h3 class="font-serif-title text-lg font-bold text-ink">Bảng tỷ lệ quay Thiên Quan Tứ Phúc (Mật — chỉ QTV)</h3>
              <p class="text-[11px] text-ink-muted">Tổng trọng số hiện tại: <strong>${tqtpTotalW.toFixed(2)}</strong>. Tỷ lệ hoàn toàn bị ẩn với người chơi trên vòng quay công khai.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" id="adm-tqtp-save" class="bg-pine text-silk-light px-3 py-1.5 text-xs font-bold hover:bg-pine-mid">Lưu tỷ lệ quay</button>
              <button type="button" id="adm-tqtp-reset" class="border border-ink/25 bg-[#eae1cf] px-3 py-1.5 text-xs font-semibold hover:bg-seal hover:text-silk-light">Khôi phục mặc định</button>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead class="bg-paper text-ink-muted">
                <tr><th class="px-2 py-2 border-b border-ink/15">Ô</th><th class="px-2 py-2 border-b border-ink/15">Phần thưởng</th><th class="px-2 py-2 border-b border-ink/15">Loại</th><th class="px-2 py-2 border-b border-ink/15">Trọng số (%)</th><th class="px-2 py-2 border-b border-ink/15">Xác suất thực</th><th class="px-2 py-2 border-b border-ink/15">Ghi chú</th></tr>
              </thead>
              <tbody class="divide-y divide-ink/10">
                ${tqtpList.map((s, i) => `
                  <tr>
                    <td class="px-2 py-1.5 font-mono text-ink-muted">#${i + 1}</td>
                    <td class="px-2 py-1.5 font-semibold">${escapeHtml(s.label)}</td>
                    <td class="px-2 py-1.5 text-ink-muted">${escapeHtml(s.sub)}</td>
                    <td class="px-2 py-1.5 w-28"><input type="number" step="0.1" min="0" data-tqtp-w="${i}" value="${curTqtpW[i]}" class="adm-input py-1 px-2 text-xs" /></td>
                    <td class="px-2 py-1.5 font-semibold text-seal">${((curTqtpW[i] / tqtpTotalW) * 100).toFixed(2)}%</td>
                    <td class="px-2 py-1.5 text-ink-muted">${escapeHtml(s.note)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>` : (canRates ? '<div class="paper-card p-4 text-xs text-seal">Chưa tải được bảng tỷ lệ riêng. Hãy tải lại trang.</div>' : '')}
      `;

      document.getElementById('adm-cgc-grant-form')?.addEventListener('submit', async e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const username = String(fd.get('username')).trim();
        const total = await window.PHH_CLOUD?.roulette.grantSpins(username, Number(fd.get('delta')));
        if (typeof total === 'number') showToast(`${username} hiện có ${total} lượt quay.`);
      });

      document.getElementById('adm-tqtp-save')?.addEventListener('click', async () => {
        const inputs = Array.from(el.querySelectorAll('[data-tqtp-w]'));
        const weights = inputs.map(inp => {
          const n = Number(inp.value);
          return Number.isFinite(n) && n >= 0 ? n : 0;
        });
        if (weights.reduce((a, b) => a + b, 0) <= 0) {
          showToast('Tổng trọng số phải lớn hơn 0.');
          return;
        }
        const saved = await window.PHH_CLOUD?.roulette.setTqtpWeights(weights);
        if (!saved) return;
        addLog('Chính Giác Cung', 'Cập nhật tỷ lệ quay TQTP', 'Đã lưu trọng số 31 mức thưởng trên máy chủ.');
        if (window.PHH_REFRESH_SECRET_UI) window.PHH_REFRESH_SECRET_UI();
        showToast('Đã lưu tỷ lệ quay Thiên Quan Tứ Phúc.');
        renderAdmCgc(el);
      });
      document.getElementById('adm-tqtp-reset')?.addEventListener('click', async () => {
        const saved = await window.PHH_CLOUD?.roulette.resetTqtpWeights();
        if (!saved) return;
        addLog('Chính Giác Cung', 'Khôi phục tỷ lệ quay TQTP', 'Đã khôi phục trọng số mặc định trên máy chủ.');
        if (window.PHH_REFRESH_SECRET_UI) window.PHH_REFRESH_SECRET_UI();
        showToast('Đã khôi phục tỷ lệ quay Thiên Quan Tứ Phúc mặc định.');
        renderAdmCgc(el);
      });

      document.getElementById('adm-cgc-add-player')?.addEventListener('click', () => {
        const name = prompt('Nhập tên OC mới vào sổ Chính Giác Cung:');
        if (!name) return;
        const grp = prompt('Phân nhóm (Hậu cung / Hoàng thất / Quan viên / Thế gia / Bách tính):', 'Hậu cung') || 'Khác';
        state.cgcPlayers.push({ id: 'cp_' + Date.now(), ocName: name.trim(), group: grp.trim(), offeringUnlocked: false, weeklyOfferings: 0, spins: 0, merit: 0, lastNote: '' });
        addLog('Chính Giác Cung', 'Thêm hồ sơ', name);
        renderAdmCgc(el);
      });
      el.querySelectorAll('[data-cgc-toggle]').forEach(btn => btn.addEventListener('click', () => {
        const p = state.cgcPlayers.find(x => x.id === btn.dataset.cgcToggle);
        if (!p) return;
        p.offeringUnlocked = !p.offeringUnlocked;
        addLog('Chính Giác Cung', p.offeringUnlocked ? 'Mở khóa dâng hương' : 'Khóa dâng hương', p.ocName);
        renderAdmCgc(el);
      }));
      el.querySelectorAll('[data-cgc-spin]').forEach(btn => btn.addEventListener('click', () => {
        const p = state.cgcPlayers.find(x => x.id === btn.dataset.cgcSpin);
        if (!p) return;
        const delta = parseInt(prompt(`Cấp hoặc trừ lượt quay cho ${p.ocName} (số âm để trừ):`, '1'), 10);
        if (isNaN(delta)) return;
        p.spins = Math.max(0, p.spins + delta);
        addLog('Chính Giác Cung', 'Điều chỉnh lượt quay', `${p.ocName}: ${delta >= 0 ? '+' : ''}${delta} (còn ${p.spins})`);
        renderAdmCgc(el);
      }));
      el.querySelectorAll('[data-cgc-merit]').forEach(btn => btn.addEventListener('click', () => {
        const p = state.cgcPlayers.find(x => x.id === btn.dataset.cgcMerit);
        if (!p) return;
        const delta = parseInt(prompt(`Cộng hoặc trừ công đức cho ${p.ocName} (trần 100 CĐ/lễ):`, '50'), 10);
        if (isNaN(delta)) return;
        p.merit = Math.max(0, p.merit + delta);
        if (delta > 0 && p.weeklyOfferings < 2) p.weeklyOfferings += 1;
        addLog('Chính Giác Cung', 'Điều chỉnh công đức', `${p.ocName}: ${delta >= 0 ? '+' : ''}${delta} CĐ (tổng ${p.merit})`);
        renderAdmCgc(el);
      }));
      document.getElementById('adm-cgc-quest-form')?.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        state.cgcQuests.unshift({ id: 'cq_' + Date.now(), ocName: String(fd.get('ocName')).trim(), type: String(fd.get('type')), npc: currentUser.username, reward: String(fd.get('reward')).trim(), status: 'Đang thực hiện', createdAt: nowStr() });
        addLog('Chính Giác Cung', 'Giao nhiệm vụ', `${fd.get('ocName')} — ${fd.get('type')}`);
        renderAdmCgc(el);
      });
      el.querySelectorAll('[data-cgc-qdone]').forEach(btn => btn.addEventListener('click', () => {
        const q = state.cgcQuests.find(x => x.id === btn.dataset.cgcQdone);
        if (!q) return;
        q.status = 'Hoàn tất';
        addLog('Chính Giác Cung', 'Nghiệm thu nhiệm vụ', `${q.ocName} — ${q.type}`);
        renderAdmCgc(el);
      }));
    }

    // ==================== 4C. KẾT TOÁN & TIỀN TỆ ====================
    function renderAdmEconomy(el) {
      if (!hasAnyPerm(['economy:ledger','economy:stipend','economy:exchange','economy:settlement'])) return renderLocked(el, 'Kết toán & Tiền tệ', ['economy:ledger','economy:stipend','economy:exchange','economy:settlement']);
      if (!Array.isArray(state.wallets)) state.wallets = [];
      if (!Array.isArray(state.ledgerTx)) state.ledgerTx = [];
      if (!Array.isArray(state.settlements)) state.settlements = [];
      const canLedger = hasPerm('economy:ledger');
      const canStipend = hasPerm('economy:stipend');
      const canSettle = hasPerm('economy:settlement');
      const sumHB = state.wallets.reduce((s, w) => s + (Number(w.hb) || 0), 0);
      const sumHK = state.wallets.reduce((s, w) => s + (Number(w.hk) || 0), 0);

      el.innerHTML = `
        <div class="grid gap-4 sm:grid-cols-3">
          <div class="paper-card p-4 border-t-4 border-t-pine"><div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Tổng lưu hành Hòa bạc</div><div class="mt-1 font-serif-title text-2xl font-bold text-ink">${fmtNum(sumHB)} HB</div></div>
          <div class="paper-card p-4 border-t-4 border-t-silk-gold"><div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Tổng lưu hành Hòa kim</div><div class="mt-1 font-serif-title text-2xl font-bold text-ink">${fmtNum(sumHK)} HK</div></div>
          <div class="paper-card p-4 border-t-4 border-t-seal"><div class="text-[10px] uppercase tracking-wider text-ink-muted font-semibold">Giao dịch sổ cái</div><div class="mt-1 font-serif-title text-2xl font-bold text-ink">${state.ledgerTx.length} bút toán</div></div>
        </div>

        <div class="grid gap-5 lg:grid-cols-5">
          <div class="lg:col-span-3 paper-card p-5 space-y-3 border-t-4 border-t-pine">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2.5">
              <h3 class="font-serif-title text-lg font-bold text-ink">Ví tiền tệ &amp; Bổng lộc (${state.wallets.length})</h3>
              <div class="flex gap-2">
                ${canStipend ? `<button type="button" id="adm-eco-pay-all" class="border border-silk-gold bg-[#faf6ee] px-2.5 py-1 text-[11px] font-semibold text-[#7a5219] hover:bg-silk-gold/20">Phát bổng kỳ toàn bộ</button>` : ''}
                ${canLedger ? `<button type="button" id="adm-eco-add-wallet" class="bg-pine text-silk-light px-2.5 py-1 text-[11px] font-semibold">+ Thêm ví OC</button>` : ''}
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted"><tr><th class="px-2 py-2 border-b border-ink/15">OC / Phẩm hàm</th><th class="px-2 py-2 border-b border-ink/15">Hòa bạc</th><th class="px-2 py-2 border-b border-ink/15">Hòa kim</th><th class="px-2 py-2 border-b border-ink/15">Bổng kỳ</th><th class="px-2 py-2 border-b border-ink/15 text-right">Thao tác</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  ${state.wallets.map(w => `
                    <tr>
                      <td class="px-2 py-2"><strong>${escapeHtml(w.ocName)}</strong><div class="text-[11px] text-ink-muted">${escapeHtml(w.group)} · ${escapeHtml(w.rank)}</div></td>
                      <td class="px-2 py-2 font-semibold">${fmtNum(w.hb)} HB</td>
                      <td class="px-2 py-2 font-semibold text-[#7a5219]">${fmtNum(w.hk)} HK</td>
                      <td class="px-2 py-2">${fmtNum(w.stipendHB)} HB</td>
                      <td class="px-2 py-2 text-right whitespace-nowrap space-x-2">
                        ${canLedger ? `<button type="button" data-eco-adj="${w.id}" data-cur="HB" class="text-pine font-semibold hover:underline">±HB</button><button type="button" data-eco-adj="${w.id}" data-cur="HK" class="text-[#7a5219] font-semibold hover:underline">±HK</button>` : ''}
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="lg:col-span-2 paper-card p-5 space-y-3 border-t-4 border-t-silk-gold">
            <div class="flex items-center justify-between border-b border-ink/15 pb-2.5">
              <h3 class="font-serif-title text-lg font-bold text-ink">Kỳ kết toán</h3>
              ${canSettle ? `<button type="button" id="adm-eco-close-period" class="bg-seal text-silk-light px-2.5 py-1 text-[11px] font-semibold">Chốt &amp; Khóa kỳ mới</button>` : ''}
            </div>
            <div class="space-y-2 max-h-40 overflow-y-auto">
              ${state.settlements.map(st => `
                <div class="border border-ink/15 bg-[#faf6ee] p-2.5 text-xs">
                  <div class="flex items-center justify-between"><strong>${escapeHtml(st.period)}</strong><span class="adm-badge ${st.status==='Đã khóa sổ'?'adm-badge-ok':'adm-badge-warn'}">${escapeHtml(st.status)}</span></div>
                  <div class="text-[11px] text-ink-muted mt-0.5">${fmtNum(st.totalHB)} HB · ${fmtNum(st.totalHK)} HK · ${escapeHtml(st.closedAt)}</div>
                </div>`).join('')}
            </div>
            <div class="border-t border-ink/15 pt-2">
              <div class="text-[11px] font-bold uppercase tracking-wider text-ink-muted mb-1.5">Bút toán gần đây</div>
              <div class="space-y-1 max-h-48 overflow-y-auto text-[11px]">
                ${state.ledgerTx.slice(0, 15).map(tx => `
                  <div class="flex items-center justify-between gap-2 border-b border-ink/10 pb-1">
                    <span><strong>${escapeHtml(tx.ocName)}</strong> — ${escapeHtml(tx.reason)}</span>
                    <span class="whitespace-nowrap font-semibold ${tx.amount>=0?'text-pine':'text-seal'}">${tx.amount>=0?'+':''}${fmtNum(tx.amount)} ${tx.currency}</span>
                  </div>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      document.getElementById('adm-eco-add-wallet')?.addEventListener('click', () => {
        const ocName = prompt('Tên OC:');
        if (!ocName) return;
        const group = prompt('Nhóm (Hậu cung / Quan viên / Bách tính):', 'Quan viên') || 'Khác';
        const rank = prompt('Chức sắc / Phẩm hàm:', 'Bát phẩm') || '';
        const stipendHB = parseInt(prompt('Mức bổng kỳ (HB):', '150'), 10) || 0;
        state.wallets.push({ id: 'wl_' + Date.now(), ocName: ocName.trim(), group, rank, hb: 0, hk: 0, stipendHB, note: '' });
        addLog('Kết toán', 'Thêm ví OC', ocName);
        renderAdmEconomy(el);
      });
      document.getElementById('adm-eco-pay-all')?.addEventListener('click', () => {
        if (!confirm('Phát bổng kỳ (HB) cho toàn bộ ví trong danh sách?')) return;
        state.wallets.forEach(w => {
          const amt = Number(w.stipendHB) || 0;
          if (amt > 0) {
            w.hb = (Number(w.hb) || 0) + amt;
            state.ledgerTx.unshift({ id: 'tx_' + Date.now() + Math.random(), time: nowStr(), ocName: w.ocName, currency: 'HB', amount: amt, type: 'Phát bổng lộc', reason: 'Phát bổng định kỳ', actor: currentUser.username });
          }
        });
        addLog('Kết toán', 'Phát bổng kỳ', `${state.wallets.length} ví OC`);
        renderAdmEconomy(el);
      });
      el.querySelectorAll('[data-eco-adj]').forEach(btn => btn.addEventListener('click', () => {
        const w = state.wallets.find(x => x.id === btn.dataset.ecoAdj);
        const cur = btn.dataset.cur;
        if (!w) return;
        const delta = parseInt(prompt(`Cộng hoặc trừ ${cur} cho ${w.ocName} (số âm để trừ):`, '50'), 10);
        if (isNaN(delta) || delta === 0) return;
        const reason = prompt('Lý do điều chỉnh:', 'Giao dịch QTV') || 'Giao dịch QTV';
        if (cur === 'HB') w.hb = Math.max(0, (Number(w.hb) || 0) + delta);
        else w.hk = Math.max(0, (Number(w.hk) || 0) + delta);
        state.ledgerTx.unshift({ id: 'tx_' + Date.now(), time: nowStr(), ocName: w.ocName, currency: cur, amount: delta, type: 'Điều chỉnh QTV', reason, actor: currentUser.username });
        addLog('Kết toán', `Điều chỉnh ${cur}`, `${w.ocName}: ${delta >= 0 ? '+' : ''}${delta} ${cur} (${reason})`);
        renderAdmEconomy(el);
      }));
      document.getElementById('adm-eco-close-period')?.addEventListener('click', () => {
        const label = prompt('Tên kỳ kết toán (vd: Kỳ 2 — Tháng 12/2026):', `Kỳ ${state.settlements.length + 1}`);
        if (!label) return;
        state.settlements.unshift({ id: 'st_' + Date.now(), period: label.trim(), closedAt: nowStr(), totalHB: sumHB, totalHK: sumHK, status: 'Đã khóa sổ', note: `Chốt bởi ${currentUser.username}` });
        addLog('Kết toán', 'Khóa sổ kỳ kết toán', `${label} (${fmtNum(sumHB)} HB / ${fmtNum(sumHK)} HK)`);
        renderAdmEconomy(el);
      });
    }

    // ==================== 4D. KIỂM DUYỆT & KỶ LUẬT (KDV) ====================
    function renderAdmModeration(el) {
      if (!hasAnyPerm(['mod:posts','mod:violations','mod:sanctions'])) return renderLocked(el, 'Kiểm duyệt & Kỷ luật (KDV)', ['mod:posts','mod:violations','mod:sanctions']);
      if (!Array.isArray(state.violations)) state.violations = [];
      if (!Array.isArray(state.postChecks)) state.postChecks = [];
      const canViol = hasPerm('mod:violations');
      const canPost = hasPerm('mod:posts');
      const canSanction = hasPerm('mod:sanctions');

      el.innerHTML = `
        <div class="grid gap-5 lg:grid-cols-5">
          <div class="lg:col-span-3 paper-card p-5 space-y-3 border-t-4 border-t-seal">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2.5">
              <h3 class="font-serif-title text-lg font-bold text-ink">Thống kê vi phạm (${state.violations.length})</h3>
              ${canViol ? `<button type="button" id="adm-mod-add-vl" class="bg-seal text-silk-light px-3 py-1 text-[11px] font-semibold">+ Ghi nhận vi phạm</button>` : ''}
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted"><tr><th class="px-2 py-2 border-b border-ink/15">OC / Lần thứ</th><th class="px-2 py-2 border-b border-ink/15">Nội dung vi phạm</th><th class="px-2 py-2 border-b border-ink/15">Phương án</th><th class="px-2 py-2 border-b border-ink/15">Trạng thái</th><th class="px-2 py-2 border-b border-ink/15 text-right">Xử lý</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  ${state.violations.map(v => `
                    <tr>
                      <td class="px-2 py-2"><strong>${escapeHtml(v.ocName)}</strong><div class="text-[11px] text-seal font-semibold">Lần ${v.count}</div></td>
                      <td class="px-2 py-2">${escapeHtml(v.content)}<div class="text-[10px] text-ink-muted">${escapeHtml(v.time)}</div></td>
                      <td class="px-2 py-2">${escapeHtml(v.penalty)}</td>
                      <td class="px-2 py-2"><span class="adm-badge ${v.status==='Xử lý thành công'?'adm-badge-ok':'adm-badge-warn'}">${escapeHtml(v.status)}</span></td>
                      <td class="px-2 py-2 text-right whitespace-nowrap">
                        ${canSanction && v.status!=='Xử lý thành công' ? `<button type="button" data-vl-done="${v.id}" class="text-pine font-semibold hover:underline">Hoàn tất</button>` : ''}
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="lg:col-span-2 paper-card p-5 space-y-3 border-t-4 border-t-pine">
            <h3 class="font-serif-title text-lg font-bold text-ink">Duyệt bài role / Đóng top</h3>
            ${canPost ? `
            <form id="adm-mod-post-form" class="space-y-2 text-xs">
              <input name="ocName" required placeholder="Tên OC / Người đăng" class="adm-input" />
              <input name="title" required placeholder="Tên top / bài role" class="adm-input" />
              <input name="wordCount" type="number" min="0" value="500" placeholder="Số từ" class="adm-input" />
              <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Ghi nhận kiểm tra hợp lệ</button>
            </form>` : '<p class="text-xs text-ink-muted">Không có quyền duyệt bài (<code>mod:posts</code>).</p>'}
            <div class="space-y-2 max-h-60 overflow-y-auto pt-2 border-t border-ink/10">
              ${state.postChecks.map(pc => `
                <div class="border border-ink/15 bg-[#faf6ee] p-2.5 text-xs flex items-center justify-between gap-2">
                  <div><strong>${escapeHtml(pc.ocName)}</strong><div class="text-[11px] text-ink-muted">${escapeHtml(pc.title)} (${pc.wordCount} từ)</div></div>
                  <span class="adm-badge ${pc.valid?'adm-badge-ok':'adm-badge-bad'}">${escapeHtml(pc.status)}</span>
                </div>`).join('')}
            </div>
          </div>
        </div>
      `;

      document.getElementById('adm-mod-add-vl')?.addEventListener('click', () => {
        const ocName = prompt('Tên OC vi phạm:');
        if (!ocName) return;
        const count = parseInt(prompt('Lần vi phạm thứ:', '1'), 10) || 1;
        const content = prompt('Nội dung vi phạm:') || '';
        const penalty = prompt('Phương án xử lý (vd: NỘP CHO ĐTT 50K / Cảnh cáo):', 'NỘP CHO ĐTT 50K') || 'Cảnh cáo';
        state.violations.unshift({ id: 'vl_' + Date.now(), ocName: ocName.trim(), link: '', time: nowStr(), count, content, postUrl: '', evidence: '', penalty, status: 'Đang xử lý' });
        addLog('Kiểm duyệt', 'Ghi nhận vi phạm', `${ocName} (Lần ${count}): ${penalty}`);
        renderAdmModeration(el);
      });
      el.querySelectorAll('[data-vl-done]').forEach(btn => btn.addEventListener('click', () => {
        const v = state.violations.find(x => x.id === btn.dataset.vlDone);
        if (!v) return;
        v.status = 'Xử lý thành công';
        addLog('Kiểm duyệt', 'Hoàn tất xử lý vi phạm', v.ocName);
        renderAdmModeration(el);
      }));
      document.getElementById('adm-mod-post-form')?.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        state.postChecks.unshift({ id: 'pc_' + Date.now(), ocName: String(fd.get('ocName')).trim(), title: String(fd.get('title')).trim(), wordCount: Number(fd.get('wordCount')) || 0, valid: true, status: 'Hợp lệ', reviewer: currentUser.username, createdAt: nowStr() });
        addLog('Kiểm duyệt', 'Duyệt đóng top', `${fd.get('ocName')} — ${fd.get('title')}`);
        renderAdmModeration(el);
      });
    }

    // ==================== 4E. NHÂN SỰ, OC & CHỨC SẮC ====================
    function renderAdmRoster(el) {
      if (!hasAnyPerm(['roster:oc_review','roster:ranks','roster:factions'])) return renderLocked(el, 'Nhân sự, OC & Chức sắc', ['roster:oc_review','roster:ranks','roster:factions']);
      if (!Array.isArray(state.ocRoster)) state.ocRoster = [];
      const canReview = hasPerm('roster:oc_review');
      const canRank = hasPerm('roster:ranks');

      el.innerHTML = `
        <div class="paper-card p-5 space-y-3 border-t-4 border-t-pine">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2.5">
            <h3 class="font-serif-title text-lg font-bold text-ink">Danh sách hồ sơ OC &amp; Phân bổ chức sắc (${state.ocRoster.length})</h3>
            ${canReview ? `<button type="button" id="adm-ros-add" class="bg-pine text-silk-light px-4 py-2.5 text-xs font-semibold sm:px-3 sm:py-1 sm:text-[11px]">+ Thêm hồ sơ OC</button>` : ''}
          </div>
          <div class="hidden sm:block overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead class="bg-paper text-ink-muted"><tr><th class="px-2.5 py-2 border-b border-ink/15">Tên OC</th><th class="px-2.5 py-2 border-b border-ink/15">Phe / Nhóm</th><th class="px-2.5 py-2 border-b border-ink/15">Tước vị / Phẩm hàm</th><th class="px-2.5 py-2 border-b border-ink/15">Chính tuyến</th><th class="px-2.5 py-2 border-b border-ink/15">Trạng thái</th><th class="px-2.5 py-2 border-b border-ink/15 text-right">Thao tác</th></tr></thead>
              <tbody class="divide-y divide-ink/10">
                ${state.ocRoster.map(o => `
                  <tr data-ros-view="${o.id}" class="cursor-pointer hover:bg-[#faf6ee] transition">
                    <td class="px-2.5 py-2"><strong>${escapeHtml(o.ocName)}</strong><div class="text-[10px] text-ink-muted">${escapeHtml(o.note||'')}</div></td>
                    <td class="px-2.5 py-2">${escapeHtml(o.faction)}</td>
                    <td class="px-2.5 py-2 font-medium">${escapeHtml(o.rank)}</td>
                    <td class="px-2.5 py-2"><span class="adm-badge ${o.mainline?'adm-badge-ok':'adm-badge-info'}">${o.mainline?'Đã cấp':'Chưa cấp'}</span></td>
                    <td class="px-2.5 py-2"><span class="adm-badge ${o.approved?'adm-badge-ok':'adm-badge-warn'}">${o.approved?'Đã duyệt':'Chờ duyệt'}</span></td>
                    <td class="px-2.5 py-2 text-right whitespace-nowrap space-x-2">
                      ${canReview ? `<button type="button" data-ros-app="${o.id}" class="text-pine font-semibold hover:underline">${o.approved?'Thu hồi':'Duyệt'}</button>` : ''}
                      ${canReview ? `<button type="button" data-ros-ml="${o.id}" class="text-[#7a5219] font-semibold hover:underline">±Chính tuyến</button>` : ''}
                      ${canRank ? `<button type="button" data-ros-rank="${o.id}" class="text-seal font-semibold hover:underline">Phong/Giáng</button>` : ''}
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="space-y-2 sm:hidden">
            ${state.ocRoster.map(o => `
              <div class="border border-ink/15 bg-[#faf6ee] p-3 space-y-2" data-ros-view="${o.id}">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0 [overflow-wrap:anywhere]">
                    <strong>${escapeHtml(o.ocName)}</strong>
                    <div class="text-[11px] leading-tight text-ink-muted">${escapeHtml(o.faction)} · ${escapeHtml(o.rank)}</div>
                    ${o.note ? `<div class="text-[11px] leading-tight text-ink-muted">${escapeHtml(o.note)}</div>` : ''}
                    <div class="text-[11px] leading-tight font-semibold text-pine">Bấm để xem chi tiết hồ sơ</div>
                  </div>
                  <div class="flex shrink-0 flex-col items-end gap-1">
                    <span class="adm-badge ${o.mainline?'adm-badge-ok':'adm-badge-info'}">${o.mainline?'Đã cấp':'Chưa cấp'}</span>
                    <span class="adm-badge ${o.approved?'adm-badge-ok':'adm-badge-warn'}">${o.approved?'Đã duyệt':'Chờ duyệt'}</span>
                  </div>
                </div>
                <div class="grid grid-cols-2 gap-2 pt-1">
                  ${canReview ? `<button type="button" data-ros-app="${o.id}" class="border border-pine/40 bg-[#ebe3d2] px-3 py-2.5 text-xs font-semibold text-pine">${o.approved?'Thu hồi':'Duyệt'}</button>` : ''}
                  ${canReview ? `<button type="button" data-ros-ml="${o.id}" class="border border-silk-gold/60 bg-[#f4ebd4] px-3 py-2.5 text-xs font-semibold text-[#7a5219]">±Chính tuyến</button>` : ''}
                  ${canRank ? `<button type="button" data-ros-rank="${o.id}" class="col-span-2 border border-seal/50 bg-[#f2e6e1] px-3 py-2.5 text-xs font-bold text-seal">Phong/Giáng</button>` : ''}
                </div>
              </div>`).join('')}
          </div>
        </div>
      `;

      document.getElementById('adm-ros-add')?.addEventListener('click', () => {
        const ocName = prompt('Tên OC:');
        if (!ocName) return;
        const faction = prompt('Nhóm (Hậu cung / Hoàng thất / Quan viên / Thế gia / Bách tính):', 'Hậu cung') || 'Khác';
        const rank = prompt('Tước vị / Phẩm hàm khởi điểm:', 'Chờ phân phong') || 'Chờ phân phong';
        state.ocRoster.unshift({ id: 'oc_' + Date.now(), ocName: ocName.trim(), faction, rank, mainline: false, approved: false, note: 'Mới tiếp nhận' });
        addLog('Nhân sự', 'Tiếp nhận OC', `${ocName} (${faction})`);
        renderAdmRoster(el);
      });
      el.querySelectorAll('[data-ros-app]').forEach(btn => btn.addEventListener('click', () => {
        const o = state.ocRoster.find(x => x.id === btn.dataset.rosApp);
        if (!o) return;
        o.approved = !o.approved;
        addLog('Nhân sự', o.approved ? 'Duyệt hồ sơ OC' : 'Thu hồi duyệt OC', o.ocName);
        renderAdmRoster(el);
      }));
      el.querySelectorAll('[data-ros-ml]').forEach(btn => btn.addEventListener('click', () => {
        const o = state.ocRoster.find(x => x.id === btn.dataset.rosMl);
        if (!o) return;
        o.mainline = !o.mainline;
        addLog('Nhân sự', 'Quyền chính tuyến', `${o.ocName}: ${o.mainline ? 'Bật' : 'Tắt'}`);
        renderAdmRoster(el);
      }));
      el.querySelectorAll('[data-ros-rank]').forEach(btn => btn.addEventListener('click', () => {
        const o = state.ocRoster.find(x => x.id === btn.dataset.rosRank);
        if (!o) return;
        const nr = prompt(`Cập nhật tước vị / phẩm hàm cho ${o.ocName}:`, o.rank);
        if (!nr) return;
        o.rank = nr.trim();
        addLog('Nhân sự', 'Phong / Giáng chức sắc', `${o.ocName} → ${o.rank}`);
        renderAdmRoster(el);
      }));
      el.querySelectorAll('[data-ros-view]').forEach(card => card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const o = state.ocRoster.find(x => x.id === card.dataset.rosView);
        if (!o) return;
        openModal(`Hồ sơ OC — ${o.ocName}`, `
          <div class="space-y-3 text-xs leading-5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="adm-badge ${o.approved?'adm-badge-ok':'adm-badge-warn'}">${o.approved?'Đã duyệt':'Chờ duyệt'}</span>
              <span class="adm-badge ${o.mainline?'adm-badge-ok':'adm-badge-info'}">${o.mainline?'Đã cấp chính tuyến':'Chưa cấp chính tuyến'}</span>
            </div>
            <div class="border border-ink/15 bg-[#faf6ee] p-3 space-y-2">
              <div><span class="font-semibold text-ink-muted">Tên OC:</span> <strong class="text-ink">${escapeHtml(o.ocName)}</strong></div>
              <div><span class="font-semibold text-ink-muted">Phe / Nhóm:</span> <span class="text-ink">${escapeHtml(o.faction)}</span></div>
              <div><span class="font-semibold text-ink-muted">Tước vị / Phẩm hàm:</span> <span class="font-medium text-ink">${escapeHtml(o.rank)}</span></div>
              <div><span class="font-semibold text-ink-muted">Ghi chú:</span> <span class="text-ink">${escapeHtml(o.note || '—')}</span></div>
            </div>
            <div class="flex flex-col gap-2 pt-1 sm:flex-row sm:justify-end">
              ${canReview ? `<button type="button" id="mrv-app" class="border border-pine/40 bg-[#ebe3d2] px-4 py-2.5 text-xs font-semibold text-pine sm:py-2">${o.approved?'Thu hồi duyệt':'Duyệt hồ sơ'}</button>` : ''}
              ${canReview ? `<button type="button" id="mrv-ml" class="border border-silk-gold/60 bg-[#f4ebd4] px-4 py-2.5 text-xs font-semibold text-[#7a5219] sm:py-2">${o.mainline?'Thu hồi chính tuyến':'Cấp chính tuyến'}</button>` : ''}
              ${canRank ? `<button type="button" id="mrv-rank" class="border border-seal/50 bg-[#f2e6e1] px-4 py-2.5 text-xs font-bold text-seal sm:py-2">Phong / Giáng</button>` : ''}
              <button type="button" id="mrv-close" class="border border-ink/25 px-4 py-2.5 text-xs font-semibold text-ink hover:bg-ink/10 sm:py-2">Đóng</button>
            </div>
          </div>
        `);
        document.getElementById('mrv-close')?.addEventListener('click', closeModal);
        document.getElementById('mrv-app')?.addEventListener('click', () => {
          o.approved = !o.approved;
          addLog('Nhân sự', o.approved ? 'Duyệt hồ sơ OC' : 'Thu hồi duyệt OC', o.ocName);
          closeModal();
          renderAdmRoster(el);
        });
        document.getElementById('mrv-ml')?.addEventListener('click', () => {
          o.mainline = !o.mainline;
          addLog('Nhân sự', 'Quyền chính tuyến', `${o.ocName}: ${o.mainline ? 'Bật' : 'Tắt'}`);
          closeModal();
          renderAdmRoster(el);
        });
        document.getElementById('mrv-rank')?.addEventListener('click', () => {
          const nr = prompt(`Cập nhật tước vị / phẩm hàm cho ${o.ocName}:`, o.rank);
          if (!nr) return;
          o.rank = nr.trim();
          addLog('Nhân sự', 'Phong / Giáng chức sắc', `${o.ocName} → ${o.rank}`);
          closeModal();
          renderAdmRoster(el);
        });
      }));
    }

    // ==================== 4F. NỘI DUNG, QUY ĐỊNH & BẢN ĐỒ ====================
    function renderAdmContent(el) {
      if (!hasAnyPerm(['content:rules','content:map','content:docs'])) return renderLocked(el, 'Nội dung, Quy định & Bản đồ', ['content:rules','content:map','content:docs']);
      if (!Array.isArray(state.siteNotices)) state.siteNotices = [];
      if (!Array.isArray(state.mapOverrides)) state.mapOverrides = [];
      const canRules = hasPerm('content:rules');
      const canMap = hasPerm('content:map');

      el.innerHTML = `
        <div class="grid gap-5 lg:grid-cols-2">
          <div class="paper-card p-5 space-y-3 border-t-4 border-t-silk-gold">
            <div class="flex items-center justify-between border-b border-ink/15 pb-2.5">
              <h3 class="font-serif-title text-lg font-bold text-ink">Thông báo &amp; Ghi chú quy định (${state.siteNotices.length})</h3>
              ${canRules ? `<button type="button" id="adm-cnt-add-notice" class="bg-pine text-silk-light px-3 py-1 text-[11px] font-semibold">+ Đăng thông báo</button>` : ''}
            </div>
            <div class="space-y-2.5">
              ${state.siteNotices.map(n => `
                <div class="border border-ink/15 bg-[#faf6ee] p-3 text-xs space-y-1">
                  <div class="flex items-center justify-between gap-2"><strong>${escapeHtml(n.title)}</strong><span class="adm-badge adm-badge-info">${escapeHtml(n.category)}</span></div>
                  <p class="text-ink/80 leading-5">${escapeHtml(n.body)}</p>
                  <div class="flex items-center justify-between text-[10px] text-ink-muted pt-1">
                    <span>Cập nhật: ${escapeHtml(n.updatedAt)}</span>
                    ${canRules ? `<button type="button" data-nt-del="${n.id}" class="text-seal hover:underline">Xóa</button>` : ''}
                  </div>
                </div>`).join('')}
            </div>
          </div>

          <div class="paper-card p-5 space-y-3 border-t-4 border-t-pine">
            <div class="flex items-center justify-between border-b border-ink/15 pb-2.5">
              <h3 class="font-serif-title text-lg font-bold text-ink">Trạng thái bản đồ Nội Đình &amp; Kinh thành</h3>
              ${canMap ? `<button type="button" id="adm-cnt-add-map" class="bg-pine text-silk-light px-3 py-1 text-[11px] font-semibold">+ Thêm ghi chú</button>` : ''}
            </div>
            <div class="space-y-2">
              ${state.mapOverrides.map(m => `
                <div class="border border-ink/15 bg-[#faf6ee] p-3 text-xs flex items-start justify-between gap-2">
                  <div>
                    <div class="font-semibold text-ink">${escapeHtml(m.place)} <span class="text-[10px] font-normal text-ink-muted">(${escapeHtml(m.area)})</span></div>
                    <div class="text-[11px] text-ink/80 mt-0.5">${escapeHtml(m.note)}</div>
                  </div>
                  <div class="text-right shrink-0 space-y-1">
                    <span class="adm-badge ${m.status.includes('Mở')?'adm-badge-ok':'adm-badge-warn'}">${escapeHtml(m.status)}</span>
                    ${canMap ? `<div><button type="button" data-mo-del="${m.id}" class="text-[10px] text-seal hover:underline">Xóa</button></div>` : ''}
                  </div>
                </div>`).join('')}
            </div>
          </div>
        </div>
      `;

      document.getElementById('adm-cnt-add-notice')?.addEventListener('click', async () => {
        const title = prompt('Tiêu đề thông báo:');
        if (!title) return;
        const body = prompt('Nội dung:') || '';
        const category = prompt('Phân loại (Hệ thống / Quy định / Sự kiện):', 'Hệ thống') || 'Hệ thống';
        state.siteNotices.unshift({ id: 'nt_' + Date.now(), title: title.trim(), category, body, pinned: false, updatedAt: nowStr() });
        addLog('Nội dung', 'Đăng thông báo', title);
        renderAdmContent(el);
        const push = window.PHH_CLOUD?.quests?.push;
        if (!push || !confirm('Gửi thông báo này đến thiết bị của tất cả người chơi đã bật thông báo?')) return;
        const sent = await push.announce(title, body);
        showToast(sent === null ? 'Đã đăng, nhưng chưa gửi được đến thiết bị. Hãy thử lại sau.' : `Đã gửi thông báo đến ${sent} thiết bị.`);
      });
      el.querySelectorAll('[data-nt-del]').forEach(btn => btn.addEventListener('click', () => {
        state.siteNotices = state.siteNotices.filter(x => x.id !== btn.dataset.ntDel);
        addLog('Nội dung', 'Xóa thông báo', btn.dataset.ntDel);
        renderAdmContent(el);
      }));
      document.getElementById('adm-cnt-add-map')?.addEventListener('click', () => {
        const place = prompt('Tên cung thất / địa điểm:');
        if (!place) return;
        const area = prompt('Khu vực (Nội Đình / Kinh thành):', 'Nội Đình') || 'Nội Đình';
        const status = prompt('Trạng thái (Mở cửa bình thường / Hạn chế / Đóng cửa):', 'Mở cửa bình thường') || 'Mở cửa bình thường';
        const note = prompt('Ghi chú vận hành:') || '';
        state.mapOverrides.unshift({ id: 'mo_' + Date.now(), area, place: place.trim(), status, note });
        addLog('Bản đồ', 'Cập nhật trạng thái địa điểm', `${place} — ${status}`);
        renderAdmContent(el);
      });
      el.querySelectorAll('[data-mo-del]').forEach(btn => btn.addEventListener('click', () => {
        state.mapOverrides = state.mapOverrides.filter(x => x.id !== btn.dataset.moDel);
        addLog('Bản đồ', 'Xóa ghi chú địa điểm', btn.dataset.moDel);
        renderAdmContent(el);
      }));
    }

    // ==================== 5. TÀI KHOẢN QTV & PHÂN QUYỀN RBAC ====================
    function renderAdmAccounts(el) {
      if (!hasAnyPerm(['system:accounts','system:rbac','players:manage'])) return renderLocked(el, 'Tài khoản QTV & Phân quyền', ['system:accounts','system:rbac','players:manage']);
      const canPlayers = hasPerm('players:manage');
      const playerAccList = (() => { try { const r = localStorage.getItem('phh_player_accounts_v1'); const p = r ? JSON.parse(r) : []; return Array.isArray(p) ? p : []; } catch (e) { return []; } })();
      const savePlayerAccList = (list) => { try { localStorage.setItem('phh_player_accounts_v1', JSON.stringify(list)); } catch (e) { showToast('Không thể lưu danh sách tài khoản người chơi.'); } };
      const plrHash = (str) => { let h = 2166136261; const s = String(str || ''); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
      const canAcc = hasPerm('system:accounts');
      const canRbac = hasPerm('system:rbac');

      const groups = [];
      ALL_PERMISSIONS.forEach(p => { if (!groups.includes(p.group)) groups.push(p.group); });

      const waiting = waitingPlayers();
      el.innerHTML = `
        <div class="paper-card p-5 space-y-3 border-t-4 border-t-seal">
          <h3 class="font-serif-title text-lg font-bold text-ink">Hồ sơ chờ duyệt (${waiting.length})</h3>
          <p class="text-xs text-ink-muted">Tài khoản mới tự hiện ở đây. Bấm Duyệt là người chơi dùng được ngay.</p>
          ${waiting.map(pa => `
            <div class="space-y-2 border border-ink/15 bg-[#faf6ee] p-3 text-xs sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-2 sm:space-y-0">
              <div class="min-w-0 [overflow-wrap:anywhere]"><strong>${escapeHtml(pa.username || '')}</strong><div class="text-[11px] leading-tight text-ink-muted">${escapeHtml(pa.identity || 'Chưa gửi hồ sơ nhân vật')} · ${escapeHtml(pa.faction || '')} · ${escapeHtml(pa.rank || '')}</div></div>
              ${canPlayers ? `<button type="button" data-plr-approve="${escapeHtml(pa.id)}" class="w-full bg-pine py-2.5 text-sm font-bold text-silk-light sm:w-auto sm:px-4 sm:py-1.5 sm:text-xs">Duyệt</button>` : ''}
            </div>`).join('')}
        </div>
        <div class="grid gap-5 lg:grid-cols-3">
          <div class="paper-card p-5 space-y-3 border-t-4 border-t-pine">
            <h3 class="font-serif-title text-lg font-bold text-ink">Cấp quyền QTV cho tài khoản</h3>
            <p class="text-[11px] leading-5 text-ink-muted">Người này cần đăng ký tài khoản trước; nhập đúng tên đăng nhập của họ để cấp quyền QTV.</p>
            ${canAcc ? `
            <form id="adm-new-acc-form" class="space-y-2.5 text-xs">
              <div><label class="font-semibold text-ink-muted">Tên đăng nhập</label><input name="username" required placeholder="qtv_thaman" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Tên hiển thị</label><input name="displayName" required placeholder="QTV Thẩm án" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Vai trò &amp; bộ quyền mặc định</label>
                <select name="role" class="adm-input mt-1">
                  ${Object.keys(ROLE_PERMS).map(r => `<option value="${escapeHtml(r)}">${escapeHtml(r)} (${ROLE_PERMS[r].length}/${ALL_PERMISSIONS.length} quyền)</option>`).join('')}
                </select>
              </div>
              <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Cấp quyền QTV</button>
            </form>` : '<p class="text-xs text-ink-muted">Bạn không có quyền tạo tài khoản mới (<code>system:accounts</code>).</p>'}
          </div>

          <div class="lg:col-span-2 paper-card p-5 space-y-3">
            <h3 class="font-serif-title text-lg font-bold text-ink">Danh sách tài khoản QTV (${state.accounts.length})</h3>
            <div class="hidden sm:block overflow-x-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted"><tr><th class="px-2.5 py-2 border-b border-ink/15">Tài khoản</th><th class="px-2.5 py-2 border-b border-ink/15">Vai trò</th><th class="px-2.5 py-2 border-b border-ink/15">Quyền</th><th class="px-2.5 py-2 border-b border-ink/15">Trạng thái</th><th class="px-2.5 py-2 border-b border-ink/15 text-right">Thao tác</th></tr></thead>
                <tbody class="divide-y divide-ink/10">
                  ${state.accounts.map(a => `
                    <tr>
                      <td class="px-2.5 py-2"><strong>${escapeHtml(a.username)}</strong><div class="text-[11px] text-ink-muted">${escapeHtml(a.displayName)}</div></td>
                      <td class="px-2.5 py-2">${escapeHtml(a.role)}</td>
                      <td class="px-2.5 py-2 font-semibold">${a.role === 'Siêu QTV' ? ALL_PERMISSIONS.length : (a.permissions||[]).length}/${ALL_PERMISSIONS.length}</td>
                      <td class="px-2.5 py-2"><span class="adm-badge ${a.active ? 'adm-badge-ok' : 'adm-badge-bad'}">${a.active ? 'Hoạt động' : 'Đã khóa'}</span></td>
                      <td class="px-2.5 py-2 text-right whitespace-nowrap space-x-2">
                        ${canRbac && a.id !== 'acc_root' && a.role !== 'Siêu QTV' ? `<button type="button" data-acc-supreme="${a.id}" class="text-seal font-bold hover:underline">Cấp tối cao</button>` : ''}
                        ${canRbac && a.id !== 'acc_root' ? `<button type="button" data-acc-perm="${a.id}" class="text-silk-gold font-bold hover:underline" style="color:#7a5219">Phân quyền</button>` : ''}
                        ${canAcc ? `<button type="button" data-acc-pass="${a.id}" class="text-pine font-semibold hover:underline">Cách đăng nhập</button>` : ''}
                        ${canAcc && a.id !== 'acc_root' ? `<button type="button" data-acc-toggle="${a.id}" class="text-[#7a5219] hover:underline">${a.active ? 'Khóa' : 'Mở'}</button>` : ''}
                        ${canAcc && a.id !== 'acc_root' && a.id !== currentUser.id ? `<button type="button" data-acc-del="${a.id}" class="text-seal hover:underline">Xóa</button>` : ''}
                      </td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div class="mt-3 space-y-2 sm:hidden">
              ${state.accounts.map(a => `
                <div class="border border-ink/15 bg-[#faf6ee] p-3 space-y-2">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0 [overflow-wrap:anywhere]">
                      <strong>${escapeHtml(a.username)}</strong>
                      <div class="text-[11px] leading-tight text-ink-muted">${escapeHtml(a.displayName)}</div>
                      <div class="text-[11px] leading-tight text-ink-muted">${escapeHtml(a.role)} · ${a.role === 'Siêu QTV' ? ALL_PERMISSIONS.length : (a.permissions||[]).length}/${ALL_PERMISSIONS.length} quyền</div>
                    </div>
                    <span class="adm-badge ${a.active ? 'adm-badge-ok' : 'adm-badge-bad'} shrink-0">${a.active ? 'Hoạt động' : 'Đã khóa'}</span>
                  </div>
                  <div class="grid grid-cols-2 gap-2 pt-1">
                    ${canRbac && a.id !== 'acc_root' && a.role !== 'Siêu QTV' ? `<button type="button" data-acc-supreme="${a.id}" class="border border-seal/50 bg-[#f2e6e1] px-3 py-2.5 text-xs font-bold text-seal">Cấp tối cao</button>` : ''}
                    ${canRbac && a.id !== 'acc_root' ? `<button type="button" data-acc-perm="${a.id}" class="border border-silk-gold/60 bg-[#f4ebd4] px-3 py-2.5 text-xs font-bold text-[#7a5219]">Phân quyền</button>` : ''}
                    ${canAcc ? `<button type="button" data-acc-pass="${a.id}" class="border border-pine/40 bg-[#ebe3d2] px-3 py-2.5 text-xs font-semibold text-pine">Cách đăng nhập</button>` : ''}
                    ${canAcc && a.id !== 'acc_root' ? `<button type="button" data-acc-toggle="${a.id}" class="border border-silk-gold/60 bg-[#f4ebd4] px-3 py-2.5 text-xs font-semibold text-[#7a5219]">${a.active ? 'Khóa' : 'Mở'}</button>` : ''}
                    ${canAcc && a.id !== 'acc_root' && a.id !== currentUser.id ? `<button type="button" data-acc-del="${a.id}" class="col-span-2 border border-seal/50 bg-[#f2e6e1] px-3 py-2.5 text-xs font-semibold text-seal">Xóa</button>` : ''}
                  </div>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="paper-card p-5 space-y-3 border-t-4 border-t-silk-gold">
          <div>
            <h3 class="font-serif-title text-lg font-bold text-ink">Ma trận phân quyền chuẩn (7 vai trò × ${groups.length} phân hệ · ${ALL_PERMISSIONS.length} quyền)</h3>
            <p class="text-xs text-ink-muted">Thiết lập theo đúng chức năng trong tài liệu vận hành Phủ Hách Hòa.</p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-[11px] border-collapse">
              <thead class="bg-paper text-ink-muted">
                <tr>
                  <th class="px-2 py-2 border-b border-ink/15 min-w-[150px]">Vai trò QTV</th>
                  ${groups.map(g => `<th class="px-2 py-2 border-b border-ink/15 text-center">${escapeHtml(g.replace(' & Nhiệm vụ','').replace(' (KDV)','').replace(' & Bản đồ',''))}</th>`).join('')}
                  <th class="px-2 py-2 border-b border-ink/15 text-right">Tổng</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-ink/10">
                ${Object.entries(ROLE_PERMS).map(([role, plist]) => `
                  <tr>
                    <td class="px-2 py-2"><strong class="text-ink">${escapeHtml(role)}</strong><div class="text-[10px] text-ink-muted leading-4">${escapeHtml(ROLE_DESCS[role]||'')}</div></td>
                    ${groups.map(g => {
                      const inGrp = ALL_PERMISSIONS.filter(p => p.group === g);
                      const has = inGrp.filter(p => plist.includes(p.id)).length;
                      const cls = has === inGrp.length ? 'adm-badge-ok' : has > 0 ? 'adm-badge-warn' : 'bg-paper text-ink-muted border-ink/15';
                      return `<td class="px-2 py-2 text-center"><span class="adm-badge ${cls}">${has}/${inGrp.length}</span></td>`;
                    }).join('')}
                    <td class="px-2 py-2 text-right font-bold text-pine">${plist.length}/${ALL_PERMISSIONS.length}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="paper-card p-5 space-y-3 border-t-4 border-t-seal">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-serif-title text-lg font-bold text-ink">Quản lý toàn quyền Tài khoản Người chơi (${playerAccList.length})</h3>
              <p class="text-xs text-ink-muted">Quyền tối cao QTV: chỉnh sửa hồ sơ, duyệt chính tuyến, cộng/sửa HB · HK · Phù Bạc · Công đức, tạm khóa/mở khóa, vào xem vai trò hoặc xóa tài khoản.</p>
            </div>
            <span class="adm-badge ${canPlayers ? 'adm-badge-ok' : 'adm-badge-bad'}">${canPlayers ? 'Toàn quyền (players:manage)' : 'Chỉ xem'}</span>
          </div>
          ${playerAccList.length === 0 ? `<p class="text-xs text-ink-muted italic py-2">Chưa có tài khoản người chơi nào được đăng ký.</p>` : `
          <div class="hidden sm:block overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead class="bg-paper text-ink-muted">
                <tr>
                  <th class="px-2.5 py-2 border-b border-ink/15">Tài khoản / Thân phận</th>
                  <th class="px-2.5 py-2 border-b border-ink/15">Phe / Phẩm hàm</th>
                  <th class="px-2.5 py-2 border-b border-ink/15">Tài sản (HB / HK / PB / CĐ)</th>
                  <th class="px-2.5 py-2 border-b border-ink/15">Trạng thái</th>
                  <th class="px-2.5 py-2 border-b border-ink/15 text-right">Thao tác QTV</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-ink/10">
                ${playerAccList.map(pa => {
                  const ast = pa.assets || {};
                  return `<tr>
                    <td class="px-2.5 py-2"><strong>${escapeHtml(pa.username || '')}</strong><div class="text-[11px] text-ink-muted">${escapeHtml(pa.identity || 'Chưa đặt tên')}</div></td>
                    <td class="px-2.5 py-2"><div>${escapeHtml(pa.faction || '')}</div><div class="text-[11px] text-ink-muted">${escapeHtml(pa.rank || '')} · ${escapeHtml(pa.route || 'Phổ thông')}</div></td>
                    <td class="px-2.5 py-2 whitespace-nowrap font-medium">${fmtNum(ast.hb || 0)} HB · ${fmtNum(ast.hk || 0)} HK · ${fmtNum(ast.phuBac || 0)} PB · ${fmtNum(ast.cd || 0)} CĐ</td>
                    <td class="px-2.5 py-2">
                      ${pa.suspended ? '<span class="adm-badge adm-badge-bad">Đã khóa</span>' : (pa.approved ? `<span class="adm-badge adm-badge-ok">${escapeHtml(pa.profileStatus || 'Hoạt động')}</span>` : '<span class="adm-badge adm-badge-warn">Chờ duyệt</span>')}
                    </td>
                    <td class="px-2.5 py-2 text-right whitespace-nowrap space-x-2">
                      ${canPlayers ? `
                        ${pa.approved ? '' : `<button type="button" data-plr-approve="${escapeHtml(pa.id)}" class="text-seal font-bold hover:underline">Duyệt</button>`}
                        <button type="button" data-plr-edit="${escapeHtml(pa.id)}" class="text-pine font-bold hover:underline">Sửa &amp; Cấp TS</button>
                        <button type="button" data-plr-mv-tokens="${escapeHtml(pa.id)}" class="text-[#7a5219] font-semibold hover:underline">Lệnh Mật Vọng</button>
                        <button type="button" data-plr-view="${escapeHtml(pa.id)}" class="text-[#7a5219] font-semibold hover:underline">Vào xem</button>
                        <button type="button" data-plr-pass="${escapeHtml(pa.id)}" class="text-pine hover:underline">Cách đăng nhập</button>
                        <button type="button" data-plr-toggle="${escapeHtml(pa.id)}" class="text-[#7a5219] hover:underline">${pa.suspended ? 'Mở' : 'Khóa'}</button>
                        <button type="button" data-plr-del="${escapeHtml(pa.id)}" class="text-seal hover:underline">Xóa</button>
                      ` : ''}
                    </td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div class="mt-3 space-y-2 sm:hidden">
            ${playerAccList.map(pa => {
              const ast = pa.assets || {};
              return `<div class="border border-ink/15 bg-[#faf6ee] p-3 space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0 [overflow-wrap:anywhere]">
                    <strong>${escapeHtml(pa.username || '')}</strong>
                    <div class="text-[11px] leading-tight text-ink-muted">${escapeHtml(pa.identity || 'Chưa đặt tên')}</div>
                    <div class="text-[11px] leading-tight text-ink-muted">${escapeHtml(pa.faction || '')} · ${escapeHtml(pa.rank || '')} · ${escapeHtml(pa.route || 'Phổ thông')}</div>
                    <div class="text-[11px] leading-tight text-ink-muted">${fmtNum(ast.hb || 0)} HB · ${fmtNum(ast.hk || 0)} HK · ${fmtNum(ast.phuBac || 0)} PB · ${fmtNum(ast.cd || 0)} CĐ</div>
                  </div>
                  ${pa.suspended ? '<span class="adm-badge adm-badge-bad shrink-0">Đã khóa</span>' : (pa.approved ? `<span class="adm-badge adm-badge-ok shrink-0">${escapeHtml(pa.profileStatus || 'Hoạt động')}</span>` : '<span class="adm-badge adm-badge-warn shrink-0">Chờ duyệt</span>')}
                </div>
                ${canPlayers ? `
                <div class="grid grid-cols-2 gap-2 pt-1">
                  ${pa.approved ? '' : `<button type="button" data-plr-approve="${escapeHtml(pa.id)}" class="border border-seal/50 bg-[#f2e6e1] px-3 py-2.5 text-xs font-bold text-seal">Duyệt</button>`}
                  <button type="button" data-plr-edit="${escapeHtml(pa.id)}" class="border border-pine/40 bg-[#ebe3d2] px-3 py-2.5 text-xs font-bold text-pine">Sửa &amp; Cấp TS</button>
                  <button type="button" data-plr-mv-tokens="${escapeHtml(pa.id)}" class="border border-silk-gold/60 bg-[#f4ebd4] px-3 py-2.5 text-xs font-semibold text-[#7a5219]">Lệnh Mật Vọng</button>
                  <button type="button" data-plr-view="${escapeHtml(pa.id)}" class="border border-silk-gold/60 bg-[#f4ebd4] px-3 py-2.5 text-xs font-semibold text-[#7a5219]">Vào xem</button>
                  <button type="button" data-plr-pass="${escapeHtml(pa.id)}" class="border border-pine/40 bg-[#ebe3d2] px-3 py-2.5 text-xs font-semibold text-pine">Cách đăng nhập</button>
                  <button type="button" data-plr-toggle="${escapeHtml(pa.id)}" class="border border-silk-gold/60 bg-[#f4ebd4] px-3 py-2.5 text-xs font-semibold text-[#7a5219]">${pa.suspended ? 'Mở' : 'Khóa'}</button>
                  <button type="button" data-plr-del="${escapeHtml(pa.id)}" class="col-span-2 border border-seal/50 bg-[#f2e6e1] px-3 py-2.5 text-xs font-semibold text-seal">Xóa</button>
                </div>` : ''}
              </div>`;
            }).join('')}
          </div>`}
        </div>
      `;

      document.getElementById('adm-new-acc-form')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const username = String(fd.get('username')).trim().toLowerCase();
        if (state.accounts.some(a => a.username.toLowerCase() === username)) {
          alert('Tên tài khoản đã tồn tại.');
          return;
        }
        const role = String(fd.get('role'));
        const displayName = String(fd.get('displayName')).trim();
        const permissions = [...(ROLE_PERMS[role] || [])];
        // The server checks the caller's own rights before giving any to someone else.
        const granted = window.PHH_CLOUD ? await window.PHH_CLOUD.admin.grant({ username, displayName, role, permissions }) : { ok: false, reason: 'failed' };
        if (!granted.ok) {
          alert(adminError(granted.reason));
          return;
        }
        state.accounts.push({
          id: 'qtv_' + granted.userId,
          username,
          displayName,
          role,
          active: true,
          permissions,
          createdAt: nowStr()
        });
        addLog('Hệ thống', 'Cấp quyền QTV', `${username} (${role})`);
        showToast(`Đã cấp quyền QTV cho ${username}.`);
        renderAdmAccounts(el);
      });

      el.querySelectorAll('[data-acc-perm]').forEach(btn => btn.addEventListener('click', () => {
        const a = state.accounts.find(x => x.id === btn.dataset.accPerm);
        if (!a) return;
        const body = `
          <form id="adm-rbac-form" class="space-y-4 text-xs">
            <div class="flex flex-wrap items-center gap-2 border-b border-ink/15 pb-3">
              <label class="font-semibold text-ink-muted">Vai trò nền:</label>
              <select id="adm-rbac-role" class="adm-input max-w-xs">
                ${Object.keys(ROLE_PERMS).map(r => `<option value="${escapeHtml(r)}" ${a.role===r?'selected':''}>${escapeHtml(r)}</option>`).join('')}
              </select>
              <button type="button" id="adm-rbac-apply-role" class="border border-pine/40 bg-[#faf6ee] px-2.5 py-1.5 font-semibold text-pine hover:bg-pine hover:text-silk-light transition">Áp bộ quyền vai trò</button>
              <button type="button" id="adm-rbac-supreme" class="border border-seal/50 bg-[#f2e6e1] px-2.5 py-1.5 font-bold text-seal hover:bg-seal hover:text-silk-light transition">Cấp toàn quyền tối cao (${ALL_PERMISSIONS.length}/${ALL_PERMISSIONS.length})</button>
            </div>
            <div class="grid gap-3 md:grid-cols-2 max-h-[52vh] overflow-y-auto pr-1">
              ${groups.map(g => `
                <div class="border border-ink/15 bg-[#faf6ee] p-3 space-y-1.5">
                  <div class="font-bold uppercase tracking-wider text-pine text-[10px] border-b border-ink/10 pb-1">${escapeHtml(g)}</div>
                  ${ALL_PERMISSIONS.filter(p => p.group === g).map(p => `
                    <label class="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" name="perm" value="${p.id}" ${(a.role==='Siêu QTV' || (a.permissions||[]).includes(p.id))?'checked':''} class="mt-0.5" />
                      <span>${escapeHtml(p.label)}</span>
                    </label>`).join('')}
                </div>`).join('')}
            </div>
            <div class="flex justify-end gap-2 border-t border-ink/15 pt-3">
              <button type="button" id="adm-rbac-cancel" class="border border-ink/25 px-3 py-1.5 font-semibold">Hủy</button>
              <button type="submit" class="bg-pine text-silk-light px-4 py-1.5 font-bold">Lưu phân quyền</button>
            </div>
          </form>
        `;
        openModal(`Phân quyền chi tiết: ${a.username} (${a.displayName})`, body);
        document.getElementById('adm-rbac-cancel')?.addEventListener('click', closeModal);
        document.getElementById('adm-rbac-apply-role')?.addEventListener('click', () => {
          const r = document.getElementById('adm-rbac-role').value;
          const set = new Set(ROLE_PERMS[r] || []);
          document.querySelectorAll('#adm-rbac-form input[name="perm"]').forEach(cb => { cb.checked = set.has(cb.value); });
        });
        document.getElementById('adm-rbac-supreme')?.addEventListener('click', () => {
          document.getElementById('adm-rbac-role').value = 'Siêu QTV';
          document.querySelectorAll('#adm-rbac-form input[name="perm"]').forEach(cb => { cb.checked = true; });
        });
        document.getElementById('adm-rbac-form')?.addEventListener('submit', async e => {
          e.preventDefault();
          const newRole = document.getElementById('adm-rbac-role').value;
          const checked = Array.from(document.querySelectorAll('#adm-rbac-form input[name="perm"]:checked')).map(cb => cb.value);
          const nextPerms = newRole === 'Siêu QTV' ? ALL_PERMISSIONS.map(p => p.id) : checked;
          if (!(await saveQtvRights(a.id, newRole, nextPerms))) return;
          a.role = newRole;
          a.permissions = nextPerms;
          addLog('Hệ thống', 'Cập nhật phân quyền', `${a.username} → ${newRole} (${a.permissions.length}/${ALL_PERMISSIONS.length} quyền)`);
          closeModal();
          showToast(`Đã lưu phân quyền cho ${a.username}.`);
          if (currentUser && currentUser.id === a.id) updateAuthUI();
          else renderAdmAccounts(el);
        });
      }));

      el.querySelectorAll('[data-acc-pass]').forEach(btn => btn.addEventListener('click', async () => {
        const a = state.accounts.find(x => x.id === btn.dataset.accPass);
        if (!a) return;
        showToast(`${a.username} đăng nhập bằng email và mật khẩu ở mục Tài khoản.`);
      }));

      const qtvUserId = (id) => String(id || '').startsWith('qtv_') ? String(id).slice(4) : '';
      const setQtvActive = async (id, enabled) => {
        if (!window.PHH_CLOUD) return false;
        const res = await window.PHH_CLOUD.admin.setActive(qtvUserId(id), enabled);
        if (!res.ok) showToast(adminError(res.reason));
        return res.ok;
      };
      const removeQtv = async (id) => {
        if (!window.PHH_CLOUD) return false;
        const res = await window.PHH_CLOUD.admin.remove(qtvUserId(id));
        if (!res.ok) showToast(adminError(res.reason));
        return res.ok;
      };
      el.querySelectorAll('[data-acc-toggle]').forEach(btn => btn.addEventListener('click', async () => {
        const a = state.accounts.find(x => x.id === btn.dataset.accToggle);
        if (!a) return;
        if (!(await setQtvActive(a.id, !a.active))) return;
        a.active = !a.active;
        addLog('Hệ thống', a.active ? 'Mở khóa QTV' : 'Khóa QTV', a.username);
        renderAdmAccounts(el);
      }));

      el.querySelectorAll('[data-acc-del]').forEach(btn => btn.addEventListener('click', async () => {
        const id = btn.dataset.accDel;
        if (!(await removeQtv(id))) return;
        state.accounts = state.accounts.filter(x => x.id !== id);
        addLog('Hệ thống', 'Xóa tài khoản QTV', id);
        renderAdmAccounts(el);
      }));

      el.querySelectorAll('[data-acc-supreme]').forEach(btn => btn.addEventListener('click', async () => {
        const a = state.accounts.find(x => x.id === btn.dataset.accSupreme);
        if (!a) return;
        if (!confirm(`Cấp toàn quyền tối cao (${ALL_PERMISSIONS.length}/${ALL_PERMISSIONS.length} quyền — Siêu QTV) cho tài khoản "${a.username}"?`)) return;
        if (!(await saveQtvRights(a.id, 'Siêu QTV', ALL_PERMISSIONS.map(p => p.id)))) return;
        a.role = 'Siêu QTV';
        a.active = true;
        a.permissions = ALL_PERMISSIONS.map(p => p.id);
        addLog('Hệ thống', 'Cấp toàn quyền tối cao', `${a.username} → Siêu QTV (${ALL_PERMISSIONS.length}/${ALL_PERMISSIONS.length})`);
        showToast(`Đã cấp toàn quyền tối cao cho ${a.username}.`);
        renderAdmAccounts(el);
      }));

      el.querySelectorAll('[data-plr-edit]').forEach(btn => btn.addEventListener('click', () => {
        const pa = playerAccList.find(x => x.id === btn.dataset.plrEdit);
        if (!pa) return;
        const ast = pa.assets || { hb: 0, hk: 0, phuBac: 0, cd: 0, stipendHB: 0, deeds: 0 };
        const prot = pa.protection || {};
        const guardFields = [['tvcn', 'TVCN'], ['bhdd', 'BHDD cơ bản'], ['tusi', 'Tử sĩ'], ['amve', 'Ám vệ'], ['thive', 'Thị vệ'], ['hove', 'Hộ vệ'], ['giadinh', 'Gia đinh'], ['tucve', 'Túc vệ']];
        const stipendRows = Object.values(BONG_LOC_FULL).flat().map(r => ({ label: [r[2], r[3], r[0]].filter(Boolean).join(' · '), pay: r[4] }));
        const body = `
          <form id="adm-plr-edit-form" class="space-y-3 text-xs">
            <div class="grid gap-2.5 sm:grid-cols-2">
              <div><label class="font-semibold text-ink-muted">Tên thân phận (OC)</label><input name="identity" value="${escapeHtml(pa.identity || '')}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Phe phái</label><input name="faction" value="${escapeHtml(pa.faction || '')}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Phẩm hàm / Chức vụ</label><input name="rank" value="${escapeHtml(pa.rank || '')}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Tuyến chơi</label>
                <select name="route" class="adm-input mt-1">
                  ${['Phổ thông','Chính tuyến','Thế gia','Hoàng thất','Hậu cung','Quan viên'].map(r => `<option value="${escapeHtml(r)}" ${(pa.route||'')===r?'selected':''}>${escapeHtml(r)}</option>`).join('')}
                </select>
              </div>
              <div class="sm:col-span-2"><label class="font-semibold text-ink-muted">Trạng thái hồ sơ</label><input name="profileStatus" value="${escapeHtml(pa.profileStatus || 'Đã duyệt')}" class="adm-input mt-1" /></div>
            </div>
            <div class="border-t border-ink/15 pt-2.5 grid gap-2.5 sm:grid-cols-3">
              <div><label class="font-semibold text-ink-muted">Hòa Bạc (HB)</label><input name="hb" type="number" value="${Number(ast.hb || 0)}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Hòa Kim (HK)</label><input name="hk" type="number" value="${Number(ast.hk || 0)}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Phù Bạc (PB)</label><input name="phuBac" type="number" value="${Number(ast.phuBac || 0)}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Công đức (CĐ)</label><input name="cd" type="number" value="${Number(ast.cd || 0)}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Bổng lộc / tuần (HK)</label><input name="stipendHK" type="number" min="0" value="${Number(ast.stipendHK || 0)}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Bổng lộc / tuần (HB)</label><input name="stipendHB" type="number" min="0" value="${Number(ast.stipendHB || 0)}" class="adm-input mt-1" /></div>
              <div><label class="font-semibold text-ink-muted">Khế ước / Lô đất</label><input name="deeds" type="number" value="${Number(ast.deeds || 0)}" class="adm-input mt-1" /></div>
            </div>
            <div><label class="font-semibold text-ink-muted" for="adm-plr-stipend">Điền bổng lộc theo bảng</label>
              <input id="adm-plr-stipend" list="adm-plr-stipend-list" placeholder="Gõ tước, chức hoặc phẩm vị..." class="adm-input mt-1" />
              <datalist id="adm-plr-stipend-list">${stipendRows.map(r => `<option value="${escapeHtml(r.label)}">${escapeHtml(r.pay)}</option>`).join('')}</datalist>
              <p class="mt-1 text-[11px] text-ink-muted">Bổng lộc tự vào ví mỗi 7 ngày, bắt đầu 22/1.</p></div>
            <div class="border-t border-ink/15 pt-2.5 grid gap-2.5 grid-cols-2 sm:grid-cols-4">
              ${guardFields.map(([k, label]) => `<div><label class="font-semibold text-ink-muted">${label}</label><input name="prot_${k}" type="number" min="0" step="any" value="${Number(prot[k] || 0)}" class="adm-input mt-1" /></div>`).join('')}
            </div>
            <div><label class="font-semibold text-ink-muted">Ghi chú lý do điều chỉnh QTV</label><input name="reason" placeholder="VD: QTV duyệt hồ sơ / điều chỉnh số dư" class="adm-input mt-1" /></div>
            <div class="flex justify-end gap-2 border-t border-ink/15 pt-3">
              <button type="button" id="adm-plr-cancel" class="border border-ink/25 px-3 py-1.5 font-semibold">Hủy</button>
              <button type="submit" class="bg-pine text-silk-light px-4 py-1.5 font-bold">Lưu cập nhật tối cao</button>
            </div>
          </form>
        `;
        openModal(`QTV chỉnh sửa tài khoản: ${pa.username}`, body);
        document.getElementById('adm-plr-cancel')?.addEventListener('click', closeModal);
        document.getElementById('adm-plr-stipend')?.addEventListener('change', e => {
          const row = stipendRows.find(r => r.label === e.target.value);
          if (!row) return;
          const form = e.target.form;
          const amount = unit => Number((row.pay.match(new RegExp('([\\d.]+)\\s*' + unit)) || ['', '0'])[1].replace(/\./g, '')) || 0;
          form.elements.stipendHB.value = amount('HB');
          form.elements.stipendHK.value = amount('HK');
        });
        document.getElementById('adm-plr-edit-form')?.addEventListener('submit', e => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const oldHB = Number(ast.hb || 0);
          pa.identity = String(fd.get('identity') || '').trim();
          pa.faction = String(fd.get('faction') || '').trim();
          pa.rank = String(fd.get('rank') || '').trim();
          pa.route = String(fd.get('route') || 'Phổ thông').trim();
          pa.profileStatus = String(fd.get('profileStatus') || 'Đã duyệt').trim();
          pa.protection = Object.assign({}, prot, Object.fromEntries(guardFields.map(([k]) => [k, Math.max(0, Number(fd.get('prot_' + k)) || 0)])));
          pa.assets = {
            ...ast,
            stipendHK: Number(fd.get('stipendHK')) || 0,
            hb: Number(fd.get('hb')) || 0,
            hk: Number(fd.get('hk')) || 0,
            phuBac: Number(fd.get('phuBac')) || 0,
            cd: Number(fd.get('cd')) || 0,
            stipendHB: Number(fd.get('stipendHB')) || 0,
            deeds: Number(fd.get('deeds')) || 0
          };
          const reason = String(fd.get('reason') || 'Điều chỉnh toàn quyền bởi QTV').trim();
          if (!Array.isArray(pa.transactions)) pa.transactions = [];
          pa.transactions.unshift({ id: 'ptx_' + Date.now(), time: nowStr(), currency: 'HB', amount: pa.assets.hb - oldHB, category: 'Điều chỉnh QTV', reason, note: `Bởi ${currentUser ? currentUser.username : 'QTV'}` });
          savePlayerAccList(playerAccList);
          addLog('Nhân sự', 'Sửa tài khoản người chơi', `${pa.username} (${reason})`);
          closeModal();
          showToast(`Đã cập nhật tài khoản người chơi ${pa.username}.`);
          renderAdmAccounts(el);
        });
      }));

      el.querySelectorAll('[data-plr-mv-tokens]').forEach(btn => btn.addEventListener('click', async () => {
        const pa = playerAccList.find(x => x.id === btn.dataset.plrMvTokens);
        if (!pa || !window.PHH_CLOUD) return;
        const current = await window.PHH_CLOUD.matvong.adminGetTokens(pa.id);
        if (current === null) return;
        const raw = prompt(`Số lệnh Mật Vọng cho ${pa.username} (0–999):`, String(current));
        if (raw === null) return;
        const tokens = Number(raw);
        if (!Number.isInteger(tokens) || tokens < 0 || tokens > 999) {
          showToast('Số lệnh phải là số nguyên từ 0 đến 999.');
          return;
        }
        const saved = await window.PHH_CLOUD.matvong.adminSetTokens(pa.id, tokens);
        if (saved === null) return;
        showToast(`Đã cập nhật ${saved} lệnh Mật Vọng cho ${pa.username}.`);
        renderAdmAccounts(el);
      }));

      el.querySelectorAll('[data-plr-view]').forEach(btn => btn.addEventListener('click', () => {
        const pa = playerAccList.find(x => x.id === btn.dataset.plrView);
        if (!pa) return;
        try { localStorage.setItem('phh_player_session_v1', pa.id); } catch (e) {}
        addLog('Nhân sự', 'QTV vào xem tài khoản người chơi', pa.username);
        showToast(`Đã chuyển phiên người chơi sang ${pa.username}. Mở mục Tài khoản để kiểm tra.`);
      }));

      el.querySelectorAll('[data-plr-pass]').forEach(btn => btn.addEventListener('click', () => {
        const pa = playerAccList.find(x => x.id === btn.dataset.plrPass);
        if (!pa) return;
        showToast(`${pa.username} đăng nhập bằng email và mật khẩu ở mục Tài khoản.`);
      }));

      el.querySelectorAll('[data-plr-approve]').forEach(btn => btn.addEventListener('click', () => {
        const pa = playerAccList.find(x => x.id === btn.dataset.plrApprove);
        if (!pa) return;
        const canQuests = hasPerm('quests:manage');
        openModal(`Duyệt hồ sơ: ${pa.identity || pa.username}`, `
          <form id="adm-approve-form" class="space-y-4 text-xs">
            <p class="leading-6">Duyệt <strong>@${escapeHtml(pa.username)}</strong> tham gia án. Nhiệm vụ chính đang bật "tự giao" sẽ hiện ngay khi OC mở web.</p>
            ${canQuests ? `
            <label class="flex items-start gap-2.5 border border-ink/15 bg-[#faf6ee] p-3 cursor-pointer">
              <input type="checkbox" name="hint" class="mt-0.5" />
              <span class="leading-5"><strong>Gửi thông báo / Giao Hint ẩn (Random)</strong><br />Rút ngẫu nhiên một hint chưa ai giữ trong kho để gửi cho OC này.</span>
            </label>` : ''}
            <div class="flex justify-end gap-2 border-t border-ink/15 pt-3">
              <button type="button" id="adm-approve-cancel" class="border border-ink/25 px-3 py-1.5 font-semibold">Hủy</button>
              <button type="submit" class="bg-pine text-silk-light px-4 py-1.5 font-bold">Duyệt hồ sơ</button>
            </div>
          </form>`);
        document.getElementById('adm-approve-cancel')?.addEventListener('click', closeModal);
        document.getElementById('adm-approve-form')?.addEventListener('submit', async (e) => {
          e.preventDefault();
          const withHint = Boolean(e.target.elements.namedItem('hint')?.checked);
          closeModal();
          pa.approved = true;
          pa.profileStatus = 'Đã duyệt hồ sơ';
          savePlayerAccList(playerAccList);
          addLog('Nhân sự', 'Duyệt tài khoản người chơi', pa.username);
          renderAdmTab('accounts');
          const res = await window.PHH_CLOUD.quests.admin.afterApprove(pa.id, withHint);
          if (!res.ok) return showToast(res.message);
          if (res.hint === 'sent') addLog('Nhiệm vụ', 'Giao hint ẩn ngẫu nhiên', pa.username);
          showToast(res.hint === 'sent' ? `Đã duyệt ${pa.username} và gửi một hint ẩn.`
            : res.hint === 'none' ? `Đã duyệt ${pa.username}. Kho hint không còn hint trống để gửi.`
            : `Đã duyệt tài khoản ${pa.username}.`);
          window.PHH_REFRESH_QUEST_ADMIN?.();
        });
      }));

      el.querySelectorAll('[data-plr-toggle]').forEach(btn => btn.addEventListener('click', () => {
        const pa = playerAccList.find(x => x.id === btn.dataset.plrToggle);
        if (!pa) return;
        pa.suspended = !pa.suspended;
        savePlayerAccList(playerAccList);
        addLog('Nhân sự', pa.suspended ? 'Tạm khóa người chơi' : 'Mở khóa người chơi', pa.username);
        renderAdmAccounts(el);
      }));

      el.querySelectorAll('[data-plr-del]').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.plrDel;
        const pa = playerAccList.find(x => x.id === id);
        if (!pa || !confirm(`Xóa vĩnh viễn tài khoản người chơi "${pa.username}"?`)) return;
        const next = playerAccList.filter(x => x.id !== id);
        savePlayerAccList(next);
        try { if (localStorage.getItem('phh_player_session_v1') === id) localStorage.removeItem('phh_player_session_v1'); } catch (e) {}
        addLog('Nhân sự', 'Xóa tài khoản người chơi', pa.username);
        showToast(`Đã xóa tài khoản ${pa.username}.`);
        renderAdmAccounts(el);
      }));

    }

    // ==================== 6. NHẬT KÝ KIỂM TOÁN ====================
    let admLogMod = '';
    function renderAdmLogs(el) {
      if (!hasPerm('system:logs')) return renderLocked(el, 'Nhật ký kiểm toán', ['system:logs']);
      const mods = Array.from(new Set(state.logs.map(l => l.module))).sort();
      const filtered = admLogMod ? state.logs.filter(l => l.module === admLogMod) : state.logs;
      el.innerHTML = `
        <div class="paper-card p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3">
            <h3 class="font-serif-title text-lg font-bold text-ink">Nhật ký kiểm toán (${filtered.length}/${state.logs.length})</h3>
            <div class="flex flex-wrap items-center gap-2">
              <select id="adm-log-filter" class="adm-input w-auto text-xs py-1">
                <option value="">Tất cả phân hệ</option>
                ${mods.map(m => `<option value="${escapeHtml(m)}" ${admLogMod===m?'selected':''}>${escapeHtml(m)}</option>`).join('')}
              </select>
              ${hasPerm('system:backup') ? `<button type="button" id="adm-clear-logs-btn" class="border border-seal/40 px-3 py-1 text-xs text-seal hover:bg-seal hover:text-silk-light transition">Xóa toàn bộ nhật ký</button>` : ''}
            </div>
          </div>
          <div class="overflow-x-auto max-h-[520px] overflow-y-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead class="bg-paper text-ink-muted sticky top-0">
                <tr><th class="px-2.5 py-2 border-b border-ink/15">Thời gian</th><th class="px-2.5 py-2 border-b border-ink/15">Tài khoản</th><th class="px-2.5 py-2 border-b border-ink/15">Phân hệ</th><th class="px-2.5 py-2 border-b border-ink/15">Thao tác</th><th class="px-2.5 py-2 border-b border-ink/15">Chi tiết</th></tr>
              </thead>
              <tbody class="divide-y divide-ink/10">
                ${filtered.length === 0 ? '<tr><td colspan="5" class="px-2.5 py-4 text-ink-muted">Chưa có bản ghi phù hợp.</td></tr>' : filtered.map(l => `
                  <tr>
                    <td class="px-2.5 py-1.5 whitespace-nowrap text-[11px] text-ink-muted">${escapeHtml(l.time)}</td>
                    <td class="px-2.5 py-1.5 font-semibold">${escapeHtml(l.user)}</td>
                    <td class="px-2.5 py-1.5">${escapeHtml(l.module)}</td>
                    <td class="px-2.5 py-1.5 font-medium">${escapeHtml(l.action)}</td>
                    <td class="px-2.5 py-1.5 text-ink/80">${escapeHtml(l.detail)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      document.getElementById('adm-log-filter')?.addEventListener('change', e => { admLogMod = e.target.value; renderAdmLogs(el); });
      document.getElementById('adm-clear-logs-btn')?.addEventListener('click', () => {
        if (!confirm('Xóa toàn bộ nhật ký kiểm toán?')) return;
        state.logs = [];
        saveState();
        renderAdmLogs(el);
      });
    }

    // ==================== BOOTSTRAP ====================
    async function initAdmin() {
      loadState();
      syncMatVongLive();

      // Restore session if active
      try {
        const sid = sessionStorage.getItem(ADM_SESSION_KEY) || localStorage.getItem(ADM_SESSION_KEY);
        if (sid) {
          const found = state.accounts.find(a => a.id === sid && a.active);
          if (found) currentUser = found;
        }
      } catch (e) {}

      // Expose unified admin auth bridge for the single login portal (#tab-account)
      window.PHH_ADMIN_AUTH = {
        getCurrent: () => currentUser,
        isLoggedIn: () => !!currentUser,
        // Admins sign in with their own account; the admin role is checked on the server.
        async tryLogin() {
          return { ok: false, reason: 'not_found' };
        },
        logout(redirectToLogin) {
          addLog('Hệ thống', 'Đăng xuất QTV', currentUser ? currentUser.username : '');
          if (window.PHH_CLOUD && window.PHH_CLOUD.user) {
            // Signing out reloads the page so no admin data stays in this browser.
            window.PHH_CLOUD.signOut();
            return;
          }
          currentUser = null;
          try { sessionStorage.removeItem(ADM_SESSION_KEY); localStorage.removeItem(ADM_SESSION_KEY); } catch (ex) {}
          updateAuthUI();
          if (window.PHH_REFRESH_SECRET_UI) window.PHH_REFRESH_SECRET_UI();
          if (window.PHH_SYNC_ACCOUNT_NAV) window.PHH_SYNC_ACCOUNT_NAV();
          showToast('Đã đăng xuất khỏi tài khoản QTV.');
          if (redirectToLogin && typeof window.PHH_OPEN_UNIFIED_LOGIN === 'function') {
            window.PHH_OPEN_UNIFIED_LOGIN();
          }
        }
      };

      // Bind redirect button inside #adm-login-gate
      document.getElementById('adm-go-unified-login')?.addEventListener('click', () => {
        if (typeof window.PHH_OPEN_UNIFIED_LOGIN === 'function') window.PHH_OPEN_UNIFIED_LOGIN();
        else if (typeof switchTab === 'function') switchTab('account');
      });

      document.getElementById('adm-logout-btn')?.addEventListener('click', () => {
        window.PHH_ADMIN_AUTH.logout(true);
      });

      document.getElementById('adm-export-btn')?.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'phh_admin_backup.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        addLog('Hệ thống', 'Sao lưu JSON', 'Xuất tệp phh_admin_backup.json');
        showToast('Đã tải xuống bản sao lưu JSON.');
      });

      document.getElementById('adm-import-input')?.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!parsed || !Array.isArray(parsed.accounts)) throw new Error('Sai cấu trúc');
            state = Object.assign(defaultState(), parsed, { accounts: state.accounts });
            saveState();
            syncMatVongLive();
            addLog('Hệ thống', 'Nhập JSON', file.name);
            showToast('Đã phục hồi dữ liệu quản trị từ JSON.');
            renderAdmTab(activeAdmSub);
          } catch (ex) {
            alert('Tệp JSON không hợp lệ hoặc bị hỏng.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });

      document.querySelectorAll('#adm-subnav .adm-pill').forEach(btn => {
        btn.addEventListener('click', () => renderAdmTab(btn.dataset.admSub));
      });

      document.getElementById('adm-modal-close')?.addEventListener('click', closeModal);
      document.getElementById('adm-modal')?.addEventListener('click', (e) => {
        if (e.target.id === 'adm-modal') closeModal();
      });

      updateAuthUI();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAdmin);
    } else {
      initAdmin();
    }
  })();
