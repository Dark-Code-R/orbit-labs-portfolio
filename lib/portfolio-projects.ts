import type { StaticImageData } from "next/image";
import marbellaHome from "@/imagenes/Marbella-Movil/01-web-publica/01-portada-escritorio.png";
import marbellaMobile from "@/imagenes/Marbella-Movil/01-web-publica/02-portada-movil.png";
import marbellaSchedule from "@/imagenes/Marbella-Movil/01-web-publica/03-cartelera-de-eventos.png";
import marbellaMapMobile from "@/imagenes/Marbella-Movil/01-web-publica/04-mapa-y-seleccion-de-mesa.png";
import marbellaCustomerAccess from "@/imagenes/Marbella-Movil/01-web-publica/05-acceso-antes-de-reservar.png";
import marbellaMap from "@/imagenes/Marbella-Movil/01-web-publica/06-mapa-de-mesas-escritorio.png";
import marbellaEvents from "@/imagenes/Marbella-Movil/02-administracion/01-gestion-de-eventos.png";
import marbellaArtists from "@/imagenes/Marbella-Movil/02-administracion/02-gestion-de-artistas.png";
import marbellaReservations from "@/imagenes/Marbella-Movil/02-administracion/03-reservas-y-estados.png";
import marbellaPayment from "@/imagenes/Marbella-Movil/02-administracion/04-configuracion-de-pago-qr.png";
import marbellaStaffMap from "@/imagenes/Marbella-Movil/03-staff/01-mapa-operativo.png";
import marbellaStaffDetail from "@/imagenes/Marbella-Movil/03-staff/02-detalle-de-la-mesa.png";
import guajojoPos from "@/imagenes/Guajojo/02-administracion/01-punto-de-venta.png";
import guajojoTracking from "@/imagenes/Guajojo/02-administracion/03-seguimiento-pedidos.png";
import guajojoProducts from "@/imagenes/Guajojo/02-administracion/06-gestion-productos.png";
import guajojoCash from "@/imagenes/Guajojo/02-administracion/07-control-caja.png";
import guajojoReceipt from "@/imagenes/Guajojo/03-comprobantes/01-recibo.png";
import guajojoOrder from "@/imagenes/Guajojo/03-comprobantes/03-comanda-cocina.png";
import guajojoWeb from "@/imagenes/Guajojo/01-web-publica/01-portada-escritorio.png";
import goHome from "@/imagenes/Go-Transfers/01-web-publica/01-portada-escritorio.png";
import goQuote from "@/imagenes/Go-Transfers/02-reservas/05-cotizacion-vehiculos.png";
import goBooking from "@/imagenes/Go-Transfers/02-reservas/07-formulario-reserva.png";
import goMobile from "@/imagenes/Go-Transfers/01-web-publica/02-portada-movil.png";
import inoxHome from "@/imagenes/Inox-Rossel/01-web-publica/01-portada-escritorio.png";
import inoxCatalog from "@/imagenes/Inox-Rossel/02-catalogo/07-filtro-mobiliario.png";
import inoxDetail from "@/imagenes/Inox-Rossel/02-catalogo/09-detalle-proyecto-escritorio.png";
import inoxMobile from "@/imagenes/Inox-Rossel/01-web-publica/02-portada-movil.png";
import inoxContact from "@/imagenes/Inox-Rossel/01-web-publica/12-cotizacion-movil.png";
import boliHome from "@/imagenes/Boliganga/01-portal/01-portada-escritorio.png";
import boliGuide from "@/imagenes/Boliganga/02-ingreso/08-guia-instalacion.png";
import boliPackages from "@/imagenes/Boliganga/03-donaciones/12-paquetes-donacion.png";
import boliMobile from "@/imagenes/Boliganga/01-portal/02-portada-movil.png";
import mdOverview from "@/imagenes/Sistema-MD/02-administracion/01-resumen-del-negocio.png";
import mdIntakes from "@/imagenes/Sistema-MD/02-administracion/02-ingresos-de-mercaderia.png";
import mdIntakeDetail from "@/imagenes/Sistema-MD/02-administracion/03-ficha-del-ingreso.png";
import mdSales from "@/imagenes/Sistema-MD/02-administracion/04-ventas-y-cobros.png";
import mdTrips from "@/imagenes/Sistema-MD/02-administracion/05-viajes-y-transporte.png";
import mdGoods from "@/imagenes/Sistema-MD/02-administracion/06-mercaderia-por-ingreso.png";
import mdReportSelection from "@/imagenes/Sistema-MD/02-administracion/07-seleccion-de-reportes.png";
import mdReport from "@/imagenes/Sistema-MD/03-comprobantes/reporte-de-ingresos-1.png";
import mdReportBreakdown from "@/imagenes/Sistema-MD/03-comprobantes/reporte-de-ingresos-3.png";
import tiktokReader from "@/imagenes/Tiktok-D/01-aplicacion/01-lector-en-demo.png";
import tiktokQueue from "@/imagenes/Tiktok-D/01-aplicacion/02-cola-en-pausa.png";
import tiktokVoice from "@/imagenes/Tiktok-D/01-aplicacion/03-configuracion-de-voz.png";
import tiktokHistory from "@/imagenes/Tiktok-D/01-aplicacion/04-comentarios-guardados.png";
import tiktokWelcome from "@/imagenes/Tiktok-D/01-aplicacion/05-bienvenida-de-lumi.png";

