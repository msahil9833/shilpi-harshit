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
      '<div class="lm-row"><button id="lmEn">WhatsApp (English)</button><button id="lmHi" class="alt">WhatsApp (हिंदी)</button><button id="lmCopy" class="alt">Copy link</button></div>' +
      '<div class="lm-out" id="lmOut"></div>';
    document.body.appendChild(p);
    var root = location.origin + location.pathname.replace(/hindi\/?(index\.html)?$/, '').replace(/index\.html$/, '');
    function link(hi) { var n = $('#lmName').value.trim(); return root + (hi ? 'hindi/' : '') + (n ? '?to=' + encodeURIComponent(n) : ''); }
    function msg(hi) {
      var n = $('#lmName').value.trim();
      return hi ? '🙏 ' + (n ? 'आदरणीय ' + n + ',\n' : '') + 'शिल्पी ❤ हर्षित के शुभ विवाह (28–30 जनवरी 2027) में आप सादर आमंत्रित हैं।\nनिमंत्रण देखें: ' + link(true)
        : '🙏 ' + (n ? 'Dear ' + n + ',\n' : '') + 'You are warmly invited to the wedding of Shilpi & Harshit (28–30 January 2027).\nOpen the invite: ' + link(false);
    }
    function upd() { $('#lmOut').textContent = link(false); }
    $('#lmName').addEventListener('input', upd); upd();
    $('#lmHi').onclick = function () { open('https://wa.me/?text=' + encodeURIComponent(msg(true)), '_blank'); };
    $('#lmEn').onclick = function () { open('https://wa.me/?text=' + encodeURIComponent(msg(false)), '_blank'); };
    $('#lmCopy').onclick = function () {
      var b = this; (navigator.clipboard ? navigator.clipboard.writeText(link(false)) : Promise.reject()).then(function () { b.textContent = 'Copied ✓'; setTimeout(function () { b.textContent = 'Copy link'; }, 1500); }, function () {});
    };
    $('.lm-x', p).onclick = function () { p.remove(); };
  }

  function init() { buildToran(); buildDiyas(); personalise(); linkMaker(); }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();

