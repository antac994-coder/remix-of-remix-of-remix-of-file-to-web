// Nhãn tên trên bản đồ Nội Đình và Ngoại Đình: ở cỡ thường chỉ công trình đang chọn có nhãn;
// phóng to thì các nhãn khác hiện dần, nhãn nào còn đè lên nhãn hay ghim khác thì chờ phóng to thêm.
(function () {
  const GAP = 1;
  const hits = (a, b) =>
    a.x0 < b.x1 + GAP && b.x0 < a.x1 + GAP && a.y0 < b.y1 + GAP && b.y0 < a.y1 + GAP;

  // items: [{ id, selected, dimmed, dot, box }] — dot/box là khung { x0, y0, x1, y1 } tính bằng px màn hình.
  function pickLabels(items, zoomed) {
    const shown = items.filter(i => i.selected);
    if (zoomed) {
      const rest = items.filter(i => !i.selected);
      [...rest.filter(i => !i.dimmed), ...rest.filter(i => i.dimmed)].forEach(item => {
        const blocked = shown.some(o => hits(item.box, o.box))
          || items.some(o => o !== item && o.dot && hits(item.box, o.dot))
          || (item.dot && shown.some(o => hits(item.dot, o.box)));
        if (!blocked) shown.push(item);
      });
    }
    return new Set(shown.map(i => i.id));
  }

  // layer: khung chứa ghim, tự lớn lên theo cỡ phóng.
  function fit({ layer, pins, label, dot, zoomed, isSelected, isDimmed }) {
    const W = layer.offsetWidth, H = layer.offsetHeight;
    if (!W || !H) return;
    const items = [...pins].map((pin, id) => {
      const own = pin.matches(label);
      const lbl = own ? pin : pin.querySelector(label);
      const mark = own ? null : pin.querySelector(dot);
      const x = parseFloat(pin.style.left) / 100 * W, y = parseFloat(pin.style.top) / 100 * H;
      const selected = !own && isSelected(pin);
      const k = selected ? 1.18 : 1;
      const top = own ? y : y + (lbl.offsetTop - pin.offsetHeight / 2) * k;
      const w = lbl.offsetWidth * k, h = lbl.offsetHeight * k;
      const r = mark ? mark.offsetWidth * k / 2 : 0;
      return {
        id, lbl, selected, dimmed: !own && isDimmed(pin),
        dot: mark ? { x0: x - r, y0: y - r, x1: x + r, y1: y + r } : null,
        box: { x0: x - w / 2, y0: top, x1: x + w / 2, y1: top + h }
      };
    });
    const on = pickLabels(items, zoomed);
    items.forEach(i => i.lbl.classList.toggle('is-label-on', on.has(i.id)));
  }

  // Kinh thành, Phân lô, Hai phủ: nhãn hiện sẵn, chỉ ẩn nhãn nào đè lên nhãn quan trọng hơn hay lên
  // ghim khác. labels xếp theo thứ tự ưu tiên; pin là ghim mang nhãn đó, nếu có.
  function declutter(layer, labels, dots) {
    if (!layer || !layer.offsetWidth) return;
    const rect = e => { const r = e.getBoundingClientRect(); return { x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }; };
    const marks = [...dots].map(e => ({ e, box: rect(e) }));
    const shown = [];
    labels.forEach(({ el, pin, always }) => {
      const box = rect(el);
      const ok = always || (!shown.some(o => hits(box, o))
        && !marks.some(m => !(pin && pin.contains(m.e)) && hits(box, m.box)));
      if (ok) shown.push(box);
      el.classList.toggle('is-label-off', !ok);
    });
  }

  // Khung đổi cỡ (mở tab, xoay máy, phóng to) hoặc phông chữ tải xong thì xếp lại nhãn.
  function watch(layer, refit) {
    if (window.ResizeObserver) new ResizeObserver(refit).observe(layer);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
  }

  window.PHH_MAP_LABELS = { pickLabels, fit, declutter, watch };
})();
