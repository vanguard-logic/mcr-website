/* MCR Concept website actions. INDEX: 1 Phone menu | 2 Portfolio search | 3 Button touch | 4 Enquiry form */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  /* 1 Phone menu */
  var m = $('.menu'), nav = $('nav');
  function menu(open) { nav.classList.toggle('open', open); m.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; }
  if (m) {
    m.onclick = function () { menu(!nav.classList.contains('open')); };
    addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
    matchMedia('(min-width:1001px)').addEventListener('change', function () { menu(false); });
  }
  /* 2 Portfolio search */
  var q = $('.find');
  if (q) q.oninput = function () {
    var t = q.value.trim().toLowerCase(), any = false;
    document.querySelectorAll('.port details').forEach(function (d) {
      var n = 0, whole = d.querySelector('summary').textContent.toLowerCase().indexOf(t) > -1;
      d.querySelectorAll('a').forEach(function (a) { var ok = !t || whole || a.textContent.toLowerCase().indexOf(t) > -1; a.hidden = !ok; if (ok) n++; });
      d.hidden = !n; d.open = !!t && n > 0; if (n) any = true;
    });
    $('.none').hidden = any;
  };
  /* 3 Button touch: a soft ripple where the finger lands */
  addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.btn,.more'); if (!b) return;
    var r = b.getBoundingClientRect(), d = r.width * 2.2, s = document.createElement('span');
    s.className = 'tap'; s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
    b.appendChild(s); setTimeout(function () { s.remove(); }, 600);
  });
  /* 4 Enquiry form */
  var f = $('form.enq');
  if (!f) return;
  var p = new URLSearchParams(location.search), cat = p.get('cat'), item = p.get('item');
  if (cat) Array.prototype.forEach.call(f.cat.options, function (o) { if (o.value === cat) f.cat.value = cat; });
  if (item && !f.idea.value) f.idea.value = 'I am interested in: ' + item + '\n';
  var msg = $('.msg'), b = f.querySelector('button');
  function say(t, c) { msg.textContent = t; msg.className = 'msg ' + c; msg.hidden = false; }
  /* 4a Country fills in the dialling code */
  var c = f.elements.country, dial = $('.dial'), ty = $('dialog.ty');
  function code() { var o = c.options[c.selectedIndex]; return o && o.dataset.d ? '+' + o.dataset.d : ''; }
  c.onchange = function () { dial.textContent = code(); dial.hidden = !code(); };
  /* 4b The full number, ready to call: 077 123 4567 becomes +94 77 123 4567 */
  function number() {
    var t = f.elements.phone.value.trim();
    if (/^(\+|00)/.test(t)) return t.replace(/^00/, '+');
    return code() + ' ' + (c.value === 'Italy' ? t : t.replace(/^\(?0/, function (x) { return x.length > 1 ? '(' : ''; }));
  }
  /* 4c Thank-you popup */
  if (ty) { ty.querySelector('button').onclick = function () { ty.close(); }; ty.onclick = function (e) { if (e.target === ty) ty.close(); }; }
  function thanks() { msg.hidden = true; if (ty.showModal) ty.showModal(); else say('Thank you for your enquiry. Our team will be in touch with you shortly.', 'good'); }
  /* 4d Check and send */
  f.onsubmit = function (e) {
    e.preventDefault();
    var v = function (k) { return f.elements[k].value.trim(); };
    function need(k, t) { f.elements[k].closest('label').after(msg); say(t, 'bad'); f.elements[k].focus(); }
    if (!v('name')) return need('name', 'Please enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(v('email'))) return need('email', 'Please enter a valid email address.');
    if (!v('country')) return need('country', 'Please select your country.');
    var n = v('phone').replace(/\D/g, '').length;
    if (n < 5 || n > 17 || /[a-z]/i.test(v('phone'))) return need('phone', 'Please enter a valid mobile or WhatsApp number.');
    if (!v('idea')) return need('idea', 'Please tell us about your product idea.');
    if (!f.elements.agree.checked) return need('agree', 'Please tick the box to agree, so that we can reply to you.');
    b.disabled = true; msg.hidden = true; b.parentNode.before(msg);
    fetch('https://formsubmit.co/ajax/mcr@mcrconceptvld.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: 'Website enquiry - ' + v('name') + ' (' + v('country') + ')', _cc: 'migiecmb@gmail.com', _template: 'table', _captcha: 'false', Name: v('name'), Company: v('company') || '-', Email: v('email'), Country: v('country'), Mobile: number(), Category: v('cat'), Idea: v('idea') }) })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (r) { if (String(r.success) === 'false') throw 0; f.reset(); c.onchange(); thanks(); })
      .catch(function () { say('We were unable to send your enquiry. Please email mcr@mcrconceptvld.com or contact us on WhatsApp.', 'bad'); })
      .finally(function () { b.disabled = false; });
  };
})();
