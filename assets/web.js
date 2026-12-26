// Somos Barras · movimiento e interacción, sin librerías.
// Todo el contenido se ve aunque este archivo falle: aquí solo se añade movimiento.
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const movil = matchMedia('(max-width: 760px)');

  // ---------- Menú del móvil
  const abre = $('#abre'), menu = $('#menu');
  const ponMenu = si => {
    abre.setAttribute('aria-expanded', si); menu.hidden = !si; document.body.style.overflow = si ? 'hidden' : '';
    $$('main, footer').forEach(e => { e.inert = si; });
  };
  abre.addEventListener('click', () => ponMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) ponMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { ponMenu(false); abre.focus(); } });

  // ---------- Sección actual en la cabecera
  const enlaces = $$('.cab nav a[href^="#"]:not(.boton)');
  const ojo = new IntersectionObserver(es => es.forEach(e => {
    const a = enlaces.find(x => x.hash === '#' + e.target.id); if (a) a.classList.toggle('aqui', e.isIntersecting);
  }), { rootMargin: '-45% 0px -50% 0px' });
  enlaces.forEach(a => { const s = $(a.hash); if (s) ojo.observe(s); });

  // ---------- En pantallas táctiles, cada botón se llena una vez al aparecer
  if (!quieto && matchMedia('(hover: none)').matches) {
    const v = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; v.unobserve(e.target);
      setTimeout(() => { e.target.classList.add('llena'); setTimeout(() => e.target.classList.remove('llena'), 1500); }, 900);
    }), { threshold: 1 });
    $$('main .boton').forEach(b => v.observe(b));
  }

  // ---------- Formulario de empleo
  const ficha = $('#ficha');
  if (ficha) {
    $('#vuelta').value = location.origin + '/gracias';
    const cv = $('#cv'), nota = $('#cvnota'), texto = nota.textContent, boton = $('#enviar');
    cv.addEventListener('change', () => {
      const f = cv.files[0], mal = f && (f.size > 5 * 1048576 || !/\.(pdf|docx?)$/i.test(f.name));
      nota.classList.toggle('mal', !!mal);
      nota.textContent = mal ? 'Ese archivo no vale: tiene que ser PDF o Word y pesar menos de 5 MB. Elige otro.' : f ? 'Adjunto: ' + f.name : texto;
      if (mal) cv.value = '';
    });
    ficha.addEventListener('submit', () => { if (!cv.files.length) cv.disabled = true; boton.disabled = true; $('span', boton).textContent = 'Enviando…'; });
    addEventListener('pageshow', () => { cv.disabled = false; boton.disabled = false; $('span', boton).textContent = 'Enviar mis datos'; });
  }

  // ---------- Vistas de la mochila: arrastrar o pulsar para ir de frente a espalda
  const giro = $('#giro');
  if (giro) {
    const vistas = $$('.vista', giro), mandos = $$('.mandos button', giro), zona = $('.vistas', giro); let v = 0, x0 = null;
    const pon = i => { v = Math.min(vistas.length - 1, Math.max(0, i)); vistas.forEach((e, k) => e.classList.toggle('ve', k === v)); mandos.forEach((e, k) => e.setAttribute('aria-pressed', k === v)); };
    mandos.forEach((b, i) => b.addEventListener('click', () => pon(i)));
    zona.addEventListener('pointerdown', e => { x0 = e.clientX; zona.setPointerCapture(e.pointerId); });
    zona.addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 56) { pon(v + (d < 0 ? 1 : -1)); x0 = e.clientX; } });
    ['pointerup', 'pointercancel'].forEach(n => zona.addEventListener(n, () => { x0 = null; }));
  }
  if (!$('#tomas')) return; // lo que sigue es solo de la página de inicio

  // ---------- Servicios: se abre la foto señalada, enfocada o pulsada
  const hojas = $$('.hoja'); let espera;
  const abreHoja = h => hojas.forEach(x => { const si = x === h; x.classList.toggle('abierta', si); $('button', x).setAttribute('aria-expanded', si); });
  hojas.forEach(h => {
    h.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !movil.matches) { clearTimeout(espera); espera = setTimeout(() => abreHoja(h), 90); } });
    h.addEventListener('pointerleave', () => clearTimeout(espera));
    $('button', h).addEventListener('click', () => abreHoja(h));
    $('button', h).addEventListener('focus', () => abreHoja(h));
  });
  const enMovil = () => hojas.forEach((h, i) => { const b = $('button', h); if (movil.matches) { b.tabIndex = -1; b.setAttribute('aria-expanded', true); } else { b.tabIndex = 0; b.setAttribute('aria-expanded', h.classList.contains('abierta')); } });
  movil.addEventListener('change', () => { ponMenu(false); enMovil(); }); enMovil();

  // ---------- Portada: cada foto sube y llena la pantalla, como un vaso
  const tomas = $('#tomas'), T = $$('.toma', tomas), pausa = $('#pausa');
  if (!quieto) {
    let n = 0, reloj, parado = false, visible = true;
    const lista = t => { // la foto se pide solo cuando va a hacer falta
      const i = $('img', t);
      $$('source', t).forEach(s => { if (s.dataset.srcset) { s.srcset = s.dataset.srcset; delete s.dataset.srcset; } });
      if (i.dataset.src) { i.src = i.dataset.src; delete i.dataset.src; }
      return i.decode();
    };
    const sigue = () => { clearTimeout(reloj); if (!parado && visible && !document.hidden) reloj = setTimeout(cambia, 4200); };
    const cambia = async () => {
      const antes = T[n], k = (n + 1) % T.length, ahora = T[k];
      try { await lista(ahora); } catch { return sigue(); }
      if (parado || !visible) return;
      T.forEach(t => t.classList.remove('sale')); antes.classList.remove('ve', 'entra'); antes.classList.add('sale');
      ahora.classList.add('ve', 'entra', 'zoom'); n = k;
      setTimeout(() => { antes.classList.remove('sale', 'zoom'); sigue(); }, 1200);
    };
    T[0].classList.add('zoom'); pausa.hidden = false;
    addEventListener('load', () => { sigue(); setTimeout(() => lista(T[1]).catch(() => {}), 800); });
    const estado = () => { tomas.classList.toggle('quieta', parado); sigue(); };
    pausa.addEventListener('click', () => { parado = !parado; pausa.setAttribute('aria-label', parado ? 'Reanudar las fotos' : 'Pausar las fotos'); estado(); });
    document.addEventListener('visibilitychange', sigue);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; sigue(); }, { threshold: .15 }).observe(tomas);

    // Titulares: entran por líneas la primera vez que se ven
    const lee = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); lee.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    $$('h2').forEach(h => { if ($('.l', h)) { h.dataset.l = ''; lee.observe(h); } });
  }

  // ---------- Nombres de festivales: se encienden en rosa de tres en tres, lejos unos de otros, solo mientras se ven
  const lista = $('.eventos ul');
  if (lista && !quieto) {
    const nombres = $$('li', lista); let turno = 0, usados = [];
    const enciende = () => {
      const libres = nombres.filter(n => !usados.includes(n)).sort(() => Math.random() - .5), centro = n => [n.offsetLeft + n.offsetWidth / 2, n.offsetTop * 2.2];
      const grupo = [libres[0]];
      while (grupo.length < 3) {
        let mejor = null, lejos = -1;
        libres.slice(0, 9).forEach(n => { if (grupo.includes(n)) return; const [x, y] = centro(n), d = Math.min(...grupo.map(g => { const [a, b] = centro(g); return Math.hypot(a - x, b - y); })); if (d > lejos) { lejos = d; mejor = n; } });
        grupo.push(mejor);
      }
      usados = usados.concat(grupo).slice(-12);
      grupo.forEach((n, i) => setTimeout(() => { n.classList.add('luz'); setTimeout(() => n.classList.remove('luz'), 1300); }, i * 220));
    };
    new IntersectionObserver(([e]) => {
      clearInterval(turno); if (e.isIntersecting) { enciende(); turno = setInterval(() => { if (!document.hidden) enciende(); }, 1700); }
    }, { threshold: .25 }).observe(lista);
  }

  // ---------- Fotos de mochilas: pasan solas con el scroll; al pulsar una se abre en grande
  const tira = $('#tira'), fila = $('#tira ul'), fotos = $$('button', tira), visor = $('#visor');
  let cual = 0;
  const muestra = i => { cual = (i + fotos.length) % fotos.length; const f = $('#vfoto'); const t = $('img', fotos[cual]); f.src = (t.currentSrc || t.src).replace('-m.', '.').replace(/\?.*/, ''); f.alt = fotos[cual].getAttribute('aria-label').replace('Ampliar: ', ''); $('#vcuenta').textContent = (cual + 1) + ' de ' + fotos.length; };
  fotos.forEach((b, i) => b.addEventListener('click', () => { muestra(i); visor.showModal(); document.body.style.overflow = 'hidden'; }));
  $('.vcierra').addEventListener('click', () => visor.close()); $('.vantes').addEventListener('click', () => muestra(cual - 1)); $('.vsigue').addEventListener('click', () => muestra(cual + 1));
  visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
  visor.addEventListener('close', () => { document.body.style.overflow = ''; fotos[cual].focus({ preventScroll: true }); if (m.sola) ensena(cual); else fotos[cual].scrollIntoView({ inline: 'center', block: 'nearest' }); });
  visor.addEventListener('keydown', e => { if (e.key === 'ArrowRight') muestra(cual + 1); if (e.key === 'ArrowLeft') muestra(cual - 1); });
  let dedo = 0; visor.addEventListener('touchstart', e => { dedo = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener('touchend', e => { const x = e.changedTouches[0].clientX - dedo; if (Math.abs(x) > 45) muestra(cual + (x < 0 ? 1 : -1)); });

  // ---------- Movimiento ligado al scroll: un solo bucle, y solo mientras hace falta
  const cab = $('#cab'), escala = $('#escala'), ventana = $('.ventana'), foto = $('.ventana img'), caja = $('#producto'), pieza = $('#producto img');
  let m = {}, a = 0, b = 0, d = 0, vivo = false;
  const mide = () => {
    // Las fotos pasan mientras la tira cruza la pantalla: empiezan al verse entera y acaban antes de que salga por arriba
    const sola = !movil.matches && !quieto, sobra = Math.max(0, fila.scrollWidth - document.documentElement.clientWidth);
    tira.classList.toggle('sola', sola); if (!sola) fila.style.transform = '';
    const y = scrollY, r = escala.getBoundingClientRect(), p = caja.getBoundingClientRect();
    m = { alto: innerHeight, e0: r.top + y, eh: r.height, p0: p.top + y, ph: p.height, chico: movil.matches, sola, sobra, t0: tira.getBoundingClientRect().top + y, ini: Math.max(260, innerHeight - tira.offsetHeight * .85), fin: Math.max(84, innerHeight * .19) };
  };
  const tope = v => Math.min(1, Math.max(0, v));
  const ensena = i => { const f = fotos[i].parentNode; scrollTo({ top: m.t0 - m.ini + (m.ini - m.fin) * tope((f.offsetLeft + f.offsetWidth / 2 - innerWidth / 2) / m.sobra), behavior: 'auto' }); };
  tira.addEventListener('focusin', e => { const i = fotos.indexOf(e.target); if (m.sola && i >= 0 && e.target.matches(':focus-visible')) ensena(i); });
  const paso = () => {
    const y = scrollY; cab.classList.toggle('baja', y > 40);
    if (quieto) { vivo = false; return; }
    const oa = tope((y + m.alto * .75 - m.e0) / (m.eh - m.alto * .32)), ob = m.sola ? tope((y + m.ini - m.t0) / (m.ini - m.fin)) : 0, od = tope((y + m.alto - m.p0) / (m.alto + m.ph));
    a += (oa - a) * .2; b += (ob - b) * .16; d += (od - d) * .14;
    if (Math.abs(oa - a) < .0006) a = oa; if (Math.abs(ob - b) < .0002) b = ob; if (Math.abs(od - d) < .0006) d = od;
    const q = 1 - a, v = m.chico ? 10 : 14, h = m.chico ? 5 : 22;
    ventana.style.clipPath = `inset(${(q * v).toFixed(2)}% ${(q * h).toFixed(2)}%)`;
    foto.style.transform = `scale(${(1 + q * .16).toFixed(4)})`;
    // La mochila entra ladeada desde la derecha y se endereza al llegar al centro
    const f = 1 - tope(d * 2.1), g = Math.max(0, d - .5);
    pieza.style.transform = `translate3d(${(f * f * (m.chico ? 30 : 46)).toFixed(2)}%,${(-g * 7).toFixed(2)}%,0) rotate(${(f * 15 - g * 9).toFixed(2)}deg)`;
    if (m.sola) fila.style.transform = `translate3d(${(-m.sobra * b).toFixed(1)}px,0,0)`;
    if (a !== oa || b !== ob || d !== od) requestAnimationFrame(paso); else vivo = false;
  };
  const mueve = () => { if (!vivo) { vivo = true; requestAnimationFrame(paso); } };
  new ResizeObserver(() => { mide(); mueve(); }).observe(document.body);
  addEventListener('resize', () => { mide(); mueve(); });
  addEventListener('scroll', mueve, { passive: true });
  mide(); mueve();
})();