/* =====================================================================
   V2 — wedding tent · colour per function · moving gallery · hand-made art · easy form
   ===================================================================== */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var CFG = window.INVITE || {};
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var base = (function () { var s = document.querySelector('script[src*="extras.js"]'); return s ? s.src.replace(/extras\.js.*$/, '') : 'assets/'; })();
  var bi = function (en, hi) { return '<span class="en">' + en + '</span><span class="hi">' + hi + '</span>'; };

  /* ---------- reveal on scroll (adds .in) ---------- */
  var rio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } });
  }, { threshold: 0.35 }) : null;
  function reveal(el) { rio && !reduce ? rio.observe(el) : el.classList.add('in'); }

  /* ---------- 1. colour of each function / section ---------- */
  var EVENTS = ['haldi', 'bhajan', 'mayra', 'sangeet', 'carnival', 'baraat'];
  var current = 'hero', inEvents = false;
  function setFn(k) { if (document.body.dataset.fn !== k) document.body.dataset.fn = k; }
  function activePoster() { var on = $$('#hcount i').findIndex(function (i) { return i.classList.contains('on'); }); return EVENTS[on < 0 ? 0 : on]; }
  function palette() {
    document.body.dataset.fn = 'hero';
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        current = e.target.id; inEvents = current === 'events';
        setFn(inEvents ? activePoster() : current);
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    $$('main > section[id]').forEach(function (s) { io.observe(s); });
    var hc = $('#hcount');
    if (hc) new MutationObserver(function () { if (inEvents) setFn(activePoster()); }).observe(hc, { subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- 2. wedding tent ---------- */
  function tent() {
    var w = document.createElement('div'); w.id = 'fnwash'; w.setAttribute('aria-hidden', 'true');
    var t = document.createElement('div'); t.id = 'tent'; t.setAttribute('aria-hidden', 'true');
    var hangs = '';
    [4, 13, 87, 96].forEach(function (x, i) {
      var beads = ''; for (var k = 0; k < 7 + (i % 2) * 3; k++) beads += '<i></i>';
      hangs += '<div class="hang" style="left:' + x + '%;animation-delay:' + (-i * 1.3) + 's">' + beads + '</div>';
    });
    t.innerHTML = '<div class="drape l"></div><div class="drape r"></div><i class="tie l"></i><i class="tie r"></i>' + hangs +
      '<div class="valance"></div><div class="trim"></div><div class="lights b"></div><div class="lights"></div>';
    var sky = $('#sky');
    sky.parentNode.insertBefore(w, sky.nextSibling);
    document.body.appendChild(t);
  }

  /* ---------- 3. gallery: hand-drawn placeholders, swapped for real photos ---------- */
  var S = 'fill="none" stroke="#7A1424" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  var ART = [
    ['#FFE9A8', 'Haldi smiles', 'हल्दी की मुस्कान', '<circle cx="60" cy="52" r="18" ' + S + '/><path d="M42 50q18 34 36 0M50 46h.1M70 46h.1M60 92c-22 0-30 22-30 40h60c0-18-8-40-30-40z" ' + S + '/><path d="M20 30l6 6M100 30l-6 6M60 14v8" stroke="#E8A50C" stroke-width="3" stroke-linecap="round"/>'],
    ['#DCEFC4', 'Mehndi hands', 'मेहंदी वाले हाथ', '<path d="M44 140V78c0-6 10-6 10 0V40c0-7 10-7 10 0v34-40c0-7 10-7 10 0v42-30c0-7 10-7 10 0v52l8-14c4-6 12-2 9 5L84 140z" ' + S + '/><circle cx="66" cy="104" r="9" ' + S + '/><circle cx="66" cy="104" r="3" fill="#7A1424"/><path d="M52 124q14 8 28 0M59 50h1M69 46h1M79 52h1" ' + S + '/>'],
    ['#F7D0E0', 'Dhol nights', 'ढोल की रातें', '<ellipse cx="38" cy="78" rx="12" ry="30" ' + S + '/><ellipse cx="86" cy="78" rx="12" ry="30" ' + S + '/><path d="M38 48h48M38 108h48M44 52l36 52M80 52l-36 52" ' + S + '/><path d="M18 30l16 16M106 30l-16 16" stroke="#C2185B" stroke-width="3" stroke-linecap="round"/>'],
    ['#FBE3C4', 'The mandap', 'मंडप', '<path d="M22 132V62M98 132V62M14 62h92M22 62q38-46 76 0M60 16v8" ' + S + '/><circle cx="60" cy="28" r="4" ' + S + '/><path d="M36 62v14M52 62v18M68 62v18M84 62v14" stroke="#F29A1F" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/><path d="M48 132q12-20 24 0" ' + S + '/>'],
    ['#FCD5DC', 'Varmala', 'वरमाला', '<circle cx="44" cy="44" r="12" ' + S + '/><circle cx="78" cy="44" r="12" ' + S + '/><path d="M28 132c0-34 8-60 16-60s16 26 16 60M62 132c0-34 8-60 16-60s16 26 16 60" ' + S + '/><path d="M34 70q10 16 20 0M68 70q10 16 20 0" stroke="#F29A1F" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 5"/><path d="M61 28c-3-6-10-4-8 2 2 5 8 8 8 8s6-3 8-8c2-6-5-8-8-2z" fill="#C21E3A"/>'],
    ['#E6DAFB', 'Royal baraat', 'शाही बारात', '<path d="M24 120V84q0-26 30-26h22q20 0 22 20l6 22M30 120v-16M50 120v-16M76 120v-16M96 120v-16M98 78q14 4 8 26" ' + S + '/><path d="M40 58q4-20 22-22 16 2 20 22" ' + S + '/><circle cx="62" cy="28" r="5" ' + S + '/><path d="M36 84h56" stroke="#D9A84E" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 6"/>'],
    ['#FFE0B8', 'Diya glow', 'दीये की रोशनी', '<path d="M28 98q32 26 64 0z" ' + S + '/><path d="M60 92c-10-12-4-26 0-38 4 12 10 26 0 38z" fill="#FFB020" stroke="#C2410C" stroke-width="1.6"/><circle cx="60" cy="74" r="28" fill="#FFD27A" opacity=".25"/><path d="M40 118h40" ' + S + '/>'],
    ['#FFE3EC', 'Lotus blessings', 'कमल आशीर्वाद', '<path d="M60 112c-14-14-14-40 0-58 14 18 14 44 0 58zM60 112c-24-2-38-22-36-44 18 4 30 22 36 44zM60 112c24-2 38-22 36-44-18 4-30 22-36 44z" ' + S + '/><path d="M30 122q30 12 60 0" ' + S + '/>']
  ];
  function artCard(a, i) {
    return { html: '<svg viewBox="0 0 120 150" style="background:' + a[0] + '">' + a[3] + '</svg>', en: a[1], hi: a[2] };
  }
  function photoCard(src, i) {
    var caps = [['Forever', 'सदा के लिए'], ['Us', 'हम'], ['Together', 'साथ-साथ'], ['Smiles', 'मुस्कान'], ['Love', 'प्रेम'], ['Family', 'परिवार'], ['Moments', 'पल'], ['Blessed', 'आशीर्वाद']][i % 8];
    return { html: '<img src="' + src + '" alt="" loading="lazy" decoding="async">', en: caps[0], hi: caps[1], photo: true };
  }
  function pcHTML(c, rot) {
    return '<figure class="pc" style="--r:' + (rot || 0) + 'deg"><div class="ph">' + c.html + '</div><figcaption class="cap">' + bi(c.en, c.hi) + '</figcaption></figure>';
  }
  function findPhotos(cb) {
    if (Array.isArray(CFG.gallery) && CFG.gallery.length) return cb(CFG.gallery.map(function (f) { return /^(https?:|\/)/.test(f) ? f : base + 'gallery/' + f; }));
    var found = [];
    (function next(i) {
      if (i > 40) return cb(found);
      var im = new Image();
      im.onload = function () { found.push(im.src); next(i + 1); };
      im.onerror = function () { cb(found); };
      im.src = base + 'gallery/' + i + '.jpg';
    })(1);
  }
  function renderGallery(cards) {
    // background columns
    var bg = $('#bggal');
    if (!bg) { bg = document.createElement('div'); bg.id = 'bggal'; bg.setAttribute('aria-hidden', 'true'); $('#fnwash').after(bg); }
    var cols = innerWidth < 700 ? 2 : 4, html = '';
    for (var c = 0; c < cols; c++) {
      var col = '';
      for (var k = 0; k < 6; k++) col += pcHTML(cards[(c * 3 + k) % cards.length], ((c + k) % 2 ? 4 : -4));
      html += '<div class="col' + (c % 2 ? ' d' : '') + '" style="animation-delay:' + (-c * 17) + 's">' + col + col + '</div>';
    }
    bg.innerHTML = html;
    // moments marquee
    ['.mq-row.r1 .mq-track', '.mq-row.r2 .mq-track'].forEach(function (sel, r) {
      var tr = $(sel); if (!tr) return;
      var row = ''; for (var k = 0; k < Math.max(6, cards.length); k++) row += pcHTML(cards[(k + r * 3) % cards.length]);
      tr.innerHTML = row + row;
    });
    var note = $('.mq-note'); if (note) note.hidden = cards.some(function (c) { return c.photo; });
  }
  function moments() {
    var fam = $('#families'); if (!fam || $('#moments')) return;
    var s = document.createElement('section'); s.id = 'moments';
    s.innerHTML = '<div class="chap"><h2 class="gold split">' + bi('Our Moments', 'हमारे पल') + '</h2><p>' +
      bi('A few memories before the big day. Tap any photo.', 'शुभ दिन से पहले की कुछ यादें। किसी भी फ़ोटो को छूकर देखें।') + '</p></div>' +
      '<div class="mq"><div class="mq-row r1"><div class="mq-track"></div></div><div class="mq-row r2"><div class="mq-track"></div></div></div>' +
      '<p class="mq-note">' + bi('Photos coming soon ✦', 'तस्वीरें जल्द ही ✦') + '</p>';
    fam.after(s);
    s.addEventListener('click', function (e) {
      var pc = e.target.closest('.pc'); if (!pc) return;
      var lb = document.createElement('div'); lb.className = 'lbx'; lb.innerHTML = pc.outerHTML;
      lb.onclick = function () { lb.classList.remove('on'); setTimeout(function () { lb.remove(); }, 350); };
      document.body.appendChild(lb); requestAnimationFrame(function () { lb.classList.add('on'); });
    });
  }

  /* ---------- 4. hand-made touches: kicker, scrawl underline, doodles, highlighter ---------- */
  var KICK = {
    families: ['THE BRIDE &amp; THE GROOM', 'वर एवं वधू'], moments: ['A LITTLE ALBUM', 'छोटा सा एल्बम'], events: ['SAVE THE DATES', 'तिथियाँ नोट करें'],
    countdown: ['THE BIG DAY', 'शुभ दिन'], venue: ['WHERE TO COME', 'कहाँ आना है'], travel: ['HELP US WELCOME YOU', 'आपके स्वागत की तैयारी'],
    blessings: ['YOUR WISHES', 'आपकी शुभकामनाएँ'], stars: ['DESTINY', 'भाग्य']
  };
  var DOOD = [
    '<path d="M40 70c-22 0-30-26-14-40 16-14 40-4 38 18-2 14-16 18-22 8-5-8 4-16 10-10"/><path d="M58 22c6-10 18-12 24-4"/>',          // paisley
    '<path d="M50 80c-10-10-10-30 0-44 10 14 10 34 0 44zM50 80c-18-2-28-16-26-32 14 2 22 16 26 32zM50 80c18-2 28-16 26-32-14 2-22 16-26 32z"/>', // lotus
    '<path d="M30 80h40M34 80c-6-14 0-30 16-30s22 16 16 30M42 50c-2-8 4-14 8-14s10 6 8 14M50 36c-6-10 0-18 0-18s6 8 0 18"/>',     // kalash
    '<path d="M50 78S20 60 20 40c0-12 14-18 30-4 16-14 30-8 30 4 0 20-30 38-30 38z"/>',                                          // heart
    '<circle cx="50" cy="50" r="22"/><path d="M50 14v10M50 76v10M14 50h10M76 50h10M25 25l7 7M68 68l7 7M75 25l-7 7M32 68l-7 7"/>' // sun
  ];
  function handmade() {
    $$('main .chap').forEach(function (c, i) {
      var sec = c.closest('section'), id = sec && sec.id, h2 = $('h2', c); if (!h2) return;
      if (KICK[id]) { var k = document.createElement('span'); k.className = 'kick'; k.innerHTML = bi(KICK[id][0], KICK[id][1]); c.insertBefore(k, h2); }
      var sc = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      sc.setAttribute('class', 'scrawl'); sc.setAttribute('viewBox', '0 0 260 22'); sc.setAttribute('aria-hidden', 'true');
      var wob = 'M6 14 C 50 ' + (6 + i % 3 * 2) + ', 90 20, 130 12 S 210 6, 254 13';
      sc.innerHTML = '<path d="' + wob + '"/><path d="M40 18 C 100 14, 160 20, 220 16" style="stroke-width:1.4;opacity:.6"/>';
      h2.after(sc); reveal(sc);
      if (id && id !== 'events') ['l', 'r'].forEach(function (side, j) {
        var d = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        d.setAttribute('class', 'doodle ' + side); d.setAttribute('viewBox', '0 0 100 100'); d.setAttribute('aria-hidden', 'true');
        d.innerHTML = DOOD[(i * 2 + j) % DOOD.length];
        c.appendChild(d); reveal(d);
      });
    });
    ['.h-date', '.vcard .when', '.finale .dates', '.cd-note', '.card .dm', '.h-venue'].forEach(function (s) { $$(s).forEach(function (el) { el.classList.add('hl'); reveal(el); }); });
    var ev = $('#events .chap h2');
    if (ev) { var b = document.createElement('div'); b.className = 'badge'; b.innerHTML = bi('✦ 6 FUNCTIONS · 3 DAYS · 1 VENUE ✦', '✦ 6 कार्यक्रम · 3 दिन · 1 स्थान ✦'); $('#events .chap p').after(b); }
    var vc = $('.vcard .sub');
    if (vc) { var b2 = document.createElement('div'); b2.className = 'badge'; b2.innerHTML = bi('ALL FUNCTIONS HERE', 'सभी कार्यक्रम यहीं'); vc.after(b2); }
    // event posters: highlight the time once the poster is built
    var mo = new MutationObserver(function () { $$('.poster .p-time').forEach(function (el) { if (!el.classList.contains('hl')) { el.classList.add('hl', 'in'); } }); });
    var ht = $('#htrack'); if (ht) mo.observe(ht, { childList: true });
  }

  /* ---------- 5. easy form: only the name is needed ---------- */
  function easyForm() {
    var f = $('#travelForm'); if (!f) return;
    var h = document.createElement('div'); h.className = 'f-hint';
    h.innerHTML = '<span class="ico">✍️</span><div>' + bi('<b>Only your name is needed.</b> Fill in whatever you know today and send. You can come back and add the rest later from this same phone.',
      '<b>सिर्फ़ नाम ज़रूरी है।</b> जो जानकारी अभी पता है वह भरकर भेज दें। बाकी बाद में इसी फ़ोन से जोड़ सकते हैं।') + '</div>';
    f.insertBefore(h, f.firstChild);
    $$('label', f).forEach(function (l) {
      var r = $('.req', l); if (!r) return;
      if (l.getAttribute('for') === 'tName') return;
      r.outerHTML = '<span class="req-opt">' + bi('(optional)', '(वैकल्पिक)') + '</span>';
    });
    var ok = $('#tDone p'); if (ok) ok.insertAdjacentHTML('afterend', '<p class="req-opt" style="display:block;margin:6px 0 0">' +
      bi('Plans changed or have more details? Tap “Change my details” any time.', 'योजना बदली या और जानकारी है? कभी भी “जानकारी बदलें” दबाएँ।') + '</p>');
  }
  // one id per phone so a guest who sends the form again updates the same row
  var send0 = window.__send;
  if (send0) window.__send = function (url, data) {
    if (data && data.type === 'travel') {
      var sid; try { sid = localStorage.getItem('sh-sid'); if (!sid) { sid = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); localStorage.setItem('sh-sid', sid); } } catch (e) {}
      data.sid = sid || '';
    }
    return send0(url, data);
  };

  function init() {
    try { tent(); } catch (e) { console.warn(e); }
    try { moments(); } catch (e) { console.warn(e); }
    try { renderGallery(ART.map(artCard)); findPhotos(function (list) { if (list.length) renderGallery(list.map(photoCard)); }); } catch (e) { console.warn(e); }
    try { handmade(); } catch (e) { console.warn(e); }
    try { easyForm(); } catch (e) { console.warn(e); }
    try { palette(); } catch (e) { console.warn(e); }
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
