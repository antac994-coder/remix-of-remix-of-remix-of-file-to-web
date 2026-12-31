// Motion for the home page. Runs after the page scripts, on the markup that exists then.
// Scroll reveals only mark elements still off screen, so nothing that is already being read
// disappears; content the page scripts render later is animated when its section is opened.
(function () {
  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  var root = document.getElementById('phh-root');
  if (!root) return;

  var CARDS = '.paper-card, .pine-card';
  var REVEAL = CARDS + ', h2, #chapters-track > *, #phh-root > footer > *';
  // Areas whose scripts redraw or measure their content, and the hero, which has its own entrance.
  // The map section is left out whole: blurring a large map with its pins in made it stall before showing.
  var SKIP = 'svg, #tab-map, #tab-admin, #acc-root, #tab-overview > .wave-bg:first-child, .fixed, [hidden]';
  var SKIP_OPEN = 'svg, #tab-map, .fixed, [hidden]';
  var ENTER = ['mo-in', 'mo-in-left', 'mo-in-right', 'mo-in-title', 'mo-stamp-in'];
  var MAX_STAGGER = 7;
  var STEP_MS = 110;

  // ---------- Ambient layer: glowing mist and falling petals behind the content ----------
  var backdrop = root.querySelector('.theme-dragon-background');
  if (backdrop) {
    // Not a div: site.css makes every div child of the page root relative with z-index 1.
    var ambient = document.createElement('aside');
    ambient.className = 'mo-ambient';
    ambient.setAttribute('aria-hidden', 'true');
    var html = '<span class="mo-mist"></span><span class="mo-mist"></span>';
    var count = window.innerWidth < 640 ? 10 : 18;
    for (var i = 0; i < count; i++) {
      var size = 9 + Math.round(Math.random() * 11);
      var time = 10 + Math.random() * 10;
      html += '<span class="mo-petal" style="--mo-x:' + (Math.random() * 100).toFixed(1) + '%;--mo-t:' +
        time.toFixed(1) + 's;--mo-wait:-' + (Math.random() * time).toFixed(1) + 's;--mo-dx:' +
        (Math.random() * 24 - 6).toFixed(1) + 'vw;--mo-rot:' + (300 + Math.round(Math.random() * 500)) +
        'deg"><i style="--mo-s:' + size + 'px;--mo-o:' + (0.5 + Math.random() * 0.4).toFixed(2) +
        ';--mo-sw:' + (2.4 + Math.random() * 2.2).toFixed(1) + 's"></i></span>';
    }
    ambient.innerHTML = html;
    backdrop.insertAdjacentElement('afterend', ambient);
  }

  // ---------- Reading progress ----------
  var bar = document.createElement('span');
  bar.className = 'mo-progress';
  bar.setAttribute('aria-hidden', 'true');
  root.appendChild(bar);
  var ticking = false;
  function progress() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.scale = (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0).toFixed(4) + ' 1';
  }
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(progress);
  }, { passive: true });
  progress();

  // ---------- Gold ring where a control is pressed ----------
  document.addEventListener('pointerdown', function (e) {
    var t = e.target instanceof Element ? e.target.closest('button, a, [data-tab-trigger]') : null;
    if (!t || !root.contains(t)) return;
    var ring = document.createElement('span');
    ring.className = 'mo-ripple';
    ring.style.left = e.clientX + 'px';
    ring.style.top = e.clientY + 'px';
    root.appendChild(ring);
    ring.addEventListener('animationend', function () { ring.remove(); });
  }, { passive: true });

  // ---------- Entrances ----------
  function onScreen(el) {
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top < window.innerHeight && r.bottom > 0;
  }

  // Blocks sitting to one side slide in from that side; centred or full-width ones rise.
  function enterClass(el) {
    if (el.dataset.moKind === 'stamp') return 'mo-stamp-in';
    if (el.tagName === 'H2') return 'mo-in-title';
    var r = el.getBoundingClientRect();
    var vw = window.innerWidth;
    if (r.width > vw * 0.62) return 'mo-in';
    var mid = r.left + r.width / 2;
    if (mid < vw * 0.4) return 'mo-in-left';
    if (mid > vw * 0.6) return 'mo-in-right';
    return 'mo-in';
  }

  function isEntering(el) {
    return ENTER.some(function (c) { return el.classList.contains(c); });
  }

  function play(el, delayMs) {
    if (isEntering(el)) return;
    var cls = enterClass(el);
    el.style.setProperty('--mo-delay', delayMs + 'ms');
    el.classList.remove('mo-reveal');
    el.classList.add(cls);
    el.addEventListener('animationend', function done(e) {
      if (e.target !== el) return;
      el.removeEventListener('animationend', done);
      el.classList.remove(cls);
      el.style.removeProperty('--mo-delay');
    });
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      var shown = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        observer.unobserve(el);
        var stamp = el.dataset.moKind === 'stamp';
        var delay = Math.min(shown, MAX_STAGGER) * STEP_MS + (stamp ? 260 : 0);
        if (!stamp) shown += 1;
        play(el, delay);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    var mark = function (el, kind) {
      if (el.closest(SKIP) || onScreen(el)) return;
      // An element that already animates (pulses, sheens) keeps its own animation.
      if (getComputedStyle(el).animationName !== 'none') return;
      el.dataset.moKind = kind;
      el.classList.add('mo-reveal');
      observer.observe(el);
    };

    root.querySelectorAll(REVEAL).forEach(function (el) {
      // One reveal per block: a card inside a revealed card arrives with its parent.
      if (el.parentElement && el.parentElement.closest(REVEAL)) return;
      mark(el, 'block');
    });
    root.querySelectorAll('.seal-stamp').forEach(function (el) { mark(el, 'stamp'); });
  }

  // Opening a section or switching a pill: the cards now on screen arrive one after another,
  // including the ones the page scripts have just drawn.
  var OPENERS = '[data-tab-trigger], .nav-link, .sub-pill, .adm-pill, .outer-group-pill, .ref-group-pill, ' +
    '.rule-cat-btn, .lm-subtab, .lot-dist-pill, .lot-tier-pill, .cb-pill, .lm-mode-btn';
  function cascade(opener) {
    var n = 0;
    root.querySelectorAll('.tab-panel:not(.hidden)').forEach(function (panel) {
      panel.querySelectorAll(CARDS).forEach(function (el) {
        if (n >= 14) return;
        if (el.parentElement && el.parentElement.closest(CARDS)) return;
        if (el.contains(opener) || el.closest(SKIP_OPEN)) return;
        if (el.classList.contains('mo-reveal') || isEntering(el) || !onScreen(el)) return;
        if (getComputedStyle(el).animationName !== 'none') return;
        play(el, 80 + n * 70);
        n += 1;
      });
    });
  }
  // Registered after the page scripts' own click handlers, so their redraw has happened by now.
  document.addEventListener('click', function (e) {
    var opener = e.target instanceof Element ? e.target.closest(OPENERS) : null;
    if (!opener || !root.contains(opener)) return;
    requestAnimationFrame(function () { cascade(opener); });
  });
})();
