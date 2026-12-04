// Identificadores estables de las entidades schema.org del sitio.
// Todas las páginas enlazan a estas entidades por @id en vez de redefinirlas,
// para que Google las trate como una sola organización y una sola persona.

export const SITE_URL = 'https://www.stibios.com';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/sobre-mi/#person`;

export const PERSON_NAME = 'Carolina Rodríguez Bárcena';

export const organizationRef = { '@id': ORGANIZATION_ID };
export const personRef = { '@id': PERSON_ID };

const SAME_AS_PERSON = [
  'https://www.linkedin.com/in/carolinarodriguezbarcena/',
  'https://www.malt.com/profile/carolinarodriguez3',
  'https://carolinadev.vercel.app',
];

// Grafo global que se inyecta en todas las páginas desde Layout.astro.
export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': ORGANIZATION_ID,
      name: 'Stibios Labs',
      description:
        'Estudio de software unipersonal especializado en productos digitales para negocios pequeños y creadores.',
      url: `${SITE_URL}/`,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-256.png`, width: 256, height: 256 },
      image: `${SITE_URL}/og-image.jpg`,
      founder: personRef,
      areaServed: 'ES',
      serviceType: ['Desarrollo web', 'Automatización', 'Apps móviles', 'Productos digitales'],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: 'Stibios Labs',
      url: `${SITE_URL}/`,
      inLanguage: 'es-ES',
      publisher: organizationRef,
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: PERSON_NAME,
      url: `${SITE_URL}/sobre-mi/`,
      jobTitle: 'Desarrolladora Full Stack',
      description:
        'Especialista en productos digitales para negocios pequeños y creadores. Desarrollo web, automatización y apps a medida.',
      worksFor: organizationRef,
      knowsAbout: [
        'Desarrollo web para pequeños negocios',
        'Automatización de procesos',
        'Productos digitales para creadores',
        'Astro',
        'React',
        'TypeScript',
      ],
      sameAs: SAME_AS_PERSON,
    },
  ],
};
