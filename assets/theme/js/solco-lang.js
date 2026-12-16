/* ===== SolcoNano language bar for solconano.github.io/nanoq (Google Website Translator) 2026-12-17 ===== */
(function () {
  if (window.__snLang) return; window.__snLang = 1;
  var LANGS = [
    ['ko', 'kr', '\uD55C\uAD6D\uC5B4', ''],
    ['en', 'us', 'English', '\uC601\uC5B4'],
    ['zh-CN', 'cn', '\u7B80\u4F53\u4E2D\u6587', '\uC911\uAD6D\uC5B4(\uAC04\uCCB4)'],
    ['ja', 'jp', '\u65E5\u672C\u8A9E', '\uC77C\uBCF8\uC5B4'],
    ['zh-TW', 'tw', '\u7E41\u9AD4\u4E2D\u6587', '\uC911\uAD6D\uC5B4(\uBC88\uCCB4)'],
    ['vi', 'vn', 'Ti\u1EBFng Vi\u1EC7t', '\uBCA0\uD2B8\uB0A8\uC5B4'],
    ['th', 'th', '\u0E20\u0E32\u0E29\u0E32\u0E44\u0E17\u0E22', '\uD0DC\uAD6D\uC5B4'],
    ['de', 'de', 'Deutsch', '\uB3C5\uC77C\uC5B4'],
    ['fr', 'fr', 'Fran\u00E7ais', '\uD504\uB791\uC2A4\uC5B4'],
    ['es', 'es', 'Espa\u00F1ol', '\uC2A4\uD398\uC778\uC5B4'],
    ['it', 'it', 'Italiano', '\uC774\uD0C8\uB9AC\uC544\uC5B4']
  ];
  function cur() { var m = document.cookie.match(/(?:^|;\s*)googtrans=\/ko\/([^;]+)/); return m ? decodeURIComponent(m[1]) : 'ko'; }
  function setCookie(v) {
    var host = location.hostname, exp = v ? '' : ';expires=Thu, 01 Jan 1970 00:00:00 GMT', val = v ? '/ko/' + v : '';
    document.cookie = 'googtrans=' + val + ';path=/' + exp;
    document.cookie = 'googtrans=' + val + ';path=/;domain=' + host + exp;
    document.cookie = 'googtrans=' + val + ';path=/;domain=.' + host.split('.').slice(-2).join('.') + exp;
  }
  function coName(code) { [].forEach.call(document.querySelectorAll('.sn-co'), function (s) { s.textContent = s.getAttribute(code === 'ko' ? 'data-ko' : 'data-en'); }); }
  function choose(code) {
    if (code === cur()) return;
    if (code === 'ko') { setCookie(''); location.reload(); return; }
    setCookie(code);
    var c = document.querySelector('select.goog-te-combo');
    coName(code);
    if (c) { c.value = code; c.dispatchEvent(new Event('change')); paint(code); } else location.reload();
  }
  var css = '' +
    '.sn-lb{background:#f4f6f8;border-bottom:1px solid #e6eaee;font-family:inherit;position:fixed;top:0;left:0;right:0;z-index:1040}' +
    'nav.navbar-fixed-top,nav.navbar.fixed-top{top:41px!important}' +
    'body{padding-top:41px!important}' +
    '.sn-lb__wrap{max-width:1290px;margin:0 auto;padding:0 1.5rem}' +
    '.sn-lb__in{display:flex;align-items:center;justify-content:flex-end;gap:12px;min-height:40px}' +
    '.sn-lb__label{font-size:11px;letter-spacing:.06em;color:#8a97a5;white-space:nowrap}' +
    '.sn-lb__flags{display:flex;align-items:center;gap:4px;padding:4px 8px;background:#fff;border:1px solid #e6eaee;border-radius:20px;overflow-x:auto;scrollbar-width:none}' +
    '.sn-lb__flags::-webkit-scrollbar{display:none}' +
    '.sn-lb__flags button{flex:none;display:block;padding:3px;border:0;border-radius:4px;background:none;cursor:pointer;line-height:0}' +
    '.sn-lb__flags img{display:block;width:26px;height:18px;object-fit:cover;border-radius:2px;box-shadow:0 0 0 1px rgba(14,34,51,.12);filter:grayscale(1);opacity:.55;transition:filter .2s,opacity .2s,transform .2s}' +
    '.sn-lb__flags button:hover img,.sn-lb__flags button:focus-visible img{filter:none;opacity:1;transform:translateY(-1px)}' +
    '.sn-lb__flags button.is-on{background:#e9eff5}' +
    '.sn-lb__flags button.is-on img{filter:none;opacity:1}' +
    '.sn-lb__now{font-size:12px;font-weight:600;color:#0e2233;white-space:nowrap}' +
    '#sn-gt,.goog-te-banner-frame,.skiptranslate>iframe,#goog-gt-tt,.goog-te-balloon-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf{display:none!important}' +
    'body{top:0!important}' +
    'html.translated-ltr body,html.translated-ltr body *{word-break:normal!important;overflow-wrap:break-word}' +
    '.goog-text-highlight,[class^="VIpgJd-yAWNEb"],[class*=" VIpgJd-yAWNEb"]{background:none!important;box-shadow:none!important}' +
    '@media (max-width:860px){.sn-lb__label,.sn-lb__now{display:none}.sn-lb__in{justify-content:center}.sn-lb__flags{gap:2px;padding:3px 6px}.sn-lb__flags img{width:22px;height:15px}}' +
    '@media (max-width:420px){.sn-lb__wrap{padding:0 6px}.sn-lb__flags{gap:1px;padding:2px 4px}.sn-lb__flags button{padding:2px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var bar = document.createElement('div'); bar.className = 'sn-lb notranslate'; bar.setAttribute('translate', 'no');
  var btns = LANGS.map(function (l) {
    var t = l[2] + (l[3] ? ' \u00B7 ' + l[3] : '');
    return '<button type="button" data-l="' + l[0] + '" title="' + t + '" aria-label="' + t + '"><img src="https://flagcdn.com/w80/' + l[1] + '.png" alt="" width="26" height="18" loading="lazy"></button>';
  }).join('');
  bar.innerHTML = '<div class="sn-lb__wrap"><div class="sn-lb__in"><span class="sn-lb__label">LANGUAGE \u00B7 \uC5B8\uC5B4 \uC120\uD0DD</span><div class="sn-lb__flags" role="group" aria-label="Language \uC5B8\uC5B4 \uC120\uD0DD">' + btns + '</div><span class="sn-lb__now"></span></div></div>';
  function paint(code) {
    var l = LANGS.filter(function (x) { return x[0] === code; })[0] || LANGS[0];
    bar.querySelector('.sn-lb__now').textContent = l[2];
    [].forEach.call(bar.querySelectorAll('[data-l]'), function (b) { var on = b.getAttribute('data-l') === l[0]; b.className = on ? 'is-on' : ''; b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  bar.addEventListener('click', function (e) { var b = e.target.closest('[data-l]'); if (b) choose(b.getAttribute('data-l')); });
  paint(cur());

  var hdr = null;
  if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(bar, hdr); else document.body.insertBefore(bar, document.body.firstChild);

  [].forEach.call(document.querySelectorAll('.navbar-brand'), function (el) { el.classList.add('notranslate'); el.setAttribute('translate', 'no'); });

  /* company name: wrap every \uC194\uACE0\u2026 occurrence in a notranslate span (also for content added later, e.g. board posts) */
  var CO_RE = /(\(\uC8FC\)\s?)?\uC194[\uACE0\uCF54](\s?\uB098\uB178(\s?\uC5B4\uB4DC\uBCA4\uC2A4)?)?/g;
  function coEn(m) { var s = m[3] ? 'SolcoNanoAdvance' : (m[2] ? 'SolcoNano' : 'Solco'); return m[1] ? s + ' Co., Ltd.' : s; }
  function wrapCo(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 3) return;
    var list = [];
    var skip = function (n) { var p = n.parentNode; return !p || /^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(p.nodeName) || (p.closest && p.closest('.notranslate, .sn-co')); };
    if (root.nodeType === 3) { if (!skip(root)) list.push(root); }
    else {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      while (w.nextNode()) list.push(w.currentNode);
      list = list.filter(function (n) { return !skip(n); });
    }
    var lang = cur();
    list.forEach(function (n) {
      var t = n.nodeValue; CO_RE.lastIndex = 0; if (!CO_RE.test(t)) return;
      var frag = document.createDocumentFragment(), last = 0, m; CO_RE.lastIndex = 0;
      while ((m = CO_RE.exec(t))) {
        if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
        var en = coEn(m), nx = t.charAt(m.index + m[0].length);
        if (nx && !/[\s.,)\u00B7:;!?'"\]]/.test(nx)) en += ' ';
        var sp = document.createElement('span'); sp.className = 'notranslate sn-co'; sp.setAttribute('translate', 'no');
        sp.setAttribute('data-ko', m[0]); sp.setAttribute('data-en', en); sp.textContent = lang === 'ko' ? m[0] : en;
        frag.appendChild(sp); last = m.index + m[0].length;
      }
      if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
      if (n.parentNode) n.parentNode.replaceChild(frag, n);
    });
  }
  wrapCo(document.body);
  coName(cur());
  if (window.MutationObserver) new MutationObserver(function (ms) {
    ms.forEach(function (mu) {
      if (mu.type === 'characterData') wrapCo(mu.target);
      else [].forEach.call(mu.addedNodes, function (n) { if (!(n.nodeType === 1 && n.classList && n.classList.contains('sn-co'))) wrapCo(n); });
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });

  var holder = document.createElement('div'); holder.id = 'sn-gt'; document.body.appendChild(holder);
  window.snGoogleTranslateInit = function () {
    new google.translate.TranslateElement({ pageLanguage: 'ko', includedLanguages: LANGS.slice(1).map(function (l) { return l[0]; }).join(','), autoDisplay: false }, 'sn-gt');
  };
  var s = document.createElement('script'); s.src = 'https://translate.google.com/translate_a/element.js?cb=snGoogleTranslateInit'; s.async = true; document.body.appendChild(s);
})();
