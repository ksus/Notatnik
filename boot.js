/* Uruchamiany synchronicznie w <head> (przed pierwszym rysowaniem). Osobny plik, żeby Content-Security-Policy
   mogła zabronić skryptów inline (script-src 'self'). */

// Motyw i rozmiar czcionki ustawiamy zanim strona się narysuje (bez mignięcia)
try {
  var s = JSON.parse(localStorage.getItem('drzewko.settings.v1') || '{}');
  var t = s.theme || 'system';
  var dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  if (/^[a-z]+$/.test(s.palette || '')) document.documentElement.dataset.palette = s.palette;
  document.documentElement.dataset.layout = s.layout === 'list' ? 'list' : 'cards';
  if (s.fontSize) document.documentElement.style.setProperty('--fs', s.fontSize + 'px');
} catch (e) {}

// Ekran startowy (splash) w aplikacji zainstalowanej jako PWA: tylko w trybie standalone (albo z ?splash=1 do podglądu).
// Chowa się, gdy app.js skończy start (min. ~0,7 s od otwarcia, zabezpieczenie 5 s). Style: style.css (#splash).
(function () {
  try {
    var sa = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches ||
      navigator.standalone === true || /[?&]splash=1(&|$)/.test(location.search);
    if (sa) document.documentElement.classList.add('splash-on');
  } catch (e) {}
  var MIN_MS = 700;
  window.hideSplash = function () {
    var el = document.getElementById('splash');
    if (!el || el.__h) return;
    el.__h = 1;
    setTimeout(function () { el.classList.add('hide'); setTimeout(function () { if (el.parentNode) el.remove(); }, 500); },
      Math.max(0, MIN_MS - (window.performance ? performance.now() : MIN_MS)));
  };
  setTimeout(function () { window.hideSplash(); }, 5000);
})();
