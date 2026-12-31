// Lot plans of the two prefectures (Trường Tín, Trường Ninh), drawn from lots-hai-phu.json when first seen.
(function () {
  const box = document.getElementById('pref-lots-scroll');
  const tabs = document.getElementById('pref-lots-tabs');
  const note = document.getElementById('pref-lots-note');
  if (!box || !tabs || !note) return;
  const LEGEND = [
    ['9FC5E8', 'Sông, hồ, bến, cảng'], ['B6D7A8', 'Núi, rừng, cốc'], ['D9EAD3', 'Trang, ruộng, bãi'],
    ['FCE5CD', 'Làng, thôn'], ['F9CB9C', 'Trấn, phố, phường, kho, chợ'], ['EA9999', 'Quân sự, cửa ải'],
    ['D5A6BD', 'Đình, miếu, từ, lâu'], ['D9D2E9', 'Tự viện, Chính Giác Cung'], ['D9D9D9', 'Đường, cầu, đê'], ['FFFDF7', 'Lô đất'],
  ];
  document.getElementById('pref-lots-legend').innerHTML = LEGEND.map(([c, t]) => `<li class="flex items-center gap-1.5"><span class="phh-lots-swatch" style="background:#${c}"></span>${t}</li>`).join('');
  let plans = null;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

  function draw(i) {
    const p = plans[i];
    tabs.querySelectorAll('button').forEach((b, k) => {
      b.setAttribute('aria-pressed', String(k === i));
      b.classList.toggle('active', k === i);
    });
    note.textContent = p.lots
      ? `${p.title} · ${p.lots} lô đã đánh số`
      : `${p.title} · tài liệu chưa đánh số lô`;
    box.innerHTML = `<div class="phh-lots" style="--rows:${p.rows};--cols:${p.cols}">${p.cells.map(([r, c, rs, cs, color, text]) =>
      `<div style="grid-area:${r}/${c}/span ${rs}/span ${cs};${color ? `background:#${color}` : ''}" class="${/^HUYỆN/.test(text) ? 'phh-lots-dist' : (cs < 3 && rs > 5 && text ? 'phh-lots-tall' : '')}">${esc(text)}</div>`).join('')}</div>`;
    box.scrollLeft = 0;
  }

  function load() {
    note.textContent = 'Đang mở sơ đồ…';
    fetch('/phh/lots-hai-phu.json').then(r => {
      if (!r.ok) throw new Error('lots ' + r.status);
      return r.json();
    }).then(data => {
      plans = data;
      tabs.innerHTML = plans.map((p, i) => `<button type="button" data-lots="${i}" class="phh-lots-tab border border-ink/25 px-3 py-1.5 text-xs font-semibold">${esc(p.name)}</button>`).join('');
      draw(0);
    }).catch(err => {
      console.error(err);
      note.innerHTML = 'Chưa tải được sơ đồ. <button type="button" id="pref-lots-retry" class="font-semibold text-pine underline">Tải lại</button>';
      document.getElementById('pref-lots-retry').addEventListener('click', load);
    });
  }

  tabs.addEventListener('click', e => {
    const b = e.target.closest('[data-lots]');
    if (b) draw(Number(b.dataset.lots));
  });
  // The card sits in a hidden tab until opened, so it only counts as visible then.
  const seen = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    seen.disconnect();
    load();
  }, { rootMargin: '400px' });
  seen.observe(document.getElementById('pref-lots-card'));
})();
