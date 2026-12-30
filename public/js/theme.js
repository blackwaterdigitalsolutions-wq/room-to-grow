// Apply saved light/dark override and text size before first paint (CSP-safe external script).
try {
  var t = localStorage.getItem('rtg-theme');
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
} catch (e) {}
// Text size (#740). Every font size is in rem, so the size on the page's root moves all of them. A browser's own default size
// works without help. An iPhone's Larger Text setting only shows through its body font, so that is measured here.
var TEXTSIZES = { large: 1.15, larger: 1.3 };
function textSize() {
  var root = document.documentElement, x = 1, k = '';
  try { k = localStorage.getItem('rtg-text') || ''; } catch (e) {}
  if (TEXTSIZES[k]) x = TEXTSIZES[k];
  else if (window.CSS && CSS.supports('font', '-apple-system-body') && CSS.supports('-webkit-touch-callout', 'none')) {
    var p = document.createElement('span'); p.style.font = '-apple-system-body'; p.style.position = 'absolute'; root.appendChild(p);
    x = Math.min(1.3, Math.max(1, parseFloat(getComputedStyle(p).fontSize) / 17 || 1)); root.removeChild(p);
  }
  root.style.fontSize = x === 1 ? '' : x * 100 + '%';
}
textSize();
document.addEventListener('visibilitychange', function () { if (!document.hidden) textSize(); });
// In the app the page never zooms: pinch and drag belong to the city, and Text size is in the menu. The app's web view turns pinching
// off as soon as a zoom begins, so a stray double tap left everything too big until the app was closed. If it ever gets zoomed, this puts it back.
(function () {
  var app = location.protocol === 'capacitor:' || location.hostname === 'localhost' && !!window.Capacitor, v = window.visualViewport, m = document.querySelector('meta[name=viewport]'), wait = 0;
  if (!app || !m) return;
  var base = m.content, fixed = base + ',maximum-scale=1,user-scalable=no'; m.content = fixed;
  if (v) v.addEventListener('resize', function () {
    clearTimeout(wait); if (v.scale > 1.01) wait = setTimeout(function () { m.content = base + ',minimum-scale=1,maximum-scale=1'; requestAnimationFrame(function () { m.content = fixed; }); }, 250);
  });
})();
