/* Demo play: stones fall on their own, like the game.
   Left/right buttons or a drag move the stone.
   Down button, down key, or a downward swipe speeds the fall.
   Letting go does not drop it. */
(function () {
  const t = (k, v) => (window.Mongdol ? window.Mongdol.t(k, v) : k);
  const toy = document.getElementById('toy');
  if (!toy) return;
  const cv = document.getElementById('cv'), cx = cv.getContext('2d');
  const nx = document.getElementById('nx'), nc = nx.getContext('2d');
  const lvN = document.getElementById('lvN'), cmbE = document.getElementById('cmb'), tmE = document.getElementById('tm');
  const note = document.getElementById('note'), say = document.getElementById('say');
  const over = document.getElementById('over'), ovS = document.getElementById('ovS'), ovN = document.getElementById('ovN'), ovT = document.getElementById('ovT');
  const PAL = [['#ffb38a', '#ff6f6f'], ['#9be7c4', '#2fae8a'], ['#ffe17a', '#f2962e'], ['#c4b2ff', '#6f55e0'], ['#8fd3f4', '#3d7fe0'], ['#ffa7c4', '#e8508a'], ['#ffd28a', '#ef7d3c']];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = 7;
  let W = 0, H = 0, dpr = 1, stack = [], cur = null, nxt = null, cam = 0, camT = 0;
  let perfect = 0, combo = 0, done = false, lean = 0, leanV = 0, fallAng = 0;
  let dir = 0, aim = null, tStart = 0, tEnd = 0, sparks = [];
  let holdFast = false, swipeFast = false, last = performance.now();

  function shape(i) {
    const pts = [], a = .1 + Math.random() * .12, b = .05 + Math.random() * .07, p1 = Math.random() * 6.28, p2 = Math.random() * 6.28;
    for (let k = 0; k < 40; k++) { const th = k / 40 * 6.283, r = 1 + a * Math.cos(th + p1) + b * Math.cos(2 * th + p2); pts.push([Math.cos(th) * r, Math.sin(th) * r]); }
    let A = 0, X = 0, mnY = 9, mxY = -9;
    for (let k = 0; k < 40; k++) { const [x0, y0] = pts[k], [x1, y1] = pts[(k + 1) % 40], c = x0 * y1 - x1 * y0; A += c; X += (x0 + x1) * c; mnY = Math.min(mnY, y0); mxY = Math.max(mxY, y0); }
    const w = .14 + Math.random() * .07;
    return { pts, com: X / (3 * A), mnY, mxY, w, h: w * (.45 + Math.random() * .18), col: PAL[i % PAL.length] };
  }
  const sx = s => s.w * W / 2, sy = s => s.h * W / 2;
  function base() {
    return { pts: Array.from({ length: 40 }, (_, k) => { const th = k / 40 * 6.283; return [Math.cos(th) * (1 + .04 * Math.cos(3 * th)), Math.sin(th) * (Math.sin(th) < 0 ? .85 : .55)]; }), com: 0, mnY: -.85, mxY: .55, w: .46, h: .15, col: ['#b9bcc3', '#7b7f89'], base: true };
  }
  const floorY = () => H - 112;
  function reset() {
    stack = [base()]; const b = stack[0]; b.x = W / 2; b.y = floorY() - sy(b) * b.mxY;
    perfect = combo = 0; done = false; lean = leanV = fallAng = 0; cam = camT = 0; sparks = [];
    dir = 0; aim = null; swipeFast = false; tStart = performance.now(); tEnd = 0;
    over.classList.remove('on'); say.classList.remove('on'); note.classList.remove('off'); note.textContent = t('note');
    nxt = shape(0); next(); hud();
  }
  function next() {
    if (stack.length - 1 >= N) return finish();
    const s = nxt; nxt = shape(stack.length); drawNext();
    const side = Math.random() < .5 ? -1 : 1;
    const gap = Math.min(H * 0.42, 250);
    cur = Object.assign(s, { x: W / 2 + side * W * (0.035 + Math.random() * 0.03), y: topY() - gap, st: 'fall', vy: H * 0.025, rot: 0 });
    swipeFast = false;
  }
  const topY = () => { const top = stack[stack.length - 1]; return top.y + sy(top) * top.mnY; };
  const comX = s => s.x + s.com * sx(s);
  function hud() { lvN.textContent = stack.length - 1; cmbE.textContent = combo > 1 ? '◆'.repeat(Math.min(combo, 5)) : ''; }
  function land() {
    swipeFast = false;
    const top = stack[stack.length - 1], d = comX(cur) - comX(top);
    cur.y = topY() - sy(cur) * cur.mxY + 1;
    if (Math.abs(d) > sx(top) * .8) { cur.st = 'slide'; cur.dir = Math.sign(d) || 1; show(t('saySlip')); return lose(t('overSlip')); }
    cur.st = 'rest'; stack.push(cur);
    const rel = d / sx(top);
    if (Math.abs(rel) < .06) { perfect++; combo++; show(combo > 1 ? t('sayCombo', { n: combo }) : t('sayPerfect')); burst(cur); }
    else { combo = 0; show(Math.abs(rel) < .2 ? t('sayGood') : rel < 0 ? t('sayLeft') : t('sayRight')); }
    let m = 0; for (let i = 1; i < stack.length; i++) m += comX(stack[i]) - comX(stack[0]);
    lean = m / (stack.length - 1) / sx(stack[0]); leanV = Math.abs(rel) < .06 ? .02 : .08;
    hud();
    if (Math.abs(lean) > .55) return lose(t('overLean'));
    camT = Math.max(0, H * .52 - topY()); cur = null; setTimeout(next, 360);
  }
  function burst(s) { if (RM) return; for (let i = 0; i < 14; i++) { const a = Math.random() * 6.28; sparks.push({ x: comX(s), y: s.y, vx: Math.cos(a) * 2.2, vy: Math.sin(a) * 2.2 - 1, l: 1, c: s.col[1] }); } }
  let sayT = 0;
  function show(text) { say.textContent = text; say.classList.add('on'); clearTimeout(sayT); sayT = setTimeout(() => say.classList.remove('on'), 900); }
  function end(title, msg) { done = true; tEnd = performance.now(); setTimeout(() => { ovS.textContent = title; ovN.innerHTML = (stack.length - 1) + '<small> / 7</small>'; ovT.textContent = msg; over.classList.add('on'); }, 700); }
  function lose(msg) { end(msg, t('overMissSub', { n: perfect })); }
  function finish() { cur = null; end(t('overWin'), t('overWinSub', { n: perfect })); }
  function poly(c, s, k) { c.beginPath(); s.pts.forEach(([px, py], i) => { const X = px * s.w * k, Y = py * s.h * k; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.closePath(); }
  function paint(c, s, k, dot) {
    poly(c, s, k); const g = c.createLinearGradient(-s.w * k, -s.h * k, s.w * k, s.h * k); g.addColorStop(0, s.col[0]); g.addColorStop(1, s.col[1]); c.fillStyle = g; c.fill();
    c.globalAlpha = .28; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-s.w * k * .3, -s.h * k * .38, s.w * k * .34, s.h * k * .16, -.15, 0, 6.28); c.fill(); c.globalAlpha = 1;
    if (dot) { const r = Math.max(3.5, W * .009); c.fillStyle = '#fff'; c.beginPath(); c.arc(s.com * s.w * k, 0, r * 1.75, 0, 6.28); c.fill(); c.fillStyle = '#1b1d2b'; c.beginPath(); c.arc(s.com * s.w * k, 0, r, 0, 6.28); c.fill(); }
  }
  function drawStone(s, x, y, rot, dot) { cx.save(); cx.translate(x, y); cx.rotate(rot || 0); paint(cx, s, W / 2, dot); cx.restore(); }
  function drawNext() { nc.setTransform(1, 0, 0, 1, 0, 0); nc.clearRect(0, 0, 96, 80); if (!nxt) return; nc.translate(48, 40); paint(nc, nxt, 34 / nxt.w, false); }
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    requestAnimationFrame(frame);
    if (!stack.length) return;
    const sec = now / 1000, el = ((tEnd || now) - tStart) / 1000;
    tmE.textContent = String(Math.floor(el / 60)).padStart(2, '0') + ':' + String(Math.floor(el % 60)).padStart(2, '0');
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
    cam += (camT - cam) * .12;
    const b = stack[0];
    cx.save(); cx.translate(0, cam);
    const fy = b.y + sy(b) * b.mxY;
    cx.fillStyle = 'rgba(27,29,43,.16)'; cx.fillRect(W * .16, fy + 2, W * .68, 2);
    cx.beginPath(); cx.arc(W * .16, fy + 3, 5, 0, 6.28); cx.arc(W * .84, fy + 3, 5, 0, 6.28); cx.fill();
    drawStone(b, b.x, b.y, 0, false);
    leanV *= .965; const sw = (RM ? 0 : Math.sin(sec * 7) * leanV * .06) + lean * .05;
    if (done && Math.abs(lean) > .55) fallAng += (Math.sign(lean) * 1.2 - fallAng) * .04;
    const px = b.x, py = b.y + sy(b) * b.mnY;
    cx.save(); cx.translate(px, py); cx.rotate(sw + fallAng); cx.translate(-px, -py);
    for (let i = 1; i < stack.length; i++) drawStone(stack[i], stack[i].x, stack[i].y, 0, false);
    cx.restore();
    if (cur && !done) { const gx = comX(stack[stack.length - 1]), gy = topY() - 12; cx.fillStyle = 'rgba(27,29,43,.55)'; cx.beginPath(); cx.moveTo(gx - 6, gy - 8); cx.lineTo(gx + 6, gy - 8); cx.lineTo(gx, gy); cx.closePath(); cx.fill(); }
    if (cur) {
      if (cur.st === 'fall') {
        if (aim != null) cur.x += (aim - cur.x) * Math.min(1, dt * 16);
        else if (dir) cur.x += dir * W * 0.72 * dt;
        cur.x = Math.max(sx(cur), Math.min(W - sx(cur), cur.x));
        const boost = holdFast || swipeFast;
        const cap = H * (boost ? 0.7 : 0.12);
        const g = H * (boost ? 1.6 : 0.22);
        cur.vy = Math.min(cap, cur.vy + g * dt);
        cur.y += cur.vy * dt;
        if (cur.y >= topY() - sy(cur) * cur.mxY) land();
      } else if (cur.st === 'slide') { cur.x += cur.dir * 4; cur.y += 5; cur.rot += cur.dir * .06; }
      if (cur) drawStone(cur, cur.x, cur.y, cur.rot, cur.st !== 'slide');
    }
    sparks = sparks.filter(p => (p.l -= .03) > 0);
    sparks.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .08; cx.globalAlpha = p.l; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 3, 0, 6.28); cx.fill(); });
    cx.globalAlpha = 1; cx.restore();
  }
  function size() {
    const r = toy.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
    const first = !W; W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr;
    if (first) { if (W > 0 && H > 0) reset(); return; }
    if (!stack.length) return;
    const b = stack[0], oy = b.y; b.x = W / 2; b.y = floorY() - sy(b) * b.mxY; const dy = b.y - oy;
    for (let i = 1; i < stack.length; i++) stack[i].y += dy;
    if (cur && cur.st === 'fall') cur.y += dy;
    camT = Math.max(0, H * .52 - topY());
  }
  new ResizeObserver(size).observe(toy);

  const hold = (id, d) => {
    const e = document.getElementById(id);
    e.addEventListener('pointerdown', ev => {
      ev.preventDefault(); ev.stopPropagation(); aim = null; dir = d; note.classList.add('off');
      try { e.setPointerCapture(ev.pointerId); } catch (err) {}
    });
    const stop = () => { dir = 0; };
    e.addEventListener('pointerup', stop);
    e.addEventListener('pointercancel', stop);
    e.addEventListener('lostpointercapture', stop);
  };
  hold('bL', -1); hold('bR', 1);
  const bD = document.getElementById('bD');
  bD.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation(); holdFast = true; note.classList.add('off');
    try { bD.setPointerCapture(e.pointerId); } catch (err) {}
  });
  const fastOff = () => { holdFast = false; };
  bD.addEventListener('pointerup', fastOff);
  bD.addEventListener('pointercancel', fastOff);
  bD.addEventListener('lostpointercapture', fastOff);

  let drag = null;
  toy.addEventListener('pointerdown', e => {
    if (e.target.closest('.ctl, .over')) return;
    if (!cur || cur.st !== 'fall' || done) return;
    drag = { x: e.clientX, y: e.clientY, ox: cur.x };
    aim = cur.x; note.classList.add('off');
    try { toy.setPointerCapture(e.pointerId); } catch (err) {}
    try { toy.focus({ preventScroll: true }); } catch (err) { toy.focus(); }
  });
  toy.addEventListener('pointermove', e => {
    if (!drag || !cur) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (dy > 36 && dy > Math.abs(dx) * 1.25) swipeFast = true;
    aim = drag.ox + dx;
  });
  const endDrag = () => { drag = null; aim = null; };
  toy.addEventListener('pointerup', endDrag);
  toy.addEventListener('pointercancel', endDrag);
  toy.addEventListener('keydown', e => {
    if (done) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); reset(); } return; }
    if (!cur || cur.st !== 'fall') return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); aim = null; dir = e.key === 'ArrowLeft' ? -1 : 1; note.classList.add('off'); }
    if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); holdFast = true; note.classList.add('off'); }
  });
  toy.addEventListener('keyup', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') dir = 0;
    if (e.key === 'ArrowDown' || e.key === ' ') holdFast = false;
  });
  toy.addEventListener('blur', () => { dir = 0; holdFast = false; });
  document.getElementById('again').addEventListener('click', reset);
  addEventListener('md-lang', () => { if (note && !note.classList.contains('off')) note.textContent = t('note'); });
  requestAnimationFrame(frame);
})();
