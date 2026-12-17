/* =====================================================================
   SHILPI ❤ HARSHIT — extras
   1. Reliable sending to the Google Sheet (timeout + offline outbox + retry)
   2. Real Shri Ganesh idol with glow, rays and sparkles
   3. Marigold toran across the top of the hero
   4. Diyas that light up in the finale
   5. Personalised invite:  ...?to=Sharma Ji & Family
   6. Invite link maker for the family:  ...?make=1
   ===================================================================== */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var lang = function () { return document.documentElement.lang === 'hi' ? 'hi' : 'en'; };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var assetBase = (function () {
    var s = document.querySelector('script[src*="extras.js"]');
    return s ? s.src.replace(/extras\.js.*$/, '') : 'assets/';
  })();
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

  /* ---------------- 1. Sending to the Google Sheet ---------------- */
  var OUTBOX = 'sh-outbox';
  function readBox() { try { return JSON.parse(localStorage.getItem(OUTBOX) || '[]'); } catch (e) { return []; } }
  function writeBox(b) { try { b.length ? localStorage.setItem(OUTBOX, JSON.stringify(b.slice(-20))) : localStorage.removeItem(OUTBOX); } catch (e) {} }

  function post(url, data) {
    var ctl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { ctl && ctl.abort(); }, 20000);
    // Apps Script does not send CORS headers, so the request is "no-cors":
    // we cannot read the reply, but a resolved fetch means it reached Google.
    return fetch(url, {
      method: 'POST', mode: 'no-cors', keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
      signal: ctl ? ctl.signal : undefined
    }).finally(function () { clearTimeout(timer); });
  }

  // Called by app.js for every travel form / blessing
  window.__send = function (url, data) {
    return post(url, data).catch(function (err) {
      // no internet: keep it and send automatically later
      var b = readBox(); b.push({ url: url, data: data }); writeBox(b);
      throw err;
    });
  };

  function flush() {
    var b = readBox(); if (!b.length || !navigator.onLine) return;
    writeBox([]);
    b.forEach(function (it) { post(it.url, it.data).catch(function () { var nb = readBox(); nb.push(it); writeBox(nb); }); });
  }
  addEventListener('online', flush);
  setTimeout(flush, 4000);

  // No sheet connected but a WhatsApp number is: guide the guest to WhatsApp
  window.__waOnly = function () {
    var p = $('#tDone p');
    if (p) p.innerHTML = '<span class="en">One last step: tap the green button to send these details to the family on WhatsApp.</span>' +
      '<span class="hi">बस एक कदम: नीचे हरा बटन दबाकर यह जानकारी WhatsApp पर परिवार को भेजें।</span>';
    var wa = $('#tWa'); if (wa) wa.animate && wa.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 900, iterations: 4 });
  };

  /* ---------------- 2. Shri Ganesh idol ---------------- */
  window.__ganesh = function (host) {
    var svg = host.querySelector('svg');
    var g = document.createElement('div');
    g.className = 'gx';
    var sparks = '';
    for (var i = 0; i < 9; i++) {
      var a = (i / 9) * Math.PI * 2, r = 38 + (i % 3) * 6;
      sparks += '<i class="gx-spark" style="left:' + (50 + Math.cos(a) * r).toFixed(1) + '%;top:' + (44 + Math.sin(a) * r).toFixed(1) +
        '%;animation-delay:' + (-i * 0.4).toFixed(1) + 's"></i>';
    }
    g.innerHTML = '<i class="gx-rays"></i><i class="gx-aura"></i><i class="gx-ring"></i>' + sparks +
      '<img class="gx-img" alt="Shri Ganesh" decoding="async" src="' + assetBase + 'ganesh.webp">';
    var img = g.querySelector('img');
    img.onerror = function () { g.remove(); if (svg) svg.style.display = ''; };
    if (svg) svg.style.display = 'none';
    host.appendChild(g);
  };

  /* ---------------- 3. Marigold toran ---------------- */
  function buildToran() {
    var hero = $('#hero'); if (!hero || $('.toran', hero)) return;
    var t = document.createElement('div'); t.className = 'toran'; t.setAttribute('aria-hidden', 'true');
    var W = hero.clientWidth || innerWidth, gap = W < 500 ? 40 : 54, n = Math.ceil(W / gap) + 1, html = '';
    for (var i = 0; i < n; i++) {
      var x = i * gap - gap / 2;
      html += '<div class="tr-swag' + (i % 2 ? ' y' : '') + '" style="left:' + x + 'px;width:' + gap + 'px"></div>';
      var len = 3 + ((i * 7) % 4) + (i % 2 ? 0 : 1), beads = '';
      for (var k = 0; k < len; k++) beads += '<i class="mg' + (k % 2 ? ' y' : '') + '"></i>' + (k === 1 && i % 3 === 0 ? '<i class="mg r"></i>' : '');
      beads += i % 2 ? '<i class="bell"></i>' : '<i class="lf"></i>';
      html += '<div class="tr-str" style="left:' + (x + gap / 2 - 7.5) + 'px;animation-duration:' + (3.8 + (i % 5) * 0.45) +
        's;animation-delay:' + (-(i % 7) * 0.6) + 's;transition-delay:' + (0.6 + i * 0.05) + 's">' + beads + '</div>';
    }
    t.innerHTML = html;
    hero.appendChild(t);
  }

  /* ---------------- 4. Diyas in the finale ---------------- */
  function buildDiyas() {
    var fin = $('#finale'); if (!fin || $('.diyas', fin)) return;
    var d = document.createElement('div'); d.className = 'diyas'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = new Array(6).join('<div class="diya"><i class="glow"></i><i class="flame"></i><i class="bowl"></i></div>');
    fin.insertBefore(d, $('.with', fin));
    if ('IntersectionObserver' in window && !reduce) {
      new IntersectionObserver(function (es, o) {
        es.forEach(function (e) { if (e.isIntersecting) { d.classList.add('lit'); o.disconnect(); } });
      }, { threshold: 0.4 }).observe(d);
    } else d.classList.add('lit');
  }

  /* ---------------- 5. Personalised guest name ---------------- */
  var q = new URLSearchParams(location.search);
  var guest = (q.get('to') || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  function personalise() {
    if (!guest) return;
    var g = esc(guest);
    var top = document.createElement('div'); top.className = 'guest-to';
    top.innerHTML = '<span class="en">Dear <b>' + g + '</b>, you are invited</span><span class="hi">आदरणीय <b>' + g + '</b>, आप सादर आमंत्रित हैं</span>';
    var ib = $('.intro-bottom'); if (ib) ib.insertBefore(top, ib.firstChild);
    var fin = document.createElement('div'); fin.className = 'guest-fin gold';
    fin.innerHTML = '<span class="en">With love, for<b>' + g + '</b></span><span class="hi">सप्रेम, आपके लिए<b>' + g + '</b></span>';
    var w = $('#finale .with'); if (w) w.parentNode.insertBefore(fin, w);
    ['#tName', '#bName'].forEach(function (s) { var el = $(s); if (el && !el.value) el.value = guest; });
    document.title = guest + ' · ' + document.title;
  }

  /* ---------------- 6. Invite link maker (?make=1) ---------------- */
  function linkMaker() {
    if (q.get('make') !== '1') return;
    var p = document.createElement('div'); p.className = 'lm-panel';
    p.innerHTML = '<button class="lm-x" aria-label="Close">×</button><h4>PERSONAL INVITE LINK</h4>' +
      '<input id="lmName" placeholder="Guest name, e.g. Sharma Ji &amp; Family">' +
      '<div class="lm-row"><button id="lmHi">WhatsApp (हिंदी)</button><button id="lmEn" class="alt">WhatsApp (English)</button><button id="lmCopy" class="alt">Copy link</button></div>' +
      '<div class="lm-out" id="lmOut"></div>';
    document.body.appendChild(p);
    var root = location.origin + location.pathname.replace(/hindi\/?(index\.html)?$/, '').replace(/index\.html$/, '');
    function link(hi) { var n = $('#lmName').value.trim(); return root + (hi ? 'hindi/' : '') + (n ? '?to=' + encodeURIComponent(n) : ''); }
    function msg(hi) {
      var n = $('#lmName').value.trim();
      return hi ? '🙏 ' + (n ? 'आदरणीय ' + n + ',\n' : '') + 'शिल्पी ❤ हर्षित के शुभ विवाह (28–30 जनवरी 2027) में आप सादर आमंत्रित हैं।\nनिमंत्रण देखें: ' + link(true)
        : '🙏 ' + (n ? 'Dear ' + n + ',\n' : '') + 'You are warmly invited to the wedding of Shilpi & Harshit (28–30 January 2027).\nOpen the invite: ' + link(false);
    }
    function upd() { $('#lmOut').textContent = link(true); }
    $('#lmName').addEventListener('input', upd); upd();
    $('#lmHi').onclick = function () { open('https://wa.me/?text=' + encodeURIComponent(msg(true)), '_blank'); };
    $('#lmEn').onclick = function () { open('https://wa.me/?text=' + encodeURIComponent(msg(false)), '_blank'); };
    $('#lmCopy').onclick = function () {
      var b = this; (navigator.clipboard ? navigator.clipboard.writeText(link(true)) : Promise.reject()).then(function () { b.textContent = 'Copied ✓'; setTimeout(function () { b.textContent = 'Copy link'; }, 1500); }, function () {});
    };
    $('.lm-x', p).onclick = function () { p.remove(); };
  }

  function init() { buildToran(); buildDiyas(); personalise(); linkMaker(); }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
