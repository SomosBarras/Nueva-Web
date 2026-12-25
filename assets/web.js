// 1) La caña: el grifo se abre y el vaso se llena según se baja por la página.
(() => {
  const zona = document.getElementById('portada'), lienzo = document.getElementById('cana'), c = lienzo.getContext('2d');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Escena de 600 x 860. El vaso apoya en y = 860.
  const AN = 600, AL = 860, CX = 250, BOCA = 372, FONDO = 846, RB = 158, RF = 116, CANO = 262;
  const TINTA = '#17131a', ROSA = '#FF3890';
  let W = 0, H = 0, k = 1, p = 0, t = 0, antes = 0, visible = false, agita = 0;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const tramo = (v, a, b) => { const x = lim((v - a) / (b - a)); return x * x * (3 - 2 * x); };
  const radio = y => RF + (RB - RF) * (FONDO - y) / (FONDO - BOCA);
  const azar = i => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
  const burbujas = Array.from({ length: 46 }, (_, i) => ({ x: azar(i) * 1.8 - .9, d: azar(i + 99), v: .1 + azar(i + 50) * .16, r: 1.6 + azar(i + 7) * 3 }));

  const logo = new Image(); let sello = null;
  logo.onload = () => {
    sello = document.createElement('canvas'); sello.width = logo.width; sello.height = logo.height;
    const s = sello.getContext('2d'); s.drawImage(logo, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = TINTA; s.fillRect(0, 0, sello.width, sello.height);
    pintar();
  };
  logo.src = document.querySelector('.logo img').src;

  function medir() {
    const d = Math.min(devicePixelRatio || 1, 2); W = lienzo.clientWidth; H = lienzo.clientHeight;
    lienzo.width = W * d; lienzo.height = H * d; k = Math.min(W / AN, H / AL);
    c.setTransform(d * k, 0, 0, d * k, d * (W - AN * k) / 2, d * (H - AL * k)); pintar();
  }
  const meta = () => quieto ? 1 : lim((69 - zona.getBoundingClientRect().top) / (zona.offsetHeight - innerHeight));
  const caja = (x, y, w, h, r, color) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
  function metal(x, w) {
    const g = c.createLinearGradient(x, 0, x + w, 0);
    [[0, '#77717d'], [.18, '#f6f5f7'], [.42, '#c3bec8'], [.7, '#8b8591'], [1, '#5f5965']].forEach(s => g.addColorStop(...s)); return g;
  }
  function metalH(y, h) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    [[0, '#8b8591'], [.25, '#f8f7f9'], [.6, '#aaa4b0'], [1, '#5f5965']].forEach(s => g.addColorStop(...s)); return g;
  }
  function vaso() {
    c.beginPath(); c.moveTo(CX - RB, BOCA); c.lineTo(CX - RF, FONDO - 16); c.quadraticCurveTo(CX - RF + 2, FONDO, CX - RF + 18, FONDO);
    c.lineTo(CX + RF - 18, FONDO); c.quadraticCurveTo(CX + RF - 2, FONDO, CX + RF, FONDO - 16); c.lineTo(CX + RB, BOCA); c.closePath();
  }
  function grifo(abre) {
    caja(478, 128, 44, 732, 0, metal(478, 44)); caja(456, 834, 88, 26, 5, metal(456, 88));
    c.fillStyle = metal(438, 124); c.beginPath(); c.arc(500, 78, 62, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(500, 78, 51, 0, 7); c.fill();
    if (sello) c.drawImage(sello, 465, 78 - 35 * sello.height / sello.width, 70, 70 * sello.height / sello.width);
    caja(290, 178, 192, 34, 6, metalH(178, 34)); caja(462, 168, 22, 54, 5, metalH(168, 54));
    // Maneta: se inclina hacia delante para abrir.
    c.save(); c.translate(CX, 172); c.rotate(-.62 * abre);
    caja(-6, -34, 12, 44, 3, metal(-6, 12)); caja(-17, -146, 34, 118, 15, ROSA); caja(-10, -134, 7, 90, 4, 'rgba(255,255,255,.4)'); c.restore();
    caja(CX - 28, 160, 78, 68, 12, metalH(160, 68));
    c.fillStyle = metal(CX - 15, 30); c.beginPath(); c.moveTo(CX - 17, 222); c.lineTo(CX + 17, 222); c.lineTo(CX + 11, CANO); c.lineTo(CX - 11, CANO); c.fill();
  }
  function pintar() {
    if (!W) return;
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, lienzo.width, lienzo.height); c.restore();
    const abre = tramo(p, .01, .08) * (1 - tramo(p, .86, .93));
    const lleno = lim((p - .07) / .81), cae = lim((p - .03) / .05), corta = lim((p - .89) / .05);
    const espuma = (18 + 70 * lleno) * lim(lleno * 9), techo = BOCA - 20 * tramo(lleno, .9, 1);
    const alto = FONDO - (FONDO - techo) * lleno, cerveza = Math.min(FONDO, alto + espuma);
    grifo(abre);
    // Interior del vaso
    c.save(); vaso(); c.fillStyle = 'rgba(255,255,255,.5)'; c.fill(); c.clip();
    if (lleno > 0) {
      const g = c.createLinearGradient(0, cerveza, 0, FONDO); g.addColorStop(0, '#ffc53a'); g.addColorStop(1, '#ee9612');
      c.fillStyle = g; c.beginPath(); c.moveTo(0, FONDO + 5); c.lineTo(0, cerveza);
      for (let x = 60; x <= 440; x += 10) c.lineTo(x, cerveza + Math.sin(x * .035 + t * 5) * 5 * agita);
      c.lineTo(500, FONDO + 5); c.fill();
      const lado = c.createLinearGradient(CX - RB, 0, CX + RB, 0);
      lado.addColorStop(0, 'rgba(150,70,0,.3)'); lado.addColorStop(.22, 'rgba(150,70,0,0)'); lado.addColorStop(.8, 'rgba(150,70,0,0)'); lado.addColorStop(1, 'rgba(150,70,0,.34)');
      c.fillStyle = lado; c.fillRect(0, cerveza, 500, FONDO - cerveza);
      c.fillStyle = 'rgba(255,255,255,.62)';
      for (const b of burbujas) {
        const a = (b.d + t * b.v) % 1, y = FONDO - 8 - a * (FONDO - cerveza - 8); if (FONDO - cerveza < 40) break;
        const x = CX + b.x * (radio(y) - 12) + Math.sin(t * 2 + b.d * 20) * 3;
        c.beginPath(); c.arc(x, y, b.r * (.6 + a * .5), 0, 7); c.fill();
      }
    }
    c.restore();
    // Chorro
    if (cae > 0 && corta < 1) {
      const y0 = CANO + (alto + 14 - CANO) * corta * corta, y1 = CANO + (Math.max(alto + 14, CANO) - CANO) * cae * cae;
      if (y1 > y0) {
        const o = Math.sin(t * 9) * 1.2, g = c.createLinearGradient(CX - 9, 0, CX + 9, 0);
        g.addColorStop(0, '#f0a01c'); g.addColorStop(.4, '#ffe08a'); g.addColorStop(1, '#ee9612'); c.fillStyle = g;
        c.beginPath(); c.moveTo(CX - 9, y0); c.quadraticCurveTo(CX - 6 + o, (y0 + y1) / 2, CX - 7, y1); c.lineTo(CX + 7, y1); c.quadraticCurveTo(CX + 6 + o, (y0 + y1) / 2, CX + 9, y0); c.fill();
      }
    }
    // Espuma: dentro sigue la forma del vaso y al final asoma por encima.
    if (espuma > 1) {
      c.fillStyle = '#fffaf0'; c.beginPath();
      const ry = Math.max(alto, BOCA), rA = radio(ry) - 4, rC = radio(cerveza) - 5;
      c.moveTo(CX - rA, ry); c.lineTo(CX - rC, cerveza);
      for (let i = 0; i <= 12; i++) { const x = CX - rC + 2 * rC * i / 12; c.lineTo(x, cerveza + Math.sin(i * 1.9 + t * 3 * agita) * (3 + 4 * agita)); }
      c.lineTo(CX + rC, cerveza); c.lineTo(CX + rA, ry); c.fill();
      for (let i = 0; i < 11; i++) {
        const u = i / 10 * 2 - 1, r = Math.min(espuma * .55, 24 + azar(i + 3) * 12), y = alto + r * .75 + u * u * 9 + Math.sin(t * 2 + i) * 1.4 * agita;
        c.beginPath(); c.arc(CX + u * (rA - r), y, r, 0, 7); c.fill();
      }
      c.fillStyle = 'rgba(205,170,110,.26)';
      for (let i = 0; i < 26; i++) { const y = alto + 22 + azar(i + 30) * Math.max(0, espuma - 30); if (espuma < 34) break; c.beginPath(); c.arc(CX + (azar(i) * 2 - 1) * (rC - 14), y, 1.5 + azar(i + 60) * 3, 0, 7); c.fill(); }
    }
    // Vaso por delante: logo, brillos y borde
    if (sello) { const w = 172, a = w * sello.height / sello.width; c.globalAlpha = .92; c.drawImage(sello, CX - w / 2, 636 - a / 2, w, a); c.globalAlpha = 1; }
    c.save(); vaso(); c.clip(); c.fillStyle = 'rgba(255,255,255,.34)';
    c.beginPath(); c.moveTo(CX - RB + 20, BOCA); c.lineTo(CX - RB + 48, BOCA); c.lineTo(CX - RF + 34, FONDO - 26); c.lineTo(CX - RF + 16, FONDO - 26); c.fill();
    c.beginPath(); c.moveTo(CX + RB - 22, BOCA); c.lineTo(CX + RB - 14, BOCA); c.lineTo(CX + RF - 10, FONDO - 26); c.lineTo(CX + RF - 17, FONDO - 26); c.fill(); c.restore();
    vaso(); c.strokeStyle = 'rgba(23,19,26,.5)'; c.lineWidth = 4; c.lineJoin = 'round'; c.stroke();
  }
  function bucle(ahora) {
    if (!visible) return;
    const dt = Math.min(.05, (ahora - antes) / 1000); antes = ahora; t += dt;
    const m = meta(), paso = (m - p) * (1 - Math.exp(-dt * 9)); p += paso;
    const sirve = p > .05 && p < .93 ? .35 : 0;
    agita += (Math.min(1, sirve + Math.abs(paso) * 60) - agita) * Math.min(1, dt * 5);
    pintar(); requestAnimationFrame(bucle);
  }
  p = meta(); new ResizeObserver(medir).observe(lienzo);
  if (!quieto) new IntersectionObserver(([e]) => {
    const era = visible; visible = e.isIntersecting;
    if (visible && !era) { antes = performance.now(); requestAnimationFrame(bucle); }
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

// 3) Mochilas: los lemas cambian a medida que la foto sube por la pantalla.
(() => {
  const caja = document.getElementById('lemas'), fotos = [...caja.children];
  const mirar = () => {
    const r = caja.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight + r.height);
    fotos.forEach((f, i) => f.classList.toggle('ya', p > [0, .5, .66][i]));
  };
  addEventListener('scroll', mirar, { passive: true }); mirar();
})();
