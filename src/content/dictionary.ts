import type { Locale } from '@/lib/i18n';

// Textos de interfaz y de las páginas, en ambos idiomas.
// El contenido de los casos y obras vive aparte (work.ts y lab.ts).
// Los números y las afirmaciones salen de los CV del 8/11/2026; si cambian, se actualizan aquí.

export interface StoryStep {
  n: string;
  title: string;
  text: string;
}

export interface NumberItem {
  /** Texto completo para HTML y lectores de pantalla. */
  display: string;
  /** Si existe, se anima el conteo hasta este valor (solo con movimiento completo). */
  count?: { to: number; decimals: number; prefix?: string; suffix?: string };
  label: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  skipToContent: string;
  bar: { name: string; status: string };
  tools: {
    soundLabel: string;
    soundOn: string;
    soundOff: string;
    soundUnavailable: string;
    motionLabel: string;
    motionShort: string;
    motionFull: string;
    motionReduced: string;
    languageLabel: string;
    languageNames: Record<Locale, string>;
  };
  nav: {
    label: string;
    items: Record<'home' | 'work' | 'lab' | 'contact', string>;
    extra: string;
    keyHint: string;
  };
  announce: { page: string };
  home: {
    pageTitle: string;
    tagline: string;
    rolesLabel: string;
    roles: string[];
    extraLabel: string;
    extras: string[];
    hint: string;
    cue: string;
    story: { heading: string; progressLabel: string; steps: StoryStep[]; cta: string };
    numbers: { title: string; items: NumberItem[] };
    about: { title: string; text: string };
    closing: { work: { label: string; text: string }; lab: { label: string; text: string } };
  };
  work: {
    pageTitle: string;
    kicker: string;
    title: string;
    lead: string;
    lensLabel: string;
    lenses: { all: string; frontend: string; ux: string };
    hiddenNote: string;
  };
  lab: {
    pageTitle: string;
    kicker: string;
    title: string;
    lead: string;
    teachingTitle: string;
    teachingText: string;
    apartNote: string;
    sketchCaption: string;
    sketchLabel: string;
  };
  contact: { pageTitle: string; kicker: string; title: string; lead: string };
  track: { open: string; close: string; seeMore: string };
  footer: { text: string; prototypeNote: string };
}

