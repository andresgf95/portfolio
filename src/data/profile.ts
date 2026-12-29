import { siteConfig } from './site';

export interface QuickLink {
  readonly id: 'github' | 'linkedin' | 'email';
  readonly label: string;
  readonly display: string;
  readonly href: string;
  readonly external: boolean;
}

export interface HeroPerspectiveCard {
  readonly label: string;
  readonly title: string;
  readonly detail: string;
}

export interface HeroPerspectiveMode {
  readonly id: 'rrhh' | 'it';
  readonly buttonLabel: string;
  readonly summary: string;
  readonly cards: readonly HeroPerspectiveCard[];
}

export interface HomelabNode {
  readonly id: string;
  readonly slotCode: string;
  readonly title: string;
  readonly tag: string;
  readonly description: string;
  readonly specs: readonly string[];
  readonly realScenarios: readonly string[];
}

export interface LanguageCompetency {
  readonly language: string;
  readonly level: string;
  readonly details: string;
}

export interface ProfileData {
  readonly availabilityBadge: string;
  readonly heading: string;
  readonly fullName: string;
  readonly brandName: string;
  readonly specialtySubtitle: string;
  readonly valueProposition: string;
  readonly aboutIntro: string;
  readonly locationLabel: string;
  readonly locationCoordinates: string;
  readonly heroPerspectives: readonly HeroPerspectiveMode[];
  readonly primaryCta: {
    readonly label: string;
    readonly href: string;
  };
  readonly secondaryCta: {
    readonly label: string;
    readonly href: string;
    readonly download: boolean;
  };
  readonly quickLinks: readonly QuickLink[];
  readonly operationalSnapshot: readonly {
    readonly label: string;
    readonly value: string;
  }[];
  readonly homelab: {
    readonly title: string;
    readonly subtitle: string;
    readonly nodes: readonly HomelabNode[];
    readonly valueForItTeam: string;
  };
  readonly languages: readonly LanguageCompetency[];
  readonly contact: {
    readonly heading: string;
    readonly subtitle: string;
    readonly copyEmail: {
      readonly idle: string;
      readonly copied: string;
      readonly error: string;
    };
    readonly form: {
      readonly nameLabel: string;
      readonly namePlaceholder: string;
      readonly emailLabel: string;
      readonly emailPlaceholder: string;
      readonly reasonLabel: string;
      readonly reasonOptions: readonly string[];
      readonly messageLabel: string;
      readonly messagePlaceholder: string;
      readonly submitIdle: string;
      readonly submitSending: string;
      readonly successMessage: string;
      readonly errorMessage: string;
    };
  };
}

