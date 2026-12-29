export interface OperationalStrength {
  readonly id: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly evidenceTag: string;
}

export const operationalStrengths: readonly OperationalStrength[] = [
  {
    id: 'diagnostico-empirico',
    indexLabel: '01',
    title: 'Diagnóstico empírico y autonomía',
    subtitle: 'No adivino: aíslo, pruebo y resuelvo.',
    description:
      'Abordo las averías de hardware, problemas de conectividad o bugs de software mediante el método de descarte sistemático. Inspecciono logs del sistema, monitorizo interfaces y analizo dependencias antes de escalar una incidencia. La documentación técnica previa y el registro posterior son pasos obligatorios en mi rutina de trabajo.',
    evidenceTag: 'Logs · Descarte sistemático · Trazabilidad',
  },
  {
    id: 'comunicacion-clara',
    indexLabel: '02',
    title: 'Comunicación clara sin tecnicismos',
    subtitle: 'Traduzco lo técnico a lenguaje humano.',
    description:
      'Tratar con usuarios bloqueados exige paciencia, escucha activa y pedagogía. Cuento con experiencia directa en soporte a usuarios y atención operativa, lo que me permite explicar qué sucede, cómo lo resolvemos y qué pautas seguir para evitar que vuelva a ocurrir, transmitiendo calma y control en todo momento.',
    evidenceTag: 'Soporte a usuarios · Pedagogía operativa',
  },
  {
    id: 'temple-bajo-presion',
    indexLabel: '03',
    title: 'Temple y fiabilidad bajo presión',
    subtitle: 'Orden en entornos de alto volumen.',
    description:
      'Mi paso por logística de alta demanda y gestión operativa me entrenó para operar con plazos estrictos y cargas elevadas de trabajo. Sé priorizar incidencias críticas, mantener la trazabilidad de cada acción y tomar decisiones estructuradas en momentos de bloqueo sin perder el rigor ni el detalle.',
    evidenceTag: 'Cumplimiento de SLAs · Alta concurrencia',
  },
  {
    id: 'aprendizaje-estructurado',
    indexLabel: '04',
    title: 'Aprendizaje continuo y método estructurado',
    subtitle: 'Documentar y mejorar cada proceso.',
    description:
      'Curso de forma activa el ciclo superior DAW mientras mantengo mi laboratorio personal de pruebas. Me enfoco en asimilar fundamentos sólidos en lugar de memorizar recetas rápidas. Si detecto una tarea repetitiva o un procedimiento ambiguo, genero un manual paso a paso o un script para estandarizarlo.',
    evidenceTag: 'CFGS DAW · HomeLab · Estandarización',
  },
];
