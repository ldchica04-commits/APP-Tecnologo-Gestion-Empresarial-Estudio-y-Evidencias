import { CompetencyDefinition, Question, KolbStyle } from '../../types';

const makeQuestions = (
  rapPrefix: string,
  items: Record<KolbStyle, Array<Omit<Question, 'id' | 'questionNumber'>>>
): Record<KolbStyle, Question[]> => {
  const result = {} as Record<KolbStyle, Question[]>;
  (Object.keys(items) as KolbStyle[]).forEach((style) => {
    const tag = style.substring(0, 3).toLowerCase();
    result[style] = items[style].map((q, idx) => ({
      ...q,
      id: `${rapPrefix}_${tag}_${idx + 1}`,
      questionNumber: idx + 1,
    }));
  });
  return result;
};

const rap1Diff = makeQuestions('c14_r1', {
  Acomodador: [
    {
      scenario: 'La gerencia convoca de urgencia al tecnólogo porque el principal competidor lanzó una rebaja del 20% en su línea estrella y las ventas semanales cayeron abruptamente.',
      question: '¿Qué acción estratégica inmediata debe liderar para reorientar los objetivos de corto plazo?',
      options: [
        { id: 'a', text: 'Activar una mesa táctica de respuesta para ajustar la propuesta de valor y promociones sin sacrificar el margen mínimo.' },
        { id: 'b', text: 'Suspender la planeación anual y esperar seis meses a que el mercado se estabilice.' },
        { id: 'c', text: 'Despedir al equipo comercial antes de analizar las causas.' },
        { id: 'd', text: 'Copiar exactamente los precios del competidor operando a pérdida.' }
      ],
      correctOptionId: 'a',
      explanation: 'La dirección estratégica ágil exige responder en campo protegiendo la propuesta de valor y la sostenibilidad financiera.',
      competencyStandard: 'Planeación Estratégica Situacional SENA.'
    },
    {
      scenario: 'Durante el despliegue del plan estratégico en planta, los supervisores manifiestan no entender cómo sus metas diarias aportan a la visión de la empresa.',
      question: '¿Qué intervención práctica resuelve de inmediato esta desconexión operativa?',
      options: [
        { id: 'a', text: 'Traducir los objetivos estratégicos en metas operativas semanales visibles en cada estación de trabajo.' },
        { id: 'b', text: 'Enviar el documento completo de 80 páginas de la junta directiva por correo.' },
        { id: 'c', text: 'Eliminar la visión organizacional para no confundir al personal.' },
        { id: 'd', text: 'Dejar que cada supervisor fije sus propias metas sin alineación.' }
      ],
      correctOptionId: 'a',
      explanation: 'El despliegue estratégico (Hoshin Kanri / Cascada de Objetivos) requiere aterrizar la estrategia en metas operativas claras.',
      competencyStandard: 'Despliegue de Objetivos Organizacionales.'
    },
    {
      scenario: 'Un proyecto de expansión de sucursal enfrenta un retraso crítico por demora en la licencia municipal de funcionamiento.',
      question: '¿Cuál alternativa de solución mantiene el cronograma general sin incumplir la ley?',
      options: [
        { id: 'a', text: 'Reprogramar en paralelo la adecuación interna y la capacitación del personal mientras se subsana el trámite legal.' },
        { id: 'b', text: 'Abrir las puertas al público sin licencia asumiendo multas de cierre.' },
        { id: 'c', text: 'Detener absolutamente todas las actividades durante tres meses.' },
        { id: 'd', text: 'Cancelar definitivamente el proyecto de expansión.' }
      ],
      correctOptionId: 'a',
      explanation: 'La gestión ágil de proyectos prioriza rutas paralelas lícitas para mitigar el impacto en la ruta crítica.',
      competencyStandard: 'Gestión de Ruta Crítica y Contingencias.'
    },
    {
      scenario: 'El gerente solicita una alternativa rápida porque el presupuesto de gastos administrativos se agotó al 90% en el tercer trimestre.',
      question: '¿Qué medida práctica permite sostener la operación hasta fin de año?',
      options: [
        { id: 'a', text: 'Priorizar gastos esenciales críticos y renegociar plazos con proveedores no urgentes.' },
        { id: 'b', text: 'Ocultar las facturas pendientes para el siguiente año fiscal.' },
        { id: 'c', text: 'Paralizar la atención a clientes durante el último trimestre.' },
        { id: 'd', text: 'Adquirir créditos de consumo personal a nombre de los empleados.' }
      ],
      correctOptionId: 'a',
      explanation: 'La priorización presupuestal (presupuesto base cero táctico) protege la continuidad del negocio sin comprometer su ética.',
      competencyStandard: 'Control Presupuestal y Toma de Decisiones.'
    },
    {
      scenario: 'En una reunión de seguimiento, dos áreas estratégicas (Ventas y Producción) se culpan mutuamente por incumplir pedidos urgentes.',
      question: '¿Qué acción práctica inmediata debe tomar el tecnólogo para destrabar la operación?',
      options: [
        { id: 'a', text: 'Establecer un acuerdo de nivel de servicio (ANS) conjunto con tiempos de corte diarios y responsables.' },
        { id: 'b', text: 'Solicitar a ambas áreas que redacten comunicados formales acusatorios.' },
        { id: 'c', text: 'Suspender los pedidos urgentes de todos los clientes.' },
        { id: 'd', text: 'Dejar que las áreas resuelvan sus conflictos sin mediación.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los acuerdos de nivel de servicio internos (ANS/SLA) alinean la ejecución interáreas de forma práctica y medible.',
      competencyStandard: 'Coordinación Interfuncional SENA.'
    }
  ],
  Divergente: [
    {
      scenario: 'Una empresa familiar busca renovar su direccionamiento estratégico, pero los empleados antiguos sienten temor de perder sus costumbres laborales.',
      question: '¿Qué estrategia integradora facilita la construcción participativa de la nueva visión?',
      options: [
        { id: 'a', text: 'Realizar talleres de co-creación donde colaboradores antiguos y nuevos aporten valores e ideas al plan estratégico.' },
        { id: 'b', text: 'Imponer los cambios mediante memorandos sancionatorios sin escuchar al equipo.' },
        { id: 'c', text: 'Mantener el plan antiguo sin adaptarlo al entorno actual.' },
        { id: 'd', text: 'Reemplazar a todo el personal con más de cinco años en la empresa.' }
      ],
      correctOptionId: 'a',
      explanation: 'La gestión del cambio participativa reduce la resistencia y fortalece el compromiso cultural con la estrategia.',
      competencyStandard: 'Gestión del Cambio y Cultura Organizacional.'
    },
    {
      scenario: 'Al analizar grupos de interés (stakeholders), se detecta que la comunidad vecina está inconforme con los horarios de cargue de la bodega.',
      question: '¿Cuál alternativa de solución equilibra la operación empresarial con la responsabilidad social?',
      options: [
        { id: 'a', text: 'Concertar con la comunidad franjas horarias diurnas y medidas de mitigación de ruido.' },
        { id: 'b', text: 'Ignorar los reclamos porque la empresa tiene registro mercantil vigente.' },
        { id: 'c', text: 'Trasladar el ruido a horarios de madrugada sin previo aviso.' },
        { id: 'd', text: 'Cerrar la bodega permanentemente.' }
      ],
      correctOptionId: 'a',
      explanation: 'El enfoque de partes interesadas (ISO 9001 / RSE) busca soluciones de valor compartido y convivencia sostenible.',
      competencyStandard: 'Gestión de Partes Interesadas (Stakeholders).'
    },
    {
      scenario: 'Un equipo de innovación propone cuatro ideas muy distintas para diversificar ingresos en una pyme de servicios.',
      question: '¿Cómo evaluar estas alternativas considerando múltiples perspectivas antes de invertir?',
      options: [
        { id: 'a', text: 'Aplicar una matriz de impacto vs. viabilidad evaluando criterios financieros, humanos, sociales y de cliente.' },
        { id: 'b', text: 'Elegir la idea del colaborador con mayor antigüedad sin evaluarla.' },
        { id: 'c', text: 'Descartar todas las ideas por considerarse riesgosas.' },
        { id: 'd', text: 'Ejecutar las cuatro ideas al mismo tiempo sin presupuesto.' }
      ],
      correctOptionId: 'a',
      explanation: 'La matriz impacto-viabilidad permite ponderar creativamente múltiples criterios objetivos antes de decidir.',
      competencyStandard: 'Evaluación de Alternativas Estratégicas.'
    },
    {
      scenario: 'El clima laboral se ha deteriorado tras la fusión de dos departamentos comerciales con culturas distintas.',
      question: '¿Qué iniciativa estratégica fortalece la cohesión y el logro de objetivos comunes?',
      options: [
        { id: 'a', text: 'Definir valores compartidos, metas grupales colaborativas y espacios de retroalimentación abierta.' },
        { id: 'b', text: 'Fomentar competencia interna agresiva quitando bonos al equipo más lento.' },
        { id: 'c', text: 'Separar físicamente a los equipos para que nunca interactúen.' },
        { id: 'd', text: 'Prohibir las reuniones de equipo durante todo el año.' }
      ],
      correctOptionId: 'a',
      explanation: 'Integrar culturas organizacionales requiere alinear valores, incentivos colaborativos y comunicación empática.',
      competencyStandard: 'Alineación Cultural y Liderazgo.'
    },
    {
      scenario: 'Los clientes jóvenes perciben la marca como tradicional y poco conectada con la sostenibilidad ambiental.',
      question: '¿Qué enfoque estratégico renueva la propuesta de valor sin perder identidad?',
      options: [
        { id: 'a', text: 'Rediseñar empaques sostenibles y comunicar el propósito ambiental de forma transparente.' },
        { id: 'b', text: 'Cambiar el logotipo por color verde sin modificar ninguna práctica real (greenwashing).' },
        { id: 'c', text: 'Dejar de vender a clientes jóvenes.' },
        { id: 'd', text: 'Aumentar el precio sin ofrecer ningún beneficio adicional.' }
      ],
      correctOptionId: 'a',
      explanation: 'La sostenibilidad auténtica integra el propósito ecológico en el producto y en la estrategia de negocio.',
      competencyStandard: 'Propuesta de Valor y Sostenibilidad.'
    }
  ],
  Convergente: [
    {
      scenario: 'La gerencia redacta el objetivo: "Aumentar bastante las ventas pronto". El tecnólogo debe reformularlo bajo metodología SMART.',
      question: '¿Cuál formulación cumple estrictamente los 5 criterios SMART (Específico, Medible, Alcanzable, Relevante, Temporal)?',
      options: [
        { id: 'a', text: 'Incrementar las ventas netas de la línea corporativa en un 15% respecto al año anterior al cierre del cuarto trimestre.' },
        { id: 'b', text: 'Vender muchísimo más todos los días para ser los mejores del país.' },
        { id: 'c', text: 'Duplicar la utilidad en una semana sin inversión ni personal adicional.' },
        { id: 'd', text: 'Mejorar la percepción general del equipo comercial en el futuro.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un objetivo SMART cuantifica la meta (15%), especifica el alcance (línea corporativa) y define un horizonte temporal exacto (cierre del Q4).',
      competencyStandard: 'Formulación de Objetivos SMART SENA.'
    },
    {
      scenario: 'En una evaluación de alternativas de inversión, el Proyecto A cuesta $40.000.000 y genera un beneficio neto anual de $16.000.000; el Proyecto B cuesta $50.000.000 y genera $15.000.000.',
      question: 'Con base en el Retorno sobre la Inversión (ROI) simple anual, ¿qué alternativa es más eficiente?',
      options: [
        { id: 'a', text: 'El Proyecto A, porque su ROI anual es del 40% frente al 30% del Proyecto B.' },
        { id: 'b', text: 'El Proyecto B, porque requiere mayor capital inicial.' },
        { id: 'c', text: 'Ambos proyectos tienen exactamente el mismo retorno.' },
        { id: 'd', text: 'Ninguno puede evaluarse sin primero contratar una auditoría externa.' }
      ],
      correctOptionId: 'a',
      explanation: 'ROI Proyecto A = (16M / 40M) * 100 = 40%. ROI Proyecto B = (15M / 50M) * 100 = 30%. El Proyecto A ofrece mayor rentabilidad por peso invertido.',
      competencyStandard: 'Evaluación Cuantitativa de Alternativas.'
    },
    {
      scenario: 'Un análisis de Pareto sobre 200 fallas administrativas revela que 150 de ellas provienen de solo 2 causas: errores de digitación (90) y reprocesos de aprobación (60).',
      question: 'Según el principio 80/20, ¿qué porcentaje acumulado representan esas 2 causas y dónde debe enfocarse el plan?',
      options: [
        { id: 'a', text: 'Representan el 75% del total de fallas; el plan de mejora debe priorizar la automatización de captura y flujo de aprobaciones.' },
        { id: 'b', text: 'Representan el 25% y deben ignorarse para atender primero las fallas menores.' },
        { id: 'c', text: 'Representan el 50% y solo se corrigen despidiendo personal.' },
        { id: 'd', text: 'No se puede aplicar Pareto a procesos administrativos.' }
      ],
      correctOptionId: 'a',
      explanation: '(90 + 60) / 200 = 150 / 200 = 75%. Atacar las pocas causas vitales genera el mayor impacto de mejora.',
      competencyStandard: 'Herramientas Estadísticas de Priorización (Pareto).'
    },
    {
      scenario: 'Al estructurar un plan de acción 5W2H para reducir el tiempo de respuesta a cotizaciones de 48h a 12h, ya se definieron Qué, Por qué, Quién, Dónde, Cuándo y Cómo.',
      question: '¿Qué componente cuantitativo falta para completar la herramienta 5W2H?',
      options: [
        { id: 'a', text: 'How Much (Cuánto cuesta): presupuesto y recursos financieros asignados para la implementación.' },
        { id: 'b', text: 'Who Else: listado de familiares de los empleados.' },
        { id: 'c', text: 'La reseña histórica de la fundación de la empresa.' },
        { id: 'd', text: 'El color institucional de las carpetas físicas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las 2H corresponden a How (Cómo - método) y How Much (Cuánto - presupuesto o costo estimado).',
      competencyStandard: 'Metodología de Planes de Acción 5W2H.'
    },
    {
      scenario: 'En una matriz de ponderación multicriterio, los pesos suman 1.0: Costo (0.4), Tiempo (0.3) y Calidad (0.3). La Opción X obtiene: Costo 8, Tiempo 7, Calidad 9.',
      question: '¿Cuál es el puntaje ponderado total de la Opción X?',
      options: [
        { id: 'a', text: '8.0 puntos (3.2 + 2.1 + 2.7 = 8.0).' },
        { id: 'b', text: '24.0 puntos.' },
        { id: 'c', text: '7.5 puntos.' },
        { id: 'd', text: '6.8 puntos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cálculo: (8 * 0.4) + (7 * 0.3) + (9 * 0.3) = 3.2 + 2.1 + 2.7 = 8.0.',
      competencyStandard: 'Matrices de Decisión Multicriterio.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Un aprendiz confunde el concepto de Misión con el de Visión en la formulación del direccionamiento estratégico.',
      question: '¿Cuál distinción teórica es conceptualmente exacta según la administración estratégica?',
      options: [
        { id: 'a', text: 'La Misión define la razón de ser actual de la empresa y a quién sirve; la Visión proyecta el estado futuro deseado a largo plazo.' },
        { id: 'b', text: 'La Misión es exclusiva de entidades públicas y la Visión de empresas privadas.' },
        { id: 'c', text: 'La Visión detalla los horarios diarios de entrada y la Misión los salarios.' },
        { id: 'd', text: 'Ambos términos significan exactamente lo mismo y son intercambiables.' }
      ],
      correctOptionId: 'a',
      explanation: 'En planeación estratégica (Chiavenato, David), la misión responde al propósito presente y la visión al norte futuro aspiracional.',
      competencyStandard: 'Fundamentos de Planeación Estratégica.'
    },
    {
      scenario: 'El modelo de Administración por Objetivos (APO) propuesto por Peter Drucker orienta la relación entre directivos y colaboradores.',
      question: '¿Cuál es el principio teórico central de la APO?',
      options: [
        { id: 'a', text: 'La fijación conjunta de objetivos medibles entre superior y colaborador, evaluando resultados en lugar de solo tareas rutinarias.' },
        { id: 'b', text: 'La centralización absoluta de órdenes sin retroalimentación.' },
        { id: 'c', text: 'La eliminación de todo indicador de desempeño.' },
        { id: 'd', text: 'La sustitución de objetivos estratégicos por improvisación diaria.' }
      ],
      correctOptionId: 'a',
      explanation: 'La APO alinea metas individuales con objetivos organizacionales mediante concertación y seguimiento periódico.',
      competencyStandard: 'Teoría Administrativa y APO.'
    },
    {
      scenario: 'Dentro de la estructura de niveles de planeación organizacional se distinguen tres horizontes jerárquicos.',
      question: '¿Cómo se ordenan correctamente de mayor a menor alcance institucional?',
      options: [
        { id: 'a', text: '1. Planeación Estratégica (alta dirección / largo plazo), 2. Planeación Táctica (áreas funcionales / mediano plazo), 3. Planeación Operativa (tareas diarias / corto plazo).' },
        { id: 'b', text: '1. Operativa, 2. Estratégica, 3. Táctica.' },
        { id: 'c', text: '1. Táctica, 2. Operativa, 3. Estratégica.' },
        { id: 'd', text: 'Solo existe planeación operativa en las pymes.' }
      ],
      correctOptionId: 'a',
      explanation: 'La jerarquía clásica establece la cascada Estratégica -> Táctica -> Operativa.',
      competencyStandard: 'Niveles de Planeación Administrativa.'
    },
    {
      scenario: 'Al estructurar el mapa estratégico bajo el Cuadro de Mando Integral (Balanced Scorecard) de Kaplan y Norton.',
      question: '¿Cuál es la relación causa-efecto teórica entre sus cuatro perspectivas?',
      options: [
        { id: 'a', text: 'El Aprendizaje y Crecimiento impulsa los Procesos Internos, los cuales generan valor para los Clientes y esto se traduce en resultados Financieros.' },
        { id: 'b', text: 'La perspectiva Financiera no tiene relación con los procesos ni con los clientes.' },
        { id: 'c', text: 'El aprendizaje es la consecuencia final que solo ocurre después de repartir dividendos.' },
        { id: 'd', text: 'El Balanced Scorecard solo evalúa cuentas contables pasadas.' }
      ],
      correctOptionId: 'a',
      explanation: 'La arquitectura del BSC conecta capacidades humanas/tecnológicas -> excelencia de procesos -> satisfacción de clientes -> desempeño financiero.',
      competencyStandard: 'Balanced Scorecard (Kaplan & Norton).'
    },
    {
      scenario: 'De acuerdo con la norma ISO 9001:2015 Numeral 6.1, la organización debe abordar riesgos y oportunidades al planificar.',
      question: '¿Qué enfoque conceptual introduce este numeral respecto al pensamiento preventivo?',
      options: [
        { id: 'a', text: 'El pensamiento basado en riesgos integrado en toda la planificación para prevenir desviaciones y potenciar oportunidades.' },
        { id: 'b', text: 'Esperar a que ocurra una crisis grave para iniciar acciones.' },
        { id: 'c', text: 'Transferir toda responsabilidad legal a los clientes.' },
        { id: 'd', text: 'Eliminar el capítulo de planificación del sistema de gestión.' }
      ],
      correctOptionId: 'a',
      explanation: 'ISO 9001:2015 sustituye el antiguo apartado aislado de acción preventiva por un enfoque transversal de pensamiento basado en riesgos.',
      competencyStandard: 'ISO 9001:2015 Numeral 6.1.'
    }
  ]
});

const rap2Diff = makeQuestions('c14_r2', {
  Acomodador: [
    {
      scenario: 'El presupuesto asignado para la compra de software de facturación subió un 18% por variación de la divisa justo el día antes de firmar.',
      question: '¿Qué decisión práctica mantiene el plan de acción en marcha sin exceder el flujo de caja aprobado?',
      options: [
        { id: 'a', text: 'Evaluar modalidad SaaS mensual o negociar pago escalonado sujeto a aprobación financiera.' },
        { id: 'b', text: 'Firmar el contrato por un monto superior al autorizado sin informar a gerencia.' },
        { id: 'c', text: 'Volver a facturación manual en papel indefinidamente.' },
        { id: 'd', text: 'Desviar recursos de nómina para cubrir la diferencia.' }
      ],
      correctOptionId: 'a',
      explanation: 'Buscar esquemas de pago escalonado o suscripción cuida la liquidez y cumple las autorizaciones presupuestales.',
      competencyStandard: 'Gestión Presupuestal Ágil.'
    },
    {
      scenario: 'Una actividad crítica del cronograma Gantt se retrasó 4 días por incapacidad del responsable asignado.',
      question: '¿Cómo debe actuar el coordinador para evitar que se atrase la entrega final?',
      options: [
        { id: 'a', text: 'Reasignar temporalmente un recurso de respaldo capacitado y aplicar compresión (crashing) en tareas dependientes.' },
        { id: 'b', text: 'Esperar sin hacer nada hasta que regrese el responsable.' },
        { id: 'c', text: 'Omitir la actividad crítica aunque falle el proyecto.' },
        { id: 'd', text: 'Alterar las fechas del acta de inicio para ocultar el retraso.' }
      ],
      correctOptionId: 'a',
      explanation: 'La gestión de contingencias en cronogramas exige respaldo de roles y técnicas de compresión de ruta crítica.',
      competencyStandard: 'Control de Cronogramas y Contingencias.'
    },
    {
      scenario: 'Al iniciar un proyecto de mejora en bodega, los operarios indican que faltan escáneres de código de barras prometidos en el plan.',
      question: '¿Cuál es el paso inmediato correcto antes de lanzar la nueva operación?',
      options: [
        { id: 'a', text: 'Verificar la requisición de compra y asegurar la dotación mínima operativa antes del arranque en vivo.' },
        { id: 'b', text: 'Lanzar el proceso sin herramientas y culpar a los operarios por los errores.' },
        { id: 'c', text: 'Pedir a los operarios que compren los escáneres de su salario.' },
        { id: 'd', text: 'Cerrar la bodega por todo el mes.' }
      ],
      correctOptionId: 'a',
      explanation: 'La verificación previa de recursos habilitantes evita fallas operativas en el lanzamiento.',
      competencyStandard: 'Alistamiento de Recursos Operativos.'
    },
    {
      scenario: 'Dos proveedores cumplen especificaciones técnicas para el plan de dotación, pero uno entrega en 3 días y el otro en 20 días.',
      question: 'Si el plan inicia en 5 días, ¿cuál criterio práctico prima en la selección?',
      options: [
        { id: 'a', text: 'Seleccionar al proveedor con entrega en 3 días validando su garantía y cumplimiento contractual.' },
        { id: 'b', text: 'Elegir el de 20 días y retrasar todo el plan de trabajo.' },
        { id: 'c', text: 'No comprar nada y operar sin dotación.' },
        { id: 'd', text: 'Decidir al azar.' }
      ],
      correctOptionId: 'a',
      explanation: 'La oportunidad de entrega alineada al cronograma crítico es determinante cuando la calidad técnica es equivalente.',
      competencyStandard: 'Gestión de Abastecimiento para Proyectos.'
    },
    {
      scenario: 'En plena ejecución del plan mensual de ventas, el canal digital cae por falla de pasarela de pagos.',
      question: '¿Qué acción táctica preserva los ingresos durante la contingencia?',
      options: [
        { id: 'a', text: 'Habilitar de inmediato canales alternos de recaudo verificado (link de pago/transferencia) e informar a clientes.' },
        { id: 'b', text: 'Apagar todas las redes sociales y esperar una semana.' },
        { id: 'c', text: 'Entregar pedidos fiados sin registro ni soporte.' },
        { id: 'd', text: 'No responder mensajes de clientes.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los planes de contingencia comercial contemplan medios alternos de pago para evitar pérdida de ventas.',
      competencyStandard: 'Continuidad Operativa Comercial.'
    }
  ],
  Divergente: [
    {
      scenario: 'Un equipo multidisciplinario debe formular el plan de acción anual para mejorar la atención en sucursales.',
      question: '¿Cómo lograr que el plan refleje necesidades reales de clientes y colaboradores?',
      options: [
        { id: 'a', text: 'Integrar hallazgos de encuestas de satisfacción con mesas de diálogo junto al personal de primera línea.' },
        { id: 'b', text: 'Redactar el plan únicamente desde la oficina central sin consultar sucursales.' },
        { id: 'c', text: 'Copiar el plan de una empresa de otro sector económico.' },
        { id: 'd', text: 'Limitar el plan a sanciones disciplinarias.' }
      ],
      correctOptionId: 'a',
      explanation: 'Combinar la voz del cliente con la experiencia del equipo operativo produce soluciones viables y empáticas.',
      competencyStandard: 'Planeación Participativa SENA.'
    },
    {
      scenario: 'Los jóvenes aprendices del área sugieren digitalizar las bitácoras de trabajo, pero algunos líderes prefieren el formato impreso.',
      question: '¿Qué solución colaborativa facilita la transición sin fricciones?',
      options: [
        { id: 'a', text: 'Implementar un piloto guiado con mentoría entre pares, demostrando el ahorro de tiempo en una línea.' },
        { id: 'b', text: 'Imponer el cambio sin capacitación y prohibir consultas.' },
        { id: 'c', text: 'Desestimar la propuesta digital para no incomodar.' },
        { id: 'd', text: 'Llevar doble registro eterno en papel y digital.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los pilotos colaborativos con acompañamiento entre pares construyen confianza y adopción tecnológica.',
      competencyStandard: 'Innovación Colaborativa y Adopción.'
    },
    {
      scenario: 'Al diseñar el presupuesto participativo de bienestar laboral, hay múltiples intereses entre áreas administrativas y operativas.',
      question: '¿Cuál criterio garantiza equidad y mayor impacto en el clima?',
      options: [
        { id: 'a', text: 'Priorizar iniciativas votadas por la mayoría que beneficien transversalmente a ambos grupos.' },
        { id: 'b', text: 'Asignar el 100% del presupuesto exclusivamente a la gerencia.' },
        { id: 'c', text: 'Devolver el presupuesto sin ejecutarlo.' },
        { id: 'd', text: 'Repartir el dinero sin ningún objetivo de bienestar.' }
      ],
      correctOptionId: 'a',
      explanation: 'La equidad y la participación democrática en bienestar fortalecen el sentido de pertenencia.',
      competencyStandard: 'Bienestar y Gestión de Recursos.'
    },
    {
      scenario: 'Un proyecto de mejora logística puede reducir costos pero aumentaría el esfuerzo físico de los auxiliares.',
      question: '¿Qué alternativa ética y humana debe formular el tecnólogo?',
      options: [
        { id: 'a', text: 'Incorporar ayudas ergonómicas y pausas activas dentro del presupuesto del proyecto para proteger la salud.' },
        { id: 'b', text: 'Aprobar la sobrecarga física argumentando ahorro económico.' },
        { id: 'c', text: 'Ocultar el riesgo ergonómico al comité de SST.' },
        { id: 'd', text: 'Cancelar toda mejora logística.' }
      ],
      correctOptionId: 'a',
      explanation: 'La eficiencia nunca debe lograrse a costa de la seguridad y salud en el trabajo (SG-SST).',
      competencyStandard: 'Responsabilidad Social y Ergonomía.'
    },
    {
      scenario: 'Durante la lluvia de ideas para reducir desperdicios de papel, surgen 18 propuestas creativas.',
      question: '¿Cuál técnica grupal permite agrupar y priorizar rápidamente las ideas?',
      options: [
        { id: 'a', text: 'Diagrama de afinidad seguido de votación ponderada por impacto ambiental y ahorro.' },
        { id: 'b', text: 'Descartar 17 ideas al azar sin leerlas.' },
        { id: 'c', text: 'Imprimir las 18 propuestas en 500 copias para archivarlas.' },
        { id: 'd', text: 'Aplazar la decisión indefinidamente.' }
      ],
      correctOptionId: 'a',
      explanation: 'El diagrama de afinidad organiza ideas divergentes en categorías lógicas para una convergencia efectiva.',
      competencyStandard: 'Técnicas de Creatividad y Calidad.'
    }
  ],
  Convergente: [
    {
      scenario: 'Un plan de acción requiere 3 actividades secuenciales: A (4 días), B (6 días, depende de A) y C (5 días, depende de B). Paralelamente, D dura 8 días (independiente).',
      question: '¿Cuál es la duración total mínima del proyecto (Ruta Crítica)?',
      options: [
        { id: 'a', text: '15 días (ruta A -> B -> C = 4 + 6 + 5 = 15 días).' },
        { id: 'b', text: '23 días.' },
        { id: 'c', text: '8 días.' },
        { id: 'd', text: '10 días.' }
      ],
      correctOptionId: 'a',
      explanation: 'La ruta crítica es la secuencia más larga de actividades dependientes: 4 + 6 + 5 = 15 días (D tiene 7 días de holgura).',
      competencyStandard: 'Método de Ruta Crítica (CPM) y Gantt.'
    },
    {
      scenario: 'El presupuesto proyectado de capacitación era de $12.000.000 y la ejecución real fue de $10.800.000 cumpliendo el 100% de las horas.',
      question: '¿Cuál fue la variación presupuestal y qué indica?',
      options: [
        { id: 'a', text: 'Ahorro del 10% ($1.200.000 por debajo del presupuesto), indicando ejecución eficiente.' },
        { id: 'b', text: 'Sobrecosto del 10%.' },
        { id: 'c', text: 'Incumplimiento total del plan.' },
        { id: 'd', text: 'Variación de 0%.' }
      ],
      correctOptionId: 'a',
      explanation: '(12.000.000 - 10.800.000) / 12.000.000 = 10% de ahorro cumpliendo el alcance.',
      competencyStandard: 'Control y Variación Presupuestal.'
    },
    {
      scenario: 'Para automatizar despachos se requieren: licencias ($3.500.000), capacitación ($1.500.000) y adecuación ($2.000.000). El ahorro mensual esperado es de $1.400.000.',
      question: '¿En cuántos meses se recupera la inversión (Payback simple)?',
      options: [
        { id: 'a', text: '5 meses (Inversión total $7.000.000 / $1.400.000 mensuales = 5).' },
        { id: 'b', text: '10 meses.' },
        { id: 'c', text: '2.5 meses.' },
        { id: 'd', text: '12 meses.' }
      ],
      correctOptionId: 'a',
      explanation: 'Inversión total = 3.5M + 1.5M + 2.0M = 7.0M. Payback = 7.0M / 1.4M = 5 meses.',
      competencyStandard: 'Análisis Financiero de Proyectos de Mejora.'
    },
    {
      scenario: 'En un diagrama de Gantt, una tarea tiene inicio el día 5 y duración de 7 días hábiles.',
      question: '¿En qué día hábil finaliza la tarea si no hay interrupciones?',
      options: [
        { id: 'a', text: 'Día 11 (incluyendo los días 5, 6, 7, 8, 9, 10 y 11).' },
        { id: 'b', text: 'Día 15.' },
        { id: 'c', text: 'Día 7.' },
        { id: 'd', text: 'Día 2.' }
      ],
      correctOptionId: 'a',
      explanation: 'Contando el día 5 como primer día de trabajo, 7 días hábiles culminan al finalizar el día 11.',
      competencyStandard: 'Programación de Cronogramas Gantt.'
    },
    {
      scenario: 'Un plan contempla capacitar 60 empleados en grupos máximos de 15 personas por taller de 4 horas.',
      question: '¿Cuántos talleres y cuántas horas de instrucción total se deben programar?',
      options: [
        { id: 'a', text: '4 talleres y 16 horas de instrucción.' },
        { id: 'b', text: '2 talleres y 8 horas.' },
        { id: 'c', text: '15 talleres y 60 horas.' },
        { id: 'd', text: '6 talleres y 24 horas.' }
      ],
      correctOptionId: 'a',
      explanation: '60 / 15 = 4 grupos (talleres); 4 talleres * 4 horas = 16 horas totales.',
      competencyStandard: 'Planeación Operativa de Recursos.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Un informe presenta la diferencia entre presupuesto operativo y presupuesto de inversión (CAPEX).',
      question: '¿Cuál definición distingue técnicamente ambos conceptos?',
      options: [
        { id: 'a', text: 'El presupuesto operativo cubre gastos recurrentes de funcionamiento (nómina, insumos, servicios), mientras el CAPEX financia activos de capital y proyectos a largo plazo.' },
        { id: 'b', text: 'Ambos registran exclusivamente el pago de impuestos.' },
        { id: 'c', text: 'El CAPEX solo se usa para papelería y cafetería.' },
        { id: 'd', text: 'El presupuesto operativo no requiere aprobación gerencial.' }
      ],
      correctOptionId: 'a',
      explanation: 'OPEX sostiene la operación corriente; CAPEX corresponde a inversiones en activos productivos o infraestructura.',
      competencyStandard: 'Planeación Financiera y Presupuestal.'
    },
    {
      scenario: 'El Diagrama de Gantt creado por Henry Gantt es una herramienta clásica de planeación.',
      question: '¿Cuál es su función estructural principal dentro de un plan de acción?',
      options: [
        { id: 'a', text: 'Representar gráficamente en una línea de tiempo la secuencia, duración, traslapes y responsables de las actividades.' },
        { id: 'b', text: 'Calcular automáticamente el IVA de las facturas.' },
        { id: 'c', text: 'Reemplazar los contratos laborales.' },
        { id: 'd', text: 'Medir el clima organizacional.' }
      ],
      correctOptionId: 'a',
      explanation: 'El diagrama de Gantt visualiza actividades frente al eje temporal para facilitar el seguimiento del progreso.',
      competencyStandard: 'Herramientas Clásicas de Administración.'
    },
    {
      scenario: 'En formulación de proyectos bajo Marco Lógico, se distinguen Fin, Propósito, Componentes y Actividades.',
      question: '¿Qué representa el nivel de "Componentes"?',
      options: [
        { id: 'a', text: 'Los productos o entregables concretos (bienes o servicios) que el proyecto debe generar para lograr el propósito.' },
        { id: 'b', text: 'Únicamente la lista de asistentes a una reunión.' },
        { id: 'c', text: 'Las multas tributarias de la empresa.' },
        { id: 'd', text: 'El marco legal constitucional del país.' }
      ],
      correctOptionId: 'a',
      explanation: 'En la Matriz de Marco Lógico, las actividades producen componentes (entregables), los cuales cumplen el propósito.',
      competencyStandard: 'Metodología de Marco Lógico SENA.'
    },
    {
      scenario: 'La estructura de desglose del trabajo (EDT / WBS) se emplea antes de presupuestar un proyecto administrativo.',
      question: '¿Por qué es indispensable elaborar primero la EDT?',
      options: [
        { id: 'a', text: 'Porque descompone el proyecto en paquetes de trabajo manejables asegurando que no falten entregables ni costos.' },
        { id: 'b', text: 'Porque sustituye la firma del gerente.' },
        { id: 'c', text: 'Porque elimina la necesidad de cronograma.' },
        { id: 'd', text: 'Porque es un requisito exclusivo de obras civiles.' }
      ],
      correctOptionId: 'a',
      explanation: 'La EDT define el alcance total jerarquizado, base para estimar tiempos, responsables y presupuesto.',
      competencyStandard: 'Estándares de Gestión de Proyectos (PMBOK / SENA).'
    },
    {
      scenario: 'Al documentar un plan de acción institucional se exige trazabilidad entre objetivo, meta, indicador, actividad y recurso.',
      question: '¿Qué garantiza esta alineación matricial?',
      options: [
        { id: 'a', text: 'Coherencia estratégica: que cada peso invertido y cada tarea ejecutada contribuyan verificablemente a un objetivo.' },
        { id: 'b', text: 'Mayor volumen de papel en el archivo.' },
        { id: 'c', text: 'Duplicidad de funciones entre departamentos.' },
        { id: 'd', text: 'Discrecionalidad sin rendición de cuentas.' }
      ],
      correctOptionId: 'a',
      explanation: 'La trazabilidad matricial asegura control interno y rendición de cuentas basada en resultados.',
      competencyStandard: 'Planeación Estratégica y Control Interno.'
    }
  ]
});

const rap3Diff = makeQuestions('c14_r3', {
  Acomodador: [
    {
      scenario: 'Se detecta una vulnerabilidad crítica en el servidor de facturación justo antes del cierre contable mensual.',
      question: '¿Qué respuesta inmediata de gestión de riesgos corresponde aplicar?',
      options: [
        { id: 'a', text: 'Activar respaldo en la nube, aislar el riesgo con TI y habilitar facturación de contingencia.' },
        { id: 'b', text: 'Apagar todos los computadores sin guardar copias de seguridad.' },
        { id: 'c', text: 'Esperar al lunes siguiente para reportar la novedad.' },
        { id: 'd', text: 'Enviar contraseñas administrativas por grupos públicos de mensajería.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ante riesgos tecnológicos críticos se activan protocolos de respaldo y continuidad operativa de inmediato.',
      competencyStandard: 'Gestión de Riesgos Operativos.'
    },
    {
      scenario: 'Un cliente mayorista exige hoy un cambio de último minuto en las condiciones de crédito ya pactadas.',
      question: '¿Qué decisión práctica evita asumir un riesgo financiero no autorizado?',
      options: [
        { id: 'a', text: 'Consultar capacidad crediticia y escalar aprobación a cartera/gerencia antes de despachar a crédito.' },
        { id: 'b', text: 'Aprobar crédito ilimitado verbalmente para no perder la llamada.' },
        { id: 'c', text: 'Insultar al cliente por cambiar de opinión.' },
        { id: 'd', text: 'Modificar el contrato firmado sin soporte.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las decisiones bajo presión deben respetar los controles internos de riesgo crediticio.',
      competencyStandard: 'Toma de Decisiones y Control Interno.'
    },
    {
      scenario: 'El inventario físico muestra una diferencia súbita del 12% en un producto de alta rotación.',
      question: '¿Cuál acción inmediata permite identificar la causa raíz antes de que siga creciendo la pérdida?',
      options: [
        { id: 'a', text: 'Bloquear temporalmente movimientos de ese ítem, hacer conteo cíclico y cruzar salidas vs. facturación.' },
        { id: 'b', text: 'Ajustar el sistema contable en silencio para cuadrar el saldo.' },
        { id: 'c', text: 'Seguir despachando sin investigar.' },
        { id: 'd', text: 'Cerrar la empresa definitivamente.' }
      ],
      correctOptionId: 'a',
      explanation: 'El conteo cíclico inmediato y la conciliación documental detienen la fuga y documentan evidencia.',
      competencyStandard: 'Control Operativo y Análisis de Causa Raíz.'
    },
    {
      scenario: 'Durante una feria comercial, el sistema de registro de prospectos falla por falta de internet.',
      question: '¿Qué alternativa operativa resuelve el problema en el momento?',
      options: [
        { id: 'a', text: 'Capturar los leads en formulario offline o plantilla física estandarizada para cargarlos al CRM al cierre del día.' },
        { id: 'b', text: 'Desmontar el stand y retirarse del evento.' },
        { id: 'c', text: 'No tomar datos de ningún visitante.' },
        { id: 'd', text: 'Anotar teléfonos en servilletas sueltas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Contar con captura offline estandarizada garantiza la continuidad comercial frente a fallas técnicas.',
      competencyStandard: 'Contingencias y Toma de Decisiones.'
    },
    {
      scenario: 'Un envío urgente presenta alerta climática en la vía principal hacia el puerto.',
      question: '¿Qué decisión toma el gestor logístico para mitigar el riesgo de multa por incumplimiento?',
      options: [
        { id: 'a', text: 'Evaluar ruta alterna autorizada, recalcular tiempos y notificar proactivamente al cliente.' },
        { id: 'b', text: 'No avisar al cliente y esperar a que reclame.' },
        { id: 'c', text: 'Ordenar al conductor cruzar zonas cerradas por derrumbe.' },
        { id: 'd', text: 'Abandonar la carga en carretera.' }
      ],
      correctOptionId: 'a',
      explanation: 'La comunicación proactiva y las rutas alternas seguras minimizan riesgos humanos y comerciales.',
      competencyStandard: 'Gestión de Riesgos Logísticos.'
    }
  ],
  Divergente: [
    {
      scenario: 'Un equipo analiza por qué aumentaron las renuncias voluntarias en el área comercial durante el último semestre.',
      question: '¿Qué herramienta participativa permite explorar todas las causas posibles con el equipo?',
      options: [
        { id: 'a', text: 'Diagrama de Ishikawa (Espina de Pescado) analizando personas, métodos, liderazgo, compensación y entorno.' },
        { id: 'b', text: 'Culpar exclusivamente a la falta de compromiso de los jóvenes.' },
        { id: 'c', text: 'Eliminar las entrevistas de retiro.' },
        { id: 'd', text: 'No hacer ningún diagnóstico.' }
      ],
      correctOptionId: 'a',
      explanation: 'El diagrama de Ishikawa facilita una exploración multidimensional y objetiva de causas raíces.',
      competencyStandard: 'Análisis Causa Raíz (Ishikawa).'
    },
    {
      scenario: 'Para elegir una nueva sede comercial, el comité valora tanto la cercanía al transporte público para los empleados como la visibilidad para clientes.',
      question: '¿Qué demuestra este criterio de decisión?',
      options: [
        { id: 'a', text: 'Un equilibrio integral entre la experiencia del cliente externo y el bienestar del cliente interno.' },
        { id: 'b', text: 'Falta de enfoque financiero.' },
        { id: 'c', text: 'Desperdicio de tiempo en la selección.' },
        { id: 'd', text: 'Incumplimiento de la norma comercial.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las decisiones organizacionales sostenibles integran bienestar laboral y estrategia comercial.',
      competencyStandard: 'Toma de Decisiones Integrales.'
    },
    {
      scenario: 'Al implementar la técnica de los "Seis Sombreros para Pensar" de Edward de Bono en una reunión gerencial.',
      question: '¿Qué aporta esta metodología a la toma de decisiones?',
      options: [
        { id: 'a', text: 'Separa datos, emociones, riesgos, beneficios y creatividad para evitar sesgos de grupo y conflictos personales.' },
        { id: 'b', text: 'Obliga a todos a estar de acuerdo con el jefe desde el minuto uno.' },
        { id: 'c', text: 'Es un juego recreativo sin utilidad empresarial.' },
        { id: 'd', text: 'Reemplaza los estados financieros.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los Seis Sombreros estructuran el pensamiento paralelo, evaluando riesgos (negro), datos (blanco) y oportunidades (amarillo/verde).',
      competencyStandard: 'Técnicas de Toma de Decisiones.'
    },
    {
      scenario: 'Una decisión de automatización podría desplazar a cuatro auxiliares administrativos con amplia trayectoria.',
      question: '¿Cuál alternativa de solución responsable debe proponer el tecnólogo?',
      options: [
        { id: 'a', text: 'Diseñar un plan de reconversión laboral y capacitación para reubicarlos en roles analíticos o de atención.' },
        { id: 'b', text: 'Despedirlos sin previo aviso el mismo día de la instalación.' },
        { id: 'c', text: 'Frenar toda actualización tecnológica de la empresa.' },
        { id: 'd', text: 'Ocultar el proyecto hasta el último día.' }
      ],
      correctOptionId: 'a',
      explanation: 'La reconversión laboral (reskilling) alinea la innovación tecnológica con la ética y retención del talento.',
      competencyStandard: 'Responsabilidad Social Corporativa.'
    },
    {
      scenario: 'Dos socios difieren sobre lanzar un producto: uno teme pérdidas y el otro ve gran oportunidad.',
      question: '¿Cómo mediar técnicamente para tomar una decisión objetiva?',
      options: [
        { id: 'a', text: 'Proponer una prueba piloto controlada con presupuesto acotado y criterios claros de éxito o cierre.' },
        { id: 'b', text: 'Invertir todo el patrimonio de la empresa a ciegas.' },
        { id: 'c', text: 'Disolver la sociedad de inmediato.' },
        { id: 'd', text: 'Lanzar una moneda al aire.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un piloto controlado (MVP) valida hipótesis reales acotando el riesgo financiero y uniendo posturas.',
      competencyStandard: 'Validación de Alternativas y Mediación.'
    }
  ],
  Convergente: [
    {
      scenario: 'Un árbol de decisión evalúa expandir tienda: Probabilidad de demanda alta = 60% (utilidad $100M) y demanda baja = 40% (pérdida -$20M).',
      question: '¿Cuál es el Valor Monetario Esperado (VME) de la decisión de expandir?',
      options: [
        { id: 'a', text: '$52.000.000 ( (0.60 * 100M) + (0.40 * -20M) = 60M - 8M = 52M ).' },
        { id: 'b', text: '$80.000.000.' },
        { id: 'c', text: '$40.000.000.' },
        { id: 'd', text: '-$20.000.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'VME = (0.6 * 100) + (0.4 * -20) = 60 - 8 = $52 millones.',
      competencyStandard: 'Árboles de Decisión y Valor Esperado.'
    },
    {
      scenario: 'En una matriz de riesgos (Probabilidad de 1 a 5 e Impacto de 1 a 5), un riesgo tiene Probabilidad = 4 e Impacto = 5.',
      question: '¿Cuál es su nivel de severidad numérica y qué tratamiento exige?',
      options: [
        { id: 'a', text: 'Severidad 20 (Zona Extrema/Crítica); exige plan de mitigación inmediato con controles obligatorios.' },
        { id: 'b', text: 'Severidad 9 (Zona Baja); se puede ignorar.' },
        { id: 'c', text: 'Severidad 1.25; no requiere seguimiento.' },
        { id: 'd', text: 'Severidad 4; solo se registra al final del año.' }
      ],
      correctOptionId: 'a',
      explanation: 'Nivel de riesgo = Probabilidad * Impacto = 4 * 5 = 20 sobre 25 (Riesgo Crítico).',
      competencyStandard: 'Matriz de Riesgos ISO 31000.'
    },
    {
      scenario: 'Aplicando la técnica de los "5 Porqués", un retraso en entregas ocurre porque no había empaque, porque no se generó alerta de stock, porque no existe inventario mínimo parametrizado.',
      question: '¿Cuál es la solución definitiva que ataca la causa raíz?',
      options: [
        { id: 'a', text: 'Parametrizar puntos de reorden y stock mínimo automático en el sistema de inventarios.' },
        { id: 'b', text: 'Reprender al conductor por llegar tarde.' },
        { id: 'c', text: 'Comprar cajas una sola vez sin corregir el sistema.' },
        { id: 'd', text: 'Eliminar el producto del catálogo.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los 5 Porqués buscan corregir la falla sistémica (ausencia de punto de reorden), no solo el síntoma.',
      competencyStandard: 'Análisis de Causa Raíz (5 Porqués).'
    },
    {
      scenario: 'Una empresa produce 1.000 unidades con costo variable unitario de $12.000, costo fijo mensual de $8.000.000 y precio de venta de $20.000.',
      question: '¿A partir de cuántas unidades alcanza el punto de equilibrio para decidir si el proyecto es viable?',
      options: [
        { id: 'a', text: '1.000 unidades (8.000.000 / (20.000 - 12.000) = 1.000).' },
        { id: 'b', text: '400 unidades.' },
        { id: 'c', text: '2.000 unidades.' },
        { id: 'd', text: '667 unidades.' }
      ],
      correctOptionId: 'a',
      explanation: 'PE = Costos Fijos / (Precio - Costo Variable) = 8.000.000 / 8.000 = 1.000 unidades.',
      competencyStandard: 'Modelado Cuantitativo de Decisiones.'
    },
    {
      scenario: 'De 4 opciones de logística: Propia cuesta $18M/mes con 98% cumplimiento; Tercerizada cuesta $14M/mes con 96% cumplimiento (meta mínima 95%).',
      question: '¿Qué opción optimiza costo cumpliendo el estándar de servicio?',
      options: [
        { id: 'a', text: 'La logística tercerizada, porque cumple la meta (96% ≥ 95%) y ahorra $4.000.000 mensuales ($48M/año).' },
        { id: 'b', text: 'La propia, porque siempre es mejor gastar más.' },
        { id: 'c', text: 'Ninguna cumple el 95%.' },
        { id: 'd', text: 'No se pueden comparar opciones.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ambas cumplen el SLA del 95%, pero la tercerizada genera un ahorro neto de $4M mensuales.',
      competencyStandard: 'Evaluación Costo-Beneficio.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La norma ISO 31000 establece el marco de referencia internacional para la gestión del riesgo.',
      question: '¿Cuál es la secuencia lógica de las etapas de valoración del riesgo según ISO 31000?',
      options: [
        { id: 'a', text: '1. Identificación del riesgo, 2. Análisis del riesgo (probabilidad e impacto), 3. Evaluación del riesgo (comparación con criterios) y 4. Tratamiento.' },
        { id: 'b', text: '1. Tratamiento, 2. Ignorar causas, 3. Sanción.' },
        { id: 'c', text: '1. Evaluación, 2. Olvido, 3. Identificación.' },
        { id: 'd', text: 'Solo aplica para entidades bancarias.' }
      ],
      correctOptionId: 'a',
      explanation: 'ISO 31000 define claramente: Identificación -> Análisis -> Evaluación -> Tratamiento, con monitoreo continuo.',
      competencyStandard: 'Norma Técnica ISO 31000 Gestión del Riesgo.'
    },
    {
      scenario: 'En teoría de decisiones gerenciales se clasifican los escenarios en Certidumbre, Riesgo e Incertidumbre.',
      question: '¿Qué caracteriza una decisión bajo condiciones de "Riesgo"?',
      options: [
        { id: 'a', text: 'Se conocen los posibles estados futuros y es posible asignarles probabilidades objetivas o estimadas de ocurrencia.' },
        { id: 'b', text: 'Se conoce con 100% de seguridad absoluta el resultado único.' },
        { id: 'c', text: 'No se conoce ningún escenario ni probabilidad alguna.' },
        { id: 'd', text: 'Solo ocurre en empresas en quiebra.' }
      ],
      correctOptionId: 'a',
      explanation: 'En certidumbre hay un resultado conocido; en riesgo hay probabilidades conocidas; en incertidumbre se desconocen las probabilidades.',
      competencyStandard: 'Teoría de la Decisión Administrativa.'
    },
    {
      scenario: 'La norma distingue entre "Acción de Corrección" (inmediata) y "Acción Correctiva" (de fondo).',
      question: '¿Cuál es la diferencia conceptual exacta según ISO 9000:2015?',
      options: [
        { id: 'a', text: 'La corrección elimina una no conformidad detectada de inmediato; la acción correctiva elimina la causa raíz para evitar que vuelva a ocurrir.' },
        { id: 'b', text: 'Son sinónimos totales sin diferencia.' },
        { id: 'c', text: 'La acción correctiva es solo cambiar una fecha en un archivo.' },
        { id: 'd', text: 'La corrección es prohibida por ISO 9001.' }
      ],
      correctOptionId: 'a',
      explanation: 'ISO 9000 diferencia corregir el síntoma (corrección) de erradicar la causa raíz (acción correctiva).',
      competencyStandard: 'ISO 9000:2015 / ISO 9001:2015 Numeral 10.2.'
    },
    {
      scenario: 'Al estudiar las estrategias de tratamiento del riesgo en una organización.',
      question: '¿Cuáles son las cuatro respuestas clásicas ante un riesgo negativo?',
      options: [
        { id: 'a', text: 'Evitar, Mitigar (reducir probabilidad/impacto), Transferir (p. ej. seguros) y Aceptar.' },
        { id: 'b', text: 'Ocultar, Negar, Posponer y Culpar.' },
        { id: 'c', text: 'Duplicar, Ignorar, Sancionar y Borrar.' },
        { id: 'd', text: 'Vender, Comprar, Archivar y Destruir.' }
      ],
      correctOptionId: 'a',
      explanation: 'La taxonomía estándar (ISO 31000 / PMBOK) define Evitar, Mitigar, Transferir y Aceptar.',
      competencyStandard: 'Tratamiento de Riesgos Organizacionales.'
    },
    {
      scenario: 'El principio de racionalidad limitada (Herbert Simon) explica cómo deciden los administradores en la realidad.',
      question: '¿Qué postula este modelo teórico?',
      options: [
        { id: 'a', text: 'Debido a restricciones de tiempo, información y capacidad cognitiva, los gerentes eligen soluciones "satisfactorias" más que matemáticamente perfectas.' },
        { id: 'b', text: 'Los gerentes poseen información infinita y tiempo ilimitado.' },
        { id: 'c', text: 'Las empresas nunca necesitan datos para decidir.' },
        { id: 'd', text: 'Solo las máquinas pueden tomar decisiones administrativas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Herbert Simon demostró que las decisiones reales operan bajo racionalidad limitada buscando alternativas satisfactorias.',
      competencyStandard: 'Teoría Administrativa Contemporánea.'
    }
  ]
});

const rap4Diff = makeQuestions('c14_r4', {
  Acomodador: [
    {
      scenario: 'Al revisar el tablero de control semanal, el indicador de cumplimiento de entregas cae de 95% a 78% en la zona norte.',
      question: '¿Qué acción de control inmediato debe ejecutar el tecnólogo?',
      options: [
        { id: 'a', text: 'Convocar revisión en sitio con el coordinador de rutas de la zona norte para identificar bloqueos y activar ajuste.' },
        { id: 'b', text: 'Esperar hasta la evaluación anual de diciembre para mencionar la caída.' },
        { id: 'c', text: 'Cambiar la fórmula del indicador para que siempre dé 100%.' },
        { id: 'd', text: 'Desactivar el tablero de control.' }
      ],
      correctOptionId: 'a',
      explanation: 'El control administrativo efectivo actúa oportunamente sobre las desviaciones antes de que se vuelvan crónicas.',
      competencyStandard: 'Control Concurrente y Seguimiento.'
    },
    {
      scenario: 'Faltando 10 días para el cierre del mes, el equipo comercial solo lleva el 55% de la meta mensual.',
      question: '¿Qué ajuste táctico inmediato ayuda a cerrar la brecha?',
      options: [
        { id: 'a', text: 'Focalizar gestión en cotizaciones abiertas de mayor probabilidad de cierre y hacer seguimiento diario por asesor.' },
        { id: 'b', text: 'Cerrar la tienda los últimos 10 días.' },
        { id: 'c', text: 'Facturar pedidos falsos para cumplir la meta en papel.' },
        { id: 'd', text: 'Suspender llamadas a clientes.' }
      ],
      correctOptionId: 'a',
      explanation: 'La priorización del pipeline activo con seguimiento diario corrige desviaciones en tiempo real de manera ética.',
      competencyStandard: 'Seguimiento de Metas Comerciales.'
    },
    {
      scenario: 'Un nuevo procedimiento implementado hace dos semanas está duplicando el tiempo de atención en ventanilla.',
      question: '¿Qué debe hacer en la etapa de verificación y ajuste?',
      options: [
        { id: 'a', text: 'Medir el cuello de botella en ventanilla, eliminar pasos redundantes y ajustar el instructivo con el equipo.' },
        { id: 'b', text: 'Mantener el procedimiento lento por orgullo profesional.' },
        { id: 'c', text: 'Atender solo la mitad de los clientes.' },
        { id: 'd', text: 'Culpar a los clientes por hacer fila.' }
      ],
      correctOptionId: 'a',
      explanation: 'Si la verificación demuestra que un cambio empeora el desempeño, se ajusta ágilmente en la fase Actuar del PHVA.',
      competencyStandard: 'Ajuste Continuo Ciclo PHVA.'
    },
    {
      scenario: 'El informe de seguimiento revela que tres tareas asignadas a un área no tienen fecha ni evidencia cargada.',
      question: '¿Cómo garantizar la trazabilidad inmediata del plan?',
      options: [
        { id: 'a', text: 'Acordar fechas límite concretas con el responsable y solicitar carga de evidencias en el repositorio oficial.' },
        { id: 'b', text: 'Marcarlas como completadas al 100% sin revisar.' },
        { id: 'c', text: 'Borrar las tareas del plan.' },
        { id: 'd', text: 'No volver a hacer seguimiento.' }
      ],
      correctOptionId: 'a',
      explanation: 'El seguimiento riguroso exige evidencia verificable y compromisos con fecha definida.',
      competencyStandard: 'Seguimiento Basado en Evidencias.'
    },
    {
      scenario: 'Durante una visita de control en sucursal, se comprueba que el plan de emergencia contra incendios tiene extintores vencidos.',
      question: '¿Cuál es la actuación inmediata obligatoria?',
      options: [
        { id: 'a', text: 'Levantar hallazgo crítico, gestionar recarga inmediata y verificar la reposición con certificado.' },
        { id: 'b', text: 'Esconder los extintores vencidos.' },
        { id: 'c', text: 'Anotarlo para revisión dentro de dos años.' },
        { id: 'd', text: 'Ignorarlo porque nunca ha habido incendios.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los hallazgos de seguridad física requieren intervención inmediata y cierre verificado.',
      competencyStandard: 'Control Operativo y SST.'
    }
  ],
  Divergente: [
    {
      scenario: 'En una reunión de revisión por la dirección, los resultados del equipo se presentan únicamente señalando culpables.',
      question: '¿Cómo transformar el seguimiento de gestión en una práctica constructiva y de aprendizaje?',
      options: [
        { id: 'a', text: 'Enfocar la sesión en análisis de procesos, reconocimiento de avances y construcción conjunta de soluciones.' },
        { id: 'b', text: 'Publicar una lista de "peores empleados del mes" en cartelera.' },
        { id: 'c', text: 'Eliminar las reuniones de seguimiento.' },
        { id: 'd', text: 'Prohibir que los colaboradores opinen sobre los obstáculos.' }
      ],
      correctOptionId: 'a',
      explanation: 'El seguimiento formativo evalúa procesos y sistemas, promoviendo aprendizaje organizacional y corresponsabilidad.',
      competencyStandard: 'Liderazgo en Revisión de Gestión.'
    },
    {
      scenario: 'Los indicadores numéricos dicen que los asesores atienden rápido, pero las encuestas reflejan que los clientes sienten trato frío.',
      question: '¿Qué refleja esta brecha en el tablero de control?',
      options: [
        { id: 'a', text: 'Que se requiere equilibrar indicadores cuantitativos (tiempo) con indicadores cualitativos (satisfacción y empatía).' },
        { id: 'b', text: 'Que la encuesta de clientes debe eliminarse.' },
        { id: 'c', text: 'Que la velocidad es lo único que importa.' },
        { id: 'd', text: 'Que los clientes no saben lo que quieren.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un tablero integral balancea eficiencia en tiempos con calidad percibida y experiencia humana.',
      competencyStandard: 'Indicadores Cuantitativos y Cualitativos.'
    },
    {
      scenario: 'Al evaluar un plan de mejora semestral, se observa que un área logró gran avance mediante una práctica innovadora propia.',
      question: '¿Qué acción multiplica ese aprendizaje en toda la empresa?',
      options: [
        { id: 'a', text: 'Documentar la buena práctica y socializarla mediante benchmarking interno con los demás equipos.' },
        { id: 'b', text: 'Mantenerla en secreto para que nadie la copie.' },
        { id: 'c', text: 'Sancionar al área por salirse de la rutina.' },
        { id: 'd', text: 'Archivar el informe sin leerlo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El benchmarking interno capitaliza lecciones aprendidas y estandariza mejores prácticas.',
      competencyStandard: 'Gestión del Conocimiento y Benchmarking.'
    },
    {
      scenario: 'Para redactar el informe ejecutivo de gestión dirigido a la junta directiva y al equipo operativo.',
      question: '¿Qué enfoque comunicativo asegura comprensión en ambos públicos?',
      options: [
        { id: 'a', text: 'Presentar síntesis ejecutiva visual (gráficos y hallazgos clave) acompañada de recomendaciones accionables.' },
        { id: 'b', text: 'Entregar 300 hojas de tablas crudas sin conclusiones.' },
        { id: 'c', text: 'Usar únicamente jerga críptica sin contexto.' },
        { id: 'd', text: 'Omitir los resultados negativos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La comunicación gerencial efectiva traduce datos en hallazgos claros y decisiones concretas.',
      competencyStandard: 'Comunicación de Informes de Gestión.'
    },
    {
      scenario: 'Un proyecto comunitario de la empresa cumplió el 100% del presupuesto, pero no generó el impacto social esperado en los beneficiarios.',
      question: '¿Qué conclusión evaluativa es correcta?',
      options: [
        { id: 'a', text: 'Hubo ejecución financiera, pero baja efectividad de impacto; debe rediseñarse el proyecto escuchando a la comunidad.' },
        { id: 'b', text: 'El proyecto fue un éxito total porque se gastó todo el dinero.' },
        { id: 'c', text: 'La comunidad tiene la culpa por no agradecer.' },
        { id: 'd', text: 'No se debe volver a medir el impacto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Gastar el presupuesto no equivale a generar impacto; la efectividad mide el cambio real logrado.',
      competencyStandard: 'Evaluación de Impacto Organizacional.'
    }
  ],
  Convergente: [
    {
      scenario: 'La meta trimestral de reducción de costos era ahorrar $20.000.000 y se ahorraron $17.000.000.',
      question: '¿Cuál es el porcentaje de cumplimiento del plan y en qué semáforo se ubica (Verde ≥ 90%, Amarillo 75-89%, Rojo < 75%)?',
      options: [
        { id: 'a', text: '85% de cumplimiento; Semáforo Amarillo (alerta preventiva).' },
        { id: 'b', text: '95% de cumplimiento; Semáforo Verde.' },
        { id: 'c', text: '70% de cumplimiento; Semáforo Rojo.' },
        { id: 'd', text: '117% de cumplimiento; Semáforo Verde.' }
      ],
      correctOptionId: 'a',
      explanation: '(17.000.000 / 20.000.000) * 100 = 85%, que corresponde a zona preventiva (Amarillo).',
      competencyStandard: 'Semaforización e Indicadores de Cumplimiento.'
    },
    {
      scenario: 'Un plan de acción tenía 25 actividades programadas para el semestre; al corte se ejecutaron 22 a tiempo y 3 están pendientes.',
      question: '¿Cuál es el índice de eficacia de ejecución del plan?',
      options: [
        { id: 'a', text: '88% (22 / 25 * 100).' },
        { id: 'b', text: '75%.' },
        { id: 'c', text: '92%.' },
        { id: 'd', text: '12%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Eficacia = (22 / 25) * 100 = 88%.',
      competencyStandard: 'Medición de Planes de Acción.'
    },
    {
      scenario: 'La productividad del equipo de digitación pasó de 400 registros en 8 horas a 540 registros en 9 horas.',
      question: '¿Cómo varió la productividad por hora-hombre?',
      options: [
        { id: 'a', text: 'Aumentó un 20%, pasando de 50 a 60 registros por hora.' },
        { id: 'b', text: 'Disminuyó un 10%.' },
        { id: 'c', text: 'Se mantuvo igual en 50 registros por hora.' },
        { id: 'd', text: 'Aumentó un 35%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Antes: 400/8 = 50 reg/h. Después: 540/9 = 60 reg/h. Incremento: (60-50)/50 = 20%.',
      competencyStandard: 'Indicadores de Productividad y Eficiencia.'
    },
    {
      scenario: 'Si un indicador compuesto pondera Calidad (50%), Oportunidad (30%) y Costo (20%), y los logros son 90%, 80% y 100% respectivamente.',
      question: '¿Cuál es el Índice Global de Gestión obtenido?',
      options: [
        { id: 'a', text: '89% (45% + 24% + 20% = 89%).' },
        { id: 'b', text: '90%.' },
        { id: 'c', text: '85%.' },
        { id: 'd', text: '93%.' }
      ],
      correctOptionId: 'a',
      explanation: '(90 * 0.5) + (80 * 0.3) + (100 * 0.2) = 45 + 24 + 20 = 89%.',
      competencyStandard: 'Índices Ponderados de Gestión.'
    },
    {
      scenario: 'Un proceso presentó 12 desviaciones en enero, 9 en febrero, 6 en marzo y 3 en abril tras implementar mejoras.',
      question: '¿Qué tendencia estadística muestra la serie y qué porcentaje total de reducción se logró de enero a abril?',
      options: [
        { id: 'a', text: 'Tendencia decreciente favorable con una reducción del 75% en desviaciones.' },
        { id: 'b', text: 'Tendencia creciente desfavorable.' },
        { id: 'c', text: 'Reducción del 25%.' },
        { id: 'd', text: 'Estancamiento sin cambios.' }
      ],
      correctOptionId: 'a',
      explanation: '(12 - 3) / 12 = 9 / 12 = 75% de reducción sostenida.',
      competencyStandard: 'Análisis de Tendencias en Control.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La función administrativa de Control suele clasificarse según el momento en que se ejerce respecto a la operación.',
      question: '¿Cuáles son los tres tipos teóricos de control administrativo?',
      options: [
        { id: 'a', text: 'Control Preventivo (antes), Control Concurrente (durante) y Control de Retroalimentación (después).' },
        { id: 'b', text: 'Control Punitivo, Control Secreto y Control Aleatorio.' },
        { id: 'c', text: 'Control Financiero, Control Social y Control Legal únicamente.' },
        { id: 'd', text: 'Control Manual, Control Verbal y Control Escrito.' }
      ],
      correctOptionId: 'a',
      explanation: 'Robbins y Coulter definen el control preventivo (feedforward), concurrente y de retroalimentación (feedback).',
      competencyStandard: 'Teoría del Control Administrativo.'
    },
    {
      scenario: 'En un sistema de gestión de calidad, la "Revisión por la Dirección" (ISO 9001 Numeral 9.3) evalúa el desempeño global.',
      question: '¿Qué debe incluir obligatoriamente como resultados o salidas de esta revisión?',
      options: [
        { id: 'a', text: 'Decisiones y acciones sobre oportunidades de mejora, necesidades de cambio en el sistema y asignación de recursos.' },
        { id: 'b', text: 'Únicamente la lista de cumpleaños del mes.' },
        { id: 'c', text: 'La eliminación de todos los objetivos de calidad.' },
        { id: 'd', text: 'El despido automático del equipo auditor.' }
      ],
      correctOptionId: 'a',
      explanation: 'ISO 9001:2015 Numeral 9.3.3 exige salidas concretas sobre mejora, cambios y recursos.',
      competencyStandard: 'ISO 9001:2015 Numeral 9.3 Revisión por la Dirección.'
    },
    {
      scenario: 'Un aprendiz compara los conceptos de Indicador Inductor (Leading) e Indicador de Resultado (Lagging).',
      question: '¿Cuál ejemplo ilustra correctamente un indicador inductor (Leading)?',
      options: [
        { id: 'a', text: 'Porcentaje de horas de capacitación comercial impartidas (predice y habilita futuras ventas).' },
        { id: 'b', text: 'Utilidad neta consolidada del año fiscal ya cerrado.' },
        { id: 'c', text: 'Número de devoluciones históricas del año anterior.' },
        { id: 'd', text: 'Multas pagadas el trimestre pasado.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los indicadores leading miden impulsores de desempeño futuro; los lagging miden resultados ya ocurridos.',
      competencyStandard: 'Arquitectura de Indicadores BSC.'
    },
    {
      scenario: 'En el marco del Control Interno (Modelo COSO / MECI), la supervisión y el monitoreo continuo cumplen un rol esencial.',
      question: '¿Cuál es su finalidad conceptual dentro de la organización?',
      options: [
        { id: 'a', text: 'Asegurar que los controles funcionan eficazmente a lo largo del tiempo y detectar oportunamente deficiencias para corregirlas.' },
        { id: 'b', text: 'Sustituir la planeación estratégica.' },
        { id: 'c', text: 'Limitar el acceso de la gerencia a la información financiera.' },
        { id: 'd', text: 'Burocratizar las ventas.' }
      ],
      correctOptionId: 'a',
      explanation: 'El monitoreo verifica la vigencia y eficacia del sistema de control interno frente a cambios del entorno.',
      competencyStandard: 'Modelo de Control Interno COSO.'
    },
    {
      scenario: 'El principio de administración por excepción orienta los tableros gerenciales modernos.',
      question: '¿En qué consiste este principio teórico?',
      options: [
        { id: 'a', text: 'Centrar la atención directiva principalmente en las desviaciones significativas fuera de los rangos de tolerancia establecidos.' },
        { id: 'b', text: 'No cumplir las políticas de la empresa cuando hay afán.' },
        { id: 'c', text: 'Revisar manualmente cada factura de bajo monto ignorando alertas críticas.' },
        { id: 'd', text: 'Aplicar reglas distintas a cada empleado según afinidad.' }
      ],
      correctOptionId: 'a',
      explanation: 'La administración por excepción optimiza el tiempo gerencial enfocándolo en desviaciones relevantes (alertas rojas/amarillas).',
      competencyStandard: 'Principios de Control Gerencial.'
    }
  ]
});

export const COMP_210601014: CompetencyDefinition = {
  id: '210601014',
  code: '210601014',
  name: 'PROPONER ALTERNATIVAS DE SOLUCIÓN QUE CONTRIBUYAN AL LOGRO DE LOS OBJETIVOS DE ACUERDO CON EL NIVEL DE IMPORTANCIA Y RESPONSABILIDAD DE LAS FUNCIONES ASIGNADAS POR LA ORGANIZACIÓN',
  shortName: 'Planeación y Alternativas de Solución',
  area: 'Dirección y Planeación Estratégica',
  description: 'Formulación de direccionamiento estratégico, planes de acción 5W2H, gestión de riesgos, toma de decisiones gerenciales y seguimiento mediante tableros de control.',
  program: 'Tecnólogo en Gestión Empresarial',
  programCode: '621201',
  level: 'Tecnólogo',
  institution: 'SERVICIO NACIONAL DE APRENDIZAJE - SENA',
  totalHours: 160,
  passingScorePercentage: 70,
  normativeStandards: ['ISO 9001:2015 Cap. 6', 'ISO 31000 Riesgos', 'Balanced Scorecard', 'Metodología 5W2H y SMART'],
  raps: [
    {
      id: 'rap1',
      code: 'RAP 01',
      shortName: 'Planeación Estratégica',
      title: 'RAP 1: Direccionamiento y Planeación Estratégica',
      learningOutcome: 'Formular objetivos estratégicos, metas SMART y alternativas de solución alineadas con la misión, visión y análisis competitivo de la organización.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Misión/Visión, Objetivos SMART, Balanced Scorecard, Priorización Pareto y Evaluación de Alternativas.',
      topics: [
        {
          id: 'c14_t1_1',
          title: '1. Direccionamiento Estratégico y Cascada de Objetivos',
          subtitle: 'De la visión corporativa a la acción operativa',
          keyConcept: 'El direccionamiento estratégico alinea Misión, Visión, Valores y Objetivos de largo, mediano y corto plazo en todos los niveles organizacionales.',
          content: [
            'Planeación Estratégica: Define el rumbo general a largo plazo (3 a 5 años) desde la alta dirección.',
            'Planeación Táctica: Traduce los objetivos estratégicos en planes por área funcional (Comercial, Operaciones, Talento Humano, Finanzas).',
            'Planeación Operativa: Concreta tareas diarias, responsables y estándares de ejecución en el corto plazo.'
          ],
          normativeReference: 'ISO 9001:2015 Numeral 6.2 - Objetivos de la calidad y planificación para lograrlos.',
          practicalExample: {
            title: 'Alineación en Empresa Comercializadora',
            description: 'Objetivo estratégico: Crecer 18% en ventas B2B -> Táctico comercial: Abrir 40 cuentas corporativas nuevas -> Operativo: Realizar 15 visitas consultivas semanales.'
          },
          tips: ['Verifique siempre que cada objetivo de área aporte directamente a un objetivo estratégico institucional.']
        },
        {
          id: 'c14_t1_2',
          title: '2. Formulación de Objetivos SMART y Matriz Multicriterio',
          subtitle: 'Criterios técnicos para decidir con rigor',
          keyConcept: 'Todo objetivo organizacional debe ser Específico, Medible, Alcanzable, Relevante y con límite de Tiempo (SMART).',
          content: [
            'Específico (Specific): Qué se quiere lograr exactamente y en qué proceso.',
            'Medible (Measurable): Indicador numérico o porcentaje verificable.',
            'Alcanzable y Relevante: Viable con los recursos disponibles y de alto impacto estratégico.',
            'Temporal (Time-bound): Fecha exacta de cumplimiento y cortes de seguimiento.'
          ],
          normativeReference: 'Metodología de Planeación por Objetivos (APO / SMART).',
          tips: ['Evite verbos vagos como "mejorar mucho" o "conocer"; use verbos cuantificables como "reducir en un 12%" o "incrementar a 95%".']
        },
        {
          id: 'c14_t1_3',
          title: '3. Priorización de Alternativas (Pareto y ROI)',
          subtitle: 'Focalización en las causas vitales y rentabilidad',
          keyConcept: 'El principio de Pareto (80/20) y el análisis Costo-Beneficio / ROI permiten seleccionar las soluciones de mayor impacto con recursos limitados.',
          content: [
            'Diagrama de Pareto: Identifica el 20% de las causas que generan el 80% de los problemas administrativos u operativos.',
            'ROI de Alternativas: (Beneficio Neto - Inversión) / Inversión * 100.',
            'Matriz Impacto vs. Viabilidad: Clasifica soluciones en Ganancias Rápidas (alto impacto / fácil ejecución) y Proyectos Estratégicos.'
          ],
          practicalExample: {
            title: 'Priorización de Fallas en Facturación',
            description: 'Al clasificar 200 errores mensuales, el 75% provino de 2 causas evitables mediante validación automática en el sistema.'
          }
        }
      ],
      questions: rap1Diff.Convergente,
      differentiatedQuestions: rap1Diff,
      simulator: {
        title: 'Simulador de Priorización Estratégica (Impacto vs. Viabilidad)',
        subtitle: 'Clasifique cada alternativa de solución según su enfoque estratégico adecuado',
        instruction: 'Lea cada propuesta empresarial y clasifíquela como Ganancia Rápida, Proyecto Estratégico o Descartable / Riesgo Ético:',
        categories: [
          { id: 'quick', label: 'Ganancia Rápida (Quick Win)', shortLabel: 'Ganancia Rápida', description: 'Alto impacto a corto plazo y baja complejidad', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'strategic', label: 'Proyecto Estratégico', shortLabel: 'Proyecto Estratégico', description: 'Alto impacto estructural que requiere inversión y plazo', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'reject', label: 'Inviable / Riesgo Ético', shortLabel: 'Descartar / Riesgo', description: 'Afecta la legalidad, seguridad o destruye valor', colorClass: 'bg-rose-50 border-rose-300 text-rose-900' },
        ],
        items: [
          { id: '1', prompt: 'Estandarizar plantillas digitales de cotización para reducir el tiempo de respuesta de 48h a 6h sin costo adicional.', contextTag: 'Comercial', category: 'quick', feedback: '¡Correcto! Tiene impacto inmediato en ventas y requiere mínima inversión (Ganancia Rápida).' },
          { id: '2', prompt: 'Implementar un sistema ERP integrado entre bodega, compras y contabilidad en un horizonte de 8 meses.', contextTag: 'Tecnología', category: 'strategic', feedback: '¡Exacto! Transforma la organización a largo plazo, pero requiere presupuesto, cronograma y gestión del cambio.' },
          { id: '3', prompt: 'Omitir el pago de seguridad social durante dos meses para mejorar artificialmente la utilidad del trimestre.', contextTag: 'Legal / Ética', category: 'reject', feedback: '¡Muy bien! Viola la legislación laboral colombiana y expone a la empresa a sanciones graves.' },
          { id: '4', prompt: 'Acordar horarios de corte diarios entre Ventas y Despachos mediante un ANS interno.', contextTag: 'Operaciones', category: 'quick', feedback: '¡Correcto! Elimina fricciones interáreas de forma ágil y sin inversión de capital.' },
          { id: '5', prompt: 'Construir una nueva planta automatizada de empaque con certificación ambiental para exportar en 2027.', contextTag: 'Expansión', category: 'strategic', feedback: '¡Exacto! Es una inversión CAPEX estructural de mediano-largo plazo.' },
          { id: '6', prompt: 'Alterar las cifras de encuestas de clientes para presentar un informe positivo a la junta directiva.', contextTag: 'Gobernanza', category: 'reject', feedback: '¡Correcto! Falsificar indicadores destruye la confiabilidad del control y la ética profesional.' }
        ]
      }
    },
    {
      id: 'rap2',
      code: 'RAP 02',
      shortName: 'Planes de Acción y Presupuestos',
      title: 'RAP 2: Formulación de Planes de Acción y Presupuestos',
      learningOutcome: 'Estructurar planes de acción mediante herramientas 5W2H, diagramas de Gantt, EDT y presupuestos operativos para garantizar la ejecución de las soluciones.',
      durationHours: 40,
      accentColor: '#007832',
      evaluationKeyContent: 'Matriz 5W2H, Diagrama de Gantt, Ruta Crítica (CPM), Estructura EDT, CAPEX vs OPEX y Payback.',
      topics: [
        {
          id: 'c14_t2_1',
          title: '1. Metodología 5W2H para Planes de Acción',
          subtitle: 'De la idea al plan ejecutable y auditable',
          keyConcept: 'La matriz 5W2H especifica Qué, Por qué, Quién, Dónde, Cuándo, Cómo y Cuánto cuesta cada acción de mejoramiento.',
          content: [
            'What (Qué): Actividad concreta y entregable esperado.',
            'Why (Por qué): Justificación vinculada al objetivo estratégico o causa raíz.',
            'Who (Quién), Where (Dónde), When (Cuándo): Responsable único, sede/proceso y fechas de inicio y cierre.',
            'How (Cómo) y How Much (Cuánto): Método técnico y presupuesto estimado.'
          ],
          normativeReference: 'Metodologías de Planeación Operativa SENA.',
          tips: ['Asigne siempre un único responsable principal por fila para evitar dilución de responsabilidades.']
        },
        {
          id: 'c14_t2_2',
          title: '2. Diagramas de Gantt, EDT y Ruta Crítica',
          subtitle: 'Programación temporal de actividades y dependencias',
          keyConcept: 'La Ruta Crítica determina la duración mínima del proyecto; cualquier retraso en una tarea crítica retrasa la entrega final.',
          content: [
            'EDT (Estructura de Desglose del Trabajo): Divide el proyecto en paquetes de trabajo verificables.',
            'Diagrama de Gantt: Visualiza barras temporales, dependencias secuenciales y hitos de control.',
            'Holgura: Margen de tiempo que puede retrasarse una actividad no crítica sin afectar la fecha final.'
          ],
          practicalExample: {
            title: 'Compresión de Cronograma',
            description: 'Si la ruta crítica toma 15 días y se requiere entregar en 12, se asignan recursos paralelos (fast-tracking) solo en las tareas de la ruta crítica.'
          }
        },
        {
          id: 'c14_t2_3',
          title: '3. Presupuestos OPEX/CAPEX y Retorno (Payback)',
          subtitle: 'Viabilidad financiera de las soluciones propuestas',
          keyConcept: 'Toda alternativa de solución debe sustentar su presupuesto operativo o de inversión y estimar su periodo de recuperación.',
          content: [
            'OPEX: Gastos operativos recurrentes necesarios para mantener la actividad.',
            'CAPEX: Inversiones en bienes de capital, maquinaria o licencias de larga duración.',
            'Periodo de Recuperación (Payback): Inversión inicial dividida entre el flujo de ahorro o beneficio neto mensual.'
          ],
          normativeReference: 'Fundamentos de Finanzas Corporativas y Control Presupuestal.'
        }
      ],
      questions: rap2Diff.Convergente,
      differentiatedQuestions: rap2Diff,
      simulator: {
        title: 'Simulador de Arquitectura de Planes 5W2H y Presupuesto',
        subtitle: 'Ubique cada elemento en la dimensión correcta del plan de acción',
        instruction: 'Asocie cada enunciado del plan empresarial con su componente 5W2H o categoría presupuestal correspondiente:',
        categories: [
          { id: 'what_how', label: 'Qué y Cómo (Alcance/Método)', shortLabel: 'Qué / Cómo', description: 'Define la acción técnica y procedimiento de ejecución', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'who_when', label: 'Quién y Cuándo (Resp./Tiempo)', shortLabel: 'Quién / Cuándo', description: 'Responsable asignado, cronograma Gantt e hitos', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'how_much', label: 'Cuánto (CAPEX / OPEX)', shortLabel: 'Presupuesto', description: 'Recursos financieros, inversión y costos operativos', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
        ],
        items: [
          { id: '1', prompt: 'Digitalizar el proceso de órdenes de compra mediante flujo automatizado de aprobación en dos niveles.', category: 'what_how', feedback: '¡Correcto! Describe exactamente el Qué y el Cómo técnico de la mejora.' },
          { id: '2', prompt: 'Líder de Compras; ejecución entre el 1 de marzo y el 25 de abril con revisión quincenal.', category: 'who_when', feedback: '¡Exacto! Establece el responsable directo y la ventana temporal del cronograma.' },
          { id: '3', prompt: 'Inversión CAPEX de $6.500.000 en licencias anuales y $450.000 mensuales en soporte OPEX.', category: 'how_much', feedback: '¡Muy bien! Cuantifica la inversión de capital y el costo operativo recurrente.' },
          { id: '4', prompt: 'Aplicar capacitación práctica en grupos de 15 personas con lista de chequeo de habilidades.', category: 'what_how', feedback: '¡Correcto! Detalla el método de ejecución de la actividad formativa.' },
          { id: '5', prompt: 'Coordinador de Talento Humano; hito de cierre obligatorio el último día hábil del trimestre.', category: 'who_when', feedback: '¡Exacto! Asigna titularidad y fecha límite verificable.' },
          { id: '6', prompt: 'Reserva de contingencia financiera del 10% ($1.200.000) aprobada por Dirección Financiera.', category: 'how_much', feedback: '¡Correcto! Corresponde al componente financiero de respaldo (How Much).' }
        ]
      }
    },
    {
      id: 'rap3',
      code: 'RAP 03',
      shortName: 'Decisiones y Riesgos',
      title: 'RAP 3: Toma de Decisiones Gerenciales y Gestión de Riesgos',
      learningOutcome: 'Evaluar escenarios de decisión empresarial aplicando matrices de riesgo ISO 31000, árboles de decisión y análisis de causa raíz para mitigar contingencias.',
      durationHours: 40,
      accentColor: '#00324D',
      evaluationKeyContent: 'ISO 31000 (Identificación, Análisis, Evaluación y Tratamiento), Árboles de Decisión (VME), 5 Porqués e Ishikawa.',
      topics: [
        {
          id: 'c14_t3_1',
          title: '1. Toma de Decisiones bajo Certidumbre, Riesgo e Incertidumbre',
          subtitle: 'Modelos cuantitativos y árboles de decisión',
          keyConcept: 'Las decisiones gerenciales exitosas cuantifican probabilidades e impactos esperados mediante el Valor Monetario Esperado (VME).',
          content: [
            'Certidumbre: Se conocen exactamente las consecuencias de cada alternativa.',
            'Riesgo: Existen múltiples escenarios futuros con probabilidades estimables (VME = Suma de Probabilidad * Resultado).',
            'Incertidumbre: Escenarios nuevos donde conviene realizar pruebas piloto (MVP) o análisis de sensibilidad.'
          ],
          normativeReference: 'Métodos Cuantitativos para la Toma de Decisiones.',
          tips: ['En decisiones de alto capital, realice siempre un piloto acotado antes de escalar el 100% del presupuesto.']
        },
        {
          id: 'c14_t3_2',
          title: '2. Gestión Integral del Riesgo (ISO 31000)',
          subtitle: 'Del mapa de calor al tratamiento preventivo',
          keyConcept: 'El nivel de riesgo se evalúa combinando Probabilidad x Impacto, definiendo estrategias para Evitar, Mitigar, Transferir o Aceptar.',
          content: [
            'Identificación y Análisis: Determinar fuentes de riesgo, eventos posibles y severidad.',
            'Tratamiento: Evitar (eliminar la actividad riesgosa), Mitigar (reducir probabilidad/impacto con controles), Transferir (pólizas/tercerización) y Aceptar (riesgo residual bajo).'
          ],
          normativeReference: 'NTC-ISO 31000:2018 Gestión del Riesgo.',
          practicalExample: {
            title: 'Tratamiento de Riesgo Logístico',
            description: 'Contratar póliza todo riesgo de mercancía (Transferir) y usar GPS en tiempo real con escolta en rutas críticas (Mitigar).'
          }
        },
        {
          id: 'c14_t3_3',
          title: '3. Análisis de Causa Raíz: Ishikawa y 5 Porqués',
          subtitle: 'Corregir el origen sistémico y no solo el síntoma',
          keyConcept: 'La acción correctiva erradica la causa raíz del problema para prevenir su recurrencia, diferenciándose de la simple corrección inmediata.',
          content: [
            'Espina de Pescado (Ishikawa): Analiza causas en 6M (Métodos, Mano de obra, Materiales, Maquinaria, Medición, Medio ambiente).',
            'Técnica de los 5 Porqués: Profundiza iterativamente hasta encontrar la falla de proceso o diseño.'
          ],
          normativeReference: 'ISO 9001:2015 Numeral 10.2 - No conformidad y acción correctiva.'
        }
      ],
      questions: rap3Diff.Convergente,
      differentiatedQuestions: rap3Diff,
      simulator: {
        title: 'Simulador de Tratamiento de Riesgos (ISO 31000)',
        subtitle: 'Seleccione la estrategia de tratamiento adecuada para cada escenario de riesgo',
        instruction: 'Analice cada evento de riesgo empresarial y determine si corresponde Evitar, Mitigar o Transferir el riesgo:',
        categories: [
          { id: 'mitigar', label: 'Mitigar (Controles Internos)', shortLabel: 'Mitigar', description: 'Reducir la probabilidad o el impacto mediante controles', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'transferir', label: 'Transferir (Seguros / Terceros)', shortLabel: 'Transferir', description: 'Compartir el impacto financiero mediante pólizas o contratos', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'evitar', label: 'Evitar (Eliminar Exposición)', shortLabel: 'Evitar', description: 'No ejecutar la actividad por riesgo inaceptable o ilegal', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
        ],
        items: [
          { id: '1', prompt: 'Contratar una póliza de cumplimiento y seguro todo riesgo para proteger mercancía de alto valor en tránsito.', category: 'transferir', feedback: '¡Correcto! Los seguros transfieren el impacto económico a una aseguradora.' },
          { id: '2', prompt: 'Implementar doble validación y backups automáticos diarios en la nube para evitar pérdida de información contable.', category: 'mitigar', feedback: '¡Exacto! Las copias de respaldo reducen drásticamente el impacto de una falla técnica.' },
          { id: '3', prompt: 'Descartar la alianza con un distribuidor que carece de permisos legales y tiene antecedentes de fraude.', category: 'evitar', feedback: '¡Muy bien! Rechazar la relación comercial elimina por completo la exposición al riesgo legal.' },
          { id: '4', prompt: 'Capacitar mensualmente a conductores y exigir pausas activas en ruta para reducir siniestros viales.', category: 'mitigar', feedback: '¡Correcto! Actúa directamente reduciendo la probabilidad de accidentes.' },
          { id: '5', prompt: 'Subcontratar el transporte de valores con una empresa transportadora certificada que asume custodia.', category: 'transferir', feedback: '¡Exacto! Se traslada la responsabilidad operativa y financiera a un tercero especializado.' },
          { id: '6', prompt: 'Suspender la comercialización de un lote químico cuya ficha de seguridad indica toxicidad prohibida.', category: 'evitar', feedback: '¡Correcto! Se elimina la fuente del riesgo desde su raíz.' }
        ]
      }
    },
    {
      id: 'rap4',
      code: 'RAP 04',
      shortName: 'Seguimiento y Control',
      title: 'RAP 4: Seguimiento, Control y Evaluación de la Gestión',
      learningOutcome: 'Monitorear la ejecución de los planes de acción mediante indicadores de gestión, control preventivo/concurrente y reportes ejecutivos de ajuste continuo.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Tipos de Control (Preventivo, Concurrente, Retroalimentación), Semaforización, Indicadores Leading/Lagging y Revisión por la Dirección.',
      topics: [
        {
          id: 'c14_t4_1',
          title: '1. Control Preventivo, Concurrente y de Retroalimentación',
          subtitle: 'Momentos estratégicos de verificación',
          keyConcept: 'El control administrativo eficaz combina prevención previa, monitoreo en tiempo real y evaluación ex post.',
          content: [
            'Preventivo: Verifica insumos, presupuestos y requisitos antes de iniciar la operación.',
            'Concurrente: Supervisa la ejecución mientras ocurre para corregir desviaciones inmediatas.',
            'De Retroalimentación: Analiza resultados finales para aprender y ajustar el siguiente ciclo.'
          ],
          normativeReference: 'Fundamentos de Administración (Robbins & Coulter) / COSO.'
        },
        {
          id: 'c14_t4_2',
          title: '2. Tableros de Control e Indicadores Leading / Lagging',
          subtitle: 'Medición balanceada para decidir por excepción',
          keyConcept: 'Combinar indicadores inductores (Leading) con indicadores históricos (Lagging) permite anticipar resultados antes del cierre.',
          content: [
            'Indicadores Leading: Miden actividades precursoras (visitas comerciales, capacitaciones, mantenimientos preventivos).',
            'Indicadores Lagging: Miden el resultado final consolidado (ventas netas, utilidad, índice de satisfacción).',
            'Administración por Excepción: Focalizar la atención gerencial en métricas en zona amarilla o roja.'
          ],
          normativeReference: 'ISO 9001:2015 Numeral 9.1 y 9.3.'
        },
        {
          id: 'c14_t4_3',
          title: '3. Informes Ejecutivos y Benchmarking Interno',
          subtitle: 'Capitalización del aprendizaje organizacional',
          keyConcept: 'El cierre de cada ciclo de mejora documenta lecciones aprendidas, estandariza buenas prácticas y nutre el siguiente plan.',
          content: [
            'Estructura del Informe Ejecutivo: Resumen de cumplimiento, análisis de brechas, riesgos residuales y plan de ajuste.',
            'Benchmarking Interno: Replicar las prácticas exitosas de áreas líderes hacia las demás unidades.'
          ],
          tips: ['Respalde siempre cada conclusión del informe ejecutivo con cifras comparativas y evidencias verificables.']
        }
      ],
      questions: rap4Diff.Convergente,
      differentiatedQuestions: rap4Diff,
      simulator: {
        title: 'Simulador de Control Administrativo y Tablero de Gestión',
        subtitle: 'Clasifique cada mecanismo según el momento de control en la organización',
        instruction: 'Identifique si cada práctica corresponde a Control Preventivo (Antes), Control Concurrente (Durante) o Control de Retroalimentación (Después):',
        categories: [
          { id: 'preventivo', label: 'Control Preventivo (Antes)', shortLabel: 'Preventivo', description: 'Asegura condiciones, insumos y permisos previos al inicio', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'concurrente', label: 'Control Concurrente (Durante)', shortLabel: 'Concurrente', description: 'Supervisa la operación en tiempo real y corrige al instante', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'retro', label: 'Retroalimentación (Después)', shortLabel: 'Retroalimentación', description: 'Evalúa resultados finales y lecciones aprendidas tras cerrar', colorClass: 'bg-indigo-50 border-indigo-300 text-indigo-900' },
        ],
        items: [
          { id: '1', prompt: 'Validar que la requisición cuente con presupuesto aprobado y cotizaciones antes de emitir la orden de compra.', category: 'preventivo', feedback: '¡Correcto! Bloquea sobrecostos antes de que ocurra el gasto.' },
          { id: '2', prompt: 'Monitorear en el tablero en vivo la fila de atención al cliente para reasignar asesores si el tiempo supera 10 minutos.', category: 'concurrente', feedback: '¡Exacto! Actúa durante la prestación del servicio para evitar insatisfacción.' },
          { id: '3', prompt: 'Analizar el Estado de Resultados al cierre del trimestre y realizar sesión de lecciones aprendidas.', category: 'retro', feedback: '¡Muy bien! Evalúa resultados consolidados al concluir el periodo.' },
          { id: '4', prompt: 'Exigir lista de chequeo de seguridad industrial previa antes de encender maquinaria nueva.', category: 'preventivo', feedback: '¡Correcto! Previene accidentes antes de iniciar la operación.' },
          { id: '5', prompt: 'Supervisar mediante GPS el cumplimiento de rutas de despacho durante la jornada diaria.', category: 'concurrente', feedback: '¡Exacto! Permite intervenir oportunamente ante desvíos o bloqueos viales.' },
          { id: '6', prompt: 'Tabular las encuestas de satisfacción post-servicio enviadas después de finalizar el proyecto.', category: 'retro', feedback: '¡Correcto! Recoge evidencia ex post para retroalimentar mejoras futuras.' }
        ]
      }
    }
  ]
};
