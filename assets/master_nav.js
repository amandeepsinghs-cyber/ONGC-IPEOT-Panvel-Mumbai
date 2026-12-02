/*
 * master_nav.js: one navigation layer across the merged IPEOT deck.
 *
 * Loaded (after deck_order.js) by every slide in window.DECK_ORDER. It:
 *   1. finds where the current slide sits in DECK_ORDER;
 *   2. points the slide's own Prev / Next buttons at the neighbours in that order;
 *   3. rewrites "NN / 16"-style counters to "NN / TOTAL";
 *   4. points "home" / "All slides" links at the master index;
 *   5. takes over ← / → (and Space / PageDown on slides that used them for paging),
 *      so the arrow keys follow the master order across both decks;
 *   6. adds a small floating pager on slides that have no visible Next button.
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
  if (idx === -1) return; // not in the running order (parked slide): leave its own navigation alone

  var entry = order[idx];
  var prevUrl = idx > 0 ? new URL(order[idx - 1].path, ROOT).href : null;
  var nextUrl = idx < order.length - 1 ? new URL(order[idx + 1].path, ROOT).href : null;
  var total = order.length;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var countText = pad(idx + 1) + ' / ' + pad(total);

  var PREV_RE = /^(←|‹|<|◀)?\s*(prev(ious)?)(\s*page)?\s*(←|◀)?$/i;
  var NEXT_RE = /^(next)(\s*page)?\s*(→|›|>|▶)?$/i;
  var COUNT_RE = /^\s*\d{2}\s*\/\s*\d{2}\s*$/;
  var spaceNav = /^cmd_meeting\//.test(entry.path) ||
                 /why_business_conversation\.html$|page_08_100_days\.html$/.test(entry.path);

  function setLink(el, url) {
    if (!url) return;
    if (el.tagName === 'A') { el.setAttribute('href', url); el.removeAttribute('onclick'); }
    else if (el.tagName === 'BUTTON') { el.onclick = function (e) { e.preventDefault(); location.href = url; }; }
  }

  function apply() {
    var hasVisibleNext = false;
    var els = document.querySelectorAll('a, button, span, div');
    for (var k = 0; k < els.length; k++) {
      var el = els[k];
      if (el.children.length > 2) continue;
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 24) continue;
      var id = el.id || '';
      if (/nav-prev/.test(id) || (PREV_RE.test(t) && (el.tagName === 'A' || el.tagName === 'BUTTON'))) setLink(el, prevUrl);
      else if (/nav-next/.test(id) || (NEXT_RE.test(t) && (el.tagName === 'A' || el.tagName === 'BUTTON'))) { setLink(el, nextUrl || INDEX); hasVisibleNext = true; }
      else if (COUNT_RE.test(t) && el.children.length === 0) el.textContent = countText;
    }
    document.querySelectorAll('[data-jcount], #navCount').forEach(function (el) { el.textContent = countText; el.hidden = false; });

    // CMD slides: bottom HUD pager  <nav class="hud"><a>◀</a><span class="n">1 / 13</span><a class="next">Next ▶</a></nav>
    document.querySelectorAll('nav.hud').forEach(function (hud) {
      var n = hud.querySelector('.n'); if (n) n.textContent = countText;
      var nx = hud.querySelector('a.next');
      if (nx) { setLink(nx, nextUrl || INDEX); nx.textContent = nextUrl ? 'Next ▶' : 'All slides ▶'; hasVisibleNext = true; }
      var pv = hud.querySelector('a:not(.next)');
      if (!pv && prevUrl) { pv = document.createElement('a'); pv.textContent = '◀'; hud.insertBefore(pv, hud.firstChild); }
      if (pv && prevUrl) setLink(pv, prevUrl);
    });

    // Home / "All slides" links → master index.
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!/(^|\/)index\.html(#.*)?$/.test(h)) return;
      var abs = new URL(h, location.href).href.replace(/#.*$/, '');
      if (abs === INDEX || abs === new URL('cmd_meeting/deck/index.html', ROOT).href) a.setAttribute('href', INDEX);
    });

    // CMD slides read body[data-prev|next] in their own key handler; keep them consistent.
    if (document.body) {
      if (prevUrl) document.body.setAttribute('data-prev', prevUrl); else document.body.removeAttribute('data-prev');
      if (nextUrl) document.body.setAttribute('data-next', nextUrl); else document.body.removeAttribute('data-next');
    }

    if (!hasVisibleNext && document.body && !document.getElementById('mnav-pager')) addPager();
  }

  function addPager() {
    var bar = document.createElement('div');
    bar.id = 'mnav-pager';
    bar.setAttribute('style', 'position:fixed;right:18px;bottom:16px;z-index:99999;display:flex;align-items:center;gap:6px;' +
      'font:600 12px/1 ui-monospace,Menlo,monospace;background:rgba(15,23,42,.55);color:#fff;padding:6px 8px;border-radius:999px;' +
      'backdrop-filter:blur(8px);opacity:.35;transition:opacity .2s;');
    bar.onmouseenter = function () { bar.style.opacity = '1'; };
    bar.onmouseleave = function () { bar.style.opacity = '.35'; };
    function btn(label, url, title) {
      var a = document.createElement(url ? 'a' : 'span');
      a.textContent = label; a.title = title;
      a.setAttribute('style', 'color:#fff;text-decoration:none;padding:2px 8px;border-radius:999px;' + (url ? 'cursor:pointer;' : 'opacity:.3;'));
      if (url) a.href = url;
      return a;
    }
    var home = btn('☰', INDEX, 'All slides');
    var count = document.createElement('span'); count.textContent = countText;
    bar.appendChild(home);
    bar.appendChild(btn('‹', prevUrl, 'Previous slide'));
    bar.appendChild(count);
    bar.appendChild(btn('›', nextUrl, 'Next slide'));
    document.body.appendChild(bar);
  }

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
