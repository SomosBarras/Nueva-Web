from urllib.parse import quote
from PIL import Image
D='assets/fotos/'
wa=lambda t:'https://wa.me/34661667318?text='+quote(t)
W=wa('Hola, quiero hablar de mi evento. Fecha: / Recinto: / Aforo:');WM=wa('Hola, quiero información de las mochilas para mi evento.')
FL='<svg class="flecha" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12 5l7 7-7 7"/></svg>'
def im(n,alt,extra='',sizes='',m=None,pic=True):
    w,h=Image.open(D+n+'.webp').size; ss=f' srcset="{D}{n}-m.webp {m}w, {D}{n}.webp {w}w" sizes="{sizes}"' if m else ''
    av=f'{D}{n}-m.avif {m}w, {D}{n}.avif {w}w" sizes="{sizes}' if m else f'{D}{n}.avif'
    i=f'<img src="{D}{n}.webp"{ss} width="{w}" height="{h}" alt="{alt}" decoding="async"{extra}>'
    return f'<picture><source type="image/avif" srcset="{av}">{i}</picture>' if pic else i
LZ=' loading="lazy"'
L=lambda t:f'<span class="l"><span>{t}</span></span>'
tom=[('h1','Camarero tirando una caña al atardecer en un festival'),('h3','Dos montadores de Somos Barras preparan los grifos frente al escenario'),('h4','Tanques de cerveza y grifos preparados para el montaje'),('h2','Mochila de Somos Barras con el lema La barra está lejos, yo no')]
MV='(max-width:760px),(max-aspect-ratio:4/5)'
def toma(i,n,a):
    d='' if i==0 else 'data-'
    return (f'<picture class="toma{" ve" if i==0 else ""}"><source media="{MV}" type="image/avif" {d}srcset="{D}{n}-v.avif"><source media="{MV}" {d}srcset="{D}{n}-v.webp"><source type="image/avif" {d}srcset="{D}{n}.avif">'
      f'<img {d}src="{D}{n}.webp" width="2200" height="1467" alt="{a if i==0 else ""}"{" fetchpriority=high" if i==0 else ""} decoding="async"></picture>')
