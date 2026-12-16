export const SEO_DOMAIN = 'https://dev-memoli.it';

export const SEO_DEFAULTS = {
  siteName: 'Davide Memoli — Portfolio',
  author: 'Davide Memoli',
  twitter: '',
  defaultImage: '/media/foto/davide-memoli.jpg',
  defaultImageAlt: {
    it: 'Foto di Davide Memoli, Sviluppatore Full Stack',
    en: 'Photo of Davide Memoli, Full Stack Developer',
  },
  themeColorLight: '#f5f3ff',
  themeColorDark: '#0b0d18',
} as const;

export type SeoLocale = 'it' | 'en';

export interface SeoLocalizedString {
  it: string;
  en: string;
}

export interface SeoPageContent {
  title: SeoLocalizedString;
  description: SeoLocalizedString;
  keywords?: SeoLocalizedString;
  image?: string;
  imageAlt?: SeoLocalizedString;
}

export const HOME_SEO: SeoPageContent = {
  title: {
    it: 'Davide Memoli · Sviluppatore Full Stack Angular, Laravel, Django',
    en: 'Davide Memoli · Full Stack Developer · Angular, Laravel, Django',
  },
  description: {
    it: 'Portfolio di Davide Memoli, sviluppatore full stack: applicazioni web moderne con Angular, Laravel, Django, Node.js, Docker e PostgreSQL. Progetti open source, esperienze e contatti.',
    en: 'Portfolio of Davide Memoli, full stack developer: modern web applications with Angular, Laravel, Django, Node.js, Docker and PostgreSQL. Open source projects, experience and contact.',
  },
  keywords: {
    it: 'Davide Memoli, sviluppatore full stack, Angular, Laravel, Django, Node.js, TypeScript, Docker, PostgreSQL, portfolio sviluppatore Italia, open source, web developer',
    en: 'Davide Memoli, full stack developer, Angular, Laravel, Django, Node.js, TypeScript, Docker, PostgreSQL, web developer portfolio Italy, open source',
  },
};

export const NOT_FOUND_SEO: SeoPageContent = {
  title: {
    it: 'Pagina non trovata · Davide Memoli',
    en: 'Page not found · Davide Memoli',
  },
  description: {
    it: 'La pagina richiesta non esiste. Torna alla home del portfolio di Davide Memoli.',
    en: 'The requested page does not exist. Return to Davide Memoli\'s portfolio home.',
  },
};

export const PROJECT_NOT_FOUND_SEO: SeoPageContent = {
  title: {
    it: 'Progetto non trovato · Davide Memoli',
    en: 'Project not found · Davide Memoli',
  },
  description: {
    it: 'Il progetto richiesto non è disponibile. Torna alla home per esplorare tutti i progetti.',
    en: 'The requested project is not available. Return to the home page to explore all projects.',
  },
};

