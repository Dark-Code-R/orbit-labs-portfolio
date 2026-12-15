# Orbit Labs

Landing local construida con Next.js App Router, React y TypeScript.
Marca elegida: Orbit Labs. Software, automatización, IA y herramientas pequeñas
para personas, creadores y empresas.

## Desarrollo

Requiere Node y npm.

    npm install
    npm run dev

Abre la URL que indique la terminal. Mantén un solo servidor de desarrollo
en ejecución y detenlo con Ctrl+C antes de compilar.

    npm run build
    npm start

Validación de tipos sin compilar la aplicación:

    node node_modules/typescript/bin/tsc --noEmit

## Experiencia

- Loader corto con dos cortinas rectas y una única secuencia de entrada.
- Escultura orbital local en Canvas 2D, sin motor 3D ni archivos externos.
  Limita la resolución a 1.5x y el dibujo a unos 30 fps. No dibuja fuera de
  pantalla ni con la pestaña en segundo plano.
- Selector interactivo de soluciones en el hero y laboratorio ilustrativo.
- Tarjetas de servicios con iconos de AnimateIcons; carrusel táctil en móvil
  con controles, teclado, indicadores, pausa y avance al estar visible.
- Menú móvil, secciones con entrada por scroll y proceso desplegable.
- Respeta prefers-reduced-motion. El contenido permanece accesible sin JS,
  y las cortinas no bloquean la página en ese caso.
- Fuentes servidas localmente desde public/fonts; licencias OFL incluidas.

## Contenido y contacto

La sección reúne siete proyectos con capturas reales y portadas propias en un carrusel.
Marbella Móvil muestra la cartelera, el mapa de mesas y los paneles de
administración y staff para reservas de un local en Cochabamba.
Guajojo muestra la web pública y el sistema de restaurante. Go Transfers
presenta las reservas de traslados en México. Inox Rossel y Boliganga
muestran su catálogo y portal, respectivamente. Las galerías de Sistema M&D
y TikTok Live Reader incluyen pantallas reales de Windows con datos de demo.

Los flujos del laboratorio siguen siendo ejemplos ilustrativos de soluciones.

Los enlaces de cotización añaden una sugerencia editable al formulario.
Si el visitante ya escribió su propio mensaje, no lo sobrescriben.
El botón «Cotizar por WhatsApp» abre el chat con esa descripción. El
formulario de demostración se encuentra en «Probar el formulario».

POST /api/contact conserva el backend de demostración: valida y registra
la solicitud en el log del servidor. Todavía no envía correos ni guarda
contactos en una base de datos. Conectar un servicio de correo o CRM antes
de utilizar este formulario para captar clientes en producción.

El formulario maneja fallos de red y tiempos de espera y conserva los campos
cuando falla el envío.

## Archivos principales

- app/page.tsx: narrativa y estructura de la landing.
- app/globals.css: sistema visual y responsive.
- components/brand.tsx: identidad Orbit Labs y símbolo orbital.
- components/page-effects.tsx: loader, cortinas y entradas por scroll.
- components/idea-engine.tsx y orbital-sculpture.tsx: portada interactiva.
- components/services-carousel.tsx: servicios y controles móviles.
- components/solution-lab.tsx: ejemplos de automatización.
- components/project-showcase.tsx y project-showcase.module.css: tarjetas y galerías de los proyectos.
- lib/portfolio-projects.ts: selección de imágenes, descripciones y consultas de cada proyecto.
- components/contact-form.tsx: formulario.
- components/quote-link.tsx: consulta contextual desde servicios y ejemplos.
- components/whatsapp-button.tsx: contacto flotante, con SVG local y sin widgets.
- lib/contact.ts: número de WhatsApp y mensaje inicial editable.

No se ha publicado ni conectado un dominio.

El botón de WhatsApp abre el chat con +591 62650861 y una consulta preparada.
El visitante decide cuándo enviarla. Esta vía no depende del formulario demo.
Los ajustes adicionales de SEO se retomarán cuando se defina el dominio.

## Video de presentación

La ruta `/publicidad` reproduce y permite descargar el anuncio de Orbit Labs.
El MP4 vertical de 25 segundos está en `public/videos/orbit-labs-promo.mp4`.
El carrusel de proyectos utiliza `public/videos/orbit-labs-directo-40.mp4`.
Los videos incluidos son renders listos para la web; sus archivos de edición e
intermedios se mantienen fuera de este repositorio.

## Imágenes integradas

Los originales están en `imagenes/`. `lib/portfolio-projects.ts` importa solo
las 46 imágenes seleccionadas, que Next Image adapta al tamaño de pantalla y
carga bajo demanda. Los ZIP, manifests, galerías de revisión y capturas no
seleccionadas no se copian a `public/`.

Se puede recorrer el carrusel con flechas o gestos táctiles, filtrar por tipo de proyecto y cambiar las vistas rápidas en los
sistemas de gestión y el lector. Cada portada abre una galería con miniaturas,
flechas, gestos táctiles, cierre con Escape y enlace para ampliar el original. La
consulta «Quiero algo así» cierra la galería y añade una sugerencia editable
al formulario sin reemplazar un mensaje que el visitante ya haya escrito.
El carrusel avanza automáticamente cuando está a la vista y se pausa al
interactuar con él. Se puede reanudar desde sus controles. La preferencia
de movimiento reducido deja disponible la navegación manual.

Las imágenes internas de Guajojo y Marbella Móvil tienen los datos personales
cubiertos. En Marbella Móvil también se cubrieron el QR y los datos de la cuenta.
La normativa antigua de Boliganga se mantiene fuera de la selección.
Cobblemon queda pendiente de contar con capturas reales dentro del juego.