export const profileData: ProfileData = {
  availabilityBadge: 'Disponible para oportunidades IT',
  heading: 'Andrés González',
  fullName: siteConfig.fullName,
  brandName: siteConfig.brandName,
  specialtySubtitle: siteConfig.roleSummary,
  valueProposition:
    'Resuelvo problemas técnicos con método, calma y trato cercano. Combino base sólida en sistemas Linux/Windows, redes y desarrollo web (DAW) con experiencia real trabajando bajo presión en entornos operativos y de atención a usuarios.',
  aboutIntro:
    'Entiendo la tecnología como una herramienta de servicio que solo funciona cuando resuelve fricciones reales para las personas. Mi perfil conecta dos mundos: la capacidad de profundizar en el sistema para entender el fallo técnico de raíz y la claridad para comunicarme con quien lo sufre sin tecnicismos innecesarios. No abordo las incidencias por intuición ni aplico parches temporales sin comprender el motivo; utilizo un enfoque empírico basado en aislar variables, reproducir el error, comprobar logs y documentar cada solución para que el sistema sea más predecible cada día.',
  locationLabel: 'Santiago de Compostela · Remoto',
  locationCoordinates: '42.88° N · 8.54° W',
  heroPerspectives: [
    {
      id: 'rrhh',
      buttonLabel: 'Modo RRHH',
      summary:
        'Resuelvo problemas técnicos con método, calma y trato cercano. Combino formación oficial en desarrollo web (DAW e IFCD0210) con experiencia real atendiendo a usuarios y operando bajo métricas exigentes.',
      cards: [
        {
          label: 'Atención a usuarios',
          title: 'Soporte directo y pedagogía',
          detail:
            'Incidencias N1 a personal de oficina y flota en Monbus, comunicando soluciones sin jerga.',
        },
        {
          label: 'Temple operativo',
          title: 'Fiabilidad bajo SLAs estrictos',
          detail:
            'Control de stock, trazabilidad y tiempos de respuesta en Leroy Merlín y DHL / MediaMarkt.',
        },
        {
          label: 'Base acreditada',
          title: 'CFGS DAW · IFCD0210 · B1/B2',
          detail:
            'Ciclo DAW en IES San Clemente, certificado Nivel 3 web e inglés técnico de documentación.',
        },
      ],
    },
    {
      id: 'it',
      buttonLabel: 'Modo Técnico IT',
      summary:
        'Diagnóstico empírico por descarte sistemático sobre estaciones Linux/Windows, redes locales IPv4 y aplicaciones web estáticas tipadas. Reproduzco fallos, inspecciono logs y documento cada solución.',
      cards: [
        {
          label: 'Sistemas y Puesto',
          title: 'Fedora Workstation · Win 11 Pro',
          detail:
            'Dual-boot diario, terminal Bash, permisos, hardware PC, smartphones e impresoras en red.',
        },
        {
          label: 'Redes y Laboratorio',
          title: 'LAN IPv4 · VirtualBox · Docker',
          detail:
            'DHCP/DNS, sondeo con Netwatch y LogLens, VMs Debian 13 / Kali y USB multi-boot de rescate.',
        },
        {
          label: 'Web y Datos',
          title: 'Astro 5 · TypeScript · Java · SQL',
          detail:
            'HTML5 semántico, Tailwind CSS, POO en Java, SQL relacional, Git y extensión Manifest V3.',
        },
      ],
    },
  ],
  primaryCta: {
    label: 'Explorar proyectos',
    href: '#proyectos',
  },
  secondaryCta: {
    label: 'Descargar CV (PDF)',
    href: siteConfig.cvPdfPath,
    download: true,
  },
  quickLinks: [
    {
      id: 'github',
      label: 'GitHub',
      display: 'github.com/andresgf95',
      href: siteConfig.githubUrl,
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      display: 'linkedin.com/in/andres-gonzalez-fernandez',
      href: siteConfig.linkedinUrl,
      external: true,
    },
    {
      id: 'email',
      label: 'Correo',
      display: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      external: false,
    },
  ],
  operationalSnapshot: [
    {
      label: 'Entorno base',
      value: 'Fedora · Windows 11',
    },
    {
      label: 'Red y lab',
      value: 'LAN · VirtualBox · Docker',
    },
    {
      label: 'Stack web',
      value: 'Astro · TS · Java · SQL',
    },
  ],
  homelab: {
    title: 'HomeLab y Entorno de Sistemas',
    subtitle: 'Infraestructura personal de pruebas, diagnóstico y aislamiento',
    nodes: [
      {
        id: 'dual-boot',
        slotCode: 'BLADE 01',
        title: 'Estación Dual-Boot Principal',
        tag: 'Fedora / Win 11 Pro',
        description:
          'Fedora Workstation (entorno diario de productividad, terminal y desarrollo) junto con Windows 11 Pro (administración, compatibilidad empresarial y suites ofimáticas).',
        specs: [
          'Fedora Workstation Linux',
          'Windows 11 Pro',
          'Bash CLI & Permisos',
          'Particionado Dual-Boot',
        ],
        realScenarios: [
          'Trabajo diario en terminal Linux, control de versiones Git y desarrollo Astro / TypeScript / Java.',
          'Validación cruzada de software corporativo, periféricos y administración local en Windows 11 Pro.',
        ],
      },
      {
        id: 'virtualization',
        slotCode: 'BLADE 02',
        title: 'Laboratorio de Virtualización',
        tag: 'VirtualBox · Debian 13',
        description:
          'Instancias locales aisladas en VirtualBox con Debian 13 Server (servicios de red, SSH, pruebas de configuración de servidores), Kali Linux (análisis y auditoría de seguridad defensiva) y Windows cliente (pruebas de políticas y software corporativo).',
        specs: [
          'VirtualBox Hypervisor',
          'Debian 13 Server (SSH)',
          'Kali Linux (Defensivo)',
          'Windows 10/11 Cliente',
        ],
        realScenarios: [
          'Segmentación de redes internas IPv4, acceso remoto SSH y administración de servicios en Debian 13.',
          'Pruebas controladas de conectividad LAN, auditoría defensiva y simulación cliente-servidor sin riesgo.',
        ],
      },
      {
        id: 'containers',
        slotCode: 'BLADE 03',
        title: 'Contenedores y Servicios',
        tag: 'Docker Local',
        description:
          'Docker local para despliegue rápido de servicios de prueba, bases de datos efímeras y entornos de desarrollo limpios sin alterar el sistema operativo anfitrión.',
        specs: [
          'Docker Engine Local',
          'MySQL / MariaDB / PostgreSQL',
          'Redes de Contenedores',
          'Volúmenes Efímeros',
        ],
        realScenarios: [
          'Levantamiento reproducible de motores SQL relacionales para prácticas de modelado y consultas en DAW.',
          'Aislamiento limpio de dependencias y pruebas de utilidades locales sin contaminar el sistema anfitrión.',
        ],
      },
      {
        id: 'field-diagnostics',
        slotCode: 'BLADE 04',
        title: 'Diagnóstico de Campo',
        tag: 'USB Multi-Boot · Rescate',
        description:
          'Almacenamiento USB multi-boot configurado con utilidades de rescate, clonación de imágenes, testeo de memoria RAM y comprobación de integridad en discos de almacenamiento.',
        specs: [
          'USB Multi-Boot',
          'Clonación de Imágenes',
          'Testeo de Memoria RAM',
          'Integridad de Discos',
        ],
        realScenarios: [
          'Arranque en vivo para recuperación de equipos bloqueados y respaldo previo a intervenciones de hardware.',
          'Descarte empírico de fallos físicos en módulos RAM y unidades de almacenamiento antes de reinstalar.',
        ],
      },
    ],
    valueForItTeam:
      'Este entorno demuestra que mi interés por los sistemas informáticos no se limita a la teoría de clase. Configurar, romper, reparar y aislar entornos de laboratorio de manera continua me proporciona solvencia técnica, velocidad de diagnóstico y seguridad al intervenir sobre plataformas de producción.',
  },
  languages: [
    {
      language: 'Castellano',
      level: 'Nativo',
      details: 'Lengua materna, dominio pleno oral y escrito.',
    },
    {
      language: 'Gallego',
      level: 'Nativo',
      details: 'Lengua materna, dominio pleno oral y escrito.',
    },
    {
      language: 'Inglés',
      level: 'Intermedio (B1/B2 funcional)',
      details:
        'Capacidad consolidada de lectura y comprensión fluida de documentación técnica oficial, especificaciones RFC, manuales de hardware, trazas de depuración y logs del sistema. Redacción técnica clara para tickets e incidencias.',
    },
  ],
  contact: {
    heading: '¿Hablamos?',
    subtitle:
      'Si buscas un perfil técnico con método para reforzar tu equipo de soporte IT, sistemas o desarrollo web, o si tienes un proyecto en el que pueda aportar valor, ponte en contacto conmigo. Respondo con rapidez.',
    copyEmail: {
      idle: 'Copiar correo',
      copied: '¡Correo copiado al portapapeles!',
      error: 'Error al copiar. Selecciona el correo manualmente.',
    },
    form: {
      nameLabel: 'Nombre completo *',
      namePlaceholder: 'Ej. Laura Gómez',
      emailLabel: 'Correo electrónico *',
      emailPlaceholder: 'laura@empresa.com',
      reasonLabel: 'Motivo de contacto',
      reasonOptions: [
        'Oportunidad laboral (Soporte IT / Sistemas)',
        'Oportunidad laboral (Desarrollo Web)',
        'Colaboración técnica / Proyecto',
        'Otro motivo',
      ],
      messageLabel: 'Mensaje *',
      messagePlaceholder:
        'Cuéntame brevemente en qué puedo ayudarte o qué perfil necesitas cubrir...',
      submitIdle: 'Enviar mensaje',
      submitSending: 'Enviando mensaje...',
      successMessage:
        'Gracias por escribirme. He recibido tu mensaje correctamente y te responderé en breve.',
      errorMessage:
        'No ha sido posible enviar el mensaje. Por favor, escríbeme directamente a agonzalez.develop@gmail.com.',
    },
  },
};
