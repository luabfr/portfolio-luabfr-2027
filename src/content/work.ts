import type { Localized } from '@/lib/i18n';

// Casos de Trabajo (perfil principal: Frontend y UX/UI).
// Regla (ADR-006): se nombran los empleadores y los proyectos propios; los clientes y sus productos, no.
// `visible: false` oculta un caso sin borrarlo (no se renderiza). Un caso a la espera de permiso no debe subirse a este repositorio.
//
// Imágenes (`visual`): archivos de /public/work, en proporción 16:10 (960×600 sirve). Hoy son PLACEHOLDERS de placehold.co.
// Para cambiar una: copiar el archivo nuevo encima con el mismo nombre, o apuntar `src` a otro nombre/extensión (jpg, webp…).
// En casos de clientes o empleadores solo van ilustraciones propias o capturas con permiso expreso (ADR-006).

export type Lens = 'frontend' | 'ux';

/** Imagen de un caso. `src` es relativo a /public (por ejemplo '/work/caso.png'). */
export interface TrackVisual {
  src: string;
  /** Describe lo que muestra la imagen real. Escribirlo al reemplazar el placeholder. */
  alt: Localized;
}

/** Cifra destacada que se ve sin abrir el caso. Debe salir de los detalles del caso: no se inventan números. */
export interface TrackMetric {
  value: Localized;
  label: Localized;
}

const PLACEHOLDER_ALT: Localized = { es: 'Imagen ilustrativa del caso', en: 'Illustrative image of the case' };

export interface TrackLink {
  href: string;
  label: Localized;
}

export interface TrackItem {
  id: string;
  title: Localized;
  kicker: Localized;
  summary: Localized;
  details: Localized;
  tags: string[];
  link?: TrackLink;
  visual?: TrackVisual;
  metric?: TrackMetric;
  /** Con "sketch" el panel muestra el boceto de partículas (solo en Laboratorio). */
  sketch?: boolean;
}

export interface WorkItem extends TrackItem {
  lenses: Lens[];
  visible: boolean;
}