hero=''.join(toma(i,n,a) for i,(n,a) in enumerate(tom))
sv=[('Sistema propio de diseño de espacios','Diseñamos tu barra en 3D antes de montarla: dónde va cada mostrador, cada grifo y cada paso.','s1','Diseño en 3D de una barra de 360 grados de Somos Barras, vista desde arriba'),
('Dirección técnica','Gestión de la operativa en el recinto y logística integral, de la primera descarga al desmontaje.','s2','Responsable de Somos Barras con radio dirigiendo el montaje'),
('Auditoría de stock','Sistemas de control propios y transparencia total sobre el producto del evento.','s3','Camión abierto con decenas de barriles de cerveza a su llegada al recinto'),
('Consultoría 360','Análisis de los datos después del evento, para decidir mejor el siguiente.','s4','El equipo de Somos Barras repasando el plan del evento sobre el papel')]
ser=''.join(f'''<li class="hoja{' abierta' if i==0 else ''}">{im(f,a,LZ,'(max-width:760px) 82vw, 50vw',{'s1':900,'s3':900,'s4':900}.get(f,720))}<div class="pie"><h3><button type="button" aria-expanded="{'true' if i==0 else 'false'}" aria-controls="s{i}">{t}</button></h3><p id="s{i}">{d}</p></div></li>
''' for i,(t,d,f,a) in enumerate(sv))
ti=['Mochilero de Somos Mochilas cobrando una cerveza entre el público, al atardecer','Recarga de una mochila de Somos Mochilas en el punto de base','El equipo revisa el grifo de una mochila antes de salir a servir','Mochilero sirviendo entre el público de un festival','Mochila rosa con el lema No me sigas, ¡pídeme una!','Manos llenando un vaso con la pistola de la mochila','Mochila rosa con el lema Más fría que el corazón de tu ex','Tanqueta de cerveza preparada para recargar','Mochila rosa con el lema Piedra, papel o cerveza']
tira=''.join(f'<li><button type="button" aria-label="Ampliar: {a}">{im(f"t{(i-1)%10}-m","",LZ)}</button></li>' for i,a in enumerate(ti) if i not in (1,3,5))
nom="Warm Up|Low Festival|Spring Festival|Vibra Mahou|Nostalgia Milenial|Love the 90’s|Oasis|Hombres G|Melendi|Maná|Andy y Lucas|Robe|Leiva|Bryan Adams|Maka|Beret|Amaral|Cruz Cafuné|Mikel Izal|Arde Bogotá|Loquillo|Rels B|Ojete Calor|Viva Suecia|Guitarricadelafuente".split('|')
h=f'''<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<link rel="canonical" href="https://somosbarras.com/">
<meta name="google-site-verification" content="ZC_RPlaSBKuB3iGexjhtQrLE_FJfj3uALwtbWkf17Tw">
<title>Gestión de barras y mochilas de cerveza para festivales | Somos Barras</title>
<meta name="description" content="Montamos y gestionamos las barras de festivales, conciertos y grandes eventos: diseño en 3D, equipo, control de stock y mochilas dispensadoras de cerveza.">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="Somos Barras"><meta property="og:title" content="Gestión de barras y mochilas de cerveza para festivales | Somos Barras"><meta property="og:description" content="Montamos y gestionamos las barras de festivales, conciertos y grandes eventos: diseño en 3D, equipo, control de stock y mochilas dispensadoras de cerveza."><meta property="og:url" content="https://somosbarras.com/"><meta property="og:image" content="https://somosbarras.com/assets/compartir.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Camarero de Somos Barras tirando una caña en un festival"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{{"@context":"https://schema.org","@graph":[{{"@type":"ProfessionalService","@id":"https://somosbarras.com/#empresa","name":"Somos Barras","url":"https://somosbarras.com/","logo":"https://somosbarras.com/assets/icono.png","image":"https://somosbarras.com/assets/compartir.jpg","description":"Montamos y gestionamos las barras de festivales, conciertos y grandes eventos: diseño en 3D, equipo, control de stock y mochilas dispensadoras de cerveza.","telephone":"+34661667318","email":"hola@somosbarras.com","areaServed":{{"@type":"Country","name":"España"}},"sameAs":["https://www.instagram.com/somosbarras_/"],"makesOffer":[{{"@type":"Offer","itemOffered":{{"@type":"Service","name":"Gestión de barras para festivales y eventos","description":"Planificación, montaje, equipo y servicio de barras en festivales, conciertos y grandes eventos."}}}},{{"@type":"Offer","itemOffered":{{"@type":"Service","name":"Mochilas dispensadoras de cerveza","description":"Mochilas de 11 litros para servir cerveza fría entre el público. El alquiler incluye el personal técnico."}}}},{{"@type":"Offer","itemOffered":{{"@type":"Service","name":"Diseño de barras en 3D","description":"Diseño del espacio de barra en 3D antes del montaje."}}}},{{"@type":"Offer","itemOffered":{{"@type":"Service","name":"Auditoría de stock","description":"Control del producto y del consumo del evento."}}}},{{"@type":"Offer","itemOffered":{{"@type":"Service","name":"Consultoría 360","description":"Análisis de los datos después del evento."}}}}]}},{{"@type":"WebSite","@id":"https://somosbarras.com/#web","url":"https://somosbarras.com/","name":"Somos Barras","inLanguage":"es","publisher":{{"@id":"https://somosbarras.com/#empresa"}}}}]}}</script>
<meta name="theme-color" content="#000000"><link rel="icon" href="assets/icono.png"><link rel="apple-touch-icon" href="assets/icono.png">
<link rel="preload" href="assets/archivo.woff2" as="font" type="font/woff2" crossorigin>
<style>/*CSS*/</style><script type="speculationrules">{{"prerender":[{{"where":{{"href_matches":"/*"}},"eagerness":"moderate"}}]}}</script><script>document.documentElement.classList.add('js')</script></head><body>
<a class="saltar" href="#como">Saltar al contenido</a>
<header class="cab" id="cab">
<button class="abre" id="abre" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menú"><span></span><span></span></button>
<nav class="izq" aria-label="Secciones"><a href="#servicios">Servicios</a><a href="#mochilas">Mochilas</a><a href="#eventos">Eventos</a></nav>
<a class="logo" href="#inicio" translate="no"><img src="assets/logo.webp" width="720" height="79" alt="Somos Barras, inicio"></a>
<nav class="der" aria-label="Empresa"><a href="#equipo">Equipo</a><a class="solo-ancho" href="/empleo">Únete al staff</a><a class="boton chico" href="#contacto">Contacto</a></nav>
</header>
<nav class="menu" id="menu" aria-label="Menú" hidden><a href="#servicios">Servicios</a><a href="#mochilas">Mochilas</a><a href="#eventos">Eventos</a><a href="#equipo">Equipo</a><a href="#contacto">Contacto</a><a class="peq" href="/empleo">Únete al staff</a></nav>
<main>
<section class="portada" id="inicio"><div class="tomas" id="tomas">{hero}</div>
<div class="ancho mensaje"><h1>{L('Cada barra.')}{L('Bajo control.')}</h1>
<p>Planificamos, coordinamos y gestionamos el servicio de bebidas de festivales y grandes eventos.</p>
<div class="acciones"><a class="boton" href="{W}">Hablemos de tu evento{FL}</a><a class="enlace" href="#como">Ver cómo trabajamos</a></div></div>
<button class="pausa" id="pausa" type="button" aria-label="Pausar las fotos" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M8 5v14M16 5v14"/><path class="p2" d="M8 5l11 7-11 7z"/></svg></button></section>
<section class="como" id="como"><div class="ancho entrada"><h2>{L('No servimos copas.')}{L('Diseñamos flujos.')}</h2>
<p>Hemos sustituido la improvisación por un sistema propio: tecnología y una auditoría precisa para que cada litro se convierta en beneficio, con más de 5 años de operativa detrás.</p></div>
<ul class="hojas" id="servicios" aria-label="Servicios">{ser}</ul></section>
<section class="escala" id="escala"><div class="marco"><div class="ventana"><picture><source media="(max-width:760px)" type="image/avif" srcset="{D}operativa-v.avif"><source media="(max-width:760px)" srcset="{D}operativa-v.webp"><source type="image/avif" srcset="{D}operativa.avif">{im('operativa','Barra de Somos Barras en pleno servicio en el Spring Festival, con el público esperando y el equipo sirviendo',LZ,pic=False)}</picture></div>
<p class="frase"><span>En un evento de 20.000 personas,</span><span>cada segundo cuenta.</span></p></div></section>
<section class="mochilas" id="mochilas"><div class="ancho ficha"><div class="texto"><h2>{L('Somos')}{L('Mochilas')}</h2>
<p>Mochilas dispensadoras de cerveza que descargan la barra en hora punta. El público bebe sin hacer cola ni perderse el concierto.</p><div class="acciones"><a class="boton" href="{WM}">Pedir información{FL}</a><a class="enlace" href="/mochilas-de-cerveza">Cómo funcionan las mochilas</a></div></div>
<div class="producto" id="producto">{im('producto','Mochila dispensadora de cerveza rosa con el lema La barra está lejos, yo no',LZ,'(max-width:760px) 64vw, 40vw',560)}</div></div>
<div class="tira" id="tira"><ul aria-label="Fotos de las mochilas en festivales">{tira}</ul></div>
<dl class="ancho datos"><div><dt>Llegan donde no llega la barra</dt><dd>El mochilero sirve dentro de la pista, entre el público.</dd></div><div><dt>11&nbsp;litros, servidos a 4 o 5&nbsp;°C</dt><dd>Cada mochila lleva su tanqueta fría y sus vasos.</dd></div><div><dt>Recarga en uno o dos minutos</dt><dd>El equipo de base se coordina con tu responsable de hostelería.</dd></div></dl></section>
<section class="eventos" id="eventos"><div class="ancho"><h2>Festivales y conciertos en los que hemos trabajado</h2><ul translate="no">{''.join(f'<li>{n}</li>' for n in nom)}</ul></div></section>
<section class="equipo" id="equipo"><figure>{im('equipo','El equipo de Somos Barras reunido, de espaldas, repasando la planificación antes de un evento',LZ,'(max-width:760px) 100vw, 60vw',900)}</figure>
<div class="caja"><h2>{L('El equipo detrás')}{L('de cada barra')}</h2><p>Las personas que montan, dirigen y desmontan, conectadas por radio durante todo el evento.</p><a class="boton" href="/empleo">Únete al staff{FL}</a></div></section>
<section class="abrazo"><picture><source media="{MV}" type="image/avif" srcset="{D}abrazo-v.avif"><source media="{MV}" srcset="{D}abrazo-v.webp"><source type="image/avif" srcset="{D}abrazo.avif">{im('abrazo','Un compañero de Coca-Cola abraza a un miembro de Somos Barras mientras caminan hacia el escenario',LZ,pic=False)}</picture><p>Codo con codo con cada proveedor.</p></section>
<section class="contacto" id="contacto"><div class="ancho"><h2>{L('Tu próximo evento')}{L('empieza aquí.')}</h2>
<p>¿Organizas un festival o un concierto? Cuéntanos la fecha, el recinto y el aforo.</p>
<div class="vias"><a href="{W}"><span>WhatsApp</span><b>Escríbenos ahora</b>{FL}</a><a href="tel:+34661667318"><span>Teléfono</span><b>661&nbsp;66&nbsp;73&nbsp;18</b>{FL}</a><a href="mailto:hola@somosbarras.com"><span>Correo</span><b>hola@somosbarras.com</b>{FL}</a><a href="https://www.instagram.com/somosbarras_/" target="_blank" rel="noopener"><span>Instagram</span><b>@somosbarras_</b>{FL}</a></div></div></section>
</main>
<dialog class="visor" id="visor" aria-label="Foto ampliada"><img id="vfoto" alt=""><p id="vcuenta" aria-live="polite"></p><button type="button" class="vcierra" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button><button type="button" class="vantes" aria-label="Foto anterior">{FL}</button><button type="button" class="vsigue" aria-label="Foto siguiente">{FL}</button></dialog>
<footer><div class="ancho"><img src="assets/logo.webp" width="720" height="79" alt="Somos Barras" loading="lazy"><p>© 2026 Somos Barras</p><nav aria-label="Pie"><a class="ig" href="https://www.instagram.com/somosbarras_/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle class="p" cx="17.3" cy="6.7" r="1.2"/></svg>Instagram</a><a href="/aviso-legal">Aviso legal</a><a href="/politica-de-privacidad">Privacidad</a><a href="/politica-de-cookies">Cookies</a></nav></div></footer>
<script src="assets/web.js" defer></script></body></html>'''
open('index.html','w').write(h)

