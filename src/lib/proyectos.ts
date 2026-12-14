// Catálogo de proyectos de Carol que se enseñan en la web.
// Una sola fuente para la portada, /proyectos/, /agentes-ia/ y el JSON-LD.
// Regla: aquí solo va lo que existe y se puede comprobar. Nada de clientes,
// cifras ni resultados inventados (ver DESIGN.md, "Hacer / No hacer").

import type { ImageMetadata } from 'astro';
import amigoInvisible from '../assets/proyectos/amigo-invisible.jpg';
import finanzas from '../assets/proyectos/finanzas.webp';
import visionBoard from '../assets/proyectos/vision-board.jpg';
import padelmix from '../assets/proyectos/padelmix.jpg';
import madring from '../assets/proyectos/madring.jpg';
import paddockdata from '../assets/proyectos/paddockdata.jpg';
import rankeame from '../assets/proyectos/rankeame.jpg';
import custodio from '../assets/proyectos/custodio.png';
import patriciaMoreno from '../assets/proyectos/patricia-moreno.png';
import alejandroHf from '../assets/proyectos/alejandro-hf.webp';
import victoriaRevista from '../assets/proyectos/victoria-revista.png';
import influIa from '../assets/proyectos/influ-ia.jpg';
import orbitas from '../assets/proyectos/orbitas.jpg';
import jurassic from '../assets/proyectos/jurassic.jpg';
import links from '../assets/proyectos/links.jpg';
import instagramCaptura from '../assets/instagram-caroldev3.jpg';
import stibiosAgents from '../assets/proyectos/stibios-agents.jpg';

export type EstadoProyecto = 'live' | 'beta' | 'dev' | 'idea';

export type CategoriaProyecto =
  | 'destacado' // productos propios que más interesa posicionar
  | 'producto' // productos propios publicados
  | 'hecho-para' // webs desarrolladas para profesionales
  | 'ia' // proyectos de IA (también se enseñan en /agentes-ia/)
  | 'laboratorio'; // experimentos: 3D, visualización, juegos

export interface ServicioRelacionado {
  href: string;
  label: string;
}

export interface Proyecto {
  slug: string;
  nombre: string;
  /** Una frase: qué es y para quién. */
  resumen: string;
  categoria: CategoriaProyecto;
  estado: EstadoProyecto;
  /** URL pública. Si empieza por "/" es una página de esta web. */
  url?: string;
  /** Página propia en stibios.com, si la tiene. */
  pagina?: string;
  /** Solo en 'hecho-para': a quién se le hizo. */
  hechoPara?: string;
  stack: string[];
  imagen?: ImageMetadata;
  imagenAlt?: string;
  /** El servicio al que lleva el "¿Quieres algo así?". */
  servicio: ServicioRelacionado;
}

const WEB = { href: '/servicios/web-para-negocios/', label: 'Web para tu negocio' };
const PRODUCTO = { href: '/servicios/producto-a-medida/', label: 'Producto a medida' };
const PORTFOLIO = { href: '/servicios/portfolios-personales/', label: 'Portfolio personal' };

