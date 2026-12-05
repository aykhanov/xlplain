/* XLPlain: согласие на cookie. Яндекс Метрика подключается только после «Принять». */
(function () {
  var KEY = 'xlp_cookie_consent';
  var COUNTER = 113091081;

  function getChoice() {
    try { var v = localStorage.getItem(KEY); if (v) return v; } catch (e) {}
    var m = document.cookie.match(/(?:^|; )xlp_cookie_consent=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  function setChoice(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    try { document.cookie = KEY + '=' + v + '; max-age=31536000; path=/; SameSite=Lax'; } catch (e) {}
  }

  function loadMetrika() {
    if (window.__xlpMetrika) return;
    window.__xlpMetrika = true;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
      k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + COUNTER, 'ym');
    window.ym(COUNTER, 'init', {
      ssr: true, webvisor: true, clickmap: true, ecommerce: 'dataLayer',
      referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true
    });
  }

  var STYLE =
    '#xlp-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:760px;margin:0 auto;' +
    'background:#fff;color:#1f2328;border:1px solid #d8dde3;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.16);' +
    'padding:16px 18px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;' +
    'font:14px/1.45 -apple-system,"Segoe UI",Roboto,Arial,sans-serif}' +
    '#xlp-cookie p{margin:0;flex:1 1 320px}' +
    '#xlp-cookie a{color:#b35c00;text-decoration:underline}' +
    '#xlp-cookie .xc-b{display:flex;gap:8px;flex-wrap:wrap}' +
    '#xlp-cookie button{font:inherit;font-weight:600;border-radius:10px;padding:9px 18px;cursor:pointer;border:1px solid #ff8a00}' +
    '#xlp-cookie .xc-yes{background:#ff8a00;color:#fff}#xlp-cookie .xc-yes:hover{background:#d96f00;border-color:#d96f00}' +
    '#xlp-cookie .xc-no{background:#fff;color:#1f2328;border-color:#c9ced4}#xlp-cookie .xc-no:hover{border-color:#8a9099}' +
    '#xlp-cookie button:focus-visible{outline:3px solid #ffc98a;outline-offset:2px}' +
    '@media (max-width:520px){#xlp-cookie{left:8px;right:8px;bottom:8px}#xlp-cookie .xc-b{width:100%}#xlp-cookie button{flex:1}}';

  function showBanner() {
    if (document.getElementById('xlp-cookie')) return;
    if (!document.getElementById('xlp-cookie-style')) {
      var st = document.createElement('style');
      st.id = 'xlp-cookie-style';
      st.textContent = STYLE;
      document.head.appendChild(st);
    }
    var box = document.createElement('div');
    box.id = 'xlp-cookie';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Согласие на использование cookie');
    box.innerHTML =
      '<p>Сайт использует cookie и Яндекс Метрику, чтобы собирать статистику посещений. ' +
      'Нажимая «Принять», вы соглашаетесь на их использование. Подробнее — в ' +
      '<a href="/privacy.html">Политике обработки персональных данных</a>.</p>' +
      '<div class="xc-b"><button type="button" class="xc-yes">Принять</button>' +
      '<button type="button" class="xc-no">Отказаться</button></div>';
    document.body.appendChild(box);
    box.querySelector('.xc-yes').addEventListener('click', function () {
      setChoice('all'); box.parentNode.removeChild(box); loadMetrika();
    });
    box.querySelector('.xc-no').addEventListener('click', function () {
      var had = getChoice() === 'all';
      setChoice('necessary'); box.parentNode.removeChild(box);
      if (had) location.reload();
    });
  }

  function addSettingsLink() {
    if (document.querySelector('[data-cookie-settings]')) return;
    var host = document.querySelector('.footer-links') || document.querySelector('footer');
    if (!host) return;
    var a = document.createElement('a');
    a.href = '#';
    a.textContent = 'Настройки cookie';
    a.setAttribute('data-cookie-settings', '');
    if (!host.classList.contains('footer-links')) a.style.color = 'inherit';
    host.appendChild(a);
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-cookie-settings]') : null;
    if (!t) return;
    e.preventDefault();
    showBanner();
  });

  var choice = getChoice();
  if (choice === 'all') loadMetrika();

  function onReady() {
    addSettingsLink();
    if (choice !== 'all' && choice !== 'necessary') showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady);
  else onReady();
})();