cab=h[h.index('<header'):h.index('<main>')].replace('href="#','href="/#').replace('class="cab" id="cab"','class="cab baja" id="cab" data-fija')
pie=h[h.index('<footer>'):]
def pagina(f,titulo,desc,cuerpo):
    u='https://somosbarras.com/'+f[:-5]; q='<meta name="robots" content="noindex">' if f in('gracias.html','404.html') else f'<link rel="canonical" href="{u}">'
    c=h[:h.index('<link rel="canonical"')]+q+f'\n<title>{titulo} | Somos Barras</title><meta name="description" content="{desc}"><meta property="og:type" content="website"><meta property="og:site_name" content="Somos Barras"><meta property="og:title" content="{titulo} | Somos Barras"><meta property="og:description" content="{desc}"><meta property="og:url" content="{u}"><meta property="og:image" content="https://somosbarras.com/assets/compartir.jpg"><meta name="twitter:card" content="summary_large_image">\n'+h[h.index('<meta name="theme-color"'):h.index('<a class="saltar"')]
    open(f,'w').write(c+'<a class="saltar" href="#contenido">Saltar al contenido</a>'+cab+f'<main id="contenido">{cuerpo}</main>'+pie)
T='Sebastián Hoyos Rivera'; NIF='55176401E'; DOM='C/ Juan de Juanes, 1, 2.º D, 03009 Alicante'; M='<a href="mailto:hola@somosbarras.com">hola@somosbarras.com</a>'; TEL='<a href="tel:+34661667318">661&nbsp;66&nbsp;73&nbsp;18</a>'
puestos=['Camarero/a','Jefe/a de barra','Mochilero/a','Montaje y logística','Staff']
pagina('empleo.html','Trabajo de camarero en festivales: únete al staff','Trabaja de camarero, mochilero o montador en festivales y conciertos con Somos Barras. Deja tus datos y tu currículum en un minuto.',f'''
<section class="empleo"><div class="foto">{im('staff','El equipo de Somos Barras repasa la planificación entre risas antes de un evento',' fetchpriority="high"','(max-width:900px) 100vw, 46vw',1000)}<div class="rotulo"><h1>Únete al staff</h1><p>Festivales y conciertos, detrás de la barra o con una mochila entre el público.</p></div></div>
<form id="ficha" action="https://formsubmit.co/hola@somosbarras.com" method="post" enctype="multipart/form-data">
<p class="nota">Déjanos tus datos en un minuto. Te llamaremos cuando haya un evento que encaje contigo.</p>
<fieldset><legend>¿De qué te gustaría trabajar?</legend><div class="opciones">{''.join(f'<label><input type="radio" name="Puesto" value="{p}" required><span>{p}</span></label>' for p in puestos)}</div></fieldset>
<div class="campo"><label for="nombre">Nombre y apellidos</label><input id="nombre" name="Nombre" type="text" autocomplete="name" required></div>
<div class="dos"><div class="campo"><label for="tel">Teléfono</label><input id="tel" name="Telefono" type="tel" inputmode="tel" autocomplete="tel" pattern="[0-9 +]{{9,16}}" title="Escribe un teléfono de 9 cifras" required></div>
<div class="campo"><label for="correo">Correo electrónico</label><input id="correo" name="email" type="email" autocomplete="email" spellcheck="false" required></div></div>
<div class="campo"><label for="exp">Cuéntanos tu experiencia <i>(opcional)</i></label><textarea id="exp" name="Experiencia" rows="3" maxlength="1200" placeholder="Eventos, bares, montaje…"></textarea></div>
<div class="campo"><label for="cv">Currículum <i>(opcional)</i></label><input id="cv" name="attachment" type="file" accept=".pdf,.doc,.docx" aria-describedby="cvnota"><p id="cvnota" aria-live="polite">PDF o Word, máximo 5&nbsp;MB.</p></div>

<label class="marca"><input type="checkbox" name="Mayor de edad" value="Sí" required><span>Tengo 18 años o más.</span></label>
<label class="marca"><input type="checkbox" name="Privacidad" value="Aceptada" required><span>He leído la <a href="/politica-de-privacidad" target="_blank" rel="noopener">política de privacidad</a> y acepto que Somos Barras guarde mis datos hasta un año para avisarme de trabajos.</span></label>
<input type="hidden" name="_subject" value="Nueva candidatura desde la web"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false"><input type="hidden" name="_next" id="vuelta" value="https://somosbarras.com/gracias">
<p class="trampa" aria-hidden="true"><label>No rellenes esto<input type="text" name="_honey" tabindex="-1" autocomplete="off"></label></p>
<button class="boton" type="submit" id="enviar"><span>Enviar mis datos</span>{FL}</button>
<p class="nota chica">No te pedimos el DNI. Solo hará falta si vas a trabajar con nosotros, para darte de alta.</p></form></section>''')
pagina('gracias.html','Candidatura recibida','Hemos recibido tus datos.',f'''<section class="gracias"><div class="ancho"><h1>Recibido. ¡Gracias!</h1><p>Ya tenemos tus datos. Si hay un evento que encaje contigo, te llamaremos o te escribiremos.</p><a class="boton" href="/">Volver al inicio{FL}</a></div></section>''')
def legal(f,t,d,c): pagina(f,t,d,f'<article class="legal"><h1>{t}</h1><p class="fecha">Última actualización: 26 de diciembre de 2026</p>{c}<nav class="otras" aria-label="Textos legales"><a href="/aviso-legal">Aviso legal</a><a href="/politica-de-privacidad">Privacidad</a><a href="/politica-de-cookies">Cookies</a></nav></article>')
legal('aviso-legal.html','Aviso legal','Datos del titular y condiciones de uso de la web de Somos Barras.',f'''
<h2>Quién está detrás de esta web</h2><dl class="datos-legales"><div><dt>Titular</dt><dd>{T}</dd></div><div><dt>Nombre comercial</dt><dd>Somos Barras y Somos Mochilas</dd></div><div><dt>NIF</dt><dd>{NIF}</dd></div><div><dt>Domicilio</dt><dd>{DOM}</dd></div><div><dt>Correo</dt><dd>{M}</dd></div><div><dt>Teléfono</dt><dd>{TEL}</dd></div></dl>
<p>Facilitamos estos datos en cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI).</p>
<h2>Para qué sirve</h2><p>Esta web presenta nuestros servicios de gestión de barras y de mochilas dispensadoras de bebida para eventos, y permite contactar con nosotros o presentar una candidatura. No vendemos nada a través de ella: la información no es una oferta contractual, y las condiciones de cada servicio se acuerdan en su presupuesto.</p>
<h2>Uso de la web</h2><p>Puedes navegar libremente. Te pedimos que hagas un uso lícito, que no intentes dañar ni saturar la web y que los datos que nos envíes sean tuyos y verdaderos.</p>
<h2>Contenidos e imágenes</h2><p>Los textos, el diseño, los logotipos y las fotografías de esta web pertenecen a su titular o se usan con autorización. No se pueden copiar ni utilizar con fines comerciales sin permiso por escrito.</p>
<p>Los nombres de festivales, artistas y marcas pertenecen a sus propietarios. Se mencionan solo para informar de eventos en los que hemos trabajado, y no implican patrocinio ni acuerdo con ellos.</p>
<p>Si apareces en una fotografía y quieres que la retiremos, escríbenos a {M}.</p>
<h2>Responsabilidad y enlaces</h2><p>Procuramos que la información esté al día y que la web funcione bien, aunque no podemos garantizar que esté siempre disponible o libre de errores. Si enlazamos a otras webs o aplicaciones, como WhatsApp, su contenido y sus condiciones dependen de sus responsables.</p>
<h2>Ley aplicable</h2><p>Se aplica la ley española. Los conflictos se resolverán en los juzgados y tribunales que correspondan según la ley. Si eres consumidor, podrás acudir a los de tu domicilio.</p>''')
legal('politica-de-privacidad.html','Política de privacidad','Qué datos personales trata Somos Barras, para qué, durante cuánto tiempo y cómo ejercer tus derechos.',f'''
<p class="resumen">En resumen: solo usamos los datos que nos das tú, para contestarte o para valorar tu candidatura. No los vendemos y puedes pedirnos que los borremos cuando quieras.</p>
<h2>Quién es el responsable</h2><p>{T}, con NIF {NIF} y nombre comercial Somos Barras. Domicilio: {DOM}. Correo: {M}. Teléfono: {TEL}.</p>
<h2>Qué datos usamos, para qué y por qué podemos hacerlo</h2>
<h3>Si nos escribes o nos llamas</h3><p>Usamos tu nombre, tus datos de contacto y lo que nos cuentes de tu evento para responderte y prepararte un presupuesto. La base legal es aplicar, a petición tuya, medidas previas a un contrato (artículo 6.1.b del RGPD) o nuestro interés legítimo en atender consultas (artículo 6.1.f).</p>
<h3>Si quieres trabajar con nosotros</h3><p>Usamos tu nombre, teléfono, correo, puesto, experiencia y, si lo adjuntas, tu currículum, para valorar tu candidatura (artículo 6.1.b). Los guardamos para avisarte de futuros eventos porque nos das tu consentimiento (artículo 6.1.a), que puedes retirar en cualquier momento. No incluyas datos de salud ni otra información delicada: no la necesitamos.</p>
<h3>Al visitar la web</h3><p>El servidor registra datos técnicos, como la dirección IP, para que la página funcione y sea segura (artículo 6.1.f). También contamos las visitas con Cloudflare Web Analytics, sin cookies, para saber qué páginas se ven y mejorar la web (artículo 6.1.f). Lo explicamos en la <a href="/politica-de-cookies">política de cookies</a>.</p>
<h2>Cuánto tiempo los guardamos</h2><ul><li><b>Candidaturas:</b> un año como máximo desde que nos las envías.</li><li><b>Consultas y presupuestos:</b> el tiempo necesario para atenderlos.</li><li><b>Si llegamos a trabajar juntos:</b> los plazos que exigen las leyes fiscales, laborales y mercantiles.</li></ul>
<h2>Quién más puede verlos</h2><p>No vendemos ni cedemos tus datos, salvo obligación legal. Nos ayudan estos proveedores, que los tratan para prestarnos su servicio:</p><ul><li><b>Cloudflare:</b> alojamiento de la web, gestión del dominio y recuento de visitas.</li><li><b>FormSubmit:</b> envío del formulario de empleo a nuestro correo.</li><li><b>Google Workspace:</b> correo electrónico.</li><li><b>WhatsApp:</b> solo si eliges escribirnos por ahí, según sus propias condiciones.</li></ul><p>Algunos pueden tratar datos fuera del Espacio Económico Europeo. Puedes pedirnos información sobre las garantías que se aplican.</p>
<h2>Tus derechos</h2><p>Puedes pedirnos acceder a tus datos, corregirlos, borrarlos, limitar su uso, oponerte o llevártelos a otro sitio, y retirar tu consentimiento. Escríbenos a {M} y dinos qué necesitas. Como norma general no hace falta que envíes una copia del DNI; solo te pediremos algún dato más si tenemos dudas razonables sobre tu identidad.</p><p>Si crees que no lo hemos hecho bien, puedes reclamar ante la <a href="https://www.aepd.es" rel="noopener">Agencia Española de Protección de Datos</a>.</p>
<h2>Decisiones automáticas</h2><p>No tomamos decisiones automáticas ni elaboramos perfiles. Las candidaturas las lee una persona.</p>''')
legal('politica-de-cookies.html','Política de cookies','Esta web no usa cookies. Contamos las visitas con una herramienta de Cloudflare que tampoco las usa.',f'''
<p class="resumen">Esta web no usa cookies. Por eso no te sale ningún aviso para aceptarlas. Sí contamos las visitas, con una herramienta que tampoco las usa.</p>
<h2>Qué es una cookie</h2><p>Es un pequeño archivo que una web guarda en tu navegador para recordar algo sobre ti o tu visita.</p>
<h2>Qué hacemos nosotros</h2><p>No instalamos cookies propias ni de otras empresas, y no usamos publicidad.</p>
<h2>Cómo contamos las visitas</h2><p>Usamos Cloudflare Web Analytics, una herramienta de la misma empresa que aloja la web. Nos sirve para saber cuántas visitas hay, qué páginas se ven y si cargan rápido. Según explica Cloudflare, no usa cookies ni guarda nada en tu navegador para medir, y no te identifica por tu dirección IP ni por los datos de tu navegador.</p>
<h2>Cuando sales de esta web</h2><p>Si pulsas un botón de WhatsApp o envías el formulario de empleo, que pasa por FormSubmit, entras un momento en servicios de otras empresas que pueden usar sus propias cookies.</p>
<h2>Si algo cambia</h2><p>Si más adelante añadimos cookies que necesiten tu permiso, te lo pediremos antes y actualizaremos esta página. Para cualquier duda, escríbenos a {M}.</p>''')

