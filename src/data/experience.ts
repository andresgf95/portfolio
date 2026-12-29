export interface WorkExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly highlights: readonly string[];
  readonly domainTag: string;
  readonly badges: readonly [string, string];
}

export interface EducationItem {
  readonly id: string;
  readonly title: string;
  readonly institution?: string;
  readonly status?: string;
  readonly description?: string;
  readonly completedModules?: readonly string[];
  readonly currentModules?: readonly string[];
}

export const workExperience: readonly WorkExperienceItem[] = [
  {
    id: 'leroy-merlin',
    role: 'Operaciones Logísticas',
    organization: 'Leroy Merlín',
    period: '2025 – 2026',
    domainTag: 'Operativa · BackOffice · RF',
    badges: ['BackOffice & RF', 'Control de Stock'],
    highlights: [
      'Gestión operativa de pedidos de cliente, reposición y verificación de entradas de mercancía en almacén central.',
      'Utilización constante de aplicaciones de gestión interna: software de BackOffice, portal de tránsito y terminales de radiofrecuencia (RF) para lectura de códigos y control de existencias.',
      'Trabajo coordinado en turnos rotativos bajo métricas de tiempo y calidad de preparación, resolviendo descuadres físicos y documentales sobre la marcha.',
    ],
  },
  {
    id: 'dhl-mediamarkt',
    role: 'Operativa Logística y Fulfillment',
    organization: 'DHL / MediaMarkt',
    period: '2026',
    domainTag: 'SLAs · Trazabilidad · Incidencias',
    badges: ['Cumplimiento SLAs', 'Trazabilidad'],
    highlights: [
      'Procesamiento masivo de expediciones, clasificación y verificación de trazabilidad de stock en plataforma logística de comercio electrónico de alta demanda.',
      'Cumplimiento estricto de Acuerdos de Nivel de Servicio (SLAs) durante picos de actividad operativa.',
      'Detección temprana de anomalías en etiquetado, paquetería dañada e incidencias en sistema de expedición, coordinando soluciones con el área de supervisión.',
    ],
  },
  {
    id: 'monbus',
    role: 'Administrativo de Tráfico y Soporte a Usuarios',
    organization: 'Monbus',
    period: '2022',
    domainTag: 'Soporte IT N1 · Hardware · Usuarios',
    badges: ['Soporte IT N1', 'Hardware & Red'],
    highlights: [
      'Atención directa y resolución de incidencias técnicas de primer nivel a conductores y personal administrativo: configuración de smartphones de empresa, resolución de bloqueos en software interno y soporte sobre hardware de oficina (equipos de sobremesa, periféricos e impresoras en red).',
      'Gestión documental, registro de datos de servicios en bases corporativas y soporte a la coordinación de tráfico.',
      'Intermediación entre el personal no técnico y los responsables de sistemas centrales para el seguimiento de incidencias complejas.',
    ],
  },
  {
    id: 'tci-galicia-concello-lugo',
    role: 'Marketing Digital y Posicionamiento Web',
    organization: 'TCI Galicia / Concello de Lugo',
    period: '2019 – 2021',
    domainTag: 'Portales Web · SEO Técnico · Analítica',
    badges: ['Portales Web', 'SEO Técnico'],
    highlights: [
      'Mantenimiento y actualización de portales web municipales, incluyendo el soporte técnico y de contenidos al proyecto cultural Arqueolucus.',
      'Ejecución de tareas de SEO técnico en páginas: optimización de estructura de encabezados, compresión de activos, indexabilidad, marcado de datos y auditorías de rendimiento en Google Search Console y Analytics.',
      'Gestión de canales de comunicación digital y redacción de copys técnicos y divulgativos para diversos públicos.',
    ],
  },
];

export const educationAndCertifications: readonly EducationItem[] = [
  {
    id: 'cfgs-daw',
    title: 'CFGS Desarrollo de Aplicaciones Web (DAW)',
    institution: 'IES San Clemente, Santiago de Compostela (Modalidad a distancia)',
    status: 'En curso',
    completedModules: [
      'Sistemas Informáticos',
      'Lenguajes de Marcas y Sistemas de Gestión de Información',
      'Entornos de Desarrollo',
      'Formación y Orientación Laboral (FOL)',
      'Empresa e Iniciativa Emprendedora (EIE)',
    ],
    currentModules: [
      'Programación (Java orientado a objetos)',
      'Bases de Datos (Modelado relacional y consultas SQL)',
    ],
  },
  {
    id: 'certificado-ifcd0210',
    title:
      'Certificado de Profesionalidad Nivel 3: Desarrollo de Aplicaciones con Tecnologías Web (IFCD0210)',
    description:
      'Acreditación oficial en arquitectura frontend/backend, programación en entorno cliente/servidor y despliegue de aplicaciones web interactivas.',
  },
  {
    id: 'certificado-marketing-comunicacion',
    title: 'Certificado de Profesionalidad: Marketing y Comunicación',
    description:
      'Competencias transversales en comunicación institucional, redacción estratégica, relación con clientes y gestión de canales digitales.',
  },
];