const es: Dictionary = {
  meta: {
    title: 'Luciano Fritschy — Frontend y UX/UI',
    description:
      'Frontend Developer (React) y UX/UI Designer con base en design systems. Diseño interfaces que responden, en pantalla, en código y en hardware.',
  },
  skipToContent: 'Saltar al contenido',
  bar: { name: 'Luciano Fritschy', status: 'Abierto a propuestas' },
  tools: {
    soundLabel: 'Sonido',
    soundOn: 'on',
    soundOff: 'off',
    soundUnavailable: 'no disponible',
    motionLabel: 'Movimiento',
    motionShort: 'Mov.',
    motionFull: 'completo',
    motionReduced: 'reducido',
    languageLabel: 'Idioma',
    languageNames: { es: 'Español', en: 'English' },
  },
  nav: {
    label: 'Páginas',
    items: { home: 'Inicio', work: 'Trabajo', lab: 'Laboratorio', contact: 'Contacto' },
    extra: 'extra',
    keyHint: 'Atajos: teclas 1 a 4',
  },
  announce: { page: 'Página: {title}' },
  home: {
    pageTitle: 'Inicio',
    tagline: 'Frontend y UX/UI. Diseño sistemas y construyo interfaces que responden.',
    rolesLabel: 'Perfiles principales',
    roles: ['Frontend', 'UX/UI', 'Design systems'],
    extraLabel: 'También',
    extras: ['Arduino · IoT', 'arte interactivo', 'docencia'],
    hint: 'Pasá el cursor (o el dedo) sobre las letras. Navegá con los pads o con las teclas 1 a 4.',
    cue: 'Seguí bajando',
    story: {
      heading: 'De un token a un servo',
      progressLabel: 'Paso',
      steps: [
        {
          n: '01 · Token',
          title: 'Una decisión con nombre.',
          text: 'En un sistema de diseño, un color, un radio o un espacio son decisiones. Les pongo nombre, las documento y las versiono con el estándar W3C (DTCG), Tokens Studio y Style Dictionary.',
        },
        {
          n: '02 · Componente',
          title: 'La decisión se vuelve pieza.',
          text: 'El token pasa a ser un botón con estados, accesibilidad y documentación en Storybook, listo para que lo reutilicen varios equipos.',
        },
        {
          n: '03 · Pantalla',
          title: 'La pieza se vuelve interfaz.',
          text: 'Los componentes se combinan en flujos reales con React. Diseño y código comparten la misma fuente de verdad.',
        },
        {
          n: '04 · Gesto',
          title: 'Y a veces, movimiento.',
          text: 'Una interfaz también puede mover algo físico: un servo, un brazo robótico, un instrumento. Es mi costado maker, y lo cuento en el laboratorio.',
        },
      ],
      cta: 'Ir al laboratorio',
    },
    numbers: {
      title: 'Resultados',
      items: [
        { display: '1,5 M', count: { to: 1.5, decimals: 1, suffix: ' M' }, label: 'de personas usan la librería de componentes que ayudé a construir' },
        { display: '−23 %', count: { to: 23, decimals: 0, prefix: '−', suffix: ' %' }, label: 'de tiempo para desarrollar componentes nuevos' },
        { display: '−10 a 30 %', label: 'de duración del handoff entre diseño y desarrollo' },
      ],
    },
    about: {
      title: 'Quién soy',
      text: 'Frontend Developer (React) y UX/UI Designer con base en design systems. Licenciatura en Arte Multimedia (UNA) y posgrado en Ingeniería de Software (UNLP, en curso). También enseño electrónica y programación.',
    },
    closing: {
      work: { label: 'Ver trabajo', text: 'Casos de Frontend y UX/UI.' },
      lab: { label: 'Laboratorio', text: 'Extra: hardware, IoT y arte interactivo.' },
    },
  },
  work: {
    pageTitle: 'Trabajo',
    kicker: 'Perfil principal',
    title: 'Trabajo',
    lead: 'Frontend, UX/UI y design systems. Abrí una pista para ver el detalle.',
    lensLabel: 'Ver por perfil',
    lenses: { all: 'Todo', frontend: 'Frontend', ux: 'UX/UI' },
    hiddenNote: 'Algunos casos de clientes no se muestran o están anonimizados por confidencialidad.',
  },
  lab: {
    pageTitle: 'Laboratorio',
    kicker: 'Extra',
    title: 'Laboratorio',
    lead: 'Lo que hago fuera del trabajo de producto: hardware, IoT y arte interactivo. La primera pieza tiene un boceto que podés tocar.',
    teachingTitle: 'Docencia',
    teachingText:
      'Doy cursos de Arduino y programación creativa a alumnos de 13 a 44 años en Argentina, Ecuador y Colombia. Más del 90 % de las valoraciones fueron positivas.',
    apartNote: 'Más proyectos maker, IoT y educativos: próximamente en un espacio aparte.',
    sketchCaption: 'Boceto del efecto, no es Pigmento. Mové el puntero o el dedo.',
    sketchLabel: 'Boceto interactivo: al mover el puntero se dibuja con partículas de colores',
  },
  contact: {
    pageTitle: 'Contacto',
    kicker: 'Hablemos',
    title: 'Contacto',
    lead: 'Abierto a propuestas como Frontend, UX/UI, Design Engineer y roles afines. También a proyectos freelance.',
  },
  track: { open: 'Abrir', close: 'Cerrar', seeMore: 'Ver detalle' },
  footer: {
    text: 'Luciano Fritschy',
    prototypeNote: 'Versión 0.1 · en construcción',
  },
};

