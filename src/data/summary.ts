import {
  CV_URL_EN,
  CV_URL_ES,
  EMAIL_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  MEDIUM_URL,
  SITE_URL,
} from '../config';

/** Single source of truth for identity data — used by SEO, llms.txt and the page summaries. */
export const summary = {
  name: 'Jose Roberto Vargas Orellana',
  handle: 'rovox',
  role: 'AI Engineer & Software Developer',
  longRole: 'AI Engineer, Full-Stack Developer, Data Scientist',
  city: 'Cochabamba',
  country: 'Bolivia',
  countryCode: 'BO',
  email: EMAIL_URL.replace('mailto:', ''),
  site: SITE_URL,
  tagline:
    'Computer engineer integrating AI into software products and business workflows, with experience shipping ERP systems, mobile apps and data products.',
  /** One-paragraph, answer-first summary for humans, search snippets and LLMs. */
  short:
    'Jose Roberto Vargas Orellana is an AI engineer and software developer from Cochabamba, Bolivia. He integrates AI features into products and business workflows, including AI-powered workout generation in ForgeX, and designed and shipped the ERP used across three H&S Tecnologías branches.',
  knowsAbout: [
    'Full-stack development',
    'Applied AI integration',
    'AI product features',
    'Business process automation',
    'React',
    'TypeScript',
    'Python',
    'SQL',
    'Machine learning',
    'Three.js',
    'WebGL',
    'GSAP',
    'Blockchain and smart contracts',
    'Mobile development',
    'DevOps',
  ],
  links: {
    github: GITHUB_URL,
    linkedin: LINKEDIN_URL,
    medium: MEDIUM_URL,
  },
  cv: {
    en: new URL(CV_URL_EN, SITE_URL).href,
    es: new URL(CV_URL_ES, SITE_URL).href,
  },
} as const;

export const sameAs = Object.values(summary.links);

/** Quick facts for the "At a glance" block (rendered as a <dl>). */
export const glance: ReadonlyArray<{ q: string; a: string }> = [
  { q: 'Who is he?', a: `${summary.name} — ${summary.longRole}, focused on bringing AI into software products and business workflows.` },
  { q: 'Where is he based?', a: `${summary.city}, ${summary.country}.` },
  { q: 'Core stack', a: 'PERN (PostgreSQL, Express, React, Node), TypeScript, Flutter, Python (scikit-learn, ML), SQL, Three.js/WebGL.' },
  { q: 'What does he build?', a: 'Business software, mobile apps, AI-powered product features, automations and data products.' },
  { q: 'How to get in touch?', a: `Email ${summary.email}, or use the contact form on this site.` },
];

const shortEs =
  'Jose Roberto Vargas Orellana es ingeniero de IA y desarrollador de software de Cochabamba, Bolivia. Integra funciones de IA en productos y procesos de negocio, como la generación de rutinas con IA en ForgeX. También diseñó y puso en producción el ERP que usan tres sucursales de H&S Tecnologías.';

const glanceEs: ReadonlyArray<{ q: string; a: string }> = [
  { q: '¿Quién es?', a: `${summary.name} — ingeniero de IA y desarrollador de software, enfocado en integrar IA en productos y procesos de negocio.` },
  { q: '¿Dónde está?', a: `${summary.city}, ${summary.country}.` },
  { q: 'Stack principal', a: 'PERN (PostgreSQL, Express, React, Node), TypeScript, Flutter, Python (scikit-learn, ML), SQL, Three.js/WebGL.' },
  { q: '¿Qué construye?', a: 'Software para negocios, apps móviles, funciones de producto con IA, automatizaciones y soluciones de datos.' },
  { q: '¿Cómo contactarlo?', a: `Escribe a ${summary.email} o usa el formulario de contacto de este sitio.` },
];

/** Locale-aware view of the identity summary (EN default, ES under /es/). */
export function getSummary(locale: string | undefined) {
  const es = locale === 'es';
  return {
    ...summary,
    lang: es ? 'es' : 'en',
    short: es ? shortEs : summary.short,
    glance: es ? glanceEs : glance,
    cvUrl: es ? summary.cv.es : summary.cv.en,
  };
}
