import projectLibrary from '../data/project-library.json';

import type { APIRoute } from "astro";

import { catalogCategoryDetails } from "../data/catalogReferences";

import { categories, hotelCatalog, projects } from "../data/site";



const staticPaths = ["/productos-oficina/asiento-hyfk-a2262/","/productos-oficina/asiento-hyof-arico-a/","/productos-oficina/asiento-hy-hm7372l/","/productos-oficina/asiento-hy-hma702/",
"/autora/celia-moreau/",
"/productos-oficina/silla-direccion-hysd-zy8573h/",
"/productos-oficina/silla-direccion-hysd-zy8578h/",

  "/recursos/camas-de-hospital-altura-barandillas/",

  "/recursos/proceso-compra-mobiliario-hoteles/",

  "/recursos/comparar-cotizaciones-mobiliario-contract/",

  "/recursos/durabilidad-mobiliario-hoteles/",

  "/productos-oficina/silla-direccion-hyfk-a2218/",

  "/",

  "/catalogo/",

  "/catalogo/hoteles/",

  "/proyectos/",

  "/proyectos/hoteles/",

  "/fabrica/",

  "/showroom/",

  "/contacto/",

  "/privacidad/",

  "/grupo-y-marcas/",

  "/recursos/",

  "/recursos/blog/",
  "https://hymueble.com/recursos/mobiliario-contract-vs-residencial/",

  "https://hymueble.com/recursos/estacion-enfermeria-dimensiones/",

  "https://hymueble.com/recursos/mobiliario-laboratorio-escolar/",

  "https://hymueble.com/recursos/entrega-por-fases-mobiliario-hotelero-hotel-operativo/",

  "https://hymueble.com/recursos/asientos-fijos-auditorios-salas-formacion-filas-anclaje-pasillos/",

  "https://hymueble.com/recursos/recepcion-mobiliario-hotelero-checklist/",

  "https://hymueble.com/recursos/mobiliario-restaurante-hotel-medidas-precio/",

  "https://hymueble.com/recursos/cotizar-mobiliario-lobby-precio/",

  "https://hymueble.com/recursos/mobiliario-comedor-escolar-proyecto/",

  "https://hymueble.com/recursos/mobiliario-clinicas-dentales-proyecto/",

  "/recursos/importar-muebles-china-aduana-entrega/",

  "https://hymueble.com/recursos/mobiliario-exterior-hoteles-piscina-terraza/",

  "https://hymueble.com/recursos/mobiliario-residencias-mayores-tercera-fase-feria-canton/",

  "/recursos/clausulas-contrato-ffe-feria-canton/",

  "/recursos/mobiliario-lobby-hotel-zonas-comunes/",

  "/recursos/mobiliario-bibliotecas-escolares-universitarias/",

  "/recursos/muestras-feria-canton-envio-consolidacion-ffe/",

  "/recursos/butacas-lounge-hotel-fase-2-feria-canton/",

  "/recursos/sofas-butacas-contract-hoteles-fase-2-feria-canton/",

  "/recursos/materiales-acabados-mobiliario-fase-2-feria-canton/",

  "/recursos/salas-de-juntas-mobiliario-oficina-proyecto/",

  "/recursos/control-calidad-fabrica-muebles-inspeccion-proceso/",

  "/recursos/ruta-fabricas-muebles-guangzhou-jiangmen-foshan/",

  "/recursos/casegoods-habitaciones-hotel-ffe-proyecto/",

  "/recursos/mobiliario-hospitalario-clinicas-residencias-proyecto/",

  "/recursos/fase-mobiliario-feria-canton-2026-guia-ffe/",

  "/recursos/visitar-fabricas-mobiliario-china-feria-canton-2026/",

  "/recursos/primera-fase-feria-canton-2026-compras-mobiliario/",

  "/recursos/equipar-colegio-nuevo-mobiliario-escolar-2026/",

  "/recursos/verificar-certificaciones-proveedor-feria-canton-2026/",

  "/recursos/registrarse-comprador-feria-canton-2026-ffe/",

  "/recursos/cuanto-dura-feria-canton-2026-compradores-ffe/",

  "/recursos/amueblamiento-oficinas-proyectos-corporativos/",

  "/recursos/seleccionar-proveedores-mobiliario-feria-canton/",

  "/recursos/negociar-moq-plazo-packing-proveedores-feria-canton/",

  "/recursos/embalaje-exportacion-mobiliario-hotelero/",

  "/recursos/como-visitar-feria-canton-2026-compradores-ffe/",

  "/recursos/feria-canton-2026-mobiliario-fase-compra-ffe/",

  "/recursos/checklist-comprador-feria-canton-2026/",

  "/recursos/metros-cuadrados-puesto-trabajo/",

  "/recursos/renovacion-hotelera-fases-presupuesto/",

  "/recursos/muebles-cuarto-hotel-casegoods/",

  "/recursos/mesa-comedor-medidas/",

  "/recursos/mobiliario-lobby-recepcion-hotel/",

  "/recursos/escritorios-elevables-guia/",

  "/recursos/sillas-restaurante-como-elegir/",

  "/recursos/mesas-sala-juntas-guia/",

  "/recursos/sofa-espacios-pequenos/",

  "/recursos/camas-tapizadas-guia/",

  "/recursos/mobiliario-clinica-equipamiento/",

  "/recursos/mobiliario-hotelero-guia-compra/",

  "/recursos/mobiliario-oficina-ergonomico/",

  "/recursos/mobiliario-escolar-escritorios-regulables/",

  "/recursos/mobiliario-medico-sala-espera/",

  "/recursos/encimeras-piedra-sinterizada-ventajas/",

  "/recursos/como-elegir-sofa-salon/",

  "/recursos/vestidor-medida-planificacion/",

  "/recursos/presupuesto-ffe-hotel-tipo-habitacion/",

  "/recursos/pip-hotel-reemplazo-ffe/",

  "/recursos/escritorios-elevables-especificaciones-compra/",

  "/recursos/sala-espera-hospitalaria-control-infecciones/",

  "/recursos/mobiliario-aula-estandares-altura-asiento/",

  "/recursos/mesa-comedor-medida-villa/",

  "/recursos/encimera-cocina-piedra-sinterizada/",

  "/recursos/ffande-sourcing-china-verificar-fabricante/",

  "/recursos/casegoods-muebles-sueltos-hotel/",

  "/recursos/sillas-oficina-capacidad-peso-bifma/",

  "/recursos/muebles-antiligadura-salud-mental/",

  "/recursos/mobiliario-laboratorio-stem/",

  "/recursos/vestidor-villas-medidas-luz/",

  "/recursos/pared-ducha-piedra-sinterizada/",

  "/recursos/lista-aprobacion-muestras-preproduccion/",

  "/recursos/garantia-muebles-clausulas-riesgo/",

  "/recursos/bs-5852-tapiceria-seguridad-incendio-reino-unido/",

  "/recursos/iso-9001-vs-iso-14001-fabricacion-muebles/",

  "/recursos/logica-pedido-minimo-moq-muebles/",

  "/recursos/mobiliario-preescolar-kindergarten-medidas/",

  "/recursos/mobiliario-sala-conferencias-medidas-av/",

  "/recursos/mobiliario-consultorio-examen-medico/",

  "/recursos/muebles-sala-cine-casa/",

  "/recursos/revestimiento-pared-piedra-sinterizada/",

  "/recursos/acabado-a-mano-que-significa-muebles/",

  "/recursos/suspension-asiento-webbing-resortes-drop-in/",

  "/recursos/melamina-vs-hpl-vs-laminado-compacto-mesas/",

  "/recursos/cotizar-casegoods-hotel-200-habitaciones/",

  "/recursos/banderas-rojas-presupuesto-muebles-cotizacion/",

  "/recursos/herrajes-laton-acero-inoxidable-bronce/",

  "/recursos/certificacion-fsc-muebles-verificacion/",

  "/recursos/recubrimiento-polvo-vs-pintura-anodizado/",

  "/recursos/mobiliario-restaurante-hotel-fb-2026/",

  "/recursos/mantenimiento-muebles-hotel-calendario-2026/",

  "/recursos/mobiliario-dormitorios-universitarios-2026/",

  "/recursos/almacenamiento-aula-escolar-casilleros-2026/",

  "/recursos/top-10-fabricantes-muebles-hoteles-china-2026/",

  "/recursos/top-10-proveedores-mobiliario-oficina-ergonomico-2026/",

  "/recursos/top-10-empresas-mobiliario-escolar-china-2026/",

  "/recursos/fabricante-vs-distribuidor-muebles-comerciales-2026/",

  "/recursos/precio-sofa-medida-decodificado-2026/",

  "/recursos/espuma-envuelta-plumon-cojines-lujo/",

  "/recursos/proceso-compras-ffe-hoteles-7-etapas/",

  "/recursos/por-que-crujen-sillas-hotel-bastidor/",

  "/recursos/videos/",

  "/productos/",

  "/productos/pagina-2/",

  "/productos/armario-hotelero-empotrado-chapa-madera/",

  "/productos/sofa-curvo-lobby-hotel-mesa-centro/",

  "/productos/mesa-conferencias-ejecutiva-nogal-sillas/",

  "/productos/mesa-centro-redonda-chapa-madera-metal/",

  "/productos/minibar-hotel-chapa-nogal-ventilacion/",

  "/productos/mesa-sillas-restaurante-hotel-chapa-madera/",

  "/productos/mesa-banquetes-plegable-chapa-sillas/",

  "/productos/armario-suite-hotelera-chapa-madera-led/",

  "/productos/paneles-pared-chapa-madera-hotel/",

  "/productos/sofa-modular-recto-tela-otomana-hotel/",

  "/productos/sofa-moderno-dos-plazas-tapizado-hotel/",

  "/productos/mesita-noche-flotante-usb-hotel/",

  "/productos-oficina/",

  "/productos-oficina/pagina-2/",

  "/productos-oficina/escritorio-ejecutivo-gerente-chapa-madera/",

  "/productos-oficina/estacion-trabajo-modular-oficina-abierta/",

  "/productos-oficina/mesa-reuniones-modular-corporativos/",

  "/productos-oficina/silla-ergonomica-oficina-soporte-lumbar/",

  "/productos-oficina/silla-diseno-respaldo-geometrico/",

  "/productos-oficina/sofa-modular-lounge-oficina/",

  "/productos-oficina/mobiliario-modular-zonas-breakout/",

  "/productos-oficina/mostrador-recepcion-corporativa-medida/",

  "/productos-oficina/workstation-diseno-premium-paneles-acusticos/",

  "/productos-oficina/cabina-acustica-insonorizada-oficina/",

  "/productos-oficina/libreria-oficina-ejecutiva-chapa-madera/",

  "/productos-oficina/solucion-integral-seating-corporativos/",

  "/productos-medicos/",

  "/productos-medicos/pagina-2/",

  "/productos-medicos/mobiliario-sala-consulta-medica-antibacteriano/",

  "/productos-medicos/mobiliario-sala-exploracion-clinica-modular/",

  "/productos-medicos/equipamiento-habitacion-hospitalaria-curacion/",

  "/productos-medicos/mostrador-recepcion-hospitalaria-antimicrobiano/",

  "/productos-medicos/cama-hospitalaria-electrica-cinco-posiciones/",

  "/productos-medicos/sistema-almacenamiento-medico-estanteria-antimicrobiana/",

  "/productos-medicos/carro-medico-movil-cajones-seguridad/",

  "/productos-medicos/conjunto-mesa-silla-comedor-residencia-geriatrica/",

  "/productos-medicos/sillones-espera-modulares-area-hospitalaria/",

  "/productos-medicos/mesita-noche-hospitalera-cajones-antimicrobiana/",

  "/productos-medicos/mesa-cama-hospitalaria-regulable-ruedas/",

  "/productos-medicos/biombo-medico-privacidad-hospitalaria-acero/",

  "/productos-escolares/",

  "/productos-escolares/pagina-2/",

  "/productos-escolares/mobiliario-educacion-infantil-seguro-cantos-redondeados/",

  "/productos-escolares/mobiliario-modular-aprendizaje-colaborativo-aulas/",

  "/productos-escolares/asientos-colaborativos-modulares-espacios-sociales-campus/",

  "/productos-escolares/estanterias-libreria-escolar-modulares-madera-e1/",

  "/productos-escolares/pupitres-escolares-flexibles-k12-aulas-modernas/",

  "/productos-escolares/mobiliario-escolar-modular-reconfigurable-ruedas/",

  "/productos-escolares/mobiliario-jardin-infancia-madera-abedul/",

  "/productos-escolares/estanterias-moviles-bibliotecas-escolares-ruedas/",

  "/productos-escolares/mobiliario-montessori-madera-aulas-diseno/",

  "/productos-escolares/pupitres-sillas-escolares-estructura-acero/",

  "/productos-escolares/mobiliario-laboratorio-steam-robotica-proyectos/",

  "/productos-escolares/atril-podio-docente/",

  "/productos-residenciales/",

  "/productos-residenciales/pagina-2/",

  "/productos-residenciales/suite-completa-mobiliario-apartamento-madera-natural/",

  "/productos-residenciales/mobiliario-penthouse-lujo-medida-ffe-integral/",

  "/productos-residenciales/isla-cocina-medida-residencias-lujo-piedra-natural/",

  "/productos-residenciales/mobiliario-salon-dormitorio-moderno-madera-certificada/",

  "/productos-residenciales/mobiliario-vivienda-multifamiliar-entrega-llave-mano/",

  "/productos-residenciales/mobiliario-residencial-premium-proyectos-lujo-volumen/",

  "/productos-residenciales/mobiliario-ahorra-espacio-viviendas-compactas-estudios/",

  "/productos-residenciales/equipamiento-llave-mano-apartamentos-fabrica-propia/",

  "/productos-residenciales/mobiliario-modular-apartamentos-servicio-alto-standing/",

  "/productos-residenciales/mobiliario-bano-medida-villas-exclusivas-piedra-natural/",

  "/productos-residenciales/mobiliario-salon-premium-villas-lujo-espacios-amplos/",

  "/productos-residenciales/conjuntos-residenciales-integrales-dormitorio-salon-comedor/",

];



