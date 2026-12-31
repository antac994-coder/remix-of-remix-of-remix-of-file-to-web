  // Quản lý Nhiệm vụ & Hint ẩn (khu quản trị). Dữ liệu và mọi thao tác nằm ở máy chủ, qua
  // window.PHH_CLOUD.quests.admin; màn hình này chỉ hiển thị và gửi yêu cầu.
  (function () {
    'use strict';

    const ui = window.PHH_ADMIN_UI;
    const api = window.PHH_CLOUD && window.PHH_CLOUD.quests ? window.PHH_CLOUD.quests.admin : null;
    if (!ui || !api) return;
    const esc = ui.escapeHtml;

    const KINDS = { main: 'Nhiệm vụ chính', side: 'Nhiệm vụ phụ', hint: 'Hint ẩn' };
    const KIND_BADGE = { main: 'adm-badge-bad', side: 'adm-badge-info', hint: 'adm-badge-warn' };
    const STATUS = {
      pending: ['Chờ xác nhận', 'adm-badge-warn'],
      accepted: ['Đang thực hiện', 'adm-badge-info'],
      declined: ['Đã từ chối', 'adm-badge-bad'],
      completed: ['Hoàn thành', 'adm-badge-ok']
    };
    const AUTO_LABEL = {
      main: 'Tự giao cho mọi OC mới ngay khi được duyệt',
      hint: 'Cho vào kho random (mỗi hint chỉ một OC giữ tại một thời điểm)'
    };

    let data = null;
    let loadError = '';
    let knownDeclines = null;
    let filterStatus = '';
    let filterKind = '';
    let filterText = '';
    const chosen = new Set();
    const busy = new Set();

    const questOf = (id) => data.quests.find(q => q.id === id);
    const playerOf = (id) => data.players.find(p => p.id === id);
    const playerName = (id) => { const p = playerOf(id); return p ? p.identity : 'OC đã xóa'; };
    const openDeclines = () => (data ? data.assignments.filter(a => a.declineOpen) : []);
    const rewardText = (q) => q.rewardHK > 0 ? `${ui.fmtNum(q.rewardHK)} HK` : 'Không có';
    const when = (iso) => iso ? new Date(iso).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) : '';

    function say(msg) {
      const hidden = document.getElementById('tab-admin')?.classList.contains('hidden');
      if (hidden && typeof window.showToast === 'function') window.showToast(msg);
      else ui.showToast(msg);
    }

    async function refresh() {
      const res = await api.overview();
      loadError = res.ok ? '' : res.message;
      if (res.ok) {
        data = res.data;
        const open = openDeclines();
        if (knownDeclines) {
          const fresh = open.filter(a => !knownDeclines.has(a.id));
          if (fresh.length) {
            const first = fresh[0];
            say(fresh.length === 1
              ? `${playerName(first.userId)} vừa từ chối hint "${questOf(first.questId)?.title || ''}".`
              : `${fresh.length} OC vừa từ chối hint ẩn.`);
          }
        }
        knownDeclines = new Set(open.map(a => a.id));
        for (const id of [...chosen]) if (!playerOf(id)?.canReceive) chosen.delete(id);
        const count = document.getElementById('adm-quest-count');
        if (count) count.innerHTML = open.length ? ` <span class="adm-badge adm-badge-bad ml-1">${open.length}</span>` : '';
      }
      paint();
    }

    // One request per control at a time; the lists are read again afterwards either way.
    async function act(key, call, done) {
      if (busy.has(key)) return;
      busy.add(key);
      try {
        const res = await call();
        if (res.ok) done(res); else say(res.message);
      } catch (e) {
        console.error(e);
        say('Máy chủ chưa xử lý được thao tác. Hãy thử lại.');
      } finally {
        busy.delete(key);
        await refresh();
      }
    }

    function sentText(r) {
      if (!r.sent) return 'Các OC đã chọn đều đã có nhiệm vụ này.';
      return `Đã gửi cho ${r.sent} OC${r.pushed ? `, ${r.pushed} thiết bị nhận được thông báo` : ''}.`;
    }

    // ---------- recipients ----------
    function recipientRows(selected, taken) {
      const list = data.players.filter(p => p.canReceive);
      if (!list.length) return '<p class="p-3 text-ink-muted">Chưa có OC nào được duyệt.</p>';
      return list.map(p => {
        const has = taken.has(p.id);
        return `<label data-name="${esc((p.identity + ' ' + p.username).toLowerCase())}" class="flex items-center gap-2.5 px-3 py-2 ${has ? 'bg-paper' : 'cursor-pointer'}">
          <input type="checkbox" value="${esc(p.id)}" ${selected.has(p.id) ? 'checked' : ''} ${has ? 'disabled' : ''} />
          <span class="min-w-0 flex-1"><strong class="break-words">${esc(p.identity)}</strong> <span class="text-ink-muted">@${esc(p.username)}${p.faction ? ' · ' + esc(p.faction) : ''}</span></span>
          <span class="text-[11px] text-ink-muted shrink-0">${has ? 'Đã giao' : p.push ? 'Có bật thông báo' : ''}</span>
        </label>`;
      }).join('');
    }

    function bindRecipients(box, selected, onChange) {
      const rows = box.querySelector('[data-rows]');
      const search = box.querySelector('[data-search]');
      const visible = () => [...rows.querySelectorAll('label')].filter(l => !l.classList.contains('hidden'));
      search.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        rows.querySelectorAll('label').forEach(l => l.classList.toggle('hidden', !l.dataset.name.includes(q)));
      });
      rows.addEventListener('change', (e) => {
        if (e.target.checked) selected.add(e.target.value); else selected.delete(e.target.value);
        onChange();
      });
      box.querySelector('[data-all]').addEventListener('click', () => {
        const boxes = visible().map(l => l.querySelector('input')).filter(i => !i.disabled);
        const on = boxes.some(i => !i.checked);
        boxes.forEach(i => { i.checked = on; if (on) selected.add(i.value); else selected.delete(i.value); });
        onChange();
      });
    }

    const recipientShell = `
      <div class="flex gap-2">
        <input data-search type="search" placeholder="Tìm tên OC" aria-label="Tìm tên OC" class="adm-input" />
        <button type="button" data-all class="shrink-0 border border-pine/40 bg-[#faf6ee] px-3 font-semibold text-pine hover:bg-pine hover:text-silk-light transition">Chọn tất cả</button>
      </div>
      <div data-rows class="mt-2 max-h-56 overflow-y-auto border border-ink/15 bg-[#faf6ee] divide-y divide-ink/10"></div>`;

    // ---------- screen ----------
    function render(el) {
      el.innerHTML = `
        <div id="qst-declines"></div>
        <div class="grid gap-5 lg:grid-cols-5 items-start">
          <form id="qst-form" class="paper-card p-5 space-y-3 text-xs lg:col-span-2 border-t-4 border-t-pine">
            <h3 class="font-serif-title text-lg font-bold text-ink">Tạo nhiệm vụ</h3>
            <div><label for="qst-title" class="font-semibold text-ink-muted">Tên nhiệm vụ</label><input id="qst-title" name="title" required maxlength="160" class="adm-input mt-1" /></div>
            <div><label for="qst-content" class="font-semibold text-ink-muted">Nội dung chi tiết</label><textarea id="qst-content" name="content" required maxlength="6000" rows="5" class="adm-input mt-1"></textarea></div>
            <div class="grid grid-cols-2 gap-3">
              <div><label for="qst-kind" class="font-semibold text-ink-muted">Loại nhiệm vụ</label>
                <select id="qst-kind" name="kind" class="adm-input mt-1">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div>
              <div><label for="qst-reward" class="font-semibold text-ink-muted">Phần thưởng (HK)</label><input id="qst-reward" name="reward" type="number" min="0" max="1000000" step="1" value="0" class="adm-input mt-1" /></div>
            </div>
            <label id="qst-auto" class="flex items-start gap-2 cursor-pointer"><input type="checkbox" name="auto" checked class="mt-0.5" /><span></span></label>
            <fieldset id="qst-to"><legend class="font-semibold text-ink-muted mb-1">Người nhận ngay bây giờ</legend>${recipientShell}</fieldset>
            <button type="submit" class="w-full bg-pine text-silk-light font-bold py-2.5 hover:bg-pine-mid transition"></button>
          </form>
          <div id="qst-library" class="paper-card p-5 space-y-3 lg:col-span-3"></div>
        </div>
        <div class="paper-card p-5 space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="font-serif-title text-lg font-bold text-ink mr-auto">Theo dõi trạng thái</h3>
            <input id="qst-f-text" type="search" value="${esc(filterText)}" placeholder="Tìm OC hoặc nhiệm vụ" aria-label="Tìm OC hoặc nhiệm vụ" class="adm-input" style="width:auto" />
            <select id="qst-f-kind" aria-label="Lọc theo loại" class="adm-input" style="width:auto"><option value="">Mọi loại</option>${Object.entries(KINDS).map(([k, v]) => `<option value="${k}" ${filterKind === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
            <select id="qst-f-status" aria-label="Lọc theo trạng thái" class="adm-input" style="width:auto"><option value="">Mọi trạng thái</option>${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${filterStatus === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select>
          </div>
          <div id="qst-track" class="overflow-x-auto"></div>
        </div>`;

      const form = document.getElementById('qst-form');
      const syncForm = () => {
        const kind = form.elements.namedItem('kind').value;
        const auto = document.getElementById('qst-auto');
        auto.classList.toggle('hidden', !AUTO_LABEL[kind]);
        auto.querySelector('span').textContent = AUTO_LABEL[kind] || '';
        form.querySelector('[type=submit]').textContent = chosen.size ? `Tạo và gửi cho ${chosen.size} OC` : 'Tạo nhiệm vụ';
      };
      form.elements.namedItem('kind').addEventListener('change', syncForm);
      bindRecipients(document.getElementById('qst-to'), chosen, syncForm);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const input = {
          title: String(fd.get('title') || '').trim(),
          content: String(fd.get('content') || '').trim(),
          kind: String(fd.get('kind')),
          rewardHK: Math.trunc(Number(fd.get('reward')) || 0),
          auto: fd.get('auto') !== null,
          userIds: [...chosen]
        };
        act('create', () => api.create(input), (res) => {
          chosen.clear();
          form.reset();
          form.elements.namedItem('kind').value = input.kind;
          syncForm();
          ui.addLog('Nhiệm vụ', `Tạo ${KINDS[input.kind].toLowerCase()}`, `${input.title} (${res.data.sent} OC)`);
          say(input.userIds.length ? sentText(res.data) : 'Đã tạo nhiệm vụ.');
        });
      });
      document.getElementById('qst-f-text').addEventListener('input', (e) => { filterText = e.target.value; paintTrack(); });
      document.getElementById('qst-f-kind').addEventListener('change', (e) => { filterKind = e.target.value; paintTrack(); });
      document.getElementById('qst-f-status').addEventListener('change', (e) => { filterStatus = e.target.value; paintTrack(); });
      form.addEventListener('qst:sync', syncForm);
      syncForm();
      paint();
      refresh();
    }

    // Redraws the lists only, so a half-written quest survives a live update.
    function paint() {
      const form = document.getElementById('qst-form');
      if (!form) return;
      if (!data) {
        document.getElementById('qst-library').innerHTML = `<p class="text-xs text-ink-muted">${esc(loadError || 'Đang tải nhiệm vụ…')}</p>`;
        return;
      }
      const rows = form.querySelector('[data-rows]');
      rows.innerHTML = recipientRows(chosen, new Set());
      form.querySelector('[data-search]').dispatchEvent(new Event('input'));
      form.dispatchEvent(new Event('qst:sync'));
      paintDeclines();
      paintLibrary();
      paintTrack();
    }

    function paintDeclines() {
      const box = document.getElementById('qst-declines');
      const open = openDeclines();
      box.innerHTML = open.length ? `
        <div class="paper-card p-5 space-y-2 border-t-4 border-t-seal" role="status">
          <h3 class="font-serif-title text-lg font-bold text-ink">Hint bị từ chối, cần chuyển cho OC khác (${open.length})</h3>
          <div class="divide-y divide-ink/10">
            ${open.map(a => `<div class="flex flex-wrap items-center gap-x-4 gap-y-2 py-2.5 text-xs">
              <span class="flex-1 min-w-[220px]"><strong>${esc(playerName(a.userId))}</strong> từ chối "${esc(questOf(a.questId)?.title)}" <span class="text-ink-muted">lúc ${when(a.respondedAt)}</span></span>
              <button type="button" data-reroll="${esc(a.id)}" class="bg-pine text-silk-light font-bold px-3 py-1.5 hover:bg-pine-mid transition">Random cho OC khác</button>
              <button type="button" data-dismiss="${esc(a.id)}" class="border border-ink/25 px-3 py-1.5 font-semibold hover:bg-ink/10">Bỏ qua</button>
            </div>`).join('')}
          </div>
        </div>` : '';
      box.querySelectorAll('[data-reroll]').forEach(b => b.addEventListener('click', () => {
        act(b.dataset.reroll, () => api.reroll(b.dataset.reroll), (res) => {
          ui.addLog('Nhiệm vụ', 'Random lại hint ẩn', res.data.identity);
          say(`Đã chuyển hint cho ${res.data.identity}.`);
        });
      }));
      box.querySelectorAll('[data-dismiss]').forEach(b => b.addEventListener('click', () => {
        act(b.dataset.dismiss, () => api.dismiss(b.dataset.dismiss), () => {});
      }));
    }

    function paintLibrary() {
      const box = document.getElementById('qst-library');
      const freeHints = data.quests.filter(q => q.kind === 'hint' && q.auto && !data.assignments.some(a => a.questId === q.id && a.status !== 'declined')).length;
      box.innerHTML = `
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h3 class="font-serif-title text-lg font-bold text-ink">Nhiệm vụ đã tạo (${data.quests.length})</h3>
          <span class="text-xs text-ink-muted">Kho random còn <strong class="text-ink">${freeHints}</strong> hint trống</span>
        </div>
        ${data.quests.length ? `<div class="divide-y divide-ink/10 max-h-[620px] overflow-y-auto">${data.quests.map(q => {
          const list = data.assignments.filter(a => a.questId === q.id);
          const n = (s) => list.filter(a => a.status === s).length;
          return `<div class="py-3 space-y-1.5 text-xs">
            <div class="flex flex-wrap items-center gap-2"><span class="adm-badge ${KIND_BADGE[q.kind]}">${KINDS[q.kind]}</span><strong class="text-sm text-ink break-words min-w-0">${esc(q.title)}</strong></div>
            <p class="leading-5 text-ink/80 whitespace-pre-line break-words line-clamp-3">${esc(q.content)}</p>
            <p class="text-ink-muted">Thưởng: ${rewardText(q)} · ${list.length ? `${n('pending')} chờ, ${n('accepted')} đang làm, ${n('completed')} xong${q.kind === 'hint' ? `, ${n('declined')} từ chối` : ''}` : 'Chưa giao cho ai'}</p>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              ${AUTO_LABEL[q.kind] ? `<label class="flex items-center gap-1.5 cursor-pointer"><input type="checkbox" data-auto="${esc(q.id)}" ${q.auto ? 'checked' : ''} />${q.kind === 'main' ? 'Tự giao khi duyệt' : 'Trong kho random'}</label>` : ''}
              <button type="button" data-send="${esc(q.id)}" class="text-pine font-bold hover:underline">Gửi cho OC</button>
              ${n('completed') ? '' : `<button type="button" data-remove="${esc(q.id)}" class="text-seal hover:underline">Xóa</button>`}
            </div>
          </div>`;
        }).join('')}</div>` : '<p class="text-xs text-ink-muted">Chưa có nhiệm vụ nào. Tạo nhiệm vụ chính trước để OC mới nhận được ngay khi duyệt.</p>'}`;

      box.querySelectorAll('[data-auto]').forEach(i => i.addEventListener('change', () => {
        act('auto' + i.dataset.auto, () => api.setAuto(i.dataset.auto, i.checked), () => {});
      }));
      box.querySelectorAll('[data-send]').forEach(b => b.addEventListener('click', () => openSend(b.dataset.send)));
      box.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => {
        const q = questOf(b.dataset.remove);
        if (!q || !confirm(`Xóa "${q.title}"? Các OC đang giữ nhiệm vụ này cũng sẽ mất nó.`)) return;
        act(q.id, () => api.remove(q.id), () => {
          ui.addLog('Nhiệm vụ', 'Xóa nhiệm vụ', q.title);
          say('Đã xóa nhiệm vụ.');
        });
      }));
    }

    function openSend(questId) {
      const q = questOf(questId);
      if (!q) return;
      const picked = new Set();
      const taken = new Set(data.assignments.filter(a => a.questId === questId && a.status !== 'declined').map(a => a.userId));
      ui.openModal(`Gửi: ${q.title}`, `<form id="qst-send" class="space-y-3 text-xs">${recipientShell}
        <div class="flex justify-end gap-2 border-t border-ink/15 pt-3"><button type="submit" disabled class="bg-pine text-silk-light px-4 py-2 font-bold disabled:opacity-50">Chọn OC để gửi</button></div></form>`);
      const form = document.getElementById('qst-send');
      const submit = form.querySelector('[type=submit]');
      form.querySelector('[data-rows]').innerHTML = recipientRows(picked, taken);
      bindRecipients(form, picked, () => {
        submit.disabled = !picked.size;
        submit.textContent = picked.size ? `Gửi cho ${picked.size} OC` : 'Chọn OC để gửi';
      });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        submit.disabled = true;
        act('send' + questId, () => api.send(questId, [...picked]), (res) => {
          ui.closeModal();
          ui.addLog('Nhiệm vụ', 'Giao nhiệm vụ', `${q.title} (${res.data.sent} OC)`);
          say(sentText(res.data));
        });
      });
    }

    function paintTrack() {
      const box = document.getElementById('qst-track');
      if (!box || !data) return;
      const text = filterText.trim().toLowerCase();
      const rows = data.assignments.filter(a => {
        const q = questOf(a.questId);
        if (!q || (filterStatus && a.status !== filterStatus) || (filterKind && q.kind !== filterKind)) return false;
        const p = playerOf(a.userId);
        return !text || `${q.title} ${p ? p.identity + ' ' + p.username : ''}`.toLowerCase().includes(text);
      });
      const th = (t) => `<th class="px-2.5 py-2 border-b border-ink/15">${t}</th>`;
      box.innerHTML = rows.length ? `
        <table class="w-full min-w-[760px] text-left text-xs border-collapse">
          <thead class="bg-paper text-ink-muted"><tr>${['OC', 'Nhiệm vụ', 'Thưởng', 'Trạng thái', 'Đánh dấu Hoàn thành', ''].map(th).join('')}</tr></thead>
          <tbody class="divide-y divide-ink/10">${rows.map(a => {
            const q = questOf(a.questId);
            const p = playerOf(a.userId);
            const [label, cls] = STATUS[a.status];
            const name = `${playerName(a.userId)}: ${q.title}`;
            return `<tr>
              <td class="px-2.5 py-2"><strong>${esc(playerName(a.userId))}</strong><div class="text-[11px] text-ink-muted">@${esc(p ? p.username : '')}</div></td>
              <td class="px-2.5 py-2">${esc(q.title)}<div class="text-[11px] text-ink-muted">${KINDS[q.kind]}${a.source === 'random' ? ' · random' : a.source === 'auto' ? ' · tự giao' : ''}</div></td>
              <td class="px-2.5 py-2 whitespace-nowrap">${rewardText(q)}</td>
              <td class="px-2.5 py-2"><span class="adm-badge ${cls}">${label}</span><div class="mt-1 text-[11px] text-ink-muted">${when(a.completedAt || a.respondedAt || a.assignedAt)}</div></td>
              <td class="px-2.5 py-2">${a.status === 'declined' ? '' : `<label class="inline-flex items-center gap-2 ${a.status === 'accepted' ? 'cursor-pointer' : 'text-ink-muted'}">
                <input type="checkbox" data-done="${esc(a.id)}" aria-label="Hoàn thành ${esc(name)}" ${a.status === 'completed' ? 'checked' : ''} ${a.status === 'accepted' ? '' : 'disabled'} />
                ${a.status === 'completed' ? (q.rewardHK ? 'Đã cộng thưởng' : 'Đã xong') : a.status === 'pending' ? 'Chờ OC xác nhận' : 'Hoàn thành'}</label>`}</td>
              <td class="px-2.5 py-2 text-right">${a.status === 'pending' || a.status === 'accepted' ? `<button type="button" data-withdraw="${esc(a.id)}" aria-label="Thu hồi ${esc(name)}" class="text-seal hover:underline">Thu hồi</button>` : ''}</td>
            </tr>`;
          }).join('')}</tbody>
        </table>` : `<p class="py-3 text-xs text-ink-muted">${data.assignments.length ? 'Không có lượt giao nào khớp bộ lọc.' : 'Chưa giao nhiệm vụ cho OC nào.'}</p>`;

      box.querySelectorAll('[data-done]').forEach(i => i.addEventListener('change', () => {
        const a = data.assignments.find(x => x.id === i.dataset.done);
        const q = a && questOf(a.questId);
        if (!q) return;
        const who = playerName(a.userId);
        if (!confirm(`Đánh dấu ${who} hoàn thành "${q.title}"${q.rewardHK ? ` và cộng ${ui.fmtNum(q.rewardHK)} HK` : ''}?`)) { i.checked = false; return; }
        i.disabled = true;
        act(a.id, () => api.complete(a.id), (res) => {
          ui.addLog('Nhiệm vụ', 'Nghiệm thu nhiệm vụ', `${who}: ${q.title} (+${res.rewardHK} HK)`);
          say(res.rewardHK ? `Đã cộng ${ui.fmtNum(res.rewardHK)} HK cho ${who}.` : `${who} đã hoàn thành nhiệm vụ.`);
        });
      }));
      box.querySelectorAll('[data-withdraw]').forEach(b => b.addEventListener('click', () => {
        const a = data.assignments.find(x => x.id === b.dataset.withdraw);
        const q = a && questOf(a.questId);
        if (!q || !confirm(`Thu hồi "${q.title}" khỏi ${playerName(a.userId)}?`)) return;
        act(a.id, () => api.withdraw(a.id), () => {
          ui.addLog('Nhiệm vụ', 'Thu hồi nhiệm vụ', `${playerName(a.userId)}: ${q.title}`);
          say('Đã thu hồi nhiệm vụ.');
        });
      }));
    }

    window.PHH_RENDER_QUEST_ADMIN = render;
    window.PHH_REFRESH_QUEST_ADMIN = refresh;
    if (ui.hasPerm('quests:manage')) {
      refresh();
      api.watch(refresh);
      if (ui.activeTab() === 'quests') ui.openTab('quests');
    }
  })();
