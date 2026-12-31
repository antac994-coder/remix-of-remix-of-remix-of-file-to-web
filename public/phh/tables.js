/* Tables on small screens.
   - A table with long text in many columns gets the class `phh-stack` and a `data-label` on each
     cell; below 640px site.css shows every row as a card ("label: value") instead of squeezing it.
   - Any other table that is wider than its card scrolls sideways, and its wrapper gets
     `phh-hscroll`, which shows a short "swipe" hint. */
(function () {
  'use strict';
  const LONG_TEXT = 60;

  /** rows: per body row, the text of each cell. Decides whether cards read better than columns. */
  function shouldStack(columns, rows, forced) {
    if (columns < 4) return false;
    if (forced && columns >= 5) return true;
    return rows.some((cells) => cells.some((text) => text.length > LONG_TEXT));
  }
  window.PHH_TABLES = { shouldStack };
  if (typeof document === 'undefined') return;

  const root = document.getElementById('phh-root');
  if (!root) return;
  const clean = (el) => el.textContent.trim().replace(/\s+/g, ' ');

  const resize = new ResizeObserver((entries) => {
    entries.forEach(({ target }) => {
      target.classList.toggle('phh-hscroll', target.scrollWidth > target.clientWidth + 8);
    });
  });
  const watched = new WeakSet();

  function prepare(table) {
    const wrap = table.closest('.overflow-x-auto, .bl-table-wrap');
    if (wrap && !watched.has(wrap)) {
      watched.add(wrap);
      resize.observe(wrap);
    }
    const rows = [...table.rows];
    const head = rows[0];
    if (!head || rows.length < 2) return;
    const isHead = Boolean(table.tHead) || [...head.cells].every((cell) => cell.tagName === 'TH');
    if (!isHead || (table.tHead && table.tHead.rows.length !== 1)) return;
    const labels = [...head.cells].map(clean);
    const body = rows.slice(1);
    // Cells spanning rows, or part of a row, have no single label.
    const plain = [head, ...body].every((row) => [...row.cells].every((cell) =>
      cell.rowSpan === 1 && (cell.colSpan === 1 || row.cells.length === 1)));
    const forced = Boolean(table.closest('#tab-admin, #tab-clanbank, #tab-account'));
    const stack = plain && shouldStack(labels.length, body.map((row) => [...row.cells].map(clean)), forced);
    table.classList.toggle('phh-stack', stack);
    if (!stack) return;
    head.classList.add('phh-stack-head');
    body.forEach((row) => [...row.cells].forEach((cell, i) => {
      if (row.cells.length === labels.length && i > 0) cell.dataset.label = labels[i];
    }));
  }

  let queued = false;
  function refresh() {
    queued = false;
    root.querySelectorAll('table').forEach(prepare);
  }
  new MutationObserver((changes) => {
    if (queued || !changes.some((change) => change.addedNodes.length)) return;
    queued = true;
    requestAnimationFrame(refresh);
  }).observe(root, { childList: true, subtree: true });
  refresh();
})();
