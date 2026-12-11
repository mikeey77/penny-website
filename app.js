(function () {
  'use strict';
  var DL = 'https://github.com/mikeey77/penny-releases/releases/latest/download/Penny-Setup.exe';
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }
  function eur(n, dec) { return n.toLocaleString('en-US', { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 }); }

  /* download links */
  document.querySelectorAll('a.dl').forEach(function (a) { a.href = DL; });

  /* scroll progress + sticky nav */
  var prog = $('progress'), nav = $('nav');
  function onScroll() {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    prog.style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')';
    nav.classList.toggle('stuck', h.scrollTop > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* reveal on scroll + count-ups */
  function countUp(el) {
    var to = +el.dataset.count, t0 = null;
    if (reduce) { el.textContent = eur(to); return; }
    function f(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1400); el.textContent = eur(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: .15 }) : null;
  document.querySelectorAll('.rv, .steps, .safe').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });
  if (!io) document.querySelectorAll('[data-count]').forEach(countUp);

  /* hero: transactions */
  var cats = { Groceries: ['#EAF4EF', '#075C3E'], Takeaway: ['#FDF1D6', '#6B4A05'], Income: ['#E8EEFB', '#1E3A8A'], Subscriptions: ['#ECEAF6', '#4C3D8F'], Transport: ['#F1EFEA', '#474C55'], Rent: ['#FBEAEA', '#8F1D1D'] };
  var txRaw = [['Albert Heijn', 'Groceries', '−€42.18'], ['Salary', 'Income', '+€1,860.00'], ['Thuisbezorgd', 'Takeaway', '−€23.40'], ['Spotify', 'Subscriptions', '−€11.99'], ['NS train', 'Transport', '−€8.60'], ['Rent', 'Rent', '−€725.00']];
  $('txList').innerHTML = txRaw.map(function (t, i) {
    var c = cats[t[1]];
    return '<div class="tx" style="animation-delay:' + (0.7 + i * .16) + 's"><span class="n">' + esc(t[0]) + '</span><span class="chip" style="background:' + c[0] + ';color:' + c[1] + ';animation-delay:' + (1 + i * .16) + 's">' + t[1] + '</span><span class="a" style="color:' + (t[2][0] === '+' ? 'var(--green)' : 'var(--ink)') + '">' + t[2] + '</span></div>';
  }).join('');

  /* hero: tilt */
  var stage = $('stage'), win = $('window');
  if (!reduce && window.matchMedia('(pointer:fine)').matches) {
    stage.addEventListener('mousemove', function (e) {
      var r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      win.style.transform = 'rotateY(' + (x * 6) + 'deg) rotateX(' + (-y * 5) + 'deg) translateZ(0)';
    });
    stage.addEventListener('mouseleave', function () { win.style.transform = ''; });
  }

  /* hero: toasts + quips */
  var toasts = [['Salary in!', '+€1,860'], ['Spotify renews in', '3 days'], ['You\'re under budget by', '€112'], ['Japan pot', '66% full'], ['No-spend streak', '6 days']];
  var quips = ['Third takeaway this week. No judgement. Okay, a little judgement.', 'Rent is paid. You may now breathe.', 'You spent €0 yesterday. I\'m so proud I could cry. Coins can\'t cry.', 'That gym membership is lonely. Visit it.'];
  var ti = 0;
  function toast() {
    var box = $('toasts'); var t = toasts[ti % toasts.length];
    var el = document.createElement('div'); el.className = 'toast';
    el.innerHTML = '<svg width="24" height="24" aria-hidden="true"><use href="#coin"/></svg><span>' + esc(t[0]) + ' <b>' + esc(t[1]) + '</b></span>';
    box.appendChild(el); setTimeout(function () { el.remove(); }, 4300);
    $('quip').textContent = quips[ti % quips.length]; ti++;
  }
  if (!reduce) { setTimeout(toast, 2200); setInterval(toast, 4600); }

  /* FILM */
  var scenes = [].slice.call(document.querySelectorAll('#screen .scene'));
  var DUR = [5000, 4500, 4500, 5000, 6500, 4500], TOTAL = DUR.reduce(function (a, b) { return a + b; }, 0);
  var names = ['Import', 'Sort', 'Pots', 'Forecast', 'Chat', 'Penny'];
  var chapBox = $('chapters');
  names.forEach(function (n, i) {
    var b = document.createElement('button'); b.className = 'chap'; b.setAttribute('aria-label', 'Jump to ' + n);
    b.innerHTML = '<span class="bar"><i></i></span><span class="t">' + n + '</span>';
    b.style.flex = DUR[i]; b.onclick = function (e) { e.stopPropagation(); seek(start(i)); play(); };
    chapBox.appendChild(b);
  });
  var chaps = [].slice.call(chapBox.children);
  function start(i) { var s = 0; for (var k = 0; k < i; k++) s += DUR[k]; return s; }
  var pos = 0, playing = false, last = 0, cur = -1, raf = 0, filmBox = $('filmBox');
  function show(i) {
    if (i === cur) return; cur = i;
    scenes.forEach(function (s, k) { s.classList.remove('on'); if (k === i) { void s.offsetWidth; s.classList.add('on'); } });
    var cap = scenes[i].dataset.cap || '';
    $('capNum').textContent = cap ? ('0' + (i + 1)) : '';
    $('capTxt').innerHTML = cap ? '<span>' + esc(cap) + '</span>' : '';
  }
  function fmt(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function render() {
    var i = 0, acc = 0; while (i < DUR.length - 1 && pos >= acc + DUR[i]) { acc += DUR[i]; i++; }
    show(i);
    chaps.forEach(function (c, k) {
      var s = start(k), f = Math.max(0, Math.min(1, (pos - s) / DUR[k]));
      c.querySelector('i').style.width = (f * 100) + '%'; c.classList.toggle('on', k === i);
    });
    $('tc').textContent = fmt(pos) + ' / ' + fmt(TOTAL);
  }
  function tick(t) {
    if (!playing) return;
    pos += Math.min(100, t - last); last = t;
    if (pos >= TOTAL) { pos = TOTAL - 1; render(); pause(); return; }
    render(); raf = requestAnimationFrame(tick);
  }
  function setBtn() { $('pp').innerHTML = '<svg width="20" height="20" aria-hidden="true"><use href="#' + (playing ? 'pause' : 'play') + '"/></svg>'; $('pp').setAttribute('aria-label', playing ? 'Pause' : 'Play'); filmBox.classList.toggle('playing', playing); }
  function play() { if (playing) return; if (pos >= TOTAL - 1) { pos = 0; cur = -1; } playing = true; last = performance.now(); setBtn(); raf = requestAnimationFrame(tick); }
  function pause() { playing = false; cancelAnimationFrame(raf); setBtn(); }
  function seek(ms) { pos = ms; cur = -1; render(); }
  $('pp').onclick = function () { autoPaused = false; playing ? pause() : play(); };
  $('bigplay').onclick = function (e) { e.stopPropagation(); play(); };
  $('screen').onclick = function () { autoPaused = false; playing ? pause() : play(); };
  render();
  var autoplayed = false, autoPaused = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && e.intersectionRatio > .5 && !autoplayed && !reduce) { autoplayed = true; play(); }
        if (!e.isIntersecting && playing) { pause(); autoPaused = true; }
        if (e.isIntersecting && e.intersectionRatio > .5 && autoPaused && !reduce) { autoPaused = false; play(); }
      });
    }, { threshold: [0, .5] }).observe($('screen'));
  }

  /* pots */
  var pots = [['Japan trip', 1640, 2500, 'by June'], ['Emergency fund', 2900, 3000, ''], ['New laptop', 456, 1200, 'by September']];
  var potStart = pots.map(function (p) { return p[1]; });
  function drawPots() {
    $('pots').innerHTML = pots.map(function (p) {
      var pc = Math.min(100, p[1] / p[2] * 100), done = p[1] >= p[2];
      return '<div class="potrow"><div class="top"><b>' + esc(p[0]) + '</b><span>€' + eur(p[1]) + ' / €' + eur(p[2]) + '</span></div><div class="track"><i style="width:' + pc + '%;background:' + (done ? 'var(--gold)' : 'var(--green)') + '"></i></div><small>' + (done ? 'Goal reached. Treat yourself (responsibly).' : ('€' + eur(Math.ceil((p[2] - p[1]) / 6)) + '/month to make it ' + (p[3] || 'in 6 months'))) + '</small></div>';
    }).join('');
  }
  drawPots();
  document.querySelectorAll('[data-add]').forEach(function (b) { b.onclick = function () { var p = pots[+b.dataset.add]; p[1] = Math.min(p[2], p[1] + 50); drawPots(); }; });
  $('potReset').onclick = function () { pots.forEach(function (p, i) { p[1] = potStart[i]; }); drawPots(); };

  /* subscriptions */
  var subs = [['Spotify', 11.99, 'renews in 3 days'], ['Gym', 29, 'visited 2× this month'], ['Streaming #3', 13.99, 'last watched in August'], ['That app you tried once', 4.99, 'opened 0 times'], ['Cloud storage', 2.99, 'using 4% of it']];
  var cut = {};
  var savedShown = 0;
  function animateSaved(to) {
    var from = savedShown, t0 = null;
    function f(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 600); savedShown = from + (to - from) * p; $('savedNum').textContent = eur(savedShown, 0); if (p < 1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }
  function drawSubs() {
    $('subs').innerHTML = subs.map(function (s, i) {
      return '<div class="sub-row' + (cut[i] ? ' cut' : '') + '"><span class="n">' + esc(s[0]) + '<br><small style="color:var(--mute);font-size:12px;text-decoration:none">' + esc(s[2]) + '</small></span><span class="p">€' + s[1].toFixed(2) + '</span><button class="x" data-i="' + i + '" aria-pressed="' + !!cut[i] + '">' + (cut[i] ? 'Undo' : 'Cancel') + '</button></div>';
    }).join('');
    var y = 0; subs.forEach(function (s, i) { if (cut[i]) y += s[1] * 12; }); animateSaved(y);
  }
  $('subs').addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (!b) return; var i = +b.dataset.i; cut[i] = !cut[i]; drawSubs(); });
  drawSubs();

  /* investments */
  var inv = [['World ETF', 3120, 4.1], ['Bitcoin', 860, -2.3], ['Pension', 5400, null], ['Savings account', 2150, null], ['Grandma\'s coin jar', 37, null]];
  function drawInv() {
    $('invest').innerHTML = inv.map(function (r) {
      var ch = r[2] == null ? '' : ' <span class="' + (r[2] >= 0 ? 'up' : 'down') + '">' + (r[2] >= 0 ? '+' : '−') + Math.abs(r[2]).toFixed(1) + '%</span>';
      return '<div class="li"><span>' + esc(r[0]) + '</span><span class="m">€' + eur(r[1]) + ch + '</span></div>';
    }).join('');
  }
  drawInv();
  if (!reduce) setInterval(function () { [0, 1].forEach(function (k) { var d = (Math.random() - .48) * (k ? 1.4 : .5); inv[k][2] = Math.round((inv[k][2] + d) * 10) / 10; inv[k][1] = Math.max(1, Math.round(inv[k][1] * (1 + d / 100))); }); drawInv(); }, 2600);

  /* calculator */
  var ids = ['cBal', 'cFix', 'cBuf', 'cDays'];
  function fill(el) { el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%'); }
  function calc() {
    var bal = +$('cBal').value, fix = +$('cFix').value, buf = +$('cBuf').value, days = +$('cDays').value;
    ids.forEach(function (id) { fill($(id)); });
    $('oBal').textContent = '€' + eur(bal); $('oFix').textContent = '€' + eur(fix); $('oBuf').textContent = '€' + eur(buf); $('oDays').textContent = days + (days === 1 ? ' day' : ' days');
    var free = bal - fix - buf, per = Math.max(0, free / days);
    $('perDay').textContent = eur(per, 2);
    $('perTotal').textContent = free > 0 ? '€' + eur(free) + ' free until payday' : 'Bills and buffer already eat your balance';
    var tot = Math.max(bal, fix + buf, 1);
    $('mFix').style.width = Math.min(100, fix / tot * 100) + '%';
    $('mBuf').style.width = Math.min(100 - Math.min(100, fix / tot * 100), buf / tot * 100) + '%';
    $('mFree').style.width = Math.max(0, free / tot * 100) + '%';
    var s;
    if (free < 0) s = 'Houston, we have a budget. You\'d dip into your buffer by €' + eur(-free) + '. Let\'s move a bill or skip a treat.';
    else if (per < 5) s = 'Instant-noodle era. Doable, but maybe don\'t look at concert tickets this week.';
    else if (per < 15) s = 'Tight but fine. One coffee a day, not three. I\'m watching. Lovingly.';
    else if (per < 35) s = 'Comfortable. Treat yourself, a little. A little!';
    else if (per < 80) s = 'Look at you. Maybe feed the savings pot before payday?';
    else s = 'Okay, money bags. Japan trip pot is right there. Just saying.';
    $('say').textContent = s;
  }
  ids.forEach(function (id) { $(id).addEventListener('input', calc); });
  calc();

  /* assistant phone */
  var convo = [['p', 'Weekly report: you spent €214. Groceries €96, takeaway €58. The takeaway number has been noted.']];
  var replies = {
    'how am I doing?': 'Honestly? Pretty good. €112 under budget, rent paid, and your Japan pot is 66% full. Keep the takeaways under control and we\'re golden.',
    'can I afford €85?': 'Yes. After rent on the 1st you still have €340. Want me to take it from your Fun pot?',
    'move €50 to Japan trip': 'Done. Japan trip: €1,690 of €2,500. Konnichiwa, future you.',
    'what did I spend on food?': 'This month: groceries €96, takeaway €58, coffee €19. The coffee is cheaper than therapy, so I\'ll allow it.',
    'any bills coming?': 'Spotify (€11.99) in 3 days and your phone bill (€18) on Friday. Both covered. Relax.'
  };
  var phBusy = false;
  function drawPh(typing) {
    $('phLog').innerHTML = convo.slice(-5).map(function (m) { return '<div class="bub ' + m[0] + '">' + esc(m[1]) + '</div>'; }).join('') + (typing ? '<div class="typing" aria-label="Penny is typing"><i></i><i></i><i></i></div>' : '');
  }
  Object.keys(replies).forEach(function (q) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = q;
    b.onclick = function () {
      if (phBusy) return; phBusy = true; convo.push(['u', q]); drawPh(true);
      setTimeout(function () { convo.push(['p', replies[q]]); phBusy = false; drawPh(false); }, 1000);
      var ph = document.querySelector('.phone-big'); if (ph.getBoundingClientRect().top < 0) ph.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    };
    $('cmds').appendChild(b);
  });
  drawPh(false);

  /* languages */
  var langs = [
    ['English', 'en', 'ltr', 'Hi! I\'m Penny. Let\'s sort out your money.'],
    ['Nederlands', 'nl', 'ltr', 'Hoi! Ik ben Penny. Zullen we je geld even op orde brengen?'],
    ['中文', 'zh', 'ltr', '你好！我是 Penny。我们来整理一下你的钱吧。'],
    ['हिन्दी', 'hi', 'ltr', 'नमस्ते! मैं Penny हूँ। चलिए आपके पैसों को व्यवस्थित करते हैं।'],
    ['Español', 'es', 'ltr', '¡Hola! Soy Penny. Vamos a ordenar tu dinero.'],
    ['Français', 'fr', 'ltr', 'Salut ! Je suis Penny. On met de l\'ordre dans ton argent ?'],
    ['العربية', 'ar', 'rtl', 'مرحبًا! أنا Penny. لنرتّب أموالك معًا.'],
    ['বাংলা', 'bn', 'ltr', 'হ্যালো! আমি Penny। চলুন আপনার টাকাপয়সা গুছিয়ে নিই।'],
    ['Português', 'pt', 'ltr', 'Olá! Eu sou a Penny. Vamos organizar o seu dinheiro.'],
    ['Русский', 'ru', 'ltr', 'Привет! Я Penny. Давай наведём порядок в твоих деньгах.'],
    ['اردو', 'ur', 'rtl', 'ہیلو! میں Penny ہوں۔ آئیے آپ کے پیسوں کو ترتیب دیں۔']
  ];
  var li = 0, langTimer = null;
  function setLang(i, user) {
    li = i; var L = langs[i], h = $('hello');
    h.lang = L[1]; h.dir = L[2]; h.innerHTML = '<span>' + esc(L[3]) + '</span>';
    [].forEach.call($('langs').children, function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); });
    if (user && langTimer) { clearInterval(langTimer); langTimer = null; }
  }
  langs.forEach(function (L, i) {
    var b = document.createElement('button'); b.className = 'lang'; b.type = 'button'; b.lang = L[1]; b.setAttribute('role', 'tab'); b.textContent = L[0];
    b.onclick = function () { setLang(i, true); }; $('langs').appendChild(b);
  });
  setLang(0);
  if (!reduce) langTimer = setInterval(function () { setLang((li + 1) % langs.length); }, 2400);

  /* vault scramble (illustration only) */
  var locked = true, HEX = '0123456789abcdef';
  function scramble(s) {
    var n = Math.max(48, Math.ceil(s.length * 1.6)), out = '';
    for (var i = 0; i < n; i++) { out += HEX[(Math.random() * 16) | 0]; if (i % 4 === 3) out += ' '; }
    return out;
  }
  function drawVault() {
    var v = $('vIn').value;
    $('cipher').textContent = locked ? scramble(v) : v;
    $('cipher').style.color = locked ? 'var(--mint)' : '#fff';
    $('vLock').textContent = locked ? 'Unlock with PIN' : 'Lock again';
  }
  $('vIn').addEventListener('input', function () { locked = true; drawVault(); });
  $('vLock').onclick = function () { locked = !locked; drawVault(); };
  drawVault();
  if (!reduce) setInterval(function () { if (locked && document.activeElement !== $('vLock')) drawVault(); }, 1200);

  /* perks */
  var perks = ['Bank link (PSD2) + CSV, CAMT.053, MT940', 'Unlimited pots and goals', 'Investments, crypto & pension', 'Receipts by photo, subscription trackers', 'Forecasts until payday', 'Telegram & WhatsApp assistant', 'One-click updates'];
  $('perks').innerHTML = perks.map(function (p) { return '<li><svg width="16" height="16" style="color:var(--mint);flex:none" aria-hidden="true"><use href="#check"/></svg>' + esc(p) + '</li>'; }).join('');

  /* FAQ */
  var faq = [
    ['Is my bank data safe?', 'It stays on your own computer in an AES-256 encrypted vault that opens with your PIN. Penny has no server storing your transactions.'],
    ['Which banks work?', 'Penny connects through a read-only PSD2 link. If your bank is not supported (yet), export a CSV, CAMT.053 or MT940 file from your banking app and drop it in. That works with practically any bank.'],
    ['Can Penny move my money?', 'No. The bank connection is read-only. When you tell the bot to "move €50 to Japan trip", that moves money between pots inside Penny, not at your bank.'],
    ['Is it really free?', 'Yes, during the beta. After launch Penny costs €29 once (normally €39). No subscription.'],
    ['Why does Windows show a warning?', 'The installer is new and not yet code-signed, so SmartScreen is careful. Click "More info", then "Run anyway".'],
    ['Does it work on Mac?', 'Not yet. Penny is a Windows app. You can open it from your phone, iPad or another computer through the browser while on the same wifi.'],
    ['Do I need Telegram or WhatsApp?', 'No, the bot is optional. Everything works in the app itself. The bot is handy if you want updates without opening anything.'],
    ['I forgot my PIN. Now what?', 'Penny stores your PIN nowhere, which is exactly what makes it safe. No PIN means no access, so pick one you remember.']
  ];
  var open = 0;
  function drawFaq() {
    $('faqList').innerHTML = faq.map(function (f, i) {
      return '<div class="qa' + (open === i ? ' open' : '') + '"><button data-i="' + i + '" aria-expanded="' + (open === i) + '">' + esc(f[0]) + '<span aria-hidden="true">+</span></button><div class="ans"><div><p>' + esc(f[1]) + '</p></div></div></div>';
    }).join('');
  }
  $('faqList').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return; var i = +b.dataset.i; open = open === i ? -1 : i;
    [].forEach.call($('faqList').children, function (q, k) { q.classList.toggle('open', k === open); q.querySelector('button').setAttribute('aria-expanded', k === open); });
  });
  drawFaq();

  /* local chatbot: keyword rules, no API */
  function answer(q) {
    var s = q.toLowerCase();
    var rules = [
      [/price|cost|how much|€|euro|\bpay\b|expensive|cheap/, "Right now I'm free: Penny is in beta, grab the installer with the Download button. Later it'll be €29 once at launch, normally €39. No subscription. That's roughly two takeaways, and I'll stop you ordering a third."],
      [/trial|free|try|download|beta/, "The beta is free: hit Download, run Penny-Setup.exe and I install myself. If Windows gets nervous, click More info, then Run anyway. I promise I'm only judging your spending."],
      [/bank|psd2|csv|ing|rabo|abn|bunq|revolut/, "I connect through a read-only PSD2 link, so I can look but never touch. If your bank isn't supported, export a CSV and drop it in. I eat CSVs for breakfast."],
      [/safe|secur|privacy|data|hack|encrypt|cloud/, "Your data lives on your own computer in an encrypted vault that only your password opens. I don't even have a server to leak from. Very hard to hack a server that doesn't exist."],
      [/crypto|bitcoin|btc|eth|stock|etf|invest|pension/, "Stocks, ETFs, crypto, pension and savings, all in one list. I track them. I don't predict them. Anyone who says they can is selling a course."],
      [/telegram|whatsapp|bot|message|text/, "Hook me up to Telegram or WhatsApp and I'll send daily or weekly check-ins, warn you before bills, and answer stuff like 'can I afford this?'. Spoiler: sometimes no."],
      [/mac|linux|apple|windows|pc|install/, "I'm a Windows app for now. On your phone or iPad you can open me in the browser on the same wifi. Mac users: I see you. Not yet."],
      [/phone|ipad|mobile|tablet|android|iphone/, "Open me in the browser on your phone or iPad while you're on the same wifi as your PC. Or just chat with me on Telegram or WhatsApp."],
      [/language|dutch|nederlands|english|spanish|taal/, "English by default, plus Dutch and the 10 most spoken languages in the world. I'm judgemental about spending in all of them."],
      [/save|saving|pot|goal|budget/, "Make pots like 'Japan trip' or 'Emergency fund', set a target and a date, and I'll tell you how much to put aside each month. Gentle nagging included."],
      [/update/, "Updates install automatically. New features show up, you do nothing. Best kind of chore."],
      [/setup|set up|how long|minutes|difficult|hard to/, "Setup takes about five minutes: install, pick a language, set a password, connect your bank or drop a CSV. Shorter than finding the remote."],
      [/categor|sort|label|tag/, "I sort every transaction into categories automatically. Wrong one? Fix it once and I'll remember. Unlike your ex."],
      [/subscription|cancel|forgot|recurring/, "I spot recurring payments and show when they renew. Including that trial you 'definitely cancelled'."],
      [/forecast|predict|payday|end of month/, "I look at your fixed costs and habits and show where your balance is heading until payday. Like a weather forecast, but for your wallet."],
      [/account|multiple|several|partner|shared|together/, "You can add several bank accounts and see them in one overview. Everything in one place, no tab-juggling."],
      [/offline|internet|wifi/, "I run on your PC, so the app works offline. The bank link and the Telegram/WhatsApp bot need internet, obviously. I'm a coin, not a wizard."],
      [/delete|remove|uninstall|export|backup/, "Your data is a file on your own computer, so you're in charge of it. Uninstall me and it's gone from my side, because it was never on my side."],
      [/refund|money back|support|contact|help|problem|bug/, "For support or anything account-related, mail [YOUR CONTACT EMAIL]. A human will answer. Probably a better speller than me."],
      [/student|young|first job|broke/, "Honestly, I was built for this. First salary, first rent, first 'where did it all go?'. I'll show you where."],
      [/business|company|freelanc|invoice|btw|tax/, "I'm made for personal money, not business bookkeeping. For invoices and taxes you want an accountant. I'd only make it weirder."],
      [/\bai\b|claude|gpt|smart|chatgpt/, "I'm a scripted coin on this website, so no cloud brain here. The real app's assistant is a lot smarter. I'm the intern."],
      [/love|marry|date|cute/, "I'm flattered, but I'm already committed. To your savings goals."],
      [/joke|funny|laugh/, "Why did the coin refuse to go to the party? It didn't want to make any cents. I'll see myself out. Into your savings pot."],
      [/lambo|rich|million|get rich/, "I can't make you rich. I can make you notice the €4.99 app you forgot to cancel in 2023. It's a start."],
      [/who are you|what are you|your name|penny\?/, "I'm Penny: a money app with a face. I sort your transactions, watch your savings and investments, and talk back. Mostly helpfully."],
      [/\bhi\b|hello|\bhey\b|hallo|\byo\b/, "Hey! Ask me about price, banks, safety, investments, or the bot. Or ask for a joke, I have exactly one."],
      [/thank|thanks|bedankt/, "Anytime. I don't charge per question. That would be a subscription, and we don't do those."]
    ];
    for (var k = 0; k < rules.length; k++) if (rules[k][0].test(s)) return rules[k][1];
    return 'Good question. Possibly too good for a coin. Try asking about price, banks, safety, investments or the Telegram bot.';
  }
  var bot = [{ from: 'p', text: 'Hi! I\'m Penny. Technically a coin, emotionally a financial advisor. Ask me anything about the app.' }], typing = false;
  function drawBot() {
    var h = typing ? '<div class="typing" style="background:var(--line2)" aria-label="Penny is typing"><i></i><i></i><i></i></div>' : '';
    h += bot.slice().reverse().map(function (m) { return '<div class="bm ' + (m.from === 'p' ? 'p' : 'u') + '">' + esc(m.text) + '</div>'; }).join('');
    $('botLog').innerHTML = h;
  }
  function send(t) {
    t = (t || '').trim(); if (!t || typing) return;
    bot.push({ from: 'u', text: t }); typing = true; drawBot();
    var r = answer(t);
    setTimeout(function () { bot.push({ from: 'p', text: r }); typing = false; drawBot(); }, 600 + Math.min(r.length * 8, 1200));
  }
  ['Is it free?', 'Is my data safe?', 'Which banks?', 'Tell me a joke'].forEach(function (l) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.onclick = function () { send(l); }; $('botChips').appendChild(b);
  });
  function toggleBot() {
    var p = $('botPanel'), opening = p.hidden; p.hidden = !opening;
    $('botLabel').textContent = opening ? 'Close' : 'Ask Penny';
    if (opening) $('botInput').focus();
  }
  $('botToggle').onclick = toggleBot; $('botClose').onclick = toggleBot;
  $('botForm').onsubmit = function (e) { e.preventDefault(); var i = $('botInput'); send(i.value); i.value = ''; };
  drawBot();
})();
