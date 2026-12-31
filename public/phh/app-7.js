  (function () {
    'use strict';

    const TAB_META = {
      overview:   { label: 'Trang chủ', sub: 'Giới thiệu & tổng quan' },
      harem:      { label: 'Hậu cung', sub: 'Hậu cung & Lục cục' },
      court:      { label: 'Triều đình', sub: 'Triều đình & Thông điển' },
      dynasty:    { label: 'Hoàng thất', sub: 'Hoàng thất, Gia tộc & Hôn sự' },
      mechanics:  { label: 'Cơ chế', sub: 'Cơ chế, Ám vệ & Kinh tế' },
      minhtranh:  { label: 'Minh Tranh', sub: 'Minh Tranh Ám Đấu' },
      matvong:    { label: 'Mật Vọng', sub: 'Mật Vọng & Manh mối' },
      kinhthuong: { label: 'Kinh Thương', sub: 'Kinh Thương & Thương hộ' },
      map:        { label: 'Nội Đình', sub: 'Bản đồ Nội Đình & Kinh thành' },
      chinhgiac:  { label: 'Chính Giác', sub: 'Chính Giác Cung' },
      rules:      { label: 'Quy định', sub: 'Quy định chung & bài đăng' },
      guide:      { label: 'Tài liệu', sub: 'Kho tài liệu & Quy chế' },
      clanbank:   { label: 'Ngân hàng Gia tộc', sub: 'Ngân hàng Gia tộc (族庫)' },
      account:    { label: 'Tài khoản', sub: 'Thông tin tài khoản' }
    };

    const QUICK_SUGGESTIONS = [
      'Hậu cung', 'Lục cục', 'Ám vệ', 'Minh Tranh',
      'Mật Vọng', 'Chính Giác', 'Kinh Thương', 'Ngân hàng Gia tộc',
      'Trường An', 'Tiền tệ', 'Quy định'
    ];

    let indexCache = null;
    let activeIdx = -1;
    let currentMatches = [];
    let currentPanel = null;
    let currentInput = null;

    function norm(s) {
      return String(s || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'd')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function escHtml(s) {
      return String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function cleanText(s, maxLen) {
      const t = String(s || '').replace(/\s+/g, ' ').trim();
      if (!maxLen || t.length <= maxLen) return t;
      return t.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
    }

    function highlightText(raw, queryTokens) {
      const text = cleanText(raw, 220);
      if (!queryTokens.length) return escHtml(text);
      const nText = norm(text);
      // Find first occurrence ranges on normalized string mapped approximately
      // Better: build char-to-raw index map
      const map = [];
      let nOut = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i]
          .toLowerCase()
          .normalize('NFD')
          .replace(/[̀-ͯ]/g, '')
          .replace(/đ/g, 'd');
        for (let k = 0; k < ch.length; k++) {
          map.push(i);
          nOut += ch[k];
        }
      }
      const ranges = [];
      queryTokens.forEach(tok => {
        if (!tok || tok.length < 1) return;
        let from = 0;
        while (from < nOut.length) {
          const pos = nOut.indexOf(tok, from);
          if (pos === -1) break;
          const start = map[pos];
          const end = (map[pos + tok.length - 1] ?? start) + 1;
          ranges.push([start, end]);
          from = pos + tok.length;
        }
      });
      if (!ranges.length) return escHtml(text);
      ranges.sort((a, b) => a[0] - b[0]);
      const merged = [ranges[0]];
      for (let i = 1; i < ranges.length; i++) {
        const last = merged[merged.length - 1];
        if (ranges[i][0] <= last[1]) {
          last[1] = Math.max(last[1], ranges[i][1]);
        } else {
          merged.push(ranges[i]);
        }
      }
      let res = '';
      let cursor = 0;
      for (const [s, e] of merged) {
        if (s > cursor) res += escHtml(text.slice(cursor, s));
        res += '<mark>' + escHtml(text.slice(s, e)) + '</mark>';
        cursor = e;
      }
      if (cursor < text.length) res += escHtml(text.slice(cursor));
      return res;
    }

    function pushItem(list, seen, tabId, title, snippet, el, extra) {
      if (!title && !snippet) return;
      const t = cleanText(title || TAB_META[tabId]?.label || tabId, 110);
      const sn = cleanText(snippet || '', 260);
      const key = tabId + '|' + norm(t) + '|' + norm(sn).slice(0, 60);
      if (seen.has(key)) return;
      seen.add(key);
      list.push({
        tabId,
        tabLabel: TAB_META[tabId]?.label || tabId,
        title: t,
        snippet: sn,
        nTitle: norm(t),
        nSnippet: norm(sn),
        el: el || null,
        extra: extra || null
      });
    }

    function buildIndex() {
      const list = [];
      const seen = new Set();

      // 1. Tab entries themselves
      Object.keys(TAB_META).forEach(tabId => {
        if (!document.getElementById('tab-' + tabId)) return;
        pushItem(list, seen, tabId, TAB_META[tabId].label, TAB_META[tabId].sub, null, { isTab: true });
      });

      // 2. Scan live DOM inside each section
      Object.keys(TAB_META).forEach(tabId => {
        const sec = document.getElementById('tab-' + tabId);
        if (!sec) return;

        // Headings
        sec.querySelectorAll('h1, h2, h3, h4').forEach(h => {
          const t = cleanText(h.textContent, 120);
          if (t.length < 2) return;
          const next = h.nextElementSibling;
          const sn = next && !/^(H[1-4]|SCRIPT|STYLE|SVG)$/.test(next.tagName)
            ? cleanText(next.textContent, 240)
            : '';
          pushItem(list, seen, tabId, t, sn, h);
        });

        // Cards / summary details / table rows
        sec.querySelectorAll('summary').forEach(sum => {
          const parent = sum.closest('details');
          const t = cleanText(sum.textContent, 110);
          const body = parent ? cleanText(parent.textContent.replace(sum.textContent, ''), 240) : '';
          pushItem(list, seen, tabId, t, body, parent || sum);
        });

        sec.querySelectorAll('.paper-card, article, .palace-card').forEach(card => {
          const head = card.querySelector('h2, h3, h4, strong, .font-serif');
          const title = head ? cleanText(head.textContent, 110) : TAB_META[tabId].label;
          const body = cleanText(card.textContent, 260);
          if (body.length < 12) return;
          pushItem(list, seen, tabId, title, body, card);
        });

        sec.querySelectorAll('table tbody tr').forEach(tr => {
          const cells = Array.from(tr.querySelectorAll('td, th')).map(c => cleanText(c.textContent, 90)).filter(Boolean);
          if (!cells.length) return;
          const title = cells[0];
          const body = cells.slice(1).join(' · ') || cells[0];
          if (title.length < 2) return;
          pushItem(list, seen, tabId, title, body, tr);
        });

        sec.querySelectorAll('.sub-pill, .mtad-pill, .zone-pill').forEach(btn => {
          const t = cleanText(btn.textContent, 80);
          if (t.length < 2) return;
          pushItem(list, seen, tabId, t, TAB_META[tabId].sub, btn, { clickBtn: btn });
        });
      });

      // 3. Index in-memory datasets so even unrendered sub-tabs/pins are searchable
      function safeGet(name) {
        try {
          return Function('return (typeof ' + name + ' !== "undefined") ? ' + name + ' : null')();
        } catch (e) {
          return null;
        }
      }

      const addArray = (arr, tabId, titleKeys, descKeys, extraFn) => {
        if (!Array.isArray(arr)) return;
        arr.forEach((item, idx) => {
          if (!item || typeof item !== 'object') return;
          let title = '';
          for (const k of titleKeys) {
            if (item[k] && typeof item[k] === 'string') { title = item[k]; break; }
          }
          const parts = [];
          for (const k of descKeys) {
            const v = item[k];
            if (typeof v === 'string' && v.trim()) parts.push(v.trim());
            else if (typeof v === 'number') parts.push(String(v));
          }
          if (!title && !parts.length) return;
          const extra = extraFn ? extraFn(item, idx) : null;
          pushItem(list, seen, tabId, title || TAB_META[tabId].label, parts.join(' — '), null, extra);
        });
      };

      addArray(safeGet('PLACES'), 'map', ['name', 'title', 'han'], ['han', 'zone', 'group', 'desc', 'role', 'note', 'residents'], (it) => ({ mapPlaceId: it.id }));
      addArray(safeGet('CAPITAL_PLACES'), 'map', ['name', 'title'], ['han', 'type', 'zone', 'desc', 'note'], (it) => ({ capPlaceId: it.id }));
      addArray(safeGet('PREFECTURES_DATA'), 'map', ['name', 'title'], ['region', 'type', 'capital', 'desc', 'note', 'specialties']);
      addArray(safeGet('OUTER_BUILDINGS'), 'map', ['name', 'title'], ['zone', 'desc', 'note', 'owner']);
      addArray(safeGet('LOT_DISTRICTS'), 'map', ['name', 'title'], ['desc', 'note']);

      addArray(safeGet('HAREM_RANKS'), 'harem', ['name', 'rank', 'title'], ['han', 'tier', 'quota', 'stipend', 'desc', 'note']);
      addArray(safeGet('HAREM_BUREAUS'), 'harem', ['name', 'title'], ['han', 'head', 'desc', 'duties', 'note']);
      addArray(safeGet('HAREM_BIOS'), 'harem', ['name', 'title'], ['rank', 'palace', 'clan', 'bio', 'desc', 'note']);

      addArray(safeGet('COURT_RANKS_ATTIRE'), 'court', ['rank', 'name', 'title'], ['color', 'badge', 'desc', 'stipend', 'note']);
      addArray(safeGet('BONG_LOC_FULL'), 'court', ['rank', 'name', 'title'], ['salary', 'rice', 'silver', 'desc', 'note']);
      addArray(safeGet('COURT_CREED'), 'court', ['title', 'name'], ['desc', 'content', 'text']);

      addArray(safeGet('CLANS_DATA'), 'dynasty', ['name', 'clan', 'title'], ['han', 'status', 'origin', 'desc', 'note', 'head']);
      addArray(safeGet('CHAPTERS'), 'overview', ['title', 'name'], ['subtitle', 'desc', 'summary', 'han']);
      addArray(safeGet('RULES'), 'rules', ['title', 'name'], ['desc', 'body', 'content', 'note', 'category']);
      addArray(safeGet('REF_DOCS'), 'guide', ['title', 'name', 'label'], ['group', 'category', 'desc', 'summary', 'content', 'tags']);

      addArray(safeGet('STIPENDS'), 'mechanics', ['name', 'rank', 'title'], ['amount', 'desc', 'note']);
      addArray(safeGet('ASSASSIN_LEVELS'), 'minhtranh', ['name', 'level', 'title'], ['cost', 'power', 'desc', 'note']);
      addArray(safeGet('PRICE_LIMITS'), 'mechanics', ['name', 'item', 'title'], ['limit', 'price', 'desc', 'note']);
      addArray(safeGet('TVCN_ROLES'), 'minhtranh', ['name', 'role', 'title'], ['score', 'desc', 'note']);
      addArray(safeGet('MV_LEVELS'), 'matvong', ['name', 'level', 'title'], ['desc', 'note', 'effect']);
      addArray(safeGet('MV_RUMOR_SCOPES'), 'matvong', ['name', 'scope', 'title'], ['desc', 'note', 'cost']);
      addArray(safeGet('BHDD_PLACES'), 'minhtranh', ['name', 'title'], ['score', 'desc', 'note']);
      addArray(safeGet('HUONG_HOA_ITEMS'), 'chinhgiac', ['name', 'title'], ['cost', 'effect', 'desc', 'note']);
      addArray(safeGet('LE_TE_LIST'), 'chinhgiac', ['name', 'title'], ['date', 'desc', 'effect', 'note']);
      addArray(safeGet('CGC_OFFERINGS'), 'chinhgiac', ['name', 'title'], ['cost', 'effect', 'desc', 'note']);
      addArray(safeGet('CGC_RITUALS'), 'chinhgiac', ['name', 'title'], ['desc', 'effect', 'note']);

      indexCache = list;
      return list;
    }

    function searchIndex(query) {
      const qNorm = norm(query);
      if (!qNorm) return [];
      const tokens = qNorm.split(' ').filter(Boolean);
      const data = indexCache || buildIndex();
      const scored = [];

      for (const item of data) {
        let score = 0;
        let allMatched = true;
        for (const tok of tokens) {
          const inTitle = item.nTitle.indexOf(tok);
          const inSnip = item.nSnippet.indexOf(tok);
          const inTab = norm(item.tabLabel).indexOf(tok);
          if (inTitle === -1 && inSnip === -1 && inTab === -1) {
            allMatched = false;
            break;
          }
          if (inTitle === 0) score += 26;
          else if (inTitle > 0) score += 16;
          if (item.nTitle === qNorm) score += 40;
          if (inTab !== -1) score += 6;
          if (inSnip !== -1) score += 5;
        }
        if (!allMatched) continue;
        if (item.extra && item.extra.isTab) score += 18;
        scored.push({ item, score });
      }

      scored.sort((a, b) => b.score - a.score || a.item.title.length - b.item.title.length);
      return scored.slice(0, 22).map(s => s.item);
    }

    function renderPanel(panel, query, matches, tokens) {
      if (!panel) return;
      currentMatches = matches;
      activeIdx = matches.length ? 0 : -1;

      if (!query.trim()) {
        panel.innerHTML =
          '<div class="phh-gsearch-meta"><span>Gợi ý tìm nhanh toàn trang</span><span>↑↓ · Enter · Esc</span></div>' +
          '<div class="phh-gsearch-chips">' +
          QUICK_SUGGESTIONS.map(s => '<button type="button" class="phh-gsearch-chip" data-gs-suggest="' + escHtml(s) + '">' + escHtml(s) + '</button>').join('') +
          '</div>';
        panel.classList.remove('hidden');
        panel.querySelectorAll('[data-gs-suggest]').forEach(btn => {
          btn.addEventListener('click', () => {
            const val = btn.dataset.gsSuggest;
            if (currentInput) {
              currentInput.value = val;
              handleQuery(val, panel, currentInput);
              currentInput.focus();
            }
          });
        });
        return;
      }

      if (!matches.length) {
        panel.innerHTML =
          '<div class="phh-gsearch-meta"><span>0 kết quả</span><span>Esc để đóng</span></div>' +
          '<div class="phh-gsearch-empty">Không tìm thấy nội dung phù hợp với “<strong style="color:#f3e5c3">' + escHtml(query) + '</strong>”. Thử từ khóa ngắn hơn hoặc không dấu.</div>';
        panel.classList.remove('hidden');
        return;
      }

      const meta = '<div class="phh-gsearch-meta"><span>Tìm thấy <strong style="color:#f3e5c3">' + matches.length + '</strong> kết quả phù hợp</span><span>↑↓ · Enter</span></div>';
      const rows = matches.map((m, i) => {
        const cls = 'phh-gsearch-item' + (i === 0 ? ' is-active' : '');
        const snip = m.snippet ? '<div class="phh-gsearch-snippet">' + highlightText(m.snippet, tokens) + '</div>' : '';
        return (
          '<button type="button" class="' + cls + '" role="option" aria-selected="' + (i === 0 ? 'true' : 'false') + '" data-gs-idx="' + i + '">' +
          '<div class="phh-gsearch-item-head">' +
          '<span class="phh-gsearch-title">' + highlightText(m.title, tokens) + '</span>' +
          '<span class="phh-gsearch-badge">' + escHtml(m.tabLabel) + '</span>' +
          '</div>' + snip + '</button>'
        );
      }).join('');

      panel.innerHTML = meta + '<div class="phh-gsearch-list">' + rows + '</div>';
      panel.classList.remove('hidden');

      panel.querySelectorAll('[data-gs-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.gsIdx);
          if (!Number.isNaN(idx) && currentMatches[idx]) {
            selectResult(currentMatches[idx]);
          }
        });
      });
    }

    function flashEl(el) {
      if (!el || !el.scrollIntoView) return;
      try {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } catch (e) {}
      el.classList.remove('phh-search-flash');
      void el.offsetWidth;
      el.classList.add('phh-search-flash');
      setTimeout(() => el.classList.remove('phh-search-flash'), 2100);
    }

    function closeAllPanels() {
      ['phh-gsearch-panel-desktop', 'phh-gsearch-panel-mobile'].forEach(id => {
        const p = document.getElementById(id);
        if (p) p.classList.add('hidden');
      });
      ['phh-gsearch-input-desktop', 'phh-gsearch-input-mobile'].forEach(id => {
        const inp = document.getElementById(id);
        if (inp) inp.setAttribute('aria-expanded', 'false');
      });
    }

    function selectResult(item) {
      closeAllPanels();
      const mobBar = document.getElementById('mobile-search-bar');
      const mobBtn = document.getElementById('mobile-search-btn');
      if (mobBar && !mobBar.classList.contains('hidden')) {
        mobBar.classList.add('hidden');
        if (mobBtn) mobBtn.setAttribute('aria-expanded', 'false');
      }

      if (typeof switchTab === 'function') {
        switchTab(item.tabId);
      }

      setTimeout(() => {
        if (item.extra && item.extra.clickBtn && document.body.contains(item.extra.clickBtn)) {
          try { item.extra.clickBtn.click(); } catch (e) {}
          flashEl(item.extra.clickBtn);
          return;
        }
        if (item.extra && item.extra.mapPlaceId && typeof selectPlace === 'function') {
          try { selectPlace(item.extra.mapPlaceId); } catch (e) {}
          return;
        }
        if (item.extra && item.extra.capPlaceId && typeof selectCapitalPlace === 'function') {
          try { selectCapitalPlace(item.extra.capPlaceId); } catch (e) {}
          return;
        }
        if (item.el && document.body.contains(item.el)) {
          if (item.el.tagName === 'DETAILS') item.el.open = true;
          flashEl(item.el);
          return;
        }
        // Fallback: try to match inside target tab by title text
        const sec = document.getElementById('tab-' + item.tabId);
        if (sec && item.nTitle) {
          const cand = Array.from(sec.querySelectorAll('h2,h3,h4,summary,td,th,.sub-pill')).find(el => norm(el.textContent).includes(item.nTitle));
          if (cand) {
            const det = cand.closest('details');
            if (det) det.open = true;
            flashEl(cand);
          }
        }
      }, 120);
    }

    function updateActiveItem(panel) {
      if (!panel) return;
      const items = panel.querySelectorAll('.phh-gsearch-item');
      items.forEach((el, i) => {
        const on = i === activeIdx;
        el.classList.toggle('is-active', on);
        el.setAttribute('aria-selected', on ? 'true' : 'false');
        if (on) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function syncBoxState(box, val) {
      if (box) box.classList.toggle('has-value', Boolean(val));
    }

    function handleQuery(val, panel, input) {
      currentPanel = panel;
      currentInput = input;
      const box = input.closest('.phh-gsearch-box');
      syncBoxState(box, val);
      const q = norm(val);
      const tokens = q ? q.split(' ').filter(Boolean) : [];
      const matches = q ? searchIndex(val) : [];
      renderPanel(panel, val, matches, tokens);
      input.setAttribute('aria-expanded', 'true');
    }

    function bindInput(inputId, panelId, clearId) {
      const input = document.getElementById(inputId);
      const panel = document.getElementById(panelId);
      const clearBtn = document.getElementById(clearId);
      if (!input || !panel) return;

      input.addEventListener('focus', () => {
        if (!indexCache) buildIndex();
        handleQuery(input.value, panel, input);
      });

      input.addEventListener('input', () => {
        handleQuery(input.value, panel, input);
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeAllPanels();
          input.blur();
          return;
        }
        if (e.key === 'ArrowDown') {
          if (!currentMatches.length) return;
          e.preventDefault();
          activeIdx = (activeIdx + 1) % currentMatches.length;
          updateActiveItem(panel);
          return;
        }
        if (e.key === 'ArrowUp') {
          if (!currentMatches.length) return;
          e.preventDefault();
          activeIdx = (activeIdx - 1 + currentMatches.length) % currentMatches.length;
          updateActiveItem(panel);
          return;
        }
        if (e.key === 'Enter') {
          if (currentMatches.length && activeIdx >= 0 && currentMatches[activeIdx]) {
            e.preventDefault();
            selectResult(currentMatches[activeIdx]);
          }
        }
      });

      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          input.value = '';
          handleQuery('', panel, input);
          input.focus();
        });
      }
    }

    function initGlobalSearch() {
      bindInput('phh-gsearch-input-desktop', 'phh-gsearch-panel-desktop', 'phh-gsearch-clear-desktop');
      bindInput('phh-gsearch-input-mobile', 'phh-gsearch-panel-mobile', 'phh-gsearch-clear-mobile');

      // Mobile search toggle button
      const mobBtn = document.getElementById('mobile-search-btn');
      const mobBar = document.getElementById('mobile-search-bar');
      const mobInput = document.getElementById('phh-gsearch-input-mobile');
      const mobPanel = document.getElementById('phh-gsearch-panel-mobile');
      const mobMenu = document.getElementById('mobile-menu');
      if (mobBtn && mobBar) {
        mobBtn.addEventListener('click', () => {
          const willOpen = mobBar.classList.contains('hidden');
          mobBar.classList.toggle('hidden', !willOpen);
          mobBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
          if (willOpen) {
            if (mobMenu) mobMenu.classList.add('hidden');
            setTimeout(() => {
              if (mobInput) {
                mobInput.focus();
                handleQuery(mobInput.value, mobPanel, mobInput);
              }
            }, 30);
          } else {
            closeAllPanels();
          }
        });
      }

      // Desktop on-demand search overlay toggle
      const deskBtn = document.getElementById('desktop-search-btn');
      const deskStrip = document.getElementById('phh-gsearch-strip');
      const deskInput = document.getElementById('phh-gsearch-input-desktop');
      const deskPanel = document.getElementById('phh-gsearch-panel-desktop');
      const setDeskSearchOpen = (open) => {
        if (!deskStrip) return;
        deskStrip.classList.toggle('is-open', open);
        if (deskBtn) deskBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          document.querySelectorAll('.phh-nav-group.open').forEach(g => {
            g.classList.remove('open');
            const t = g.querySelector('.phh-nav-trigger');
            if (t) t.setAttribute('aria-expanded', 'false');
          });
          setTimeout(() => {
            if (deskInput) {
              deskInput.focus();
              deskInput.select();
              handleQuery(deskInput.value, deskPanel, deskInput);
            }
          }, 25);
        } else {
          closeAllPanels();
        }
      };
      if (deskBtn && deskStrip) {
        deskBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          setDeskSearchOpen(!deskStrip.classList.contains('is-open'));
        });
      }

      // Close when clicking outside search widgets
      document.addEventListener('click', (e) => {
        if (!e.target.closest('#phh-gsearch-desktop') &&
            !e.target.closest('#phh-gsearch-strip') &&
            !e.target.closest('#desktop-search-btn') &&
            !e.target.closest('#mobile-search-bar') &&
            !e.target.closest('#mobile-search-btn')) {
          closeAllPanels();
          if (deskStrip && deskStrip.classList.contains('is-open')) {
            setDeskSearchOpen(false);
          }
        }
      });

      // Global keyboard shortcuts: Ctrl/Cmd + K, /, Escape
      document.addEventListener('keydown', (e) => {
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || document.activeElement?.isContentEditable;
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          const isDesktop = window.innerWidth >= 1024;
          if (isDesktop) {
            setDeskSearchOpen(true);
          } else if (mobBtn) {
            if (mobBar && mobBar.classList.contains('hidden')) mobBtn.click();
            else if (mobInput) { mobInput.focus(); mobInput.select(); }
          }
        } else if (e.key === '/' && !isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
          if (window.innerWidth >= 1024) {
            e.preventDefault();
            setDeskSearchOpen(true);
          }
        } else if (e.key === 'Escape' && deskStrip && deskStrip.classList.contains('is-open')) {
          setDeskSearchOpen(false);
        }
      });

      if (window.lucide && typeof lucide.createIcons === 'function') {
        try { lucide.createIcons(); } catch (e) {}
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initGlobalSearch);
    } else {
      initGlobalSearch();
    }
  })();