# Página de mochilas: solo datos que ya están en la portada. Sin precios ni zonas
pasos=[('t1','50% 50%','Un compañero de base prepara la mochila de un mochilero bajo la carpa','Sale preparada','Nuestros técnicos dejan cada mochila con su tanqueta fría y sus vasos.'),
('t9','50% 100%','Mochilero de Somos Mochilas atendiendo a un cliente entre el público de un festival, al atardecer','Sirve entre el público','El mochilero entra en la pista y tira la cerveza allí mismo. Nadie hace cola ni se pierde el concierto.'),
('t6','50% 100%','Tanqueta de cerveza preparada para recargar una mochila','Recarga y vuelve','La recarga dura uno o dos minutos. Nuestros técnicos se coordinan con tu responsable de hostelería.')]
dudas=[('¿El alquiler incluye personal?','Incluye a nuestros técnicos, que preparan y recargan las mochilas durante el evento. Los mochileros que sirven en la pista no están incluidos.'),
('¿Sustituyen a la barra?','No. La descargan en hora punta y llegan donde ella no llega. Si también necesitas la barra, <a href="/#servicios">la diseñamos y la gestionamos</a>.'),
('¿Cuántas mochilas necesita mi evento?','Depende del aforo, del recinto y de los horarios. Cuéntanos cómo es tu evento y te hacemos una propuesta.'),
('¿Cómo pido presupuesto?',f'Escríbenos por <a href="{WM}">WhatsApp</a> o a <a href="mailto:hola@somosbarras.com">hola@somosbarras.com</a> con la fecha, el recinto y el aforo.')]
vistas=[('Frente','Mochila de cerveza rosa vista de frente, con el lema La barra está lejos, yo no'),('Tres cuartos','La mochila girada un poco, con las correas a la vista'),('Lateral','La mochila de lado, con la manguera y el grifo'),('Espalda','La espalda de la mochila, con el respaldo acolchado, las correas y el grifo')]
contacto=h[h.index('<section class="contacto"'):h.index('</main>')].replace(W,WM)
pagina('mochilas-de-cerveza.html','Alquiler de mochilas de cerveza para festivales','Alquiler de mochilas de cerveza para festivales y conciertos, con técnicos incluidos. 11 litros a 4 o 5 °C, para servir entre el público. Pide presupuesto.',f'''
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Service","name":"Alquiler de mochilas de cerveza para festivales y conciertos","serviceType":"Alquiler de mochilas dispensadoras de cerveza con personal técnico","description":"Mochilas de 11 litros para servir cerveza fría entre el público. El alquiler incluye el personal técnico, no los mochileros.","url":"https://somosbarras.com/mochilas-de-cerveza","provider":{{"@type":"ProfessionalService","@id":"https://somosbarras.com/#empresa","name":"Somos Barras","url":"https://somosbarras.com/","telephone":"+34661667318"}}}}</script>
<section class="portada pm"><div class="tomas"><picture class="toma ve"><source media="{MV}" type="image/avif" srcset="{D}h2-v.avif"><source media="{MV}" srcset="{D}h2-v.webp"><source type="image/avif" srcset="{D}h2.avif"><img src="{D}h2.webp" width="2400" height="1350" alt="Mochilero de Somos Barras entre el público con el lema La barra está lejos, yo no" fetchpriority="high" decoding="async"></picture></div>
<div class="ancho mensaje"><h1>{L('Mochilas')}{L('de cerveza para')}{L('festivales')}</h1>
<p>Alquílalas con nuestros técnicos para tu festival o concierto. Descargan la barra en hora punta.</p>
<div class="acciones"><a class="boton" href="{WM}">Pedir presupuesto{FL}</a><a class="enlace" href="#funciona">Ver cómo funcionan</a></div></div></section>
<section class="funciona" id="funciona"><div class="ancho"><h2>De la base a la pista, y vuelta</h2>
<ol>{''.join(f'<li>{im(f,a,LZ+f' style="object-position:{o}"','(max-width:760px) 100vw, 33vw',Image.open(D+f+'-m.webp').width)}<h3>{t}</h3><p>{d}</p></li>' for f,o,a,t,d in pasos)}</ol></div></section>
<section class="lleva"><div class="ancho ficha"><div class="texto"><h2>Qué lleva cada mochila</h2>
<dl><div><dt>11&nbsp;litros</dt><dd>de cerveza en su tanqueta fría, y los vasos para servirla.</dd></div><div><dt>4 o 5&nbsp;°C</dt><dd>es la temperatura a la que se sirve cada vaso.</dd></div><div><dt>Un lema</dt><dd>que se lee de lejos, para que el público sepa a quién pedir.</dd></div></dl></div>
<div class="giro" id="giro"><div class="vistas">{''.join(f'<div class="vista{" ve" if i==1 else ""}">{im(f"v{i}",a,LZ+' draggable="false"',"(max-width:760px) 90vw, 40vw",600)}</div>' for i,(n,a) in enumerate(vistas,1))}</div>
<div class="mandos" role="group" aria-label="Vistas de la mochila">{''.join(f'<button type="button" aria-pressed="{"true" if i==0 else "false"}">{n}</button>' for i,(n,a) in enumerate(vistas))}</div></div></div>
<ul class="ancho lemas" aria-label="Mochilas en festivales">{''.join(f'<li>{im(f,a,LZ,"(max-width:760px) 72vw, 33vw",Image.open(D+f+"-m.webp").width)}</li>' for f,a in (('t3',ti[4]),('t5',ti[6]),('t7',ti[8])))}</ul></section>
<section class="dudas"><div class="ancho"><h2>Antes de pedirlas</h2><dl>{''.join(f'<div><dt>{q}</dt><dd>{a}</dd></div>' for q,a in dudas)}</dl></div></section>
{contacto}''')

