// Somos Barras · movimiento e interacción.
// Todo el contenido se ve aunque este archivo falle: aquí solo se añade movimiento.
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const movil = matchMedia('(max-width: 860px)').matches;
  const raiz = document.documentElement;

  // ---------- Menú del móvil
  const abre = $('#abre'), menu = $('#menu');
  const ponMenu = si => {
    abre.setAttribute('aria-expanded', si); menu.hidden = !si; document.body.style.overflow = si ? 'hidden' : '';
    $$('main, footer').forEach(e => { e.inert = si; });
  };
  abre.addEventListener('click', () => ponMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) ponMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { ponMenu(false); abre.focus(); } });
  matchMedia('(min-width: 861px)').addEventListener('change', e => { if (e.matches) ponMenu(false); });

  // ---------- Servicios: acordeón; en escritorio cambia además la foto grande
  const filas = $$('.servicio'), fotos = $$('.escena img');
  const activa = i => filas.forEach((f, k) => {
    const si = k === i; f.classList.toggle('activo', si); $('button', f).setAttribute('aria-expanded', si);
    if (i >= 0) fotos[k].classList.toggle('ver', si);
  });
  filas.forEach((f, i) => $('button', f).addEventListener('click', () => {
    const cerrar = movil && f.classList.contains('activo'); activa(cerrar ? -1 : i);
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 520);
  }));

  // ---------- Cabecera
  const cab = $('#cab');
  const alBajar = () => cab.classList.toggle('baja', scrollY > 60);
  addEventListener('scroll', alBajar, { passive: true }); alBajar();
  const enlaces = $$('.cab nav a[href^="#"]:not(.boton)');
  const ojo = new IntersectionObserver(es => es.forEach(e => {
    const a = enlaces.find(x => x.hash === '#' + e.target.id); if (a) a.classList.toggle('aqui', e.isIntersecting);
  }), { rootMargin: '-45% 0px -50% 0px' });
  enlaces.forEach(a => { const s = $(a.hash); if (s) ojo.observe(s); });

  // ---------- La caña: secuencia de imágenes que avanza con el scroll
  const TOTAL = 48, lienzo = $('#cana'), c = lienzo.getContext('2d'), carpeta = movil ? 'assets/cana/m/' : 'assets/cana/';
  const cuadros = []; let puesto = -1, pedido = 0;
  const ruta = i => carpeta + String(i).padStart(2, '0') + '.webp';
  function pinta(i) {
    pedido = i;
    // Si ese cuadro aún no ha llegado, se usa el más cercano ya cargado.
    for (let d = 0; d < TOTAL; d++) for (const k of [i - d, i + d]) if (cuadros[k]) {
      if (k !== puesto) { c.drawImage(cuadros[k], 0, 0, lienzo.width, lienzo.height); puesto = k; }
      return;
    }
  }
  function carga(orden) {
    let n = 0;
    const sigue = () => {
      if (n >= orden.length) return;
      const i = orden[n++], im = new Image(); im.src = ruta(i);
      im.decode().then(() => { cuadros[i] = im; if (Math.abs(i - pedido) <= Math.abs(puesto - pedido) || puesto < 0) pinta(pedido); }).catch(() => {}).finally(sigue);
    };
    for (let k = 0; k < 4; k++) sigue();
  }
  if (movil) { lienzo.width = 560; lienzo.height = 700; }
  if (quieto) { $('#poster').src = ruta(TOTAL - 1); lienzo.remove(); }
  else {
    // Primero uno de cada cuatro (ya se puede bajar) y después el resto.
    const paso = movil ? 2 : 1, todos = Array.from({ length: TOTAL }, (_, i) => i).filter(i => i % paso === 0 || i === TOTAL - 1);
    const antes = todos.filter((_, k) => k % 4 === 0), orden = antes.concat(todos.filter(i => !antes.includes(i)));
    const ya = () => carga(orden);
    document.readyState === 'complete' ? ya() : addEventListener('load', ya);
  }

  // ---------- Movimiento
  if (!window.gsap || !window.ScrollTrigger || quieto) { raiz.classList.remove('js'); window.SB = 1; return; }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  window.SB = 1;
  const suave = 'power3.out';

  // Entrada de la portada
  gsap.timeline({ defaults: { ease: suave } })
    .from('.grifo', { opacity: 0, duration: .8 }, 0)
    .from('.grifo', { y: 36, duration: .9, clearProps: movil ? '' : 'y' }, 0)
    .from('h1 .l>span', { yPercent: 105, duration: .8, stagger: .09 }, .1)
    .from('.sub p, .acciones > *', { opacity: 0, y: 18, duration: .6, stagger: .08 }, .35)
    .from('.cab > *', { opacity: 0, duration: .5 }, .2);

  // Portada: se abre el grifo, se llena, se cierra y deja paso a la barra real
  const estado = { f: 0 };
  gsap.timeline({ scrollTrigger: { trigger: '.portada', start: 'top top', end: 'bottom bottom', scrub: .35 } })
    .to(estado, { f: TOTAL - 1, ease: 'none', duration: 1, onUpdate: () => pinta(Math.round(estado.f)) }, 0)
    .fromTo('.grifo', { scale: 1 }, { scale: movil ? 1 : 1.1, ease: 'none', duration: 1 }, 0);

  // La fotografía real empieza como una ventana y crece hasta llenar la pantalla
  gsap.timeline({ scrollTrigger: { trigger: '.escala', start: 'top 85%', end: 'bottom bottom', scrub: .3 } })
    .fromTo('.ventana', { clipPath: movil ? 'inset(16% 14% 16% 14%)' : 'inset(20% 29% 20% 29%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power1.inOut', duration: 1 }, 0)
    .fromTo('.ventana img', { scale: 1.22 }, { scale: 1, ease: 'none', duration: 1.3 }, 0);
  gsap.from('.frase .l>span', { yPercent: 110, duration: .7, stagger: .1, ease: suave, scrollTrigger: { trigger: '.escala', start: movil ? 'top 20%' : 'top top' } });
  gsap.from('.frase .l', { scaleX: 0, transformOrigin: '0 0', duration: .6, stagger: .1, ease: suave, scrollTrigger: { trigger: '.escala', start: movil ? 'top 20%' : 'top top' } });

  // Titulares por líneas y textos que los acompañan
  $$('[data-lineas]').forEach(t => gsap.from($$('.l>span', t), { yPercent: 105, duration: .75, stagger: .09, ease: suave, scrollTrigger: { trigger: t, start: 'top 84%' } }));
  $$('[data-sube]').forEach(t => gsap.from(t, { opacity: 0, y: 22, duration: .65, ease: suave, scrollTrigger: { trigger: t, start: 'top 88%' } }));
  gsap.from('.servicio', { opacity: 0, y: 24, duration: .6, stagger: .08, ease: suave, clearProps: 'all', scrollTrigger: { trigger: '.servicios', start: 'top 82%' } });
  gsap.from('.vias>a', { opacity: 0, y: 20, duration: .6, stagger: .08, ease: suave, clearProps: 'all', scrollTrigger: { trigger: '.vias', start: 'top 86%' } });

  // Fotos: un zoom muy leve mientras cruzan la pantalla
  $$('.ventajas figure img, .casos figure img, .grande img, .cierre figure img').forEach(f =>
    gsap.fromTo(f, { scale: 1.09 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: f.parentNode, start: 'top bottom', end: 'center center', scrub: true } }));

  // Mochilas: la mochila cruza la escena hacia el público mientras el titular se aparta
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.pista', start: 'top 70%', end: 'bottom bottom', scrub: .4 } })
    .fromTo('.pieza', { x: movil ? '30vw' : '30vw', y: '14vh', rotation: 8 }, { x: movil ? '1vw' : '2vw', y: 0, rotation: -3, duration: 1 }, 0)
    .fromTo('.gigante .a', { xPercent: movil ? -8 : -14 }, { xPercent: 0, duration: .7 }, 0)
    .fromTo('.gigante .b', { xPercent: movil ? 14 : 16 }, { xPercent: 0, duration: .7 }, 0);
  gsap.from('.lado > *', { opacity: 0, y: 22, duration: .6, stagger: .09, ease: suave, scrollTrigger: { trigger: '.pista', start: 'top 25%' } });
  gsap.from('.c3 h3', { xPercent: -7, ease: 'none', scrollTrigger: { trigger: '.c3', start: 'top bottom', end: 'top 35%', scrub: true } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
