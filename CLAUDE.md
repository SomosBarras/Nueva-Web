# WEB DE SOMOS BARRAS

Web de empresa de Somos Barras (somosbarras.com): gestión de barras y mochilas de cerveza para festivales. Dueño: Sebas, que no es programador. Este repositorio es PÚBLICO: nada de claves, datos personales ni cifras de clientes.

## Cómo se publica

- Todo lo que entra en `main` se publica solo en Cloudflare Pages (proyecto `somosbarras`), en alrededor de un minuto.
- El dominio está registrado en WordPress.com (no cancelar) y sus DNS se llevan en Cloudflare. El correo es Google Workspace: no tocar los registros de correo.
- La dirección antigua de Vercel solo redirige al dominio (`vercel.json`).
- Google Search Console está dado de alta con la etiqueta `google-site-verification` de la portada (en `taller/gen.py`): si se quita, se pierde el acceso.
- `_headers` (caché y seguridad) y `_redirects` (oculta esta carpeta de trabajo) son de Cloudflare.

- `mochileros/` es la app de la tablet (somosbarras.com/mochileros/), copia del repositorio privado `control-mochileros`: se cambia allí y se copia aquí. No enlazarla desde la web ni ponerla en el sitemap.

## Cómo se edita

- Los `.html`, `sitemap.xml` y `robots.txt` son GENERADOS: no editarlos a mano.
- Textos, páginas y estructura: `taller/gen.py`. Estilos: `assets/estilo.css`. Movimiento: `assets/web.js`.
- Tras cualquier cambio, desde la raíz: `python3 taller/gen.py` (necesita Pillow). Mete los estilos en cada página y pone la huella `?h=` a cada archivo.
- Ver en local: `python3 taller/srv.py` (puerto 8124). Prueba completa: `python3 taller/fin.py` (necesita Playwright; deja capturas en /tmp/w).
- Cada foto va en `assets/fotos/` en `.webp` y `.avif` (calidad 60) con el mismo nombre. Las que tienen versión móvil llevan además `-m`.
- La letra `archivo.woff2` está recortada a caracteres latinos; la original es `taller/archivo-completo.woff2`.

## Decisiones de Sebas (no deshacer sin que lo pida)

- Negro y rosa #FF3890, logo rosa solo con el nombre. Botones con forma de vaso que se llenan de cerveza; letra en negrita en el menú.
- Portada de 4 fotos. Fotos de mochilas pasando con el scroll, sin flechas. Mochila grande de frente, sin girar (hay otras vistas en `taller/mochila-vistas`).
- Festivales sobre fondo blanco, con nombres que se encienden en rosa por grupos.
- «Únete al staff» llega por FormSubmit a hola@somosbarras.com, no a WhatsApp. No se pide el DNI.
- «Mochilas» en el menú (ordenador y móvil) abre `/mochilas-de-cerveza`, no la sección de la portada.
- Página `/mochilas-de-cerveza`: solo datos que ya estén en la portada, sin precios ni zonas.
- En `/mochilas-de-cerveza`, segunda mochila de frente con «Piedra, papel o cerveza» (montaje sobre la foto frontal) para contar que el frontal es un espacio publicitario que puede usar el evento. El visor de varias vistas se probó y Sebas lo descartó.
- La recarga de una mochila dura dos minutos.
- El alquiler de mochilas incluye el personal técnico, no los mochileros. No decir en ninguna página que van incluidos.
- El medidor de visitas de Cloudflare (Web Analytics, lo añade Cloudflare al publicar) se queda encendido.
- No publicar consumos ni datos reales de festivales. Sin precios en la web.
- Para más adelante: cifras, proceso, cobertura, formulario de presupuesto y caso real.

## Cómo trabajar

1. Cambia solo lo pedido y pruébalo en móvil y en ordenador antes de publicar; después comprueba la web publicada.
2. Pide el sí de Sebas para precios, textos legales y gastos. Lo demás, decídelo y cuéntalo.
3. Mantenla ligera: sin librerías externas, cookies ni programas de terceros (única excepción: el medidor de Cloudflare).
4. Las decisiones que duren se guardan aquí, sustituyendo la antigua.

## Cómo informar a Sebas

En español, breve y sin tecnicismos: qué ha cambiado, cómo se ha comprobado, qué tiene que decidir y una idea para aprender.
