// Screens for the rules the server decides: Đoạn Huyền Cục, clan guards, merit rewards,
// scene bookings and case scoring. The other page scripts leave a <div data-rules="..."> where
// one belongs and call PHH_RULES_UI.scan(root, ctx) after drawing.
(function () {
  const ERR = {
    insufficient_funds: 'Không đủ số dư để thực hiện.',
    not_allowed: 'Tài khoản này không được phép thực hiện thao tác.',
    main_route_only: 'Chỉ người chơi Chính tuyến dùng được tính năng này.',
    reason_required: 'Ám tử Huyền Cục cần ghi rõ lý do để QTV duyệt.',
    top_assassin_limit: 'Mỗi người chỉ giữ hoặc chờ duyệt tối đa 1 Ám tử Huyền Cục.',
    bad_amount: 'Số lượng không hợp lệ.',
    unknown_recipient: 'Không tìm thấy người nhận phù hợp. Hãy kiểm tra tên đăng nhập.',
    item_not_in_bag: 'Không còn đủ số lượng để thực hiện.',
    no_merit_step: 'Chưa đạt mốc công đức mới nào.',
    rite_locked: 'QTV chưa mở khóa dâng lễ trên web cho bạn.',
    scene_too_long: 'Bài chính tuyến kéo dài từ 30 phút tới tối đa 3 tiếng.',
    scene_bad_time: 'Giờ mở bài không được lệch quá 3 tiếng so với hiện tại, và không xa quá 30 ngày.',
    scene_self_overlap: 'Nhân vật của bạn đã có bài khác trong khung giờ này.',
    scene_taken: 'Địa điểm này đã có người đăng ký trong khung giờ đó.',
    bad_entry: 'Vui lòng nhập đủ và đúng nội dung.',
    already_scored: 'Bài này đã được chấm.',
    unknown_target: 'Không tìm thấy mục cần xử lý.',
    order_not_pending: 'Yêu cầu này đã được xử lý.',
    clan_not_found: 'Không tìm thấy gia tộc.',
    bad_request: 'Yêu cầu không hợp lệ.',
    unknown_item: 'Không tìm thấy mục này.',
    guard_fixed: 'Tử sĩ và Gia đinh không chuyển giao được.',
    heirloom: 'Vật ngự ban chỉ truyền cho hậu duệ, do QTV ghi nhận.',
    too_many_pending: 'Bạn đang có quá nhiều yêu cầu chờ xử lý.',
    clan_locked: 'Gia tộc đang bị phong tỏa.',
    lot_not_owned: 'Lô đất này không còn thuộc quyền sang tên của bạn.',
    unknown_lot: 'Không tìm thấy lô đất.',
    case_taken: 'Bộ manh mối này đã gắn với một vụ án khác.'
  };
  const ASSASSINS = [
    { key: 'a1', name: 'Thích khách phổ thông', pts: 20, hk: 30, hb: 200 },
    { key: 'a2', name: 'Sát thủ được huấn luyện', pts: 35, hk: 55, hb: 300 },
    { key: 'a3', name: 'Sát thủ tinh nhuệ', pts: 55, hk: 95, hb: 500 },
    { key: 'a4', name: 'Sát thủ hàng đầu', pts: 80, hk: 145, hb: 700 },
    { key: 'a5', name: 'Thủ lĩnh sát thủ', pts: 110, hk: 210, hb: 1000 },
    { key: 'a6', name: 'Ám tử Huyền Cục', pts: 145, hk: 320, hb: 1500 }
  ];
  const VOUCHERS = { tieuhung: 'Hóa giải xăm Tiểu Hung', daihung: 'Hóa giải xăm Đại Hung', quynhan1: 'Quý nhân tương trợ I', quynhan2: 'Quý nhân tương trợ II', quynhan3: 'Quý nhân tương trợ III', tokens: 'Mật Vọng lệnh' };
  const STEPS_SELF = [[250, '2 lượt quay + 300 HB'], [500, '3 lượt quay + 20 HK'], [800, '1 hóa giải Tiểu Hung + 500 HB'], [1100, '4 lượt quay + 35 HK + 1 Mật Vọng lệnh'], [1400, 'Quý nhân tương trợ I + 1.000 HB'], [1750, '1 hóa giải Đại Hung + 50 HK + 1 Ám vệ'], [2100, 'Quý nhân tương trợ II + 5 lượt quay + 1 Tử sĩ'], [2500, 'Quý nhân tương trợ III + 100 HK + 2 Ám vệ']];
  const STEPS_CLAN = [[800, '1.000 HB + 1 lượt quay/người'], [1500, '30 HK + 1 hóa giải Tiểu Hung'], [2300, '2.500 HB + 3 Mật Vọng lệnh + 2 lượt quay/người'], [3200, '50 HK + 1 hóa giải Đại Hung + Quý nhân I'], [4200, '2 hóa giải Đại Hung + 5 Thị vệ + 80 HK + 2 lượt quay/người'], [5200, '3 hóa giải Tiểu Hung + Quý nhân II + 2 Ám vệ'], [6300, '100 HK + 5.000 HB + 3 lượt quay/người + 1 Tử sĩ'], [7500, '2 hóa giải Đại Hung + 150 HK + 8.000 HB + Quý nhân III']];

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (n) => (Number(n) || 0).toLocaleString('vi-VN');
  const api = () => (window.PHH_CLOUD && window.PHH_CLOUD.rules) || null;
  let say = (msg) => {
    const ui = window.PHH_ADMIN_UI;
    if (ui && ui.showToast) ui.showToast(msg); else alert(msg);
  };
  const text = (reason) => ERR[reason] || 'Máy chủ chưa xử lý được thao tác. Hãy thử lại.';
  let busy = false;

  // Wallet and clan screens redraw themselves from the answer; lists drawn here are reloaded by `after`.
  function act(kind, name, args, okMsg, after) {
    const a = api();
    if (!a || busy) return;
    busy = true;
    a[kind](name, args).then((res) => {
      busy = false;
      say(res.ok ? okMsg : text(res.reason));
      if (res.ok && after) after(res.data);
    }).catch(() => { busy = false; say(text('failed')); });
  }
  const run = (name, args, okMsg, after) => act('run', name, args, okMsg, after);
  const ask = (name, args, okMsg, after) => act('ask', name, args, okMsg, after);
  function load(el, name, draw) {
    const a = api();
    if (!a) { el.innerHTML = ''; return; }
    a.ask(name, {}).then((res) => {
      if (!el.isConnected) return;
      if (res.ok) draw(res.data); else el.innerHTML = `<p class="text-xs text-ink-muted">${esc(text(res.reason))}</p>`;
    });
  }
  const BTN = 'rounded bg-pine px-3 py-2 text-xs font-bold text-silk-light hover:bg-pine-mid transition';
  const BTN_SM = 'rounded border border-pine bg-[#ebe3d2] px-2.5 py-1 text-[11px] font-semibold text-ink hover:bg-[#e1d6be]';
  const TH = 'px-3 py-2 border-b border-silk-gold/30';
  const HEAD = 'bg-[#1e3e33] text-[#e8cfa1] uppercase tracking-wider text-[10px]';

  // ---------- Đoạn Huyền Cục (player) ----------
  function dhc(el, ctx) {
    const acc = ctx.acc || {};
    const own = acc.assassins || {};
    const orders = Array.isArray(acc.assassinOrders) ? acc.assassinOrders : [];
    const main = acc.route === 'Chính tuyến';
    el.innerHTML = `
      <div class="paper-card p-6 space-y-4 border-t-4 border-t-seal">
        <div class="border-b border-ink/10 pb-2.5">
          <h4 class="font-serif-title text-lg font-bold text-ink">Đoạn Huyền Cục · Thuê sát thủ</h4>
          <p class="mt-0.5 text-[11px] text-ink-muted">Chỉ cá nhân tự trả tiền, không gửi hóa đơn gia tộc. Ám tử Huyền Cục chỉ dùng cho mục tiêu hoàng thất hoặc tước Công trở lên, cần QTV duyệt lý do; bị từ chối sẽ được hoàn tiền.</p>
        </div>
        <div class="overflow-x-auto border border-ink/15">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="${HEAD}"><tr><th class="${TH}">Cấp bậc</th><th class="${TH} text-center">Điểm</th><th class="${TH} text-center">Đơn giá</th><th class="${TH} text-center">Đang có</th></tr></thead>
            <tbody class="divide-y divide-ink/10 bg-[#f2eadc]">
              ${ASSASSINS.map((u) => `<tr><td class="px-3 py-2 font-semibold text-ink">${u.name}</td><td class="px-3 py-2 text-center font-bold">${u.pts}</td><td class="px-3 py-2 text-center whitespace-nowrap">${u.hk} HK + ${num(u.hb)} HB</td><td class="px-3 py-2 text-center font-bold text-pine">${num(own[u.key])}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        ${main ? `
        <div class="grid gap-4 lg:grid-cols-2">
          <form data-rx="hire" class="space-y-3">
            <div class="text-[11px] font-semibold uppercase tracking-wider text-pine">Thuê mới</div>
            <div class="grid gap-3 grid-cols-[minmax(0,1fr)_5.5rem]">
              <div><label class="acc-label" for="dhc-unit">Cấp bậc</label><select id="dhc-unit" name="unit" class="acc-input">${ASSASSINS.map((u) => `<option value="${u.key}">${u.name}</option>`).join('')}</select></div>
              <div><label class="acc-label" for="dhc-qty">Số lượng</label><input id="dhc-qty" name="qty" type="number" min="1" max="99" value="1" class="acc-input" /></div>
            </div>
            <div><label class="acc-label" for="dhc-reason">Lý do (bắt buộc với Ám tử Huyền Cục)</label><input id="dhc-reason" name="reason" maxlength="500" class="acc-input" /></div>
            <div data-rx="cost" class="rounded-[2px] border border-silk-gold/55 bg-[#f4ebd4]/80 px-3 py-2 text-xs font-semibold text-[#7a5219]"></div>
            <button type="submit" class="${BTN} w-full">Thuê sát thủ</button>
          </form>
          <form data-rx="give" class="space-y-3">
            <div class="text-[11px] font-semibold uppercase tracking-wider text-pine">Chuyển cho người cùng phe</div>
            <div><label class="acc-label" for="dhc-to">Tên đăng nhập người nhận (Chính tuyến)</label><input id="dhc-to" name="to" required class="acc-input" /></div>
            <div class="grid gap-3 grid-cols-[minmax(0,1fr)_5.5rem]">
              <div><label class="acc-label" for="dhc-gunit">Cấp bậc</label><select id="dhc-gunit" name="unit" class="acc-input">${ASSASSINS.map((u) => `<option value="${u.key}">${u.name} (có ${num(own[u.key])})</option>`).join('')}</select></div>
              <div><label class="acc-label" for="dhc-gqty">Số lượng</label><input id="dhc-gqty" name="qty" type="number" min="1" max="99" value="1" class="acc-input" /></div>
            </div>
            <button type="submit" class="${BTN_SM} w-full py-2">Chuyển sát thủ</button>
          </form>
        </div>` : `<p class="text-xs text-ink-muted">Chỉ người chơi <strong>Chính tuyến</strong> thuê và nhận sát thủ.</p>`}
        ${orders.length ? `
        <div class="overflow-x-auto border border-ink/15">
          <table class="w-full text-left text-xs border-collapse">
            <thead class="${HEAD}"><tr><th class="${TH}">Thời gian</th><th class="${TH}">Sát thủ</th><th class="${TH} text-center">Chi phí</th><th class="${TH}">Trạng thái</th></tr></thead>
            <tbody class="divide-y divide-ink/10 bg-[#f2eadc]">
              ${orders.slice(0, 30).map((o) => { const u = ASSASSINS.find((x) => x.key === o.unit); return `<tr><td class="px-3 py-2 whitespace-nowrap">${esc(o.time)}</td><td class="px-3 py-2">${esc(o.name || (u && u.name) || o.unit)} × ${num(o.qty)}</td><td class="px-3 py-2 text-center whitespace-nowrap">${Number(o.hk) || Number(o.hb) ? `${num(o.hk)} HK + ${num(o.hb)} HB` : '—'}</td><td class="px-3 py-2">${esc(o.status)}</td></tr>`; }).join('')}
            </tbody>
          </table>
        </div>` : ''}
      </div>`;
    const hire = el.querySelector('[data-rx="hire"]');
    if (hire) {
      const cost = () => {
        const u = ASSASSINS.find((x) => x.key === hire.unit.value) || ASSASSINS[0];
        const q = Math.max(1, Math.round(Number(hire.qty.value) || 1));
        el.querySelector('[data-rx="cost"]').textContent = `Tổng chi phí: ${num(u.hk * q)} HK + ${num(u.hb * q)} HB · ${num(u.pts * q)} điểm`;
      };
      hire.addEventListener('input', cost); cost();
      hire.addEventListener('submit', (e) => {
        e.preventDefault();
        const u = ASSASSINS.find((x) => x.key === hire.unit.value);
        const q = Math.round(Number(hire.qty.value) || 0);
        if (!confirm(`Thuê ${u.name} × ${q} với ${num(u.hk * q)} HK + ${num(u.hb * q)} HB?`)) return;
        run('dhc_hire', { _unit: u.key, _qty: q, _reason: hire.reason.value }, u.key === 'a6' ? 'Đã gửi yêu cầu, chờ QTV duyệt lý do.' : `Đã thuê ${u.name} × ${q}.`);
      });
    }
    const give = el.querySelector('[data-rx="give"]');
    if (give) give.addEventListener('submit', (e) => {
      e.preventDefault();
      run('dhc_transfer', { _username: give.to.value, _unit: give.unit.value, _qty: Math.round(Number(give.qty.value) || 0) }, 'Đã chuyển sát thủ.');
    });
  }

  // ---------- Merit (player) ----------
  function stepRows(steps, have, claimed) {
    return steps.map(([at, reward]) => {
      const done = claimed.includes(at);
      const state = done ? '<span class="font-semibold text-pine">Đã nhận</span>' : (have >= at ? '<span class="font-semibold text-seal">Chờ nhận</span>' : `<span class="text-ink-muted">Còn ${num(at - have)} CĐ</span>`);
      return `<tr><td class="px-3 py-2 font-bold text-pine whitespace-nowrap">${num(at)} CĐ</td><td class="px-3 py-2">${reward}</td><td class="px-3 py-2 whitespace-nowrap">${state}</td></tr>`;
    }).join('');
  }
  function voucherLine(v) {
    const list = Object.keys(VOUCHERS).filter((k) => Number(v && v[k]) > 0).map((k) => `${VOUCHERS[k]} × ${num(v[k])}`);
    return list.length ? list.join(' · ') : 'Chưa có';
  }
  function merit(el, ctx) {
    const acc = ctx.acc || {};
    const cd = Number(acc.assets && acc.assets.cd) || 0;
    const claimed = Array.isArray(acc.meritClaims) ? acc.meritClaims.map(Number) : [];
    const ready = STEPS_SELF.some(([at]) => cd >= at && !claimed.includes(at));
    el.innerHTML = `
      <div class="paper-card p-6 space-y-3 border-t-4 border-t-pine">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-2.5">
          <div>
            <h4 class="font-serif-title text-lg font-bold text-ink">Mốc công đức cá nhân · ${num(cd)} CĐ</h4>
            <p class="mt-0.5 text-[11px] text-ink-muted">Dâng lễ trên web: <strong class="${acc.riteUnlocked ? 'text-pine' : 'text-seal'}">${acc.riteUnlocked ? 'Đã được QTV mở khóa' : 'Chưa mở khóa — liên hệ QTV Chính Giác Cung'}</strong></p>
          </div>
          <button type="button" data-rx="claim" class="${BTN}" ${ready ? '' : 'disabled style="opacity:.5"'}>Nhận thưởng mốc</button>
        </div>
        <div class="overflow-x-auto border border-ink/15"><table class="w-full text-left text-xs border-collapse"><tbody class="divide-y divide-ink/10 bg-[#f2eadc]">${stepRows(STEPS_SELF, cd, claimed)}</tbody></table></div>
        <p class="text-xs text-ink/85"><strong>Phúc phần đang giữ:</strong> ${esc(voucherLine(acc.vouchers))}. Khi muốn dùng, báo QTV Chính Giác Cung để ghi nhận.</p>
      </div>`;
    el.querySelector('[data-rx="claim"]').addEventListener('click', () => run('cgc_claim_merit', {}, 'Đã nhận thưởng mốc công đức.'));
  }

  // ---------- Clan guards and clan merit ----------
  function clan(el, ctx) {
    const c = ctx.clan || {};
    const guards = Array.isArray(c.guards) ? c.guards : [];
    const members = (Array.isArray(c.members) ? c.members : []).map((m) => m && m.name).filter(Boolean);
    if (c.head && c.head.name && !members.includes(c.head.name)) members.unshift(c.head.name);
    const cd = Number(c.merit) || 0;
    const claimed = Array.isArray(c.meritClaims) ? c.meritClaims.map(Number) : [];
    const ready = STEPS_CLAN.some(([at]) => cd >= at && !claimed.includes(at));
    const v = c.vouchers || {};
    const held = Object.keys(VOUCHERS).filter((k) => Number(v[k]) > 0);
    el.innerHTML = `
      <div class="paper-card p-5 space-y-4">
        <div class="border-b border-ink/15 pb-2">
          <div class="font-bold text-pine uppercase tracking-wider text-xs">Lực lượng bảo hộ gia tộc</div>
          <p class="mt-1 text-[11px] text-ink-muted">Lực lượng mua bằng quỹ gia tộc nằm lại đây. Tử sĩ, Ám vệ, Thị vệ <strong>chưa nhận chủ thì vô hiệu</strong>; chỉ Gia chủ / Chủ mẫu giao cho một OC trong tộc. Hộ vệ chỉ Gia chủ / Chủ mẫu điều sang địa điểm khác. Gia đinh cố định tại địa điểm. Muốn thêm lực lượng, hãy đặt Trường Canh Lệnh và chọn gửi hóa đơn gia tộc.</p>
        </div>
        ${guards.length ? `<div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3">${guards.map((g) => {
          const person = ['Tử sĩ', 'Ám vệ', 'Thị vệ'].includes(g.type);
          const can = ctx.canAssign && (person || g.type === 'Hộ vệ');
          return `<div class="rounded border border-ink/15 bg-[#faf6ee] p-3.5 text-xs space-y-1.5">
            <div class="flex items-center justify-between"><span class="font-bold text-pine">${esc(g.type)} (×${num(g.count)})</span><span class="rounded px-2 py-0.5 text-[10.5px] font-semibold cb-badge-wait">+${num(g.defensePts)} điểm</span></div>
            <div class="text-[11px] text-ink">Hiện ở: <strong>${esc(g.assignedTo)}</strong></div>
            ${can ? `<form data-rx-guard="${esc(g.id)}" class="pt-1.5 grid gap-1.5 grid-cols-[4rem_minmax(0,1fr)]">
              <input name="qty" type="number" min="1" max="${Number(g.count) || 1}" value="1" aria-label="Số lượng" class="cb-input" />
              ${person ? `<select name="target" aria-label="OC nhận chủ" class="cb-input">${members.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join('')}</select>` : `<input name="target" required placeholder="Địa điểm mới..." class="cb-input" />`}
              <button type="submit" class="col-span-2 rounded bg-pine px-2.5 py-1.5 text-[11px] font-semibold text-silk-light">${person ? 'Giao nhận chủ' : 'Điều động'}</button>
            </form>` : ''}
          </div>`; }).join('')}</div>` : '<p class="text-xs text-ink-muted italic">Gia tộc chưa có lực lượng nào chờ phân phối.</p>'}
      </div>
      <div class="paper-card p-5 space-y-3 mt-5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-2">
          <div class="font-bold text-pine uppercase tracking-wider text-xs">Mốc công đức gia tộc · ${num(cd)} CĐ</div>
          ${ctx.canManage ? `<button type="button" data-rx="claim" class="${BTN_SM}" ${ready ? '' : 'disabled style="opacity:.5"'}>Nhận thưởng mốc</button>` : ''}
        </div>
        <p class="text-[11px] text-ink-muted">Công đức gia tộc là tổng công đức các thành viên dâng trên web, cộng phần QTV ghi nhận từ nhóm. Tiền thưởng vào công quỹ, lượt quay vào ví từng thành viên, lực lượng vào kho chờ Gia chủ giao.</p>
        <div class="overflow-x-auto border border-ink/15"><table class="w-full text-left text-xs border-collapse"><tbody class="divide-y divide-ink/10 bg-[#f2eadc]">${stepRows(STEPS_CLAN, cd, claimed)}</tbody></table></div>
        <p class="text-xs text-ink/85"><strong>Phúc phần của gia tộc:</strong> ${esc(voucherLine(v))}</p>
        ${ctx.canManage && held.length && members.length ? `<form data-rx="vgive" class="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
          <select name="kind" aria-label="Phúc phần" class="cb-input">${held.map((k) => `<option value="${k}">${VOUCHERS[k]} (còn ${num(v[k])})</option>`).join('')}</select>
          <select name="to" aria-label="Thành viên nhận" class="cb-input">${members.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join('')}</select>
          <button type="submit" class="${BTN_SM}">Trao cho thành viên</button>
        </form>` : ''}
      </div>`;
    el.querySelectorAll('[data-rx-guard]').forEach((f) => f.addEventListener('submit', (e) => {
      e.preventDefault();
      run('clan_guard_assign', { _clan_id: c.id, _guard_id: f.dataset.rxGuard, _qty: Math.round(Number(f.qty.value) || 0), _target: f.target.value }, 'Đã phân phối lực lượng.');
    }));
    const claim = el.querySelector('[data-rx="claim"]');
    if (claim) claim.addEventListener('click', () => run('clan_claim_merit', { _clan_id: c.id }, 'Đã nhận thưởng mốc công đức gia tộc.'));
    const vg = el.querySelector('[data-rx="vgive"]');
    if (vg) vg.addEventListener('submit', (e) => { e.preventDefault(); run('clan_voucher_give', { _clan_id: c.id, _kind: vg.kind.value, _username: vg.to.value }, 'Đã trao phúc phần.'); });
  }

  // ---------- Scene bookings ----------
  const two = (n) => String(n).padStart(2, '0');
  const when = (iso) => { const d = new Date(iso); return `${two(d.getHours())}:${two(d.getMinutes())} ${two(d.getDate())}/${two(d.getMonth() + 1)}`; };
  function scenes(el, ctx) {
    const acc = ctx.acc || {};
    const can = acc.route === 'Chính tuyến' || (window.PHH_IS_QTV && window.PHH_IS_QTV());
    const now = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    el.innerHTML = `
      <div class="grid gap-6 lg:grid-cols-12 items-start">
        <form data-rx="reg" class="paper-card p-6 lg:col-span-5 space-y-3 border-t-4 border-t-silk-gold">
          <div class="border-b border-ink/10 pb-2.5">
            <h4 class="font-serif-title text-lg font-bold text-ink">Đăng ký bài chính tuyến</h4>
            <p class="mt-0.5 text-[11px] text-ink-muted">Mỗi bài tối đa <strong>3 tiếng</strong> trên mạch; giờ mở bài không lệch quá <strong>3 tiếng</strong> so với giờ thật. Một địa điểm chỉ có một bài trong cùng khung giờ, và một nhân vật không thể ở hai bài cùng lúc.</p>
          </div>
          ${can ? `
          <div><label class="acc-label" for="sc-place">Địa điểm</label><input id="sc-place" name="place" required minlength="3" maxlength="120" placeholder="vd: Ngự Hoa Viên" class="acc-input" /></div>
          <div class="grid gap-3 grid-cols-[minmax(0,1fr)_7rem]">
            <div><label class="acc-label" for="sc-start">Giờ mở bài</label><input id="sc-start" name="start" type="datetime-local" required value="${now}" class="acc-input" /></div>
            <div><label class="acc-label" for="sc-hours">Thời lượng</label><select id="sc-hours" name="hours" class="acc-input">${[0.5, 1, 1.5, 2, 2.5, 3].map((h) => `<option value="${h}" ${h === 3 ? 'selected' : ''}>${String(h).replace('.', ',')} tiếng</option>`).join('')}</select></div>
          </div>
          <div><label class="acc-label" for="sc-note">Ghi chú (tùy chọn)</label><input id="sc-note" name="note" maxlength="300" placeholder="vd: Yến tiệc, có mặt Kỷ gia" class="acc-input" /></div>
          <button type="submit" class="${BTN} w-full">Đăng ký giờ và địa điểm</button>` : `<p class="text-xs text-ink-muted">Chỉ người chơi <strong>Chính tuyến</strong> đăng ký bài chính tuyến. Bạn vẫn xem được lịch bên cạnh.</p>`}
        </form>
        <div class="paper-card p-6 lg:col-span-7 space-y-3 border-t-4 border-t-pine">
          <h4 class="font-serif-title text-lg font-bold text-ink">Lịch bài chính tuyến</h4>
          <div data-rx="list"><p class="text-xs text-ink-muted">Đang tải lịch…</p></div>
        </div>
      </div>`;
    const list = el.querySelector('[data-rx="list"]');
    const draw = (rows) => {
      rows = Array.isArray(rows) ? rows : [];
      const t = Date.now();
      const open = rows.filter((r) => new Date(r.end).getTime() > t);
      list.innerHTML = open.length ? `<div class="overflow-x-auto border border-ink/15"><table class="w-full text-left text-xs border-collapse">
        <thead class="${HEAD}"><tr><th class="${TH}">Khung giờ</th><th class="${TH}">Địa điểm</th><th class="${TH}">Nhân vật</th><th class="${TH}"></th></tr></thead>
        <tbody class="divide-y divide-ink/10 bg-[#f2eadc]">${open.map((r) => `<tr><td class="px-3 py-2 whitespace-nowrap font-semibold">${when(r.start)} → ${when(r.end)}</td><td class="px-3 py-2">${esc(r.place)}${r.note ? `<div class="text-[11px] text-ink-muted">${esc(r.note)}</div>` : ''}</td><td class="px-3 py-2">${esc(r.who)}</td><td class="px-3 py-2 text-right">${r.mine || ctx.staff ? `<button type="button" data-rx-cancel="${esc(r.id)}" class="text-seal font-semibold hover:underline py-1">Hủy</button>` : ''}</td></tr>`).join('')}</tbody></table></div>`
        : '<p class="text-xs text-ink-muted italic">Chưa có bài chính tuyến nào đang hoặc sắp diễn ra.</p>';
      list.querySelectorAll('[data-rx-cancel]').forEach((b) => b.addEventListener('click', () => ask('scene_cancel', { _id: b.dataset.rxCancel }, 'Đã hủy đăng ký.', draw)));
    };
    load(list, 'scene_list', draw);
    const reg = el.querySelector('[data-rx="reg"]');
    if (can) reg.addEventListener('submit', (e) => {
      e.preventDefault();
      const start = new Date(reg.start.value);
      if (isNaN(start.getTime())) { say(text('scene_bad_time')); return; }
      ask('scene_register', { _place: reg.place.value, _start: start.toISOString(), _hours: Number(reg.hours.value), _note: reg.note.value }, 'Đã đăng ký giờ và địa điểm.', (rows) => { reg.place.value = ''; reg.note.value = ''; draw(rows); });
    });
    else reg.addEventListener('submit', (e) => e.preventDefault());
  }

  // ---------- Staff: Đoạn Huyền Cục ----------
  function admDhc(el, ctx) {
    const draw = (rows) => {
      rows = Array.isArray(rows) ? rows : [];
      const pending = rows.flatMap((r) => (r.pending || []).map((o) => ({ ...o, username: r.username, identity: r.identity })));
      const holders = rows.filter((r) => ASSASSINS.some((u) => Number(r.assassins && r.assassins[u.key]) > 0));
      el.innerHTML = `
        <div class="paper-card p-5 space-y-3 border-t-4 border-t-seal">
          <h3 class="font-serif-title text-lg font-bold text-ink border-b border-ink/15 pb-2">Đoạn Huyền Cục · Sát thủ của người chơi</h3>
          <div class="text-[11px] font-semibold uppercase tracking-wider text-pine">Ám tử Huyền Cục chờ duyệt (${pending.length})</div>
          ${pending.length ? pending.map((o) => `<div class="border border-ink/15 bg-[#faf6ee] p-3 text-xs space-y-1.5">
            <div><strong>${esc(o.identity || o.username)}</strong> <span class="text-ink-muted">(${esc(o.username)})</span> · ${esc(o.time)} · ${num(o.hk)} HK + ${num(o.hb)} HB</div>
            <div>Lý do: ${esc(o.reason)}</div>
            ${ctx.canDecide ? `<div class="flex flex-wrap gap-2"><button type="button" data-rx-ok="${esc(o.id)}" data-u="${esc(o.username)}" class="bg-pine text-silk-light px-3 py-1.5 text-[11px] font-semibold">Duyệt</button><button type="button" data-rx-no="${esc(o.id)}" data-u="${esc(o.username)}" class="border border-seal/40 text-seal px-3 py-1.5 text-[11px]">Từ chối và hoàn tiền</button></div>` : ''}
          </div>`).join('') : '<p class="text-xs text-ink-muted">Không có yêu cầu nào chờ duyệt.</p>'}
          <div class="text-[11px] font-semibold uppercase tracking-wider text-pine pt-2">Đang nắm giữ</div>
          ${holders.length ? `<div class="overflow-x-auto"><table class="w-full text-left text-xs border-collapse">
            <thead class="bg-paper text-ink-muted"><tr><th class="px-2 py-2 border-b border-ink/15">Người chơi</th>${ASSASSINS.map((u) => `<th class="px-2 py-2 border-b border-ink/15 text-center" title="${u.name}">${u.pts}đ</th>`).join('')}<th class="px-2 py-2 border-b border-ink/15"></th></tr></thead>
            <tbody class="divide-y divide-ink/10">${holders.map((r) => `<tr><td class="px-2 py-2"><strong>${esc(r.identity || r.username)}</strong><div class="text-[11px] text-ink-muted">${esc(r.username)}</div></td>${ASSASSINS.map((u) => `<td class="px-2 py-2 text-center font-semibold">${num(r.assassins[u.key])}</td>`).join('')}<td class="px-2 py-2 text-right">${ctx.canDecide ? `<button type="button" data-rx-use="${esc(r.username)}" class="text-seal font-semibold hover:underline py-1">Trừ đã dùng</button>` : ''}</td></tr>`).join('')}</tbody></table></div>
            <p class="text-[11px] text-ink-muted">Cột là điểm mỗi người: ${ASSASSINS.map((u) => `${u.pts}đ ${u.name}`).join(' · ')}.</p>` : '<p class="text-xs text-ink-muted">Chưa người chơi nào giữ sát thủ.</p>'}
        </div>`;
      const reload = () => load(el, 'dhc_board', draw);
      el.querySelectorAll('[data-rx-ok],[data-rx-no]').forEach((b) => b.addEventListener('click', () => {
        const ok = b.hasAttribute('data-rx-ok');
        ask('dhc_decide', { _username: b.dataset.u, _order_id: ok ? b.dataset.rxOk : b.dataset.rxNo, _approve: ok }, ok ? 'Đã duyệt Ám tử Huyền Cục.' : 'Đã từ chối và hoàn tiền.', reload);
      }));
      el.querySelectorAll('[data-rx-use]').forEach((b) => b.addEventListener('click', () => {
        const unit = (prompt(`Trừ cấp nào của ${b.dataset.rxUse}? Nhập số 1–6:\n${ASSASSINS.map((u, i) => `${i + 1}. ${u.name}`).join('\n')}`, '1') || '').trim();
        if (!/^[1-6]$/.test(unit)) return;
        const qty = parseInt(prompt('Số lượng đã dùng:', '1'), 10);
        if (!(qty > 0)) return;
        ask('dhc_use', { _username: b.dataset.rxUse, _unit: 'a' + unit, _qty: qty }, 'Đã trừ sát thủ đã dùng.', reload);
      }));
    };
    el.innerHTML = '<p class="text-xs text-ink-muted">Đang tải…</p>';
    load(el, 'dhc_board', draw);
  }

  // ---------- Staff: Chính Giác Cung on real accounts ----------
  function admCgc(el, ctx) {
    const draw = (data) => {
      const players = (data && data.players) || [];
      const clans = (data && data.clans) || [];
      el.innerHTML = `
        <div class="paper-card p-5 space-y-3 border-t-4 border-t-pine">
          <div class="border-b border-ink/15 pb-2.5">
            <h3 class="font-serif-title text-lg font-bold text-ink">Tài khoản người chơi tại Chính Giác Cung (${players.length})</h3>
            <p class="text-[11px] text-ink-muted">Thao tác ở đây đổi thẳng vào tài khoản thật: mở khóa dâng lễ, lượt quay, công đức ghi nhận từ nhóm (tối đa 150 CĐ/lần), và phúc phần đã dùng.</p>
          </div>
          ${players.length ? `<div class="overflow-x-auto"><table class="w-full text-left text-xs border-collapse">
            <thead class="bg-paper text-ink-muted"><tr><th class="px-2 py-2 border-b border-ink/15">Người chơi</th><th class="px-2 py-2 border-b border-ink/15">Dâng lễ web</th><th class="px-2 py-2 border-b border-ink/15">Lượt quay</th><th class="px-2 py-2 border-b border-ink/15">Công đức</th><th class="px-2 py-2 border-b border-ink/15">Phúc phần</th><th class="px-2 py-2 border-b border-ink/15"></th></tr></thead>
            <tbody class="divide-y divide-ink/10">${players.map((p) => `<tr>
              <td class="px-2 py-2"><strong>${esc(p.identity || p.username)}</strong><div class="text-[11px] text-ink-muted">${esc(p.username)} · ${esc(p.faction)}</div></td>
              <td class="px-2 py-2"><span class="adm-badge ${p.unlocked ? 'adm-badge-ok' : 'adm-badge-warn'}">${p.unlocked ? 'Mở' : 'Khóa'}</span><div class="text-[10px] text-ink-muted mt-0.5">${num(p.rites)}/2 lễ tuần</div></td>
              <td class="px-2 py-2 font-semibold">${num(p.spins)}</td>
              <td class="px-2 py-2 font-semibold text-pine">${num(p.cd)} CĐ</td>
              <td class="px-2 py-2 text-[11px]">${esc(voucherLine(p.vouchers))}</td>
              <td class="px-2 py-2 text-right whitespace-nowrap space-x-1.5">
                ${ctx.canOffer ? `<button type="button" data-rx-rite="${esc(p.username)}" data-open="${p.unlocked ? '' : '1'}" class="text-pine font-semibold hover:underline py-1">${p.unlocked ? 'Khóa lễ' : 'Mở lễ'}</button>` : ''}
                ${ctx.canWheel ? `<button type="button" data-rx-spin="${esc(p.username)}" class="text-[#7a5219] font-semibold hover:underline py-1">±Lượt</button>` : ''}
                ${ctx.canMerit ? `<button type="button" data-rx-cd="${esc(p.username)}" class="text-seal font-semibold hover:underline py-1">±CĐ</button>` : ''}
                ${ctx.canMerit && Object.keys(VOUCHERS).some((k) => k !== 'tokens' && Number(p.vouchers && p.vouchers[k]) > 0) ? `<button type="button" data-rx-vuse="${esc(p.username)}" class="text-ink font-semibold hover:underline py-1">Dùng phúc phần</button>` : ''}
              </td></tr>`).join('')}</tbody></table></div>` : '<p class="text-xs text-ink-muted">Chưa có người chơi nào được duyệt.</p>'}
          ${clans.length ? `<div class="text-[11px] font-semibold uppercase tracking-wider text-pine pt-2">Công đức gia tộc</div>
          <div class="flex flex-wrap gap-2">${clans.map((c) => `<span class="inline-flex items-center gap-2 border border-ink/15 bg-[#faf6ee] px-2.5 py-1.5 text-xs"><strong>${esc(c.name)}</strong> ${num(c.merit)} CĐ ${ctx.canMerit ? `<button type="button" data-rx-ccd="${esc(c.id)}" data-n="${esc(c.name)}" class="text-seal font-semibold hover:underline">±CĐ</button>` : ''}</span>`).join('')}</div>` : ''}
        </div>`;
      const reload = () => load(el, 'cgc_roster', draw);
      el.querySelectorAll('[data-rx-rite]').forEach((b) => b.addEventListener('click', () => ask('cgc_set_rite', { _username: b.dataset.rxRite, _open: b.dataset.open === '1' }, b.dataset.open === '1' ? 'Đã mở khóa dâng lễ.' : 'Đã khóa dâng lễ.', reload)));
      el.querySelectorAll('[data-rx-spin]').forEach((b) => b.addEventListener('click', () => {
        const d = parseInt(prompt(`Cấp hoặc trừ lượt quay cho ${b.dataset.rxSpin} (số âm để trừ):`, '1'), 10);
        if (!d) return;
        window.PHH_CLOUD.roulette.grantSpins(b.dataset.rxSpin, d).then((left) => { if (left !== null) { say('Đã điều chỉnh lượt quay.'); reload(); } });
      }));
      const cd = (clanMode, target, label) => {
        const d = parseInt(prompt(`Cộng hoặc trừ công đức cho ${label} (số âm để trừ):`, '50'), 10);
        if (!d) return;
        ask('cgc_adjust_merit', { _clan: clanMode, _target: target, _delta: d, _note: 'Công đức ghi nhận từ nhóm' }, 'Đã điều chỉnh công đức.', reload);
      };
      el.querySelectorAll('[data-rx-cd]').forEach((b) => b.addEventListener('click', () => cd(false, b.dataset.rxCd, b.dataset.rxCd)));
      el.querySelectorAll('[data-rx-ccd]').forEach((b) => b.addEventListener('click', () => cd(true, b.dataset.rxCcd, b.dataset.n)));
      el.querySelectorAll('[data-rx-vuse]').forEach((b) => b.addEventListener('click', () => {
        const p = players.find((x) => x.username === b.dataset.rxVuse);
        const kinds = Object.keys(VOUCHERS).filter((k) => k !== 'tokens' && Number(p.vouchers && p.vouchers[k]) > 0);
        const pick = parseInt(prompt(`Ghi nhận đã dùng phúc phần nào của ${p.username}?\n${kinds.map((k, i) => `${i + 1}. ${VOUCHERS[k]}`).join('\n')}`, '1'), 10);
        if (!kinds[pick - 1]) return;
        ask('cgc_use_voucher', { _username: p.username, _kind: kinds[pick - 1] }, 'Đã ghi nhận.', reload);
      }));
    };
    el.innerHTML = '<p class="text-xs text-ink-muted">Đang tải…</p>';
    load(el, 'cgc_roster', draw);
  }

  /** Staff score one player's case file; the reward is paid in the same step. */
  function scoreCase(item, done) {
    const ui = window.PHH_ADMIN_UI;
    if (!ui) return;
    ui.openModal(`Chấm bài suy luận — ${esc(item.author)}`, `
      <form id="rx-score-form" class="space-y-3 text-xs">
        <div class="font-semibold text-ink">${esc(item.title)}</div>
        <div class="text-[11px] text-ink-muted">Manh mối viện dẫn: ${esc(item.clues || '—')}</div>
        ${/^https?:\/\//i.test(item.link || '') ? `<a href="${esc(item.link)}" target="_blank" rel="noopener noreferrer" class="inline-block font-semibold text-pine underline break-all">Mở bài tổng hợp manh mối ↗</a>` : ''}
        <div class="max-h-64 overflow-y-auto border border-ink/15 bg-[#faf6ee] p-3 whitespace-pre-wrap leading-relaxed">${esc(item.content || item.note || '')}</div>
        <div class="grid gap-3 sm:grid-cols-2">
          <div><label class="font-semibold text-ink-muted" for="rx-score">Điểm (0–10)</label><input id="rx-score" name="score" type="number" min="0" max="10" step="0.1" required class="adm-input mt-1" /></div>
          <label class="flex items-center gap-2 pt-5"><input name="valid" type="checkbox" checked class="accent-[#1f4438]" /><span>Manh mối xác thực</span></label>
        </div>
        <div><label class="font-semibold text-ink-muted" for="rx-verdict">Nhận xét gửi người chơi</label><input id="rx-verdict" name="verdict" maxlength="500" class="adm-input mt-1" /></div>
        <div class="bg-[#eae1cf] p-2.5 text-[11px]">Khung thưởng: dưới 5đ: 0 · 5–5,9: 35 HK · 6–6,9: 50 HK · 7–7,9: 70 HK · 8–8,9: 100 HK · 9–9,9: 200 HK · 10đ: 300 HK. Hòa Kim vào ví người chơi ngay khi lưu, mỗi bài chỉ chấm một lần.</div>
        <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2">Lưu điểm và trả thưởng</button>
      </form>`);
    const form = document.getElementById('rx-score-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      run('matvong_score_case', { _id: item.id, _score: Number(form.score.value), _valid: form.valid.checked, _note: form.verdict.value }, 'Đã chấm bài và trả thưởng.', () => { ui.closeModal(); if (done) done(); });
    });
  }

  // ---------- Lending guards (player) ----------
  const LENDABLE = [{ key: 'amve', name: 'Ám vệ' }, { key: 'thive', name: 'Thị vệ' }, { key: 'hove', name: 'Hộ vệ' }];
  const unitName = (k) => (LENDABLE.find((u) => u.key === k) || { name: k }).name;
  function lend(el, ctx) {
    const acc = ctx.acc || {};
    const prot = acc.protection || {};
    const loans = Array.isArray(acc.guardLoans) ? acc.guardLoans : [];
    const borrowed = (k) => loans.filter((l) => l.dir === 'in' && l.unit === k).reduce((s, l) => s + (Number(l.qty) || 0), 0);
    const free = (k) => Math.max(0, (Number(prot[k]) || 0) - borrowed(k));
    el.innerHTML = `
      <div class="paper-card p-6 space-y-4 border-t-4 border-t-silk-gold">
        <div class="border-b border-ink/10 pb-2.5">
          <h4 class="font-serif-title text-lg font-bold text-ink">Chuyển giao lực lượng</h4>
          <p class="mt-0.5 text-[11px] text-ink-muted">Ám vệ, Thị vệ giao được cho người khác; Hộ vệ điều được sang địa điểm khác. Trong lúc giao đi, điểm bảo hộ tương ứng không còn tính cho bạn; bạn thu hồi được bất cứ lúc nào. Tử sĩ và Gia đinh không chuyển giao.</p>
        </div>
        <form data-rx="lend" class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_5.5rem_minmax(0,1.4fr)_auto] items-end">
          <div><label class="acc-label" for="ln-unit">Lực lượng</label><select id="ln-unit" name="unit" class="acc-input">${LENDABLE.map((u) => `<option value="${u.key}">${u.name} (có ${num(free(u.key))})</option>`).join('')}</select></div>
          <div><label class="acc-label" for="ln-qty">Số lượng</label><input id="ln-qty" name="qty" type="number" min="1" max="99" value="1" required class="acc-input" /></div>
          <div><label class="acc-label" for="ln-to" data-rx="tolabel"></label><input id="ln-to" name="to" required minlength="2" maxlength="120" autocomplete="off" class="acc-input" /></div>
          <button type="submit" class="${BTN}">Chuyển giao</button>
        </form>
        ${loans.length ? `<div class="overflow-x-auto border border-ink/15"><table class="w-full text-left text-xs border-collapse">
          <thead class="${HEAD}"><tr><th class="${TH}">Lực lượng</th><th class="${TH}">Tình trạng</th><th class="${TH}">Từ lúc</th><th class="${TH}"></th></tr></thead>
          <tbody class="divide-y divide-ink/10 bg-[#f2eadc]">${loans.map((l) => `<tr><td class="px-3 py-2 font-semibold">${esc(unitName(l.unit))} × ${num(l.qty)}</td><td class="px-3 py-2">${l.dir === 'in' ? 'Nhận từ' : l.dir === 'place' ? 'Đang giữ' : 'Đang theo'} <strong>${esc(l.who)}</strong></td><td class="px-3 py-2 whitespace-nowrap">${esc(l.time)}</td><td class="px-3 py-2 text-right">${l.dir === 'in' ? '' : `<button type="button" data-rx-back="${esc(l.id)}" class="text-seal font-semibold hover:underline py-1">Thu hồi</button>`}</td></tr>`).join('')}</tbody></table></div>` : ''}
      </div>`;
    const f = el.querySelector('[data-rx="lend"]');
    const label = () => { el.querySelector('[data-rx="tolabel"]').textContent = f.unit.value === 'hove' ? 'Địa điểm mới' : 'Tên đăng nhập người nhận'; };
    f.unit.addEventListener('change', label); label();
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      run('guard_lend', { _unit: f.unit.value, _qty: Math.round(Number(f.qty.value) || 0), _target: f.to.value }, 'Đã chuyển giao lực lượng.');
    });
    el.querySelectorAll('[data-rx-back]').forEach((b) => b.addEventListener('click', () => run('guard_recall', { _id: b.dataset.rxBack }, 'Đã thu hồi lực lượng.')));
  }

  // ---------- Gifting and selling offerings ----------
  const inShop = (it) => Number(it.hb) > 0;
  function myClans() {
    try { return (JSON.parse(localStorage.getItem('phh_clan_bank_v1') || '{}').clans || []).filter((c) => c && c.id); } catch (e) { return []; }
  }
  const holds = (c, name) => [c.head, c.managerA].concat(Array.isArray(c.members) ? c.members : []).some((m) => m && String(m.name || '').toLowerCase() === name);
  function items(el, ctx) {
    const acc = ctx.acc || {};
    const bag = (Array.isArray(acc.trapLe) ? acc.trapLe : []).filter((it) => Number(it.qty) > 0 && inShop(it));
    const clans = myClans().filter((c) => holds(c, acc.username));
    el.innerHTML = `
      <div class="paper-card p-6 space-y-4 border-t-4 border-t-silk-gold">
        <div class="border-b border-ink/10 pb-2.5">
          <h4 class="font-serif-title text-lg font-bold text-ink">Tặng, bán lễ vật</h4>
          <p class="mt-0.5 text-[11px] text-ink-muted">Tặng thì lễ vật sang tay ngay. Bán thì chờ người mua đồng ý mới trừ tiền; lễ vật được giữ riêng trong lúc chờ. Tặng hay biếu đều cần có bài role hợp lý. Vật ngự ban chỉ truyền cho hậu duệ, do QTV ghi nhận.</p>
        </div>
        ${bag.length ? `<form data-rx="send" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 items-end">
          <div><label class="acc-label" for="it-name">Lễ vật</label><select id="it-name" name="item" class="acc-input">${bag.map((it) => `<option value="${esc(it.name)}">${esc(it.name)} (có ${num(it.qty)})</option>`).join('')}</select></div>
          <div><label class="acc-label" for="it-qty">Số lượng</label><input id="it-qty" name="qty" type="number" min="1" value="1" required class="acc-input" /></div>
          <div><label class="acc-label" for="it-mode">Hình thức</label><select id="it-mode" name="mode" class="acc-input"><option value="gift">Tặng người chơi</option><option value="sell">Bán cho người chơi</option>${clans.map((c) => `<option value="clan:${esc(c.id)}">Gửi vào tráp lễ ${esc(c.name)}</option>`).join('')}</select></div>
          <div data-rx="towrap"><label class="acc-label" for="it-to">Tên đăng nhập người nhận</label><input id="it-to" name="to" autocomplete="off" class="acc-input" /></div>
          <div data-rx="pricewrap"><label class="acc-label" for="it-price">Tổng giá (HB)</label><input id="it-price" name="price" type="number" min="1" class="acc-input" /></div>
          <div data-rx="notewrap"><label class="acc-label" for="it-note">Lý do / bài role</label><input id="it-note" name="note" maxlength="200" class="acc-input" /></div>
          <button type="submit" class="${BTN}">Xác nhận</button>
        </form>` : '<p class="text-xs text-ink-muted">Chưa có lễ vật nào để tặng hoặc bán.</p>'}
        <div data-rx="offers"></div>
      </div>`;
    const f = el.querySelector('[data-rx="send"]');
    if (f) {
      const show = (name, on) => { el.querySelector(`[data-rx="${name}"]`).style.display = on ? '' : 'none'; };
      const sync = () => { const m = f.mode.value; show('towrap', !m.startsWith('clan:')); show('pricewrap', m === 'sell'); show('notewrap', m.startsWith('clan:')); f.to.required = !m.startsWith('clan:'); f.price.required = m === 'sell'; };
      f.mode.addEventListener('change', sync); sync();
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const m = f.mode.value; const name = f.item.value; const qty = Math.round(Number(f.qty.value) || 0);
        if (m.startsWith('clan:')) { run('item_to_clan', { _clan_id: m.slice(5), _name: name, _qty: qty, _note: f.note.value }, 'Đã gửi vào tráp lễ gia tộc.'); return; }
        const price = m === 'sell' ? Math.round(Number(f.price.value) || 0) : 0;
        if (m === 'sell' && price < 1) { say(text('bad_amount')); return; }
        run('item_send', { _name: name, _qty: qty, _username: f.to.value, _price: price }, price ? 'Đã gửi lời bán, chờ người mua đồng ý.' : 'Đã tặng lễ vật.');
      });
    }
    const box = el.querySelector('[data-rx="offers"]');
    load(box, 'item_offers', (rows) => {
      rows = Array.isArray(rows) ? rows : [];
      box.innerHTML = rows.length ? `<div class="space-y-2"><div class="text-[11px] font-semibold uppercase tracking-wider text-pine">Lời bán đang chờ</div>${rows.map((o) => `<div class="acc-inner-box flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs">
        <div><strong>${esc(o.name)} × ${num(o.qty)}</strong> · ${num(o.price)} HB<div class="text-[11px] text-ink-muted">${o.mine ? `Chờ ${esc(o.buyer)} trả lời` : `${esc(o.seller)} muốn bán cho bạn`}</div></div>
        <div class="flex gap-2">${o.mine ? '' : `<button type="button" data-rx-yes="${esc(o.id)}" class="${BTN_SM}">Mua</button>`}<button type="button" data-rx-close="${esc(o.id)}" class="text-seal font-semibold hover:underline px-1 py-1">${o.mine ? 'Rút lại' : 'Từ chối'}</button></div></div>`).join('')}</div>` : '';
      box.querySelectorAll('[data-rx-yes]').forEach((b) => b.addEventListener('click', () => run('item_offer_close', { _id: b.dataset.rxYes, _accept: true }, 'Đã mua lễ vật.')));
      box.querySelectorAll('[data-rx-close]').forEach((b) => b.addEventListener('click', () => run('item_offer_close', { _id: b.dataset.rxClose, _accept: false }, 'Đã đóng lời bán.')));
    });
  }

  // ---------- The clan's chest ----------
  function stock(el, ctx) {
    const c = ctx.clan || {};
    const list = (Array.isArray(c.stock) ? c.stock : []).filter((it) => Number(it.qty) > 0);
    const log = Array.isArray(c.stockLog) ? c.stockLog : [];
    const state = { done: 'Đã nhập', pending: 'Chờ duyệt', approved: 'Đã duyệt', rejected: 'Từ chối' };
    el.innerHTML = `
      <div class="paper-card p-5 space-y-3 mt-5">
        <div class="font-bold text-pine uppercase tracking-wider text-xs border-b border-ink/15 pb-2">Lễ vật tộc nhân gửi vào</div>
        <p class="text-[11px] text-ink-muted">Tộc nhân gửi lễ vật từ mục Tráp Lễ của mình. Muốn lấy ra thì gửi đề xuất, người quản lý công quỹ duyệt xong lễ vật vào Tráp Lễ cá nhân.</p>
        ${list.length ? `<div class="flex flex-wrap gap-2">${list.map((it) => `<span class="border border-ink/15 bg-[#faf6ee] px-2.5 py-1.5 text-xs"><strong>${esc(it.name)}</strong> × ${num(it.qty)}</span>`).join('')}</div>
        <form data-rx="ask" class="grid gap-2 sm:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1.4fr)_auto]">
          <select name="item" aria-label="Lễ vật" class="cb-input">${list.map((it) => `<option value="${esc(it.name)}">${esc(it.name)} (còn ${num(it.qty)})</option>`).join('')}</select>
          <input name="qty" type="number" min="1" value="1" required aria-label="Số lượng" class="cb-input" />
          <input name="note" required maxlength="200" placeholder="Dùng vào việc gì, bài role nào" class="cb-input" />
          <button type="submit" class="${BTN_SM}">Đề xuất lấy</button>
        </form>` : '<p class="text-xs text-ink-muted italic">Chưa có lễ vật nào được gửi vào.</p>'}
        ${log.length ? `<div class="overflow-x-auto border border-ink/15"><table class="w-full text-left text-xs border-collapse"><tbody class="divide-y divide-ink/10 bg-[#f2eadc]">${log.slice(0, 40).map((r) => `<tr><td class="px-3 py-2 whitespace-nowrap text-ink-muted">${esc(r.time)}</td><td class="px-3 py-2"><strong>${esc(r.by)}</strong> ${r.kind === 'in' ? 'gửi' : 'xin lấy'} ${esc(r.name)} × ${num(r.qty)}${r.note ? `<div class="text-[11px] text-ink-muted">${esc(r.note)}</div>` : ''}</td><td class="px-3 py-2 whitespace-nowrap">${state[r.status] || esc(r.status)}</td><td class="px-3 py-2 text-right whitespace-nowrap">${r.status === 'pending' && ctx.canManage ? `<button type="button" data-rx-yes="${esc(r.id)}" class="text-pine font-semibold hover:underline px-1 py-1">Duyệt</button> <button type="button" data-rx-no="${esc(r.id)}" class="text-seal font-semibold hover:underline px-1 py-1">Từ chối</button>` : ''}</td></tr>`).join('')}</tbody></table></div>` : ''}
      </div>`;
    const f = el.querySelector('[data-rx="ask"]');
    if (f) f.addEventListener('submit', (e) => { e.preventDefault(); run('clan_item_request', { _clan_id: c.id, _name: f.item.value, _qty: Math.round(Number(f.qty.value) || 0), _note: f.note.value }, 'Đã gửi đề xuất cho người quản lý.'); });
    const decide = (id, ok) => run('clan_item_decide', { _clan_id: c.id, _req_id: id, _approve: ok }, ok ? 'Đã duyệt, lễ vật vào tráp người xin.' : 'Đã từ chối.');
    el.querySelectorAll('[data-rx-yes]').forEach((b) => b.addEventListener('click', () => decide(b.dataset.rxYes, true)));
    el.querySelectorAll('[data-rx-no]').forEach((b) => b.addEventListener('click', () => decide(b.dataset.rxNo, false)));
  }

  // ---------- Land deeds: a person's own lots, or a clan's for its managers ----------
  function deeds(el, ctx) {
    let lots = {};
    try { lots = JSON.parse(localStorage.getItem('phh_lot_market_v1') || '{}').lots || {}; } catch (e) { /* no market loaded */ }
    const acc = ctx.acc || {};
    const clan = ctx.clan;
    const mine = Object.keys(lots).filter((id) => { const l = lots[id] || {}; return l.status === 'owned' && (clan ? l.ownerType === 'clan' && l.clanId === clan.id : l.ownerType === 'personal' && l.buyerAccountId === acc.id); });
    if (!mine.length || (clan && !ctx.canManage)) { el.innerHTML = ''; return; }
    const targets = clan ? [] : myClans().filter((c) => holds(c, acc.username));
    const input = clan ? 'cb-input' : 'acc-input';
    const code = (id) => id.replace(/^p-/, '').toUpperCase();
    el.innerHTML = `
      <form data-rx="deed" class="paper-card p-6 space-y-3 border-t-4 border-t-pine ${clan ? 'mt-5' : ''}">
        <h4 class="font-serif-title text-base font-bold text-ink">Sang tên địa bạ${clan ? ' của gia tộc' : ''}</h4>
        <div class="grid gap-3 sm:grid-cols-2">
          <div><label class="acc-label" for="dd-lot">Lô đất</label><select id="dd-lot" name="lot" class="${input}">${mine.map((id) => `<option value="${esc(id)}">Lô ${esc(code(id))} · ${num(lots[id].priceHB)} HB</option>`).join('')}</select></div>
          <div><label class="acc-label" for="dd-kind">Sang tên cho</label><select id="dd-kind" name="kind" class="${input}"><option value="player">Người chơi</option>${targets.map((c) => `<option value="${esc(c.id)}">Gia tộc ${esc(c.name)}</option>`).join('')}</select></div>
        </div>
        <div data-rx="towrap"><label class="acc-label" for="dd-to">Tên đăng nhập người nhận</label><input id="dd-to" name="to" autocomplete="off" class="${input}" /></div>
        <button type="submit" class="${BTN} w-full">Sang tên</button>
        <p class="text-[11px] text-ink-muted">Địa bạ không cầm cố, không cho thuê. Tiền mua bán hai bên tự chuyển bằng Hòa Bạc. Sang tên xong không tự lấy lại được.</p>
      </form>`;
    const f = el.querySelector('[data-rx="deed"]');
    const sync = () => { const p = f.kind.value === 'player'; el.querySelector('[data-rx="towrap"]').style.display = p ? '' : 'none'; f.to.required = p; };
    f.kind.addEventListener('change', sync); sync();
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = f.kind.value === 'player';
      const to = p ? f.to.value.trim() : f.kind.value;
      if (!confirm(`Sang tên lô ${code(f.lot.value)} cho ${p ? to : f.kind.options[f.kind.selectedIndex].text}?`)) return;
      run('deed_transfer', { _lot_id: f.lot.value, _kind: p ? 'player' : 'clan', _to: to }, 'Đã sang tên địa bạ.');
    });
  }

  // ---------- Staff: cases ----------
  const dmy = (iso) => String(iso || '').split('-').reverse().join('/');
  function admCases(el) {
    let editing = null;
    const draw = (data) => {
      const cases = (data && data.cases) || [];
      const sets = (data && data.clueCases) || [];
      const cur = cases.find((c) => c.id === editing) || {};
      el.innerHTML = `
        <div class="paper-card p-5 space-y-3 border-t-4 border-t-pine">
          <div class="border-b border-ink/15 pb-2">
            <h3 class="font-serif-title text-lg font-bold text-ink">Vụ án đang mở (${cases.filter((c) => !c.closed).length})</h3>
            <p class="text-[11px] text-ink-muted">Người chơi chọn vụ án ở đây khi nộp suy luận, tối đa 2 lần mỗi vụ. Gắn bộ manh mối thì các manh mối "Ngày 1 - Ngày 4"… tự mở và tự hết hạn tính từ ngày mở án; đóng án là toàn bộ manh mối của án ngừng phát. Bộ chưa gắn vụ án nào thì không giới hạn ngày.</p>
          </div>
          <form data-rx="case" class="grid gap-3 sm:grid-cols-2 text-xs">
            <label class="font-semibold text-ink-muted">Tên vụ án (người chơi thấy)<input name="title" required minlength="3" maxlength="160" value="${esc(cur.title || '')}" class="adm-input mt-1" /></label>
            <label class="font-semibold text-ink-muted">Ngày mở án (Ngày 1)<input name="day" type="date" required value="${esc(cur.openedOn || (data && data.today) || '')}" class="adm-input mt-1" /></label>
            <label class="font-semibold text-ink-muted sm:col-span-2">Bộ manh mối (chỉ QTV thấy)<select name="clue" class="adm-input mt-1"><option value="">— Không gắn —</option>${sets.map((s) => `<option value="${esc(s)}" ${cur.clueCase === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></label>
            <div class="sm:col-span-2 flex flex-wrap gap-2"><button type="submit" class="bg-pine text-silk-light px-3 py-2 text-xs font-bold">${editing ? 'Lưu vụ án' : 'Mở vụ án'}</button>${editing ? '<button type="button" data-rx="new" class="border border-ink/25 px-3 py-2 text-xs">Thôi sửa</button>' : ''}</div>
          </form>
          ${cases.length ? `<div class="overflow-x-auto"><table class="w-full text-left text-xs border-collapse"><tbody class="divide-y divide-ink/10">${cases.map((c) => `<tr><td class="px-2 py-2"><strong>${esc(c.title)}</strong><div class="text-[11px] text-ink-muted">${esc(c.clueCase || 'Không gắn bộ manh mối')}</div></td><td class="px-2 py-2 whitespace-nowrap">Từ ${esc(dmy(c.openedOn))}</td><td class="px-2 py-2"><span class="adm-badge ${c.closed ? 'adm-badge-bad' : 'adm-badge-ok'}">${c.closed ? 'Đã đóng' : 'Đang mở'}</span></td><td class="px-2 py-2 text-right whitespace-nowrap space-x-2"><button type="button" data-rx-edit="${esc(c.id)}" class="text-pine font-semibold hover:underline py-1">Sửa</button><button type="button" data-rx-shut="${esc(c.id)}" class="text-seal font-semibold hover:underline py-1">${c.closed ? 'Mở lại' : 'Đóng án'}</button></td></tr>`).join('')}</tbody></table></div>` : ''}
        </div>`;
      const f = el.querySelector('[data-rx="case"]');
      const save = (c, msg) => ask('case_save', { _id: c.id || null, _title: c.title, _clue_case: c.clueCase || '', _opened_on: c.openedOn, _closed: Boolean(c.closed) }, msg, (next) => { editing = null; draw(next); });
      f.addEventListener('submit', (e) => { e.preventDefault(); save({ id: editing, title: f.title.value, clueCase: f.clue.value, openedOn: f.day.value, closed: cur.closed }, 'Đã lưu vụ án.'); });
      const fresh = el.querySelector('[data-rx="new"]');
      if (fresh) fresh.addEventListener('click', () => { editing = null; draw(data); });
      el.querySelectorAll('[data-rx-edit]').forEach((b) => b.addEventListener('click', () => { editing = b.dataset.rxEdit; draw(data); }));
      el.querySelectorAll('[data-rx-shut]').forEach((b) => b.addEventListener('click', () => { const c = cases.find((x) => x.id === b.dataset.rxShut); save({ ...c, closed: !c.closed }, c.closed ? 'Đã mở lại vụ án.' : 'Đã đóng vụ án.'); }));
    };
    el.innerHTML = '<p class="text-xs text-ink-muted">Đang tải…</p>';
    load(el, 'case_list', draw);
  }

  const KINDS = { dhc, merit, clan, scenes, lend, items, stock, deeds, 'adm-dhc': admDhc, 'adm-cgc': admCgc, 'adm-cases': admCases };
  window.PHH_RULES_UI = {
    scan(root, ctx) {
      if (!root) return;
      if (ctx && ctx.say) say = ctx.say;
      root.querySelectorAll('[data-rules]').forEach((el) => { const f = KINDS[el.dataset.rules]; if (f) f(el, ctx || {}); });
    },
    scoreCase,
    errorText: text
  };
})();
