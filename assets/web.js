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
      const s = $('source', t), i = $('img', t);
      if (s.dataset.srcset) { s.srcset = s.dataset.srcset; delete s.dataset.srcset; }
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

  // ---------- Fotos de mochilas: flechas, arrastre con el ratón y visor a pantalla completa
  const tira = $('#tira'), fotos = $$('button', tira), atras = $('#antes'), adelante = $('#despues'), visor = $('#visor');
  const mandos = () => { atras.disabled = tira.scrollLeft < 8; adelante.disabled = tira.scrollLeft > tira.scrollWidth - tira.clientWidth - 8; };
  const pasa = s => tira.scrollBy({ left: s * tira.clientWidth * .7, behavior: quieto ? 'auto' : 'smooth' });
  atras.addEventListener('click', () => pasa(-1)); adelante.addEventListener('click', () => pasa(1));
  tira.addEventListener('scroll', mandos, { passive: true }); addEventListener('resize', mandos); addEventListener('load', mandos); mandos();
  let desde = null, movido = false;
  tira.addEventListener('pointerdown', e => { movido = false; if (e.pointerType === 'mouse' && e.button === 0) desde = { x: e.clientX, s: tira.scrollLeft }; });
  addEventListener('pointermove', e => { if (!desde) return; const x = e.clientX - desde.x; if (Math.abs(x) > 6) { movido = true; tira.classList.add('arrastra'); } if (movido) tira.scrollLeft = desde.s - x; });
  addEventListener('pointerup', () => { desde = null; tira.classList.remove('arrastra'); });
  tira.addEventListener('dragstart', e => e.preventDefault());
  let cual = 0;
  const muestra = i => { cual = (i + fotos.length) % fotos.length; const f = $('#vfoto'); f.src = $('img', fotos[cual]).src; f.alt = fotos[cual].getAttribute('aria-label').replace('Ampliar: ', ''); $('#vcuenta').textContent = (cual + 1) + ' de ' + fotos.length; };
  fotos.forEach((b, i) => b.addEventListener('click', () => { if (movido) return; muestra(i); visor.showModal(); document.body.style.overflow = 'hidden'; }));
  $('.vcierra').addEventListener('click', () => visor.close()); $('.vantes').addEventListener('click', () => muestra(cual - 1)); $('.vsigue').addEventListener('click', () => muestra(cual + 1));
  visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
  visor.addEventListener('close', () => { document.body.style.overflow = ''; fotos[cual].focus({ preventScroll: true }); fotos[cual].scrollIntoView({ inline: 'center', block: 'nearest' }); });
  visor.addEventListener('keydown', e => { if (e.key === 'ArrowRight') muestra(cual + 1); if (e.key === 'ArrowLeft') muestra(cual - 1); });
  let dedo = 0; visor.addEventListener('touchstart', e => { dedo = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener('touchend', e => { const x = e.changedTouches[0].clientX - dedo; if (Math.abs(x) > 45) muestra(cual + (x < 0 ? 1 : -1)); });

  // ---------- Movimiento ligado al scroll: un solo bucle, y solo mientras hace falta
  const cab = $('#cab'), escala = $('#escala'), ventana = $('.ventana'), foto = $('.ventana img'), caja = $('#producto'), pieza = $('#producto img');
  let m = {}, a = 0, d = 0, vivo = false;
  const mide = () => {
    const y = scrollY, r = escala.getBoundingClientRect(), p = caja.getBoundingClientRect();
    m = { alto: innerHeight, e0: r.top + y, eh: r.height, p0: p.top + y, ph: p.height, chico: movil.matches };
  };
  const tope = v => Math.min(1, Math.max(0, v));
  const paso = () => {
    const y = scrollY; cab.classList.toggle('baja', y > 40);
    if (quieto) { vivo = false; return; }
    const oa = tope((y + m.alto * .75 - m.e0) / (m.eh - m.alto * .32)), od = tope((y + m.alto - m.p0) / (m.alto + m.ph));
    a += (oa - a) * .2; d += (od - d) * .14;
    if (Math.abs(oa - a) < .0006) a = oa; if (Math.abs(od - d) < .0006) d = od;
    const q = 1 - a, v = m.chico ? 10 : 14, h = m.chico ? 5 : 22;
    ventana.style.clipPath = `inset(${(q * v).toFixed(2)}% ${(q * h).toFixed(2)}%)`;
    foto.style.transform = `scale(${(1 + q * .16).toFixed(4)})`;
    // La mochila entra ladeada desde la derecha y se endereza al llegar al centro
    const f = 1 - tope(d * 2.1), g = Math.max(0, d - .5);
    pieza.style.transform = `translate3d(${(f * f * (m.chico ? 30 : 46)).toFixed(2)}%,${(-g * 7).toFixed(2)}%,0) rotate(${(f * 15 - g * 9).toFixed(2)}deg)`;
    if (a !== oa || d !== od) requestAnimationFrame(paso); else vivo = false;
  };
  const mueve = () => { if (!vivo) { vivo = true; requestAnimationFrame(paso); } };
  new ResizeObserver(() => { mide(); mueve(); }).observe(document.body);
  addEventListener('resize', () => { mide(); mueve(); });
  addEventListener('scroll', mueve, { passive: true });
  mide(); mueve();
})();
