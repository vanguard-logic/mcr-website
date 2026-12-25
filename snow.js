/* MCR Concept falling snow. INDEX: 1 Set-up | 2 Snowflakes | 3 Movement. The snow stops by itself on 15 January 2027. */
(function () {
  if (Date.now() >= Date.parse('2027-01-15T00:00:00+05:30')) return;
  /* 1 Set-up: sits over the page but never blocks a tap; still for visitors who switch motion off */
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.createElement('canvas'), x = c.getContext('2d'), w, h, F = [], last = 0, on = true;
  c.className = 'snow'; c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40';
  document.body.appendChild(c);
  /* 2 Snowflakes: six sharp arms, white with a pale blue edge so they show on light and dark areas */
  function art(r) {
    var s = document.createElement('canvas'), d = Math.min(devicePixelRatio || 1, 2), n = Math.ceil(r * 2 + 4), g = s.getContext('2d');
    s.width = s.height = n * d; g.scale(d, d); g.translate(n / 2, n / 2); g.lineCap = 'round';
    [['#7fb0cc', r / 4.2 + 1.1], ['#ffffff', r / 6.5 + .3]].forEach(function (p) {
      g.strokeStyle = p[0]; g.lineWidth = p[1]; g.beginPath();
      for (var i = 0; i < 6; i++) { g.save(); g.rotate(i * Math.PI / 3); g.moveTo(0, 0); g.lineTo(0, -r); if (r > 5) { g.moveTo(-r * .28, -r * .82); g.lineTo(0, -r * .56); g.lineTo(r * .28, -r * .82); } g.restore(); }
      g.stroke();
    });
    return { i: s, n: n };
  }
  var A = [3.5, 5.5, 7.5, 9.5].map(art);
  function flake(top) { var k = Math.floor(Math.pow(Math.random(), 1.5) * 4); return { k: k, x: Math.random() * w, y: top ? -20 : Math.random() * h, v: 22 + k * 11 + Math.random() * 14, s: Math.random() * 6.3, a: Math.random() * 6.3, t: (Math.random() - .5) * .9 }; }
  function size() {
    var d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    var n = w < 700 ? 22 : Math.min(60, Math.round(w / 28)); while (F.length < n) F.push(flake()); F.length = n;
  }
  /* 3 Movement: rests while the page is hidden */
  function draw(t) {
    if (!on) return;
    var dt = Math.min(.05, (t - last) / 1000 || 0); last = t; x.clearRect(0, 0, w, h);
    for (var i = 0; i < F.length; i++) {
      var f = F[i], a = A[f.k]; f.y += f.v * dt; f.s += dt * .8; f.a += f.t * dt;
      if (f.y > h + 14) f = F[i] = flake(true);
      x.save(); x.translate(f.x + Math.sin(f.s) * 16, f.y); x.rotate(f.a); x.drawImage(a.i, -a.n / 2, -a.n / 2, a.n, a.n); x.restore();
    }
    requestAnimationFrame(draw);
  }
  document.addEventListener('visibilitychange', function () { var was = on; on = !document.hidden; if (on && !was) requestAnimationFrame(draw); });
  addEventListener('resize', size); size(); requestAnimationFrame(draw);
})();
