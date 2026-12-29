export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface SiteConfig {
  readonly brandName: string;
  readonly fullName: string;
  readonly roleSummary: string;
  readonly location: string;
  readonly availabilityBadge: string;
  readonly email: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
  readonly cvPdfPath: string;
  readonly cvPrintPath: string;
  readonly seo: {
    readonly defaultTitle: string;
    readonly defaultDescription: string;
    readonly ogTitle: string;
    readonly ogDescription: string;
  };
  readonly navItems: readonly NavItem[];
}

export const siteConfig: SiteConfig = {
  brandName: 'Agonzalez',
  fullName: 'Andrés González Fernández',
  roleSummary: 'Perfil Técnico Híbrido · Soporte IT, Sistemas y Desarrollo Web',
  location: 'Santiago de Compostela, Galicia',
  availabilityBadge: 'Disponible para oportunidades IT · Santiago de Compostela / Remoto',
  email: 'agonzalez.develop@gmail.com',
  githubUrl: 'https://github.com/andresgf95',
  linkedinUrl: 'https://www.linkedin.com/in/andres-gonzalez-fernandez/',
  cvPdfPath: '/cv-andres-gonzalez.pdf',
  cvPrintPath: '/cv',
  seo: {
    defaultTitle: 'Andrés González | Soporte Técnico IT, Sistemas y Desarrollo Web',
    defaultDescription:
      'Perfil técnico híbrido en Santiago de Compostela. Soporte técnico IT, administración Linux/Windows, redes y desarrollo web. Diagnóstico empírico y metódico.',
    ogTitle: 'Andrés González | Perfil Técnico Híbrido: Soporte IT, Sistemas y Web',
    ogDescription:
      'Resolución de problemas técnicos con método, base sólida en sistemas, redes y desarrollo web. Descubre proyectos reales, laboratorio y trayectoria.',
  },
  navItems: [
    { label: 'Sobre mí', href: '/#sobre-mi' },
    { label: 'Fortalezas', href: '/#como-trabajo' },
    { label: 'Capacidades', href: '/#capacidades' },
    { label: 'Proyectos', href: '/#proyectos' },
    { label: 'Trayectoria', href: '/#trayectoria' },
    { label: 'Contacto', href: '/#contacto' },
  ],
};

export function buildPersonJsonLd(siteOrigin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.fullName,
    alternateName: siteConfig.brandName,
    jobTitle: 'Especialista en Soporte Técnico IT, Sistemas y Desarrollo Web',
    description:
      'Profesional técnico híbrido especializado en soporte IT, administración de sistemas Linux/Windows, redes locales y desarrollo de aplicaciones web.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Santiago de Compostela',
      addressRegion: 'Galicia',
      addressCountry: 'ES',
    },
    url: siteOrigin,
    sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
    knowsAbout: [
      'Soporte Técnico IT',
      'Administración de Sistemas Linux y Windows',
      'Redes Locales y Diagnóstico de Conectividad',
      'Desarrollo Web Frontend y Backend',
      'Virtualización con VirtualBox y Docker',
      'Diagnóstico Hardware y Software',
      'SQL y Bases de Datos Relacionales',
      'Automatización y Scripting Bash',
    ],
  };
}
