// Khung xem dùng chung cho cả năm bản đồ: tranh luôn vừa khung ở mức 100%, phóng bằng nút,
// Ctrl + cuộn hoặc chụm hai ngón, kéo để di chuyển. Tranh lớn lên bằng bề rộng thật (không
// dùng scale) nên ghim và nhãn giữ nguyên cỡ và giãn xa nhau khi phóng.
(function () {
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  // Bề rộng lớn nhất để cả tranh nằm gọn trong khung vw x vh.
  const fitWidth = (vw, vh, ratio) => Math.min(vw, vh * ratio);

  // Tranh nhỏ hơn khung thì canh giữa; lớn hơn thì không cho kéo hở mép.
  const clampPan = (pos, view, size) => (size <= view ? (view - size) / 2 : clamp(pos, view - size, 0));

  // Phóng sao cho điểm nằm dưới con trỏ (px) đứng yên.
  const zoomPan = (pos, px, factor) => px - (px - pos) * factor;

  // Ghim gần điểm chạm nhất trong tầm với; -1 nếu không có.
  function nearestPoint(points, x, y, reach) {
    let best = -1, bestD = reach;
    points.forEach((p, i) => {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d <= bestD) { best = i; bestD = d; }
    });
    return best;
  }

  const TAP_REACH = 22, DRAG_START = 6, STEP = 1.3;

  // ids: { viewport, stage, zoomIn, zoomOut, reset, label }; pins: bộ chọn các ghim bấm được.
  function create({ ids, ratio, pins, onPan }) {
    const el = {};
    Object.keys(ids).forEach(k => { el[k] = document.getElementById(ids[k]); });
    const { viewport, stage } = el;
    if (!viewport || !stage) return { get scale() { return 1; }, reveal() {} };

    let scale = 1, x = 0, y = 0, vw = 0, vh = 0, fit = 0;
    const maxScale = () => clamp(1600 / (fit || 1), 2.2, 5);

    function paint() {
      const w = fit * scale, h = w / ratio;
      x = clampPan(x, vw, w);
      y = clampPan(y, vh, h);
      stage.style.width = w + 'px';
      stage.style.transform = `translate(${x}px, ${y}px)`;
      stage.classList.toggle('is-compact', w < 620);
      viewport.classList.toggle('is-zoomed', scale > 1);
      if (el.label) el.label.textContent = Math.round(scale * 100) + '%';
      if (el.zoomOut) el.zoomOut.disabled = scale <= 1;
      if (el.zoomIn) el.zoomIn.disabled = scale >= maxScale();
    }

    // Mở tab, xoay máy, đổi cỡ cửa sổ: giữ nguyên mức phóng và điểm đang ở giữa khung.
    function measure() {
      const nw = viewport.clientWidth, nh = viewport.clientHeight;
      if (!nw || !nh || (nw === vw && nh === vh)) return;
      const w = fit * scale;
      const cx = w ? (vw / 2 - x) / w : 0.5, cy = w ? (vh / 2 - y) / (w / ratio) : 0.5;
      vw = nw; vh = nh;
      fit = fitWidth(vw, vh, ratio);
      scale = clamp(scale, 1, maxScale());
      x = vw / 2 - cx * fit * scale;
      y = vh / 2 - cy * fit * scale / ratio;
      paint();
    }

    function zoomTo(next, px = vw / 2, py = vh / 2) {
      let to = clamp(next, 1, maxScale());
      if (to < 1.02) to = 1;
      x = zoomPan(x, px, to / scale);
      y = zoomPan(y, py, to / scale);
      scale = to;
      paint();
    }

    el.zoomIn?.addEventListener('click', () => zoomTo(scale * STEP));
    el.zoomOut?.addEventListener('click', () => zoomTo(scale / STEP));
    el.reset?.addEventListener('click', () => zoomTo(1));

    // Cuộn thường vẫn cuộn trang; giữ Ctrl (hoặc chụm trên bàn di chuột) mới phóng bản đồ.
    viewport.addEventListener('wheel', e => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const r = viewport.getBoundingClientRect();
      zoomTo(scale * Math.exp(-clamp(e.deltaY, -25, 25) * 0.01), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });

    const down = new Map();
    let moved = false, startX = 0, startY = 0, touch = false;

    viewport.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      touch = e.pointerType === 'touch';
      if (down.size === 0) { moved = false; startX = e.clientX; startY = e.clientY; }
      if (down.size < 2) down.set(e.pointerId, { x: e.clientX, y: e.clientY });
    });
    window.addEventListener('pointermove', e => {
      const prev = down.get(e.pointerId);
      if (!prev) return;
      const now = { x: e.clientX, y: e.clientY };
      if (down.size === 2) {
        const other = [...down].find(([id]) => id !== e.pointerId)[1];
        const r = viewport.getBoundingClientRect();
        const before = Math.hypot(prev.x - other.x, prev.y - other.y) || 1;
        const after = Math.hypot(now.x - other.x, now.y - other.y);
        zoomTo(scale * after / before, (prev.x + other.x) / 2 - r.left, (prev.y + other.y) / 2 - r.top);
        x += (now.x - prev.x) / 2;
        y += (now.y - prev.y) / 2;
        moved = true;
        paint();
      } else if (scale > 1) {
        if (!moved && Math.hypot(now.x - startX, now.y - startY) < DRAG_START) return;
        if (!moved) { moved = true; if (onPan) onPan(); }
        viewport.classList.add('grabbing');
        x += now.x - prev.x;
        y += now.y - prev.y;
        paint();
      }
      down.set(e.pointerId, now);
    });
    ['pointerup', 'pointercancel'].forEach(type => window.addEventListener(type, e => {
      down.delete(e.pointerId);
      if (!down.size) viewport.classList.remove('grabbing');
    }));
    viewport.addEventListener('dragstart', e => e.preventDefault());

    viewport.addEventListener('click', e => {
      if (!e.isTrusted || e.detail === 0) return;
      // Vừa kéo xong thì không tính là bấm.
      if (moved) { e.preventDefault(); e.stopPropagation(); return; }
      if (!touch || !pins || e.target.closest('.phh-landmark-chip')) return;
      // Ngón tay to hơn ghim: chọn ghim gần chỗ chạm nhất.
      const list = [...viewport.querySelectorAll(pins)].filter(p => !p.classList.contains('is-dimmed'));
      const r = stage.getBoundingClientRect();
      const i = nearestPoint(list.map(p => ({
        x: r.left + parseFloat(p.style.left) / 100 * r.width,
        y: r.top + parseFloat(p.style.top) / 100 * r.height
      })), e.clientX, e.clientY, TAP_REACH);
      if (i < 0 || list[i].contains(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      list[i].click();
    }, true);

    // Đang phóng to mà chọn một nơi nằm ngoài khung (từ danh sách bên dưới) thì đưa nơi đó vào giữa.
    function reveal(pin) {
      if (!pin || scale <= 1 || !vw) return;
      const w = fit * scale;
      const px = parseFloat(pin.style.left) / 100 * w, py = parseFloat(pin.style.top) / 100 * w / ratio;
      const edge = 28;
      if (x + px > edge && x + px < vw - edge && y + py > edge && y + py < vh - edge) return;
      x = vw / 2 - px;
      y = vh / 2 - py;
      paint();
    }

    if (window.ResizeObserver) new ResizeObserver(measure).observe(viewport);
    window.addEventListener('resize', measure);
    measure();
    return { get scale() { return scale; }, reveal };
  }

  window.PHH_MAP_VIEW = { create, fitWidth, clampPan, zoomPan, nearestPoint };
})();
