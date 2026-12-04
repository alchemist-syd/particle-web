/* Particle Analytx — Cookie Consent Banner v2 (emerald rebrand)
   Consent Mode v2 · GA4 + Google Ads
   ---------------------------------------------------------------- */
(function () {
  var GA_ID  = 'G-WSH68JQ808';
  var ADS_ID = 'AW-18449704191';
  var KEY    = 'pax-cookie-consent';
  var DAYS   = 365;

  /* Consent Mode v2 defaults — deny until choice */
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
    wait_for_update: 500
  });

  /* Load gtag.js */
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', GA_ID);
  gtag('config', ADS_ID);

  /* ── Helpers ── */
  function save(v) {
    try {
      var d = new Date(); d.setDate(d.getDate() + DAYS);
      localStorage.setItem(KEY, JSON.stringify({ v: v, e: d.toISOString() }));
    } catch (_) {}
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      if (new Date(obj.e) < new Date()) { localStorage.removeItem(KEY); return null; }
      return obj.v;
    } catch (_) { return null; }
  }
  function grant() {
    gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted'
    });
  }

  /* ── Check stored choice ── */
  var stored = load();
  if (stored === 'accept') { grant(); return; }
  if (stored === 'decline') return;

  /* ── Build banner ── */
  var bar = document.createElement('div');
  bar.setAttribute('role', 'dialog');
  bar.setAttribute('aria-label', 'Cookie consent');
  bar.style.cssText =
    'position:fixed;bottom:0;left:0;right:0;z-index:9999;' +
    'background:#0B5345;border-top:1px solid rgba(167,243,208,.25);' +
    'color:#A7F3D0;font-family:Montserrat,system-ui,sans-serif;font-size:.8125rem;' +
    'padding:16px 24px;display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;' +
    'box-shadow:0 -4px 24px rgba(5,46,40,.45)';

  var txt = document.createElement('p');
  txt.style.cssText = 'margin:0;flex:1 1 320px;line-height:1.6';
  txt.innerHTML =
    'We use cookies for analytics and advertising measurement. ' +
    '<a href="/privacy/" style="color:#06B6D4;text-decoration:underline">Privacy policy</a>';

  var accept = document.createElement('button');
  accept.textContent = 'Accept';
  accept.style.cssText =
    'background:#84CC16;color:#052E28;border:none;padding:8px 20px;border-radius:4px;' +
    'font-weight:600;font-size:.8125rem;cursor:pointer;white-space:nowrap;' +
    'transition:background .2s';
  accept.onmouseenter = function () { accept.style.background = '#A3E635'; };
  accept.onmouseleave = function () { accept.style.background = '#84CC16'; };

  var decline = document.createElement('button');
  decline.textContent = 'Decline';
  decline.style.cssText =
    'background:transparent;color:#A7F3D0;border:1px solid rgba(167,243,208,.35);' +
    'padding:8px 20px;border-radius:4px;font-weight:600;font-size:.8125rem;cursor:pointer;' +
    'white-space:nowrap;transition:background .2s,border-color .2s';
  decline.onmouseenter = function () {
    decline.style.background = 'rgba(255,255,255,.08)';
    decline.style.borderColor = '#A7F3D0';
  };
  decline.onmouseleave = function () {
    decline.style.background = 'transparent';
    decline.style.borderColor = 'rgba(167,243,208,.35)';
  };

  bar.appendChild(txt);
  bar.appendChild(accept);
  bar.appendChild(decline);

  function dismiss() { bar.parentNode && bar.parentNode.removeChild(bar); }
  accept.addEventListener('click', function () { save('accept'); grant(); dismiss(); });
  decline.addEventListener('click', function () { save('decline'); dismiss(); });

  /* Append once DOM ready */
  if (document.body) document.body.appendChild(bar);
  else document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(bar); });

  /* Expose settings reset for footer link */
  window.paxCookieSettings = function () {
    try { localStorage.removeItem(KEY); } catch (_) {}
    location.reload();
  };
})();