export const workItems: WorkItem[] = [
  {
    id: 'design-system-banking',
    title: { es: 'Sistema de diseño para banca digital', en: 'Design system for digital banking' },
    kicker: { es: 'Frontend · Design systems', en: 'Frontend · Design systems' },
    summary: {
      es: 'Una librería de componentes React reutilizada en el home banking de cuatro bancos.',
      en: 'A React component library reused in the home banking of four banks.',
    },
    details: {
      es: 'La usan unos 1,5 millones de personas. Redujo un 23 % el tiempo de desarrollo de componentes nuevos. Participé con 4 pull requests y 4 releases del paquete de design system.',
      en: 'About 1.5 million people use it. It cut the time to build new components by 23%. I contributed 4 pull requests and 4 releases of the design-system package.',
    },
    tags: ['React', 'Storybook', 'Design tokens'],
    visual: { src: '/work/design-system-banking.png', alt: PLACEHOLDER_ALT },
    metric: { value: { es: '~1,5 M', en: '~1.5M' }, label: { es: 'personas la usan', en: 'people use it' } },
    lenses: ['frontend', 'ux'],
    visible: true,
  },
  {
    id: 'handoff',
    title: { es: 'Del diseño al código, sin fricción', en: 'From design to code, without friction' },
    kicker: { es: 'UX/UI · Design systems', en: 'UX/UI · Design systems' },
    summary: {
      es: 'Tokens, componentes y documentación para que diseño y desarrollo hablen el mismo idioma.',
      en: 'Tokens, components and documentation so design and development speak the same language.',
    },
    details: {
      es: 'Tokens con el estándar W3C (DTCG), Tokens Studio y Style Dictionary. El handoff entre diseño y desarrollo se acortó entre un 10 y un 30 %.',
      en: 'Tokens with the W3C standard (DTCG), Tokens Studio and Style Dictionary. The design-to-development handoff got 10 to 30% shorter.',
    },
    tags: ['Figma', 'Tokens Studio', 'Style Dictionary'],
    visual: { src: '/work/handoff.png', alt: PLACEHOLDER_ALT },
    metric: { value: { es: '10–30 %', en: '10–30%' }, label: { es: 'handoff más corto', en: 'shorter handoff' } },
    lenses: ['ux', 'frontend'],
    visible: true,
  },
  {
    id: 'figma-vscode',
    title: { es: 'Figma y VS Code en un mismo ciclo', en: 'Figma and VS Code in one loop' },
    kicker: { es: 'Design engineering', en: 'Design engineering' },
    summary: {
      es: 'Diseño y código conectados con MCP y asistentes de IA.',
      en: 'Design and code connected through MCP and AI assistants.',
    },
    details: {
      es: 'El contexto de diseño viaja de Figma al editor y vuelve, con las especificaciones como fuente de verdad. Trabajo con Claude Code, Cursor y MCP.',
      en: 'Design context travels from Figma to the editor and back, with specifications as the source of truth. I work with Claude Code, Cursor and MCP.',
    },
    tags: ['MCP', 'Claude Code', 'Cursor'],
    visual: { src: '/work/figma-vscode.png', alt: PLACEHOLDER_ALT },
    link: { href: 'https://github.com/luabfr/landing-html-to-figma-from-vs-code', label: { es: 'Ejemplo en GitHub', en: 'Example on GitHub' } },
    lenses: ['frontend', 'ux'],
    visible: true,
  },
  {
    id: 'b2b-cards',
    title: { es: 'Plataforma B2B de gestión de tarjetas', en: 'B2B card-management platform' },
    kicker: { es: 'UX/UI · Design system', en: 'UX/UI · Design system' },
    summary: {
      es: 'Evolución UX/UI y design system de una plataforma que usan entidades bancarias.',
      en: 'UX/UI evolution and design system of a platform used by banks.',
    },
    details: {
      es: 'Plataforma para la gestión de tarjetas de crédito y débito. Lideré la evolución UX/UI: definí un design system escalable que unificó criterios heredados y traduje casos de uso de analistas funcionales en user flows y wireframes de alta fidelidad, con validaciones e iteraciones para reducir fricción en procesos complejos.',
      en: 'Platform for credit and debit card management. I led the UX/UI evolution: I defined a scalable design system that unified inherited criteria and turned functional analysts’ use cases into user flows and high-fidelity wireframes, with validations and iterations to reduce friction in complex processes.',
    },
    tags: ['Figma', 'User flows', 'Design system', 'Wireframes'],
    visual: { src: '/work/b2b-cards.png', alt: PLACEHOLDER_ALT },
    lenses: ['ux'],
    visible: true,
  },
  {
    id: 'anotador-de-truco',
    title: { es: 'Anotador de Truco', en: 'Truco scorekeeper' },
    kicker: { es: 'UX/UI · Producto propio', en: 'UX/UI · Own product' },
    summary: {
      es: 'Mi primera app en Google Play: lleva el puntaje del juego de cartas Truco.',
      en: 'My first app on Google Play: it keeps score for the Truco card game.',
    },
    details: {
      es: 'El diseño UX/UI y el desarrollo en React Native son míos. La v2 continúa el proyecto con TypeScript.',
      en: 'UX/UI design and React Native development are mine. The v2 continues the project in TypeScript.',
    },
    tags: ['React Native', 'TypeScript', 'Figma'],
    visual: { src: '/work/anotador-de-truco.png', alt: PLACEHOLDER_ALT },
    metric: { value: { es: 'Google Play', en: 'Google Play' }, label: { es: 'app publicada', en: 'published app' } },
    link: {
      href: 'https://play.google.com/store/apps/details?id=com.luabfr.anotadordetruco',
      label: { es: 'Ver en Google Play', en: 'See on Google Play' },
    },
    lenses: ['ux', 'frontend'],
    visible: true,
  },
  {
    id: 'email-klaviyo',
    title: { es: 'Templates de email en Klaviyo', en: 'Email templates in Klaviyo' },
    kicker: { es: 'UX/UI · Freelance', en: 'UX/UI · Freelance' },
    summary: {
      es: 'Diseño UX de templates de email marketing para Klaviyo.',
      en: 'UX design of email marketing templates for Klaviyo.',
    },
    details: {
      es: 'Trabajo freelance de diseño de templates de email marketing, con entregables exportados desde Figma.',
      en: 'Freelance work designing email marketing templates, delivered as Figma exports.',
    },
    tags: ['Figma', 'Klaviyo', 'Email'],
    visual: { src: '/work/email-klaviyo.png', alt: PLACEHOLDER_ALT },
    lenses: ['ux'],
    visible: true,
  },
];

export const visibleWorkItems: WorkItem[] = workItems.filter((item) => item.visible);
