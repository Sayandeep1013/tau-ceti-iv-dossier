/* Inlined into <head> by tools/build.mjs (plan §1.4). Runs before first paint. */
(function () {
  var d = document.documentElement, c = d.classList, W = window;
  c.add('js');
  var rm = W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rm) c.add('rm');
  var vt = 'onpagereveal' in W;
  if (vt) c.add('vt');
  try { var k = JSON.parse(localStorage.getItem('tc4') || '{}'); if (k.durandal) c.add('durandal'); } catch (e) {}
  if (d.getAttribute('data-page') === 'briefing' && !rm && W.innerWidth >= 1024) {
    var seen = null; try { seen = sessionStorage.getItem('coldOpenSeen'); } catch (e) {}
    if (!seen) c.add('coldopen');
  }
  var sameSite = false; try { sameSite = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
  if (!vt && !rm && sameSite) c.add('veil-on');

  // Section mode (A13): zone↔zone and faction↔faction item pages keep the spine.
  function sect(u) { try { var m = new URL(u, location.href).pathname.match(/\/(zones|factions)\/[a-z-]+\.html$/); return m ? m[1] : null; } catch (e) { return null; } }
  function mode(a, b) { var x = sect(a), y = sect(b); return x && x === y ? 'section' : 'full'; }
  W.addEventListener('pageswap', function (e) {
    if (!e.viewTransition) return;
    var to = e.activation && e.activation.entry && e.activation.entry.url;
    d.setAttribute('data-vt', to ? mode(location.href, to) : 'full');
  });
  W.addEventListener('pagereveal', function (e) {
    if (!e.viewTransition) return;
    var from = W.navigation && navigation.activation && navigation.activation.from;
    d.setAttribute('data-vt', from && from.url ? mode(from.url, location.href) : 'full');
    e.viewTransition.finished.finally(function () { d.removeAttribute('data-vt'); });
  });
})();
