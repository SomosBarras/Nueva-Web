// 1) Plano en vivo: el público va a la barra; con mochilas, la cerveza va al público.
(() => {
  const lienzo = document.getElementById('plano'), c = lienzo.getContext('2d');
  const boton = document.getElementById('mochilas-si'), cuenta = document.getElementById('cola');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BARRA = 44, LIBRE = 0, COLA = 1, ESPERA = 2, VUELVE = 3;
  let W, H, gente, grifos, mochilas = [], con = false, visible = true, antes = 0, reloj = 0;
  const azar = (a, b) => a + Math.random() * (b - a);

  function preparar() {
    const r = lienzo.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; lienzo.width = W * d; lienzo.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.max(5, Math.round(W / 88));
    grifos = Array.from({ length: n }, (_, i) => ({ x: (i + .5) * W / n, cola: [], t: azar(0, 2) }));
    gente = Array.from({ length: Math.min(430, Math.round(W * H / 1350)) }, () => {
      const x = azar(8, W - 8), y = azar(BARRA + 70, H - 8);
      return { x, y, cx: x, cy: y, e: LIBRE, bebida: 0, f: azar(0, 6), v: azar(46, 70), t: 0 };
    });
    mochilas = con ? crear() : [];
    for (let i = 0; i < 900; i++) paso(.05);
    pintar();
  }
  const crear = () => Array.from({ length: Math.max(3, Math.round(W / 110)) }, (_, i, a) =>
    ({ x: azar(20, W - 20), y: BARRA + 20, quien: null, t: 0, rx: azar(20, W - 20), ry: azar(BARRA + 90, H - 20) }));

  function ir(p, x, y, v, dt) {
    const dx = x - p.x, dy = y - p.y, l = Math.hypot(dx, dy), s = v * dt;
    if (l <= s) { p.x = x; p.y = y; return true; }
    p.x += dx / l * s; p.y += dy / l * s; return false;
  }
  function aLaCola(p) {
    let m = null, mejor = 1e9;
    for (const g of grifos) { const k = g.cola.length * 34 + Math.abs(g.x - p.x) * .5; if (k < mejor) { mejor = k; m = g; } }
    p.e = COLA; p.g = m; m.cola.push(p);
  }
  function servir(p) {
    if (p.g) { p.g.cola = p.g.cola.filter(q => q !== p); p.g = null; }
    p.e = VUELVE; p.bebida = azar(14, 26);
  }
  function paso(dt) {
    reloj += dt;
    for (const p of gente) {
      if (p.bebida > 0) p.bebida -= dt;
      if (p.e === LIBRE) {
        p.x = p.cx + Math.sin(reloj * .8 + p.f) * 1.6; p.y = p.cy + Math.cos(reloj * .7 + p.f) * 1.6;
        if (p.bebida <= 0 && Math.random() < .045 * dt) {
          if (con && Math.random() < .92) { p.e = ESPERA; p.t = 9; } else aLaCola(p);
        }
      } else if (p.e === ESPERA) { p.t -= dt; if (p.t <= 0 && !p.pillado) aLaCola(p); }
      else if (p.e === VUELVE && ir(p, p.cx, p.cy, p.v, dt)) p.e = LIBRE;
    }
    for (const g of grifos) {
      g.cola.forEach((p, i) => ir(p, g.x + (i % 2 ? 3 : -3), BARRA + 13 + i * 10, p.v, dt));
      const p = g.cola[0];
      if (p && p.y < BARRA + 18 && Math.abs(p.x - g.x) < 6) { g.t -= dt; if (g.t <= 0) { g.t = azar(1.7, 2.7); if (!p.pillado) servir(p); } }
    }
    for (const m of mochilas) {
      if (!m.quien) {
        let mejor = 1e9;
        for (const p of gente) {
          if (p.pillado || !(p.e === ESPERA || (p.e === COLA && p.g.cola.indexOf(p) > 1))) continue;
          const k = Math.hypot(p.x - m.x, p.y - m.y); if (k < mejor) { mejor = k; m.quien = p; }
        }
        if (m.quien) { m.quien.pillado = true; m.t = .55; }
        else if (ir(m, m.rx, m.ry, 50, dt)) { m.rx = azar(20, W - 20); m.ry = azar(BARRA + 90, H - 20); }
      } else {
        const p = m.quien;
        if (Math.hypot(p.x - m.x, p.y - m.y) > 13) ir(m, p.x, p.y, 105, dt);
        else if ((m.t -= dt) <= 0) { p.pillado = false; servir(p); m.quien = null; }
      }
    }
  }
  function puntos(lista, color, r) {
    c.fillStyle = color; c.beginPath();
    for (const p of lista) { c.moveTo(p.x + r, p.y); c.arc(p.x, p.y, r, 0, 7); }
    c.fill();
  }
  function pintar() {
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, BARRA - 10);
    c.fillStyle = '#17131a'; c.fillRect(0, BARRA - 12, W, 12);
    for (const g of grifos) { c.beginPath(); c.arc(g.x + Math.sin(reloj * 1.6 + g.x) * 9, 17, 5, 0, 7); c.fill(); }
    puntos(gente.filter(p => p.bebida <= 0 && p.e === LIBRE), '#b3adb9', 3.6);
    puntos(gente.filter(p => p.bebida <= 0 && p.e !== LIBRE), '#17131a', 4);
    puntos(gente.filter(p => p.bebida > 0), '#FF3890', 4);
    for (const m of mochilas) {
      c.fillStyle = '#17131a'; c.beginPath(); c.roundRect(m.x - 10, m.y - 10, 20, 20, 5); c.fill();
      c.fillStyle = '#FF3890'; c.beginPath(); c.roundRect(m.x - 5, m.y - 6, 10, 12, 3); c.fill();
    }
    cuenta.textContent = grifos.reduce((s, g) => s + g.cola.length, 0);
  }
  function bucle(t) {
    if (!visible) return;
    paso(Math.min(.05, (t - antes) / 1000 || 0)); antes = t; pintar(); requestAnimationFrame(bucle);
  }
  boton.addEventListener('click', () => {
    con = !con; boton.setAttribute('aria-pressed', con); boton.textContent = con ? 'Quitar mochilas' : 'Añadir mochilas';
    for (const p of gente) { p.pillado = false; if (!con && p.e === ESPERA) aLaCola(p); }
    mochilas = con ? crear() : [];
    if (quieto) { for (let i = 0; i < 600; i++) paso(.05); pintar(); }
  });
  let ancho = 0;
  new ResizeObserver(() => { const w = lienzo.clientWidth; if (w && w !== ancho) { ancho = w; preparar(); } }).observe(lienzo);
  if (!quieto) new IntersectionObserver(([e]) => {
    const era = visible; visible = e.isIntersecting;
    if (visible && (!era || !antes)) { antes = performance.now(); requestAnimationFrame(bucle); }
  }).observe(lienzo);
})();

// 2) Servicios: la foto cambia según el servicio que se está leyendo.
(() => {
  const s = document.getElementById('servicios'), li = [...s.querySelectorAll('li')], fotos = [...s.querySelectorAll('.visor img')];
  s.classList.add('js');
  const ver = i => {
    li.forEach((l, k) => l.classList.toggle('activo', k === i));
    fotos.forEach((f, k) => f.classList.toggle('ya', k <= i));
  };
  ver(0);
  const mirar = () => {
    const y = innerHeight * .45; let i = 0;
    li.forEach((l, k) => { if (l.getBoundingClientRect().top < y) i = k; });
    ver(i);
  };
  addEventListener('scroll', mirar, { passive: true });
})();