export type ProjectImage = {
  image: StaticImageData;
  label: string;
  alt: string;
  previewLabel?: string;
};

export type PortfolioProject = {
  id: string;
  name: string;
  category: string;
  location?: string;
  headline: string;
  description: string;
  capabilities: readonly string[];
  kind: "gestion" | "web" | "herramientas";
  tone: "forest" | "plum" | "sand" | "sky" | "night" | "ocean" | "violet";
  platform: "web" | "windows";
  cover: {
    image: StaticImageData;
    layout: "wide" | "phone" | "paper" | "square";
  };
  demo?: boolean;
  quote: string;
  images: readonly ProjectImage[];
};

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: "marbella-movil",
    name: "Marbella Móvil",
    category: "Eventos y reservas",
    location: "Cochabamba, Bolivia",
    headline: "¿Todavía confirmas cada mesa por WhatsApp?",
    description: "Tus clientes eligen el evento y la mesa desde el celular. Tu equipo revisa el pago por QR y confirma la reserva en el mapa del local.",
    capabilities: ["Cartelera y reservas", "Pagos por QR", "Panel del personal"],
    kind: "web",
    tone: "violet",
    platform: "web",
    cover: { image: marbellaMapMobile, layout: "phone" },
    quote: "Quiero un sistema como Marbella Móvil para que mis clientes reserven una mesa, paguen por QR y mi equipo confirme cada reserva.",
    images: [
      { image: marbellaHome, label: "Portada del local", previewLabel: "Portada", alt: "Web de Marbella Lounge con el próximo evento y acceso a reservas" },
      { image: marbellaMobile, label: "Portada en celular", alt: "Portada móvil de Marbella Lounge con el evento destacado" },
      { image: marbellaSchedule, label: "Cartelera de eventos", alt: "Cartelera de Marbella con fechas, agrupaciones y botones para reservar mesas" },
      { image: marbellaMap, label: "Mapa de mesas en escritorio", previewLabel: "Mapa de mesas", alt: "Plano del local con navegación por pisos y una mesa seleccionada" },
      { image: marbellaMapMobile, label: "Selección de mesa en celular", alt: "Mapa móvil con una mesa seleccionada y el precio de reserva" },
      { image: marbellaCustomerAccess, label: "Acceso para continuar la reserva", alt: "Pantalla de acceso con Google antes de finalizar la reserva" },
      { image: marbellaEvents, label: "Gestión de eventos", alt: "Panel de administración con la programación y opciones de publicación de eventos" },
      { image: marbellaArtists, label: "Catálogo de artistas", alt: "Panel de administración de artistas y agrupaciones de Marbella" },
      { image: marbellaReservations, label: "Reservas y estados de mesas", alt: "Panel de reservas por evento con ocupación y filtros de aprobación" },
      { image: marbellaPayment, label: "Configuración de pago por QR", alt: "Panel de pago manual de Marbella con el QR bancario y los datos de la cuenta cubiertos" },
      { image: marbellaStaffMap, label: "Mapa operativo de staff", previewLabel: "Equipo", alt: "Mapa operativo con estados de ocupación y llegada para el personal" },
      { image: marbellaStaffDetail, label: "Detalle de una mesa reservada", alt: "Ficha de una mesa reservada con estado y beneficios, con los datos personales cubiertos" },
    ],
  },
  {
    id: "guajojo",
    name: "Guajojo",
    category: "Software para restaurantes",
    headline: "¿En caja anotan el pedido y en cocina lo vuelven a copiar?",
    description: "El pedido del menú web llega a caja. Cobras, imprimes el recibo y cocina recibe la comanda con lo que debe preparar.",
    capabilities: ["Pedidos y ventas", "Control de caja", "Recibos y comandas"],
    kind: "gestion",
    tone: "forest",
    platform: "web",
    cover: { image: guajojoWeb, layout: "wide" },
    quote: "Quiero un sistema como Guajojo que conecte el menú, los pedidos, la caja y las comandas de cocina de mi restaurante.",
    images: [
      { image: guajojoPos, label: "Punto de venta", previewLabel: "Punto de venta", alt: "Punto de venta de Guajojo con productos, carrito y opciones de cobro" },
      { image: guajojoWeb, label: "Web del restaurante", alt: "Portada de la web de Guajojo para sus clientes" },
      { image: guajojoTracking, label: "Seguimiento de pedidos", previewLabel: "Pedidos", alt: "Panel de seguimiento de pedidos de Guajojo con datos personales cubiertos" },
      { image: guajojoProducts, label: "Gestión de productos", alt: "Catálogo de productos en la administración de Guajojo" },
      { image: guajojoCash, label: "Control de caja", previewLabel: "Caja", alt: "Panel de caja y turnos del sistema de Guajojo" },
      { image: guajojoReceipt, label: "Recibo de venta", alt: "Recibo generado por Guajojo con los datos del operador cubiertos" },
      { image: guajojoOrder, label: "Comanda de cocina", alt: "Comanda de cocina generada por el sistema de Guajojo" },
    ],
  },
  {
    id: "sistema-md",
    name: "Sistema M&D",
    category: "Control comercial",
    headline: "¿Revisas el cuaderno para saber quién te debe?",
    description: "Cada venta queda ligada a su lote. Puedes consultar gastos, cobros pendientes y mercadería disponible, y compartir el resumen en PDF.",
    capabilities: ["Ingresos por lote", "Ventas y transporte", "Reportes PDF"],
    kind: "gestion",
    tone: "plum",
    platform: "windows",
    cover: { image: mdReport, layout: "paper" },
    demo: true,
    quote: "Quiero ordenar mis ventas, mi mercadería y los cobros pendientes en un sistema como M&D.",
    images: [
      { image: mdOverview, label: "Resumen del negocio", previewLabel: "Resumen", alt: "Panel comercial de demostración con métricas de ingresos, ventas y transporte" },
      { image: mdIntakes, label: "Ingresos de mercadería", alt: "Tarjetas de ingresos de mercadería agrupados por lote" },
      { image: mdIntakeDetail, label: "Ficha de un ingreso", previewLabel: "Ficha de lote", alt: "Ficha de un lote con productos, costos y accesos a gastos, transporte y ventas" },
      { image: mdSales, label: "Ventas y cobros", alt: "Ventas agrupadas por destino, con sus estados de pago" },
      { image: mdTrips, label: "Viajes y transporte", alt: "Registro de viajes con rutas, fechas, cajas y costos de transporte" },
      { image: mdGoods, label: "Mercadería por ingreso", alt: "Detalle de los productos y cantidades recibidas en un ingreso" },
      { image: mdReportSelection, label: "Selección de ingresos para el reporte", previewLabel: "Reportes", alt: "Selección de dos lotes para generar un reporte en PDF" },
      { image: mdReport, label: "Reporte PDF · Resumen", alt: "Primera página del reporte de ingresos con datos de demostración" },
      { image: mdReportBreakdown, label: "Reporte PDF · Detalle", alt: "Página de detalle del reporte de ingresos con datos de demostración" },
    ],
  },
  {
    id: "go-transfers",
    name: "Go Transfers",
    category: "Reservas de transporte",
    location: "México",
    headline: "¿Cotizas el mismo viaje una y otra vez?",
    description: "El pasajero indica la ruta y cuántas personas viajan, compara vehículos y reserva con los datos de su vuelo.",
    capabilities: ["Cotización de traslados", "Selección de vehículo", "Reservas"],
    kind: "web",
    tone: "sand",
    platform: "web",
    cover: { image: goMobile, layout: "phone" },
    quote: "Quiero una web como Go Transfers para que mis clientes coticen un servicio y lo reserven en línea.",
    images: [
      { image: goHome, label: "Ruta y pasajeros", alt: "Portada de Go Transfers con buscador de traslados desde el aeropuerto de Cancún", previewLabel: "Ruta" },
      { image: goQuote, label: "Comparación de vehículos", alt: "Cotización de Go Transfers con opciones de transporte estándar, van y VIP", previewLabel: "Vehículos" },
      { image: goBooking, label: "Formulario de reserva", alt: "Formulario de Go Transfers para los datos del pasajero y del vuelo", previewLabel: "Reserva" },
      { image: goMobile, label: "Experiencia móvil", alt: "Buscador de rutas y pasajeros de Go Transfers adaptado a móvil" },
    ],
  },
  {
    id: "inox-rossel",
    name: "Inox Rossel",
    category: "Catálogo comercial",
    location: "Oruro, Bolivia",
    headline: "¿Buscas fotos en el celular cada vez que te piden un precio?",
    description: "Tus clientes exploran el catálogo de trabajos y te piden una cotización desde la ficha de la pieza que les gustó.",
    capabilities: ["Catálogo con búsqueda", "Fichas de trabajos", "Cotización"],
    kind: "web",
    tone: "sky",
    platform: "web",
    cover: { image: inoxDetail, layout: "wide" },
    quote: "Quiero un catálogo como el de Inox Rossel para mostrar mis trabajos y recibir solicitudes de cotización.",
    images: [
      { image: inoxHome, label: "Presentación del taller", alt: "Portada de Inox Rossel con su propuesta de trabajos en metal y madera", previewLabel: "Taller" },
      { image: inoxCatalog, label: "Catálogo por categorías", alt: "Catálogo de Inox Rossel filtrado por mobiliario", previewLabel: "Catálogo" },
      { image: inoxDetail, label: "Ficha de un trabajo", alt: "Ficha de un mostrador de Inox Rossel con fotografía, descripción y acceso a cotización", previewLabel: "Pieza" },
      { image: inoxMobile, label: "Portada móvil", alt: "Portada de Inox Rossel adaptada a una pantalla móvil" },
      { image: inoxContact, label: "Consulta desde el móvil", alt: "Formulario móvil de Inox Rossel para consultar por un proyecto" },
    ],
  },
  {
    id: "boliganga",
    name: "Boliganga",
    category: "Portal para videojuegos",
    headline: "¿Cada nuevo jugador te pregunta cómo entrar?",
    description: "Tu comunidad tiene una guía para entrar a jugar y un catálogo donde cada jugador puede elegir cómo apoyar al servidor.",
    capabilities: ["Identidad visual", "Guía interactiva", "Catálogo de donaciones"],
    kind: "web",
    tone: "night",
    platform: "web",
    cover: { image: boliMobile, layout: "phone" },
    quote: "Quiero crear un portal como Boliganga para guiar a los nuevos miembros de mi comunidad y recibir donaciones.",
    images: [
      { image: boliHome, label: "Portal de la comunidad", alt: "Portada de Boliganga RP con identidad visual y acceso a la guía de ingreso", previewLabel: "Portal" },
      { image: boliGuide, label: "Guía para comenzar", alt: "Guía interactiva de Boliganga con los siguientes pasos para comenzar a jugar", previewLabel: "Guía" },
      { image: boliPackages, label: "Catálogo de donaciones", alt: "Paquetes de donación de Boliganga cargados desde su hoja pública", previewLabel: "Donaciones" },
      { image: boliMobile, label: "Portal en móvil", alt: "Portada de Boliganga adaptada a móvil" },
    ],
  },
  {
    id: "tiktok-live-reader",
    name: "TikTok Live Reader",
    category: "Herramienta para creadores",
    headline: "¿Haces directos en TikTok y el chat va más rápido que tú?",
    description: "Escucha los comentarios mientras transmites. Si necesitas concentrarte, pausa la voz y retoma los mensajes cuando quieras.",
    capabilities: ["Lectura en voz alta", "Pausa y reanudación", "Mensajes guardados"],
    kind: "herramientas",
    tone: "ocean",
    platform: "windows",
    cover: { image: tiktokWelcome, layout: "square" },
    demo: true,
    quote: "Me interesa un lector de comentarios en voz alta para mis transmisiones, como TikTok Live Reader.",
    images: [
      { image: tiktokReader, label: "Lector en modo demo", previewLabel: "Lectura", alt: "Aplicación de Windows con comentarios ficticios y contadores de lectura" },
      { image: tiktokQueue, label: "Cola de comentarios en pausa", previewLabel: "Cola", alt: "Vista de demostración con el lector en pausa y comentarios ficticios pendientes de lectura" },
      { image: tiktokVoice, label: "Configuración de voz", previewLabel: "Voz", alt: "Selector de voces de Windows y controles de velocidad y volumen" },
      { image: tiktokHistory, label: "Historial local", alt: "Historial de comentarios de la demo y opción de exportar en formato TXT" },
      { image: tiktokWelcome, label: "Bienvenida de Lumi", alt: "Pantalla de bienvenida de la aplicación con Lumi, su mascota" },
    ],
  },
];
