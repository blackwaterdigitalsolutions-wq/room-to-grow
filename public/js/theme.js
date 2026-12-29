// Apply saved light/dark override before first paint (CSP-safe external script).
try {
  var t = localStorage.getItem('rtg-theme');
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
} catch (e) {}
