// Kolizey sayti (Chindan sayt+bot voronkasi asosida).
// Telegram tugmasi reklama ma'lumotini (UTM, fbclid) botga uzatadi:
// 1) Sahifa ochilishi bilan havolaga kreativ nomi yoziladi: ?start=qolip__<utm_content>
// 2) Fon rejimida Geron'dan ref olinadi (UTM + fbp/fbc saqlanadi) va havola ?start=<ref> ga almashadi.
// 3) Bosish Pixel Contact + Geron CAPI Contact (bitta eventID) bilan yoziladi.
//
// ===== SOZLAMALAR: bot va Geron kalitlari tayyor bo'lganda shu yerni to'ldiring =====
var KLZ = {
  BOT: 'kolizeyuz_bot',        // Kolizey bot username (@ siz), masalan: 'kolizey_uz_bot'
  FLOW: 'qolip',  // bot yo'nalish ID si bilan bir xil bo'lsin
  TRACK: 'https://geron-wheat.vercel.app/api/hook/tgbot/9f989021351485a69d8071a03df96389/track',      // 'https://geron-wheat.vercel.app/api/hook/tgbot/<kolizey hook>/track'
  PIXEL: '1134662022652235',      // KOLIZEY uzb Pixel (dataset) ID
  CALL: 'https://geron-wheat.vercel.app/api/call/8ad1b62529e04498a19bfa95b36c22e8',       // 'https://geron-wheat.vercel.app/api/call/<kolizey call key>'
  PHONE: '+998958007029',      // '+998XXXXXXXXX' — bo'sh bo'lsa qo'ng'iroq tugmalari yashiriladi
  PHONE_TXT: '(95) 800-70-29'   // ko'rinadigan shakli, masalan '(90) 123-45-67'
};
// ====================================================================================

(function () {
  var C = KLZ, FLOW = C.FLOW;

  // UTM va fbclid sahifalar orasida yo'qolmasin
  var q = new URLSearchParams(location.search), keep = {};
  try { keep = JSON.parse(sessionStorage.getItem('klz_utm') || '{}'); } catch (e) {}
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'fbclid'].forEach(function (k) { if (q.get(k)) keep[k] = q.get(k); });
  try { sessionStorage.setItem('klz_utm', JSON.stringify(keep)); } catch (e) {}

  // Telefon: sozlamadan to'ldiriladi, bo'sh bo'lsa yashiriladi
  document.querySelectorAll('[data-call]').forEach(function (a) {
    if (!C.PHONE) { a.style.display = 'none'; return; }
    a.href = 'tel:' + C.PHONE;
    var t = a.querySelector('[data-ptxt]'); if (t) t.textContent = C.PHONE_TXT || C.PHONE;
  });

  // Meta Pixel (ID bo'lsa)
  if (C.PIXEL) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', C.PIXEL); fbq('track', 'PageView');
  }
  function track(ev, data, opt) { try { if (window.fbq) fbq(ev[0], ev[1], data || {}, opt || {}); } catch (e) {} }

  function cookie(n) { var m = document.cookie.match('(?:^|; )' + n + '=([^;]*)'); return m ? decodeURIComponent(m[1]) : ''; }
  function setLinks(u) { document.querySelectorAll('[data-tg]').forEach(function (a) { a.setAttribute('href', u); }); }
  function body(extra) { return JSON.stringify(Object.assign({}, keep, { fbp: cookie('_fbp'), fbc: cookie('_fbc'), flow: FLOW, page: location.pathname }, extra || {})); }
  function beacon(url, data) {
    if (!url) return;
    try { if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([data], { type: 'text/plain' }))) return; } catch (e) {}
    try { fetch(url, { method: 'POST', body: data, keepalive: true, headers: { 'content-type': 'text/plain' } }); } catch (e) {}
  }

  // 1) Darhol: kreativ nomi havolada (bot bo'lmasa tugmalar pastki blokka olib boradi)
  var c = String(keep.utm_content || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64 - FLOW.length - 2);
  if (C.BOT) setLinks('https://t.me/' + C.BOT + '?start=' + FLOW + (c ? '__' + c : ''));
  else document.documentElement.classList.add('nobot');

  // 2) Fon rejimida ref
  var ref = null;
  if (C.BOT && C.TRACK) setTimeout(function () {
    fetch(C.TRACK, { method: 'POST', body: body({ mode: 'view' }), headers: { 'content-type': 'text/plain' } })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ref) { ref = j.ref; setLinks('https://t.me/' + (j.bot || C.BOT) + '?start=' + j.ref); } })
      .catch(function () {});
  }, 300);

  // 3) Bosishlar
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-tg]');
    if (a) {
      if (!C.BOT) return;
      var cid = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      track(['track', 'Contact'], { content_name: 'Telegram' }, { eventID: cid });
      beacon(C.TRACK, ref ? JSON.stringify({ mode: 'click', ref: ref, cid: cid, fbp: cookie('_fbp'), fbc: cookie('_fbc') }) : body({ cid: cid }));
      return;
    }
    if (e.target.closest('a[href^="tel:"]')) {
      track(['trackCustom', 'CallClick']);
      beacon(C.CALL, JSON.stringify(Object.assign({}, keep, { fbp: cookie('_fbp'), page: location.pathname })));
    }
  });

  var y = document.getElementById('y'); if (y) y.textContent = new Date().getFullYear();
})();
