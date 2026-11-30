const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://7onyx7.vercel.app';

export const site = {
  url: new URL(process.env.SITE_URL || productionUrl).origin,
  name: 'Romeo Shamoun',
  title: 'Romeo Shamoun | Software Developer & NightAI Founder',
  description:
    'Romeo Shamoun is a software developer and NightAI founder building websites, AI agents, and full-stack applications for clients worldwide.',
};

export const profileStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      inLanguage: 'en-US',
      publisher: { '@id': `${site.url}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${site.url}/#profile`,
      url: `${site.url}/`,
      name: site.title,
      description: site.description,
      isPartOf: { '@id': `${site.url}/#website` },
      mainEntity: { '@id': `${site.url}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: site.name,
      url: `${site.url}/`,
      jobTitle: 'Software Developer and Founder',
      description: site.description,
      homeLocation: { '@type': 'City', name: 'Chicago' },
      sameAs: [
        'https://github.com/7onyx7',
        'https://www.linkedin.com/in/romeoshamoun',
      ],
      knowsAbout: [
        'Web development',
        'AI agents',
        'Workflow automation',
        'Full-stack applications',
        'React',
        'Next.js',
        'TypeScript',
      ],
      worksFor: { '@id': 'https://getnightai.com/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://getnightai.com/#organization',
      name: 'NightAI',
      url: 'https://getnightai.com/',
      description: 'AI intake for law firms, custom automation, and websites.',
      founder: { '@id': `${site.url}/#person` },
    },
  ],
};