const escapeXml = (value: string) =>

  value

    .replaceAll("&", "&amp;")

    .replaceAll("<", "&lt;")

    .replaceAll(">", "&gt;")

    .replaceAll('"', "&quot;")

    .replaceAll("'", "&apos;");



export const GET: APIRoute = ({ site }) => {

  const siteUrl = site ?? new URL("https://hymueble.com");

  const paths = [

    ...staticPaths,

    ...categories.flatMap((category) => [category.href, category.catalog, category.projects]),

    ...hotelCatalog.map((item) => item.href),

    ...catalogCategoryDetails.map((item) => `/catalogo/${item.sector}/${item.slug}/`),

    ...projects.map((project) => project.href),

    ...projectLibrary.map((project) => `/proyectos/biblioteca/${project.id}/`),

  ];

  const urls = [...new Set(paths.map((route) => new URL(route, siteUrl).toString()))].sort();

  const items = urls

    .map((route) => {

      const loc = new URL(route, siteUrl).toString();

      return `  <url>

    <loc>${escapeXml(loc)}</loc>

  </url>`;

    })

    .join("\n");



  return new Response(`<?xml version="1.0" encoding="UTF-8"?>

<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">

${items}

</urlset>

`, {

    headers: {

      "Content-Type": "application/xml; charset=utf-8",

    },

  });

};

