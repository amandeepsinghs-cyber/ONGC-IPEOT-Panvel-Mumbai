/*
 * master_nav.js: one consistent navigation layer across the merged deck.
 *
 * Loaded (after deck_order.js) by every slide in window.DECK_ORDER. It:
 *   1. finds where the current slide sits in DECK_ORDER;
 *   2. shows the SAME navigation bar twice on every slide (top-right and bottom-right):
 *        ☰ All slides · ◀ Prev · NN / TOTAL · Next ▶
 *   3. hides each source deck's own Prev / Next controls (Digital Day top-bar buttons and
 *      bottom dock, CMD corner HUD, persona-map buttons, title-slide HUD), keeping
 *      the Google Cloud brand and the Dark / Light toggle;
 *   4. renumbers section labels ("STAGE 03 // …", "05 // …") to the master order;
 *   5. takes over ← / → (and Space / PageDown on slides that used them for paging);
 *   6. still rewires any hidden native links, so nothing points at the old order.
 * The original slide files are otherwise untouched.
 */
(function () {
  var order = window.DECK_ORDER || [];
  if (!order.length) return;

  var me = document.currentScript && document.currentScript.src;
  if (!me) return;
  var ROOT = me.replace(/assets\/master_nav\.js(\?.*)?$/, '');
  var INDEX = new URL('index.html', ROOT).href;

  function norm(p) { try { return decodeURIComponent(p).replace(/\/+/g, '/'); } catch (e) { return p; } }
  var here = norm(location.pathname);
  var idx = -1;
  for (var i = 0; i < order.length; i++) {
    if (here === norm(new URL(order[i].path, ROOT).pathname)) { idx = i; break; }
  }
  if (idx === -1) return; // parked slide: leave its own navigation alone

  var entry = order[idx];
  var prevUrl = idx > 0 ? new URL(order[idx - 1].path, ROOT).href : null;
  var nextUrl = idx < order.length - 1 ? new URL(order[idx + 1].path, ROOT).href : null;
  var total = order.length;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var NN = pad(idx + 1);
  var countText = NN + ' / ' + pad(total);

  var PREV_RE = /^(←|‹|<|◀)?\s*(prev(ious)?)(\s*page)?\s*(←|◀)?$/i;
  var NEXT_RE = /^(next)(\s*page)?\s*(→|›|>|▶)?$/i;
  var COUNT_RE = /^\s*\d{2}\s*\/\s*\d{2}\s*$/;
  var spaceNav = /^cmd_meeting\//.test(entry.path) ||
                 /why_business_conversation\.html$|page_08_100_days\.html$/.test(entry.path);

  // ── 1. Hide the source decks' own navigation; style the master bar ─────────
  var css = [
    /* CMD corner HUD, DD bottom dock, DD title-slide HUD */
    'nav.hud, aside.floating-dock, .hud-controls { display: none !important; }',
    /* DD top bar: hide Prev / count / Next / All Slides, keep brand + theme toggle */
    'header.executive-top-nav nav:not(.mnav) > a, header.executive-top-nav nav:not(.mnav) > span { display: none !important; }',
    /* Persona map top bar: same rule */
    '.mast-nav a.mast-btn, .mast-nav .mast-count, .mast-nav .mast-cta { display: none !important; }',
    /* The master bars: identical pill at the top and at the bottom of every slide */
    '.mnav { display: flex; align-items: center; gap: 4px;',
    '  padding: 5px; border-radius: 999px; background: rgba(255,255,255,.96); border: 1px solid rgba(32,33,36,.12);',
    '  box-shadow: 0 6px 22px rgba(32,33,36,.18); font: 600 13px/1 "Google Sans", "Google Sans Text", Roboto, system-ui, sans-serif; }',
    '#mnav { position: fixed; right: 22px; bottom: 18px; z-index: 2147483000; }',
    '#mnav-top.mn-fixed { position: fixed; right: 22px; top: 14px; z-index: 2147483000; }',
    '#mnav-top.mn-inline { margin-left: 8px; box-shadow: none; }',
    /* CMD slides: move the section label next to the logos so the top bar has room */
    '.top .sp { display: none !important; } .top .sec { margin-left: 28px; margin-right: auto; }',
    '.mnav a, .mnav span { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px; border-radius: 999px;',
    '  color: #3c4043; text-decoration: none; white-space: nowrap; }',
    '.mnav a:hover { background: #f1f3f4; }',
    '.mnav .mn-count { font: 700 12.5px/1 "Roboto Mono", "JetBrains Mono", ui-monospace, monospace; color: #1a73e8; padding: 0 8px; }',
    '.mnav .mn-next { background: #1a73e8; color: #fff; }',
    '.mnav .mn-next:hover { background: #1765cc; }',
    '.mnav .mn-off { color: #bdc1c6; cursor: default; }',
    '.mnav .mn-sep { width: 1px; height: 20px; padding: 0; background: rgba(32,33,36,.12); }',
    /* Lock the bar's look so slide-level CSS (e.g. title-slide header link styles) can't restyle it */
    'nav.mnav:is(#mnav,#mnav-top) a, nav.mnav:is(#mnav,#mnav-top) span { background: transparent !important; color: #3c4043 !important; border: 0 !important; box-shadow: none !important; font-weight: 600 !important; text-transform: none !important; letter-spacing: 0 !important; }',
    'nav.mnav:is(#mnav,#mnav-top) a:hover { background: #f1f3f4 !important; }',
    'nav.mnav:is(#mnav,#mnav-top) .mn-count { color: #1a73e8 !important; font: 700 12.5px/1 "Roboto Mono", "JetBrains Mono", ui-monospace, monospace !important; }',
    'nav.mnav:is(#mnav,#mnav-top) a.mn-next { background: #1a73e8 !important; color: #fff !important; }',
    'nav.mnav:is(#mnav,#mnav-top) a.mn-next:hover { background: #1765cc !important; }',
    'nav.mnav:is(#mnav,#mnav-top) .mn-off { color: #bdc1c6 !important; }',
    'nav.mnav:is(#mnav,#mnav-top) .mn-sep { background: rgba(32,33,36,.12) !important; }',
    'html.dark-theme .mnav, html.dark .mnav, body.dark-theme .mnav { background: rgba(32,33,36,.94); border-color: rgba(255,255,255,.14); }',
    'html.dark-theme .mnav a, html.dark .mnav a, body.dark-theme .mnav a { color: #e8eaed; }',
    '@media print { .mnav { display: none !important; } }'
  ].join('\n');
  function injectCss() {
    if (document.getElementById('mnav-css')) return;
    var st = document.createElement('style'); st.id = 'mnav-css'; st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }
  injectCss();

  // ── 2. The master bar ──────────────────────────────────────────────────────
  function makeBar(id) {
    var bar = document.createElement('nav');
    bar.id = id; bar.className = 'mnav'; bar.setAttribute('aria-label', 'Deck navigation');
    function el(tag, cls, text, href, title) {
      var e = document.createElement(href ? 'a' : tag);
      if (cls) e.className = cls; if (text) e.textContent = text; if (href) e.href = href; if (title) e.title = title;
      return e;
    }
    bar.appendChild(el('span', 'mn-home', '☰ All slides', INDEX, 'All slides'));
    bar.appendChild(el('span', 'mn-sep'));
    bar.appendChild(prevUrl ? el('a', 'mn-prev', '◀ Prev', prevUrl, 'Previous slide (←)') : el('span', 'mn-prev mn-off', '◀ Prev'));
    bar.appendChild(el('span', 'mn-count', countText));
    bar.appendChild(nextUrl ? el('a', 'mn-next', 'Next ▶', nextUrl, 'Next slide (→)') : el('a', 'mn-next', 'All slides ▶', INDEX, 'Back to all slides'));
    return bar;
  }
  function addBar() {
    if (!document.body) return;
    if (!document.getElementById('mnav')) document.body.appendChild(makeBar('mnav'));
    if (!document.getElementById('mnav-top')) {
      var top = makeBar('mnav-top');
      // Digital Day slides / persona map: sit inside the existing top bar, after the Dark / Light toggle.
      var host = document.querySelector('header.executive-top-nav nav, .mast-nav');
      if (host) { top.classList.add('mn-inline'); host.appendChild(top); }
      else { top.classList.add('mn-fixed'); document.body.appendChild(top); }
    }
  }

  // ── 3. Rewire any native links / counters / labels (even though hidden) ─────
  function setLink(el, url) {
    if (!url) return;
    if (el.tagName === 'A') { el.setAttribute('href', url); el.removeAttribute('onclick'); }
    else if (el.tagName === 'BUTTON') { el.onclick = function (e) { e.preventDefault(); location.href = url; }; }
  }

  function apply() {
    injectCss();
    var els = document.querySelectorAll('a, button, span, div');
    for (var k = 0; k < els.length; k++) {
      var el = els[k];
      if (el.closest && el.closest('.mnav')) continue;
      if (el.children.length > 2) continue;
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 24) continue;
      var id = el.id || '';
      if (/nav-prev/.test(id) || (PREV_RE.test(t) && (el.tagName === 'A' || el.tagName === 'BUTTON'))) setLink(el, prevUrl);
      else if (/nav-next/.test(id) || (NEXT_RE.test(t) && (el.tagName === 'A' || el.tagName === 'BUTTON'))) setLink(el, nextUrl || INDEX);
      else if (COUNT_RE.test(t) && el.children.length === 0) el.textContent = countText;
    }
    document.querySelectorAll('[data-jcount], #navCount').forEach(function (el) { el.textContent = countText; });
    document.querySelectorAll('nav.hud').forEach(function (hud) {
      var n = hud.querySelector('.n'); if (n) n.textContent = countText;
      var nx = hud.querySelector('a.next'); if (nx) setLink(nx, nextUrl || INDEX);
      var pv = hud.querySelector('a:not(.next)'); if (pv && prevUrl) setLink(pv, prevUrl);
    });

    // Section labels → master numbering: "STAGE 03 // X" → "STAGE 08 // X", "05 // X" → "10 // X".
    var labels = document.querySelectorAll('.top .sec, header.executive-top-nav span, #mastKicker');
    labels.forEach(function (el) {
      if (el.children.length) return;
      var t = el.textContent;
      var r = t.replace(/^(\s*(?:stage\s+)?)\d{1,2}(\s*(?:\/\/|\u00a0\/\/))/i, function (_, a, b) { return a + NN + b; });
      if (r !== t) el.textContent = r;
    });
    var mk = document.getElementById('mastKicker');
    if (mk && /stage\s+\d{1,2}/i.test(mk.innerHTML)) mk.innerHTML = mk.innerHTML.replace(/(stage\s+)\d{1,2}/i, '$1' + NN);

    // Home / "All slides" links → master index.
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!/(^|\/)index\.html(#.*)?$/.test(h)) return;
      var abs = new URL(h, location.href).href.replace(/#.*$/, '');
      if (abs === INDEX || abs === new URL('cmd_meeting/deck/index.html', ROOT).href) a.setAttribute('href', INDEX);
    });

    if (document.body) {
      if (prevUrl) document.body.setAttribute('data-prev', prevUrl); else document.body.removeAttribute('data-prev');
      if (nextUrl) document.body.setAttribute('data-next', nextUrl); else document.body.removeAttribute('data-next');
    }
    addBar();
  }

  // ── 4. Keyboard ────────────────────────────────────────────────────────────
  window.addEventListener('keydown', function (e) {
    var tg = e.target, tn = tg && tg.tagName;
    if (tn === 'INPUT' || tn === 'TEXTAREA' || tn === 'SELECT' || (tg && tg.isContentEditable)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var go = null;
    if (e.key === 'ArrowRight' || (spaceNav && (e.key === ' ' || e.key === 'PageDown'))) go = nextUrl;
    else if (e.key === 'ArrowLeft' || (spaceNav && e.key === 'PageUp')) go = prevUrl;
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (go) location.href = go;
  }, true);

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
  window.addEventListener('load', function () { apply(); setTimeout(apply, 400); });
})();
