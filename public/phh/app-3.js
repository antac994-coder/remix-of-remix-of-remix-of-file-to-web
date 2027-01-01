  (function () {
    const ACC_STORE_KEY = 'phh_player_accounts_v1';
    const ACC_SESSION_KEY = 'phh_player_session_v1';
    const ADM_STORE_KEY_REF = 'phh_admin_state_v1';

    const FACTIONS = ['Hậu cung', 'Quan lại', 'Hoàng thất', 'Bách tính'];
    const ROUTES = ['Chính tuyến', 'Phổ thông'];

    const FACTION_SEAL = {
      'Hậu cung': { cjk: '宮', bg: '#5a2220', sub: 'Nội viện / Tẩm cung' },
      'Quan lại': { cjk: '官', bg: '#1e3e33', sub: 'Phủ đệ / Tư trạch' },
      'Hoàng thất': { cjk: '皇', bg: '#5c4319', sub: 'Vương phủ / Tông thất' },
      'Bách tính': { cjk: '民', bg: '#2d3f39', sub: 'Tiểu viện Trường An' }
    };

    const DEFAULT_OFFERINGS = [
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

    function getOfferingCatalog() {
      if (typeof HUONG_HOA_ITEMS !== 'undefined' && Array.isArray(HUONG_HOA_ITEMS) && HUONG_HOA_ITEMS.length) {
        return HUONG_HOA_ITEMS;
      }
      return DEFAULT_OFFERINGS;
    }

    const NOINGU_ZONES = [
      { id: 'chinh_sanh', name: 'Chính sảnh', cjk: '正廳', hint: 'Tiếp khách, treo hoành phi & bình phong' },
      { id: 'thu_phong', name: 'Thư phòng', cjk: '書房', hint: 'Án thư, giá sách, văn phòng tứ bảo' },
      { id: 'tam_phong', name: 'Tẩm phòng', cjk: '寢房', hint: 'Sập gỗ, rèm trướng, hương lô' },
      { id: 'tra_that', name: 'Trà thất', cjk: '茶室', hint: 'Bàn trà, ấm tử sa, góc đàm đạo' },
      { id: 'hoa_vien', name: 'Hoa viên', cjk: '花園', hint: 'Cây cảnh, hòn non bộ, hồ cá nhỏ' },
      { id: 'kho_bau', name: 'Kho báu & Tráp vật', cjk: '庫房', hint: 'Kệ trưng bảo vật, địa bạ, lễ phẩm' }
    ];

    function nowVN() {
      const d = new Date();
      return d.toLocaleString('vi-VN', { hour12: false });
    }

    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function fmtNum(n) {
      return Number(n || 0).toLocaleString('vi-VN');
    }

    function toast(msg) {
      if (typeof showToast === 'function') {
        showToast(msg);
      } else {
        alert(msg);
      }
    }

    function simpleHash(str) {
      let h = 2166136261;
      const s = String(str || '');
      for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return (h >>> 0).toString(16);
    }

    function makeDefaultNoiNgu(faction) {
      const meta = FACTION_SEAL[faction] || FACTION_SEAL['Bách tính'];
      const rooms = {};
      NOINGU_ZONES.forEach(z => {
        rooms[z.id] = { theme: 'Mộc mạc cổ phong', note: '' };
      });
      return {
        estateName: meta.sub + ' (Chưa đặt tên)',
        stylePreset: 'Tùng Lâm Tĩnh Nhã',
        rooms: rooms,
        importedData: null,
        updatedAt: nowVN()
      };
    }

    function normalizeFacebookUrl(raw) {
      let s = String(raw || '').trim();
      if (!s) return '';
      if (!/^https?:\/\//i.test(s)) {
        if (/^(www\.|m\.|mbasic\.|web\.)?(facebook\.com|fb\.com|fb\.me)(\/|$)/i.test(s)) {
          s = 'https://' + s;
        } else {
          return null;
        }
      }
      try {
        const u = new URL(s);
        if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
        const host = u.hostname.toLowerCase();
        const isFb = host === 'facebook.com' || host.endsWith('.facebook.com') || host === 'fb.com' || host.endsWith('.fb.com') || host === 'fb.me' || host.endsWith('.fb.me');
        if (!isFb) return null;
        return u.href;
      } catch (e) {
        return null;
      }
    }

    const TCL_CATALOG = [
      { key: 'tusi',    name: 'Tử sĩ',    type: 'BHCN', pts: 20,  hk: 65, hb: 1000, note: 'Không giới hạn mang ra ngoài (trừ Hoàng cung). Khóa chuyển giao.' },
      { key: 'amve',    name: 'Ám vệ',    type: 'BHCN', pts: 12,  hk: 40, hb: 500,  note: 'Có thể giao nhiệm vụ bảo vệ người khác và điều tra tin tức.' },
      { key: 'thive',   name: 'Thị vệ',   type: 'BHCN', pts: 8,   hk: 15, hb: 400,  note: 'Giới hạn số lượng khi mang ra ngoài tùy thân phận.' },
      { key: 'hove',    name: 'Hộ vệ',    type: 'BHDD', pts: 5,   hk: 10, hb: 250,  note: 'Tính vào điểm BHDD phủ trạch khi nhân vật ở tại địa điểm.' },
      { key: 'giadinh', name: 'Gia đinh', type: 'BHDD', pts: 3,   hk: 5,  hb: 200,  note: 'Tính vào điểm BHDD phủ trạch. Không thể điều sang nơi khác.' },
      { key: 'tucve',   name: 'Túc vệ',   type: 'BHDD', pts: 0.2, hk: 0,  hb: 0,    note: 'Triều đình ban theo tước vị, không mua lẻ bằng tiền.' }
    ];

    function defaultProtection() {
      return {
        tvcn: 0,
        bhdd: 0,
        targets: 1,
        locationNote: '',
        tusi: 0,
        amve: 0,
        thive: 0,
        hove: 0,
        giadinh: 0,
        tucve: 0,
        orders: []
      };
    }

    function ensureProtection(acc) {
      if (!acc.protection || typeof acc.protection !== 'object') {
        acc.protection = defaultProtection();
      }
      const p = acc.protection;
      p.tvcn = Number(p.tvcn) || 0;
      p.bhdd = Number(p.bhdd) || 0;
      p.targets = Number(p.targets) === 2 ? 2 : 1;
      p.locationNote = String(p.locationNote || '');
      p.tusi = Math.max(0, Number(p.tusi) || 0);
      p.amve = Math.max(0, Number(p.amve) || 0);
      p.thive = Math.max(0, Number(p.thive) || 0);
      p.hove = Math.max(0, Number(p.hove) || 0);
      p.giadinh = Math.max(0, Number(p.giadinh) || 0);
      p.tucve = Math.max(0, Number(p.tucve) || 0);
      if (!Array.isArray(p.orders)) p.orders = [];
      return p;
    }

    function fmtScore(n) {
      const v = Math.round((Number(n) || 0) * 10) / 10;
      return Number.isInteger(v) ? String(v) : v.toFixed(1).replace('.', ',');
    }

    function calcProtection(p) {
      const bhcnForce = p.tusi * 20 + p.amve * 12 + p.thive * 8;
      const bhddForce = Math.round((p.hove * 5 + p.giadinh * 3 + p.tucve * 0.2) * 10) / 10;
      const totalBhdd = Math.round((p.bhdd + bhddForce) * 10) / 10;
      const effectiveBhdd = Math.round((totalBhdd / (p.targets === 2 ? 2 : 1)) * 10) / 10;
      const totalDBH = Math.round((p.tvcn + bhcnForce + effectiveBhdd) * 10) / 10;
      const totalUnits = p.tusi + p.amve + p.thive + p.hove + p.giadinh + p.tucve;
      return { bhcnForce, bhddForce, totalBhdd, effectiveBhdd, totalDBH, totalUnits };
    }

    function readAdminSyncProtection(identity) {
      if (!identity) return null;
      try {
        const raw = localStorage.getItem(ADM_STORE_KEY_REF);
        if (!raw) return null;
        const adm = JSON.parse(raw);
        const list = Array.isArray(adm.mtadProfiles) ? adm.mtadProfiles : [];
        const key = identity.trim().toLowerCase();
        return list.find(mp => String(mp.name || '').trim().toLowerCase() === key)
          || list.find(mp => String(mp.name || '').toLowerCase().includes(key))
          || null;
      } catch (e) { return null; }
    }

    function makeDemoAccount() {
      return {
        id: 'plr_demo',
        username: 'khach_phh',
        passHash: simpleHash('123456'),
        identity: 'Thẩm Thanh Lan',
        quote: 'Giữa chốn thâm cung gió nổi, giữ một tấc tâm thanh tịnh còn quý hơn vàng ròng.',
        rank: 'Tần · Tòng Tam phẩm',
        route: 'Chính tuyến',
        faction: 'Hậu cung',
        facebookUrl: '',
        avatarData: '',
        avatarPreset: 'Hậu cung',
        agreedRules: true,
        agreedAt: 'Mẫu xem thử',
        profileStatus: 'Hồ sơ mẫu (xem trước)',
        createdAt: nowVN(),
        assets: { hb: 1200, hk: 25, phuBac: 150, cd: 120, stipendHB: 300, deeds: 1 },
        transactions: [
          { id: 'ptx_1', time: nowVN(), currency: 'HB', amount: 300, category: 'Bổng lộc', reason: 'Phát bổng lộc kỳ mẫu', note: '' },
          { id: 'ptx_2', time: nowVN(), currency: 'HK', amount: 25, category: 'Thưởng nhiệm vụ', reason: 'Hoàn thành suy luận đầu tiên', note: '' },
          { id: 'ptx_3', time: nowVN(), currency: 'Phủ Bạc', amount: 150, category: 'Chuyển đổi Phủ Bạc', reason: 'Đổi 1 chiều từ Hòa Bạc (tiền giả tuần 2, dùng đánh bạc/sự kiện nhỏ lẻ)', note: '' },
          { id: 'ptx_4', time: nowVN(), currency: 'HB', amount: -35, category: 'Mua lễ vật Chính Giác', reason: 'Mua Hương trầm (x1) & Thư pháp (x1) vào Tráp Lễ', note: '' },
          { id: 'ptx_5', time: nowVN(), currency: 'CĐ', amount: 120, category: 'Dâng lễ Chính Giác', reason: 'Tích lũy công đức các lễ trước', note: '' }
        ],
        trapLe: [
          { name: 'Hương trầm', grp: 'Dâng hương', cd: 1, hb: 10, qty: 2 },
          { name: 'Đăng sen', grp: 'Dâng đèn', cd: 2, hb: 16, qty: 1 },
          { name: 'Mâm quả thanh đạm', grp: 'Cúng chay', cd: 5, hb: 35, qty: 1 },
          { name: 'Thư pháp', grp: 'Phẩm vật', cd: 4, hb: 25, qty: 1 }
        ],
        quests: [
          { id: 'pq_1', title: 'Quý nhân tương trợ I', type: 'Cơ duyên kỳ ngộ', giver: 'QTV NV', reward: '1 lượt quay + 50 HB', status: 'Đang thực hiện', note: 'Gặp gỡ nhân vật dẫn truyện tại Ngự Hoa Viên.' },
          { id: 'pq_2', title: 'Dâng lễ cầu an đầu tuần', type: 'Chính Giác Cung', giver: 'Cung Vụ Viện', reward: 'Tối đa 100 CĐ/lễ', status: 'Chờ nghiệm thu', note: 'Nhớ nộp minh chứng đóng top.' },
          { id: 'pq_3', title: 'Ghi chép sổ bổng lộc', type: 'Hậu cần', giver: 'Hộ Bộ', reward: '10 HK', status: 'Hoàn tất', note: 'Đã đối chiếu kỳ trước.' }
        ],
        noiNgu: makeDefaultNoiNgu('Hậu cung'),
        protection: {
          tvcn: 12,
          bhdd: 0,
          targets: 1,
          locationNote: 'Nội đình (mẫu xem trước)',
          tusi: 0,
          amve: 1,
          thive: 2,
          hove: 1,
          giadinh: 2,
          tucve: 0,
          orders: [
            { id: 'tcl_demo_1', time: nowVN(), unitKey: 'amve', unitName: 'Ám vệ', qty: 1, hk: 40, hb: 500, payMode: 'self', status: 'Đã thanh toán', note: 'Thuê bảo hộ cá nhân mẫu' }
          ]
        }
      };
    }

    let accounts = [];
    let currentId = null;
    let authMode = 'login'; // 'login' | 'register'
    let activeSub = 'profile'; // 'profile' | 'assets' | 'defense' | 'traple' | 'quests' | 'noingu'
    let regAvatarData = '';
    let regAvatarPreset = 'Hậu cung';
    let selectedZone = 'chinh_sanh';
    let txFilterCurrency = 'ALL';
    let txSearch = '';
    let questFilterStatus = 'ALL';

    // Fills in the parts of a profile that a freshly registered cloud account does not have yet.
    function hydrateAccount(a) {
      if (!a || typeof a !== 'object') return;
      a.identity = a.identity || a.username || 'Vô danh';
      a.quote = a.quote || '';
      a.rank = a.rank || '';
      a.route = a.route || 'Phổ thông';
      a.faction = a.faction || 'Bách tính';
      a.facebookUrl = a.facebookUrl || '';
      a.avatarData = a.avatarData || '';
      a.avatarPreset = a.avatarPreset || a.faction;
      if (a.agreedRules === undefined) a.agreedRules = true;
      a.agreedAt = a.agreedAt || nowVN();
      a.profileStatus = a.profileStatus || 'Đã gửi hồ sơ · Chờ duyệt';
      a.createdAt = a.createdAt || nowVN();
      if (!a.assets || typeof a.assets !== 'object') a.assets = { hb: 0, hk: 0, phuBac: 0, cd: 0, stipendHB: 0, deeds: 0 };
      if (!Array.isArray(a.transactions)) {
        a.transactions = [
          { id: 'ptx_' + Date.now(), time: nowVN(), currency: 'HB', amount: 0, category: 'Khởi tạo hồ sơ', reason: 'Đã đồng ý quy định Phủ Hách Hòa & tạo tài khoản thành công', note: '' }
        ];
      }
      if (!Array.isArray(a.trapLe)) a.trapLe = [];
      if (!Array.isArray(a.quests)) a.quests = [];
      if (!a.noiNgu || typeof a.noiNgu !== 'object') a.noiNgu = makeDefaultNoiNgu(a.faction);
      if (!a.protection || typeof a.protection !== 'object') a.protection = defaultProtection();
    }

    function loadStore() {
      let raw = null;
      try {
        raw = localStorage.getItem(ACC_STORE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) accounts = parsed;
        }
      } catch (e) { accounts = []; }
      try {
        currentId = localStorage.getItem(ACC_SESSION_KEY) || null;
      } catch (e) { currentId = null; }
      if (currentId && !accounts.find(a => a.id === currentId)) {
        currentId = null;
      }
      accounts.forEach(hydrateAccount);
      if (cloudUser() && raw && JSON.stringify(accounts) !== raw) saveStore();
    }

    function cloudApi() {
      return window.PHH_CLOUD || null;
    }

    function cloudUser() {
      const api = cloudApi();
      return api ? api.user : null;
    }

    // True when this account's money lives on the server and only the server may change it.
    function isServerWallet(acc) {
      const u = cloudUser();
      return Boolean(u && acc && acc.id === u.id);
    }

    function canEditOwnLedger(acc) {
      const api = cloudApi();
      return !isServerWallet(acc) || Boolean(api && api.can('players:manage'));
    }

    const BANK_ERRORS = {
      insufficient_funds: 'Không đủ số dư để thực hiện.',
      not_allowed: 'Tài khoản này không được phép thực hiện thao tác.',
      unknown_item: 'Lễ vật này không có trong bảng giá.',
      item_not_in_bag: 'Lễ vật này không còn trong Tráp Lễ.',
      bad_amount: 'Số lượng không hợp lệ.',
      unknown_recipient: 'Không tìm thấy người nhận. Hãy kiểm tra tên đăng nhập.',
      sell_quota: 'Đã chạm mức bán lại tối đa 5.000 HB trong tuần.',
      rite_quota: 'Bạn đã dâng đủ 2 lễ trong tuần này.',
      rite_full: 'Lễ hôm nay sẽ vượt 100 Công Đức. Hãy chọn lễ vật ít Công Đức hơn.',
      rite_locked: 'QTV chưa mở khóa dâng lễ trên web cho bạn. Hãy liên hệ QTV Chính Giác Cung.',
      clan_not_found: 'Bạn chưa thuộc gia tộc nào.',
      clan_locked: 'Công quỹ gia tộc đang bị khóa.',
      too_many_pending: 'Bạn đang có quá nhiều đề nghị chờ duyệt.'
    };

    function bankErrorText(reason) {
      return BANK_ERRORS[reason] || 'Máy chủ chưa xử lý được thao tác. Hãy thử lại.';
    }

    let bankBusy = false;
    function serverOffering(action, name, okMsg) {
      runBank(() => cloudApi().bank.offering(action, name), okMsg);
    }

    function runBank(call, okMsg) {
      if (bankBusy) return;
      bankBusy = true;
      call().then(res => {
        bankBusy = false;
        toast(res.ok ? okMsg : bankErrorText(res.reason));
      }).catch(() => {
        bankBusy = false;
        toast(bankErrorText('failed'));
      });
    }

    function showLoginError(root, msg) {
      const errEl = root.querySelector('#acc-login-err');
      if (errEl) { errEl.textContent = msg; errEl.classList.remove('hidden'); }
      toast(msg);
    }

    function saveStore() {
      try {
        localStorage.setItem(ACC_STORE_KEY, JSON.stringify(accounts));
        if (currentId) localStorage.setItem(ACC_SESSION_KEY, currentId);
        else localStorage.removeItem(ACC_SESSION_KEY);
      } catch (e) {
        toast('Bộ nhớ trình duyệt đầy, hãy dùng ảnh đại diện nhỏ hơn.');
      }
    }

    function getCurrent() {
      return accounts.find(a => a.id === currentId) || null;
    }

    function readAdminSyncQuests(identity) {
      if (!identity) return [];
      try {
        const raw = localStorage.getItem(ADM_STORE_KEY_REF);
        if (!raw) return [];
        const adm = JSON.parse(raw);
        const list = Array.isArray(adm.cgcQuests) ? adm.cgcQuests : [];
        const key = identity.trim().toLowerCase();
        return list.filter(q => String(q.ocName || '').toLowerCase().includes(key));
      } catch (e) { return []; }
    }

    function compressImageFile(file, cb) {
      if (!file || !file.type.startsWith('image/')) {
        toast('Vui lòng chọn tệp hình ảnh hợp lệ (JPG, PNG, WebP).');
        return;
      }
      const reader = new FileReader();
      reader.onload = function (ev) {
        const img = new Image();
        img.onload = function () {
          const MAX = 320;
          let w = img.width, h = img.height;
          if (w > h && w > MAX) { h = Math.round(h * MAX / w); w = MAX; }
          else if (h >= w && h > MAX) { w = Math.round(w * MAX / h); h = MAX; }
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          cb(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = function () { toast('Không thể đọc tệp ảnh này.'); };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }

    function renderAvatarInner(acc, sizeClass) {
      const sz = sizeClass || 'w-24 h-24 sm:w-28 sm:h-28';
      if (acc.avatarData) {
        return `<div class="acc-avatar-frame ${sz} rounded-lg shrink-0">
          <img src="${esc(acc.avatarData)}" alt="${esc(acc.identity)}" class="w-full h-full object-cover" />
        </div>`;
      }
      const meta = FACTION_SEAL[acc.avatarPreset || acc.faction] || FACTION_SEAL['Bách tính'];
      return `<div class="acc-avatar-frame ${sz} rounded-lg shrink-0 flex flex-col items-center justify-center" style="background:${meta.bg}">
        <span class="font-cjk text-4xl font-bold text-silk-light leading-none">${meta.cjk}</span>
        <span class="mt-1 text-[10px] uppercase tracking-wide text-silk-light">${esc(acc.faction || 'PHH')}</span>
      </div>`;
    }

    function updateNavIndicator() {
      const btn = document.getElementById('nav-account-btn');
      if (!btn) return;
      const cur = getCurrent();
      const qtv = window.PHH_ADMIN_AUTH ? window.PHH_ADMIN_AUTH.getCurrent() : null;
      if (qtv) {
        btn.textContent = `QTV · ${qtv.username}`;
      } else if (cur) {
        const shortName = cur.identity.split(/\s+/).slice(-2).join(' ');
        btn.textContent = `Tài khoản · ${shortName}`;
      } else {
        btn.textContent = 'Tài khoản';
      }
    }

    function renderQtvStatusBanner() {
      const qtv = window.PHH_ADMIN_AUTH ? window.PHH_ADMIN_AUTH.getCurrent() : null;
      if (!qtv) return '';
      return `
        <div class="rounded border border-silk-gold/50 bg-[#10241d]/90 px-4 py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div class="text-xs text-ink-mist">
            <span class="inline-block border border-silk-gold/50 bg-seal/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-silk-light mr-2">QTV</span>
            Đang đăng nhập Quản trị viên: <strong class="text-silk-light">${esc(qtv.displayName)}</strong> (<code class="text-silk-gold">${esc(qtv.username)}</code> · ${esc(qtv.role)})
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" id="acc-qtv-go-admin" class="border border-silk-gold bg-silk-gold px-3 py-1.5 text-[11px] font-bold text-pine-deep hover:bg-silk-light transition">Vào Trang Quản Trị</button>
            <button type="button" id="acc-qtv-logout" class="border border-seal/70 bg-seal/85 px-3 py-1.5 text-[11px] font-semibold text-silk-light hover:bg-seal transition">Đăng xuất QTV</button>
          </div>
        </div>
      `;
    }

    function bindQtvBannerActions(root) {
      root.querySelector('#acc-qtv-go-admin')?.addEventListener('click', () => {
        if (typeof switchTab === 'function') switchTab('admin');
      });
      root.querySelector('#acc-qtv-logout')?.addEventListener('click', () => {
        if (window.PHH_ADMIN_AUTH) window.PHH_ADMIN_AUTH.logout(false);
        render();
      });
    }

    function renderHeaderActions() {
      const box = document.getElementById('acc-header-actions');
      if (!box) return;
      const cur = getCurrent();
      if (!cur && cloudApi() && cloudApi().pending) {
        box.innerHTML = `
          <button type="button" id="acc-pending-logout" class="border border-seal/70 bg-seal/85 px-3 py-1.5 text-xs font-semibold text-silk-light hover:bg-seal">Đăng xuất</button>
        `;
        box.querySelector('#acc-pending-logout')?.addEventListener('click', () => { cloudApi().signOut(); });
        return;
      }
      if (!cur) {
        box.innerHTML = `
          <button type="button" id="acc-switch-login" class="acc-pill ${authMode==='login'?'active':''}">Đăng nhập</button>
          <button type="button" id="acc-switch-register" class="acc-pill ${authMode==='register'?'active':''}">Đăng ký hồ sơ</button>
        `;
        box.querySelector('#acc-switch-login')?.addEventListener('click', () => { authMode = 'login'; render(); });
        box.querySelector('#acc-switch-register')?.addEventListener('click', () => { authMode = 'register'; render(); });
      } else {
        box.innerHTML = `
          ${cloudApi() && cloudApi().user ? '<button type="button" id="acc-manage-btn" class="border border-silk-gold/40 bg-pine-mid/75 px-3 py-1.5 text-xs font-medium text-silk-light hover:border-silk-gold">Đổi mật khẩu</button>' : ''}
          <button type="button" id="acc-logout-btn" class="border border-seal/70 bg-seal/85 px-3 py-1.5 text-xs font-semibold text-silk-light hover:bg-seal">Đăng xuất</button>
        `;
        box.querySelector('#acc-manage-btn')?.addEventListener('click', openPasswordDialog);
        box.querySelector('#acc-logout-btn')?.addEventListener('click', () => {
          if (cloudUser()) {
            // Signing out reloads the page so no account data stays in this browser.
            cloudApi().signOut();
            return;
          }
          currentId = null;
          saveStore();
          authMode = 'login';
          render();
          toast('Đã đăng xuất tài khoản.');
        });
      }
    }

    function openPasswordDialog() {
      const dialog = document.createElement('dialog');
      dialog.className = 'acc-password-dialog';
      dialog.setAttribute('aria-labelledby', 'acc-pw-title');
      dialog.innerHTML = `
        <form class="paper-card p-6 space-y-3.5 border-t-4 border-t-pine">
          <h3 id="acc-pw-title" class="font-serif-title text-2xl font-bold text-ink">Đổi mật khẩu</h3>
          <input type="email" name="email" autocomplete="username" value="${esc(cloudApi().user.email)}" hidden />
          <div>
            <label class="acc-label" for="acc-pw-current">Mật khẩu hiện tại</label>
            <input class="acc-input" id="acc-pw-current" name="current" type="password" autocomplete="current-password" required />
          </div>
          <div>
            <label class="acc-label" for="acc-pw-next">Mật khẩu mới (ít nhất 8 ký tự)</label>
            <input class="acc-input" id="acc-pw-next" name="next" type="password" autocomplete="new-password" minlength="8" required />
          </div>
          <div>
            <label class="acc-label" for="acc-pw-repeat">Nhập lại mật khẩu mới</label>
            <input class="acc-input" id="acc-pw-repeat" name="repeat" type="password" autocomplete="new-password" minlength="8" required />
          </div>
          <div id="acc-pw-err" role="alert" class="hidden text-xs text-seal"></div>
          <div class="flex flex-wrap gap-2">
            <button type="submit" class="rounded bg-pine px-4 py-2.5 text-sm font-bold text-silk-light">Lưu mật khẩu mới</button>
            <button type="button" id="acc-pw-cancel" class="border border-ink/25 px-3 py-1.5 text-xs font-semibold text-ink hover:bg-ink/10">Đóng</button>
          </div>
        </form>`;
      const fail = msg => {
        const box = dialog.querySelector('#acc-pw-err');
        box.textContent = msg;
        box.classList.remove('hidden');
      };
      dialog.addEventListener('close', () => dialog.remove());
      dialog.querySelector('#acc-pw-cancel').addEventListener('click', () => dialog.close());
      dialog.querySelector('form').addEventListener('submit', async e => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const next = String(form.get('next') || '');
        if (next !== String(form.get('repeat') || '')) {
          fail('Hai lần nhập mật khẩu mới chưa giống nhau.');
          return;
        }
        const button = dialog.querySelector('button[type="submit"]');
        button.disabled = true;
        const res = await cloudApi().changePassword(String(form.get('current') || ''), next);
        button.disabled = false;
        if (!res.ok) {
          fail(res.message || 'Chưa đổi được mật khẩu.');
          return;
        }
        dialog.close();
        toast('Đã đổi mật khẩu. Lần đăng nhập sau hãy dùng mật khẩu mới.');
      });
      document.body.append(dialog);
      dialog.showModal();
    }

    function renderPending(root, pending) {
      root.innerHTML = `
        <div class="paper-card p-6 sm:p-8 space-y-4 border-t-4 border-t-silk-gold max-w-2xl mx-auto text-center">
          <span class="acc-badge acc-badge-wait">Chờ quản trị viên duyệt</span>
          <h3 class="font-serif-title text-2xl font-bold text-ink">Hồ sơ của bạn đã được gửi</h3>
          <p class="text-sm leading-6 text-ink/85">
            Tài khoản <strong class="text-ink">@${esc(pending.username)}</strong> (${esc(pending.email)}) đang chờ Quản trị viên duyệt hồ sơ.
            Sau khi được duyệt, bạn đăng nhập lại là dùng được đầy đủ Tài khoản, Tài sản và Ngân hàng Gia tộc trên mọi thiết bị.
          </p>
          <div class="flex flex-wrap justify-center gap-2 pt-1">
            <button type="button" id="acc-pending-reload" class="rounded bg-pine px-4 py-2 text-xs font-bold text-silk-light hover:bg-pine-mid transition">Kiểm tra lại</button>
            <button type="button" id="acc-pending-out" class="border border-seal/70 bg-seal/85 px-4 py-2 text-xs font-semibold text-silk-light hover:bg-seal">Đăng xuất</button>
          </div>
        </div>
      `;
      root.querySelector('#acc-pending-reload')?.addEventListener('click', () => {
        try { sessionStorage.setItem('phh_open_tab', 'account'); } catch (e) {}
        window.location.reload();
      });
      root.querySelector('#acc-pending-out')?.addEventListener('click', () => { cloudApi().signOut(); });
    }

    function renderAuth() {
      const root = document.getElementById('acc-root');
      if (cloudApi()?.recovering) {
        root.innerHTML = `
          <form class="paper-card p-6 sm:p-7 space-y-5 border-t-4 border-t-pine">
            <h3 class="font-serif-title text-2xl font-bold text-ink">Đặt lại mật khẩu</h3>
            <label class="acc-label" for="acc-new-password">Mật khẩu mới</label>
            <input class="acc-input" id="acc-new-password" type="password" name="password" autocomplete="new-password" minlength="8" required />
            <div id="acc-login-err" role="status" class="hidden text-xs text-seal"></div>
            <button type="submit" class="rounded bg-pine px-4 py-2.5 text-sm font-bold text-silk-light">Lưu mật khẩu mới</button>
          </form>`;
        root.querySelector('form').addEventListener('submit', async e => {
          e.preventDefault();
          const button = e.currentTarget.querySelector('button[type="submit"]');
          button.disabled = true;
          const res = await cloudApi().setPassword(String(new FormData(e.currentTarget).get('password') || ''));
          if (!res.ok) {
            button.disabled = false;
            showLoginError(root, res.message || 'Chưa đổi được mật khẩu.');
          }
        });
        return;
      }
      const needsProfile = Boolean(cloudApi() && cloudApi().needsProfile);
      const realAccounts = cloudApi()?.migrationReady === true;
      const migrationNotice = realAccounts ? '' : `<p role="status" class="border border-seal/40 bg-[#f2e6e1] px-3 py-2 text-xs leading-5 text-seal font-medium">Dữ liệu người chơi cũ chưa được chuyển. Bạn có thể xem hồ sơ mẫu. Lúc này chỉ tài khoản quản trị của chủ trang đăng ký và đăng nhập được; người chơi chờ đến khi nhập xong dữ liệu.</p>`;
      if (cloudApi() && cloudApi().pending && !needsProfile) {
        renderPending(root, cloudApi().pending);
        return;
      }
      // A signed-in account that has not sent its character sheet yet goes straight to the form.
      if (needsProfile) authMode = 'register';
      if (authMode === 'login') {
        root.innerHTML = `
          ${renderQtvStatusBanner()}
          <div class="grid gap-6 lg:grid-cols-12 items-start">
            <div class="lg:col-span-5 paper-card p-6 sm:p-7 space-y-5 border-t-4 border-t-pine">
              <div>
                <h3 class="font-serif-title text-2xl font-bold text-ink">Đăng Nhập Vào Phủ</h3>
                <p class="mt-1 text-xs text-ink-muted">Tài khoản và hồ sơ được lưu an toàn trên máy chủ, dùng được trên mọi thiết bị.</p>
              </div>
              ${migrationNotice}
              <form id="acc-login-form" class="space-y-3.5">
                <div>
                  <label for="acc-email" class="acc-label">Email</label>
                  <input name="email" type="email" id="acc-email" class="acc-input" maxlength="254" autocomplete="username" required />
                </div>
                <div>
                  <label for="acc-password" class="acc-label">Mật khẩu</label>
                  <input name="password" type="password" id="acc-password" class="acc-input" autocomplete="current-password" required />
                </div>
                <div id="acc-login-err" role="status" class="hidden border border-seal/40 bg-[#f2e6e1] px-3 py-2 text-xs text-seal font-medium"></div>
                <button type="button" id="acc-forgot-password" class="text-xs font-semibold text-pine underline">Quên mật khẩu</button>
                <button type="submit" class="w-full rounded bg-pine py-2.5 text-sm font-bold text-silk-light hover:bg-pine-mid transition">Đăng nhập vào Phủ</button>
              </form>
              <div class="border-t border-ink/10 pt-4 space-y-2.5">
                <button type="button" id="acc-demo-btn" class="w-full rounded-[2px] border border-silk-gold bg-[#f4ebd4] py-2.5 text-xs font-bold text-[#7a5219] hover:bg-[#ebdcb9] transition">
                  Dùng hồ sơ mẫu để xem thử (Thẩm Thanh Lan)
                </button>
                <p class="text-center text-xs text-ink-muted">
                  Chưa có tài khoản người chơi?
                  <button type="button" id="acc-go-reg" class="font-bold text-seal hover:underline">Đăng ký gửi hồ sơ mới</button>
                </p>
                <p class="text-[11px] leading-5 text-ink-muted border-t border-ink/10 pt-2.5">
                  • Hồ sơ mới cần được duyệt trước khi sử dụng.
                </p>
              </div>
            </div>

            <div class="lg:col-span-7 paper-card p-6 sm:p-7 space-y-4">
              <div class="flex items-center gap-2">
                <span class="seal-stamp px-1.5 py-0.5 font-cjk text-[10px] font-bold">總覽</span>
                <h4 class="font-serif-title text-lg font-bold text-ink">Bên trong Tài Khoản Cá Nhân có gì?</h4>
              </div>
              <div class="grid gap-4 sm:grid-cols-2 text-xs text-ink/85 leading-relaxed">
                <div class="acc-inner-box p-4">
                  <strong class="text-pine block mb-1.5 text-sm font-serif-title">Hồ sơ &amp; Ấn diện</strong>
                  Lưu Danh tính, Trích dẫn, Chức vị, Tuyến (Chính tuyến / Phổ thông), Mảng (Hậu cung / Quan lại / Hoàng thất / Bách tính) và Ảnh đại diện.
                </div>
                <div class="acc-inner-box p-4">
                  <strong class="text-pine block mb-1.5 text-sm font-serif-title">Tài sản, Điểm Bảo Hộ &amp; Trường Canh Lệnh</strong>
                  Theo dõi Hòa Bạc (HB), Hòa Kim (HK), Công Đức (CĐ), Điểm Bảo Hộ (TVCN, BHCN, BHDD) và lực lượng Trường Canh Lệnh.
                </div>
                <div class="acc-inner-box p-4">
                  <strong class="text-pine block mb-1.5 text-sm font-serif-title">Tráp Lễ Chính Giác Cung</strong>
                  Túi đựng lễ vật đi chùa từ danh mục hương hoa chuẩn, tính HB/Công Đức và xuất mẫu văn bản dâng lễ.
                </div>
                <div class="acc-inner-box p-4">
                  <strong class="text-pine block mb-1.5 text-sm font-serif-title">Nhiệm Vụ &amp; Nơi Ngụ</strong>
                  Quản lý danh sách nhiệm vụ đang làm, chờ nghiệm thu, hoàn tất và bố cục Nơi Ngụ.
                </div>
              </div>
            </div>
          </div>
        `;

        bindQtvBannerActions(root);
        root.querySelector('#acc-go-reg')?.addEventListener('click', () => { authMode = 'register'; render(); });
        root.querySelector('#acc-demo-btn')?.addEventListener('click', () => {
          let demo = accounts.find(a => a.id === 'plr_demo');
          if (!demo) {
            demo = makeDemoAccount();
            accounts.unshift(demo);
          }
          currentId = demo.id;
          activeSub = 'profile';
          saveStore();
          render();
          toast('Đã mở hồ sơ mẫu Thẩm Thanh Lan.');
        });
        root.querySelector('#acc-login-form')?.addEventListener('submit', async (e) => {
          e.preventDefault();
          const errEl = root.querySelector('#acc-login-err');
          if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
          const api = cloudApi();
          if (!api) { showLoginError(root, 'Chưa kết nối được máy chủ. Hãy tải lại trang.'); return; }
          const credentials = new FormData(e.currentTarget);
          const button = e.currentTarget.querySelector('button[type="submit"]');
          button.disabled = true;
          const res = await api.signIn({
            email: String(credentials.get('email') || ''),
            password: String(credentials.get('password') || '')
          });
          button.disabled = false;
          if (res.ok || res.reason === 'aborted') return;
          showLoginError(root, res.message || 'Chưa đăng nhập được. Hãy thử lại sau.');
        });
        root.querySelector('#acc-forgot-password')?.addEventListener('click', async e => {
          const email = root.querySelector('#acc-email');
          if (!email.value) {
            showLoginError(root, 'Nhập email để nhận liên kết đặt lại mật khẩu.');
            email.focus();
            return;
          }
          if (!email.reportValidity() || !cloudApi()) return;
          const button = e.currentTarget;
          button.disabled = true;
          const res = await cloudApi().requestRecovery(email.value);
          button.disabled = false;
          if (res.ok) toast('Nếu email đã đăng ký, liên kết đặt lại mật khẩu sẽ được gửi tới hộp thư.');
          else showLoginError(root, res.message || 'Chưa gửi được yêu cầu đặt lại mật khẩu.');
        });
      } else {
        // REGISTER FORM
        const previewAcc = { identity: 'Xem trước', faction: regAvatarPreset, avatarData: regAvatarData, avatarPreset: regAvatarPreset };
        root.innerHTML = `
          <form id="acc-reg-form" class="paper-card p-6 sm:p-8 space-y-6 border-t-4 border-t-seal">
            <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-ink/10 pb-4">
              <div>
                <h3 class="font-serif-title text-2xl font-bold text-ink">Đăng Ký &amp; Gửi Hồ Sơ Nhân Vật</h3>
                <p class="mt-1 text-xs text-ink-muted">${needsProfile
                  ? 'Bạn đã đăng nhập nhưng chưa gửi hồ sơ nhân vật. Điền đầy đủ thông tin và đánh dấu đồng ý Quy định Phủ Hách Hòa để gửi hồ sơ cho Quản trị viên duyệt.'
                  : 'Điền đầy đủ thông tin và đánh dấu đồng ý Quy định Phủ Hách Hòa để gửi hồ sơ.'}</p>
              </div>
              ${needsProfile
                ? '<button type="button" id="acc-reg-logout" class="text-xs font-semibold text-seal hover:underline">Đăng xuất</button>'
                : '<button type="button" id="acc-back-login" class="text-xs font-semibold text-pine hover:underline">Đã có tài khoản? Đăng nhập</button>'}
            </div>
            ${migrationNotice}

            <div class="grid gap-6 lg:grid-cols-12">
              <!-- Avatar Column -->
              <div class="lg:col-span-4 space-y-5">
                <div class="acc-inner-box p-5 space-y-3.5 text-center">
                  <div class="acc-label text-center">Ảnh đại diện</div>
                  <div id="reg-avatar-preview" class="flex justify-center">${renderAvatarInner(previewAcc, 'w-32 h-32')}</div>
                  <div class="space-y-2 text-left">
                    <label class="inline-flex w-full cursor-pointer items-center justify-center rounded border border-pine/40 bg-[#ebe3d2] px-3 py-2 text-xs font-semibold text-ink hover:bg-[#e2d7c2]">
                      Tải ảnh từ thiết bị
                      <input id="reg-avatar-file" type="file" accept="image/*" class="hidden" />
                    </label>
                    <input id="reg-avatar-url" type="url" placeholder="Hoặc dán URL ảnh (https://...)" class="acc-input text-xs" />
                    <div class="text-[11px] text-ink-muted">Hoặc chọn ấn triện mặc định:</div>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-0.5">
                      ${FACTIONS.map(f => {
                        const m = FACTION_SEAL[f];
                        return `<button type="button" data-reg-preset="${f}" class="rounded border py-1.5 text-center text-[10px] font-bold transition ${regAvatarPreset===f && !regAvatarData ? 'border-silk-gold ring-2 ring-silk-gold/60' : 'border-ink/15 opacity-80 hover:opacity-100'}" style="background:${m.bg};color:#f3ede0">${m.cjk}</button>`;
                      }).join('')}
                    </div>
                  </div>
                </div>
                <div class="acc-inner-box p-5 text-[11px] text-ink-muted space-y-3.5">
                  <div class="font-serif-title text-sm font-bold text-ink border-b border-ink/10 pb-2">Thông tin tài khoản</div>
                  <div>
                    <label class="acc-label" for="reg-username">Tên nhân vật dùng trên web *</label>
                    <input id="reg-username" name="username" required minlength="3" maxlength="32" pattern="[A-Za-z0-9_.\\-]{3,32}" title="3–32 ký tự: chữ không dấu, số, dấu _ . -" placeholder="vd: tham_thanh_lan" class="acc-input" />
                  </div>
                  <div id="reg-username-msg" class="hidden text-[11px] font-semibold text-seal"></div>
                  ${needsProfile ? '' : `
                    <div>
                      <label class="acc-label" for="reg-email">Email *</label>
                      <input class="acc-input" id="reg-email" name="email" type="email" autocomplete="email" maxlength="254" required />
                    </div>
                    <div>
                      <label class="acc-label" for="reg-password">Mật khẩu (tối thiểu 8 ký tự) *</label>
                      <input class="acc-input" id="reg-password" name="password" type="password" autocomplete="new-password" minlength="8" required />
                    </div>
                    <p class="leading-5">Người chơi cũ dùng email từng đăng nhập để liên kết lại hồ sơ. Hãy mở thư xác nhận trên thiết bị này nếu bạn vừa điền hồ sơ mới.</p>
                  `}
                </div>
              </div>

              <!-- Character Profile Fields -->
              <div class="lg:col-span-8 space-y-4">
                <div class="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label class="acc-label" for="reg-identity">Danh tính (Tên nhân vật) *</label>
                    <input id="reg-identity" name="identity" required placeholder="vd: Thẩm Thanh Lan" class="acc-input" />
                  </div>
                  <div>
                    <label class="acc-label" for="reg-rank">Chức vị / Phẩm hàm *</label>
                    <input id="reg-rank" name="rank" required placeholder="vd: Tần (Tòng Tam phẩm) / Hộ Bộ lang trung" class="acc-input" />
                  </div>
                </div>

                <div>
                  <label class="acc-label" for="reg-quote">Trích dẫn đại diện *</label>
                  <textarea id="reg-quote" name="quote" rows="2" required placeholder="Câu nói, thơ từ hoặc châm ngôn gắn với nhân vật..." class="acc-input"></textarea>
                </div>

                <div class="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label class="acc-label" for="reg-route">Tuyến *</label>
                    <select id="reg-route" name="route" required class="acc-input">
                      ${ROUTES.map(r => `<option value="${r}">${r}</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label class="acc-label" for="reg-faction">Mảng *</label>
                    <select id="reg-faction" name="faction" required class="acc-input">
                      ${FACTIONS.map(f => `<option value="${f}">${f}</option>`).join('')}
                    </select>
                  </div>
                </div>

                <div>
                  <label class="acc-label" for="reg-facebook">Liên hệ (Link Facebook)</label>
                  <input id="reg-facebook" name="facebookUrl" type="text" placeholder="vd: https://www.facebook.com/ten.tai.khoan" class="acc-input" />
                  <p class="mt-1 text-[11px] text-ink-muted">Nhập đường dẫn Facebook cá nhân để QTV và người chơi khác tiện liên hệ (tùy chọn).</p>
                </div>

                <div class="rounded-[2px] border border-silk-gold/65 bg-[#f4ebd4]/80 p-4 space-y-2.5">
                  <div class="flex items-start gap-3">
                    <input id="reg-agree" name="agree" type="checkbox" class="mt-1 h-4 w-4 accent-[#1e3e33] cursor-pointer" />
                    <label for="reg-agree" class="text-xs text-ink leading-relaxed cursor-pointer">
                      Tôi đã đọc kỹ và <strong>đồng ý tuân thủ toàn bộ Quy định Phủ Hách Hòa</strong> (tôn trọng luật nhập vai, quy chế đóng top, quy định Chính Giác Cung và bảo mật nội dung mật).
                    </label>
                  </div>
                  <div class="pl-6">
                    <button type="button" id="acc-open-rules" class="text-[11px] font-bold text-pine underline hover:text-seal">Xem lại trang Quy định Phủ Hách Hòa</button>
                  </div>
                </div>

                <div id="reg-agree-warn" class="hidden rounded border border-seal/40 bg-[#f2e6e1] px-3 py-2 text-xs font-semibold text-seal">
                  Bạn cần đánh dấu đồng ý Quy định Phủ Hách Hòa trước khi gửi hồ sơ.
                </div>

                <div class="flex flex-wrap items-center gap-3 pt-2">
                  <button id="reg-submit-btn" type="submit" disabled class="rounded bg-seal px-6 py-2.5 text-sm font-bold text-silk-light opacity-50 cursor-not-allowed transition">
                    ${needsProfile ? 'Gửi hồ sơ' : 'Gửi hồ sơ &amp; Tạo tài khoản'}
                  </button>
                  <span class="text-[11px] text-ink-muted">Nút gửi sẽ mở khóa khi bạn tích đồng ý Quy định.</span>
                </div>
              </div>
            </div>
          </form>
        `;

        const agreeEl = root.querySelector('#reg-agree');
        const submitBtn = root.querySelector('#reg-submit-btn');
        const warnEl = root.querySelector('#reg-agree-warn');
        const syncAgree = () => {
          const ok = Boolean(agreeEl.checked);
          submitBtn.disabled = !ok;
          submitBtn.classList.toggle('opacity-50', !ok);
          submitBtn.classList.toggle('cursor-not-allowed', !ok);
          if (ok) warnEl.classList.add('hidden');
        };
        agreeEl?.addEventListener('change', syncAgree);

        root.querySelector('#acc-open-rules')?.addEventListener('click', () => {
          if (typeof switchTab === 'function') switchTab('rules');
        });
        root.querySelector('#acc-back-login')?.addEventListener('click', () => { authMode = 'login'; render(); });
        root.querySelector('#acc-reg-logout')?.addEventListener('click', () => { cloudApi().signOut(); });

        // Checked as the visitor types it, because creating the account must start straight from
        // the submit click, with no server call before it.
        let takenUsername = '';
        const usernameMsg = root.querySelector('#reg-username-msg');
        root.querySelector('#reg-username')?.addEventListener('change', async (e) => {
          const value = String(e.target.value || '').trim().toLowerCase();
          const api = cloudApi();
          if (!api || !api.usernameAvailable || value.length < 3) return;
          const free = await api.usernameAvailable(value);
          takenUsername = free === false ? value : '';
          if (!usernameMsg) return;
          usernameMsg.textContent = free === false ? 'Tên đăng nhập này đã tồn tại.' : '';
          usernameMsg.classList.toggle('hidden', free !== false);
        });

        const updatePreview = () => {
          const pv = root.querySelector('#reg-avatar-preview');
          if (pv) pv.innerHTML = renderAvatarInner({ identity: 'Xem trước', faction: regAvatarPreset, avatarData: regAvatarData, avatarPreset: regAvatarPreset }, 'w-32 h-32');
        };

        root.querySelector('#reg-faction')?.addEventListener('change', (e) => {
          regAvatarPreset = e.target.value;
          updatePreview();
        });
        root.querySelectorAll('[data-reg-preset]').forEach(btn => {
          btn.addEventListener('click', () => {
            regAvatarData = '';
            regAvatarPreset = btn.dataset.regPreset;
            const urlInp = root.querySelector('#reg-avatar-url');
            if (urlInp) urlInp.value = '';
            updatePreview();
          });
        });
        root.querySelector('#reg-avatar-file')?.addEventListener('change', (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          compressImageFile(f, (dataUrl) => {
            regAvatarData = dataUrl;
            updatePreview();
          });
        });
        root.querySelector('#reg-avatar-url')?.addEventListener('input', (e) => {
          const v = e.target.value.trim();
          if (/^https?:\/\//i.test(v)) {
            regAvatarData = v;
            updatePreview();
          } else if (!v) {
            regAvatarData = '';
            updatePreview();
          }
        });

        root.querySelector('#acc-reg-form')?.addEventListener('submit', async (e) => {
          e.preventDefault();
          if (!agreeEl.checked) {
            warnEl.classList.remove('hidden');
            return;
          }
          const fd = new FormData(e.target);
          const username = String(fd.get('username') || '').trim();
          const api = cloudApi();
          if (!api) { toast('Chưa kết nối được máy chủ. Hãy tải lại trang.'); return; }
          if (takenUsername && takenUsername === username.toLowerCase()) { toast('Tên đăng nhập này đã tồn tại.'); return; }
          const fbRaw = String(fd.get('facebookUrl') || '').trim();
          const fbNorm = normalizeFacebookUrl(fbRaw);
          if (fbRaw && !fbNorm) {
            toast('Link Facebook chưa hợp lệ (vd: https://www.facebook.com/...).');
            return;
          }
          const faction = String(fd.get('faction') || 'Bách tính');
          const submitBtn = e.target.querySelector('button[type="submit"]');
          if (submitBtn) submitBtn.disabled = true;
          const res = await api.signUp({
            username: username,
            email: String(fd.get('email') || ''),
            password: String(fd.get('password') || ''),
            profile: {
              identity: String(fd.get('identity') || '').trim(),
              quote: String(fd.get('quote') || '').trim(),
              rank: String(fd.get('rank') || '').trim(),
              route: String(fd.get('route') || 'Phổ thông'),
              faction: faction,
              facebookUrl: fbNorm || '',
              avatarPreset: regAvatarPreset || faction
            },
            avatarData: regAvatarData
          });
          if (submitBtn) submitBtn.disabled = false;
          if (!res.ok) {
            if (res.reason === 'aborted') return;
            const msgs = {
              bad_username: 'Tên đăng nhập gồm 3–32 ký tự: chữ không dấu, số, dấu _ . -',
              username_taken: 'Tên đăng nhập này đã tồn tại.'
            };
            toast(msgs[res.reason] || res.message || 'Chưa gửi được hồ sơ. Hãy thử lại sau.');
            return;
          }
          regAvatarData = '';
          if (res.confirmationRequired) {
            authMode = 'login';
            render();
            toast('Hãy mở thư xác nhận email để hoàn tất đăng ký.');
          }
        });
      }
    }

    function renderDashboard(acc) {
      const root = document.getElementById('acc-root');
      const a = acc.assets || { hb: 0, hk: 0, phuBac: 0, cd: 0, stipendHB: 0, deeds: 0 };
      const prot = ensureProtection(acc);
      const protCalc = calcProtection(prot);
      const trapCount = (acc.trapLe || []).reduce((s, it) => s + (Number(it.qty) || 0), 0);
      const questOpen = questOpenCount(acc);

      root.innerHTML = `
        ${acc.id === 'plr_demo' ? '<p role="status" class="border border-seal/40 bg-[#f2e6e1] px-3 py-2 text-xs leading-5 text-seal font-medium">Hồ sơ minh họa. Số dư, vật phẩm và nhiệm vụ trên hồ sơ này là dữ liệu mẫu trên trình duyệt.</p>' : ''}
        <!-- Hero Profile Banner -->
        <div class="acc-hero-banner p-6 sm:p-7">
          <div class="flex flex-col gap-5 sm:flex-row sm:items-center">
            ${renderAvatarInner(acc, 'w-24 h-24 sm:w-28 sm:h-28')}
            <div class="flex-1 min-w-0 space-y-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="acc-badge ${acc.route==='Chính tuyến'?'acc-badge-main':'acc-badge-common'}">${esc(acc.route)}</span>
                <span class="acc-badge acc-badge-faction">${esc(acc.faction)}</span>
                <span class="acc-badge acc-badge-ok"><span class="text-silk-gold" aria-hidden="true">✓</span>Đã đồng ý quy định</span>
                <span class="acc-badge acc-badge-wait">${esc(acc.profileStatus || 'Đã gửi hồ sơ')}</span>
              </div>
              <div>
                <h3 class="font-phh-title text-2xl sm:text-3xl font-normal text-silk-light tracking-wide">${esc(acc.identity)}</h3>
                <div class="text-xs font-semibold text-silk-gold mt-0.5">${esc(acc.rank)} <span class="text-ink-mist font-normal">· @${esc(acc.username)}</span></div>
              </div>
              <p class="text-sm italic text-ink-mist/95 border-l-2 border-silk-gold/60 pl-3 leading-relaxed">“${esc(acc.quote)}”</p>
              ${acc.facebookUrl ? `<div class="pt-1 flex flex-wrap items-center gap-2 text-xs">
                <span class="text-ink-mist">Liên hệ:</span>
                <a href="${esc(acc.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded border border-silk-gold/55 bg-pine-deep/85 px-2.5 py-1 text-[11px] font-semibold text-[#e8cfa1] hover:bg-pine-mid hover:text-silk-light transition">
                  <span>Facebook</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>` : ''}
            </div>
          </div>

          <!-- KPI Assets & Protection -->
          <div class="mt-6 grid grid-cols-2 sm:grid-cols-2 ${window.PHH_IS_PHU_BAC_OPEN() ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-4 pt-5 border-t border-silk-gold/25">
            <div class="acc-kpi-tile">
              <div class="text-[10px] uppercase tracking-wider text-ink-mist">Hòa Bạc (HB)</div>
              <div class="font-serif-title text-xl font-bold text-silk-light">${fmtNum(a.hb)} <span class="text-xs font-normal text-silk-gold">HB</span></div>
            </div>
            <div class="acc-kpi-tile">
              <div class="text-[10px] uppercase tracking-wider text-ink-mist">Hòa Kim (HK)</div>
              <div class="font-serif-title text-xl font-bold text-silk-light">${fmtNum(a.hk)} <span class="text-xs font-normal text-silk-gold">HK</span></div>
            </div>
            ${window.PHH_IS_PHU_BAC_OPEN() ? `<div class="acc-kpi-tile">
              <div class="text-[10px] uppercase tracking-wider text-ink-mist">Phủ Bạc (Tiền giả)</div>
              <div class="font-serif-title text-xl font-bold text-silk-light">${fmtNum(a.phuBac)} <span class="text-xs font-normal text-silk-gold">PB</span></div>
            </div>` : ''}
            <div class="acc-kpi-tile">
              <div class="text-[10px] uppercase tracking-wider text-ink-mist">Công Đức (Chính Giác)</div>
              <div class="font-serif-title text-xl font-bold text-silk-light">${fmtNum(a.cd)} <span class="text-xs font-normal text-silk-gold">CĐ</span></div>
            </div>
            <div class="acc-kpi-tile col-span-2 sm:col-span-1">
              <div class="text-[10px] uppercase tracking-wider text-ink-mist">Điểm Bảo Hộ (ĐBH)</div>
              <div class="font-serif-title text-xl font-bold text-silk-light">${fmtScore(protCalc.totalDBH)} <span class="text-xs font-normal text-silk-gold">ĐBH</span></div>
            </div>
          </div>
        </div>

        <!-- Sub-nav -->
        <div id="acc-subnav" class="flex flex-wrap gap-2.5">
          <button type="button" data-acc-sub="profile" class="acc-pill ${activeSub==='profile'?'active':''}">Hồ sơ cá nhân</button>
          <button type="button" data-acc-sub="assets" class="acc-pill ${activeSub==='assets'?'active':''}">Tài sản &amp; Lịch sử giao dịch</button>
          <button type="button" data-acc-sub="defense" class="acc-pill ${activeSub==='defense'?'active':''}">Điểm bảo hộ &amp; Trường Canh (${fmtScore(protCalc.totalDBH)}đ)</button>
          <button type="button" data-acc-sub="traple" class="acc-pill ${activeSub==='traple'?'active':''}">Tráp Lễ Chính Giác (${trapCount})</button>
          <button type="button" data-acc-sub="quests" class="acc-pill ${activeSub==='quests'?'active':''}">Nhiệm vụ của tôi (${questOpen})</button>
          ${isServerWallet(acc) ? `<button type="button" data-acc-sub="scenes" class="acc-pill ${activeSub==='scenes'?'active':''}">Lịch bài chính tuyến</button>` : ''}
          <button type="button" data-acc-sub="noingu" class="acc-pill ${activeSub==='noingu'?'active':''}">Nơi Ngụ (Trang trí)</button>
        </div>

        <div id="acc-sub-body"></div>
      `;

      root.querySelectorAll('[data-acc-sub]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeSub = btn.dataset.accSub;
          renderDashboard(acc);
        });
      });

      if (activeSub === 'profile') renderSubProfile(acc);
      else if (activeSub === 'assets') renderSubAssets(acc);
      else if (activeSub === 'defense') renderSubDefense(acc);
      else if (activeSub === 'traple') renderSubTrapLe(acc);
      else if (activeSub === 'quests') renderSubQuests(acc);
      else if (activeSub === 'scenes') renderSubScenes(acc);
      else if (activeSub === 'noingu') renderSubNoiNgu(acc);
    }

    function renderSubScenes(acc) {
      const box = document.getElementById('acc-sub-body');
      box.innerHTML = '<div data-rules="scenes"></div>';
      if (window.PHH_RULES_UI) window.PHH_RULES_UI.scan(box, { acc, say: toast, staff: Boolean(cloudApi() && cloudApi().can('mod:posts')) });
    }

    // ---- SUB 1: HỒ SƠ CÁ NHÂN ----
    function renderSubProfile(acc) {
      const box = document.getElementById('acc-sub-body');
      box.innerHTML = `
        <form id="acc-edit-profile-form" class="paper-card p-6 space-y-5 border-t-4 border-t-pine">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-3">
            <h4 class="font-serif-title text-lg font-bold text-ink">Chi tiết &amp; Chỉnh sửa Hồ sơ</h4>
            <span class="text-[11px] text-ink-muted">Đồng ý quy định lúc: <strong>${esc(acc.agreedAt || acc.createdAt)}</strong></span>
          </div>

          <div class="grid gap-6 lg:grid-cols-12">
            <div class="lg:col-span-4 space-y-4">
              <div class="acc-inner-box p-5 text-center space-y-3.5">
                <div id="edit-avatar-pv" class="flex justify-center">${renderAvatarInner(acc, 'w-28 h-28')}</div>
                <label class="inline-flex w-full cursor-pointer items-center justify-center rounded border border-pine/40 bg-[#ebe3d2] px-3 py-1.5 text-xs font-semibold text-ink hover:bg-[#e2d7c2]">
                  Đổi ảnh đại diện từ máy
                  <input id="edit-avatar-file" type="file" accept="image/*" class="hidden" />
                </label>
                <input id="edit-avatar-url" type="url" value="${acc.avatarData && /^https?:\/\//i.test(acc.avatarData) ? esc(acc.avatarData) : ''}" placeholder="Hoặc dán URL ảnh..." class="acc-input text-xs" />
                <button type="button" id="edit-avatar-clear" class="text-[11px] text-seal hover:underline">Quay về ấn triện mặc định</button>
              </div>
            </div>

            <div class="lg:col-span-8 space-y-4">
              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label class="acc-label">Danh tính</label>
                  <input name="identity" required value="${esc(acc.identity)}" class="acc-input" />
                </div>
                <div>
                  <label class="acc-label">Chức vị</label>
                  <input name="rank" required value="${esc(acc.rank)}" class="acc-input" />
                </div>
              </div>
              <div>
                <label class="acc-label">Trích dẫn</label>
                <textarea name="quote" rows="2" required class="acc-input">${esc(acc.quote)}</textarea>
              </div>
              <div class="grid gap-4 sm:grid-cols-2">
                <div>
                  <label class="acc-label">Tuyến</label>
                  ${canEditOwnLedger(acc) ? '' : `<input type="hidden" name="route" value="${esc(acc.route)}" />`}
                  <select name="route" class="acc-input" ${canEditOwnLedger(acc) ? '' : 'disabled title="QTV đổi tuyến giúp bạn"'}>
                    ${ROUTES.map(r => `<option value="${r}" ${acc.route===r?'selected':''}>${r}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="acc-label">Mảng</label>
                  ${canEditOwnLedger(acc) ? '' : `<input type="hidden" name="faction" value="${esc(acc.faction)}" />`}
                  <select name="faction" class="acc-input" ${canEditOwnLedger(acc) ? '' : 'disabled title="QTV đổi mảng giúp bạn"'}>
                    ${FACTIONS.map(f => `<option value="${f}" ${acc.faction===f?'selected':''}>${f}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <label class="acc-label" for="edit-facebook">Liên hệ (Link Facebook)</label>
                  ${acc.facebookUrl ? `<a href="${esc(acc.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-pine underline hover:text-seal">Mở liên kết ↗</a>` : ''}
                </div>
                <input id="edit-facebook" name="facebookUrl" type="text" value="${esc(acc.facebookUrl || '')}" placeholder="vd: https://www.facebook.com/ten.tai.khoan" class="acc-input" />
                <p class="mt-1 text-[11px] text-ink-muted">Nhập đường dẫn trang Facebook cá nhân để liên hệ khi cần.</p>
              </div>
              <div class="flex items-center gap-2 rounded border border-ink/15 bg-[#e3ece6] px-3.5 py-2.5 text-xs text-pine">
                <strong>✓</strong>
                <span>Hồ sơ đã xác nhận đồng ý tuân thủ <strong>Quy định Phủ Hách Hòa</strong>.</span>
              </div>
              <div class="flex flex-wrap gap-3">
                <button type="submit" class="rounded bg-pine px-5 py-2 text-xs font-bold text-silk-light hover:bg-pine-mid">Lưu thay đổi hồ sơ</button>
              </div>
            </div>
          </div>
        </form>
      `;

      let tmpAvatar = acc.avatarData || '';
      const pv = box.querySelector('#edit-avatar-pv');
      const repaint = () => {
        pv.innerHTML = renderAvatarInner({ ...acc, avatarData: tmpAvatar }, 'w-28 h-28');
      };
      box.querySelector('#edit-avatar-file')?.addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        compressImageFile(f, (dataUrl) => { tmpAvatar = dataUrl; repaint(); });
      });
      box.querySelector('#edit-avatar-url')?.addEventListener('input', (e) => {
        const v = e.target.value.trim();
        if (/^https?:\/\//i.test(v)) { tmpAvatar = v; repaint(); }
      });
      box.querySelector('#edit-avatar-clear')?.addEventListener('click', () => {
        tmpAvatar = '';
        const u = box.querySelector('#edit-avatar-url');
        if (u) u.value = '';
        repaint();
      });

      box.querySelector('#acc-edit-profile-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        acc.identity = String(fd.get('identity') || acc.identity).trim();
        acc.rank = String(fd.get('rank') || acc.rank).trim();
        acc.quote = String(fd.get('quote') || acc.quote).trim();
        acc.route = String(fd.get('route') || acc.route);
        const fbRaw = String(fd.get('facebookUrl') || '').trim();
        const fbNorm = normalizeFacebookUrl(fbRaw);
        if (fbRaw && !fbNorm) {
          toast('Link Facebook chưa hợp lệ (vd: https://www.facebook.com/...).');
          return;
        }
        acc.faction = String(fd.get('faction') || acc.faction);
        acc.facebookUrl = fbNorm || '';
        acc.avatarPreset = acc.faction;
        acc.avatarData = tmpAvatar;
        saveStore();
        render();
        toast('Đã cập nhật hồ sơ cá nhân.');
      });
    }

    // ---- SUB 2: TÀI SẢN & LỊCH SỬ GIAO DỊCH ----
    function renderSubAssets(acc) {
      const box = document.getElementById('acc-sub-body');
      const a = acc.assets || { hb: 0, hk: 0, phuBac: 0, cd: 0, stipendHB: 0, deeds: 0 };
      const showPB = window.PHH_IS_PHU_BAC_OPEN();
      const txs = (acc.transactions || []).filter(t => {
        if (!showPB && (t.currency === 'Phủ Bạc' || t.category === 'Chuyển đổi Phủ Bạc')) return false;
        if (txFilterCurrency !== 'ALL' && t.currency !== txFilterCurrency) return false;
        if (txSearch && !(`${t.reason} ${t.category} ${t.currency}`).toLowerCase().includes(txSearch.toLowerCase())) return false;
        return true;
      });

      box.innerHTML = `
        <div class="grid gap-6 lg:grid-cols-12 items-start">
          <div class="lg:col-span-5 space-y-6">
            <div class="paper-card p-6 space-y-4 border-t-4 border-t-pine">
              <h4 class="font-serif-title text-lg font-bold text-ink">Bảng Tài Sản Cá Nhân</h4>
              <div class="overflow-x-auto"><table class="w-full text-xs border-collapse">
                <tbody class="divide-y divide-ink/10">
                  <tr><td class="py-2 text-ink-muted">Hòa Bạc (Giao dịch P2P)</td><td class="py-2 text-right font-bold text-pine text-sm">${fmtNum(a.hb)} HB</td></tr>
                  <tr><td class="py-2 text-ink-muted">Hòa Kim (Giao dịch với QTV)</td><td class="py-2 text-right font-bold text-ink">${fmtNum(a.hk)} HK</td></tr>
                  ${showPB ? `<tr><td class="py-2 text-ink-muted">Phủ Bạc (Tiền giả — đổi 1 chiều từ HB)</td><td class="py-2 text-right font-bold text-ink">${fmtNum(a.phuBac)} PB</td></tr>` : ""}
                  <tr><td class="py-2 text-ink-muted">Công Đức (Chính Giác Cung)</td><td class="py-2 text-right font-bold text-seal">${fmtNum(a.cd)} CĐ</td></tr>
                  <tr><td class="py-2 text-ink-muted">Bổng lộc mỗi tuần (tự vào ví, từ 22/1)</td><td class="py-2 text-right font-semibold text-ink">${fmtNum(a.stipendHB || 0)} HB + ${fmtNum(a.stipendHK || 0)} HK</td></tr>
                  <tr><td class="py-2 text-ink-muted">Lượt quay Thiên Quan Tứ Phúc</td><td class="py-2 text-right font-semibold text-ink">${fmtNum(a.spins || 0)} lượt</td></tr>
                  <tr><td class="py-2 text-ink-muted">Địa bạ sở hữu</td><td class="py-2 text-right font-semibold text-ink">${fmtNum(a.deeds || 0)} tờ</td></tr>
                </tbody>
              </table></div>
            </div>

            ${isServerWallet(acc) ? `<form id="acc-transfer-form" class="paper-card p-6 space-y-3.5 border-t-4 border-t-seal">
              <h4 class="font-serif-title text-base font-bold text-ink">Chuyển Hòa Bạc cho người chơi khác</h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div><label class="acc-label" for="tr-user">Tên đăng nhập người nhận</label><input id="tr-user" name="username" required autocomplete="off" class="acc-input" /></div>
                <div><label class="acc-label" for="tr-amount">Số Hòa Bạc</label><input id="tr-amount" name="amount" type="number" min="1" step="1" required class="acc-input" /></div>
              </div>
              <div><label class="acc-label" for="tr-note">Nội dung (tùy chọn)</label><input id="tr-note" name="note" maxlength="200" class="acc-input" /></div>
              <button type="submit" class="w-full rounded bg-pine py-2 text-xs font-bold text-silk-light hover:bg-pine-mid">Chuyển Hòa Bạc</button>
              <p class="text-[11px] text-ink-muted">Hòa Kim không chuyển nhượng được. Hai loại tiền không đổi qua lại.</p>
            </form><div data-rules="deeds"></div>` : ''}
            ${canEditOwnLedger(acc) ? '' : `<div class="paper-card p-6 space-y-2 border-t-4 border-t-silk-gold">
              <h4 class="font-serif-title text-base font-bold text-ink">Số dư do máy chủ quản lý</h4>
              <p class="text-xs leading-5 text-ink-muted">Số dư và lịch sử giao dịch được máy chủ tính và ghi lại. Mọi khoản cộng, trừ ngoài các thao tác trên trang do quản trị viên ghi nhận.</p>
            </div>`}
            <form id="acc-tx-form" class="paper-card p-6 space-y-3.5 border-t-4 border-t-silk-gold ${canEditOwnLedger(acc) ? '' : 'hidden'}">
              <h4 class="font-serif-title text-base font-bold text-ink">Ghi nhận Giao dịch mới</h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label class="acc-label">Loại tiền</label>
                  <select name="currency" class="acc-input">
                    <option value="HB">Hòa Bạc (HB)</option>
                    <option value="HK">Hòa Kim (HK)</option>
                    ${showPB ? `<option value="Phủ Bạc">Phủ Bạc</option>` : ""}
                    <option value="CĐ">Công Đức (CĐ)</option>
                  </select>
                </div>
                <div>
                  <label class="acc-label">Thu / Chi</label>
                  <select name="sign" class="acc-input">
                    <option value="1">+ Thu vào</option>
                    <option value="-1">- Chi ra</option>
                  </select>
                </div>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label class="acc-label">Số lượng</label>
                  <input name="amount" type="number" min="1" required placeholder="vd: 100" class="acc-input" />
                </div>
                <div>
                  <label class="acc-label">Hạng mục</label>
                  <select name="category" class="acc-input">
                    <option value="Bổng lộc">Bổng lộc</option>
                    <option value="Thưởng nhiệm vụ">Thưởng nhiệm vụ</option>
                    <option value="Mua lễ vật Chính Giác">Mua lễ vật</option>
                    ${showPB ? `<option value="Chuyển đổi Phủ Bạc">Đổi Phủ Bạc</option>` : ""}
                    <option value="Giao dịch Kinh Thương">Kinh Thương</option>
                    <option value="Khác">Khác</option>
                  </select>
                </div>
              </div>
              <div>
                <label class="acc-label">Nội dung / Lý do</label>
                <input name="reason" required placeholder="vd: Nhận bổng lộc kỳ tháng..." class="acc-input" />
              </div>
              <button type="submit" class="w-full rounded bg-pine py-2 text-xs font-bold text-silk-light hover:bg-pine-mid">Ghi vào sổ &amp; Cập nhật số dư</button>
            </form>
          </div>

          <div class="lg:col-span-7 paper-card p-6 space-y-4">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h4 class="font-serif-title text-lg font-bold text-ink">Lịch sử giao dịch (${txs.length})</h4>
              <div class="flex flex-wrap gap-2.5">
                <select id="tx-filter-cur" class="acc-input w-full sm:w-auto py-1.5 text-xs">
                  <option value="ALL" ${txFilterCurrency==='ALL'?'selected':''}>Tất cả loại tiền</option>
                  <option value="HB" ${txFilterCurrency==='HB'?'selected':''}>HB</option>
                  <option value="HK" ${txFilterCurrency==='HK'?'selected':''}>HK</option>
                  ${showPB ? `<option value="Phủ Bạc" ${txFilterCurrency==='Phủ Bạc'?'selected':''}>Phủ Bạc</option>` : ""}
                  <option value="CĐ" ${txFilterCurrency==='CĐ'?'selected':''}>Công Đức (CĐ)</option>
                </select>
                <input id="tx-search" value="${esc(txSearch)}" placeholder="Tìm giao dịch..." class="acc-input w-40 py-1.5 text-xs" />
              </div>
            </div>
            <div class="overflow-x-auto max-h-[460px] overflow-y-auto">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-paper text-ink-muted sticky top-0">
                  <tr>
                    <th class="px-2.5 py-2 border-b border-ink/15">Thời gian</th>
                    <th class="px-2.5 py-2 border-b border-ink/15">Hạng mục &amp; Lý do</th>
                    <th class="px-2.5 py-2 border-b border-ink/15 text-right">Biến động</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-ink/10">
                  ${txs.length ? txs.map(t => `
                    <tr class="hover:bg-paper/60">
                      <td class="px-2.5 py-2 text-[11px] text-ink-muted whitespace-nowrap">${esc(t.time)}</td>
                      <td class="px-2.5 py-2">
                        <strong class="text-ink">${esc(t.category)}</strong>
                        <div class="text-[11px] text-ink-muted">${esc(t.reason)}</div>
                      </td>
                      <td class="px-2.5 py-2 text-right font-bold whitespace-nowrap ${t.amount >= 0 ? 'text-pine' : 'text-seal'}">
                        ${t.amount >= 0 ? '+' : ''}${fmtNum(t.amount)} ${esc(t.currency)}
                      </td>
                    </tr>`).join('') : `<tr><td colspan="3" class="px-3 py-8 text-center text-ink-muted">Chưa có giao dịch nào phù hợp bộ lọc.</td></tr>`}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      if (window.PHH_RULES_UI) window.PHH_RULES_UI.scan(box, { acc, say: toast });
      box.querySelector('#tx-filter-cur')?.addEventListener('change', (e) => {
        txFilterCurrency = e.target.value;
        renderSubAssets(acc);
      });
      box.querySelector('#tx-search')?.addEventListener('input', (e) => {
        txSearch = e.target.value;
        renderSubAssets(acc);
      });
      box.querySelector('#acc-transfer-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const to = String(fd.get('username')).trim();
        const amount = Math.floor(Number(fd.get('amount')) || 0);
        if (!confirm(`Chuyển ${fmtNum(amount)} HB cho ${to}?`)) return;
        runBank(() => cloudApi().bank.transfer(to, amount, String(fd.get('note') || '')), `Đã chuyển ${fmtNum(amount)} HB cho ${to}.`);
      });
      box.querySelector('#acc-tx-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!canEditOwnLedger(acc)) return;
        const fd = new FormData(e.target);
        const cur = String(fd.get('currency'));
        const sign = Number(fd.get('sign')) || 1;
        const amt = Math.max(0, Number(fd.get('amount')) || 0) * sign;
        if (!amt) return;
        const keyMap = { 'HB': 'hb', 'HK': 'hk', 'Phủ Bạc': 'phuBac', 'CĐ': 'cd' };
        const k = keyMap[cur];
        acc.assets = acc.assets || { hb: 0, hk: 0, phuBac: 0, cd: 0, stipendHB: 0, deeds: 0 };
        acc.assets[k] = Math.max(0, (Number(acc.assets[k]) || 0) + amt);
        acc.transactions = acc.transactions || [];
        acc.transactions.unshift({
          id: 'ptx_' + Date.now(),
          time: nowVN(),
          currency: cur,
          amount: amt,
          category: String(fd.get('category')),
          reason: String(fd.get('reason') || '').trim()
        });
        saveStore();
        renderDashboard(acc);
        toast('Đã ghi nhận giao dịch và cập nhật tài sản.');
      });
    }

    // ---- SUB 3: TRÁP LỄ (CHÍNH GIÁC CUNG) — KHÔNG XIN XĂM ----
    function renderSubTrapLe(acc) {
      const box = document.getElementById('acc-sub-body');
      const catalog = getOfferingCatalog();
      const bag = acc.trapLe || [];
      const totalBagCD = bag.reduce((s, it) => s + (Number(it.cd) || 0) * (Number(it.qty) || 0), 0);
      const totalBagQty = bag.reduce((s, it) => s + (Number(it.qty) || 0), 0);

      box.innerHTML = `
        ${isServerWallet(acc) ? '<div data-rules="merit" class="mb-6"></div>' : ''}
        <div class="grid gap-6 lg:grid-cols-12 items-start">
          <!-- Bag contents -->
          <div class="lg:col-span-6 paper-card p-6 space-y-4 border-t-4 border-t-seal">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 class="font-serif-title text-lg font-bold text-ink">Tráp Lễ (Túi đồ đi Chính Giác Cung)</h4>
                <p class="text-[11px] text-ink-muted">Đang giữ <strong>${totalBagQty}</strong> lễ vật · Ước tính <strong>+${totalBagCD} CĐ</strong> (trần 100 CĐ/lễ · tối đa 2 lễ/tuần). Các lễ vật dâng cùng ngày tính là một lễ.</p>
              </div>
            </div>
            <div class="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              ${bag.length ? bag.map((it, idx) => `
                <div class="acc-inner-box flex flex-wrap items-center justify-between gap-3 px-3.5 py-3 text-xs">
                  <div>
                    <div class="font-bold text-ink">${esc(it.name)} <span class="text-seal">×${it.qty}</span></div>
                    <div class="text-[10px] text-ink-muted">${esc(it.grp)} · +${it.cd} CĐ/món · Giá ${it.hb} HB</div>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <button type="button" data-trap-offer="${idx}" class="rounded bg-pine px-2.5 py-1 text-[11px] font-bold text-silk-light hover:bg-pine-mid">Dâng 1</button>
                    ${isServerWallet(acc) ? `<button type="button" data-trap-sell="${idx}" class="rounded border border-silk-gold/70 bg-[#ebe3d2] px-2 py-1 text-[11px] font-semibold text-ink hover:bg-silk-gold">Bán lại ${fmtNum(Math.floor((Number(it.hb) || 0) * 0.7))} HB</button>` : ''}
                    <button type="button" data-trap-rm="${idx}" class="rounded border border-seal/40 px-2 py-1 text-[11px] font-semibold text-seal hover:bg-[#f2e6e1]">Bỏ 1</button>
                  </div>
                </div>`).join('') : `<div class="rounded border border-dashed border-ink/20 bg-[#f6f1e6] p-6 text-center text-xs text-ink-muted">Tráp Lễ đang trống. Hãy thêm lễ vật ở danh sách bên cạnh.</div>`}
            </div>
            <p class="rounded bg-[#f5ebd4]/70 border border-silk-gold/40 px-3 py-2 text-[11px] text-[#7a5219]">
              Lưu ý quy chế Chính Giác Cung: Web chỉ hỗ trợ chuẩn bị lễ vật &amp; tính công đức, <strong>không tích hợp tính năng xin xăm trực tiếp</strong>.
            </p>
          </div>

          <!-- Add items from authentic HUONG_HOA_ITEMS -->
          <div class="lg:col-span-6 paper-card p-6 space-y-4 border-t-4 border-t-pine">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="font-serif-title text-lg font-bold text-ink">Chuẩn bị lễ vật vào Tráp</h4>
              <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink cursor-pointer">
                <input id="trap-deduct-hb" type="checkbox" checked ${isServerWallet(acc) ? 'disabled' : ''} class="accent-[#1e3e33]" />
                Trừ HB khi thêm vào tráp
              </label>
            </div>
            <div class="grid gap-3 sm:grid-cols-2 max-h-[420px] overflow-y-auto pr-1">
              ${catalog.map((it, idx) => `
                <div class="acc-inner-box flex items-center justify-between gap-2.5 px-3 py-2.5 text-xs">
                  <div class="min-w-0">
                    <div class="font-semibold text-ink truncate">${esc(it.name)}</div>
                    <div class="text-[10px] text-ink-muted">${esc(it.grp)} · +${it.cd} CĐ · ${it.hb} HB</div>
                  </div>
                  <button type="button" data-trap-add="${idx}" class="shrink-0 rounded border border-silk-gold/70 bg-[#ebe3d2] px-2.5 py-1 text-[11px] font-bold text-ink hover:bg-silk-gold hover:text-pine-deep">+ Thêm</button>
                </div>`).join('')}
            </div>
          </div>
        </div>
        ${isServerWallet(acc) ? '<div data-rules="items" class="mt-6"></div>' : ''}
      `;
      if (window.PHH_RULES_UI) window.PHH_RULES_UI.scan(box, { acc, say: toast });

      box.querySelectorAll('[data-trap-add]').forEach(btn => {
        btn.addEventListener('click', () => {
          const it = catalog[Number(btn.dataset.trapAdd)];
          if (!it) return;
          if (isServerWallet(acc)) {
            serverOffering('buy', it.name, `Đã cất "${it.name}" vào Tráp Lễ.`);
            return;
          }
          const deduct = Boolean(box.querySelector('#trap-deduct-hb')?.checked);
          if (deduct && it.hb > 0) {
            if ((Number(acc.assets.hb) || 0) < it.hb) {
              toast(`Không đủ Hòa Bạc (cần ${it.hb} HB).`);
              return;
            }
            acc.assets.hb -= it.hb;
            acc.transactions.unshift({
              id: 'ptx_' + Date.now(),
              time: nowVN(),
              currency: 'HB',
              amount: -it.hb,
              category: 'Mua lễ vật Chính Giác',
              reason: `Mua ${it.name} (x1) vào Tráp Lễ`
            });
          }
          acc.trapLe = acc.trapLe || [];
          const existing = acc.trapLe.find(x => x.name === it.name);
          if (existing) existing.qty += 1;
          else acc.trapLe.push({ name: it.name, grp: it.grp, cd: it.cd, hb: it.hb, qty: 1 });
          saveStore();
          renderDashboard(acc);
          toast(`Đã cất "${it.name}" vào Tráp Lễ.`);
        });
      });

      box.querySelectorAll('[data-trap-offer]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.trapOffer);
          const it = acc.trapLe[idx];
          if (!it) return;
          if (isServerWallet(acc)) {
            serverOffering('offer', it.name, `Đã dâng "${it.name}" (+${it.cd} CĐ).`);
            return;
          }
          it.qty -= 1;
          if (it.qty <= 0) acc.trapLe.splice(idx, 1);
          acc.assets.cd = (Number(acc.assets.cd) || 0) + (Number(it.cd) || 0);
          acc.transactions.unshift({
            id: 'ptx_' + Date.now(),
            time: nowVN(),
            currency: 'CĐ',
            amount: Number(it.cd) || 0,
            category: 'Dâng lễ Chính Giác',
            reason: `Dâng "${it.name}" tại Chính Giác Cung`
          });
          saveStore();
          renderDashboard(acc);
          toast(`Đã dâng "${it.name}" (+${it.cd} CĐ).`);
        });
      });

      box.querySelectorAll('[data-trap-sell]').forEach(btn => {
        btn.addEventListener('click', () => {
          const it = acc.trapLe[Number(btn.dataset.trapSell)];
          if (it) serverOffering('sell', it.name, `Đã bán lại "${it.name}".`);
        });
      });

      box.querySelectorAll('[data-trap-rm]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.trapRm);
          const it = acc.trapLe[idx];
          if (!it) return;
          if (isServerWallet(acc)) {
            serverOffering('remove', it.name, `Đã bỏ "${it.name}" khỏi Tráp Lễ.`);
            return;
          }
          it.qty -= 1;
          if (it.qty <= 0) acc.trapLe.splice(idx, 1);
          saveStore();
          renderDashboard(acc);
        });
      });
    }

    // ---- SUB 4: DANH SÁCH NHIỆM VỤ ----
    // Quests staff assigned to this account; the list comes from the server (window.PHH_CLOUD.quests).
    function assignedQuests(acc) {
      const u = cloudUser();
      return u && acc && acc.id === u.id ? cloudApi().quests.mine() : [];
    }

    function questOpenCount(acc) {
      return assignedQuests(acc).filter(q => q.status !== 'completed').length
        + (acc.quests || []).filter(q => q.status !== 'Hoàn tất').length;
    }

    function renderMyQuests(acc) {
      const box = document.getElementById('acc-my-quests');
      if (!box) return;
      const quests = assignedQuests(acc);
      const main = quests.filter(q => q.kind === 'main');
      const side = quests.filter(q => q.kind === 'side');
      const hints = quests.filter(q => q.kind === 'hint' && q.status !== 'pending');
      const state = (q) => q.status === 'completed'
        ? '<span class="acc-badge acc-badge-ok">Hoàn thành</span>'
        : '<span class="acc-badge acc-badge-wait">Chưa hoàn thành</span>';
      const item = (q) => `
        <div class="space-y-1.5">
          <h6 class="font-serif-title text-base font-bold text-ink break-words">${esc(q.title)}</h6>
          <p class="text-sm leading-6 whitespace-pre-line break-words">${esc(q.content)}</p>
          <div class="flex flex-wrap items-center gap-2 text-xs">${q.kind === 'side' || q.rewardHK > 0 ? `<span>Thưởng: <strong>${fmtNum(q.rewardHK)} HK</strong></span>` : ''}${state(q)}</div>
        </div>`;
      const branch = (label, body) => `
        <section class="border-l-2 border-silk-gold pl-4 sm:pl-5 space-y-3">
          <h5 class="text-sm font-bold text-pine">${label}</h5>${body}
        </section>`;
      const none = (text) => `<p class="text-sm text-ink-muted">${text}</p>`;
      const numbered = (list) => `<ol class="space-y-4">${list.map((q, i) => `<li class="flex gap-3"><span class="shrink-0 text-sm font-bold text-pine" aria-hidden="true">${i + 1}.</span><div class="min-w-0 flex-1">${item(q)}</div></li>`).join('')}</ol>`;

      box.innerHTML = `
        <div class="paper-card p-6 space-y-5 border-t-4 border-t-seal">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <h4 class="font-serif-title text-2xl font-bold text-ink break-words min-w-0">${esc(acc.identity)}</h4>
            <div id="acc-push" class="text-xs"></div>
          </div>
          <div class="space-y-6 sm:pl-3">
            ${branch('Nhiệm vụ chính', main.length ? `<div class="space-y-4">${main.map(item).join('')}</div>` : none('Chưa được giao nhiệm vụ chính.'))}
            ${branch(`Nhiệm vụ phụ (${side.length})`, side.length ? numbered(side) : none('Chưa có nhiệm vụ phụ.'))}
            ${branch(`Hint ẩn đã nhận (${hints.length})`, hints.length ? numbered(hints) : none('Chưa nhận hint nào.'))}
          </div>
        </div>`;
      renderPushControl();
    }

    const PUSH_TEXT = {
      denied: 'Trình duyệt đang chặn thông báo. Hãy cho phép lại trong phần cài đặt của trang.',
      embedded: 'Mở web ở một thẻ riêng của trình duyệt để bật thông báo.',
      'ios-install': 'Trên iPhone: bấm Chia sẻ, chọn "Thêm vào MH chính", rồi mở web từ biểu tượng đó để bật thông báo.',
      unsupported: 'Trình duyệt này không hỗ trợ thông báo thiết bị.'
    };

    async function renderPushControl() {
      const api = cloudApi();
      const state = await api.quests.push.state();
      const box = document.getElementById('acc-push');
      if (!box) return;
      if (PUSH_TEXT[state]) {
        box.innerHTML = `<p class="max-w-xs leading-5 text-ink-muted">${PUSH_TEXT[state]}</p>`;
        return;
      }
      box.innerHTML = state === 'on'
        ? '<span class="mr-2 text-pine font-semibold">Thiết bị này đang nhận thông báo</span><button type="button" class="border border-ink/25 px-3 py-1.5 font-semibold text-ink hover:bg-ink/10">Tắt</button>'
        : '<button type="button" class="rounded bg-pine px-4 py-2 font-bold text-silk-light hover:bg-pine-mid transition">Bật thông báo thiết bị</button>';
      box.querySelector('button').addEventListener('click', async (e) => {
        e.target.disabled = true;
        if (state === 'on') {
          await api.quests.push.disable();
          toast('Đã tắt thông báo trên thiết bị này.');
        } else {
          const res = await api.quests.push.enable();
          if (res === 'on') toast('Đã bật thông báo trên thiết bị này.');
          else if (res === 'failed') toast('Chưa bật được thông báo. Hãy thử lại sau.');
        }
        renderPushControl();
      });
    }

    // Live updates redraw only the assigned quests, so a note being typed below is kept.
    window.addEventListener('phh:quests', () => {
      const acc = getCurrent();
      const pill = document.querySelector('[data-acc-sub="quests"]');
      if (!acc || !pill) return;
      pill.textContent = `Nhiệm vụ của tôi (${questOpenCount(acc)})`;
      if (activeSub === 'quests' && isServerWallet(acc)) renderMyQuests(acc);
    });

    function renderSubQuests(acc) {
      const box = document.getElementById('acc-sub-body');
      const synced = readAdminSyncQuests(acc.identity);
      const list = (acc.quests || []).filter(q => questFilterStatus === 'ALL' || q.status === questFilterStatus);
      const statuses = ['Đang thực hiện', 'Chờ nghiệm thu', 'Hoàn tất'];

      box.innerHTML = `
        ${isServerWallet(acc) ? '<div id="acc-my-quests"></div>' : ''}
        <div class="grid gap-6 lg:grid-cols-12 items-start">
          <div class="lg:col-span-4 paper-card p-6 space-y-4 border-t-4 border-t-pine">
            <h4 class="font-serif-title text-base font-bold text-ink">Thêm Nhiệm Vụ theo dõi</h4>
            <form id="acc-quest-form" class="space-y-3.5">
              <div>
                <label class="acc-label">Tên nhiệm vụ *</label>
                <input name="title" required placeholder="vd: Khảo sát dấu vết ở Thủy viên" class="acc-input" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="acc-label">Phân loại</label>
                  <select name="type" class="acc-input">
                    <option value="Cơ duyên kỳ ngộ">Cơ duyên</option>
                    <option value="Chính Giác Cung">Chính Giác</option>
                    <option value="Điều tra / Mật Vọng">Mật Vọng</option>
                    <option value="Triều chính / Hậu cung">Nội chính</option>
                    <option value="Kinh Thương">Kinh Thương</option>
                  </select>
                </div>
                <div>
                  <label class="acc-label">Bên giao</label>
                  <input name="giver" placeholder="QTV NV / NPC" class="acc-input" />
                </div>
              </div>
              <div>
                <label class="acc-label">Phần thưởng dự kiến</label>
                <input name="reward" placeholder="vd: 100 HB + 15 HK" class="acc-input" />
              </div>
              <div>
                <label class="acc-label">Ghi chú tiến độ</label>
                <textarea name="note" rows="2" placeholder="Mốc thời gian hoặc lưu ý..." class="acc-input"></textarea>
              </div>
              <button type="submit" class="w-full rounded bg-pine py-2 text-xs font-bold text-silk-light hover:bg-pine-mid">Thêm vào danh sách</button>
            </form>
          </div>

          <div class="lg:col-span-8 paper-card p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h4 class="font-serif-title text-lg font-bold text-ink">Sổ theo dõi tự ghi (${list.length})</h4>
              <select id="quest-filter-st" class="acc-input w-full sm:w-auto py-1.5 text-xs">
                <option value="ALL" ${questFilterStatus==='ALL'?'selected':''}>Tất cả trạng thái</option>
                ${statuses.map(s => `<option value="${s}" ${questFilterStatus===s?'selected':''}>${s}</option>`).join('')}
              </select>
            </div>

            <div class="space-y-3">
              ${list.length ? list.map(q => {
                const badgeCls = q.status === 'Hoàn tất' ? 'acc-badge-ok' : (q.status === 'Chờ nghiệm thu' ? 'acc-badge-wait' : 'acc-badge-main');
                return `
                  <div class="acc-inner-box p-4 space-y-2.5">
                    <div class="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div class="flex flex-wrap items-center gap-2">
                          <span class="acc-badge ${badgeCls}">${esc(q.status)}</span>
                          <span class="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">${esc(q.type || 'Nhiệm vụ')}</span>
                        </div>
                        <h5 class="mt-1 font-serif-title text-base font-bold text-ink">${esc(q.title)}</h5>
                      </div>
                      <div class="flex items-center gap-1.5">
                        <select data-q-status="${esc(q.id)}" class="acc-input w-auto py-1 px-2 text-[11px]">
                          ${statuses.map(s => `<option value="${s}" ${q.status===s?'selected':''}>${s}</option>`).join('')}
                        </select>
                        <button type="button" data-q-del="${esc(q.id)}" class="rounded border border-seal/35 px-2 py-1 text-[11px] font-semibold text-seal hover:bg-[#f2e6e1]">Xóa</button>
                      </div>
                    </div>
                    <div class="text-xs text-ink/80 flex flex-wrap gap-x-4 gap-y-1">
                      <span><strong>Bên giao:</strong> ${esc(q.giver || 'Chưa rõ')}</span>
                      <span><strong>Phần thưởng:</strong> ${esc(q.reward || 'Chưa cập nhật')}</span>
                    </div>
                    ${q.note ? `<p class="text-[11px] text-ink-muted italic">${esc(q.note)}</p>` : ''}
                  </div>`;
              }).join('') : `<div class="rounded border border-dashed border-ink/20 bg-[#f6f1e6] p-6 text-center text-xs text-ink-muted">Không có nhiệm vụ nào ở trạng thái này.</div>`}
            </div>

            ${synced.length ? `
              <div class="border-t border-ink/10 pt-4 space-y-2">
                <div class="text-[11px] font-bold uppercase tracking-wider text-pine">Nhiệm vụ QTV ghi nhận (${synced.length})</div>
                ${synced.map(sq => `
                  <div class="rounded border border-pine/20 bg-[#e3ece6]/60 px-3 py-2 text-xs flex flex-wrap justify-between gap-2">
                    <span><strong>${esc(sq.type)}</strong> · Thưởng: ${esc(sq.reward)}</span>
                    <span class="acc-badge acc-badge-ok">${esc(sq.status)}</span>
                  </div>`).join('')}
              </div>` : ''}
          </div>
        </div>
      `;

      renderMyQuests(acc);
      box.querySelector('#quest-filter-st')?.addEventListener('change', (e) => {
        questFilterStatus = e.target.value;
        renderSubQuests(acc);
      });
      box.querySelector('#acc-quest-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        acc.quests = acc.quests || [];
        acc.quests.unshift({
          id: 'pq_' + Date.now(),
          title: String(fd.get('title') || '').trim(),
          type: String(fd.get('type') || 'Nhiệm vụ'),
          giver: String(fd.get('giver') || 'QTV NV').trim(),
          reward: String(fd.get('reward') || 'Chưa cập nhật').trim(),
          status: 'Đang thực hiện',
          note: String(fd.get('note') || '').trim()
        });
        saveStore();
        renderDashboard(acc);
        toast('Đã thêm nhiệm vụ mới.');
      });
      box.querySelectorAll('[data-q-status]').forEach(sel => {
        sel.addEventListener('change', () => {
          const q = (acc.quests || []).find(x => x.id === sel.dataset.qStatus);
          if (q) { q.status = sel.value; saveStore(); renderDashboard(acc); }
        });
      });
      box.querySelectorAll('[data-q-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          acc.quests = (acc.quests || []).filter(x => x.id !== btn.dataset.qDel);
          saveStore();
          renderDashboard(acc);
        });
      });
    }

    // ---- SUB 5: NƠI NGỤ (KHUNG SƯỜN CHỜ FILE TRANG TRÍ) ----
    function renderArchPlanCards(list) {
      return list.map(p => {
        const when = p.updatedAt ? new Date(p.updatedAt).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' }) : '';
        const saved = p.updatedAt ? `${p.itemCount} công trình · lưu ${esc(when)}` : 'Chưa có bản vẽ';
        return `
          <a href="/kien-truc?plan=${encodeURIComponent(p.key)}" class="noingu-slot block p-4 text-left space-y-1.5 no-underline">
            <div class="flex items-center justify-between gap-2">
              <span class="font-cjk text-lg font-bold text-pine">${p.scope === 'clan' ? '族' : '院'}</span>
              <span class="text-[10px] font-semibold uppercase text-ink-muted">${p.scope === 'clan' && !p.canEdit ? 'Chỉ xem' : 'Chỉnh sửa'}</span>
            </div>
            <div class="font-serif-title text-sm font-bold text-ink">${esc(p.label)}</div>
            ${p.name ? `<div class="text-[11px] font-semibold text-seal">${esc(p.name)}</div>` : ''}
            <div class="text-[10px] text-ink-muted leading-snug">${saved}</div>
            <div class="pt-1 text-[11px] font-bold text-pine">Mở bản vẽ →</div>
          </a>`;
      }).join('');
    }

    function renderSubNoiNgu(acc) {
      const box = document.getElementById('acc-sub-body');
      if (!acc.noiNgu) acc.noiNgu = makeDefaultNoiNgu(acc.faction);
      const nn = acc.noiNgu;
      const room = nn.rooms[selectedZone] || { theme: 'Mộc mạc cổ phong', note: '' };
      const curZoneMeta = NOINGU_ZONES.find(z => z.id === selectedZone) || NOINGU_ZONES[0];

      box.innerHTML = `
        <div class="paper-card p-6 space-y-5 border-t-4 border-t-silk-gold">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-ink/10 pb-4">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[11px] text-ink-muted">Gợi ý theo mảng <strong>${esc(acc.faction)}</strong></span>
              </div>
              <h4 class="mt-1.5 font-serif-title text-xl font-bold text-ink">Nơi Ngụ — ${esc(nn.estateName)}</h4>
              <p class="text-xs text-ink-muted">Bạn có thể ghi chú bố cục tạm thời ngay bây giờ; khi bạn tải file trang trí chính thức lên, danh mục đồ nội thất sẽ được gắn trực tiếp vào 6 khu vực này.</p>
            </div>
            <label class="shrink-0 inline-flex cursor-pointer items-center justify-center rounded border border-pine/40 bg-[#ebe3d2] px-3 py-1.5 text-xs font-semibold text-ink hover:bg-[#e2d7c2]">
              Nhập dữ liệu Nơi Ngụ (JSON)
              <input id="noingu-import-file" type="file" accept=".json,application/json" class="hidden" />
            </label>
          </div>

          <!-- Doanh tạo kiến trúc: opens the builder page (/kien-truc) for each plan this account has -->
          <div class="acc-inner-box p-5 space-y-3">
            <div>
              <div class="text-[10px] uppercase tracking-wider text-ink-muted">Doanh tạo · <span class="font-cjk">營造</span></div>
              <h5 class="font-serif-title text-lg font-bold text-ink">Xây dựng kiến trúc hậu viện</h5>
              <p class="text-xs text-ink-muted">Lát nền, dựng tường, cổng, nhà và cảnh quan trên bản vẽ. Mỗi tài khoản có một bản vẽ cá nhân; mỗi gia tộc có một bản vẽ chung do Gia chủ và Quản lý A chỉnh sửa.</p>
            </div>
            <div id="noingu-arch-list" class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              ${renderArchPlanCards([{ key: 'personal', scope: 'personal', label: 'Hậu viện cá nhân', canEdit: true, itemCount: 0, updatedAt: null, name: '' }])}
            </div>
          </div>

          <div class="grid gap-6 lg:grid-cols-12 items-start">
            <!-- 6-Room Layout Grid -->
            <div class="lg:col-span-7 space-y-3">
              <div class="flex flex-wrap items-center gap-2.5 text-xs">
                <label class="font-semibold text-ink-muted">Tên dinh cơ / viện:</label>
                <input id="noingu-estate-name" value="${esc(nn.estateName)}" class="acc-input w-full sm:w-64 py-1.5" />
                <button type="button" id="noingu-save-name" class="rounded-[2px] bg-pine px-3.5 py-2 text-xs font-bold text-silk-light hover:bg-pine-mid transition">Lưu tên</button>
              </div>

              <div class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                ${NOINGU_ZONES.map(z => {
                  const r = nn.rooms[z.id] || {};
                  const active = z.id === selectedZone;
                  return `
                    <button type="button" data-nn-zone="${z.id}" class="noingu-slot p-4 text-left space-y-2 ${active ? 'selected' : ''}">
                      <div class="flex items-center justify-between">
                        <span class="font-cjk text-lg font-bold text-pine">${z.cjk}</span>
                        <span class="text-[10px] font-semibold uppercase text-ink-muted">${r.note ? 'Đã ghi chú' : 'Trống'}</span>
                      </div>
                      <div class="font-serif-title text-sm font-bold text-ink">${z.name}</div>
                      <div class="text-[10px] text-ink-muted leading-snug">${z.hint}</div>
                      ${r.theme ? `<div class="pt-1 text-[10px] font-semibold text-seal">${esc(r.theme)}</div>` : ''}
                    </button>`;
                }).join('')}
              </div>
            </div>

            <!-- Room Detail Editor -->
            <form id="noingu-room-form" class="acc-inner-box lg:col-span-5 p-5 space-y-3.5">
              <div class="flex items-center justify-between border-b border-ink/10 pb-2">
                <div>
                  <div class="text-[10px] uppercase tracking-wider text-ink-muted">Đang chỉnh khu vực</div>
                  <h5 class="font-serif-title text-lg font-bold text-ink">${curZoneMeta.name} (${curZoneMeta.cjk})</h5>
                </div>
              </div>
              <div>
                <label class="acc-label">Chủ đề trang trí tạm thời</label>
                <select name="theme" class="acc-input">
                  ${['Mộc mạc cổ phong', 'Tùng Lâm Tĩnh Nhã', 'Hoa Điểu Thanh Lệ', 'Kim Bích Huy Hoàng', 'Thủy Mặc Sơn Thủy'].map(th => `<option value="${th}" ${room.theme===th?'selected':''}>${th}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="acc-label">Ý tưởng / Vật phẩm muốn đặt</label>
                <textarea name="note" rows="4" placeholder="vd: Treo tranh sơn thủy phía bắc, đặt bàn trà gỗ lê sát cửa sổ..." class="acc-input">${esc(room.note || '')}</textarea>
              </div>
              <button type="submit" class="w-full rounded bg-pine py-2 text-xs font-bold text-silk-light hover:bg-pine-mid">Lưu ghi chú khu vực</button>
              <div class="text-[10px] text-ink-muted">Cập nhật gần nhất: ${esc(nn.updatedAt || nowVN())}</div>
            </form>
          </div>
        </div>
      `;

      // The saved plans come from Lovable Cloud; until they arrive the personal card stands in.
      window.PHH_CLOUD?.arch?.overview().then(list => {
        const el = box.querySelector('#noingu-arch-list');
        if (el && list.length) el.innerHTML = renderArchPlanCards(list);
      }).catch(() => {});

      box.querySelector('#noingu-save-name')?.addEventListener('click', () => {
        const v = box.querySelector('#noingu-estate-name')?.value.trim();
        if (v) {
          nn.estateName = v;
          nn.updatedAt = nowVN();
          saveStore();
          renderSubNoiNgu(acc);
          toast('Đã lưu tên Nơi Ngụ.');
        }
      });

      box.querySelectorAll('[data-nn-zone]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedZone = btn.dataset.nnZone;
          renderSubNoiNgu(acc);
        });
      });

      box.querySelector('#noingu-room-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        nn.rooms[selectedZone] = {
          theme: String(fd.get('theme') || 'Mộc mạc cổ phong'),
          note: String(fd.get('note') || '').trim()
        };
        nn.updatedAt = nowVN();
        saveStore();
        renderSubNoiNgu(acc);
        toast(`Đã lưu ghi chú cho khu vực ${curZoneMeta.name}.`);
      });

      box.querySelector('#noingu-import-file')?.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const parsed = JSON.parse(ev.target.result);
            nn.importedData = parsed;
            if (parsed.estateName) nn.estateName = String(parsed.estateName);
            if (parsed.rooms && typeof parsed.rooms === 'object') {
              nn.rooms = Object.assign({}, nn.rooms, parsed.rooms);
            }
            nn.updatedAt = nowVN();
            saveStore();
            renderSubNoiNgu(acc);
            toast('Đã nhập dữ liệu Nơi Ngụ từ JSON.');
          } catch (err) {
            toast('Tệp JSON Nơi Ngụ không hợp lệ.');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });
    }

    // ---- SUB 6: ĐIỂM BẢO HỘ & TRƯỜNG CANH LỆNH ----
    function renderSubDefense(acc) {
      const box = document.getElementById('acc-sub-body');
      const p = ensureProtection(acc);
      const calc = calcProtection(p);
      const a = acc.assets || (acc.assets = { hb: 0, hk: 0, phuBac: 0, cd: 0, stipendHB: 0, deeds: 0 });
      // On a server wallet only staff set scores and guards; the player keeps the place and target count.
      const locked = !canEditOwnLedger(acc);
      const ro = locked ? 'readonly' : '';
      const syncMatch = locked ? null : readAdminSyncProtection(acc.identity);

      box.innerHTML = `
        <div class="space-y-6">
          ${syncMatch ? `
            <div class="paper-card p-4 border-l-4 border-l-silk-gold flex flex-wrap items-center justify-between gap-3">
              <div class="text-xs text-ink/90">
                <strong class="text-pine">Phát hiện hồ sơ QTV trùng tên:</strong>
                ${esc(syncMatch.name)} · TVCN: <strong>${Number(syncMatch.tvcn) || 0}</strong> · BHDD: <strong>${Number(syncMatch.bhdd) || 0}</strong>
                · TS:${Number(syncMatch.tusi) || 0} · AV:${Number(syncMatch.amve) || 0} · TV:${Number(syncMatch.thive) || 0}
              </div>
              <button type="button" id="acc-sync-mtad-btn" class="rounded-[2px] bg-pine px-3.5 py-1.5 text-xs font-bold text-silk-light hover:bg-pine-mid transition">
                Đồng bộ từ hồ sơ QTV
              </button>
            </div>` : ''}

          <!-- 4 Summary Tiles -->
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div class="paper-card p-4 border-t-4 border-t-pine">
              <div class="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Tổng Điểm Bảo Hộ (ĐBH)</div>
              <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${fmtScore(calc.totalDBH)} <span class="text-xs font-normal text-ink-muted">đ</span></div>
              <div class="mt-1 text-[11px] text-ink-muted">TVCN + BHCN + BHDD${p.targets === 2 ? ' (÷2)' : ''}</div>
            </div>
            <div class="paper-card p-4 border-t-4 border-t-silk-gold">
              <div class="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Tự vệ (TVCN) &amp; BHCN</div>
              <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${fmtScore(p.tvcn + calc.bhcnForce)} <span class="text-xs font-normal text-ink-muted">đ</span></div>
              <div class="mt-1 text-[11px] text-ink-muted">TVCN: ${fmtScore(p.tvcn)} · Lực lượng: ${fmtScore(calc.bhcnForce)}</div>
            </div>
            <div class="paper-card p-4 border-t-4 border-t-pine-mid">
              <div class="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Bảo hộ địa điểm (BHDD)</div>
              <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${fmtScore(calc.effectiveBhdd)} <span class="text-xs font-normal text-ink-muted">đ</span></div>
              <div class="mt-1 text-[11px] text-ink-muted">Cơ bản: ${fmtScore(p.bhdd)} · Lực lượng: ${fmtScore(calc.bhddForce)}</div>
            </div>
            <div class="paper-card p-4 border-t-4 border-t-seal">
              <div class="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Quân số Trường Canh Lệnh</div>
              <div class="mt-1 font-serif-title text-2xl font-bold text-ink">${fmtNum(calc.totalUnits)} <span class="text-xs font-normal text-ink-muted">người</span></div>
              <div class="mt-1 text-[11px] text-ink-muted">TS:${p.tusi} · AV:${p.amve} · TV:${p.thive} · HV:${p.hove} · GĐ:${p.giadinh}</div>
            </div>
          </div>

          <div class="grid gap-6 lg:grid-cols-12 items-start">
            <!-- Form cập nhật Điểm bảo hộ & Lực lượng -->
            <form id="acc-prot-form" class="paper-card p-6 lg:col-span-7 space-y-4 border-t-4 border-t-pine">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-2.5">
                <h4 class="font-serif-title text-lg font-bold text-ink">Điểm Bảo Hộ &amp; Lực Lượng Hiện Có</h4>
                <button type="button" id="acc-open-mtad-defense" class="text-[11px] font-bold text-pine underline hover:text-seal">Xem bảng quy định đầy đủ</button>
              </div>
              <div class="grid gap-3.5 sm:grid-cols-3">
                <div>
                  <label class="acc-label">TVCN (QTV ấn định)</label>
                  <input name="tvcn" type="number" min="0" step="1" value="${p.tvcn}" ${ro} class="acc-input" />
                </div>
                <div>
                  <label class="acc-label">BHDD cơ bản (PHH cấp)</label>
                  <input name="bhdd" type="number" min="0" step="1" value="${p.bhdd}" ${ro} class="acc-input" />
                </div>
                <div>
                  <label class="acc-label">Số mục tiêu chia BHDD</label>
                  <select name="targets" class="acc-input">
                    <option value="1" ${p.targets===1?'selected':''}>1 mục tiêu (100%)</option>
                    <option value="2" ${p.targets===2?'selected':''}>2 mục tiêu (chia đôi)</option>
                  </select>
                </div>
              </div>
              <div>
                <label class="acc-label">Địa điểm lưu trú / Ghi chú hiệu lực</label>
                <input name="locationNote" value="${esc(p.locationNote)}" placeholder="vd: Phủ quan viên, Nội đình, Trạch viện riêng..." class="acc-input" />
              </div>
              <div class="border-t border-ink/10 pt-3">
                <div class="text-[11px] font-semibold uppercase tracking-wider text-pine mb-2.5">Lực lượng Trường Canh Lệnh &amp; Túc Vệ đang sở hữu</div>
                <div class="grid gap-3 grid-cols-2 sm:grid-cols-3">
                  <div>
                    <label class="acc-label">Tử sĩ (20đ BHCN)</label>
                    <input name="tusi" type="number" min="0" value="${p.tusi}" ${ro} class="acc-input" />
                  </div>
                  <div>
                    <label class="acc-label">Ám vệ (12đ BHCN)</label>
                    <input name="amve" type="number" min="0" value="${p.amve}" ${ro} class="acc-input" />
                  </div>
                  <div>
                    <label class="acc-label">Thị vệ (8đ BHCN)</label>
                    <input name="thive" type="number" min="0" value="${p.thive}" ${ro} class="acc-input" />
                  </div>
                  <div>
                    <label class="acc-label">Hộ vệ (5đ BHDD)</label>
                    <input name="hove" type="number" min="0" value="${p.hove}" ${ro} class="acc-input" />
                  </div>
                  <div>
                    <label class="acc-label">Gia đinh (3đ BHDD)</label>
                    <input name="giadinh" type="number" min="0" value="${p.giadinh}" ${ro} class="acc-input" />
                  </div>
                  <div>
                    <label class="acc-label">Túc vệ (0,2đ BHDD)</label>
                    <input name="tucve" type="number" min="0" value="${p.tucve}" ${ro} class="acc-input" />
                  </div>
                </div>
              </div>
              <div class="bg-[#eae1cf] border border-ink/15 p-3 text-[11px] text-ink/85 leading-relaxed">
                Khi nhập cung, số lượng <strong>Tử sĩ / Ám vệ / Thị vệ</strong> mặc định bằng 0 đối với người chơi không ngụ tại đó (trừ tình tiết mạch đặc biệt). Hóa đơn gửi về gia tộc quá <strong>72 giờ</strong> chưa thanh toán sẽ tự hủy đơn.
              </div>
              <button type="submit" class="rounded bg-pine px-5 py-2 text-xs font-bold text-silk-light hover:bg-pine-mid transition">Lưu cập nhật bảo hộ</button>
            </form>

            <!-- Form đặt mua Trường Canh Lệnh -->
            <form id="acc-tcl-order-form" class="paper-card p-6 lg:col-span-5 space-y-4 border-t-4 border-t-silk-gold">
              <div class="border-b border-ink/10 pb-2.5">
                <h4 class="font-serif-title text-lg font-bold text-ink">Đặt Lệnh Trường Canh Lệnh</h4>
                <p class="mt-0.5 text-[11px] text-ink-muted">Số dư hiện tại: <strong>${fmtNum(a.hk)} HK</strong> · <strong>${fmtNum(a.hb)} HB</strong></p>
              </div>
              <div>
                <label class="acc-label">Chọn lực lượng</label>
                <select id="tcl-unit-select" name="unitKey" class="acc-input">
                  ${TCL_CATALOG.filter(u => u.key !== 'tucve').map(u => `<option value="${u.key}">${u.name} (${u.pts}đ ${u.type} · ${u.hk} HK + ${fmtNum(u.hb)} HB)</option>`).join('')}
                </select>
              </div>
              <div class="grid gap-3 sm:grid-cols-2">
                <div>
                  <label class="acc-label">Số lượng</label>
                  <input id="tcl-qty-input" name="qty" type="number" min="1" max="99" value="1" class="acc-input" />
                </div>
                <div>
                  <label class="acc-label">Thanh toán</label>
                  <select name="payMode" class="acc-input">
                    <option value="self">Cá nhân tự thanh toán</option>
                    <option value="family">Gửi hóa đơn gia tộc (quỹ trả HB, bạn trả HK, hạn 72h)</option>
                  </select>
                </div>
              </div>
              <div id="tcl-cost-preview" class="rounded-[2px] border border-silk-gold/55 bg-[#f4ebd4]/80 px-3 py-2 text-xs font-semibold text-[#7a5219]">
                Tổng chi phí: 65 HK + 1.000 HB
              </div>
              <div>
                <label class="acc-label">Ghi chú (tùy chọn)</label>
                <input name="note" placeholder="vd: Hộ tống dự yến, tăng cường phủ trạch..." class="acc-input" />
              </div>
              <button type="submit" class="w-full rounded bg-seal py-2 text-xs font-bold text-silk-light hover:opacity-95 transition">Ghi nhận đơn Trường Canh Lệnh</button>
            </form>
          </div>

          <!-- Bảng tham chiếu Trường Canh Lệnh -->
          <div class="paper-card p-6 space-y-3">
            <h4 class="font-serif-title text-lg font-bold text-ink">Bảng Tham Chiếu Nhanh Trường Canh Lệnh &amp; Túc Vệ</h4>
            <div class="overflow-x-auto border border-ink/15">
              <table class="w-full text-left text-xs border-collapse">
                <thead class="bg-[#1e3e33] text-[#e8cfa1] uppercase tracking-wider text-[10px]">
                  <tr>
                    <th class="px-3 py-2 border-b border-silk-gold/30">Lực lượng</th>
                    <th class="px-3 py-2 border-b border-silk-gold/30 text-center">Loại điểm</th>
                    <th class="px-3 py-2 border-b border-silk-gold/30 text-center">Điểm / người</th>
                    <th class="px-3 py-2 border-b border-silk-gold/30 text-center">Đang có</th>
                    <th class="px-3 py-2 border-b border-silk-gold/30 text-center">Đơn giá</th>
                    <th class="px-3 py-2 border-b border-silk-gold/30">Ghi chú phạm vi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-ink/10 bg-[#f2eadc]">
                  ${TCL_CATALOG.map((u, idx) => `
                    <tr class="${idx%2?'bg-[#eae1cf]':'bg-[#f2eadc]'}">
                      <td class="px-3 py-2 font-semibold text-ink">${u.name}</td>
                      <td class="px-3 py-2 text-center">${u.type}</td>
                      <td class="px-3 py-2 text-center font-bold">${fmtScore(u.pts)}</td>
                      <td class="px-3 py-2 text-center font-bold text-pine">${p[u.key] || 0}</td>
                      <td class="px-3 py-2 text-center whitespace-nowrap">${u.key==='tucve' ? 'Triều đình ban' : `${u.hk} HK + ${fmtNum(u.hb)} HB`}</td>
                      <td class="px-3 py-2 text-ink/85">${u.note}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Nhật ký đơn Trường Canh Lệnh -->
          <div class="paper-card p-6 space-y-3">
            <h4 class="font-serif-title text-lg font-bold text-ink">Lịch Sử Đơn Trường Canh Lệnh (${p.orders.length})</h4>
            ${p.orders.length ? `
              <div class="overflow-x-auto border border-ink/15">
                <table class="w-full text-left text-xs border-collapse">
                  <thead class="bg-[#1e3e33] text-[#e8cfa1] uppercase tracking-wider text-[10px]">
                    <tr>
                      <th class="px-3 py-2 border-b border-silk-gold/30">Thời gian</th>
                      <th class="px-3 py-2 border-b border-silk-gold/30">Lực lượng</th>
                      <th class="px-3 py-2 border-b border-silk-gold/30 text-center">Chi phí</th>
                      <th class="px-3 py-2 border-b border-silk-gold/30 text-center">Trạng thái</th>
                      <th class="px-3 py-2 border-b border-silk-gold/30">Ghi chú</th>
                      <th class="px-3 py-2 border-b border-silk-gold/30"></th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-ink/10 bg-[#f2eadc]">
                    ${p.orders.map(o => `
                      <tr>
                        <td class="px-3 py-2 whitespace-nowrap text-ink-muted">${esc(o.time)}</td>
                        <td class="px-3 py-2 font-semibold text-ink">${esc(o.unitName)} × ${Number(o.qty) || 1}</td>
                        <td class="px-3 py-2 text-center whitespace-nowrap">${fmtNum(o.hk)} HK + ${fmtNum(o.hb)} HB</td>
                        <td class="px-3 py-2 text-center"><span class="acc-badge ${o.status==='Đã thanh toán'?'acc-badge-ok':'acc-badge-wait'}">${esc(o.status)}</span></td>
                        <td class="px-3 py-2 text-ink/85">${esc(o.note || '—')}</td>
                        <td class="px-3 py-2 text-right whitespace-nowrap space-x-2">
                          ${!isServerWallet(acc) && o.status !== 'Đã thanh toán' ? `<button type="button" data-tcl-paid="${esc(o.id)}" class="text-pine font-semibold hover:underline">Đánh dấu đã trả</button>` : ''}
                          ${isServerWallet(acc) ? '' : `<button type="button" data-tcl-del="${esc(o.id)}" class="text-seal hover:underline">Xóa</button>`}
                        </td>
                      </tr>`).join('')}
                  </tbody>
                </table>
              </div>` : `<p class="text-xs text-ink-muted">Chưa có đơn Trường Canh Lệnh nào được ghi nhận.</p>`}
          </div>
          ${isServerWallet(acc) ? '<div data-rules="lend"></div><div data-rules="dhc"></div>' : ''}
        </div>
      `;
      if (window.PHH_RULES_UI) window.PHH_RULES_UI.scan(box, { acc, say: toast });

      const updateCostPreview = () => {
        const uKey = box.querySelector('#tcl-unit-select')?.value;
        const qty = Math.max(1, Number(box.querySelector('#tcl-qty-input')?.value) || 1);
        const unit = TCL_CATALOG.find(u => u.key === uKey);
        const pv = box.querySelector('#tcl-cost-preview');
        if (unit && pv) {
          pv.textContent = `Tổng chi phí: ${fmtNum(unit.hk * qty)} HK + ${fmtNum(unit.hb * qty)} HB (+${fmtScore(unit.pts * qty)}đ ${unit.type})`;
        }
      };
      box.querySelector('#tcl-unit-select')?.addEventListener('change', updateCostPreview);
      box.querySelector('#tcl-qty-input')?.addEventListener('input', updateCostPreview);
      updateCostPreview();

      box.querySelector('#acc-open-mtad-defense')?.addEventListener('click', () => {
        if (typeof switchTab === 'function') switchTab('minhtranh');
        setTimeout(() => {
          document.querySelector('[data-mtad-sub="defense"]')?.click();
        }, 60);
      });

      box.querySelector('#acc-sync-mtad-btn')?.addEventListener('click', () => {
        if (!syncMatch) return;
        p.tvcn = Math.max(0, Number(syncMatch.tvcn) || 0);
        p.bhdd = Math.max(0, Number(syncMatch.bhdd) || 0);
        p.tusi = Math.max(0, Number(syncMatch.tusi) || 0);
        p.amve = Math.max(0, Number(syncMatch.amve) || 0);
        p.thive = Math.max(0, Number(syncMatch.thive) || 0);
        saveStore();
        renderDashboard(acc);
        toast('Đã đồng bộ TVCN, BHDD và lực lượng từ hồ sơ QTV.');
      });

      box.querySelector('#acc-prot-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (!locked) {
          p.tvcn = Math.max(0, Number(fd.get('tvcn')) || 0);
          p.bhdd = Math.max(0, Number(fd.get('bhdd')) || 0);
        }
        p.targets = Number(fd.get('targets')) === 2 ? 2 : 1;
        p.locationNote = String(fd.get('locationNote') || '').trim();
        if (!locked) {
        p.tusi = Math.max(0, Number(fd.get('tusi')) || 0);
        p.amve = Math.max(0, Number(fd.get('amve')) || 0);
        p.thive = Math.max(0, Number(fd.get('thive')) || 0);
        p.hove = Math.max(0, Number(fd.get('hove')) || 0);
        p.giadinh = Math.max(0, Number(fd.get('giadinh')) || 0);
        p.tucve = Math.max(0, Number(fd.get('tucve')) || 0);
        }
        saveStore();
        renderDashboard(acc);
        toast('Đã lưu cập nhật Điểm Bảo Hộ & lực lượng Trường Canh Lệnh.');
      });

      box.querySelector('#acc-tcl-order-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const unitKey = String(fd.get('unitKey') || 'tusi');
        const qty = Math.max(1, Math.min(99, Number(fd.get('qty')) || 1));
        const payMode = String(fd.get('payMode') || 'self');
        const note = String(fd.get('note') || '').trim();
        const unit = TCL_CATALOG.find(u => u.key === unitKey);
        if (!unit) return;
        if (isServerWallet(acc)) {
          runBank(() => cloudApi().bank.hire(unitKey, qty, payMode === 'family', note), payMode === 'family'
            ? `Đã gửi hóa đơn ${unit.name} × ${qty} về gia tộc (hạn 72 giờ).`
            : `Đã thuê ${qty} ${unit.name}.`);
          return;
        }
        const costHK = unit.hk * qty;
        const costHB = unit.hb * qty;

        if (payMode === 'self') {
          if ((Number(a.hk) || 0) < costHK || (Number(a.hb) || 0) < costHB) {
            toast(`Số dư chưa đủ (cần ${fmtNum(costHK)} HK + ${fmtNum(costHB)} HB).`);
            return;
          }
          a.hk = (Number(a.hk) || 0) - costHK;
          a.hb = (Number(a.hb) || 0) - costHB;
          p[unitKey] = (Number(p[unitKey]) || 0) + qty;
          if (!Array.isArray(acc.transactions)) acc.transactions = [];
          if (costHK > 0) acc.transactions.unshift({ id: 'ptx_hk_' + Date.now(), time: nowVN(), currency: 'HK', amount: -costHK, category: 'Trường Canh Lệnh', reason: `Thuê ${unit.name} (x${qty})`, note });
          if (costHB > 0) acc.transactions.unshift({ id: 'ptx_hb_' + Date.now(), time: nowVN(), currency: 'HB', amount: -costHB, category: 'Trường Canh Lệnh', reason: `Thuê ${unit.name} (x${qty})`, note });
          p.orders.unshift({ id: 'tcl_' + Date.now(), time: nowVN(), unitKey, unitName: unit.name, qty, hk: costHK, hb: costHB, payMode: 'self', status: 'Đã thanh toán', note });
          saveStore();
          renderDashboard(acc);
          toast(`Đã thanh toán và thêm ${qty} ${unit.name} vào lực lượng bảo hộ.`);
        } else {
          p.orders.unshift({ id: 'tcl_' + Date.now(), time: nowVN(), unitKey, unitName: unit.name, qty, hk: costHK, hb: costHB, payMode: 'family', status: 'Chờ gia tộc thanh toán (72h)', note });
          saveStore();
          renderDashboard(acc);
          toast(`Đã ghi nhận hóa đơn ${unit.name} × ${qty} gửi về gia tộc (hạn 72 giờ).`);
        }
      });

      box.querySelectorAll('[data-tcl-paid]').forEach(btn => {
        btn.addEventListener('click', () => {
          const o = p.orders.find(x => x.id === btn.dataset.tclPaid);
          if (!o) return;
          o.status = 'Đã thanh toán';
          p[o.unitKey] = (Number(p[o.unitKey]) || 0) + (Number(o.qty) || 1);
          saveStore();
          renderDashboard(acc);
          toast(`Đã xác nhận thanh toán và cộng ${o.qty} ${o.unitName}.`);
        });
      });

      box.querySelectorAll('[data-tcl-del]').forEach(btn => {
        btn.addEventListener('click', () => {
          p.orders = p.orders.filter(x => x.id !== btn.dataset.tclDel);
          saveStore();
          renderSubDefense(acc);
          toast('Đã xóa đơn khỏi lịch sử.');
        });
      });
    }

    function render() {
      updateNavIndicator();
      renderHeaderActions();
      const cur = getCurrent();
      if (!cur) renderAuth();
      else renderDashboard(cur);
    }

    window.PHH_SYNC_ACCOUNT_NAV = function () {
      updateNavIndicator();
      const cur = getCurrent();
      if (!cur && authMode === 'login') {
        renderAuth();
      }
    };
    window.PHH_SET_AUTH_MODE = function (mode) {
      authMode = mode === 'register' ? 'register' : 'login';
      render();
    };
    window.PHH_OPEN_UNIFIED_LOGIN = function () {
      authMode = 'login';
      render();
      if (typeof switchTab === 'function') switchTab('account');
      setTimeout(() => { document.getElementById('acc-login-user')?.focus(); }, 60);
    };

    // Called after the server changed this account's money, so the page shows the new figures.
    window.PHH_RELOAD_ACCOUNT = function () {
      loadStore();
      render();
    };

    function initAccountTab() {
      loadStore();
      render();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAccountTab);
    } else {
      initAccountTab();
    }
  })();
