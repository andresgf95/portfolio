export interface IncidentFlowStage {
  readonly id: 'aislar' | 'comunicar' | 'resolver' | 'documentar';
  readonly stepNumber: string;
  readonly shortLabel: string;
  readonly technicalHeading: string;
  readonly technicalSummary: string;
  readonly technicalTags: readonly string[];
  readonly humanHeading: string;
  readonly humanSubtitle: string;
  readonly humanEvidence: string;
  readonly realContextBadge: string;
}

export const incidentFlowStages: readonly IncidentFlowStage[] = [
  {
    id: 'aislar',
    stepNumber: '01',
    shortLabel: 'Aislar',
    technicalHeading: 'Delimitación reproducible del perímetro del fallo',
    technicalSummary:
      'Descarte sistemático desde capa física y enlace hasta servicios: verificación de conectividad LAN, reproducción controlada e inspección de logs e interfaces antes de escalar.',
    technicalTags: [
      'Logs del sistema',
      'Capa física / IPv4',
      'ping · netstat',
      'Descarte sistemático',
    ],
    humanHeading: 'Diagnóstico empírico y autonomía',
    humanSubtitle: 'No adivino: aíslo, pruebo y resuelvo.',
    humanEvidence:
      'Práctica diaria sobre estación dual-boot Fedora Workstation / Windows 11 Pro y laboratorio VirtualBox (Debian 13 Server, Kali Linux), utilizando utilidades propias como Netwatch y LogLens para localizar causas raíz sin aplicar parches a ciegas.',
    realContextBadge: 'HomeLab · Fedora / Debian 13 · Netwatch',
  },
  {
    id: 'comunicar',
    stepNumber: '02',
    shortLabel: 'Comunicar',
    technicalHeading: 'Traducción operativa del estado e impacto real',
    technicalSummary:
      'Síntesis clara del alcance de la avería, tiempos estimados y alternativas temporales operativas, manteniendo informados tanto al usuario bloqueado como a los responsables centrales.',
    technicalTags: [
      'Soporte N1',
      'Intermediación IT',
      'Trazabilidad de tickets',
      'Pautas preventivas',
    ],
    humanHeading: 'Comunicación clara sin tecnicismos',
    humanSubtitle: 'Traduzco lo técnico a lenguaje humano.',
    humanEvidence:
      'Aplicado directamente en Monbus dando soporte técnico de primer nivel a conductores y personal administrativo (smartphones corporativos, software interno, equipos e impresoras en red) e intermediando con sistemas centrales.',
    realContextBadge: 'Monbus · Soporte directo a usuarios',
  },
  {
    id: 'resolver',
    stepNumber: '03',
    shortLabel: 'Resolver',
    technicalHeading: 'Ejecución del protocolo correctivo con control operativo',
    technicalSummary:
      'Intervención ordenada sobre hardware, red o software priorizando la continuidad del servicio, validando la recuperación con pruebas reales y verificando que no queden efectos colaterales.',
    technicalTags: [
      'Priorización crítica',
      'Continuidad operativa',
      'Terminales RF / BackOffice',
      'Control de SLAs',
    ],
    humanHeading: 'Temple y fiabilidad bajo presión',
    humanSubtitle: 'Orden en entornos de alto volumen.',
    humanEvidence:
      'Entrenado en operativas logísticas de alta demanda en Leroy Merlín y DHL / MediaMarkt, trabajando con terminales de radiofrecuencia, portales de tránsito y software de BackOffice bajo SLAs estrictos y resolución de incidencias en marcha.',
    realContextBadge: 'Leroy Merlín · DHL / MediaMarkt',
  },
  {
    id: 'documentar',
    stepNumber: '04',
    shortLabel: 'Documentar',
    technicalHeading: 'Estandarización en base de conocimiento y automatización',
    technicalSummary:
      'Registro estructurado de síntoma, causa raíz y pasos de resolución en guías internas o scripts reutilizables para prevenir recurrencias y hacer el sistema más predecible.',
    technicalTags: [
      'Base de conocimiento',
      'Guías paso a paso',
      'Bash / Scripts',
      'Git · Markdown',
    ],
    humanHeading: 'Aprendizaje continuo y método estructurado',
    humanSubtitle: 'Documentar y mejorar cada proceso.',
    humanEvidence:
      'Consolidado cursando el CFGS DAW en el IES San Clemente y el certificado Nivel 3 (IFCD0210), junto con mantenimiento técnico y auditorías web para TCI Galicia / Concello de Lugo y flujos documentados en proyectos propios.',
    realContextBadge: 'IES San Clemente (DAW) · TCI Galicia',
  },
];
