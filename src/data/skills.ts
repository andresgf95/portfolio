export interface TechnicalSkillDomain {
  readonly id: 'soporte-sistemas' | 'redes-virtualizacion' | 'desarrollo-datos';
  readonly code: string;
  readonly area: string;
  readonly summary: string;
  readonly compactBullets: readonly string[];
  readonly competencies: readonly string[];
  readonly keyTags: readonly string[];
  readonly practicalScope: string;
}

export const technicalSkillDomains: readonly TechnicalSkillDomain[] = [
  {
    id: 'soporte-sistemas',
    code: 'Soporte & Sistemas',
    area: 'Soporte IT y Sistemas',
    summary:
      'Administración de puestos Linux/Windows, diagnóstico de hardware y atención resolutiva N1.',
    compactBullets: [
      'Hardware PC, periféricos, smartphones Android/iOS e impresoras en red',
      'Fedora Workstation, Windows 11 Pro, permisos y terminal Bash',
      'Elaboración de guías operativas y base de conocimiento interna',
    ],
    competencies: [
      'Diagnóstico y ensamblaje de hardware PC, mantenimiento preventivo y correctivo',
      'Soporte a nivel de usuario en puestos de trabajo e impresoras en red',
      'Configuración de smartphones corporativos (Android/iOS)',
      'Administración de Windows 11 Pro/Home y estación de trabajo Linux (Fedora Workstation)',
      'Gestión de permisos, terminal Bash, elaboración de guías y base de conocimiento',
    ],
    keyTags: [
      'Fedora Linux',
      'Windows 11 Pro',
      'Bash',
      'Hardware PC',
      'Impresoras en Red',
      'Android / iOS',
    ],
    practicalScope:
      'Puestos de oficina, almacenes logísticos y soporte in-situ o remoto a usuarios.',
  },
  {
    id: 'redes-virtualizacion',
    code: 'Redes & Virtualización',
    area: 'Redes, Virtualización y Entornos',
    summary:
      'Diagnóstico de conectividad LAN IPv4 y aislamiento de laboratorios virtuales y contenedores.',
    compactBullets: [
      'Topologías LAN, direccionamiento IPv4 y servicios DHCP / DNS',
      'Sondeo y diagnóstico con ping, traceroute, netstat y nmap básico',
      'VirtualBox (Debian 13 Server, Kali, Windows) y contenedores Docker',
    ],
    competencies: [
      'Topologías de red local, direccionamiento IPv4 y configuración DHCP/DNS',
      'Monitorización de tráfico y hosts activos en LAN',
      'Herramientas de diagnóstico de red (ping, traceroute, netstat, nmap básico)',
      'Entornos virtualizados en VirtualBox (Debian 13 Server, Kali Linux, Windows 10/11)',
      'Despliegue de contenedores Docker para pruebas locales',
    ],
    keyTags: [
      'IPv4 / LAN',
      'DHCP / DNS',
      'VirtualBox',
      'Debian 13 Server',
      'Docker',
      'ping / netstat',
    ],
    practicalScope: 'Aislamiento de incidencias de red y simulación segura cliente-servidor.',
  },
  {
    id: 'desarrollo-datos',
    code: 'Web & Datos',
    area: 'Desarrollo Web y Datos',
    summary:
      'Interfaces estáticas accesibles, programación tipada, bases de datos SQL y control con Git.',
    compactBullets: [
      'HTML5 semántico, CSS3 / Tailwind CSS, TypeScript y Astro',
      'Programación estructurada y POO en Java (DAW) + consultas SQL',
      'Control de versiones Git / GitHub y auditorías de SEO técnico',
    ],
    competencies: [
      'HTML5 semántico, maquetación modular con CSS3 y Tailwind CSS',
      'JavaScript (ES6+), TypeScript y framework web Astro',
      'Lenguaje Java (programación estructurada y POO en DAW)',
      'Consultas relacionales y modelado en SQL (MySQL / MariaDB / PostgreSQL)',
      'Control de versiones con Git, flujos colaborativos en GitHub y auditorías básicas de SEO técnico',
    ],
    keyTags: [
      'Astro 5',
      'TypeScript',
      'Tailwind CSS',
      'Java (POO)',
      'SQL (MySQL / PostgreSQL)',
      'Git / GitHub',
    ],
    practicalScope: 'Herramientas internas, portales web, bases de datos relacionales y scripts.',
  },
];
