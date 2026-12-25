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
  f.onsubmit = function (e) {
    e.preventDefault();
    var v = function (k) { return f.elements[k].value.trim(); };
    if (!v('name') || !v('idea')) return say('Please enter your name, email and product idea.', 'bad');
    if (!/^\S+@\S+\.\S+$/.test(v('email'))) return say('Please enter a valid email address.', 'bad');
    b.disabled = true; msg.hidden = true;
    fetch('https://formsubmit.co/ajax/mcr@mcrconceptvld.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: 'Website enquiry - ' + v('name'), _cc: 'migiecmb@gmail.com', _template: 'table', _captcha: 'false', Name: v('name'), Company: v('company') || '-', Email: v('email'), Phone: v('phone') || '-', Category: v('cat'), Idea: v('idea') }) })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (r) { if (String(r.success) === 'false') throw 0; f.reset(); say('Thank you. Your enquiry has been sent, and we will reply soon.', 'good'); })
      .catch(function () { say('Your enquiry could not be sent. Please email mcr@mcrconceptvld.com or message us on WhatsApp.', 'bad'); })
      .finally(function () { b.disabled = false; });
  };
})();
