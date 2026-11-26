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

const rap1Diff = makeQuestions('c10_r1', {
  Acomodador: [
    {
      scenario: 'Un cliente llega exaltado a la recepción reclamando porque su pedido llegó incompleto y tiene una reunión en 30 minutos.',
      question: '¿Qué reacción inmediata del asesor aplica correctamente el protocolo de atención?',
      options: [
        { id: 'a', text: 'Mantener postura serena, escuchar activamente sin interrumpir, validar su urgencia y gestionar reposición inmediata o solución alterna.' },
        { id: 'b', text: 'Responder en el mismo tono elevado pidiéndole que se retire.' },
        { id: 'c', text: 'Culpar al transportador diciendo "eso no es problema nuestro".' },
        { id: 'd', text: 'Dejarlo esperando 40 minutos en silencio.' }
      ],
      correctOptionId: 'a',
      explanation: 'La escucha empática y solución ágil desescalan conflictos preservando la relación comercial.',
      competencyStandard: 'Manejo de Clientes Difíciles y Protocolo de Servicio.'
    },
    {
      scenario: 'Mientras atiende telefónicamente a un usuario externo, un compañero le hace señas y llega otra persona al mostrador.',
      question: '¿Cuál es el proceder correcto según las normas de etiqueta y protocolo?',
      options: [
        { id: 'a', text: 'Mantener foco en el cliente en línea, hacer contacto visual amable con quien llega indicándole que será atendido en breve o canalizar con compañero.' },
        { id: 'b', text: 'Colgar repentinamente la llamada sin despedirse.' },
        { id: 'c', text: 'Hablar simultáneamente de temas personales con el compañero dejando al teléfono en espera infinita.' },
        { id: 'd', text: 'Ignorar a quien llegó al mostrador mirando hacia otro lado.' }
      ],
      correctOptionId: 'a',
      explanation: 'La atención multicanal exige respeto al turno activo y señal de reconocimiento cortés a quien espera.',
      competencyStandard: 'Etiqueta y Protocolo Empresarial.'
    },
    {
      scenario: 'Un cliente interno (área de Tesorería) solicita urgentemente un soporte de facturación que Contabilidad debe entregar para evitar mora en un impuesto.',
      question: '¿Cómo se aplica el concepto de cliente interno en esta situación?',
      options: [
        { id: 'a', text: 'Tratar su solicitud con igual prioridad, claridad y cumplimiento de ANS que a un cliente externo porque afecta la cadena de valor.' },
        { id: 'b', text: 'Posponer la entrega una semana porque "los compañeros pueden esperar".' },
        { id: 'c', text: 'Exigirle un pago adicional por atenderlo.' },
        { id: 'd', text: 'Responder con evasivas sin fecha de entrega.' }
      ],
      correctOptionId: 'a',
      explanation: 'La calidad hacia el cliente externo nace de la excelencia y oportunidad entre clientes internos.',
      competencyStandard: 'Cadena de Servicio al Cliente Interno.'
    },
    {
      scenario: 'Por falla eléctrica temporal cae el sistema de turnos electrónicos en la sala de atención.',
      question: '¿Qué medida de contingencia inmediata sostiene la calidad del servicio?',
      options: [
        { id: 'a', text: 'Activar registro manual numerado de turnos, informar con claridad a los usuarios y priorizar atención preferencial legal.' },
        { id: 'b', text: 'Cerrar las puertas y cancelar la atención sin avisar.' },
        { id: 'c', text: 'Atender por desorden según quién grite más.' },
        { id: 'd', text: 'Ocultar la falla técnica.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los planes de contingencia operativos garantizan orden, transparencia y trato digno ante fallas tecnológicas.',
      competencyStandard: 'Continuidad en el Servicio al Cliente.'
    },
    {
      scenario: 'Una persona con discapacidad auditiva ingresa solicitando información sobre un trámite.',
      question: '¿Qué actuación práctica garantiza servicio inclusivo inmediato?',
      options: [
        { id: 'a', text: 'Mirar de frente al hablar, apoyarse en comunicación escrita clara, herramientas digitales accesibles o servicio de interpretación disponible.' },
        { id: 'b', text: 'Gritarle más fuerte pensando que así escuchará.' },
        { id: 'c', text: 'Negarle atención por no traer acompañante.' },
        { id: 'd', text: 'Hablar únicamente con un tercero ignorando al usuario.' }
      ],
      correctOptionId: 'a',
      explanation: 'La atención diferencial e inclusiva respeta la autonomía y dignidad de las personas con discapacidad (Ley 1618/2013).',
      competencyStandard: 'Servicio Inclusivo y Atención Diferencial.'
    }
  ],
  Divergente: [
    {
      scenario: 'Al evaluar la comunicación en los puntos de contacto, los clientes sienten frialdad aunque los procesos sean rápidos.',
      question: '¿Qué dimensión humana fortalece el vínculo emocional en el servicio?',
      options: [
        { id: 'a', text: 'Personalizar el trato por el nombre, lenguaje corporal abierto, empatía genuina y calidez en la despedida.' },
        { id: 'b', text: 'Leer un guion robótico sin hacer contacto visual.' },
        { id: 'c', text: 'Evitar cualquier saludo cordial para ahorrar 5 segundos.' },
        { id: 'd', text: 'Usar tecnicismos incomprensibles.' }
      ],
      correctOptionId: 'a',
      explanation: 'La calidez humana y personalización transforman una transacción fría en una experiencia memorable.',
      competencyStandard: 'Comunicación Asertiva y Empática.'
    },
    {
      scenario: 'En el taller de servicio se reflexiona sobre los "Momentos de Verdad" (Jan Carlzon).',
      question: '¿Por qué es decisivo cuidar cada momento de verdad en la organización?',
      options: [
        { id: 'a', text: 'Porque cada contacto (portería, web, factura, asesor, entrega) construye o destruye en segundos la imagen total de la empresa.' },
        { id: 'b', text: 'Porque solo importa la llamada de cobro.' },
        { id: 'c', text: 'Porque los errores en recepción se compensan solos.' },
        { id: 'd', text: 'Porque el cliente solo recuerda el edificio.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cada episodio en que el cliente interactúa con cualquier aspecto de la empresa define su percepción global de calidad.',
      competencyStandard: 'Ciclo del Servicio y Momentos de Verdad.'
    },
    {
      scenario: 'Un equipo de atención muestra agotamiento emocional tras jornadas exigentes atendiendo reclamos.',
      question: '¿Cómo cuidar simultáneamente al cliente externo y al cliente interno?',
      options: [
        { id: 'a', text: 'Implementar pausas de recuperación emocional, rotación de tareas complejas, respaldo de líderes y capacitación en inteligencia emocional.' },
        { id: 'b', text: 'Ignorar el desgaste hasta que renuncien.' },
        { id: 'c', text: 'Sancionar cualquier pausa breve.' },
        { id: 'd', text: 'Trasladar el estrés a los usuarios.' }
      ],
      correctOptionId: 'a',
      explanation: 'Colaboradores cuidados y emocionalmente respaldados brindan mejor servicio sostenible (enfoque cliente interno primero).',
      competencyStandard: 'Inteligencia Emocional y Clima de Servicio.'
    },
    {
      scenario: 'Al atender usuarios de distintas regiones y culturas, algunas expresiones locales generan malentendidos.',
      question: '¿Qué práctica comunicativa previene barreras semánticas y culturales?',
      options: [
        { id: 'a', text: 'Emplear lenguaje claro, respetuoso, libre de modismos ambiguos y verificar comprensión mediante parafraseo.' },
        { id: 'b', text: 'Imponer jerga regional cerrada burlándose de quien pregunta.' },
        { id: 'c', text: 'Asumir que todos entienden abreviaturas internas.' },
        { id: 'd', text: 'Responder solo con emoticones.' }
      ],
      correctOptionId: 'a',
      explanation: 'El lenguaje claro y el parafraseo confirman entendimiento mutuo sin barreras.',
      competencyStandard: 'Comunicación Organizacional Asertiva.'
    },
    {
      scenario: 'La empresa busca estandarizar su protocolo de etiqueta digital en WhatsApp y correo corporativo.',
      question: '¿Qué elementos reflejan profesionalismo en atención escrita?',
      options: [
        { id: 'a', text: 'Saludo cordial, ortografía impecable, estructura clara de solución, tono respetuoso (sin mayúsculas sostenidas agresivas) y despedida con firma.' },
        { id: 'b', text: 'Escribir todo en mayúsculas con abreviaturas informales ("xq", "q más").' },
        { id: 'c', text: 'Enviar notas de voz de 8 minutos sin contexto.' },
        { id: 'd', text: 'Dejar en visto indefinidamente.' }
      ],
      correctOptionId: 'a',
      explanation: 'La netiqueta corporativa cuida claridad, respeto, ortografía y oportunidad de respuesta.',
      competencyStandard: 'Netiqueta y Atención en Canales Digitales.'
    }
  ],
  Convergente: [
    {
      scenario: 'En una sala de atención, la política fija un Tiempo Máximo de Espera de 10 minutos. De 250 usuarios atendidos hoy, 215 esperaron <= 10 minutos.',
      question: '¿Cuál es el porcentaje de cumplimiento del estándar de oportunidad en espera?',
      options: [
        { id: 'a', text: '86% (215 / 250 × 100).' },
        { id: 'b', text: '14%.' },
        { id: 'c', text: '80%.' },
        { id: 'd', text: '92%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cumplimiento = (215 / 250) × 100 = 86%.',
      competencyStandard: 'Control de Estándares de Atención.'
    },
    {
      scenario: 'Un centro de contacto recibe 1.200 llamadas en el día, atiende 1.080 y 120 clientes cuelgan antes de ser atendidos.',
      question: '¿Cuál es la Tasa de Abandono y el Nivel de Atención?',
      options: [
        { id: 'a', text: 'Tasa de Abandono 10% (120 / 1.200) y Nivel de Atención 90%.' },
        { id: 'b', text: 'Tasa de Abandono 12% y Nivel de Atención 88%.' },
        { id: 'c', text: 'Tasa de Abandono 90% y Nivel de Atención 10%.' },
        { id: 'd', text: 'Tasa de Abandono 5% y Nivel de Atención 95%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Abandono = (120/1200)*100 = 10%; Nivel de Atención = (1080/1200)*100 = 90%.',
      competencyStandard: 'Métricas de Contact Center y Servicio.'
    },
    {
      scenario: 'En un turno de 8 horas (480 minutos), un asesor tiene 420 minutos efectivos disponibles para atención y cada caso toma en promedio 14 minutos (TMO).',
      question: '¿Cuántos casos puede atender en promedio ese asesor durante el turno?',
      options: [
        { id: 'a', text: '30 casos por turno (420 / 14).' },
        { id: 'b', text: '34 casos.' },
        { id: 'c', text: '20 casos.' },
        { id: 'd', text: '45 casos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Capacidad por asesor = Tiempo productivo (420 min) / TMO (14 min) = 30 atenciones.',
      competencyStandard: 'Dimensionamiento de Capacidad de Servicio.'
    },
    {
      scenario: 'Una empresa establece un Acuerdo de Nivel de Servicio (ANS/SLA) interno: responder solicitudes entre áreas en <= 4 horas hábiles. Si el promedio real es 6.5 horas:',
      question: '¿Qué desviación porcentual respecto al estándar ANS se presenta?',
      options: [
        { id: 'a', text: 'Exceso del +62.5% sobre el tiempo meta ((6.5 - 4.0) / 4.0 × 100).' },
        { id: 'b', text: 'Ahorro del 25%.' },
        { id: 'c', text: 'Exceso del +25%.' },
        { id: 'd', text: 'Cumplimiento exacto del 100%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Sobrecosto en tiempo = 2.5h sobre base 4.0h = +62.5% fuera de SLA.',
      competencyStandard: 'Acuerdos de Nivel de Servicio (ANS).'
    },
    {
      scenario: 'Al aplicar prioridades legales en fila presencial (Ley 1171 adultos mayores, embarazadas, discapacidad): si hay 3 ventanillas y llegan 2 usuarios preferenciales:',
      question: '¿Qué proporción de atención garantiza flujo ágil sin paralizar la fila general?',
      options: [
        { id: 'a', text: 'Asignar ventanilla preferencial dedicada o alternancia ágil inmediata respetando prioridad legal sin detener las otras ventanillas.' },
        { id: 'b', text: 'Hacer que los usuarios preferenciales esperen al final del día.' },
        { id: 'c', text: 'Cerrar dos ventanillas.' },
        { id: 'd', text: 'Cobrar recargo por atención preferencial.' }
      ],
      correctOptionId: 'a',
      explanation: 'El enrutamiento preferencial balanceado cumple la normativa de atención prioritaria manteniendo eficiencia global.',
      competencyStandard: 'Gestión de Filas y Atención Preferencial.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La comunicación humana integra tres componentes según los estudios clásicos de comunicación interpersonal (Mehrabian / comunicación asertiva).',
      question: '¿Qué distingue a la Comunicación Asertiva frente a los estilos Pasivo y Agresivo?',
      options: [
        { id: 'a', text: 'Expresa ideas, límites y soluciones de forma firme, honesta y respetuosa, defendiendo derechos propios sin vulnerar al otro.' },
        { id: 'b', text: 'Ceder siempre por miedo al conflicto (pasivo).' },
        { id: 'c', text: 'Imponer con gritos y descalificaciones (agresivo).' },
        { id: 'd', text: 'Guardar silencio total y sabotear después (pasivo-agresivo).' }
      ],
      correctOptionId: 'a',
      explanation: 'La asertividad es el equilibrio profesional indispensable en negociación y servicio al cliente.',
      competencyStandard: 'Comunicación Asertiva en el Servicio.'
    },
    {
      scenario: 'La teoría del servicio diferencia entre Cliente Interno y Cliente Externo dentro del enfoque de calidad total.',
      question: '¿Cómo se define técnicamente al Cliente Interno?',
      options: [
        { id: 'a', text: 'Todo colaborador o área dentro de la organización que recibe el resultado o insumo de otro proceso interno para continuar la cadena de valor.' },
        { id: 'b', text: 'Únicamente los accionistas mayoritarios.' },
        { id: 'c', text: 'Solo los consumidores finales que pagan factura.' },
        { id: 'd', text: 'Los competidores del mismo sector.' }
      ],
      correctOptionId: 'a',
      explanation: 'La cadena proveedor-cliente interno (SIPOC) determina la calidad final percibida por el cliente externo.',
      competencyStandard: 'Calidad Total y Cliente Interno.'
    },
    {
      scenario: 'En el Triángulo del Servicio de Karl Albrecht convergen tres elementos alrededor del cliente en el centro.',
      question: '¿Cuáles son esos tres vértices del Triángulo del Servicio?',
      options: [
        { id: 'a', text: 'Estrategia de Servicio, Gente (Colaboradores) y Sistemas/Procesos.' },
        { id: 'b', text: 'Precio, Descuento y Liquidación.' },
        { id: 'c', text: 'Bodega, Camión y Empaque.' },
        { id: 'd', text: 'Impuestos, Nómina y Archivo.' }
      ],
      correctOptionId: 'a',
      explanation: 'Albrecht demuestra que el cliente percibe excelencia cuando estrategia, talento humano y sistemas operan alineados.',
      competencyStandard: 'Triángulo del Servicio (Karl Albrecht).'
    },
    {
      scenario: 'La etiqueta y protocolo corporativo norman el comportamiento y la imagen institucional en la interacción presencial y digital.',
      question: '¿Cuál es el propósito principal del protocolo empresarial?',
      options: [
        { id: 'a', text: 'Proyectar orden, respeto, coherencia de marca y trato equitativo mediante estándares claros de cortesía y comunicación.' },
        { id: 'b', text: 'Crear barreras elitistas para alejar a los clientes.' },
        { id: 'c', text: 'Impedir la empatía espontánea.' },
        { id: 'd', text: 'Reemplazar el conocimiento técnico del producto.' }
      ],
      correctOptionId: 'a',
      explanation: 'El protocolo facilita interacciones fluidas, respetuosas y consistentes con la identidad institucional.',
      competencyStandard: 'Protocolo y Etiqueta Corporativa SENA.'
    },
    {
      scenario: 'En los servicios, la intangibilidad hace que el cliente busque "evidencias" para juzgar calidad antes y durante la atención.',
      question: '¿Qué características diferencian un servicio puro de un bien físico?',
      options: [
        { id: 'a', text: 'Intangibilidad, Inseparabilidad (producción y consumo simultáneos), Variabilidad (heterogeneidad) y Caducidad (no almacenable).' },
        { id: 'b', text: 'Peso en kilogramos, vida útil en bodega y oxidación.' },
        { id: 'c', text: 'Empaque en caja de cartón exclusivamente.' },
        { id: 'd', text: 'Uniformidad mecánica idéntica sin intervención humana.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las cuatro características clásicas de los servicios (IHIP) explican por qué los procesos y personas son críticos.',
      competencyStandard: 'Fundamentos de Gestión de Servicios.'
    }
  ]
});

const rap2Diff = makeQuestions('c10_r2', {
  Acomodador: [
    {
      scenario: 'Un ciudadano radica un Derecho de Petición escrito solicitando información específica sobre su estado de cuenta o un servicio.',
      question: '¿Qué acción operativa inmediata exige la Ley 1755 de 2015 en Colombia?',
      options: [
        { id: 'a', text: 'Radicar con consecutivo y fecha, asignar responsable y responder de fondo dentro de los 15 días hábiles siguientes (o 10 días si es solicitud de documentos).' },
        { id: 'b', text: 'Archivar la carta sin radicado ni respuesta.' },
        { id: 'c', text: 'Esperar 6 meses para responder por teléfono.' },
        { id: 'd', text: 'Exigir pago de multa por radicar petición.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ley 1755 de 2015 fija términos perentorios: 15 días hábiles petición general de interés general/particular y 10 días para documentos e información.',
      competencyStandard: 'Ley 1755 de 2015 Derecho de Petición.'
    },
    {
      scenario: 'Una Queja formal por cobro indebido lleva 12 días hábiles sin respuesta y su término vence en 3 días.',
      question: '¿Qué acción de alerta temprana debe ejecutar el gestor de PQRSF?',
      options: [
        { id: 'a', text: 'Escalar en semáforo rojo al líder responsable con el borrador de respuesta verificada y soporte de ajuste para responder antes del vencimiento.' },
        { id: 'b', text: 'Borrar el radicado del sistema para ocultar el retraso.' },
        { id: 'c', text: 'Enviar una respuesta vacía diciendo "recibimos su queja" para cerrar el caso sin resolver.' },
        { id: 'd', text: 'Dejar vencer el plazo esperando tutela.' }
      ],
      correctOptionId: 'a',
      explanation: 'El seguimiento preventivo de vencimientos y respuestas de fondo evitan sanciones de superintendencias y acciones de tutela.',
      competencyStandard: 'Control y Escalamiento de PQRSF.'
    },
    {
      scenario: 'Un cliente presenta un Reclamo verbal en mostrador diciendo "esto nunca funciona", sin querer llenar un formulario largo.',
      question: '¿Cómo garantizar trazabilidad sin frustrar al cliente?',
      options: [
        { id: 'a', text: 'El asesor registra inmediatamente la PQRSF en el sistema con autorización del cliente, le entrega número de radicado y activa solución.' },
        { id: 'b', text: 'Negarse a recibir reclamos que no vengan en papel sellado.' },
        { id: 'c', text: 'No registrar el caso verbal para que las estadísticas salgan perfectas.' },
        { id: 'd', text: 'Mandarlo a otra ciudad a radicar.' }
      ],
      correctOptionId: 'a',
      explanation: 'La normativa y buenas prácticas exigen recepción multicanal sin barreras burocráticas.',
      competencyStandard: 'Recepción Multicanal de PQRSF.'
    },
    {
      scenario: 'Al redactar la respuesta a un Reclamo justificado donde la empresa cometió un error de facturación:',
      question: '¿Qué estructura resuelve adecuadamente la comunicación?',
      options: [
        { id: 'a', text: 'Agradecer la notificación, reconocer el hecho con claridad, adjuntar nota crédito/corrección aplicada e indicar canal de verificación.' },
        { id: 'b', text: 'Culpar al cliente en tono sarcástico.' },
        { id: 'c', text: 'Copiar párrafos legales irrelevantes sin resolver el cobro.' },
        { id: 'd', text: 'Responder sin firma ni fecha.' }
      ],
      correctOptionId: 'a',
      explanation: 'Una respuesta efectiva cierra el problema de fondo, restituye el derecho del cliente y cuida el tono institucional.',
      competencyStandard: 'Redacción Técnica de Respuestas PQRSF (GTC 185).'
    },
    {
      scenario: 'Durante una llamada de reclamo, el usuario advierte que interpondrá denuncia ante la Superintendencia de Industria y Comercio (SIC).',
      question: '¿Cuál es el manejo profesional adecuado?',
      options: [
        { id: 'a', text: 'Mantener respeto absoluto, documentar evidencias objetivas, resolver oportunamente dentro del marco legal y respetar su derecho a acudir a entidades.' },
        { id: 'b', text: 'Amenazar al cliente para que retire el reclamo.' },
        { id: 'c', text: 'Cortar la llamada.' },
        { id: 'd', text: 'Alterar los registros históricos del cliente.' }
      ],
      correctOptionId: 'a',
      explanation: 'La transparencia y diligencia oportuna ante reclamos demuestran cumplimiento normativo y buena fe comercial.',
      competencyStandard: 'Cumplimiento ante Entes de Vigilancia (SIC).'
    }
  ],
  Divergente: [
    {
      scenario: 'La dirección percibe las PQRSF únicamente como "problemas molestos" que retrasan al equipo.',
      question: '¿Cómo transformar la cultura interna frente a las PQRSF?',
      options: [
        { id: 'a', text: 'Posicionar cada queja y sugerencia como consultoría gratuita del cliente para corregir fallas sistémicas e innovar.' },
        { id: 'b', text: 'Premiar a quien reciba menos quejas ocultando los buzones.' },
        { id: 'c', text: 'Eliminar el botón de PQRSF del sitio web.' },
        { id: 'd', text: 'Multar a los asesores que registren reclamos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Solo 1 de cada muchos clientes insatisfechos se queja; escucharlos permite retenerlos y mejorar procesos.',
      competencyStandard: 'Voz del Cliente (VoC) y Mejora Continua.'
    },
    {
      scenario: 'El análisis mensual muestra 45 reclamos repetitivos sobre el mismo error: "demora en envío de factura electrónica".',
      question: '¿Qué enfoque colaborativo elimina la raíz del problema?',
      options: [
        { id: 'a', text: 'Convocar a Servicio al Cliente, TI y Facturación para automatizar el envío en línea y medir caída de reclamos.' },
        { id: 'b', text: 'Seguir respondiendo disculpas individuales los próximos dos años sin cambiar el proceso.' },
        { id: 'c', text: 'Contratar más personal solo para pedir perdón.' },
        { id: 'd', text: 'Culpar al correo del cliente siempre.' }
      ],
      correctOptionId: 'a',
      explanation: 'El análisis de causa raíz interáreas convierte reclamos recurrentes en mejoras estructurales (ISO 10002).',
      competencyStandard: 'ISO 10002 Tratamiento de Quejas.'
    },
    {
      scenario: 'Un cliente envía una Felicitación destacando la amabilidad excepcional de un técnico de soporte.',
      question: '¿Por qué es importante registrar y gestionar también la "F" de Felicitaciones?',
      options: [
        { id: 'a', text: 'Permite reconocer buenas prácticas del talento humano, replicar conductas exitosas y fortalecer la motivación del equipo.' },
        { id: 'b', text: 'No sirve para nada y debe descartarse.' },
        { id: 'c', text: 'Solo aumenta papel innecesario.' },
        { id: 'd', text: 'Reemplaza el salario mensual.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las felicitaciones validan fortalezas operativas y alimentan el reconocimiento positivo interno.',
      competencyStandard: 'Sistema Integral PQRSF.'
    },
    {
      scenario: 'Al diseñar el formulario web de PQRSF para personas con distintos niveles de escolaridad:',
      question: '¿Cómo hacerlo accesible y amigable?',
      options: [
        { id: 'a', text: 'Usar lenguaje sencillo, categorías claras con ejemplos, confirmación automática de radicado y seguimiento visible en línea.' },
        { id: 'b', text: 'Pedir 35 campos obligatorios y códigos jurídicos complejos.' },
        { id: 'c', text: 'Exigir imprimir, firmar, escanear y enviar por correo certificado únicamente.' },
        { id: 'd', text: 'Esconder el enlace al final de términos legales.' }
      ],
      correctOptionId: 'a',
      explanation: 'La accesibilidad y transparencia en PQRSF fortalecen la confianza ciudadana y del consumidor.',
      competencyStandard: 'Experiencia de Usuario y Accesibilidad.'
    },
    {
      scenario: 'Una entidad implementa mecanismos alternativos de arreglo directo antes de llegar a litigios judiciales.',
      question: '¿Qué beneficio ofrece la conciliación temprana en reclamaciones?',
      options: [
        { id: 'a', text: 'Ahorra costos legales, reduce tiempos de conflicto y recupera frecuentemente la relación con el cliente.' },
        { id: 'b', text: 'Alarga el conflicto por varios años.' },
        { id: 'c', text: 'Incrementa multas administrativas.' },
        { id: 'd', text: 'Impide corregir errores.' }
      ],
      correctOptionId: 'a',
      explanation: 'La resolución temprana y justa es la vía más eficiente en costos y reputación.',
      competencyStandard: 'Resolución Alternativa de Conflictos.'
    }
  ],
  Convergente: [
    {
      scenario: 'Durante un mes ingresaron 300 PQRSF: 180 Peticiones, 60 Quejas, 45 Reclamos y 15 Sugerencias. De las 300, 279 se respondieron dentro del tiempo legal/ANS.',
      question: '¿Cuál es la Tasa de Oportunidad en Respuesta de PQRSF y qué porcentaje representan Quejas + Reclamos?',
      options: [
        { id: 'a', text: 'Oportunidad 93% (279 / 300); Quejas + Reclamos representan el 35% (105 / 300).' },
        { id: 'b', text: 'Oportunidad 85%; Quejas + Reclamos 20%.' },
        { id: 'c', text: 'Oportunidad 93%; Quejas + Reclamos 60%.' },
        { id: 'd', text: 'Oportunidad 79%; Quejas + Reclamos 35%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Oportunidad = (279/300)*100 = 93%. Q+R = (60+45)/300 = 105/300 = 35%.',
      competencyStandard: 'Indicadores de Gestión PQRSF.'
    },
    {
      scenario: 'Si se radica una Petición de información/documentos el martes hábil (sin festivos en las dos semanas siguientes):',
      question: 'Según la Ley 1755 de 2015, ¿cuál es el término legal máximo para responder solicitud de documentos e información?',
      options: [
        { id: 'a', text: '10 días hábiles siguientes a la recepción.' },
        { id: 'b', text: '15 días hábiles siempre para documentos.' },
        { id: 'c', text: '30 días hábiles.' },
        { id: 'd', text: '45 días calendario.' }
      ],
      correctOptionId: 'a',
      explanation: 'Art. 14 Ley 1755/2015: 15 días hábiles regla general, 10 días hábiles peticiones de documentos/información y 30 días consultas técnicas a autoridades.',
      competencyStandard: 'Términos Legales Ley 1755 de 2015.'
    },
    {
      scenario: 'En un análisis Pareto de 200 reclamos trimestrales: Empaque dañado (96 casos), Demora entrega (64 casos), Factura errada (24 casos), Otros (16 casos).',
      question: '¿Qué porcentaje acumulado concentran las dos primeras causas vitales?',
      options: [
        { id: 'a', text: '80% ((96 + 64) / 200 × 100).' },
        { id: 'b', text: '48%.' },
        { id: 'c', text: '64%.' },
        { id: 'd', text: '92%.' }
      ],
      correctOptionId: 'a',
      explanation: '160 de 200 reclamos equivalen exactamente al 80%, confirmando el principio de Pareto 80/20.',
      competencyStandard: 'Diagrama de Pareto en PQRSF.'
    },
    {
      scenario: 'El tiempo promedio de resolución de reclamos bajó de 12 días hábiles a 4.5 días hábiles tras digitalizar el flujo.',
      question: '¿En qué porcentaje se redujo el tiempo de ciclo de atención?',
      options: [
        { id: 'a', text: '62.5% de reducción ((12 - 4.5) / 12 × 100).' },
        { id: 'b', text: '37.5%.' },
        { id: 'c', text: '75.0%.' },
        { id: 'd', text: '50.0%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Reducción = 7.5 días sobre base 12 días = (7.5/12)*100 = 62.5%.',
      competencyStandard: 'Eficiencia Operativa en PQRSF.'
    },
    {
      scenario: 'De 150 reclamos resueltos en el mes, 15 clientes volvieron a escribir por el mismo problema sin solución definitiva.',
      question: '¿Cuál es el porcentaje de Reincidencia y la Tasa de Resolución Efectiva?',
      options: [
        { id: 'a', text: 'Reincidencia 10% (15 / 150) y Resolución Efectiva 90%.' },
        { id: 'b', text: 'Reincidencia 15% y Efectiva 85%.' },
        { id: 'c', text: 'Reincidencia 5% y Efectiva 95%.' },
        { id: 'd', text: 'Reincidencia 90% y Efectiva 10%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Reincidencia = (15/150)*100 = 10%, indicando efectividad real de cierre en el 90% de los casos.',
      competencyStandard: 'Calidad de Cierre de PQRSF.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Dentro de la tipología técnica del sistema PQRSF, cada letra representa una solicitud específica.',
      question: '¿Cuál es la diferencia exacta entre una Queja y un Reclamo?',
      options: [
        { id: 'a', text: 'La Queja expresa inconformidad por la conducta o atención de un funcionario/colaborador; el Reclamo exige corrección o restitución por falla en un producto, servicio o facturación.' },
        { id: 'b', text: 'La Queja siempre pide dinero y el Reclamo solo felicita.' },
        { id: 'c', text: 'Son exactamente sinónimos jurídicos.' },
        { id: 'd', text: 'La Queja es solo interna y el Reclamo solo laboral.' }
      ],
      correctOptionId: 'a',
      explanation: 'Distinguir Queja (conducta/trato) vs Reclamo (incumplimiento de servicio/producto/derecho) orienta correctamente el área resolutora.',
      competencyStandard: 'Taxonomía Oficial PQRSF.'
    },
    {
      scenario: 'La norma internacional NTC-ISO 10002 proporciona directrices para el tratamiento de las quejas en las organizaciones.',
      question: '¿Qué principios rectores establece la ISO 10002 para un sistema eficaz de quejas?',
      options: [
        { id: 'a', text: 'Visibilidad, accesibilidad, respuesta diligente, objetividad, confidencialidad, gratuidad y enfoque al cliente con mejora continua.' },
        { id: 'b', text: 'Cobrar tasas de trámite, ocultar formularios y negar copias.' },
        { id: 'c', text: 'Responder solo a clientes VIP.' },
        { id: 'd', text: 'Archivar sin analizar causas raíz.' }
      ],
      correctOptionId: 'a',
      explanation: 'ISO 10002 garantiza un proceso transparente, gratuito, accesible y orientado al aprendizaje organizacional.',
      competencyStandard: 'NTC-ISO 10002 Tratamiento de Quejas.'
    },
    {
      scenario: 'En Colombia, el Derecho de Petición es un derecho fundamental consagrado constitucionalmente y reglamentado por ley estatutaria.',
      question: '¿Qué artículo de la Constitución Política y qué Ley Estatutaria lo regulan?',
      options: [
        { id: 'a', text: 'Artículo 23 de la Constitución Política de Colombia y Ley Estatutaria 1755 de 2015.' },
        { id: 'b', text: 'Artículo 500 del Código de Comercio únicamente.' },
        { id: 'c', text: 'Ley 100 de 1993 de salud exclusivamente.' },
        { id: 'd', text: 'Decreto aduanero internacional.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Art. 23 constitucional y la Ley 1755 de 2015 garantizan presentar peticiones respetuosas y obtener pronta resolución de fondo.',
      competencyStandard: 'Marco Constitucional y Legal PQRSF Colombia.'
    },
    {
      scenario: 'Al estudiar la Ley 1480 de 2011 (Estatuto del Consumidor) sobre el "Derecho de Retracto" en ventas a distancia o comercio electrónico:',
      question: '¿Cuál es el plazo legal que tiene el consumidor para ejercer el derecho de retracto desde la entrega del bien o celebración del contrato?',
      options: [
        { id: 'a', text: '5 días hábiles siguientes a la entrega del bien o celebración del contrato de servicios.' },
        { id: 'b', text: '2 horas únicamente.' },
        { id: 'c', text: '1 año completo.' },
        { id: 'd', text: 'No existe derecho de retracto en compras por internet.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Art. 47 de la Ley 1480 otorga 5 días hábiles en ventas no tradicionales o a distancia (con las excepciones legales).',
      competencyStandard: 'Ley 1480 de 2011 Art. 47 Derecho de Retracto.'
    },
    {
      scenario: 'El ciclo de gestión de una PQRSF comprende etapas documentales secuenciales.',
      question: '¿Cuál es la secuencia técnica correcta del ciclo de vida de una PQRSF?',
      options: [
        { id: 'a', text: 'Recepción y Radicación -> Clasificación y Enrutamiento -> Investigación y Análisis -> Respuesta de Fondo y Notificación -> Seguimiento, Cierre y Análisis de Tendencias.' },
        { id: 'b', text: 'Cierre automático -> Respuesta genérica -> Recepción.' },
        { id: 'c', text: 'Archivo muerto -> Investigación -> Olvido.' },
        { id: 'd', text: 'Sanción al cliente -> Radicación.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cada etapa garantiza trazabilidad documental, oportunidad legal y retroalimentación al sistema de gestión.',
      competencyStandard: 'Flujo de Proceso PQRSF SENA.'
    }
  ]
});

const rap3Diff = makeQuestions('c10_r3', {
  Acomodador: [
    {
      scenario: 'Al consultar en el CRM antes de atender una llamada, el asesor ve que el cliente ya llamó tres veces esta semana por el mismo fallo.',
      question: '¿Cómo debe actuar el asesor de inmediato aprovechando la información del CRM?',
      options: [
        { id: 'a', text: 'Evitar pedirle repetir toda la historia, reconocer su historial previo, escalar prioridad y asegurar resolución definitiva en ese contacto.' },
        { id: 'b', text: 'Hacerle repetir todos los datos desde cero como si fuera la primera llamada.' },
        { id: 'c', text: 'Transferirlo sin contexto a otra extensión que no contesta.' },
        { id: 'd', text: 'Cerrar el ticket sin avisar.' }
      ],
      correctOptionId: 'a',
      explanation: 'El valor del CRM radica en ofrecer continuidad contextual reduciendo el esfuerzo del cliente (CES).',
      competencyStandard: 'Atención Contextual y CRM.'
    },
    {
      scenario: 'La entrega de un pedido importante sufrirá retraso de 24 horas por cierre vial.',
      question: '¿Qué acción proactiva protege la experiencia y confianza del cliente?',
      options: [
        { id: 'a', text: 'Notificar proactivamente antes de la hora prometida explicando la novedad, nueva hora garantizada y alternativa compensatoria si aplica.' },
        { id: 'b', text: 'Esperar a que el cliente llame furioso al día siguiente.' },
        { id: 'c', text: 'Apagar los teléfonos de despacho.' },
        { id: 'd', text: 'Marcar el pedido como "entregado" falsamente.' }
      ],
      correctOptionId: 'a',
      explanation: 'La comunicación proactiva reduce la ansiedad del cliente y mantiene la credibilidad de la promesa de servicio.',
      competencyStandard: 'Servicio Proactivo y Gestión de Expectativas.'
    },
    {
      scenario: 'Un cliente VIP cancela su suscripción anual sin haber presentado quejas previas.',
      question: '¿Qué protocolo de recuperación inmediata debe activarse?',
      options: [
        { id: 'a', text: 'Llamada consultiva de retención en menos de 48h para entender motivo real, ofrecer ajuste de plan acorde a uso o cierre amable que deje puerta abierta.' },
        { id: 'b', text: 'Seguir cobrándole automáticamente sin autorización.' },
        { id: 'c', text: 'Ignorar la cancelación por orgullo.' },
        { id: 'd', text: 'Enviar correo automático amenazante.' }
      ],
      correctOptionId: 'a',
      explanation: 'La gestión de retención temprana diagnostica fugas silenciosas y recupera cuentas de alto valor.',
      competencyStandard: 'Retención y Recuperación de Clientes.'
    },
    {
      scenario: 'Un cliente solicita cambiar su canal de comunicación preferido y darse de baja de mensajes promocionales SMS.',
      question: '¿Qué debe hacerse de inmediato en la base de datos?',
      options: [
        { id: 'a', text: 'Actualizar preferencias de contacto (opt-out) respetando Ley 1581 y Ley 2300 de 2023 ("Dejen de fregar") sobre horarios y canales.' },
        { id: 'b', text: 'Duplicar los mensajes promocionales para convencerlo.' },
        { id: 'c', text: 'Exigir carta autenticada en notaría para dejar de enviar SMS.' },
        { id: 'd', text: 'Llamarlo los domingos en la noche.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ley 2300 de 2023 y Ley 1581 protegen al consumidor contra contactos invasivos fuera de canales y horarios autorizados.',
      competencyStandard: 'Ley 2300 de 2023 y Ley 1581 Habeas Data.'
    },
    {
      scenario: 'En postventa de un equipo técnico complejo, los clientes nuevos devuelven el producto por creer que está dañado cuando solo falta configuración inicial.',
      question: '¿Qué solución operativa reduce esas devoluciones innecesarias?',
      options: [
        { id: 'a', text: 'Enviar guía rápida visual / video tutorial en el onboarding postventa y llamada de acompañamiento en los primeros 3 días.' },
        { id: 'b', text: 'Negar las devoluciones sin ayudar.' },
        { id: 'c', text: 'Retirar la información de contacto de soporte.' },
        { id: 'd', text: 'Culpar al usuario por no ser ingeniero.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Customer Success / Onboarding postventa garantiza que el cliente obtenga valor rápido del producto.',
      competencyStandard: 'Servicio Postventa y Customer Success.'
    }
  ],
  Divergente: [
    {
      scenario: 'El equipo quiere diseñar experiencias memorables que superen expectativas sin encarecer excesivamente la operación.',
      question: '¿Qué estrategia creativa genera efecto "Wow" sostenible?',
      options: [
        { id: 'a', text: 'Personalizar detalles significativos en fechas clave o hitos del cliente, simplificar trámites y sorprender con agilidad proactiva.' },
        { id: 'b', text: 'Regalar el 90% del inventario quebrando la empresa.' },
        { id: 'c', text: 'Complicar el proceso para hacerlo "exclusivo".' },
        { id: 'd', text: 'Copiar eslóganes vacíos sin mejorar tiempos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La sorpresa positiva nace de conocer al cliente en el CRM y eliminar fricciones cotidianas.',
      competencyStandard: 'Experiencia del Cliente (CX).'
    },
    {
      scenario: 'Una compañía detecta que la experiencia en WhatsApp es cálida, pero en la sucursal presencial es burocrática y lenta.',
      question: '¿Cómo lograr consistencia omnicanal de experiencia?',
      options: [
        { id: 'a', text: 'Unificar estándares de servicio, empoderamiento de asesores y vista integrada de historial entre canales digitales y presenciales.' },
        { id: 'b', text: 'Empeorar WhatsApp para que sea igual de lento.' },
        { id: 'c', text: 'Eliminar el servicio presencial sin alternativa.' },
        { id: 'd', text: 'Dejar que cada canal invente políticas distintas.' }
      ],
      correctOptionId: 'a',
      explanation: 'La coherencia omnicanal garantiza que el cliente sienta una sola marca sólida sin importar el punto de contacto.',
      competencyStandard: 'Experiencia Omnicanal de Servicio.'
    },
    {
      scenario: 'Al segmentar programas de fidelización, un cliente frecuente de alto margen recibe el mismo trato que un comprador esporádico de descuentos.',
      question: '¿Cómo diseñar un programa relacional justo y motivador?',
      options: [
        { id: 'a', text: 'Estructurar niveles de reconocimiento por valor/frecuencia (RFM) ofreciendo atención preferencial, experiencias y beneficios relevantes.' },
        { id: 'b', text: 'Tratar mal a los clientes nuevos.' },
        { id: 'c', text: 'Cobrar más caro a los clientes fieles.' },
        { id: 'd', text: 'Eliminar el reconocimiento por antigüedad.' }
      ],
      correctOptionId: 'a',
      explanation: 'La segmentación RFM (Recencia, Frecuencia, Monto) asigna beneficios proporcionales al valor relacional.',
      competencyStandard: 'Fidelización y Segmentación RFM.'
    },
    {
      scenario: 'La "Paradoja de la Recuperación del Servicio" ocurre en muchas organizaciones tras fallas operativas.',
      question: '¿En qué consiste este fenómeno positivo del servicio al cliente?',
      options: [
        { id: 'a', text: 'Un cliente cuya falla fue resuelta con agilidad, empatía y compensación justa puede quedar más leal que uno que nunca tuvo inconvenientes.' },
        { id: 'b', text: 'Cometer errores intencionales para molestar clientes.' },
        { id: 'c', text: 'Que nunca es posible recuperar a un cliente.' },
        { id: 'd', text: 'Ignorar fallas pequeñas.' }
      ],
      correctOptionId: 'a',
      explanation: 'La excelencia en la recuperación de fallas demuestra compromiso real y construye alta confianza emocional.',
      competencyStandard: 'Recuperación del Servicio (Service Recovery).'
    },
    {
      scenario: 'Para cocrear mejoras del servicio directamente con los usuarios finales:',
      question: '¿Qué práctica participativa resulta más efectiva?',
      options: [
        { id: 'a', text: 'Organizar consejos consultivos de clientes o pruebas de usabilidad observando cómo resuelven trámites reales.' },
        { id: 'b', text: 'Asumir desde la oficina gerencial qué quiere el cliente sin preguntarle.' },
        { id: 'c', text: 'Bloquear encuestas abiertas.' },
        { id: 'd', text: 'Redactar políticas internas sin pruebas piloto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Diseñar con el usuario valida utilidad real antes de implementar cambios costosos.',
      competencyStandard: 'Cocrecación y Diseño Centrado en el Cliente.'
    }
  ],
  Convergente: [
    {
      scenario: 'Retener un cliente actual cuesta $120.000/año en fidelización y genera utilidad anual de $600.000, mientras captar uno nuevo cuesta $420.000.',
      question: '¿Cuánto más económico es retener que adquirir y cuál es la utilidad neta anual de un cliente retenido?',
      options: [
        { id: 'a', text: 'Retener es $300.000 más económico (3.5 veces menos costo); utilidad neta anual retenido $480.000.' },
        { id: 'b', text: 'Adquirir es más barato que retener.' },
        { id: 'c', text: 'Retener ahorra $120.000; utilidad neta $180.000.' },
        { id: 'd', text: 'El costo es exactamente idéntico.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ahorro en costo = $420.000 - $120.000 = $300.000. Utilidad neta tras fidelización = $600.000 - $120.000 = $480.000.',
      competencyStandard: 'Economía de la Retención y Fidelización.'
    },
    {
      scenario: 'Una empresa atiende 2.000 clientes anuales con margen neto promedio de $250.000/cliente. Al mejorar el servicio postventa logra subir la retención del 80% al 90%.',
      question: '¿Cuántos clientes adicionales conserva al año y cuánto margen adicional protege?',
      options: [
        { id: 'a', text: '200 clientes adicionales conservados y $50.000.000 de margen protegido.' },
        { id: 'b', text: '100 clientes y $25.000.000.' },
        { id: 'c', text: '400 clientes y $100.000.000.' },
        { id: 'd', text: '20 clientes y $5.000.000.' }
      ],
      correctOptionId: 'a',
      explanation: '10% adicional sobre 2.000 clientes = 200 clientes × $250.000 = $50.000.000 protegidos.',
      competencyStandard: 'Impacto Financiero de la Retención.'
    },
    {
      scenario: 'En un análisis RFM (Recencia, Frecuencia, Valor Monetario), un cliente compró hace 5 días (R=5), 12 veces en el año (F=5) y gastó $18M (M=5).',
      question: '¿A qué segmento pertenece y qué acción corresponde?',
      options: [
        { id: 'a', text: 'Cliente Campeón / VIP (555): priorizar beneficios exclusivos, acceso anticipado y programa de referidos.' },
        { id: 'b', text: 'Cliente Perdido o Inactivo.' },
        { id: 'c', text: 'Cliente de alto riesgo de mora.' },
        { id: 'd', text: 'Prospecto frío sin compras.' }
      ],
      correctOptionId: 'a',
      explanation: 'Puntuaciones máximas en Recencia, Frecuencia y Monto identifican al núcleo más valioso y leal.',
      competencyStandard: 'Modelo de Segmentación RFM.'
    },
    {
      scenario: 'Si la tasa de recompra trimestral de clientes atendidos con onboarding postventa es 68%, frente al 40% de quienes no recibieron onboarding:',
      question: '¿Cuántos puntos porcentuales de incremento absoluto y % relativo de mejora aportó el onboarding?',
      options: [
        { id: 'a', text: '+28 puntos porcentuales (+70% de mejora relativa respecto a 40%).' },
        { id: 'b', text: '+28 puntos porcentuales (+28% relativo).' },
        { id: 'c', text: '+40 puntos porcentuales (+68% relativo).' },
        { id: 'd', text: '+18 puntos porcentuales (+45% relativo).' }
      ],
      correctOptionId: 'a',
      explanation: 'Diferencia absoluta = 68 - 40 = 28 p.p. Mejora relativa = (28 / 40) × 100 = +70%.',
      competencyStandard: 'Analítica de Servicio Postventa.'
    },
    {
      scenario: 'Un programa de puntos otorga 1 punto por cada $1.000 comprados, redimible a razón de $20 por punto.',
      question: '¿Qué porcentaje efectivo de retorno/cashback representa sobre la compra del cliente?',
      options: [
        { id: 'a', text: '2.0% ($20 / $1.000 × 100).' },
        { id: 'b', text: '20.0%.' },
        { id: 'c', text: '0.2%.' },
        { id: 'd', text: '5.0%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Valor retornado $20 por cada $1.000 gastados equivale al 2.0% efectivo.',
      competencyStandard: 'Estructuración Financiera de Lealtad.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La Ley 2300 de 2023 en Colombia ("Dejen de fregar") regula las gestiones de cobranza y envío de mensajes comerciales.',
      question: '¿Qué restricciones clave impone esta ley a empresas y contact centers?',
      options: [
        { id: 'a', text: 'Limita canales autorizados previamente por el consumidor, restringe horarios (lunes a viernes 7am-7pm, sábados 8am-3pm; prohíbe domingos/festivos) y limita frecuencia de contacto.' },
        { id: 'b', text: 'Permite llamar a cualquier hora de la madrugada todos los días.' },
        { id: 'c', text: 'Obliga a contactar a los familiares y vecinos del cliente.' },
        { id: 'd', text: 'Solo aplica a empresas extranjeras.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ley 2300 protege la intimidad y descanso del consumidor financiero y comercial regulando canales, frecuencias y horarios.',
      competencyStandard: 'Ley 2300 de 2023 Protección al Consumidor.'
    },
    {
      scenario: 'Al diferenciar Satisfacción del Cliente de Lealtad del Cliente en gestión comercial:',
      question: '¿Cuál es la distinción conceptual precisa?',
      options: [
        { id: 'a', text: 'La satisfacción mide el cumplimiento de expectativas en una transacción puntual; la lealtad refleja compromiso sostenido, recompra y recomendación frente a alternativas.' },
        { id: 'b', text: 'Todo cliente satisfecho compra para siempre automáticamente.' },
        { id: 'c', text: 'La lealtad se obliga por contrato penal.' },
        { id: 'd', text: 'No tienen relación entre sí.' }
      ],
      correctOptionId: 'a',
      explanation: 'La satisfacción es condición necesaria pero no suficiente; la lealtad exige consistencia relacional y barreras positivas de valor.',
      competencyStandard: 'Gestión Relacional CRM.'
    },
    {
      scenario: 'En arquitectura de CRM existen tres dimensiones funcionales: CRM Operativo, CRM Analítico y CRM Colaborativo.',
      question: '¿Qué función cumple el CRM Analítico?',
      options: [
        { id: 'a', text: 'Procesa datos históricos de interacciones y compras (RFM, churn, segmentación) para descubrir patrones y apoyar decisiones estratégicas.' },
        { id: 'b', text: 'Solo contesta llamadas telefónicas en recepción.' },
        { id: 'c', text: 'Imprime etiquetas de envío únicamente.' },
        { id: 'd', text: 'Reemplaza la contabilidad fiscal.' }
      ],
      correctOptionId: 'a',
      explanation: 'Mientras el Operativo automatiza ventas/tickets y el Colaborativo integra canales, el Analítico convierte datos en inteligencia de clientes.',
      competencyStandard: 'Tipos de CRM Empresarial.'
    },
    {
      scenario: 'El concepto de "Empoderamiento" (Empowerment) en primera línea de servicio al cliente implica:',
      question: '¿Qué capacidad otorga el empowerment controlado al asesor?',
      options: [
        { id: 'a', text: 'Autonomía delimitada (topes y políticas claras) para resolver incidencias y compensaciones menores en el primer contacto sin escalar todo a gerencia.' },
        { id: 'b', text: 'Regalar la empresa sin límites ni reglas.' },
        { id: 'c', text: 'Pedir firma de tres directores para cambiar un producto de $10.000.' },
        { id: 'd', text: 'Eliminar el manual de servicio.' }
      ],
      correctOptionId: 'a',
      explanation: 'El empoderamiento agiliza la resolución en primer contacto (FCR) reduciendo frustración del usuario.',
      competencyStandard: 'Empoderamiento en el Servicio.'
    },
    {
      scenario: 'En gestión del ciclo de experiencia postventa, la "Experiencia del Cliente (CX)" abarca:',
      question: '¿Cómo se define el alcance integral de CX?',
      options: [
        { id: 'a', text: 'La percepción holística acumulada que tiene el cliente sobre la marca a lo largo de todas sus interacciones físicas, digitales y emocionales.' },
        { id: 'b', text: 'Únicamente el diseño del logotipo en redes.' },
        { id: 'c', text: 'Solo el área de recepción.' },
        { id: 'd', text: 'Exclusivamente el precio de lista.' }
      ],
      correctOptionId: 'a',
      explanation: 'CX supera la ventanilla de servicio abarcando producto, logística, facturación, canales digitales y postventa.',
      competencyStandard: 'Customer Experience Management (CEM).'
    }
  ]
});

const rap4Diff = makeQuestions('c10_r4', {
  Acomodador: [
    {
      scenario: 'El indicador FCR (Resolución en el Primer Contacto) cayó del 82% al 54% esta semana en mesa de ayuda.',
      question: '¿Qué acción práctica inmediata identifica y corrige la caída?',
      options: [
        { id: 'a', text: 'Revisar motivos principales de transferencia/recontacto, actualizar base de conocimiento de asesores y ampliar permisos de resolución directa.' },
        { id: 'b', text: 'Prohibir que los asesores transfieran casos aunque no puedan resolverlos.' },
        { id: 'c', text: 'Cerrar todos los tickets apenas cuelguen aunque sigan sin solución.' },
        { id: 'd', text: 'Eliminar la medición de FCR.' }
      ],
      correctOptionId: 'a',
      explanation: 'Mejorar FCR requiere dotar a la primera línea de información, herramientas y autonomía para resolver sin rebotes.',
      competencyStandard: 'Optimización de FCR (First Contact Resolution).'
    },
    {
      scenario: 'Las auditorías de Cliente Incógnito (Mystery Shopper) revelan que el 60% de los vendedores no ofrecen asesoría postventa ni confirman satisfacción.',
      question: '¿Qué intervención operativa inmediata cierra esta brecha?',
      options: [
        { id: 'a', text: 'Realizar sesiones prácticas de coaching con las grabaciones/rúbricas y reforzar lista de chequeo en el cierre de atención.' },
        { id: 'b', text: 'Despedir al 60% del equipo el mismo día sin capacitación.' },
        { id: 'c', text: 'Suspender el programa de Cliente Incógnito.' },
        { id: 'd', text: 'Ocultar el informe a los supervisores.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Mystery Shopper es un instrumento formativo para calibrar conductas reales frente al estándar de servicio.',
      competencyStandard: 'Evaluación con Cliente Incógnito.'
    },
    {
      scenario: 'En una encuesta breve enviada tras finalizar el chat de soporte, la mayoría califica alto la amabilidad pero muy bajo el "esfuerzo requerido" (CES desfavorable).',
      question: '¿Qué ajuste operativo reduce inmediatamente el esfuerzo del cliente?',
      options: [
        { id: 'a', text: 'Eliminar pasos redundantes, prellenar datos ya conocidos en CRM y permitir autogestión ágil en un solo clic.' },
        { id: 'b', text: 'Agregar tres formularios adicionales al final del chat.' },
        { id: 'c', text: 'Pedir llamadas telefónicas obligatorias tras el chat.' },
        { id: 'd', text: 'Cambiar solo la foto del avatar del chatbot.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Customer Effort Score (CES) demuestra que reducir fricciones operativas predice lealtad mejor que solo "encantar".',
      competencyStandard: 'Reducción de Fricción y CES.'
    },
    {
      scenario: 'Al revisar la evaluación SERVQUAL aplicada en clínicas o bancos, la mayor brecha negativa (-1.8) aparece en la dimensión "Fiabilidad" (cumplir lo prometido).',
      question: '¿Qué plan de acción inmediato ataca esa brecha crítica?',
      options: [
        { id: 'a', text: 'Ajustar promesas de entrega a tiempos reales, eliminar errores en citas/facturación y auditar cumplimiento de compromisos.' },
        { id: 'b', text: 'Comprar sofás nuevos para la sala de espera (Tangibles) ignorando las promesas incumplidas.' },
        { id: 'c', text: 'Subir los precios un 20%.' },
        { id: 'd', text: 'Cambiar las preguntas de la encuesta.' }
      ],
      correctOptionId: 'a',
      explanation: 'En SERVQUAL, Fiabilidad suele ser la dimensión más crítica; corregir incumplimientos reales es prioritario sobre mejoras cosméticas.',
      competencyStandard: 'Modelo SERVQUAL (Parasuraman, Zeithaml y Berry).'
    },
    {
      scenario: 'La gerencia solicita hoy un informe ejecutivo del estado de la calidad del servicio del trimestre para la Revisión por la Dirección ISO 9001.',
      question: '¿Qué indicadores clave deben encabezar el tablero?',
      options: [
        { id: 'a', text: 'CSAT, NPS, CES, FCR, Tiempo de Respuesta/Espera, Oportunidad PQRSF y Pareto de causas de insatisfacción con plan de acción.' },
        { id: 'b', text: 'Únicamente total de hojas impresas en recepción.' },
        { id: 'c', text: 'Lista de cumpleaños del personal.' },
        { id: 'd', text: 'Solo opiniones informales sin cifras.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un tablero integral cruza percepción (CSAT/NPS/CES) con desempeño operativo (FCR/SLA/PQRSF) y acciones de mejora.',
      competencyStandard: 'ISO 9001 Numeral 9.1.2 Satisfacción del Cliente.'
    }
  ],
  Divergente: [
    {
      scenario: 'Al comparar los resultados de CSAT (Satisfacción puntual) vs NPS (Lealtad/Recomendación), el equipo nota CSAT alto (90%) pero NPS estancado (+10).',
      question: '¿Qué interpretación integral explica esa diferencia?',
      options: [
        { id: 'a', text: 'La atención puntual del asesor es amable, pero existen fricciones estructurales (precio, producto o postventa) que impiden recomendar la marca.' },
        { id: 'b', text: 'Las encuestas tienen error aritmético imposible.' },
        { id: 'c', text: 'CSAT y NPS miden exactamente la misma pregunta.' },
        { id: 'd', text: 'No importa recomendar mientras contesten rápido.' }
      ],
      correctOptionId: 'a',
      explanation: 'CSAT evalúa una interacción específica; NPS refleja la relación holística y disposición a recomendar a largo plazo.',
      competencyStandard: 'Interpretación Conjunta CSAT vs NPS.'
    },
    {
      scenario: 'Muchos clientes no responden encuestas largas de 25 preguntas tras recibir un servicio.',
      question: '¿Cómo mejorar representatividad y escucha del cliente?',
      options: [
        { id: 'a', text: 'Aplicar microencuestas de 1-2 preguntas en el momento inmediato de verdad más análisis cualitativo de comentarios abiertos.' },
        { id: 'b', text: 'Bloquear el servicio hasta que llenen 40 preguntas obligatorias.' },
        { id: 'c', text: 'Inventar respuestas de clientes silenciosos.' },
        { id: 'd', text: 'Dejar de escuchar al cliente.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las microencuestas transaccionales oportunas maximizan tasa de respuesta evitando sesgo de fatiga.',
      competencyStandard: 'Diseño de Medición VoC (Voz del Cliente).'
    },
    {
      scenario: 'En el modelo SERVQUAL se analizan brechas entre lo que el cliente espera y lo que percibe.',
      question: '¿Por qué es vital medir expectativas antes o junto con percepciones?',
      options: [
        { id: 'a', text: 'Porque la calidad percibida es relativa: depende de si el desempeño real superó o quedó por debajo de lo que el cliente esperaba.' },
        { id: 'b', text: 'Porque todos los clientes tienen idénticas expectativas.' },
        { id: 'c', text: 'Para prometer cosas falsas imposibles de cumplir.' },
        { id: 'd', text: 'Para evitar medir tiempos de espera.' }
      ],
      correctOptionId: 'a',
      explanation: 'La calidad del servicio bajo SERVQUAL se define como Brecha = Percepción (P) - Expectativa (E).',
      competencyStandard: 'Teoría de Brechas SERVQUAL.'
    },
    {
      scenario: 'La organización implementa círculos de calidad con asesores de primera línea para mejorar protocolos.',
      question: '¿Qué aporte único brindan quienes atienden directamente cada día?',
      options: [
        { id: 'a', text: 'Conocen de primera mano objeciones frecuentes, fallas de sistemas y soluciones prácticas valoradas por el usuario real.' },
        { id: 'b', text: 'Ninguno; solo gerencia debe diseñar protocolos.' },
        { id: 'c', text: 'Sirven únicamente para repartir volantes.' },
        { id: 'd', text: 'Aumentan el tiempo de conflicto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Involucrar al front-line en el diseño mejora practicidad, adopción y compromiso con el estándar.',
      competencyStandard: 'Mejora Participativa del Servicio.'
    },
    {
      scenario: 'El departamento de calidad del servicio publica sus logros mensuales en el tablero interno de la empresa.',
      question: '¿Cómo conectar estas métricas con todas las áreas (bodega, cartera, TI, producción)?',
      options: [
        { id: 'a', text: 'Mostrar cómo cada área impacta la satisfacción del cliente final y celebrar mejoras compartidas interfuncionales.' },
        { id: 'b', text: 'Responsabilizar únicamente a recepción de todo fallo logístico o contable.' },
        { id: 'c', text: 'Ocultar métricas a bodega y TI.' },
        { id: 'd', text: 'Convertir los informes en castigos públicos individuales.' }
      ],
      correctOptionId: 'a',
      explanation: 'El servicio al cliente es responsabilidad sistémica de toda la organización, no solo de un escritorio.',
      competencyStandard: 'Cultura Organizacional Orientada al Cliente.'
    }
  ],
  Convergente: [
    {
      scenario: 'En una medición SERVQUAL (escala 1 a 7) de la dimensión Capacidad de Respuesta: Expectativa promedio (E) = 6.4 y Percepción promedio (P) = 5.1.',
      question: '¿Cuál es el valor de la Brecha de Calidad (P - E) y su interpretación?',
      options: [
        { id: 'a', text: 'Brecha de -1.3 puntos (déficit de calidad: el desempeño percibido está por debajo de la expectativa del cliente).' },
        { id: 'b', text: 'Brecha de +1.3 puntos (superávit).' },
        { id: 'c', text: 'Brecha de 0.0 (equilibrio).' },
        { id: 'd', text: 'Brecha de +11.5.' }
      ],
      correctOptionId: 'a',
      explanation: 'Calidad SERVQUAL = Percepción - Expectativa = 5.1 - 6.4 = -1.3 (oportunidad prioritaria de mejora).',
      competencyStandard: 'Cálculo de Brechas SERVQUAL.'
    },
    {
      scenario: 'En un mes se atendieron 800 casos de soporte técnico. De ellos, 624 quedaron resueltos definitivamente en la primera interacción sin escalamiento ni recontacto.',
      question: '¿Cuál es el indicador FCR (First Contact Resolution)?',
      options: [
        { id: 'a', text: '78% (624 / 800 × 100).' },
        { id: 'b', text: '22%.' },
        { id: 'c', text: '62.4%.' },
        { id: 'd', text: '85%.' }
      ],
      correctOptionId: 'a',
      explanation: 'FCR = (Casos resueltos en primer contacto / Total casos atendidos) × 100 = (624/800)*100 = 78%.',
      competencyStandard: 'Indicador FCR de Servicio.'
    },
    {
      scenario: 'En la encuesta CSAT (escala 1 a 5) respondida por 400 clientes: 220 calificaron 5 (Muy satisfecho), 120 calificaron 4 (Satisfecho), 40 calificaron 3 y 20 calificaron 1-2.',
      question: '¿Cuál es el índice CSAT (% de respuestas positivas 4 y 5 sobre el total)?',
      options: [
        { id: 'a', text: '85% ((220 + 120) / 400 × 100).' },
        { id: 'b', text: '55%.' },
        { id: 'c', text: '95%.' },
        { id: 'd', text: '70%.' }
      ],
      correctOptionId: 'a',
      explanation: 'CSAT = ((220 + 120) / 400) × 100 = 340 / 400 = 85%.',
      competencyStandard: 'Medición de CSAT (Customer Satisfaction Score).'
    },
    {
      scenario: 'En una auditoría de Cliente Incógnito se evalúan 10 ítems de protocolo (10 puntos c/u). Una sede obtiene 90/100 en bienvenida, 70/100 en asesoría y 80/100 en cierre (promedio simple).',
      question: '¿Cuál es el puntaje global de cumplimiento del protocolo de servicio en esa sede?',
      options: [
        { id: 'a', text: '80% ((90 + 70 + 80) / 3).' },
        { id: 'b', text: '85%.' },
        { id: 'c', text: '75%.' },
        { id: 'd', text: '90%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Promedio de las tres fases evaluadas: 240 / 3 = 80%.',
      competencyStandard: 'Ponderación de Auditorías de Servicio.'
    },
    {
      scenario: 'Si la meta institucional de Tiempo Promedio de Respuesta en chat es <= 120 segundos y en el trimestre se pasó de 160 segundos a 96 segundos:',
      question: '¿Cumple la meta y en qué porcentaje mejoró la velocidad de respuesta?',
      options: [
        { id: 'a', text: 'Sí cumple (96s <= 120s) con mejora del 40% en reducción de tiempo ((160 - 96) / 160).' },
        { id: 'b', text: 'No cumple; empeoró 40%.' },
        { id: 'c', text: 'Cumple con mejora del 25%.' },
        { id: 'd', text: 'Cumple con mejora del 64%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Reducción = 64s sobre 160s = 40% más rápido, ubicándose dentro de la meta <= 120s.',
      competencyStandard: 'Indicadores de Velocidad y SLA.'
    }
  ],
  Asimilador: [
    {
      scenario: 'El modelo SERVQUAL desarrollado por Parasuraman, Zeithaml y Berry evalúa la calidad del servicio a través de cinco dimensiones.',
      question: '¿Cuáles son las 5 dimensiones oficiales del modelo SERVQUAL?',
      options: [
        { id: 'a', text: 'Fiabilidad, Capacidad de Respuesta, Seguridad (Garantía), Empatía y Elementos Tangibles.' },
        { id: 'b', text: 'Producto, Precio, Plaza, Promoción y Posventa.' },
        { id: 'c', text: 'Planear, Hacer, Verificar, Actuar y Archivar.' },
        { id: 'd', text: 'Activo, Pasivo, Patrimonio, Ingreso y Gasto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las siglas RATER (Reliability, Assurance, Tangibles, Empathy, Responsiveness) sintetizan las 5 dimensiones SERVQUAL.',
      competencyStandard: 'Modelo SERVQUAL (RATER).'
    },
    {
      scenario: 'Dentro de las brechas del modelo SERVQUAL, la "Brecha 5" representa el resultado percibido por el cliente, consecuencia de cuatro brechas internas (Brechas 1 a 4).',
      question: '¿Qué origina la "Brecha 1" (Brecha del Conocimiento)?',
      options: [
        { id: 'a', text: 'La diferencia entre lo que el cliente realmente espera y lo que la gerencia cree que el cliente espera (falta de investigación/escucha).' },
        { id: 'b', text: 'El daño de un camión en carretera.' },
        { id: 'c', text: 'El error de caja en facturación.' },
        { id: 'd', text: 'Una campaña publicitaria exagerada (Brecha 4).' }
      ],
      correctOptionId: 'a',
      explanation: 'La Brecha 1 nace de no escuchar o investigar correctamente las expectativas reales del mercado.',
      competencyStandard: 'Modelo de las 5 Brechas de Calidad del Servicio.'
    },
    {
      scenario: 'Al comparar tres métricas fundamentales de experiencia del cliente: CSAT, NPS y CES:',
      question: '¿Qué mide específicamente cada indicador?',
      options: [
        { id: 'a', text: 'CSAT mide satisfacción con una interacción/producto; NPS mide lealtad y disposición a recomendar; CES mide qué tan fácil resultó resolver una solicitud.' },
        { id: 'b', text: 'Los tres miden únicamente el salario de los asesores.' },
        { id: 'c', text: 'CES mide utilidad neta contable.' },
        { id: 'd', text: 'NPS mide únicamente quejas legales.' }
      ],
      correctOptionId: 'a',
      explanation: 'La combinación de CSAT (satisfacción), CES (facilidad/fricción) y NPS (lealtad) da una lectura integral.',
      competencyStandard: 'Métricas Integrales de CX.'
    },
    {
      scenario: 'El numeral 9.1.2 de la norma ISO 9001:2015 establece obligaciones frente a la satisfacción del cliente.',
      question: '¿Qué exige específicamente este numeral normativo?',
      options: [
        { id: 'a', text: 'Realizar seguimiento de las percepciones de los clientes respecto al grado en que se cumplen sus necesidades y expectativas, definiendo métodos para obtener y revisar esta información.' },
        { id: 'b', text: 'Garantizar 0 quejas ocultando los buzones.' },
        { id: 'c', text: 'Aplicar solo encuestas cada 10 años.' },
        { id: 'd', text: 'Certificar únicamente productos físicos.' }
      ],
      correctOptionId: 'a',
      explanation: 'ISO 9001 exige métodos sistemáticos (encuestas, PQRSF, garantías, análisis de cuota) para monitorear percepción del cliente.',
      competencyStandard: 'ISO 9001:2015 Numeral 9.1.2.'
    },
    {
      scenario: 'En gestión de calidad del servicio, los indicadores se articulan en un ciclo de mejora continua (PHVA).',
      question: '¿En qué fase del PHVA se transforma un hallazgo de Cliente Incógnito o caída del FCR en ajuste de guiones y capacitación?',
      options: [
        { id: 'a', text: 'En la fase ACTUAR (acciones correctivas y estandarización de mejoras tras la verificación).' },
        { id: 'b', text: 'Se archiva sin actuar.' },
        { id: 'c', text: 'Únicamente en el pago de impuestos.' },
        { id: 'd', text: 'Antes de contratar asesores.' }
      ],
      correctOptionId: 'a',
      explanation: 'Verificar indicadores (CSAT/FCR/SERVQUAL) cobra sentido únicamente al Actuar corrigiendo causas y estandarizando avances.',
      competencyStandard: 'Ciclo PHVA Aplicado al Servicio al Cliente.'
    }
  ]
});

export const COMP_210601010: CompetencyDefinition = {
  id: '210601010',
  code: '210601010',
  name: 'FACILITAR EL SERVICIO A LOS CLIENTES INTERNOS Y EXTERNOS DE ACUERDO CON LAS POLÍTICAS DE LA ORGANIZACIÓN',
  shortName: 'Servicio al Cliente y PQRSF',
  area: 'Servicio al Cliente y Experiencia (CX)',
  description: 'Protocolos de atención y comunicación asertiva, gestión legal de PQRSF (Ley 1755/ISO 10002), fidelización y CRM (Ley 2300/RFM), y medición con SERVQUAL, CSAT, NPS, CES y FCR.',
  program: 'Tecnólogo en Gestión Empresarial',
  programCode: '621201',
  level: 'Tecnólogo',
  institution: 'SERVICIO NACIONAL DE APRENDIZAJE - SENA',
  totalHours: 160,
  passingScorePercentage: 70,
  normativeStandards: ['Ley 1755/2015 Derecho de Petición', 'Ley 1480/2011 y Ley 2300/2023', 'NTC-ISO 10002 Quejas', 'Modelo SERVQUAL e ISO 9001 9.1.2'],
  raps: [
    {
      id: 'rap1',
      code: 'RAP 01',
      shortName: 'Protocolos y Comunicación',
      title: 'RAP 1: Protocolos de Servicio y Comunicación Asertiva',
      learningOutcome: 'Aplicar protocolos de etiqueta presencial y digital, comunicación asertiva, atención diferencial e inclusiva y estándares de servicio a clientes internos y externos.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Triángulo del Servicio, Momentos de Verdad, Comunicación Asertiva, Cliente Interno/Externo, Atención Inclusiva y Netiqueta Corporativa.',
      topics: [
        {
          id: 'c10_t1_1',
          title: '1. Triángulo del Servicio y Comunicación Asertiva',
          subtitle: 'Momentos de verdad y cadena cliente interno-externo',
          keyConcept: 'Cada punto de contacto (Momento de Verdad) articula estrategia, talento y procesos, exigiendo asertividad y excelencia hacia clientes internos y externos.',
          content: [
            'Triángulo del Servicio (Albrecht): Estrategia de Servicio, Gente y Sistemas centrados en el cliente.',
            'Asertividad: Comunicar con firmeza, empatía y respeto sin pasividad ni agresividad.',
            'Atención Inclusiva: Respeto a prioridad legal y accesibilidad para personas con discapacidad.'
          ],
          normativeReference: 'Protocolo Empresarial y Ley 1618/2013.'
        },
        {
          id: 'c10_t1_2',
          title: '2. Métricas Operativas y Netiqueta Digital',
          subtitle: 'Tiempos de espera, abandono y etiqueta multicanal',
          keyConcept: 'La oportunidad en ventanilla, teléfono y canales digitales requiere control de SLA, netiqueta clara y planes de contingencia.',
          content: [
            'Indicadores Base: Tasa de Abandono, Nivel de Atención, Tiempo Promedio de Operación (TMO) y Cumplimiento de SLA.',
            'Netiqueta: Saludo cordial, ortografía impecable, respuesta de fondo y firma institucional.'
          ],
          normativeReference: 'Gestión Operativa de Centros de Contacto.'
        }
      ],
      questions: rap1Diff.Convergente,
      differentiatedQuestions: rap1Diff,
      simulator: {
        title: 'Simulador de Protocolos y Momentos de Verdad',
        subtitle: 'Clasifique cada situación en el pilar de servicio adecuado',
        instruction: 'Asigne cada escena de atención a Comunicación Asertiva y Calidez, Estándares Operativos / SLA o Atención Inclusiva y Cliente Interno:',
        categories: [
          { id: 'asertiva', label: 'Comunicación Asertiva y Calidez', shortLabel: 'Asertividad', description: 'Escucha activa, desescalamiento, netiqueta y empatía', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'sla', label: 'Estándares Operativos y SLA', shortLabel: 'Operación/SLA', description: 'Turnos, contingencia de sistemas, TMO y tasa de abandono', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'inclusivo', label: 'Inclusión y Cliente Interno', shortLabel: 'Inclusión/Interno', description: 'Atención diferencial prioritaria y acuerdos entre áreas', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Escuchar sin interrumpir a un cliente molesto, validar su urgencia y proponer reposición inmediata.', category: 'asertiva', feedback: '¡Correcto! Desescala la tensión emocional con asertividad y foco en solución.' },
          { id: '2', prompt: 'Activar registro manual numerado cuando cae el sistema electrónico de turnos en sala.', category: 'sla', feedback: '¡Exacto! Plan de contingencia operativa para sostener el orden y SLA.' },
          { id: '3', prompt: 'Garantizar comunicación escrita clara y apoyo visual a un usuario con discapacidad auditiva.', category: 'inclusivo', feedback: '¡Muy bien! Cumple criterios de accesibilidad e inclusión.' },
          { id: '4', prompt: 'Entregar oportunamente soporte contable a Tesorería cumpliendo el ANS interno entre áreas.', category: 'inclusivo', feedback: '¡Correcto! Fortalece la cadena de valor atendiendo con rigor al cliente interno.' },
          { id: '5', prompt: 'Responder por WhatsApp corporativo con saludo, ortografía correcta y sin mayúsculas agresivas.', category: 'asertiva', feedback: '¡Exacto! Práctica estándar de netiqueta corporativa.' },
          { id: '6', prompt: 'Monitorear tasa de abandono del 10% y TMO de 14 minutos para dimensionar turnos.', category: 'sla', feedback: '¡Correcto! Control cuantitativo de capacidad en canales de atención.' }
        ]
      }
    },
    {
      id: 'rap2',
      code: 'RAP 02',
      shortName: 'Gestión de PQRSF',
      title: 'RAP 2: Gestión Integral de PQRSF y Normativa del Consumidor',
      learningOutcome: 'Recepcionar, clasificar, tramitar y responder Peticiones, Quejas, Reclamos, Sugerencias y Felicitaciones conforme a la Ley 1755/2015, Ley 1480/2011 e ISO 10002.',
      durationHours: 40,
      accentColor: '#007832',
      evaluationKeyContent: 'Diferencia Queja vs Reclamo, Ley 1755/2015 (15 y 10 días hábiles), Ley 1480/2011 (Garantía y Retracto 5 días), NTC-ISO 10002 y Análisis Pareto.',
      topics: [
        {
          id: 'c10_t2_1',
          title: '1. Tipología PQRSF y Marco Legal Colombiano',
          subtitle: 'Constitución Art. 23, Ley 1755/2015 y Ley 1480/2011',
          keyConcept: 'Cada PQRSF requiere radicación trazable, clasificación precisa y respuesta de fondo dentro de los plazos perentorios de ley.',
          content: [
            'Queja (inconformidad por trato/conducta) vs Reclamo (falla en producto, servicio o cobro).',
            'Ley 1755 de 2015: 15 días hábiles regla general, 10 días hábiles para documentos/información y 30 días consultas técnicas.',
            'Ley 1480 de 2011: Garantía legal y Derecho de Retracto (5 días hábiles en compras a distancia).'
          ],
          normativeReference: 'Ley 1755 de 2015 y Ley 1480 de 2011.'
        },
        {
          id: 'c10_t2_2',
          title: '2. Norma ISO 10002 y Mejora por Causa Raíz',
          subtitle: 'De la respuesta individual a la prevención sistémica',
          keyConcept: 'Las PQRSF son insumos estratégicos (Voz del Cliente) que mediante Pareto y análisis interáreas eliminan errores recurrentes.',
          content: [
            'Principios ISO 10002: Accesibilidad, gratuidad, objetividad, confidencialidad y respuesta diligente.',
            'Indicadores PQRSF: Tasa de oportunidad, % reincidencia y Pareto 80/20 de causas.'
          ],
          normativeReference: 'NTC-ISO 10002 Tratamiento de Quejas.'
        }
      ],
      questions: rap2Diff.Convergente,
      differentiatedQuestions: rap2Diff,
      simulator: {
        title: 'Simulador de Clasificación y Términos PQRSF',
        subtitle: 'Clasifique cada solicitud del usuario según su tipología y plazo aplicable',
        instruction: 'Determine si cada caso corresponde a Petición / Documentos (Ley 1755), Queja (Conducta/Trato) o Reclamo / Retracto (Producto/Facturación):',
        categories: [
          { id: 'peticion', label: 'Petición / Solicitud Info', shortLabel: 'Petición (10-15d)', description: 'Solicitudes formales de información, copias o aclaraciones', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'queja', label: 'Queja (Atención / Trato)', shortLabel: 'Queja', description: 'Inconformidad por conducta, demora o trato del personal', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
          { id: 'reclamo', label: 'Reclamo / Retracto (Ley 1480)', shortLabel: 'Reclamo/Garantía', description: 'Falla de producto, cobro indebido, garantía o retracto', colorClass: 'bg-rose-50 border-rose-300 text-rose-900' }
        ],
        items: [
          { id: '1', prompt: 'Usuario solicita copia formal de su historial contractual y certificados radicando derecho de petición.', category: 'peticion', feedback: '¡Correcto! Solicitud formal de documentos/información (10 días hábiles Ley 1755).' },
          { id: '2', prompt: 'Cliente reporta que el asesor de ventanilla lo trató con descortesía y tono burlesco.', category: 'queja', feedback: '¡Exacto! Se refiere a la conducta y calidad del trato del personal (Queja).' },
          { id: '3', prompt: 'Comprador exige devolución de dinero dentro de los 5 días hábiles tras compra online (Retracto).', category: 'reclamo', feedback: '¡Muy bien! Ejerce derecho legal del Estatuto del Consumidor (Art. 47 Ley 1480).' },
          { id: '4', prompt: 'Cliente notifica cobro duplicado en su factura electrónica solicitando nota crédito inmediata.', category: 'reclamo', feedback: '¡Correcto! Incumplimiento en facturación/servicio que requiere corrección (Reclamo).' },
          { id: '5', prompt: 'Ciudadano radica consulta general sobre requisitos para acceder a un programa institucional.', category: 'peticion', feedback: '¡Exacto! Petición de interés general o particular (15 días hábiles).' },
          { id: '6', prompt: 'Usuario manifiesta molestia porque en sede presencial los empleados conversaban ignorando la fila.', category: 'queja', feedback: '¡Correcto! Inconformidad directa con la actitud de servicio del talento.' }
        ]
      }
    },
    {
      id: 'rap3',
      code: 'RAP 03',
      shortName: 'Fidelización y CRM',
      title: 'RAP 3: Experiencia del Cliente, CRM y Fidelización',
      learningOutcome: 'Administrar relaciones con clientes mediante CRM analítico/operativo, segmentación RFM, estrategias de retención y cumplimiento de la Ley 2300/2023.',
      durationHours: 40,
      accentColor: '#00324D',
      evaluationKeyContent: 'CRM Operativo/Analítico, Segmentación RFM, Economía de Retención vs Adquisición, Paradoja de Recuperación, Empowerment y Ley 2300 de 2023.',
      topics: [
        {
          id: 'c10_t3_1',
          title: '1. CRM, Segmentación RFM y Economía de la Retención',
          subtitle: 'Conocimiento del cliente y rentabilidad relacional',
          keyConcept: 'Retener y desarrollar clientes actuales mediante CRM y modelo RFM (Recencia, Frecuencia, Monto) resulta sustancialmente más rentable que adquirir nuevos.',
          content: [
            'Tipos de CRM: Operativo (flujos y tickets), Colaborativo (omnicanalidad) y Analítico (RFM y churn).',
            'Paradoja de la Recuperación: Resolver brillantemente una falla eleva la lealtad final.',
            'Empoderamiento: Autonomía delimitada para solucionar en el primer contacto.'
          ],
          normativeReference: 'Gestión Relacional CRM.'
        },
        {
          id: 'c10_t3_2',
          title: '2. Postventa Proactiva y Ley 2300 de 2023',
          subtitle: 'Respeto a horarios, canales y preferencias del usuario',
          keyConcept: 'La fidelización ética respeta estrictamente el opt-out, canales autorizados y horarios legales de contacto.',
          content: [
            'Ley 2300 de 2023: Regula horarios (L-V 7am-7pm, Sáb 8am-3pm; prohibido domingos/festivos) y limita frecuencia de mensajes comerciales/cobranza.',
            'Onboarding Postventa: Acompañamiento temprano para evitar devoluciones por desconocimiento de uso.'
          ],
          normativeReference: 'Ley 2300 de 2023 y Ley 1581/2012.'
        }
      ],
      questions: rap3Diff.Convergente,
      differentiatedQuestions: rap3Diff,
      simulator: {
        title: 'Simulador de Fidelización CRM y Gestión Relacional',
        subtitle: 'Seleccione el enfoque estratégico adecuado para cada escenario de cliente',
        instruction: 'Clasifique cada práctica en CRM y Segmentación RFM, Recuperación Proactiva / Postventa o Cumplimiento Ley 2300 & Privacidad:',
        categories: [
          { id: 'crm_rfm', label: 'CRM Analítico y RFM', shortLabel: 'CRM / RFM', description: 'Historial unificado, niveles VIP y economía de retención', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'postventa', label: 'Recuperación y Postventa', shortLabel: 'Postventa', description: 'Aviso proactivo, onboarding, empoderamiento y retención', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'ley2300', label: 'Ley 2300 y Privacidad', shortLabel: 'Ley 2300/Datos', description: 'Horarios permitidos, canales autorizados y opt-out', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Identificar clientes Campeones (555 en RFM) para otorgar atención preferencial y acceso anticipado.', category: 'crm_rfm', feedback: '¡Correcto! Aprovecha CRM analítico para priorizar lealtad rentable.' },
          { id: '2', prompt: 'Avisar proactivamente con 4 horas de antelación un retraso logístico ofreciendo nueva franja garantizada.', category: 'postventa', feedback: '¡Exacto! Reduce incertidumbre y cuida la promesa de servicio.' },
          { id: '3', prompt: 'Desactivar inmediatamente envío de SMS promocionales tras solicitud opt-out respetando franja horaria L-V.', category: 'ley2300', feedback: '¡Muy bien! Cumple Ley 2300 de 2023 y Ley 1581 de Habeas Data.' },
          { id: '4', prompt: 'Consultar historial de 3 llamadas previas en el CRM para resolver de fondo sin hacer repetir datos al cliente.', category: 'crm_rfm', feedback: '¡Correcto! Reduce esfuerzo del cliente aprovechando trazabilidad del CRM.' },
          { id: '5', prompt: 'Enviar video tutorial de configuración al día siguiente de compra para evitar devoluciones por dudas de uso.', category: 'postventa', feedback: '¡Exacto! Práctica efectiva de Customer Success postventa.' },
          { id: '6', prompt: 'Bloquear campañas comerciales o de cobranza los domingos y festivos en la plataforma de envíos.', category: 'ley2300', feedback: '¡Correcto! Asegura cumplimiento estricto de restricciones horarias legales.' }
        ]
      }
    },
    {
      id: 'rap4',
      code: 'RAP 04',
      shortName: 'Calidad SERVQUAL y KPIs CX',
      title: 'RAP 4: Evaluación de Calidad del Servicio (SERVQUAL y CX)',
      learningOutcome: 'Medir la calidad del servicio mediante el modelo SERVQUAL (5 dimensiones y brechas), CSAT, NPS, CES, FCR y Cliente Incógnito para liderar planes de mejora ISO 9001.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Modelo SERVQUAL (RATER y 5 Brechas), CSAT, NPS, CES, FCR, Mystery Shopper e ISO 9001 Numeral 9.1.2.',
      topics: [
        {
          id: 'c10_t4_1',
          title: '1. Modelo SERVQUAL y Diagnóstico de Brechas',
          subtitle: 'Las 5 dimensiones RATER y brecha Percepción - Expectativa',
          keyConcept: 'SERVQUAL mide calidad contrastando percepciones frente a expectativas en Fiabilidad, Capacidad de Respuesta, Seguridad, Empatía y Tangibles.',
          content: [
            'Fórmula de Brecha: Calidad = Percepción (P) - Expectativa (E); valores negativos exigen plan de cierre.',
            'Brecha 1: Desfase entre expectativas reales del cliente y lo que la gerencia supone.',
            'Fiabilidad: Cumplir lo prometido de forma exacta y consistente suele ser la dimensión más decisiva.'
          ],
          normativeReference: 'Modelo SERVQUAL (Parasuraman, Zeithaml & Berry).'
        },
        {
          id: 'c10_t4_2',
          title: '2. Tablero CX: CSAT, NPS, CES, FCR y Mystery Shopper',
          subtitle: 'Medición continua ISO 9001 (9.1.2) y ciclo PHVA',
          keyConcept: 'Combinar CSAT (satisfacción), NPS (lealtad), CES (esfuerzo) y FCR (resolución en primer contacto) orienta acciones concretas de mejora.',
          content: [
            'CSAT = (% Calificaciones 4 y 5); FCR = (% Casos resueltos sin recontacto); CES = Facilidad percibida.',
            'Mystery Shopper: Evalúa cumplimiento real de protocolo para coaching formativo del equipo.'
          ],
          normativeReference: 'ISO 9001:2015 Numeral 9.1.2 Satisfacción del Cliente.'
        }
      ],
      questions: rap4Diff.Convergente,
      differentiatedQuestions: rap4Diff,
      simulator: {
        title: 'Simulador de Diagnóstico SERVQUAL e Indicadores CX',
        subtitle: 'Clasifique cada hallazgo en la dimensión SERVQUAL o métrica CX correspondiente',
        instruction: 'Asigne cada medición de calidad del servicio a Dimensiones SERVQUAL (RATER), Métricas de Percepción (CSAT/NPS/CES) o Eficiencia Operativa (FCR/Mystery Shopper):',
        categories: [
          { id: 'servqual', label: 'Dimensiones SERVQUAL (RATER)', shortLabel: 'SERVQUAL', description: 'Fiabilidad, Respuesta, Seguridad, Empatía y Tangibles (P - E)', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'cx', label: 'Percepción (CSAT / NPS / CES)', shortLabel: 'CSAT/NPS/CES', description: 'Satisfacción puntual, lealtad y esfuerzo percibido', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'operativo', label: 'Desempeño (FCR / Mystery Shopper)', shortLabel: 'FCR/Auditoría', description: 'Resolución en primer contacto y auditoría de protocolo', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Brecha negativa de -1.8 en cumplir horarios y facturas exactas prometidas (Fiabilidad).', category: 'servqual', feedback: '¡Correcto! Evalúa consistencia y cumplimiento de promesas dentro de SERVQUAL.' },
          { id: '2', prompt: 'Obtener 85% de respuestas 4-5 en microencuesta al cerrar la atención y +45 en NPS.', category: 'cx', feedback: '¡Exacto! Combina satisfacción transaccional (CSAT) y lealtad global (NPS).' },
          { id: '3', prompt: 'Lograr que 78% de los tickets queden resueltos sin escalamientos ni recontactos.', category: 'operativo', feedback: '¡Muy bien! Mide directamente la Resolución en Primer Contacto (FCR).' },
          { id: '4', prompt: 'Simplificar un formulario de chat en 1 clic tras recibir puntaje desfavorable de esfuerzo del usuario.', category: 'cx', feedback: '¡Correcto! Actúa directamente sobre el Customer Effort Score (CES).' },
          { id: '5', prompt: 'Evaluar amabilidad, conocimiento y cierre con comprador encubierto para dar coaching al equipo.', category: 'operativo', feedback: '¡Exacto! Metodología práctica de Mystery Shopper / Cliente Incógnito.' },
          { id: '6', prompt: 'Medir brecha entre expectativa (6.4) y percepción (5.1) en agilidad de atención (Capacidad de Respuesta).', category: 'servqual', feedback: '¡Correcto! Cuantifica la Brecha 5 SERVQUAL en la dimensión de prontitud.' }
        ]
      }
    }
  ]
};
