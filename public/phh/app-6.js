  (function () {
    'use strict';

    const LM_STORE_KEY = 'phh_lot_market_v1';
    const CB_STORE_KEY = 'phh_clan_bank_v1';
    const ADM_SESSION_KEY = 'phh_admin_session_v1';
    const ADM_STORE_KEY = 'phh_admin_state_v1';
    const ACC_SESSION_KEY = 'phh_player_session_v1';
    const ACC_STORE_KEY = 'phh_player_accounts_v1';

    let lmState = null;
    let lmBuyerMode = 'personal'; // 'personal' | 'clan'
    let lmSubTab = 'pending';     // 'pending' | 'approved' | 'all' | 'registry'
    let lmOwnerFilter = 'all';    // 'all' | 'personal' | 'clan'
    let lmSearch = '';
    let lmSelectedLotId = '';

    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function nowVN() {
      return new Date().toLocaleString('vi-VN', { hour12: false });
    }

    function uid(prefix) {
      return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    }

    function fmtHB(n) {
      return Number(n || 0).toLocaleString('vi-VN') + ' HB';
    }

    function notify(msg) {
      if (typeof showToast === 'function') showToast(msg);
      else alert(msg);
    }

    function getCatalog() {
      return window.PHH_LOT_CATALOG || { LOT_PINS: [], LOT_DISTRICTS: [], TIER_PIN_STYLE: {}, redrawOverlay: null };
    }

    function getLotMeta(lotId) {
      const cat = getCatalog();
      const p = (cat.LOT_PINS || []).find(x => x.id === lotId);
      if (!p) return null;
      const d = (cat.LOT_DISTRICTS || []).find(x => x.id === p.dist);
      const st = (cat.TIER_PIN_STYLE || {})[p.tier] || { label: p.tier, price: 2000 };
      const code = p.id.replace(/^p-/, '').toUpperCase();
      return {
        id: p.id,
        code,
        distId: p.dist,
        distName: d ? d.name : p.dist,
        tier: p.tier,
        tierLabel: st.label,
        num: p.num,
        road: p.road,
        priceHB: st.price,
        label: `[${code}] ${d ? d.name : ''} · ${p.road}`
      };
    }

    function getSession() {
      let isAdmin = false;
      let adminName = '';
      try {
        const sid = sessionStorage.getItem(ADM_SESSION_KEY) || localStorage.getItem(ADM_SESSION_KEY);
        const raw = localStorage.getItem(ADM_STORE_KEY);
        if (sid && raw) {
          const adm = JSON.parse(raw);
          const found = (adm.accounts || []).find(a => a.id === sid && a.active);
          // Acting as QTV here needs the matching permission, which the server also checks.
          if (found && (!window.PHH_CLOUD || window.PHH_CLOUD.can('lots:supreme'))) {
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
          if (Array.isArray(list)) player = list.find(a => a.id === psid) || null;
        }
      } catch (e) {}

      return { isAdmin, adminName, player };
    }

    function getClans() {
      try {
        const raw = localStorage.getItem(CB_STORE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.clans)) return parsed.clans;
        }
      } catch (e) {}
      return [];
    }

    function saveClans(clans) {
      try {
        const raw = localStorage.getItem(CB_STORE_KEY);
        const parsed = raw ? JSON.parse(raw) : { clans: [] };
        parsed.clans = clans;
        localStorage.setItem(CB_STORE_KEY, JSON.stringify(parsed));
        return true;
      } catch (e) {
        return false;
      }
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

    function savePlayerAccounts(list) {
      try {
        localStorage.setItem(ACC_STORE_KEY, JSON.stringify(list));
        return true;
      } catch (e) {
        return false;
      }
    }

    function defaultMarketState() {
      return {
        lots: {},
        orders: [],
        seq: 1
      };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(LM_STORE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            lmState = {
              lots: parsed.lots && typeof parsed.lots === 'object' ? parsed.lots : {},
              orders: Array.isArray(parsed.orders) ? parsed.orders : [],
              seq: Number(parsed.seq) || (Array.isArray(parsed.orders) ? parsed.orders.length + 1 : 1)
            };
          }
        }
      } catch (e) {}
      if (!lmState) lmState = defaultMarketState();
      return lmState;
    }

    function saveState() {
      try {
        localStorage.setItem(LM_STORE_KEY, JSON.stringify(lmState));
      } catch (e) {}
    }

    function getLotInfo(lotId) {
      if (!lmState) loadState();
      const rec = lmState.lots[lotId];
      if (!rec) return { status: 'available' };
      return rec;
    }

    function getStatusSummary(lotId) {
      const info = getLotInfo(lotId);
      if (info.status === 'pending') return `Chờ duyệt (${info.ownerType === 'clan' ? 'Gia tộc' : 'Cá nhân'})`;
      if (info.status === 'owned') return info.ownerType === 'clan' ? `Đã thuộc ${info.clanName}` : `Đã thuộc ${info.buyerName} (Cá nhân)`;
      if (info.status === 'frozen') return 'Đang phong tỏa';
      return 'Mở bán';
    }

    function getTooltipLine(lotId) {
      const info = getLotInfo(lotId);
      if (info.status === 'pending') {
        const target = info.ownerType === 'clan' ? `${esc(info.clanName)} (ĐD: ${esc(info.representativeName || '—')})` : `${esc(info.buyerName)} (Cá nhân)`;
        return `<span class="text-[#e8b85a] font-semibold">● Chờ duyệt:</span> <span class="text-ink-mist">${target}</span>`;
      }
      if (info.status === 'owned') {
        if (info.ownerType === 'clan') {
          return `<span class="text-[#7fd1b1] font-semibold">● Thuộc gia tộc:</span> <span class="text-silk-light">${esc(info.clanName)}</span>`;
        }
        return `<span class="text-[#d9857a] font-semibold">● Sở hữu cá nhân:</span> <span class="text-silk-light">${esc(info.buyerName)}</span>`;
      }
      if (info.status === 'frozen') {
        return `<span class="text-[#b8c4bf] font-semibold">● Tạm phong tỏa</span>`;
      }
      return `<span class="text-[#9ec4ae]">● Đang mở bán — nhấn để chọn mua</span>`;
    }

    function populateLotSelect() {
      const sel = document.getElementById('lm-lot-select');
      if (!sel) return;
      const cat = getCatalog();
      const prev = lmSelectedLotId || sel.value;
      const grouped = {};
      (cat.LOT_DISTRICTS || []).forEach(d => { grouped[d.id] = { name: d.name, items: [] }; });
      (cat.LOT_PINS || []).forEach(p => {
        if (!grouped[p.dist]) grouped[p.dist] = { name: p.dist, items: [] };
        grouped[p.dist].items.push(p);
      });
      sel.innerHTML = Object.keys(grouped).map(distId => {
        const g = grouped[distId];
        const opts = g.items.map(p => {
          const m = getLotMeta(p.id);
          const info = getLotInfo(p.id);
          const stTxt = info.status === 'available' ? 'Mở bán' : info.status === 'pending' ? 'Chờ duyệt' : info.status === 'frozen' ? 'Phong tỏa' : (info.ownerType === 'clan' ? 'Đã bán · GT' : 'Đã bán · CN');
          return `<option value="${esc(p.id)}">[${esc(m.code)}] Lô ${m.num} · ${esc(m.road)} — ${fmtHB(m.priceHB)} (${stTxt})</option>`;
        }).join('');
        return `<optgroup label="${esc(g.name)}">${opts}</optgroup>`;
      }).join('');
      if (prev && (cat.LOT_PINS || []).some(p => p.id === prev)) {
        sel.value = prev;
      } else if (sel.options.length) {
        lmSelectedLotId = sel.value;
      }
      updateLotStatusHint();
    }

    function updateLotStatusHint() {
      const sel = document.getElementById('lm-lot-select');
      const hint = document.getElementById('lm-lot-status-hint');
      const btn = document.getElementById('lm-submit-btn');
      if (!sel || !hint || !btn) return;
      const lotId = sel.value;
      lmSelectedLotId = lotId;
      const info = getLotInfo(lotId);
      const m = getLotMeta(lotId);
      if (!m) { hint.textContent = ''; return; }
      if (info.status === 'available') {
        hint.innerHTML = `<span class="text-[#1f4438] font-semibold">● Đang mở bán</span> · Giá niêm yết: <strong>${fmtHB(m.priceHB)}</strong>`;
        btn.disabled = false;
        btn.classList.remove('opacity-50', 'cursor-not-allowed');
      } else if (info.status === 'pending') {
        const who = info.ownerType === 'clan' ? `${esc(info.clanName)} (đại diện ${esc(info.representativeName || '—')})` : `${esc(info.buyerName)} (cá nhân)`;
        hint.innerHTML = `<span class="text-[#8a5d21] font-semibold">● Đang có lệnh chờ duyệt</span> (${who}) — tạm khóa đặt trùng.`;
        btn.disabled = true;
        btn.classList.add('opacity-50', 'cursor-not-allowed');
      } else if (info.status === 'owned') {
        const who = info.ownerType === 'clan' ? `Gia tộc ${esc(info.clanName)}` : `Cá nhân ${esc(info.buyerName)}`;
        hint.innerHTML = `<span class="text-[#7e2b27] font-semibold">● Đã cấp khế</span> cho ${who} (${esc(info.orderCode || '')}).`;
        btn.disabled = true;
        btn.classList.add('opacity-50', 'cursor-not-allowed');
      } else if (info.status === 'frozen') {
        hint.innerHTML = `<span class="text-[#364540] font-semibold">● Lô đang bị phong tỏa</span> — liên hệ QTV để biết thêm.`;
        btn.disabled = true;
        btn.classList.add('opacity-50', 'cursor-not-allowed');
      }
    }

    function populateClanSelect() {
      const sel = document.getElementById('lm-clan-select');
      const hint = document.getElementById('lm-clan-balance-hint');
      if (!sel) return;
      const clans = getClans();
      const prev = sel.value;
      if (!clans.length) {
        sel.innerHTML = '<option value="">(Chưa có gia tộc nào trong Ngân hàng Gia tộc)</option>';
        if (hint) hint.innerHTML = 'Vui lòng mở mục <strong>Ngân hàng Gia tộc</strong> để khởi tạo gia tộc trước.';
        return;
      }
      sel.innerHTML = clans.map(c => `<option value="${esc(c.id)}">${esc(c.name)} (${esc(c.tier || 'Gia tộc')}) — Quỹ: ${fmtHB(c.balanceHB)}</option>`).join('');
      if (prev && clans.some(c => c.id === prev)) sel.value = prev;
      updateClanBalanceHint();
    }

    function updateClanBalanceHint() {
      const sel = document.getElementById('lm-clan-select');
      const hint = document.getElementById('lm-clan-balance-hint');
      if (!sel || !hint) return;
      const clan = getClans().find(c => c.id === sel.value);
      if (!clan) { hint.textContent = ''; return; }
      const m = getLotMeta(lmSelectedLotId);
      const enough = !m || Number(clan.balanceHB || 0) >= m.priceHB;
      hint.innerHTML = `Số dư quỹ gia tộc: <strong>${fmtHB(clan.balanceHB)}</strong> ${enough ? '<span class="text-[#1f4438]">· Đủ chi trả</span>' : '<span class="text-[#7e2b27]">· Chưa đủ (cần nạp thêm hoặc QTV xét duyệt ngoài)</span>'}`;
    }

    function populatePaySource() {
      const sel = document.getElementById('lm-pay-source');
      if (!sel) return;
      const { player } = getSession();
      if (lmBuyerMode === 'personal') {
        const walletTxt = player ? `Ví tài khoản cá nhân (${fmtHB(player.assets?.hb || 0)})` : 'Ví tài khoản cá nhân (cần đăng nhập Tài khoản)';
        sel.innerHTML = `
          <option value="wallet">${esc(walletTxt)}</option>
          <option value="manual">Đã nộp / Đối soát trực tiếp với QTV</option>
        `;
      } else {
        sel.innerHTML = `
          <option value="clan_fund">Trích từ Quỹ Ngân hàng Gia tộc (khuyến nghị)</option>
          <option value="manual">Đã nộp / Đối soát trực tiếp với QTV</option>
        `;
      }
    }

    function syncSessionPrefill() {
      const { isAdmin, adminName, player } = getSession();
      const pName = document.getElementById('lm-personal-name');
      const rName = document.getElementById('lm-rep-name');
      const sNote = document.getElementById('lm-session-note');
      if (player) {
        const dn = player.displayName || player.ocName || player.username || '';
        if (pName && !pName.value) pName.value = dn;
        if (rName && !rName.value) rName.value = dn;
      }
      if (sNote) {
        if (isAdmin) {
          sNote.innerHTML = `Đang đăng nhập quyền <strong>QTV (${esc(adminName)})</strong> — có thể duyệt, từ chối, phong tỏa hoặc thu hồi lô ngay bên dưới.`;
        } else if (player) {
          sNote.innerHTML = `Đang đăng nhập <strong>${esc(player.displayName || player.username)}</strong> (Ví cá nhân: <strong>${fmtHB(player.assets?.hb || 0)}</strong>).`;
        } else {
          sNote.innerHTML = `Chưa đăng nhập Tài khoản. Bạn vẫn có thể gửi đơn mua ghi tên, hoặc đăng nhập tại mục <strong>Tài khoản</strong> để liên kết ví cá nhân.`;
        }
      }
      const qtvBox = document.getElementById('lm-qtv-status-box');
      if (qtvBox) {
        if (isAdmin) {
          qtvBox.innerHTML = `<span class="lm-badge-clan px-3 py-1.5 text-[11px] font-semibold">QTV: ${esc(adminName)} · Đã mở quyền kiểm duyệt</span>`;
        } else {
          qtvBox.innerHTML = '';
        }
      }
    }

    function setBuyerMode(mode) {
      lmBuyerMode = mode === 'clan' ? 'clan' : 'personal';
      document.getElementById('lm-buyer-personal')?.classList.toggle('active', lmBuyerMode === 'personal');
      document.getElementById('lm-buyer-clan')?.classList.toggle('active', lmBuyerMode === 'clan');
      document.getElementById('lm-personal-fields')?.classList.toggle('hidden', lmBuyerMode !== 'personal');
      document.getElementById('lm-clan-fields')?.classList.toggle('hidden', lmBuyerMode !== 'clan');
      if (lmBuyerMode === 'clan') populateClanSelect();
      populatePaySource();
    }

    function renderKPIs() {
      const box = document.getElementById('lm-kpi-row');
      if (!box) return;
      const cat = getCatalog();
      const totalLots = (cat.LOT_PINS || []).length;
      let pending = 0, personalOwned = 0, clanOwned = 0, frozen = 0;
      (cat.LOT_PINS || []).forEach(p => {
        const info = getLotInfo(p.id);
        if (info.status === 'pending') pending++;
        else if (info.status === 'owned' && info.ownerType === 'personal') personalOwned++;
        else if (info.status === 'owned' && info.ownerType === 'clan') clanOwned++;
        else if (info.status === 'frozen') frozen++;
      });
      const open = Math.max(0, totalLots - pending - personalOwned - clanOwned - frozen);
      const tiles = [
        { label: 'Lô mở bán', val: `${open}/${totalLots}`, cls: 'text-silk-light' },
        { label: 'Chờ kiểm duyệt', val: pending, cls: 'text-[#e8b85a]' },
        { label: 'Thuộc Cá nhân', val: personalOwned, cls: 'text-[#eab0a7]' },
        { label: 'Thuộc Gia tộc', val: clanOwned, cls: 'text-[#8fd4b8]' },
        { label: 'Đang phong tỏa', val: frozen, cls: 'text-ink-mist' }
      ];
      box.innerHTML = tiles.map(t => `
        <div class="border border-silk-gold/30 bg-pine-deep/75 px-3 py-2.5">
          <div class="text-[10px] uppercase tracking-[0.1em] text-ink-mist/85">${t.label}</div>
          <div class="mt-0.5 font-phh-title text-xl ${t.cls}">${t.val}</div>
        </div>
      `).join('');
    }

    function ownerBadge(type) {
      if (type === 'clan') return '<span class="lm-badge-clan inline-block px-2 py-0.5 text-[10px] font-semibold">Gia tộc</span>';
      return '<span class="lm-badge-personal inline-block px-2 py-0.5 text-[10px] font-semibold">Cá nhân</span>';
    }

    function orderStatusBadge(st) {
      if (st === 'pending') return '<span class="lm-badge-wait inline-block px-2 py-0.5 text-[10px] font-semibold">Chờ duyệt</span>';
      if (st === 'approved') return '<span class="lm-badge-open inline-block px-2 py-0.5 text-[10px] font-semibold">Đã cấp khế</span>';
      if (st === 'rejected') return '<span class="lm-badge-reject inline-block px-2 py-0.5 text-[10px] font-semibold">Từ chối</span>';
      return '<span class="lm-badge-frozen inline-block px-2 py-0.5 text-[10px] font-semibold">Đã hủy</span>';
    }

    function matchesSearch(hay) {
      if (!lmSearch) return true;
      return String(hay || '').toLowerCase().includes(lmSearch.toLowerCase());
    }

    function renderOrdersTable(list) {
      const { isAdmin, player } = getSession();
      if (!list.length) {
        return `<div class="border border-silk-gold/25 bg-pine-deep/55 py-8 text-center text-xs text-ink-mist">Chưa có lệnh mua phù hợp bộ lọc hiện tại.</div>`;
      }
      const rows = list.map(o => {
        const whoHtml = o.buyerType === 'clan'
          ? `<div class="font-semibold text-silk-light">${esc(o.clanName)}</div><div class="text-[10.5px] text-ink-mist">Đại diện mua: ${esc(o.representativeName)}</div>`
          : `<div class="font-semibold text-silk-light">${esc(o.buyerName)}</div><div class="text-[10.5px] text-ink-mist">Đứng tên cá nhân</div>`;
        const payLabel = o.paymentSource === 'clan_fund' ? 'Quỹ Gia tộc' : o.paymentSource === 'wallet' ? 'Ví Cá nhân' : 'Đối soát QTV';
        const canCancel = o.status === 'pending' && (isAdmin || (player && player.id === o.buyerAccountId));
        let actions = '';
        if (o.status === 'pending') {
          if (isAdmin) {
            actions += `<button type="button" data-lm-act="approve" data-oid="${esc(o.id)}" class="border border-[#9ec4ae] bg-[#1f4438] px-2.5 py-1 text-[10.5px] font-semibold text-[#f3ede0] hover:bg-[#2a5949] transition">Duyệt &amp; cấp khế</button>`;
            actions += `<button type="button" data-lm-act="reject" data-oid="${esc(o.id)}" class="border border-[#d7b2a9] bg-[#f2e6e1] px-2.5 py-1 text-[10.5px] font-semibold text-[#7e2b27] hover:bg-[#ead7cf] transition">Từ chối</button>`;
          }
          if (canCancel) {
            actions += `<button type="button" data-lm-act="cancel" data-oid="${esc(o.id)}" class="border border-silk-gold/35 bg-pine-mid/70 px-2.5 py-1 text-[10.5px] text-ink-mist hover:text-silk-light transition">Rút đơn</button>`;
          }
          if (!isAdmin && !canCancel) {
            actions = `<span class="text-[10.5px] text-ink-mist/75">Đợi QTV duyệt</span>`;
          }
        } else {
          actions = `<div class="text-[10.5px] text-ink-mist">${esc(o.decidedBy || '')}${o.decidedAt ? '<br>' + esc(o.decidedAt) : ''}${o.decisionNote ? '<br><em class="text-silk-gold">' + esc(o.decisionNote) + '</em>' : ''}</div>`;
        }
        return `
          <tr class="border-b border-silk-gold/15 hover:bg-pine-mid/35 align-top">
            <td class="py-3 px-2.5 whitespace-nowrap">
              <div class="font-semibold text-silk-gold">${esc(o.code)}</div>
              <div class="text-[10px] text-ink-mist">${esc(o.createdAt)}</div>
            </td>
            <td class="py-3 px-2.5">
              <div class="font-semibold text-silk-light">${esc(o.lotLabel)}</div>
              <div class="text-[10.5px] text-ink-mist">${esc(o.tierLabel)} · ${fmtHB(o.priceHB)} (${payLabel})</div>
              ${o.note ? `<div class="mt-1 text-[10.5px] text-ink-mist/90 italic">“${esc(o.note)}”</div>` : ''}
            </td>
            <td class="py-3 px-2.5">${ownerBadge(o.buyerType)}</td>
            <td class="py-3 px-2.5">${whoHtml}</td>
            <td class="py-3 px-2.5 whitespace-nowrap">${orderStatusBadge(o.status)}</td>
            <td class="py-3 px-2.5 text-right"><div class="flex flex-wrap justify-end gap-1.5">${actions}</div></td>
          </tr>
        `;
      }).join('');
      return `
        <table class="w-full min-w-[780px] text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-silk-gold/35 text-[10px] uppercase tracking-[0.12em] text-silk-gold bg-pine-deep/80">
              <th class="py-2.5 px-2.5">Mã đơn</th>
              <th class="py-2.5 px-2.5">Lô đất &amp; Giá</th>
              <th class="py-2.5 px-2.5">Hình thức</th>
              <th class="py-2.5 px-2.5">Chủ thụ hưởng</th>
              <th class="py-2.5 px-2.5">Trạng thái</th>
              <th class="py-2.5 px-2.5 text-right">Kiểm soát</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    function renderRegistryTable() {
      const { isAdmin } = getSession();
      const cat = getCatalog();
      const rowsData = (cat.LOT_PINS || []).map(p => {
        const m = getLotMeta(p.id);
        const info = getLotInfo(p.id);
        return { m, info };
      }).filter(({ m, info }) => {
        if (lmOwnerFilter !== 'all') {
          if (info.status !== 'owned' && info.status !== 'pending') return false;
          if (info.ownerType !== lmOwnerFilter) return false;
        }
        return matchesSearch(`${m.code} ${m.distName} ${m.road} ${m.tierLabel} ${info.buyerName || ''} ${info.clanName || ''} ${info.representativeName || ''} ${info.orderCode || ''}`);
      });

      if (!rowsData.length) {
        return `<div class="border border-silk-gold/25 bg-pine-deep/55 py-8 text-center text-xs text-ink-mist">Không tìm thấy lô đất nào khớp bộ lọc.</div>`;
      }

      const rows = rowsData.map(({ m, info }) => {
        let statusHtml = '<span class="lm-badge-open inline-block px-2 py-0.5 text-[10px] font-semibold">Mở bán</span>';
        let ownerHtml = '<span class="text-ink-mist">—</span>';
        if (info.status === 'pending') {
          statusHtml = '<span class="lm-badge-wait inline-block px-2 py-0.5 text-[10px] font-semibold">Chờ duyệt</span>';
          ownerHtml = info.ownerType === 'clan'
            ? `${ownerBadge('clan')} <span class="text-silk-light ml-1">${esc(info.clanName)}</span> <span class="text-[10px] text-ink-mist">(ĐD: ${esc(info.representativeName)})</span>`
            : `${ownerBadge('personal')} <span class="text-silk-light ml-1">${esc(info.buyerName)}</span>`;
        } else if (info.status === 'owned') {
          statusHtml = '<span class="lm-badge-clan inline-block px-2 py-0.5 text-[10px] font-semibold">Đã cấp khế</span>';
          ownerHtml = info.ownerType === 'clan'
            ? `${ownerBadge('clan')} <span class="font-semibold text-silk-light ml-1">${esc(info.clanName)}</span> <span class="text-[10px] text-ink-mist">(ĐD ký: ${esc(info.representativeName)})</span>`
            : `${ownerBadge('personal')} <span class="font-semibold text-silk-light ml-1">${esc(info.buyerName)}</span>`;
        } else if (info.status === 'frozen') {
          statusHtml = '<span class="lm-badge-frozen inline-block px-2 py-0.5 text-[10px] font-semibold">Phong tỏa</span>';
          ownerHtml = `<span class="text-[10.5px] text-ink-mist">${esc(info.note || 'Tạm khóa bởi QTV')}</span>`;
        }

        let acts = `<button type="button" data-lm-pick-lot="${esc(m.id)}" class="border border-silk-gold/35 bg-pine-mid/70 px-2 py-1 text-[10.5px] text-silk-light hover:border-silk-gold transition">Chọn</button>`;
        if (isAdmin) {
          if (info.status === 'available') {
            acts += `<button type="button" data-lm-lot-act="freeze" data-lid="${esc(m.id)}" class="border border-silk-gold/35 bg-pine-deep px-2 py-1 text-[10.5px] text-ink-mist hover:text-silk-light transition">Phong tỏa</button>`;
          } else if (info.status === 'frozen') {
            acts += `<button type="button" data-lm-lot-act="unfreeze" data-lid="${esc(m.id)}" class="border border-[#9ec4ae] bg-[#1f4438] px-2 py-1 text-[10.5px] text-[#f3ede0] transition">Mở bán</button>`;
          } else if (info.status === 'owned') {
            acts += `<button type="button" data-lm-lot-act="revoke" data-lid="${esc(m.id)}" class="border border-[#d7b2a9] bg-[#f2e6e1] px-2 py-1 text-[10.5px] font-semibold text-[#7e2b27] transition">Thu hồi</button>`;
          }
        }
        return `
          <tr class="border-b border-silk-gold/15 hover:bg-pine-mid/35 align-middle">
            <td class="py-2.5 px-2.5 font-semibold text-silk-gold whitespace-nowrap">${esc(m.code)}</td>
            <td class="py-2.5 px-2.5">
              <div class="font-medium text-silk-light">${esc(m.distName)} · ${esc(m.road)}</div>
              <div class="text-[10.5px] text-ink-mist">${esc(m.tierLabel)} · ${fmtHB(m.priceHB)}</div>
            </td>
            <td class="py-2.5 px-2.5 whitespace-nowrap">${statusHtml}</td>
            <td class="py-2.5 px-2.5">${ownerHtml}</td>
            <td class="py-2.5 px-2.5 text-right whitespace-nowrap"><div class="inline-flex gap-1.5">${acts}</div></td>
          </tr>
        `;
      }).join('');

      return `
        <table class="w-full min-w-[740px] text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-silk-gold/35 text-[10px] uppercase tracking-[0.12em] text-silk-gold bg-pine-deep/80">
              <th class="py-2.5 px-2.5">Mã lô</th>
              <th class="py-2.5 px-2.5">Vị trí &amp; Đơn giá</th>
              <th class="py-2.5 px-2.5">Tình trạng</th>
              <th class="py-2.5 px-2.5">Chủ sở hữu / Đại diện</th>
              <th class="py-2.5 px-2.5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    function renderContent() {
      const body = document.getElementById('lm-content-body');
      if (!body) return;
      renderKPIs();
      syncSessionPrefill();
      if (lmSubTab === 'registry') {
        body.innerHTML = renderRegistryTable();
      } else {
        const filtered = (lmState.orders || []).filter(o => {
          if (lmSubTab === 'pending' && o.status !== 'pending') return false;
          if (lmSubTab === 'approved' && o.status !== 'approved') return false;
          if (lmOwnerFilter !== 'all' && o.buyerType !== lmOwnerFilter) return false;
          return matchesSearch(`${o.code} ${o.lotLabel} ${o.buyerName || ''} ${o.clanName || ''} ${o.representativeName || ''} ${o.note || ''}`);
        });
        body.innerHTML = renderOrdersTable(filtered);
      }

      body.querySelectorAll('[data-lm-act]').forEach(btn => {
        btn.addEventListener('click', () => handleOrderAction(btn.dataset.lmAct, btn.dataset.oid));
      });
      body.querySelectorAll('[data-lm-lot-act]').forEach(btn => {
        btn.addEventListener('click', () => handleLotControl(btn.dataset.lmLotAct, btn.dataset.lid));
      });
      body.querySelectorAll('[data-lm-pick-lot]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectLot(btn.dataset.lmPickLot);
          document.getElementById('lot-order-box')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    }

    function redrawAll() {
      populateLotSelect();
      if (lmBuyerMode === 'clan') populateClanSelect();
      renderContent();
      const cat = getCatalog();
      if (typeof cat.redrawOverlay === 'function') cat.redrawOverlay();
    }

    // Signed-in players send and withdraw orders through the server, which sets the price and
    // checks the lot; admins keep working on the document directly.
    const MARKET_ERRORS = {
      not_allowed: 'Tài khoản này không được phép thực hiện thao tác.',
      unknown_lot: 'Lô đất này không có trong danh mục.',
      lot_not_available: 'Lô đất này hiện không ở trạng thái mở bán.',
      bad_order: 'Thông tin lệnh mua chưa hợp lệ.',
      clan_not_found: 'Không tìm thấy gia tộc này trên máy chủ.',
      order_not_pending: 'Lệnh này đã được xử lý.'
    };

    let marketBusy = false;
    function runServerMarket(promise, onOk) {
      if (marketBusy) return;
      marketBusy = true;
      promise.then(res => {
        marketBusy = false;
        if (res.ok) onOk();
        else notify(MARKET_ERRORS[res.reason] || 'Máy chủ chưa xử lý được thao tác. Hãy thử lại.');
      }).catch(() => {
        marketBusy = false;
        notify('Máy chủ chưa xử lý được thao tác. Hãy thử lại.');
      });
    }

    function handleOrderSubmit(e) {
      e.preventDefault();
      if (!lmState) loadState();
      const lotId = document.getElementById('lm-lot-select')?.value;
      const m = getLotMeta(lotId);
      if (!m) { notify('Vui lòng chọn một lô đất hợp lệ.'); return; }

      const current = getLotInfo(lotId);
      if (current.status !== 'available') {
        notify('Lô đất này hiện không ở trạng thái mở bán.');
        return;
      }

      const { player, isAdmin } = getSession();
      const cloud = window.PHH_CLOUD;
      if (!isAdmin && !(cloud && cloud.user)) {
        notify('Cần đăng nhập tài khoản đã được duyệt để gửi lệnh mua đất.');
        return;
      }
      const paySource = document.getElementById('lm-pay-source')?.value || 'manual';
      const note = String(document.getElementById('lm-order-note')?.value || '').trim();

      let order = {
        id: uid('lmo'),
        code: 'LD-' + String(lmState.seq++).padStart(3, '0'),
        lotId: m.id,
        lotCode: m.code,
        lotLabel: m.label,
        distName: m.distName,
        tierLabel: m.tierLabel,
        priceHB: m.priceHB,
        buyerType: lmBuyerMode,
        buyerAccountId: player ? player.id : '',
        buyerName: '',
        clanId: '',
        clanName: '',
        representativeName: '',
        paymentSource: paySource,
        note,
        status: 'pending',
        createdAt: nowVN(),
        decidedAt: '',
        decidedBy: '',
        decisionNote: ''
      };

      if (lmBuyerMode === 'personal') {
        const name = String(document.getElementById('lm-personal-name')?.value || '').trim();
        if (!name) { notify('Vui lòng nhập tên người mua đứng tên cá nhân.'); return; }
        order.buyerName = name;
        if (paySource === 'wallet' && !player) {
          notify('Cần đăng nhập Tài khoản cá nhân để chọn thanh toán từ ví cá nhân, hoặc chuyển sang "Đối soát QTV".');
          return;
        }
      } else {
        const clanId = document.getElementById('lm-clan-select')?.value || '';
        const clan = getClans().find(c => c.id === clanId);
        const rep = String(document.getElementById('lm-rep-name')?.value || '').trim();
        if (!clan) { notify('Vui lòng chọn gia tộc thụ hưởng tài sản.'); return; }
        if (!rep) { notify('Vui lòng nhập tên người đại diện ký mua cho gia tộc.'); return; }
        order.clanId = clan.id;
        order.clanName = clan.name;
        order.representativeName = rep;
        order.buyerName = clan.name;
      }

      if (!isAdmin) {
        runServerMarket(cloud.market.submitOrder({
          lotId: order.lotId,
          buyerType: order.buyerType,
          buyerName: order.buyerName,
          clanId: order.clanId,
          representativeName: order.representativeName,
          paymentSource: order.paymentSource,
          note: order.note
        }), () => {
          const noteEl = document.getElementById('lm-order-note');
          if (noteEl) noteEl.value = '';
          lmSubTab = 'pending';
          document.querySelectorAll('.lm-subtab').forEach(b => b.classList.toggle('active', b.dataset.lmTab === 'pending'));
          redrawAll();
          notify(`Đã gửi lệnh mua lô ${order.lotCode} (chờ QTV duyệt): ${order.buyerType === 'clan' ? 'về gia tộc ' + order.clanName : 'đứng tên cá nhân ' + order.buyerName}.`);
        });
        return;
      }

      lmState.orders.unshift(order);
      lmState.lots[lotId] = {
        status: 'pending',
        ownerType: order.buyerType,
        orderId: order.id,
        orderCode: order.code,
        buyerName: order.buyerName,
        buyerAccountId: order.buyerAccountId,
        clanId: order.clanId,
        clanName: order.clanName,
        representativeName: order.representativeName,
        priceHB: order.priceHB,
        updatedAt: order.createdAt
      };
      saveState();
      const noteEl = document.getElementById('lm-order-note');
      if (noteEl) noteEl.value = '';
      lmSubTab = 'pending';
      document.querySelectorAll('.lm-subtab').forEach(b => b.classList.toggle('active', b.dataset.lmTab === 'pending'));
      redrawAll();
      notify(`Đã gửi lệnh ${order.code} (chờ QTV duyệt): ${order.buyerType === 'clan' ? 'về gia tộc ' + order.clanName : 'đứng tên cá nhân ' + order.buyerName}.`);
    }

    function handleOrderAction(action, orderId) {
      const order = (lmState.orders || []).find(o => o.id === orderId);
      if (!order) return;
      const { isAdmin, adminName, player } = getSession();

      if (action === 'cancel') {
        if (!isAdmin && !(player && player.id === order.buyerAccountId)) {
          notify('Bạn không có quyền rút lệnh này.');
          return;
        }
        if (!isAdmin) {
          runServerMarket(window.PHH_CLOUD.market.cancelOrder(order.id), () => {
            notify(`Đã rút lệnh ${order.code}. Lô ${order.lotCode} trở về Mở bán.`);
          });
          return;
        }
        order.status = 'cancelled';
        order.decidedAt = nowVN();
        order.decidedBy = isAdmin ? adminName : (player.displayName || player.username || 'Người đặt');
        order.decisionNote = 'Đã rút đơn khi chưa duyệt.';
        if (lmState.lots[order.lotId]?.orderId === order.id) {
          delete lmState.lots[order.lotId];
        }
        saveState();
        redrawAll();
        notify(`Đã rút lệnh ${order.code}. Lô ${order.lotCode} trở về Mở bán.`);
        return;
      }

      if (!isAdmin) {
        notify('Bạn không thể thực hiện thao tác này.');
        return;
      }

      if (action === 'reject') {
        const reason = window.prompt(`Lý do từ chối lệnh ${order.code}:`, 'Chưa đạt điều kiện kiểm soát / thiếu thông tin.');
        if (reason === null) return;
        order.status = 'rejected';
        order.decidedAt = nowVN();
        order.decidedBy = adminName;
        order.decisionNote = reason.trim();
        if (lmState.lots[order.lotId]?.orderId === order.id) {
          delete lmState.lots[order.lotId];
        }
        saveState();
        redrawAll();
        notify(`Đã từ chối lệnh ${order.code}. Lô ${order.lotCode} đã mở bán lại.`);
        return;
      }

      if (action === 'approve') {
        // Deduct funds & issue deed strictly to the right owner entity
        let payNote = 'Đối soát trực tiếp QTV';
        if (order.buyerType === 'personal') {
          if (order.paymentSource === 'wallet' && order.buyerAccountId) {
            const accs = getPlayerAccounts();
            const acc = accs.find(a => a.id === order.buyerAccountId);
            if (!acc) { notify('Không tìm thấy tài khoản cá nhân để trừ ví.'); return; }
            acc.assets = acc.assets || { hb: 0, hk: 0, phuBac: 0, cd: 0, stipendHB: 0, deeds: 0 };
            if (Number(acc.assets.hb || 0) < order.priceHB) {
              notify(`Ví cá nhân của ${order.buyerName} không đủ ${fmtHB(order.priceHB)} (hiện có ${fmtHB(acc.assets.hb)}).`);
              return;
            }
            acc.assets.hb = Number(acc.assets.hb || 0) - order.priceHB;
            acc.assets.deeds = Number(acc.assets.deeds || 0) + 1;
            acc.transactions = Array.isArray(acc.transactions) ? acc.transactions : [];
            acc.transactions.unshift({
              id: uid('ptx'),
              time: nowVN(),
              currency: 'HB',
              amount: -order.priceHB,
              category: 'Mua đất phân lô (Cá nhân)',
              reason: `Duyệt khế ${order.code} — ${order.lotLabel}`
            });
            savePlayerAccounts(accs);
            payNote = `Đã trừ ${fmtHB(order.priceHB)} ví cá nhân & +1 khế đất`;
          } else if (order.buyerAccountId) {
            const accs = getPlayerAccounts();
            const acc = accs.find(a => a.id === order.buyerAccountId);
            if (acc) {
              acc.assets = acc.assets || { hb: 0, hk: 0, phuBac: 0, cd: 0, stipendHB: 0, deeds: 0 };
              acc.assets.deeds = Number(acc.assets.deeds || 0) + 1;
              acc.transactions = Array.isArray(acc.transactions) ? acc.transactions : [];
              acc.transactions.unshift({
                id: uid('ptx'),
                time: nowVN(),
                currency: 'HB',
                amount: 0,
                category: 'Cấp khế đất (Cá nhân)',
                reason: `QTV duyệt khế ${order.code} — ${order.lotLabel} (đối soát ngoài)`
              });
              savePlayerAccounts(accs);
              payNote = 'Đối soát QTV & +1 khế đất vào tài khoản cá nhân';
            }
          }
        } else {
          // CLAN ownership: always issue deed to clan treasury, NEVER to representative personal account
          const clans = getClans();
          const clan = clans.find(c => c.id === order.clanId);
          if (!clan) { notify('Không tìm thấy gia tộc thụ hưởng trong Ngân hàng Gia tộc.'); return; }
          if (order.paymentSource === 'clan_fund') {
            if (Number(clan.balanceHB || 0) < order.priceHB) {
              notify(`Quỹ gia tộc ${clan.name} không đủ ${fmtHB(order.priceHB)} (hiện có ${fmtHB(clan.balanceHB)}).`);
              return;
            }
            clan.balanceHB = Number(clan.balanceHB || 0) - order.priceHB;
            clan.transactions = Array.isArray(clan.transactions) ? clan.transactions : [];
            clan.transactions.unshift({
              id: uid('tx'),
              time: nowVN(),
              type: 'lot_purchase',
              amount: -order.priceHB,
              balanceAfter: clan.balanceHB,
              actor: `${order.representativeName} (ĐD)`,
              note: `Duyệt mua phân lô ${order.code} — ${order.lotLabel} (QTV: ${adminName})`
            });
            payNote = `Đã trừ ${fmtHB(order.priceHB)} quỹ gia tộc & ghi khế đất chung`;
          } else {
            payNote = 'Đối soát QTV & ghi khế đất chung gia tộc';
          }
          clan.deeds = Array.isArray(clan.deeds) ? clan.deeds : [];
          clan.deeds.unshift({
            id: uid('deed'),
            name: `Lô đất [${order.lotCode}] (${order.tierLabel})`,
            location: `${order.distName} — ${order.lotLabel.split('·')[1]?.trim() || ''}`,
            valueHB: order.priceHB,
            note: `Tài sản chung gia tộc · Mã đơn: ${order.code} · Đại diện ký mua: ${order.representativeName} · Duyệt: ${adminName}`
          });
          saveClans(clans);
        }

        order.status = 'approved';
        order.decidedAt = nowVN();
        order.decidedBy = adminName;
        order.decisionNote = payNote;

        lmState.lots[order.lotId] = {
          status: 'owned',
          ownerType: order.buyerType,
          orderId: order.id,
          orderCode: order.code,
          buyerName: order.buyerName,
          buyerAccountId: order.buyerAccountId,
          clanId: order.clanId,
          clanName: order.clanName,
          representativeName: order.representativeName,
          priceHB: order.priceHB,
          paymentSource: order.paymentSource,
          approvedBy: adminName,
          updatedAt: order.decidedAt
        };
        saveState();
        redrawAll();
        notify(`Đã duyệt ${order.code}! Tài sản đã cấp về ${order.buyerType === 'clan' ? 'Gia tộc ' + order.clanName : 'Cá nhân ' + order.buyerName}.`);
      }
    }

    function handleLotControl(action, lotId) {
      const { isAdmin, adminName } = getSession();
      if (!isAdmin) { notify('Bạn không thể thực hiện thao tác này.'); return; }
      const m = getLotMeta(lotId);
      if (!m) return;

      if (action === 'freeze') {
        const note = window.prompt(`Lý do phong tỏa lô [${m.code}]:`, 'Kiểm soát tranh chấp / sự kiện triều đình.');
        if (note === null) return;
        lmState.lots[lotId] = { status: 'frozen', note: note.trim(), updatedAt: nowVN(), approvedBy: adminName };
        saveState();
        redrawAll();
        notify(`Đã phong tỏa lô [${m.code}].`);
      } else if (action === 'unfreeze') {
        delete lmState.lots[lotId];
        saveState();
        redrawAll();
        notify(`Đã gỡ phong tỏa lô [${m.code}].`);
      } else if (action === 'revoke') {
        const cur = lmState.lots[lotId];
        if (!cur || cur.status !== 'owned') return;
        const ok = window.confirm(`Thu hồi lô [${m.code}] khỏi ${cur.ownerType === 'clan' ? 'Gia tộc ' + cur.clanName : 'Cá nhân ' + cur.buyerName} và mở bán lại?`);
        if (!ok) return;
        delete lmState.lots[lotId];
        saveState();
        redrawAll();
        notify(`Đã thu hồi lô [${m.code}] và đưa về trạng thái Mở bán.`);
      }
    }

    function selectLot(lotId) {
      lmSelectedLotId = lotId;
      const sel = document.getElementById('lm-lot-select');
      if (sel) { sel.value = lotId; }
      updateLotStatusHint();
      if (lmBuyerMode === 'clan') updateClanBalanceHint();
    }

    function init() {
      loadState();
      populateLotSelect();
      populateClanSelect();
      populatePaySource();
      renderContent();

      document.getElementById('lm-buyer-personal')?.addEventListener('click', () => setBuyerMode('personal'));
      document.getElementById('lm-buyer-clan')?.addEventListener('click', () => setBuyerMode('clan'));
      document.getElementById('lm-lot-select')?.addEventListener('change', () => {
        updateLotStatusHint();
        if (lmBuyerMode === 'clan') updateClanBalanceHint();
      });
      document.getElementById('lm-clan-select')?.addEventListener('change', updateClanBalanceHint);
      document.getElementById('lm-order-form')?.addEventListener('submit', handleOrderSubmit);

      document.querySelectorAll('.lm-subtab').forEach(btn => {
        btn.addEventListener('click', () => {
          lmSubTab = btn.dataset.lmTab;
          document.querySelectorAll('.lm-subtab').forEach(b => b.classList.toggle('active', b === btn));
          renderContent();
        });
      });
      document.getElementById('lm-filter-owner')?.addEventListener('change', (e) => {
        lmOwnerFilter = e.target.value;
        renderContent();
      });
      document.getElementById('lm-search-input')?.addEventListener('input', (e) => {
        lmSearch = e.target.value;
        renderContent();
      });

      // Refresh whenever user switches back to map tab (catches newly logged-in player/QTV or updated clan funds)
      document.querySelectorAll('[data-tab-trigger="map"]').forEach(btn => {
        btn.addEventListener('click', () => {
          setTimeout(() => { redrawAll(); populatePaySource(); }, 60);
        });
      });

      // Initial pin decoration
      const cat = getCatalog();
      if (typeof cat.redrawOverlay === 'function') cat.redrawOverlay();
    }

    window.PHH_LOT_MARKET = {
      getLotInfo,
      getStatusSummary,
      getTooltipLine,
      selectLot,
      refresh: redrawAll,
      reload: function () { lmState = null; loadState(); redrawAll(); }
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  })();