pagina('404.html','Página no encontrada','Esta página no existe.','<section class="gracias"><div class="ancho"><h1>Aquí no hay barra.</h1><p>Esta página no existe o ha cambiado de sitio.</p><a class="boton" href="/">Volver al inicio</a></div></section>')
# Último paso: estilos dentro de la página y cada archivo con su huella, para que el navegador lo guarde un año sin quedarse antiguo
import re,hashlib,glob,os
def huella(m):
    r=m[1]; return f"/{r}?h={hashlib.md5(open(r,'rb').read()).hexdigest()[:8]}"
css=re.sub(r'/\*.*?\*/','',open('assets/estilo.css').read(),flags=re.S).replace('url(archivo.woff2)','url(assets/archivo.woff2)').replace('\n','').strip()
for f in glob.glob('*.html'):
    x=open(f).read().replace('/*CSS*/',css)
    x=x.replace('</head><body>','</head><body><!--email_off-->').replace('</body>','<!--/email_off--></body>')
    x=re.sub(r'(?<![\w/.])/?(assets/[\w./-]+\.(?:webp|avif|png|woff2|js))',huella,x)
    open(f,'w').write(x)
P=['','mochilas-de-cerveza','empleo','aviso-legal','politica-de-privacidad','politica-de-cookies']
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>https://somosbarras.com/{p}</loc></url>\n' for p in P)+'</urlset>\n')
open('robots.txt','w').write('User-agent: *\nAllow: /\n\nSitemap: https://somosbarras.com/sitemap.xml\n')
