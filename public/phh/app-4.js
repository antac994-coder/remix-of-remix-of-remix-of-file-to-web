  (function () {
    'use strict';

    const CB_STORE_KEY = 'phh_clan_bank_v1';
    const ADM_SESSION_KEY = 'phh_admin_session_v1';
    const ADM_STORE_KEY = 'phh_admin_state_v1';
    const ACC_SESSION_KEY = 'phh_player_session_v1';
    const ACC_STORE_KEY = 'phh_player_accounts_v1';

    const TIER_RULES = {
      'Tiểu tộc': { minHB: 5000, initHB: 500 },
      'Trung tộc': { minHB: 7000, initHB: 1000 },
      'Đại tộc': { minHB: 10000, initHB: 1500 }
    };

    const INVOICE_CATS = [
      'Lễ vật dâng quý nhân',
      'Chi tiêu con cháu',
      'Tổ chức tế lễ',
      'Thu mua đất đai',
      'Mua hộ vệ / gia đinh',
      'Hồi môn / sinh lễ',
      'Tổ chức lễ tiệc lớn',
      'Khác'
    ];

    const GUARD_TYPES = [
      { key: 'Tử sĩ', canAssignOC: true, canMovePlace: false, note: 'Nhận chủ OC mới cộng điểm tự vệ; chưa nhận chủ = vô hiệu. Chỉ Gia chủ / Chủ mẫu phân phối.' },
      { key: 'Ám vệ', canAssignOC: true, canMovePlace: false, note: 'Nhận chủ OC mới cộng điểm tự vệ; chưa nhận chủ = vô hiệu. Chỉ Gia chủ / Chủ mẫu phân phối.' },
      { key: 'Thị vệ', canAssignOC: true, canMovePlace: false, note: 'Nhận chủ OC mới cộng điểm tự vệ; chưa nhận chủ = vô hiệu. Chỉ Gia chủ / Chủ mẫu phân phối.' },
      { key: 'Hộ vệ', canAssignOC: false, canMovePlace: true, note: 'Mặc định cộng điểm bảo hộ địa điểm. Chỉ Gia chủ / Chủ mẫu điều động sang địa điểm khác.' },
      { key: 'Gia đinh', canAssignOC: false, canMovePlace: false, note: 'Không chuyển giao hay phân phối; chỉ tính vào điểm bảo hộ địa điểm.' }
    ];

    function nowVN() {
      return new Date().toLocaleString('vi-VN', { hour12: false });
    }

    function uid(prefix) {
      return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    }

    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function fmtHB(n) {
      return Number(n || 0).toLocaleString('vi-VN') + ' HB';
    }

    function notify(msg) {
      if (typeof showToast === 'function') showToast(msg);
      else alert(msg);
    }

    function getRealSession() {
      let isAdmin = false;
      let adminName = '';
      try {
        const sid = sessionStorage.getItem(ADM_SESSION_KEY) || localStorage.getItem(ADM_SESSION_KEY);
        const raw = localStorage.getItem(ADM_STORE_KEY);
        if (sid && raw) {
          const adm = JSON.parse(raw);
          const found = (adm.accounts || []).find(a => a.id === sid && a.active);
          // Acting as QTV here needs the matching permission, which the server also checks.
          if (found && window.PHH_CLOUD && window.PHH_CLOUD.can('clans:supreme')) {
            isAdmin = true;
            adminName = found.displayName || found.username || 'QTV';
          }
        }
      } catch (e) {}

      let player = null;
      try {
        const psid = sessionStorage.getItem(ACC_SESSION_KEY) || localStorage.getItem(ACC_SESSION_KEY);
        const praw = localStorage.getItem(ACC_STORE_KEY);
        if (psid && praw) {
          const list = JSON.parse(praw);
          if (Array.isArray(list)) {
            player = list.find(a => a.id === psid) || null;
          }
        }
      } catch (e) {}

      return { isAdmin, adminName, player };
    }

    function getPlayerAccounts() {
      try {
        const raw = localStorage.getItem(ACC_STORE_KEY);
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list : [];
      } catch (e) {
        return [];
      }
    }

    function deductPlayerWallet(playerId, amountHB, note) {
      try {
        const raw = localStorage.getItem(ACC_STORE_KEY);
        if (!raw) return false;
        const list = JSON.parse(raw);
        if (!Array.isArray(list)) return false;
        const acc = list.find(a => a.id === playerId);
        if (!acc) return false;
        if (!acc.assets) acc.assets = { hb: 0, hk: 0, phuBac: 0, cd: 0, stipendHB: 0, deeds: 0 };
        if (Number(acc.assets.hb || 0) < amountHB) return false;
        acc.assets.hb = Number(acc.assets.hb || 0) - amountHB;
        if (!Array.isArray(acc.transactions)) acc.transactions = [];
        acc.transactions.unshift({
          id: uid('ptx'),
          time: nowVN(),
          currency: 'HB',
          amount: -amountHB,
          type: 'Góp quỹ gia tộc',
          note: note
        });
        localStorage.setItem(ACC_STORE_KEY, JSON.stringify(list));
        return true;
      } catch (e) {
        return false;
      }
    }

    function defaultBankState() {
      return {
        clans: [
          {
            id: 'clan_demo_tham',
            name: '[Mẫu] Thẩm Gia',
            tier: 'Trung tộc',
            hq: 'Đông Thị — Phủ đệ Thẩm thị',
            balanceHB: 8250,
            merit: 180,
            locked: false,
            createdAt: '2026-12-20 09:00:00',
            createdBy: 'QTV',
            head: { id: 'm_head', name: 'Thẩm Thanh Hòa' },
            managerA: { id: 'm_a', name: 'Thẩm Minh Nguyệt' },
            members: [
              { id: 'm_head', name: 'Thẩm Thanh Hòa', title: 'Gia chủ' },
              { id: 'm_a', name: 'Thẩm Minh Nguyệt', title: 'Chủ mẫu / Quản lý A' },
              { id: 'm_mem1', name: 'Thẩm Trường An', title: 'Tộc nhân' },
              { id: 'm_mem2', name: 'Thẩm Vãn Ninh', title: 'Tộc nhân' }
            ],
            transactions: [
              { id: 'tx_d1', time: '2026-12-20 09:00:00', type: 'init', amount: 1000, balanceAfter: 1000, actor: 'QTV', note: 'Cấp gia sản ban đầu (Trung tộc)' },
              { id: 'tx_d2', time: '2026-12-21 14:20:00', type: 'deposit', amount: 8000, balanceAfter: 9000, actor: 'Thẩm Thanh Hòa', note: 'Góp bổng lộc tháng & thu nhập phủ đệ' },
              { id: 'tx_d3', time: '2026-12-22 18:10:00', type: 'invoice_paid', amount: -750, balanceAfter: 8250, actor: 'Thẩm Minh Nguyệt', note: 'Duyệt hoá đơn #HD-01 của Thẩm Trường An — Mua lễ vật dâng quý nhân' }
            ],
            invoices: [
              {
                id: 'inv_d1',
                code: 'HD-01',
                time: '2026-12-22 11:00:00',
                requester: 'Thẩm Trường An',
                item: 'Bộ trà ngọc & lụa gấm',
                vendor: 'Cơ sở trên website',
                category: 'Lễ vật dâng quý nhân',
                amount: 750,
                note: 'Đã lên bài role tại Vạn Hoa Các',
                status: 'paid',
                decidedBy: 'Thẩm Minh Nguyệt',
                decidedAt: '2026-12-22 18:10:00',
                decisionNote: 'Đã duyệt chi, hàng chuyển vào tráp lễ.'
              },
              {
                id: 'inv_d2',
                code: 'HD-02',
                time: '2026-12-23 19:30:00',
                requester: 'Thẩm Vãn Ninh',
                item: 'Đèn lồng & trầm hương tế tổ',
                vendor: 'Hàng quán thông thường',
                category: 'Tổ chức tế lễ',
                amount: 420,
                note: 'Cần giải ngân trước lễ tế cuối tháng (trong 24h)',
                status: 'pending',
                decidedBy: '',
                decidedAt: '',
                decisionNote: ''
              }
            ],
            deeds: [
              { id: 'deed_d1', name: 'Phủ đệ Thẩm thị (Chính trạch)', location: 'Phường Vĩnh An', valueHB: 3500, note: 'Địa bạ chung gia tộc — không cầm cố/cho thuê' }
            ],
            gifts: [
              { id: 'gift_d1', name: 'Bình ngọc lưu ly (Ngự ban)', source: 'Hoàng gia ban', qty: 1, status: 'Trong tráp', note: 'Chỉ xuất khi có tình tiết role & quản lý duyệt' }
            ],
            guards: [
              { id: 'grd_d1', type: 'Tử sĩ', count: 1, defensePts: 18, assignedTo: 'Chưa nhận chủ (Vô hiệu)' },
              { id: 'grd_d2', type: 'Hộ vệ', count: 2, defensePts: 20, assignedTo: 'Phủ đệ Thẩm thị' },
              { id: 'grd_d3', type: 'Gia đinh', count: 6, defensePts: 18, assignedTo: 'Phủ đệ Thẩm thị (cố định)' }
            ]
          }
        ]
      };
    }

    let bankState = null;
    let activeClanId = '';
    let activeSubTab = 'overview'; // overview | ledger | invoices | assets | guards | admin
    let txFilter = 'all';
    let txSearch = '';

    function loadBank() {
      try {
        const raw = localStorage.getItem(CB_STORE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.clans)) {
            bankState = parsed;
          }
        }
      } catch (e) {}
      // With accounts in use the sample is never shown: an account sees only its own clans.
      if (!bankState) bankState = window.PHH_CLOUD ? { clans: [] } : defaultBankState();
      if (!activeClanId && bankState.clans.length) activeClanId = bankState.clans[0].id;
      if (activeClanId && !bankState.clans.find(c => c.id === activeClanId)) {
        activeClanId = bankState.clans.length ? bankState.clans[0].id : '';
      }
    }

    function saveBank() {
      try {
        localStorage.setItem(CB_STORE_KEY, JSON.stringify(bankState));
      } catch (e) {
        notify('Không thể lưu dữ liệu trình duyệt (dung lượng đầy hoặc bị chặn).');
      }
    }

    function getClan() {
      return bankState.clans.find(c => c.id === activeClanId) || null;
    }

    // The role always comes from the signed-in account: there is no way to act as someone else.
    function resolveActor(clan) {
      const real = getRealSession();
      const api = window.PHH_CLOUD;
      const cloudUser = api ? api.user : null;
      if (real.isAdmin) {
        return { kind: 'qtv', name: real.adminName, label: `QTV — ${real.adminName}`, canManage: true, isHeadOrQTV: true, canDeposit: true, canView: true, playerId: real.player ? real.player.id : null };
      }
      if (cloudUser) {
        const uname = String(cloudUser.username || '').toLowerCase();
        const pname = real.player
          ? (real.player.name || real.player.characterName || real.player.username || uname || 'Người chơi')
          : (uname || 'Người chơi');
        const pid = real.player ? real.player.id : null;
        // Clan roles are tied to the account's username, exactly as the server matches them.
        const isMe = n => uname !== '' && String(n || '').toLowerCase() === uname;
        const isHead = Boolean(clan && clan.head && isMe(clan.head.name));
        const isA = Boolean(clan && clan.managerA && isMe(clan.managerA.name));
        const isMem = Boolean(clan && clan.members.some(m => isMe(m.name)));
        if (isHead) return { kind: 'head', name: pname, label: `Gia chủ — ${pname}`, canManage: true, isHeadOrQTV: true, canDeposit: true, canView: true, playerId: pid };
        if (isA) return { kind: 'managerA', name: pname, label: `Quản lý A — ${pname}`, canManage: true, isHeadOrQTV: false, canDeposit: true, canView: true, playerId: pid };
        if (isMem) return { kind: 'member', name: pname, label: `Thành viên — ${pname}`, canManage: false, isHeadOrQTV: false, canDeposit: true, canView: true, playerId: pid };
        return { kind: 'guest', name: pname, label: `${pname} (chưa thuộc thế lực)`, canManage: false, isHeadOrQTV: false, canDeposit: false, canView: false, playerId: pid };
      }
      return { kind: 'guest', name: 'Khách', label: 'Chưa đăng nhập', canManage: false, isHeadOrQTV: false, canDeposit: false, canView: false, playerId: null };
    }

    // Clan roles are entered as account usernames; a display name gives no access.
    function cleanUsername(v) {
      return String(v || '').trim().replace(/^@+/, '').toLowerCase();
    }
    async function accountExists(username) {
      const api = window.PHH_CLOUD;
      if (!username || !api || !api.usernameAvailable) return false;
      return (await api.usernameAvailable(username)) === false;
    }

    // A signed-in player's fund operations are computed by the server; admins and the
    // signed-out sample keep working on the local document.
    function serverPlayer() {
      const api = window.PHH_CLOUD;
      return Boolean(api && api.user && !api.can('clans:supreme'));
    }

    const BANK_ERRORS = {
      insufficient_funds: 'Không đủ số dư để thực hiện.',
      not_allowed: 'Tài khoản này không được phép thực hiện thao tác.',
      bad_amount: 'Số tiền không hợp lệ.',
      clan_not_found: 'Không tìm thấy thế lực này trên máy chủ.',
      clan_locked: 'Ngân hàng thế lực này đang bị QTV tạm khóa giao dịch.',
      invoice_not_pending: 'Đề nghị này đã được xử lý.',
      requester_short_hk: 'Người đặt không còn đủ Hòa Kim cho đơn này.',
      bad_request: 'Vui lòng nhập đủ nội dung đề nghị.',
      too_many_pending: 'Bạn đang có quá nhiều đề nghị chờ duyệt. Hãy chờ Gia chủ / Quản lý xử lý bớt.'
    };

    let bankBusy = false;
    function runServerBank(promise, okMsg) {
      if (bankBusy) return;
      bankBusy = true;
      promise.then(res => {
        bankBusy = false;
        notify(res.ok ? okMsg : (BANK_ERRORS[res.reason] || 'Máy chủ chưa xử lý được thao tác. Hãy thử lại.'));
      }).catch(() => {
        bankBusy = false;
        notify('Máy chủ chưa xử lý được thao tác. Hãy thử lại.');
      });
    }

    window.PHH_RELOAD_BANK = function () {
      bankState = null;
      loadBank();
      render();
    };

    function pushTx(clan, type, amount, actorName, note) {
      clan.balanceHB = Number(clan.balanceHB || 0) + Number(amount || 0);
      clan.transactions.unshift({
        id: uid('tx'),
        time: nowVN(),
        type,
        amount: Number(amount || 0),
        balanceAfter: clan.balanceHB,
        actor: actorName,
        note
      });
    }

    function renderRoleBar(clan) {
      const actor = resolveActor(clan);
      const badge = document.getElementById('cb-current-role-badge');
      if (badge) badge.textContent = actor.label;

      return actor;
    }

    function renderHeaderActions(actor) {
      const wrap = document.getElementById('cb-header-actions');
      if (!wrap) return;
      wrap.innerHTML = actor.kind === 'qtv'
        ? `<button type="button" id="cb-open-create-clan" class="rounded bg-silk-gold px-3.5 py-2 text-xs font-bold text-[#10241d] hover:bg-silk-light transition">+ Tạo Thế Lực Mới</button>`
        : '';
      const btn = document.getElementById('cb-open-create-clan');
      if (btn) {
        btn.addEventListener('click', () => {
          activeSubTab = 'admin';
          render();
        });
      }
    }

    function renderClanBar(actor) {
      const bar = document.getElementById('cb-clan-bar');
      if (!bar) return;
      let html = '';
      bankState.clans.forEach(c => {
        const active = c.id === activeClanId;
        const lockTag = c.locked ? ' · Đã khóa' : '';
        html += `<button type="button" data-cb-clan="${esc(c.id)}" class="cb-pill ${active ? 'active' : ''} rounded-md px-3.5 py-2 text-xs font-medium">${esc(c.name)} <span class="text-[10px]">(${esc(c.tier)}${lockTag})</span></button>`;
      });
      if (actor.kind === 'qtv') {
        html += `<button type="button" data-cb-sub="admin" class="cb-pill ${activeSubTab === 'admin' ? 'active' : ''} rounded-md px-3 py-2 text-xs font-medium ml-auto">+ Quản trị QTV</button>`;
      }
      if (!bankState.clans.length) {
        html += `<span class="text-xs text-ink-mist italic">Chưa có thế lực nào. QTV hãy bấm "Tạo Thế Lực Mới" để khởi tạo.</span>`;
      }
      bar.innerHTML = html;
      bar.querySelectorAll('[data-cb-clan]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeClanId = btn.dataset.cbClan;
          if (activeSubTab === 'admin' && actor.kind !== 'qtv') activeSubTab = 'overview';
          render();
        });
      });
      const adminBtn = bar.querySelector('[data-cb-sub="admin"]');
      if (adminBtn) {
        adminBtn.addEventListener('click', () => {
          activeSubTab = 'admin';
          render();
        });
      }
    }

    function txTypeMeta(type) {
      const map = {
        init: { label: 'Khởi tạo', cls: 'cb-badge-ok' },
        deposit: { label: 'Nạp quỹ', cls: 'cb-badge-ok' },
        add: { label: 'Cộng thủ công', cls: 'cb-badge-ok' },
        sub: { label: 'Trừ thủ công', cls: 'cb-badge-no' },
        invoice_paid: { label: 'Duyệt đề nghị trừ', cls: 'cb-badge-no' }
      };
      return map[type] || { label: type, cls: 'cb-badge-wait' };
    }

    function renderOverviewCard(clan, actor) {
      const rule = TIER_RULES[clan.tier] || TIER_RULES['Tiểu tộc'];
      const belowMin = clan.balanceHB < rule.minHB;
      const pendingCount = clan.invoices.filter(i => i.status === 'pending').length;
      const totalIn = clan.transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
      const totalOut = clan.transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);

      // Every member contributes from their own wallet; taking money out goes through a request the head or the manager decides.
      const memberRequest = serverPlayer() && !actor.canManage;
      const withdrawRequestHtml = `
          <form id="cb-request-form" class="space-y-3">
            <input type="hidden" name="kind" value="withdraw" />
            <div class="grid gap-3 sm:grid-cols-2">
              <div>
                <label class="block text-[11px] font-semibold text-ink-muted mb-1">Số Hòa Bạc muốn rút (HB)</label>
                <input type="number" name="amount" min="1" step="1" required placeholder="VD: 300" class="cb-input" />
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-ink-muted mb-1">Lý do / Link roleplay</label>
                <input type="text" name="item" required maxlength="200" placeholder="VD: Chi tế lễ" class="cb-input" />
              </div>
            </div>
            <p class="text-[11px] text-ink/85">Sau khi <strong>Gia chủ</strong> hoặc <strong>Quản lý</strong> duyệt, quỹ bị trừ và số tiền này được cộng vào ví Hòa Bạc của bạn.</p>
            <button type="submit" class="rounded bg-pine px-4 py-2 text-xs font-semibold text-silk-light hover:bg-pine-mid transition">Gửi đề nghị rút quỹ</button>
          </form>`;
      const quickDepositHtml = clan.locked
        ? `<p class="text-xs text-seal font-semibold">Ngân hàng thế lực này đang bị QTV tạm khóa giao dịch.</p>`
        : `
          <form id="cb-deposit-form" class="space-y-3">
            <div class="grid gap-3 sm:grid-cols-2">
              <div>
                <label class="block text-[11px] font-semibold text-ink-muted mb-1">Số Hòa Bạc nạp (HB)</label>
                <input type="number" name="amount" min="1" step="1" required placeholder="VD: 500" class="cb-input" />
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-ink-muted mb-1">Ghi chú / Link roleplay</label>
                <input type="text" name="note" placeholder="VD: Góp quỹ tuần 2..." class="cb-input" />
              </div>
            </div>
            ${serverPlayer() ? `<p class="text-[11px] text-ink/85">Khoản góp được trừ trực tiếp từ ví Hòa Bạc cá nhân của bạn.</p>` : (actor.playerId ? `<label class="inline-flex items-center gap-2 text-[11px] text-ink/85 cursor-pointer"><input type="checkbox" name="deductWallet" class="accent-pine" /> Trừ trực tiếp từ ví Hòa Bạc cá nhân đang đăng nhập</label>` : '')}
            <button type="submit" class="rounded bg-pine px-4 py-2 text-xs font-semibold text-silk-light hover:bg-pine-mid transition">Xác nhận Nạp tiền vào Quỹ</button>
          </form>
        `;

      const quickAdjustHtml = actor.canManage && !clan.locked ? `
        <form id="cb-adjust-form" class="space-y-3">
          <div class="grid gap-3 sm:grid-cols-3">
            <div>
              <label class="block text-[11px] font-semibold text-ink-muted mb-1">Thao tác</label>
              <select name="mode" class="cb-input">
                <option value="add">+ Cộng tài sản</option>
                <option value="sub">- Trừ tài sản</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-ink-muted mb-1">Số lượng (HB)</label>
              <input type="number" name="amount" min="1" step="1" required placeholder="VD: 300" class="cb-input" />
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-ink-muted mb-1">Lý do thu / chi</label>
              <input type="text" name="note" required placeholder="VD: Ân trạch thánh thượng / Chi tế lễ" class="cb-input" />
            </div>
          </div>
          <button type="submit" class="rounded border border-pine bg-[#ebe3d2] px-4 py-2 text-xs font-semibold text-ink hover:bg-[#e1d6be] transition">Ghi nhận Cộng / Trừ</button>
        </form>
      ` : `<p class="text-xs text-ink-muted italic">${clan.locked ? 'Thế lực đang bị khóa.' : 'Chỉ tài khoản Gia chủ, Quản lý A hoặc QTV mới có quyền cộng / trừ trực tiếp tài sản.'}</p>`;

      const managerAHtml = actor.isHeadOrQTV ? `
        <form id="cb-set-a-form" class="mt-3 flex flex-wrap items-center gap-2">
          <input name="memberName" maxlength="32" value="${clan.managerA ? esc(clan.managerA.name) : ''}" placeholder="Tên tài khoản của Quản lý A" class="cb-input max-w-xs" autocomplete="off" />
          <button type="submit" class="rounded bg-silk-gold px-3.5 py-1.5 text-xs font-bold text-[#10241d] hover:opacity-90">Gắn Quản lý A</button>
        </form>
        <p class="mt-1.5 text-[11px] text-ink-muted">Gõ đúng <strong>tên tài khoản</strong> (tên đăng nhập) của người được giao quyền; để trống rồi bấm nút để gỡ quyền. Mỗi gia tộc có tối đa <strong>một Quản lý A</strong>.</p>
      ` : '';

      return `
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div class="paper-card p-4 border-t-4 border-t-silk-gold">
            <div class="text-[10px] font-bold uppercase tracking-wider text-ink-muted">Số dư Công quỹ</div>
            <div class="mt-1 font-serif-title text-2xl font-bold text-pine">${fmtHB(clan.balanceHB)}</div>
            <div class="mt-1 text-[11px] ${belowMin ? 'text-seal font-semibold' : 'text-ink-muted'}">
              ${belowMin ? `Dưới ngưỡng duy trì (${fmtHB(rule.minHB)})` : `Ngưỡng sau 30/1: ${fmtHB(rule.minHB)}`}
            </div>
          </div>
          <div class="paper-card p-4">
            <div class="text-[10px] font-bold uppercase tracking-wider text-ink-muted">Tổng thu / Tổng chi</div>
            <div class="mt-1 text-sm font-bold text-pine">+${fmtHB(totalIn)}</div>
            <div class="text-sm font-bold text-seal">-${fmtHB(totalOut)}</div>
          </div>
          <div class="paper-card p-4">
            <div class="text-[10px] font-bold uppercase tracking-wider text-ink-muted">Hoá đơn chờ duyệt</div>
            <div class="mt-1 font-serif-title text-2xl font-bold ${pendingCount > 0 ? 'text-[#8a5d21]' : 'text-ink'}">${pendingCount}</div>
            <div class="mt-1 text-[11px] text-ink-muted">Nghĩa vụ giải ngân: trong 24h</div>
          </div>
          <div class="paper-card p-4">
            <div class="text-[10px] font-bold uppercase tracking-wider text-ink-muted">Quyền quản lý (tối đa 2)</div>
            <div class="mt-1 text-xs font-semibold text-ink">Gia chủ: <span class="text-pine">${esc(clan.head.name)}</span></div>
            <div class="text-xs font-semibold text-ink">Quản lý A: <span class="text-[#8a5d21]">${clan.managerA ? esc(clan.managerA.name) : 'Chưa bổ nhiệm'}</span></div>
            <div class="mt-1 text-[10.5px] text-ink-muted">${clan.members.length} thành viên · Công đức: ${clan.merit || 0}</div>
            <a href="/kien-truc?plan=${encodeURIComponent('clan:' + clan.id)}" class="mt-2 inline-block text-[11px] font-bold text-pine underline underline-offset-2 hover:text-seal">Bản vẽ kiến trúc gia tộc →</a>
          </div>
        </div>

        <div class="grid gap-5 lg:grid-cols-2">
          <div class="paper-card p-5 space-y-3">
            <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">Góp quỹ gia tộc</div>
            ${quickDepositHtml}
          </div>
          <div class="paper-card p-5 space-y-3">
            <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">${memberRequest ? 'Đề nghị rút quỹ — Chờ Gia chủ / Quản lý duyệt' : 'Cộng / Trừ tài sản trực tiếp — Quyền Quản lý'}</div>
            ${memberRequest ? (clan.locked ? '<p class="text-xs text-ink-muted italic">Thế lực đang bị khóa.</p>' : withdrawRequestHtml) : quickAdjustHtml}
          </div>
        </div>

        <div class="paper-card p-5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2">
            <div class="font-bold text-pine uppercase tracking-wider text-xs">Thành viên &amp; Quản lý A</div>
            <span class="text-[11px] text-ink-muted">Địa bàn: ${esc(clan.hq || 'Chưa cập nhật')}</span>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            ${clan.members.concat(clan.managerA && !clan.members.some(m => m.name === clan.managerA.name) ? [clan.managerA] : []).map(m => {
              const isHead = m.name === clan.head.name;
              const isA = clan.managerA && m.name === clan.managerA.name;
              const cls = isHead ? 'cb-badge-role' : (isA ? 'cb-badge-wait' : 'cb-badge-ok');
              const tag = isHead ? 'Gia chủ' : (isA ? 'Quản lý A' : 'Thành viên');
              return `<span class="rounded px-2.5 py-1 text-[11px] font-semibold ${cls}">${esc(m.name)} <span class="font-normal">· ${tag}</span></span>`;
            }).join('')}
          </div>
          ${managerAHtml}
        </div>
      `;
    }

    function renderLedgerCard(clan) {
      const filtered = clan.transactions.filter(t => {
        if (txFilter !== 'all' && t.type !== txFilter) return false;
        if (txSearch && !(`${t.actor} ${t.note} ${t.time}`.toLowerCase().includes(txSearch.toLowerCase()))) return false;
        return true;
      });
      return `
        <div class="paper-card p-5 space-y-4">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-ink/15 pb-3">
            <div>
              <div class="font-bold text-pine uppercase tracking-wider text-xs">Lịch sử giao dịch (Thu / Chi) — Minh bạch nội bộ</div>
              <p class="text-[11px] text-ink-muted mt-0.5">Toàn bộ thành viên đều được xem. Không dùng làm bằng chứng/vật chứng trong mạch diễn.</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <select id="cb-tx-filter" class="cb-input w-auto">
                <option value="all"${txFilter === 'all' ? ' selected' : ''}>Tất cả loại</option>
                <option value="deposit"${txFilter === 'deposit' ? ' selected' : ''}>Nạp quỹ</option>
                <option value="invoice_paid"${txFilter === 'invoice_paid' ? ' selected' : ''}>Duyệt hoá đơn</option>
                <option value="add"${txFilter === 'add' ? ' selected' : ''}>Cộng thủ công</option>
                <option value="sub"${txFilter === 'sub' ? ' selected' : ''}>Trừ thủ công</option>
                <option value="init"${txFilter === 'init' ? ' selected' : ''}>Khởi tạo</option>
              </select>
              <input id="cb-tx-search" type="text" value="${esc(txSearch)}" placeholder="Tìm người / ghi chú..." class="cb-input w-48" />
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead class="bg-[#ebe3d2] text-ink-muted">
                <tr>
                  <th class="px-3 py-2 border-b border-ink/15">Thời gian</th>
                  <th class="px-3 py-2 border-b border-ink/15">Loại</th>
                  <th class="px-3 py-2 border-b border-ink/15">Người thực hiện</th>
                  <th class="px-3 py-2 border-b border-ink/15">Nội dung</th>
                  <th class="px-3 py-2 border-b border-ink/15 text-right">Biến động</th>
                  <th class="px-3 py-2 border-b border-ink/15 text-right">Số dư sau</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-ink/10">
                ${filtered.length ? filtered.map(t => {
                  const meta = txTypeMeta(t.type);
                  const pos = t.amount >= 0;
                  return `<tr>
                    <td class="px-3 py-2 whitespace-nowrap text-[11px] text-ink-muted">${esc(t.time)}</td>
                    <td class="px-3 py-2 whitespace-nowrap"><span class="rounded px-2 py-0.5 text-[10.5px] font-semibold ${meta.cls}">${esc(meta.label)}</span></td>
                    <td class="px-3 py-2 font-medium text-ink">${esc(t.actor)}</td>
                    <td class="px-3 py-2 text-ink/85">${esc(t.note)}</td>
                    <td class="px-3 py-2 text-right font-bold whitespace-nowrap ${pos ? 'text-pine' : 'text-seal'}">${pos ? '+' : ''}${fmtHB(t.amount)}</td>
                    <td class="px-3 py-2 text-right font-semibold whitespace-nowrap text-ink">${fmtHB(t.balanceAfter)}</td>
                  </tr>`;
                }).join('') : `<tr><td colspan="6" class="px-3 py-6 text-center text-ink-muted italic">Không có giao dịch phù hợp.</td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    function renderInvoicesCard(clan, actor) {
      const formHtml = clan.locked ? `<p class="text-xs text-seal font-semibold">Ngân hàng đang bị khóa, tạm ngưng gửi hoá đơn.</p>` : `
        <form id="cb-invoice-form" class="space-y-3">
          <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div class="lg:col-span-2">
              <label class="block text-[11px] font-semibold text-ink-muted mb-1">Khoản chi / Vật phẩm mua</label>
              <input type="text" name="item" required placeholder="VD: Mua lễ vật dâng Quý nhân..." class="cb-input" />
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-ink-muted mb-1">Số Hòa Bạc yêu cầu (HB)</label>
              <input type="number" name="amount" min="1" step="1" required placeholder="VD: 350" class="cb-input" />
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-ink-muted mb-1">Hạng mục</label>
              <select name="category" class="cb-input">
                ${INVOICE_CATS.map(cat => `<option value="${esc(cat)}">${esc(cat)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="grid gap-3 sm:grid-cols-2">
            <div>
              <label class="block text-[11px] font-semibold text-ink-muted mb-1">Hình thức / Nơi mua</label>
              <select name="vendor" class="cb-input">
                <option value="Cơ sở trên website">Cơ sở kinh doanh trên website (gửi hoá đơn về gia tộc)</option>
                <option value="Hàng quán thông thường">Hàng quán thông thường (xin giải ngân trước khi mua)</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-semibold text-ink-muted mb-1">Ghi chú / Link bài roleplay</label>
              <input type="text" name="note" placeholder="Link bài role hoặc lý do chi..." class="cb-input" />
            </div>
          </div>
          <button type="submit" class="rounded bg-pine px-4 py-2 text-xs font-semibold text-silk-light hover:bg-pine-mid transition">Gửi Hoá Đơn về Gia Tộc</button>
        </form>
      `;

      return `
        <div class="space-y-5">
          <div class="paper-card p-5 space-y-3">
            <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">Gửi Hoá Đơn / Đề Nghị Trừ Quỹ</div>
            <p class="text-[11px] text-ink-muted">Thành viên muốn chi từ công quỹ phải gửi đề nghị về gia tộc. <strong>Gia chủ</strong> hoặc <strong>Quản lý</strong> xét duyệt (trong vòng 24 giờ). Đề nghị cộng quỹ gửi ở mục Tổng quan.</p>
            ${formHtml}
          </div>

          <div class="paper-card p-5 space-y-3">
            <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">Danh sách Đề nghị (${clan.invoices.length})</div>
            <div class="space-y-3">
              ${clan.invoices.length ? clan.invoices.map(inv => {
                const isAdd = inv.kind === 'add';
                const badge = inv.status === 'paid' ? `<span class="rounded px-2 py-0.5 text-[10.5px] font-semibold cb-badge-ok">${isAdd ? 'Đã cộng' : 'Đã chi'}</span>`
                  : inv.status === 'rejected' ? `<span class="rounded px-2 py-0.5 text-[10.5px] font-semibold cb-badge-no">Từ chối</span>`
                  : `<span class="rounded px-2 py-0.5 text-[10.5px] font-semibold cb-badge-wait">Chờ duyệt</span>`;
                const actions = (inv.status === 'pending' && actor.canManage && !clan.locked) ? `
                  <div class="mt-2.5 flex flex-wrap gap-2">
                    <button type="button" data-cb-inv-approve="${esc(inv.id)}" class="rounded bg-pine px-3 py-1.5 text-[11px] font-semibold text-silk-light hover:bg-pine-mid">Duyệt &amp; ${isAdd ? 'Cộng' : 'Chi'} ${fmtHB(inv.amount)}</button>
                    <button type="button" data-cb-inv-reject="${esc(inv.id)}" class="rounded border border-seal/50 bg-[#f2e6e1] px-3 py-1.5 text-[11px] font-semibold text-seal hover:opacity-90">Từ chối</button>
                  </div>` : '';
                return `
                  <div class="rounded border border-ink/15 bg-[#faf6ee] p-3.5 text-xs">
                    <div class="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span class="font-bold text-pine">${esc(inv.code)}</span> · <span class="rounded px-1.5 py-0.5 text-[10px] font-semibold ${isAdd ? 'cb-badge-ok' : 'cb-badge-no'}">${isAdd ? 'Cộng quỹ' : (inv.kind === 'withdraw' ? 'Rút về ví' : 'Trừ quỹ')}</span> <span class="font-semibold text-ink">${esc(inv.item)}</span>
                        <div class="mt-0.5 text-[11px] text-ink-muted">Người gửi: <strong>${esc(inv.requester)}</strong>${inv.category ? ' · ' + esc(inv.category) : ''}${inv.vendor ? ' · ' + esc(inv.vendor) : ''} · ${esc(inv.time)}</div>
                        ${inv.note ? `<div class="mt-1 text-[11px] text-ink/80">Ghi chú: ${esc(inv.note)}</div>` : ''}
                        ${inv.decidedBy ? `<div class="mt-1 text-[11px] text-ink-muted">Xử lý bởi: <strong>${esc(inv.decidedBy)}</strong> (${esc(inv.decidedAt)}) ${inv.decisionNote ? '— ' + esc(inv.decisionNote) : ''}</div>` : ''}
                      </div>
                      <div class="text-right space-y-1">
                        <div class="text-sm font-bold ${isAdd ? 'text-pine' : 'text-seal'}">${isAdd ? '+' : '-'}${fmtHB(inv.amount)}</div>
                        ${badge}
                      </div>
                    </div>
                    ${actions}
                  </div>
                `;
              }).join('') : `<p class="text-xs text-ink-muted italic">Chưa có đề nghị nào.</p>`}
            </div>
          </div>
        </div>
      `;
    }

    function renderAssetsCard(clan, actor) {
      return `
        <div class="grid gap-5 lg:grid-cols-2">
          <div class="paper-card p-5 space-y-3">
            <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">Địa bạ / Đất đai chung gia tộc</div>
            <p class="text-[11px] text-ink-muted">Không thể cầm cố hay cho thuê; chỉ chuyển nhượng/điều phối theo tài sản chung.</p>
            <div class="space-y-2">
              ${clan.deeds.length ? clan.deeds.map(d => `
                <div class="rounded border border-ink/15 bg-[#faf6ee] p-3 text-xs">
                  <div class="flex justify-between gap-2"><span class="font-semibold text-ink">${esc(d.name)}</span><span class="font-bold text-pine">${fmtHB(d.valueHB)}</span></div>
                  <div class="text-[11px] text-ink-muted">${esc(d.location)} ${d.note ? '· ' + esc(d.note) : ''}</div>
                </div>
              `).join('') : `<p class="text-xs text-ink-muted italic">Chưa ghi nhận địa bạ nào.</p>`}
            </div>
            ${actor.canManage ? `
              <form id="cb-deed-form" class="pt-2 border-t border-ink/10 grid gap-2 sm:grid-cols-3">
                <input name="name" required placeholder="Tên đất / phủ đệ" class="cb-input" />
                <input name="location" placeholder="Vị trí" class="cb-input" />
                <input name="valueHB" type="number" min="0" placeholder="Giá trị HB" class="cb-input" />
                <button type="submit" class="sm:col-span-3 rounded border border-pine bg-[#ebe3d2] px-3 py-1.5 text-xs font-semibold text-ink hover:bg-[#e1d6be]">+ Ghi nhận Địa bạ chung</button>
              </form>
            ` : ''}
          </div>

          <div class="paper-card p-5 space-y-3">
            <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">Tráp lễ công quỹ gia tộc</div>
            <p class="text-[11px] text-seal">Chỉ gửi tặng qua hình thức role &amp; hợp thức hóa trên hệ thống. Gửi đơn phương không tình tiết bị QTV thu hồi, không hoàn trả.</p>
            <div class="space-y-2">
              ${clan.gifts.length ? clan.gifts.map(g => `
                <div class="rounded border border-ink/15 bg-[#faf6ee] p-3 text-xs flex justify-between gap-2">
                  <div>
                    <div class="font-semibold text-ink">${esc(g.name)} <span class="text-ink-muted">(×${esc(g.qty)})</span></div>
                    <div class="text-[11px] text-ink-muted">Nguồn: ${esc(g.source)} ${g.note ? '· ' + esc(g.note) : ''}</div>
                  </div>
                  <span class="rounded px-2 py-0.5 text-[10.5px] font-semibold h-fit cb-badge-ok">${esc(g.status)}</span>
                </div>
              `).join('') : `<p class="text-xs text-ink-muted italic">Tráp lễ công quỹ đang trống.</p>`}
            </div>
            ${actor.canManage ? `
              <form id="cb-gift-form" class="pt-2 border-t border-ink/10 grid gap-2 sm:grid-cols-3">
                <input name="name" required placeholder="Tên lễ vật" class="cb-input" />
                <input name="source" placeholder="Nguồn (ngự ban / role...)" class="cb-input" />
                <input name="qty" type="number" min="1" value="1" class="cb-input" />
                <button type="submit" class="sm:col-span-3 rounded border border-pine bg-[#ebe3d2] px-3 py-1.5 text-xs font-semibold text-ink hover:bg-[#e1d6be]">+ Nhập lễ vật vào Tráp lễ</button>
              </form>
            ` : ''}
          </div>
        </div>
      `;
    }

    function renderGuardsCard(clan, actor) {
      return `
        <div class="paper-card p-5 space-y-4">
          <div class="border-b border-ink/15 pb-2">
            <div class="font-bold text-pine uppercase tracking-wider text-xs">Lực lượng bảo hộ gia tộc</div>
            <p class="mt-1 text-[11px] text-ink-muted">Tử sĩ, Ám vệ, Thị vệ chưa nhận chủ = vô hiệu (chỉ <strong>Gia chủ / Chủ mẫu</strong> mới được phân phối nhận chủ OC). Hộ vệ chỉ <strong>Gia chủ / Chủ mẫu</strong> điều động sang địa điểm khác. Gia đinh cố định tính vào điểm bảo hộ địa điểm.</p>
          </div>
          <div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            ${clan.guards.map(g => {
              const gmeta = GUARD_TYPES.find(x => x.key === g.type) || GUARD_TYPES[0];
              const canEdit = actor.isHeadOrQTV && (gmeta.canAssignOC || gmeta.canMovePlace);
              return `
                <div class="rounded border border-ink/15 bg-[#faf6ee] p-3.5 text-xs space-y-1.5">
                  <div class="flex items-center justify-between">
                    <span class="font-bold text-pine">${esc(g.type)} (×${esc(g.count)})</span>
                    <span class="rounded px-2 py-0.5 text-[10.5px] font-semibold cb-badge-wait">+${esc(g.defensePts)} điểm</span>
                  </div>
                  <div class="text-[11px] text-ink">Phân bổ: <strong>${esc(g.assignedTo)}</strong></div>
                  <div class="text-[10.5px] text-ink-muted">${esc(gmeta.note)}</div>
                  ${canEdit ? `
                    <form data-cb-guard-assign="${esc(g.id)}" class="pt-1.5 flex gap-1.5">
                      <input name="target" placeholder="${gmeta.canAssignOC ? 'Tên OC nhận chủ...' : 'Địa điểm mới...'}" class="cb-input" />
                      <button type="submit" class="rounded bg-pine px-2.5 py-1 text-[10.5px] font-semibold text-silk-light whitespace-nowrap">Điều phối</button>
                    </form>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
          ${actor.canManage ? `
            <form id="cb-add-guard-form" class="pt-3 border-t border-ink/15 grid gap-2 sm:grid-cols-4">
              <select name="type" class="cb-input">
                ${GUARD_TYPES.map(gt => `<option value="${esc(gt.key)}">${esc(gt.key)}</option>`).join('')}
              </select>
              <input name="count" type="number" min="1" value="1" placeholder="Số lượng" class="cb-input" />
              <input name="defensePts" type="number" min="1" value="15" placeholder="Điểm bảo hộ" class="cb-input" />
              <button type="submit" class="rounded border border-pine bg-[#ebe3d2] px-3 py-1.5 text-xs font-semibold text-ink hover:bg-[#e1d6be]">+ Ghi nhận lực lượng</button>
            </form>
          ` : ''}
        </div>
      `;
    }

    function renderAdminPanel() {
      return `
        <div class="grid gap-5 lg:grid-cols-12">
          <div class="lg:col-span-5 paper-card p-5 space-y-3 border-t-4 border-t-silk-gold">
            <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">Tạo Thế Lực / Ngân Hàng Gia Tộc Mới (QTV)</div>
            <form id="cb-create-clan-form" class="space-y-3 text-xs">
              <div>
                <label class="block text-[11px] font-semibold text-ink-muted mb-1">Tên thế lực / gia tộc</label>
                <input name="name" required placeholder="VD: Bùi Gia, Lâm Phủ..." class="cb-input" />
              </div>
              <div class="grid gap-3 sm:grid-cols-2">
                <div>
                  <label class="block text-[11px] font-semibold text-ink-muted mb-1">Quy mô gia tộc</label>
                  <select name="tier" class="cb-input">
                    <option value="Tiểu tộc">Tiểu tộc (duy trì 5.000 HB)</option>
                    <option value="Trung tộc" selected>Trung tộc (duy trì 7.000 HB)</option>
                    <option value="Đại tộc">Đại tộc (duy trì 10.000 HB)</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-ink-muted mb-1">Số dư ban đầu (HB)</label>
                  <input name="initHB" type="number" min="0" value="1000" class="cb-input" />
                </div>
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-ink-muted mb-1">Tên tài khoản Gia chủ</label>
                <input name="headName" required maxlength="32" placeholder="vd: bui_canh_hanh" class="cb-input" autocomplete="off" />
                <p class="mt-1 text-[10.5px] text-ink-muted">Quyền chỉ có tác dụng với đúng tài khoản này; tên nhân vật không dùng được.</p>
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-ink-muted mb-1">Tên tài khoản Quản lý A (tùy chọn — đổi sau được)</label>
                <input name="managerAName" maxlength="32" placeholder="Để trống nếu chưa chỉ định" class="cb-input" autocomplete="off" />
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-ink-muted mb-1">Tên tài khoản thành viên khác (cách nhau dấu phẩy)</label>
                <input name="extraMembers" placeholder="vd: bui_chieu, bui_ngoc" class="cb-input" autocomplete="off" />
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-ink-muted mb-1">Địa bàn / Ghi chú</label>
                <input name="hq" placeholder="VD: Tây Thị — Bùi phủ" class="cb-input" />
              </div>
              <button type="submit" class="w-full rounded bg-pine px-4 py-2 text-xs font-bold text-silk-light hover:bg-pine-mid transition">Khởi tạo Ngân Hàng Gia Tộc</button>
            </form>
          </div>

          <div class="lg:col-span-7 paper-card p-5 space-y-3">
            <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">Quản lý toàn bộ thế lực (${bankState.clans.length})</div>
            <div class="space-y-3">
              ${bankState.clans.map(c => `
                <div class="rounded border border-ink/15 bg-[#faf6ee] p-3.5 text-xs space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span class="font-bold text-pine text-sm">${esc(c.name)}</span>
                      <span class="ml-1.5 rounded px-1.5 py-0.5 text-[10px] font-semibold ${c.locked ? 'cb-badge-no' : 'cb-badge-ok'}">${c.locked ? 'Đã khóa' : 'Hoạt động'}</span>
                      <div class="text-[11px] text-ink-muted">${esc(c.tier)} · Gia chủ: <strong>${esc(c.head.name)}</strong> · Quản lý A: <strong>${c.managerA ? esc(c.managerA.name) : '—'}</strong> · ${c.members.length} thành viên</div>
                    </div>
                    <div class="font-bold text-pine">${fmtHB(c.balanceHB)}</div>
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <form data-cb-add-member="${esc(c.id)}" class="flex gap-1.5 flex-1 min-w-[200px]">
                      <input name="memberName" required maxlength="32" placeholder="Tên tài khoản thành viên..." class="cb-input" autocomplete="off" />
                      <button type="submit" class="rounded border border-pine bg-[#ebe3d2] px-2.5 py-1 text-[11px] font-semibold text-ink whitespace-nowrap">+ Thêm</button>
                    </form>
                    <button type="button" data-cb-toggle-lock="${esc(c.id)}" class="rounded border border-silk-gold/60 bg-[#f4ebd8] px-2.5 py-1 text-[11px] font-semibold text-[#8a5d21]">${c.locked ? 'Mở khóa' : 'Tạm khóa'}</button>
                    <button type="button" data-cb-open-clan="${esc(c.id)}" class="rounded bg-pine px-2.5 py-1 text-[11px] font-semibold text-silk-light">Mở quỹ</button>
                    <button type="button" data-cb-delete-clan="${esc(c.id)}" class="rounded border border-seal/40 bg-[#f2e6e1] px-2.5 py-1 text-[11px] font-semibold text-seal">Xóa</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function bindDynamicHandlers(clan, actor) {
      const root = document.getElementById('cb-root');
      if (!root) return;

      // Sub-tab buttons
      root.querySelectorAll('[data-cb-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeSubTab = btn.dataset.cbTab;
          render();
        });
      });

      // Deposit
      const depForm = root.querySelector('#cb-deposit-form');
      if (depForm && clan) {
        depForm.addEventListener('submit', e => {
          e.preventDefault();
          const fd = new FormData(depForm);
          const amt = Math.round(Number(fd.get('amount') || 0));
          const note = String(fd.get('note') || '').trim() || 'Thành viên góp quỹ gia tộc';
          const deduct = fd.get('deductWallet') === 'on';
          if (amt <= 0) return notify('Số Hòa Bạc nạp phải lớn hơn 0.');
          if (serverPlayer()) {
            runServerBank(window.PHH_CLOUD.bank.clanDeposit(clan.id, amt, note), `Đã nạp +${fmtHB(amt)} vào quỹ ${clan.name} (trừ ví cá nhân).`);
            return;
          }
          if (deduct && actor.playerId) {
            if (!deductPlayerWallet(actor.playerId, amt, `Góp quỹ ${clan.name}: ${note}`)) {
              return notify('Ví Hòa Bạc cá nhân không đủ số dư để trừ.');
            }
          }
          pushTx(clan, 'deposit', amt, actor.name, note + (deduct && actor.playerId ? ' (trừ ví cá nhân)' : ''));
          saveBank();
          notify(`Đã nạp +${fmtHB(amt)} vào quỹ ${clan.name}.`);
          render();
        });
      }

      // Member request (add / subtract), decided later by the head or the manager
      const reqForm = root.querySelector('#cb-request-form');
      if (reqForm && clan && serverPlayer()) {
        reqForm.addEventListener('submit', e => {
          e.preventDefault();
          const fd = new FormData(reqForm);
          const kind = 'withdraw';
          const amt = Math.round(Number(fd.get('amount') || 0));
          const item = String(fd.get('item') || '').trim();
          if (amt <= 0 || !item) return notify('Vui lòng nhập số tiền hợp lệ và lý do.');
          runServerBank(
            window.PHH_CLOUD.bank.clanRequest(clan.id, { kind, amount: amt, item, category: 'Khác' }),
            `Đã gửi đề nghị rút ${fmtHB(amt)}, chờ Gia chủ / Quản lý duyệt.`
          );
        });
      }

      // Manual +/- Adjust
      const adjForm = root.querySelector('#cb-adjust-form');
      if (adjForm && clan && actor.canManage) {
        adjForm.addEventListener('submit', e => {
          e.preventDefault();
          const fd = new FormData(adjForm);
          const mode = fd.get('mode');
          const amt = Math.round(Number(fd.get('amount') || 0));
          const note = String(fd.get('note') || '').trim();
          if (amt <= 0 || !note) return notify('Vui lòng nhập số tiền hợp lệ và lý do.');
          if (mode === 'sub' && amt > clan.balanceHB) return notify('Số dư công quỹ không đủ để trừ.');
          if (serverPlayer()) {
            runServerBank(window.PHH_CLOUD.bank.clanAdjust(clan.id, mode === 'add' ? 'add' : 'sub', amt, note), `Đã ${mode === 'add' ? 'cộng' : 'trừ'} ${fmtHB(amt)}.`);
            return;
          }
          pushTx(clan, mode, mode === 'add' ? amt : -amt, actor.name, note);
          saveBank();
          notify(`Đã ${mode === 'add' ? 'cộng' : 'trừ'} ${fmtHB(amt)}.`);
          render();
        });
      }

      // Set Manager A (Gia chủ / QTV)
      const setAForm = root.querySelector('#cb-set-a-form');
      if (setAForm && clan && actor.isHeadOrQTV) {
        setAForm.addEventListener('submit', async e => {
          e.preventDefault();
          const mname = cleanUsername(new FormData(setAForm).get('memberName'));
          if (mname && mname === cleanUsername(clan.head.name)) return notify('Gia chủ đã có sẵn quyền quản lý.');
          if (mname && !(await accountExists(mname))) return notify(`Không có tài khoản nào tên "${mname}". Hãy gõ đúng tên tài khoản.`);
          clan.managerA = mname ? { id: uid('m'), name: mname } : null;
          saveBank();
          notify(mname ? `Đã gắn quyền Quản lý A cho tài khoản ${mname}.` : 'Đã gỡ quyền Quản lý A.');
          render();
        });
      }

      // Ledger filter & search
      const txSel = root.querySelector('#cb-tx-filter');
      if (txSel) txSel.addEventListener('change', () => { txFilter = txSel.value; render(); });
      const txInp = root.querySelector('#cb-tx-search');
      if (txInp) txInp.addEventListener('input', () => { txSearch = txInp.value; render(); });

      // Submit Invoice
      const invForm = root.querySelector('#cb-invoice-form');
      if (invForm && clan) {
        invForm.addEventListener('submit', e => {
          e.preventDefault();
          const fd = new FormData(invForm);
          const item = String(fd.get('item') || '').trim();
          const amount = Math.round(Number(fd.get('amount') || 0));
          const category = String(fd.get('category') || 'Khác');
          const vendor = String(fd.get('vendor') || 'Hàng quán thông thường');
          const note = String(fd.get('note') || '').trim();
          if (!item || amount <= 0) return notify('Vui lòng nhập khoản chi và số tiền hợp lệ.');
          if (serverPlayer()) {
            runServerBank(
              window.PHH_CLOUD.bank.clanRequest(clan.id, { kind: 'sub', amount, item, category, vendor, note }),
              `Đã gửi đề nghị trừ ${fmtHB(amount)} về ${clan.name}, chờ Gia chủ / Quản lý duyệt.`
            );
            return;
          }
          const nextNum = clan.invoices.length + 1;
          clan.invoices.unshift({
            id: uid('inv'),
            code: 'HD-' + String(nextNum).padStart(2, '0'),
            time: nowVN(),
            kind: 'sub',
            requester: actor.name,
            item, vendor, category, amount, note,
            status: 'pending', decidedBy: '', decidedAt: '', decisionNote: ''
          });
          saveBank();
          notify(`Đã gửi hoá đơn ${fmtHB(amount)} về ${clan.name}, chờ Gia chủ / Quản lý duyệt.`);
          render();
        });
      }

      // Approve / Reject Invoice
      root.querySelectorAll('[data-cb-inv-approve]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!actor.canManage) return;
          const inv = clan.invoices.find(i => i.id === btn.dataset.cbInvApprove);
          if (!inv || inv.status !== 'pending') return;
          const isAdd = inv.kind === 'add';
          if (!isAdd && inv.amount > clan.balanceHB) return notify('Công quỹ không đủ số dư để chi đề nghị này.');
          const okMsg = isAdd
            ? `Đã duyệt cộng ${fmtHB(inv.amount)} vào quỹ theo đề nghị của ${inv.requester}.`
            : (inv.kind === 'withdraw'
              ? `Đã duyệt: ${fmtHB(inv.amount)} đã về ví của ${inv.requester}.`
              : `Đã duyệt chi ${fmtHB(inv.amount)} cho ${inv.requester}.`);
          // A withdrawal pays into the requester's wallet, which only the server can do.
          if (serverPlayer() || inv.kind === 'withdraw') {
            if (!window.PHH_CLOUD) return;
            runServerBank(window.PHH_CLOUD.bank.clanDecide(clan.id, inv.id, true, ''), okMsg);
            return;
          }
          inv.status = 'paid';
          inv.decidedBy = actor.name;
          inv.decidedAt = nowVN();
          inv.decisionNote = isAdd ? 'Đã duyệt cộng vào công quỹ' : 'Đã duyệt chi từ công quỹ';
          if (isAdd) pushTx(clan, 'add', inv.amount, actor.name, `Duyệt đề nghị cộng quỹ ${inv.code} của ${inv.requester} — ${inv.item}`);
          else pushTx(clan, 'invoice_paid', -inv.amount, actor.name, `Duyệt đề nghị trừ quỹ ${inv.code} của ${inv.requester} — ${inv.item}`);
          saveBank();
          notify(okMsg);
          render();
        });
      });

      root.querySelectorAll('[data-cb-inv-reject]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!actor.canManage) return;
          const inv = clan.invoices.find(i => i.id === btn.dataset.cbInvReject);
          if (!inv || inv.status !== 'pending') return;
          const reason = prompt('Nhập lý do từ chối đề nghị (tùy chọn):', 'Chưa đủ tình tiết roleplay') || '';
          if (serverPlayer()) {
            runServerBank(window.PHH_CLOUD.bank.clanDecide(clan.id, inv.id, false, reason), `Đã từ chối đề nghị ${inv.code}.`);
            return;
          }
          inv.status = 'rejected';
          inv.decidedBy = actor.name;
          inv.decidedAt = nowVN();
          inv.decisionNote = reason;
          saveBank();
          notify(`Đã từ chối đề nghị ${inv.code}.`);
          render();
        });
      });

      // Add Deed
      const deedForm = root.querySelector('#cb-deed-form');
      if (deedForm && clan && actor.canManage) {
        deedForm.addEventListener('submit', e => {
          e.preventDefault();
          const fd = new FormData(deedForm);
          clan.deeds.push({
            id: uid('deed'),
            name: String(fd.get('name') || '').trim(),
            location: String(fd.get('location') || '').trim() || 'Kinh thành Trường An',
            valueHB: Math.round(Number(fd.get('valueHB') || 0)),
            note: 'Địa bạ chung gia tộc — không cầm cố/cho thuê'
          });
          saveBank();
          notify('Đã ghi nhận địa bạ mới.');
          render();
        });
      }

      // Add Gift
      const giftForm = root.querySelector('#cb-gift-form');
      if (giftForm && clan && actor.canManage) {
        giftForm.addEventListener('submit', e => {
          e.preventDefault();
          const fd = new FormData(giftForm);
          clan.gifts.push({
            id: uid('gift'),
            name: String(fd.get('name') || '').trim(),
            source: String(fd.get('source') || '').trim() || 'Roleplay hợp thức hóa',
            qty: Math.max(1, Math.round(Number(fd.get('qty') || 1))),
            status: 'Trong tráp',
            note: 'Xuất lễ cần quản lý duyệt & tình tiết role'
          });
          saveBank();
          notify('Đã thêm lễ vật vào Tráp lễ công quỹ.');
          render();
        });
      }

      // Guards
      root.querySelectorAll('[data-cb-guard-assign]').forEach(form => {
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (!actor.isHeadOrQTV) return;
          const target = String(new FormData(form).get('target') || '').trim();
          if (!target) return;
          const g = clan.guards.find(x => x.id === form.dataset.cbGuardAssign);
          if (g) {
            g.assignedTo = target;
            saveBank();
            notify(`Đã điều phối ${g.type} → ${target}.`);
            render();
          }
        });
      });

      const addGuardForm = root.querySelector('#cb-add-guard-form');
      if (addGuardForm && clan && actor.canManage) {
        addGuardForm.addEventListener('submit', e => {
          e.preventDefault();
          const fd = new FormData(addGuardForm);
          const type = String(fd.get('type') || 'Tử sĩ');
          const count = Math.max(1, Math.round(Number(fd.get('count') || 1)));
          const pts = Math.max(1, Math.round(Number(fd.get('defensePts') || 10)));
          clan.guards.push({
            id: uid('grd'),
            type, count, defensePts: pts,
            assignedTo: (type === 'Hộ vệ' || type === 'Gia đinh') ? (clan.hq || 'Phủ đệ gia tộc') : 'Chưa nhận chủ (Vô hiệu)'
          });
          saveBank();
          notify(`Đã ghi nhận ${count} ${type}.`);
          render();
        });
      }

      // Admin Create Clan
      const createForm = root.querySelector('#cb-create-clan-form');
      if (createForm) {
        createForm.addEventListener('submit', async e => {
          e.preventDefault();
          const fd = new FormData(createForm);
          const name = String(fd.get('name') || '').trim();
          const tier = String(fd.get('tier') || 'Trung tộc');
          const initHB = Math.max(0, Math.round(Number(fd.get('initHB') || 0)));
          const headName = cleanUsername(fd.get('headName'));
          const aName = cleanUsername(fd.get('managerAName'));
          const extraRaw = String(fd.get('extraMembers') || '').trim();
          const hq = String(fd.get('hq') || '').trim();
          if (!name || !headName) return notify('Vui lòng nhập Tên thế lực và tên tài khoản Gia chủ.');
          const extras = extraRaw.split(',').map(cleanUsername).filter(Boolean);
          for (const u of [headName, aName, ...extras].filter(Boolean)) {
            if (!(await accountExists(u))) return notify(`Không có tài khoản nào tên "${u}". Hãy gõ đúng tên tài khoản.`);
          }

          const members = [{ id: uid('m'), name: headName, title: 'Gia chủ' }];
          if (aName && aName !== headName) members.push({ id: uid('m'), name: aName, title: 'Quản lý A' });
          if (extras.length) {
            extras.forEach(n => {
              if (!members.some(m => m.name === n)) members.push({ id: uid('m'), name: n, title: 'Tộc nhân' });
            });
          }

          const newClan = {
            id: uid('clan'),
            name, tier, hq,
            balanceHB: 0,
            merit: 0,
            locked: false,
            createdAt: nowVN(),
            createdBy: actor.name,
            head: { id: members[0].id, name: headName },
            managerA: aName && aName !== headName ? { id: uid('m'), name: aName } : null,
            members,
            transactions: [],
            invoices: [],
            deeds: [],
            gifts: [],
            guards: []
          };
          if (initHB > 0) pushTx(newClan, 'init', initHB, actor.name, `Khởi tạo quỹ ${tier}`);
          bankState.clans.push(newClan);
          activeClanId = newClan.id;
          activeSubTab = 'overview';
          saveBank();
          notify(`Đã tạo ngân hàng thế lực "${name}".`);
          render();
        });
      }

      // Admin Add Member
      root.querySelectorAll('[data-cb-add-member]').forEach(form => {
        form.addEventListener('submit', async e => {
          e.preventDefault();
          const c = bankState.clans.find(x => x.id === form.dataset.cbAddMember);
          const mname = cleanUsername(new FormData(form).get('memberName'));
          if (!c || !mname) return;
          if (!(await accountExists(mname))) return notify(`Không có tài khoản nào tên "${mname}". Hãy gõ đúng tên tài khoản.`);
          if (c.members.some(m => m.name === mname)) return notify('Thành viên này đã có trong thế lực.');
          c.members.push({ id: uid('m'), name: mname, title: 'Tộc nhân' });
          saveBank();
          notify(`Đã thêm ${mname} vào ${c.name}.`);
          render();
        });
      });

      root.querySelectorAll('[data-cb-toggle-lock]').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = bankState.clans.find(x => x.id === btn.dataset.cbToggleLock);
          if (!c) return;
          c.locked = !c.locked;
          saveBank();
          notify(`Đã ${c.locked ? 'tạm khóa' : 'mở khóa'} quỹ ${c.name}.`);
          render();
        });
      });

      root.querySelectorAll('[data-cb-open-clan]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeClanId = btn.dataset.cbOpenClan;
          activeSubTab = 'overview';
          render();
        });
      });

      root.querySelectorAll('[data-cb-delete-clan]').forEach(btn => {
        btn.addEventListener('click', () => {
          const c = bankState.clans.find(x => x.id === btn.dataset.cbDeleteClan);
          if (!c) return;
          if (!confirm(`Xóa hoàn toàn Ngân Hàng của "${c.name}"? Hành động này không thể hoàn tác.`)) return;
          bankState.clans = bankState.clans.filter(x => x.id !== c.id);
          if (activeClanId === c.id) activeClanId = bankState.clans.length ? bankState.clans[0].id : '';
          saveBank();
          notify(`Đã xóa "${c.name}".`);
          render();
        });
      });
    }

    // Visitors never see the clan bank: only QTV and signed-in, approved players do.
    function renderGate(api) {
      const badge = document.getElementById('cb-current-role-badge');
      if (badge) badge.textContent = api.pending ? 'Tài khoản chờ duyệt' : 'Chưa đăng nhập';
      ['cb-header-actions', 'cb-clan-bar'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = '';
      });
      const root = document.getElementById('cb-root');
      if (!root) return;
      root.innerHTML = api.pending
        ? `<div class="paper-card p-8 text-center space-y-2"><div class="font-serif-title text-xl font-bold text-ink">Tài khoản đang chờ duyệt</div><p class="text-xs text-ink-muted">Ngân hàng Gia tộc mở sau khi QTV duyệt hồ sơ của bạn.</p></div>`
        : `<div class="paper-card p-8 text-center space-y-3"><div class="font-serif-title text-xl font-bold text-ink">Cần đăng nhập</div><p class="text-xs text-ink-muted">Ngân hàng Gia tộc chỉ hiển thị với Quản trị viên và người chơi đã đăng nhập.</p><button type="button" id="cb-gate-signin" class="rounded bg-pine px-4 py-2 text-xs font-semibold text-silk-light hover:bg-pine-mid transition">Đăng nhập</button></div>`;
      const btn = document.getElementById('cb-gate-signin');
      if (btn) btn.addEventListener('click', () => { api.signIn(); });
    }

    function render() {
      const api = window.PHH_CLOUD;
      const tools = document.getElementById('cb-test-tools');
      if (tools) tools.style.display = api && !api.can('clans:supreme') ? 'none' : '';
      if (api && !api.user) {
        renderGate(api);
        return;
      }
      const clan = getClan();
      const actor = renderRoleBar(clan);
      renderHeaderActions(actor);
      renderClanBar(actor);

      const root = document.getElementById('cb-root');
      if (!root) return;

      if (activeSubTab === 'admin' && actor.kind === 'qtv') {
        root.innerHTML = renderAdminPanel();
        bindDynamicHandlers(clan, actor);
        return;
      }

      if (!clan) {
        root.innerHTML = actor.kind === 'qtv'
          ? `<div class="paper-card p-8 text-center text-sm text-ink-muted">Chưa có thế lực nào được khởi tạo. Vui lòng chuyển sang <strong>+ Quản trị QTV</strong> để tạo Ngân Hàng Gia Tộc đầu tiên.</div>`
          : `<div class="paper-card p-8 text-center text-sm text-ink-muted">Tài khoản của bạn chưa thuộc gia tộc nào. Khi QTV thêm bạn vào một gia tộc, ngân hàng của gia tộc đó sẽ hiện ở đây.</div>`;
        return;
      }

      if (!actor.canView) {
        root.innerHTML = `<div class="paper-card p-8 text-center space-y-2"><div class="font-serif-title text-xl font-bold text-ink">Quyền truy cập nội bộ</div><p class="text-xs text-ink-muted">Chỉ thành viên thuộc thế lực <strong>${esc(clan.name)}</strong> hoặc QTV mới được xem số dư, lịch sử thu chi và nạp/rút quỹ.</p></div>`;
        return;
      }

      const subTabs = [
        { id: 'overview', label: 'Tổng quan & Nạp/Rút' },
        { id: 'ledger', label: `Lịch sử giao dịch (${clan.transactions.length})` },
        { id: 'invoices', label: `Đề nghị cộng / trừ quỹ (${clan.invoices.filter(i => i.status === 'pending').length} chờ)` },
        { id: 'assets', label: 'Địa bạ & Tráp lễ' },
        { id: 'guards', label: 'Lực lượng bảo hộ' }
      ];

      let body = '';
      if (activeSubTab === 'ledger') body = renderLedgerCard(clan);
      else if (activeSubTab === 'invoices') body = renderInvoicesCard(clan, actor);
      else if (activeSubTab === 'assets') body = renderAssetsCard(clan, actor);
      else if (activeSubTab === 'guards') body = renderGuardsCard(clan, actor);
      else body = renderOverviewCard(clan, actor);

      root.innerHTML = `
        <div class="paper-card p-2 flex flex-wrap gap-1.5">
          ${subTabs.map(st => `<button type="button" data-cb-tab="${st.id}" class="cb-sub-pill ${activeSubTab === st.id ? 'active' : ''} rounded px-3 py-1.5 text-xs">${esc(st.label)}</button>`).join('')}
        </div>
        ${body}
      `;
      bindDynamicHandlers(clan, actor);
    }

    function initClanBank() {
      loadBank();
      const cloud = window.PHH_CLOUD;
      if (cloud && !cloud.user) {
        document.querySelectorAll('[data-tab-trigger="clanbank"]').forEach(btn => { btn.style.display = 'none'; });
      }
      const expBtn = document.getElementById('cb-export-btn');
      if (expBtn) {
        expBtn.addEventListener('click', () => {
          const blob = new Blob([JSON.stringify(bankState, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'phh_ngan_hang_gia_toc.json';
          a.click();
          URL.revokeObjectURL(url);
          notify('Đã xuất dữ liệu Ngân Hàng Gia Tộc (JSON).');
        });
      }

      const impFile = document.getElementById('cb-import-file');
      if (impFile) {
        impFile.addEventListener('change', e => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(String(reader.result || ''));
              if (!parsed || !Array.isArray(parsed.clans)) throw new Error('Sai định dạng');
              bankState = parsed;
              activeClanId = bankState.clans.length ? bankState.clans[0].id : '';
              saveBank();
              notify('Đã nhập dữ liệu Ngân Hàng Gia Tộc thành công.');
              render();
            } catch (err) {
              notify('Tệp JSON không hợp lệ.');
            }
          };
          reader.readAsText(file);
          e.target.value = '';
        });
      }

      render();
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initClanBank);
    } else {
      initClanBank();
    }
  })();