const en: Dictionary = {
  meta: {
    title: 'Luciano Fritschy — Frontend and UX/UI',
    description:
      'Frontend Developer (React) and UX/UI Designer with a design-systems foundation. I design interfaces that respond: on screen, in code and in hardware.',
  },
  skipToContent: 'Skip to content',
  bar: { name: 'Luciano Fritschy', status: 'Open to offers' },
  tools: {
    soundLabel: 'Sound',
    soundOn: 'on',
    soundOff: 'off',
    soundUnavailable: 'unavailable',
    motionLabel: 'Motion',
    motionShort: 'Motion',
    motionFull: 'full',
    motionReduced: 'reduced',
    languageLabel: 'Language',
    languageNames: { es: 'Español', en: 'English' },
  },
  nav: {
    label: 'Pages',
    items: { home: 'Home', work: 'Work', lab: 'Lab', contact: 'Contact' },
    extra: 'extra',
    keyHint: 'Shortcuts: keys 1 to 4',
  },
  announce: { page: 'Page: {title}' },
  home: {
    pageTitle: 'Home',
    tagline: 'Frontend and UX/UI. I design systems and build interfaces that respond.',
    rolesLabel: 'Main profiles',
    roles: ['Frontend', 'UX/UI', 'Design systems'],
    extraLabel: 'Also',
    extras: ['Arduino · IoT', 'interactive art', 'teaching'],
    hint: 'Move the cursor (or your finger) over the letters. Navigate with the pads or with keys 1 to 4.',
    cue: 'Keep scrolling',
    story: {
      heading: 'From a token to a servo',
      progressLabel: 'Step',
      steps: [
        {
          n: '01 · Token',
          title: 'A decision with a name.',
          text: 'In a design system, a color, a radius or a spacing value is a decision. I name it, document it and version it with the W3C standard (DTCG), Tokens Studio and Style Dictionary.',
        },
        {
          n: '02 · Component',
          title: 'The decision becomes a piece.',
          text: 'The token turns into a button with states, accessibility and Storybook documentation, ready for several teams to reuse.',
        },
        {
          n: '03 · Screen',
          title: 'The piece becomes an interface.',
          text: 'Components combine into real flows with React. Design and code share the same source of truth.',
        },
        {
          n: '04 · Gesture',
          title: 'And sometimes, motion.',
          text: 'An interface can also move something physical: a servo, a robotic arm, an instrument. That is my maker side, and I show it in the lab.',
        },
      ],
      cta: 'Go to the lab',
    },
    numbers: {
      title: 'Results',
      items: [
        { display: '1.5 M', count: { to: 1.5, decimals: 1, suffix: ' M' }, label: 'people use the component library I helped build' },
        { display: '−23 %', count: { to: 23, decimals: 0, prefix: '−', suffix: ' %' }, label: 'time to build new components' },
        { display: '−10 to 30 %', label: 'design-to-development handoff time' },
      ],
    },
    about: {
      title: 'Who I am',
      text: 'Frontend Developer (React) and UX/UI Designer with a design-systems foundation. Degree in Multimedia Arts (UNA) and postgraduate studies in Software Engineering (UNLP, in progress). I also teach electronics and programming.',
    },
    closing: {
      work: { label: 'See work', text: 'Frontend and UX/UI cases.' },
      lab: { label: 'Lab', text: 'Extra: hardware, IoT and interactive art.' },
    },
  },
  work: {
    pageTitle: 'Work',
    kicker: 'Main profile',
    title: 'Work',
    lead: 'Frontend, UX/UI and design systems. Open a track to see the detail.',
    lensLabel: 'View by profile',
    lenses: { all: 'All', frontend: 'Frontend', ux: 'UX/UI' },
    hiddenNote: 'Some client cases are not shown or are anonymized for confidentiality.',
  },
  lab: {
    pageTitle: 'Lab',
    kicker: 'Extra',
    title: 'Lab',
    lead: 'What I do outside product work: hardware, IoT and interactive art. The first piece has a sketch you can touch.',
    teachingTitle: 'Teaching',
    teachingText:
      'I teach Arduino and creative coding to students aged 13 to 44 in Argentina, Ecuador and Colombia. Over 90% of the ratings were positive.',
    apartNote: 'More maker, IoT and educational projects: coming soon in a separate space.',
    sketchCaption: 'A sketch of the effect, not Pigmento. Move the pointer or your finger.',
    sketchLabel: 'Interactive sketch: moving the pointer draws with colored particles',
  },
  contact: {
    pageTitle: 'Contact',
    kicker: "Let's talk",
    title: 'Contact',
    lead: 'Open to offers as Frontend, UX/UI, Design Engineer and related roles. Also to freelance projects.',
  },
  track: { open: 'Open', close: 'Close', seeMore: 'See detail' },
  footer: {
    text: 'Luciano Fritschy',
    prototypeNote: 'Version 0.1 · work in progress',
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