export const PROJECTS_SEO: Record<string, SeoPageContent> = {
  skinow: {
    title: {
      it: 'Skinow · Mappa interattiva dei comprensori sciistici · Davide Memoli',
      en: 'Skinow · Interactive ski resort map · Davide Memoli',
    },
    description: {
      it: 'Skinow: mappa interattiva di piste e impianti con Angular, MapLibre, Laravel e PostGIS. Embed iframe per i siti dei comprensori, online su skinow.dev-memoli.it.',
      en: 'Skinow: interactive slope and lift map with Angular, MapLibre, Laravel and PostGIS. Iframe embed for resort websites, live at skinow.dev-memoli.it.',
    },
    keywords: {
      it: 'Skinow, mappa piste sci, comprensori sciistici, MapLibre, Angular, Laravel, PostGIS, embed iframe, Davide Memoli',
      en: 'Skinow, ski trail map, ski resorts, MapLibre, Angular, Laravel, PostGIS, iframe embed, Davide Memoli',
    },
  },
  'arcade-ui': {
    title: {
      it: 'Arcade UI · Kit UI arcade anni \'80 in CSS e JS · Davide Memoli',
      en: 'Arcade UI · 80s arcade UI kit in CSS and JS · Davide Memoli',
    },
    description: {
      it: 'Arcade UI: 80+ componenti CSS arcade con neon, CRT, audio synth via Web Audio API. Vanilla, React e Angular, senza dipendenze runtime.',
      en: 'Arcade UI: 80+ arcade CSS components with neon, CRT, synth audio via the Web Audio API. Vanilla, React and Angular, zero runtime dependencies.',
    },
    keywords: {
      it: 'Arcade UI, kit UI arcade, CSS arcade, neon CSS, CRT effect, Web Audio API, componenti Angular, componenti React, Davide Memoli',
      en: 'Arcade UI, arcade UI kit, CSS arcade, neon CSS, CRT effect, Web Audio API, Angular components, React components, Davide Memoli',
    },
  },
  'dm-portfolio': {
    title: {
      it: 'DM Portfolio · Monorepo Angular + Express + Postgres · Davide Memoli',
      en: 'DM Portfolio · Monorepo Angular + Express + Postgres · Davide Memoli',
    },
    description: {
      it: 'DM Portfolio: monorepo del sito di Davide Memoli con libreria Angular condivisa, app portfolio, pannello admin, API Express, PostgreSQL e Docker.',
      en: 'DM Portfolio: the monorepo behind Davide Memoli\'s site with a shared Angular library, portfolio app, admin panel, Express API, PostgreSQL and Docker.',
    },
    keywords: {
      it: 'DM Portfolio, Angular monorepo, libreria Angular, Express, PostgreSQL, Docker, Tailwind CSS, portfolio open source, Davide Memoli',
      en: 'DM Portfolio, Angular monorepo, Angular library, Express, PostgreSQL, Docker, Tailwind CSS, open source portfolio, Davide Memoli',
    },
  },
  'projects-builder': {
    title: {
      it: 'ProjectsBuilder · Scaffolding full stack Angular + Express + Docker · Davide Memoli',
      en: 'ProjectsBuilder · Full-stack scaffolding Angular + Express + Docker · Davide Memoli',
    },
    description: {
      it: 'ProjectsBuilder: CLI che genera un progetto full stack (Angular, Express, PostgreSQL, Docker e CI) da un template, replicando l\'architettura di dm-portfolio.',
      en: 'ProjectsBuilder: a CLI that scaffolds a full-stack project (Angular, Express, PostgreSQL, Docker and CI) from a template, mirroring the dm-portfolio architecture.',
    },
    keywords: {
      it: 'ProjectsBuilder, scaffolding progetto, CLI, template full stack, Angular, Express, PostgreSQL, Docker, CI/CD, Bash, Davide Memoli',
      en: 'ProjectsBuilder, project scaffolding, CLI, full-stack template, Angular, Express, PostgreSQL, Docker, CI/CD, Bash, Davide Memoli',
    },
  },
  'impostorword': {
    title: {
      it: 'ImpostorWord · Gioco multiplayer web real-time Angular + Socket.IO · Davide Memoli',
      en: 'ImpostorWord · Real-time multiplayer web game Angular + Socket.IO · Davide Memoli',
    },
    description: {
      it: 'ImpostorWord: videogioco multiplayer web in tempo reale con Angular, Socket.IO, Express e PostgreSQL. Gli impostori bluffano, la crew dà indizi e tutti votano il sospetto.',
      en: 'ImpostorWord: real-time multiplayer web game with Angular, Socket.IO, Express and PostgreSQL. Impostors bluff, the crew gives clues, and everyone votes for the suspect.',
    },
    keywords: {
      it: 'ImpostorWord, gioco multiplayer web, real-time, Socket.IO, Angular, Express, PostgreSQL, Docker, party game, Davide Memoli',
      en: 'ImpostorWord, multiplayer web game, real-time, Socket.IO, Angular, Express, PostgreSQL, Docker, party game, Davide Memoli',
    },
  },
};

export const SITEMAP_PROJECT_IDS = Object.keys(PROJECTS_SEO);
