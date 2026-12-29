export interface TechnicalSkillDomain {
  readonly id: 'soporte-sistemas' | 'redes-virtualizacion' | 'desarrollo-datos';
  readonly code: string;
  readonly area: string;
  readonly summary: string;
  readonly competencies: readonly string[];
  readonly keyTags: readonly string[];
  readonly practicalScope: string;
}

export const technicalSkillDomains: readonly TechnicalSkillDomain[] = [
  {
    id: 'soporte-sistemas',
    code: 'SYS / N1',
    area: 'Soporte IT y Sistemas',
    summary:
      'Diagnóstico de hardware y software, administración de puestos cliente y documentación de procedimientos.',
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
      'Base de Conocimiento',
    ],
    practicalScope:
      'Puestos de trabajo de oficina, almacenes logísticos, soporte in-situ y remoto a usuarios corporativos.',
  },
  {
    id: 'redes-virtualizacion',
    code: 'NET / LAB',
    area: 'Redes, Virtualización y Entornos',
    summary:
      'Conectividad LAN, diagnóstico de capa de red y aislamiento de servicios en máquinas virtuales y contenedores.',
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
      'ping / traceroute',
      'netstat / nmap',
    ],
    practicalScope:
      'Laboratorio de pruebas, aislamiento de incidencias en red, simulación de infraestructuras cliente-servidor.',
  },
  {
    id: 'desarrollo-datos',
    code: 'WEB / SQL',
    area: 'Desarrollo Web y Datos',
    summary:
      'Construcción de interfaces web accesibles, lógica estructurada, modelado relacional y control de versiones.',
    competencies: [
      'HTML5 semántico, maquetación modular con CSS3 y Tailwind CSS',
      'JavaScript (ES6+), TypeScript y framework web Astro',
      'Lenguaje Java (programación estructurada y POO en DAW)',
      'Consultas relacionales y modelado en SQL (MySQL / MariaDB / PostgreSQL)',
      'Control de versiones con Git, flujos colaborativos en GitHub y auditorías básicas de SEO técnico',
    ],
    keyTags: [
      'HTML5 / CSS3',
      'TypeScript',
      'Astro',
      'Tailwind CSS',
      'Java (POO)',
      'SQL (MySQL / PostgreSQL)',
      'Git / GitHub',
      'SEO Técnico',
    ],
    practicalScope:
      'Creación de herramientas internas, portales web corporativos, mantenimiento de bases de datos y scripts auxiliares.',
  },
];