export const proyectos: Proyecto[] = [
  // ── Destacados ──
  {
    slug: 'amigo-invisible',
    nombre: 'Amigo Invisible',
    resumen:
      'Sorteo de amigo invisible online, gratis y sin registro. Cada persona recibe por email a quién regala, con presupuesto, fecha y lista de deseos. Los correos no se guardan.',
    categoria: 'destacado',
    estado: 'live',
    url: 'https://amigoinvisible.stibios.com',
    pagina: '/proyectos/amigo-invisible/',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Upstash Redis'],
    imagen: amigoInvisible,
    imagenAlt: 'Portada de Amigo Invisible: "Tu amigo invisible, listo en 2 minutos" con el botón para crear el sorteo',
    servicio: PRODUCTO,
  },
  {
    slug: 'finanzas',
    nombre: 'finanzas',
    resumen:
      'Finanzas personales 100 % locales: une BBVA, Revolut y Trade Republic en un único mapa sin subir nada a la nube. Código abierto (MIT).',
    categoria: 'destacado',
    estado: 'live',
    url: '/proyectos/finanzas/',
    pagina: '/proyectos/finanzas/',
    stack: ['Rust', 'React', 'TypeScript', 'SQLite', 'Ollama'],
    imagen: finanzas,
    imagenAlt: 'Captura de finanzas: resumen del margen libre del mes',
    servicio: PRODUCTO,
  },

  // ── Productos propios ──
  {
    slug: 'vision-board',
    nombre: 'Vision Board',
    resumen:
      'Crea tu vision board y descárgalo como fondo de pantalla del móvil. Plantillas editoriales, planificador de 12 meses y las fotos nunca salen de tu navegador.',
    categoria: 'producto',
    estado: 'beta',
    url: 'https://vision-board-psi-nine.vercel.app',
    stack: ['Astro', 'TypeScript', 'PWA'],
    imagen: visionBoard,
    imagenAlt: 'Portada de Vision Board: "Ordena tus metas en un vision board hecho para tu móvil"',
    servicio: PRODUCTO,
  },
  {
    slug: 'padelmix',
    nombre: 'Pádelmix',
    resumen:
      'Organiza pozos y torneos de pádel desde el móvil: genera los cruces, anota los resultados y enseña la clasificación en directo.',
    categoria: 'producto',
    estado: 'beta',
    url: 'https://padelmix.vercel.app',
    stack: ['Next.js', 'TypeScript', 'React'],
    imagen: padelmix,
    imagenAlt: 'Portada de Pádelmix con una ronda de un torneo y la clasificación',
    servicio: PRODUCTO,
  },
  {
    slug: 'madring-guide',
    nombre: 'MadRing Guide',
    resumen:
      'Guía no oficial del Gran Premio de F1 en Madrid: cuenta atrás, agenda, zonas, transporte y datos de la temporada. Instalable como app.',
    categoria: 'producto',
    estado: 'live',
    url: 'https://f1madrid.stibios.com',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PWA'],
    imagen: madring,
    imagenAlt: 'Portada de MadRing Guide: "Madrid en pole" con la cuenta atrás y accesos a agenda, zonas y transporte',
    servicio: PRODUCTO,
  },
  {
    slug: 'paddockdata',
    nombre: 'PaddockData',
    resumen:
      'Guía de cada Gran Premio de F1: agenda del fin de semana, cómo llegar al circuito y clasificación de pilotos con datos abiertos.',
    categoria: 'producto',
    estado: 'live',
    url: 'https://paddockdata.vercel.app',
    stack: ['Next.js', 'TypeScript'],
    imagen: paddockdata,
    imagenAlt: 'Portada de PaddockData con la clasificación de pilotos de 2026',
    servicio: PRODUCTO,
  },
  {
    slug: 'rankeame',
    nombre: 'Rankeame',
    resumen:
      'Concursos y rankings con tu gente: la mejor tortilla, las croquetas del barrio o vuestras pizzerías favoritas. Sin registro.',
    categoria: 'producto',
    estado: 'live',
    url: 'https://rankeame-one.vercel.app',
    stack: ['Astro', 'TypeScript'],
    imagen: rankeame,
    imagenAlt: 'Portada de Rankeame: "Descubre y rankea lo que sea con tu gente"',
    servicio: PRODUCTO,
  },

  // ── Hecho para ──
  {
    slug: 'custodio-jose-perez',
    nombre: 'Custodio José Pérez',
    resumen: 'Web de escritor con su catálogo de libros, apariciones en prensa y contacto directo con los lectores.',
    categoria: 'hecho-para',
    estado: 'live',
    hechoPara: 'un escritor',
    url: 'https://www.custodiojoseperez.com',
    stack: ['Astro', 'TypeScript'],
    imagen: custodio,
    imagenAlt: 'Portada de la web del escritor Custodio José Pérez',
    servicio: PORTFOLIO,
  },
  {
    slug: 'patricia-moreno',
    nombre: 'Patricia Moreno',
    resumen: 'Portfolio de estilista con galerías por tipo de trabajo (desfiles, editoriales, marcas) y versión en inglés.',
    categoria: 'hecho-para',
    estado: 'live',
    hechoPara: 'una estilista',
    url: 'https://patriciamoreno.vercel.app',
    stack: ['Astro', 'TypeScript'],
    imagen: patriciaMoreno,
    imagenAlt: 'Portada del portfolio de la estilista Patricia Moreno',
    servicio: PORTFOLIO,
  },
  {
    slug: 'alejandro-hf',
    nombre: 'Alejandro Hernández',
    resumen: 'Portfolio de ingeniero de caminos: experiencia, obras con presupuesto y cliente, formación y CV descargable.',
    categoria: 'hecho-para',
    estado: 'live',
    hechoPara: 'un ingeniero',
    url: 'https://alejandrohf.vercel.app',
    stack: ['Astro', 'TypeScript'],
    imagen: alejandroHf,
    imagenAlt: 'Portada del portfolio del ingeniero Alejandro Hernández Fernández',
    servicio: PORTFOLIO,
  },
  {
    slug: 'victoria-revista',
    nombre: 'Victoria Revista',
    resumen: 'Revista digital de moda inclusiva con gestor de contenidos para publicar artículos sin tocar código.',
    categoria: 'hecho-para',
    estado: 'live',
    hechoPara: 'una revista',
    url: 'https://www.victoriarevista.com',
    stack: ['Astro', 'React', 'Sanity CMS', 'TypeScript'],
    imagen: victoriaRevista,
    imagenAlt: 'Portada de Victoria Revista',
    servicio: WEB,
  },

  // ── IA ──
  {
    slug: 'influ-ia',
    nombre: 'Influ IA',
    resumen:
      'Vídeos con tu cara y tu voz a partir de unas fotos y un guion: imagen, vídeo, audio y lip-sync en un solo flujo.',
    categoria: 'ia',
    estado: 'dev',
    stack: ['Next.js', 'TypeScript', 'IA generativa'],
    imagen: influIa,
    imagenAlt: 'Portada de Influ IA: "Tu influencer digital, siempre listo para grabar"',
    servicio: PRODUCTO,
  },
  {
    slug: 'stibios-agents',
    nombre: 'Stibios Agents',
    resumen:
      'Una oficina virtual en 3D para ver en tiempo real qué hace cada agente de IA (Antigravity y Claude Code): en qué proyecto trabaja, quién está reunido y quién te espera en el despacho. Acceso privado mientras está en desarrollo.',
    categoria: 'ia',
    estado: 'dev',
    stack: ['Python', 'FastAPI', 'TypeScript'],
    imagen: stibiosAgents,
    imagenAlt: 'Oficina virtual 3D de Stibios Agents con el despacho de Carol, la sala de juntas y las mesas de los agentes de Antigravity y Claude Code',
    servicio: PRODUCTO,
  },

  // ── Laboratorio ──
  {
    slug: 'orbitas',
    nombre: 'Órbitas',
    resumen:
      'La gravedad de Newton y el problema de los tres cuerpos, para tocarlos: experimento interactivo, seis órbitas en 3D y un tutor.',
    categoria: 'laboratorio',
    estado: 'live',
    url: 'https://orbitas-gravitacion.vercel.app',
    stack: ['3D interactivo', 'Divulgación'],
    imagen: orbitas,
    imagenAlt: 'Portada de Órbitas: "La gravedad también se puede ver" con una órbita en forma de ocho',
    servicio: PRODUCTO,
  },
  {
    slug: 'parque-jurasico-3d',
    nombre: 'Parque Jurásico 3D',
    resumen:
      'Conduce un jeep por un parque del Mesozoico con nueve especies reales y el cielo de tu ubicación y tu hora.',
    categoria: 'laboratorio',
    estado: 'live',
    url: 'https://jurassic-dino.vercel.app',
    stack: ['Vite', '3D interactivo'],
    imagen: jurassic,
    imagenAlt: 'Pantalla de inicio de Parque Jurásico 3D',
    servicio: PRODUCTO,
  },
];

/** La página de enlaces para redes que Carol ofrece como producto. */
export const paginaDeLinks = {
  url: 'https://links.stibios.com',
  imagen: links,
  imagenAlt: 'Página de enlaces de @caroldev3 con aspecto de app de escritorio',
};

export const INSTAGRAM_URL = 'https://www.instagram.com/caroldev3/';
export const INSTAGRAM_HANDLE = '@caroldev3';
export const instagram = {
  imagen: instagramCaptura,
  imagenAlt:
    'Perfil de Instagram @caroldev3, «Carol | IA y Programación»: serie IA sin magia con vídeos sobre la burbuja de la IA, ordenadores cuánticos y cifrado',
};

export const porCategoria = (categoria: CategoriaProyecto) =>
  proyectos.filter((p) => p.categoria === categoria);

export const etiquetaEstado: Record<EstadoProyecto, string> = {
  live: 'Live',
  beta: 'Beta',
  dev: 'En desarrollo',
  idea: 'Próximamente',
};

/** Proyectos con una URL pública que se puede abrir hoy. */
export const proyectosPublicados = proyectos.filter((p) => p.url && (p.estado === 'live' || p.estado === 'beta'));

export const esExterna = (url: string) => !url.startsWith('/');
