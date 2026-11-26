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

const rap1Diff = makeQuestions('c02_r1', {
  Acomodador: [
    {
      scenario: 'La gerencia solicita organizar en 20 días una rueda de negocios con 40 clientes corporativos y aún no hay objetivo ni presupuesto aprobado.',
      question: '¿Cuál es el primer paso operativo inmediato para encauzar el proyecto sin improvisar?',
      options: [
        { id: 'a', text: 'Definir el Briefing del evento (objetivo, público, formato, fecha, aforo) y elaborar presupuesto base con cotizaciones reales para aprobación.' },
        { id: 'b', text: 'Contratar de inmediato una orquesta sin definir fecha ni lugar.' },
        { id: 'c', text: 'Enviar invitaciones sin confirmar disponibilidad de salón.' },
        { id: 'd', text: 'Comprar decoración costosa con caja menor sin autorización.' }
      ],
      correctOptionId: 'a',
      explanation: 'Todo evento parte de un Briefing claro y viabilidad presupuestal aprobada antes de comprometer recursos.',
      competencyStandard: 'Planeación y Briefing de Eventos Empresariales.'
    },
    {
      scenario: 'A una semana de un seminario empresarial se confirma el doble de asistentes inscritos frente al cupo inicial del salón.',
      question: '¿Qué decisión práctica inmediata evita colapso en sitio?',
      options: [
        { id: 'a', text: 'Gestionar cambio oportuno a salón de mayor aforo con respaldo audiovisual o habilitar transmisión híbrida controlada con registro previo.' },
        { id: 'b', text: 'Dejar que entren todos de pie bloqueando salidas de emergencia.' },
        { id: 'c', text: 'No avisar a nadie y cerrar la puerta dejando fuera a la mitad.' },
        { id: 'd', text: 'Cancelar el evento el mismo día sin explicar.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ajustar capacidad o activar formato híbrido protege seguridad (aforo permitido) y experiencia del invitado.',
      competencyStandard: 'Gestión de Aforo y Capacidad.'
    },
    {
      scenario: 'Al solicitar autorización de presupuesto para un congreso, un proveedor sube su tarifa un 25% por falta de contrato firmado a tiempo.',
      question: '¿Cómo controlar de inmediato la desviación financiera del evento?',
      options: [
        { id: 'a', text: 'Comparar tres cotizaciones vigentes, negociar tarifas bloqueando precios por escrito con anticipo controlado y usar el fondo de imprevistos.' },
        { id: 'b', text: 'Eliminar el refrigerio de los ponentes sin avisar.' },
        { id: 'c', text: 'Pagar el sobrecosto sin soporte contable.' },
        { id: 'd', text: 'Endeudarse personalmente.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las cotizaciones comparativas y contratos tempranos con reserva de contingencia (10%) protegen el presupuesto.',
      competencyStandard: 'Presupuestación y Compras de Eventos.'
    },
    {
      scenario: 'Un evento comercial busca captar leads B2B, pero el diseño propuesto parece una fiesta informal sin espacios para reuniones.',
      question: '¿Qué ajuste inmediato alinea el evento con su objeto social y objetivo comercial?',
      options: [
        { id: 'a', text: 'Rediseñar la agenda y zonificación incluyendo stands demostrativos, salas de networking B2B y captura digital de leads.' },
        { id: 'b', text: 'Mantener únicamente música alta toda la jornada.' },
        { id: 'c', text: 'Retirar toda presencia de marca empresarial.' },
        { id: 'd', text: 'Impedir que asistan clientes potenciales.' }
      ],
      correctOptionId: 'a',
      explanation: 'La arquitectura del evento debe responder al propósito estratégico (comercial, académico, relacional).',
      competencyStandard: 'Diseño Estratégico de Eventos Corporativos.'
    },
    {
      scenario: 'Antes de lanzar la convocatoria de un evento abierto al público con formulario web:',
      question: '¿Qué validación legal y técnica es indispensable verificar?',
      options: [
        { id: 'a', text: 'Autorización de tratamiento de datos (Ley 1581) y cesión de uso de imagen/fotografía del evento.' },
        { id: 'b', text: 'Pedir clave bancaria en el registro.' },
        { id: 'c', text: 'Publicar el teléfono privado de todos los inscritos.' },
        { id: 'd', text: 'Omitir confirmación de inscripción.' }
      ],
      correctOptionId: 'a',
      explanation: 'El registro de asistentes exige cumplimiento de Habeas Data y consentimiento de registro fotográfico/audiovisual.',
      competencyStandard: 'Ley 1581/2012 en Gestión de Eventos.'
    }
  ],
  Divergente: [
    {
      scenario: 'La empresa desea celebrar su aniversario fortaleciendo al mismo tiempo la cohesión de empleados, proveedores clave y comunidad.',
      question: '¿Cómo diseñar un concepto creativo integrador?',
      options: [
        { id: 'a', text: 'Crear una agenda por momentos: ceremonia institucional de reconocimiento, feria de proveedores aliados y espacio cultural abierto.' },
        { id: 'b', text: 'Hacer un evento exclusivo solo para la junta directiva cerrando las oficinas.' },
        { id: 'c', text: 'Enviar únicamente un correo genérico de texto.' },
        { id: 'd', text: 'Realizar un torneo sin relación con la identidad corporativa.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un concepto temático coherente integra públicos internos y externos alrededor de los valores de la organización.',
      competencyStandard: 'Relaciones Públicas y Eventos Institucionales.'
    },
    {
      scenario: 'Se organiza un congreso con público diverso de múltiples regiones y edades.',
      question: '¿Qué consideraciones de hospitalidad e inclusión enriquecen la experiencia?',
      options: [
        { id: 'a', text: 'Acceso universal sin barreras físicas, opciones alimentarias diferenciadas (vegetariano/alergias) y señalización clara.' },
        { id: 'b', text: 'Menú único sin preguntar restricciones médicas.' },
        { id: 'c', text: 'Salón en tercer piso sin ascensor ni rampa.' },
        { id: 'd', text: 'Agenda continua de 6 horas sin pausas.' }
      ],
      correctOptionId: 'a',
      explanation: 'La hospitalidad inclusiva garantiza bienestar, seguridad alimentaria y accesibilidad para todos los participantes.',
      competencyStandard: 'Diseño Universal y Hospitalidad en Eventos.'
    },
    {
      scenario: 'Al seleccionar el formato entre Presencial, Virtual o Híbrido para una asamblea nacional:',
      question: '¿Qué ventaja estratégica ofrece el formato Híbrido bien planificado?',
      options: [
        { id: 'a', text: 'Combina cercanía relacional presencial en sede principal con alcance nacional y menor huella/costo de viaje para asistentes remotos.' },
        { id: 'b', text: 'Duplica fallas ignorando al público virtual.' },
        { id: 'c', text: 'Elimina la necesidad de moderación o producción.' },
        { id: 'd', text: 'Impide la participación en votaciones.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los eventos híbridos amplían cobertura y accesibilidad si diseñan interacción específica para ambas audiencias.',
      competencyStandard: 'Tendencias MICE: Eventos Híbridos.'
    },
    {
      scenario: 'El equipo quiere elegir el nombre y narrativa de un foro empresarial anual.',
      question: '¿Qué criterio debe guiar la conceptualización creativa?',
      options: [
        { id: 'a', text: 'Coherencia con el objeto social de la empresa, promesa de valor clara para el asistente y alineación visual de marca.' },
        { id: 'b', text: 'Elegir un título gracioso sin relación alguna con la industria.' },
        { id: 'c', text: 'Copiar el nombre exacto de la competencia.' },
        { id: 'd', text: 'Cambiar de temática cada hora sin hilo conductor.' }
      ],
      correctOptionId: 'a',
      explanation: 'El eje temático unifica ponencias, ambientación, comunicación y recordación de marca.',
      competencyStandard: 'Conceptualización de Eventos.'
    },
    {
      scenario: 'Un patrocinador aporta recursos importantes para un evento académico empresarial.',
      question: '¿Cómo lograr una relación gana-gana respetando la calidad del evento?',
      options: [
        { id: 'a', text: 'Ofrecer contraprestaciones claras (presencia de marca, stand, espacio de networking o base autorizada) sin convertir las ponencias en comerciales forzados.' },
        { id: 'b', text: 'Entregar sin permiso los datos personales de todos los asistentes.' },
        { id: 'c', text: 'Ocultar el logo del patrocinador tras recibir el pago.' },
        { id: 'd', text: 'Interrumpir cada charla cada 5 minutos con cuñas invasivas.' }
      ],
      correctOptionId: 'a',
      explanation: 'El patrocinio sostenible equilibra retorno del sponsor con valor real para el público.',
      competencyStandard: 'Gestión de Patrocinios y Alianzas.'
    }
  ],
  Convergente: [
    {
      scenario: 'Un seminario tiene Costos Fijos (salón, sonido, honorarios) de $12.000.000, Costo Variable por asistente (refrigerio y material) de $40.000 y tarifa de inscripción de $160.000.',
      question: '¿Cuántos asistentes pagos se requieren para alcanzar el Punto de Equilibrio financiero del evento?',
      options: [
        { id: 'a', text: '100 asistentes ($12.000.000 / ($160.000 - $40.000)).' },
        { id: 'b', text: '75 asistentes.' },
        { id: 'c', text: '120 asistentes.' },
        { id: 'd', text: '300 asistentes.' }
      ],
      correctOptionId: 'a',
      explanation: 'Margen por asistente = $160.000 - $40.000 = $120.000. Equilibrio = $12.000.000 / $120.000 = 100 asistentes.',
      competencyStandard: 'Punto de Equilibrio en Presupuestos de Eventos.'
    },
    {
      scenario: 'El presupuesto base de un evento suma $25.000.000 y se fija un rubro estándar del 10% para imprevistos/contingencias.',
      question: '¿Cuál es el presupuesto total autorizado incluyendo la reserva de contingencia?',
      options: [
        { id: 'a', text: '$27.500.000 ($25.000.000 + $2.500.000).' },
        { id: 'b', text: '$25.250.000.' },
        { id: 'c', text: '$30.000.000.' },
        { id: 'd', text: '$22.500.000.' }
      ],
      correctOptionId: 'a',
      explanation: '10% sobre $25.000.000 = $2.500.000; total = $27.500.000.',
      competencyStandard: 'Presupuestación y Reserva de Contingencia.'
    },
    {
      scenario: 'Históricamente, en eventos gratuitos con inscripción previa, la tasa de inasistencia (No-Show) es del 30%. Si el salón tiene cupo exacto para 140 sillas:',
      question: '¿Cuántos inscritos deberían aceptarse aproximadamente mediante sobreventa controlada (140 / 0.70) para llenar el salón sin desbordarlo?',
      options: [
        { id: 'a', text: '200 inscritos (esperando 70% de asistencia real = 140 personas).' },
        { id: 'b', text: '140 inscritos exactos (quedarían 42 sillas vacías).' },
        { id: 'c', text: '100 inscritos.' },
        { id: 'd', text: '350 inscritos.' }
      ],
      correctOptionId: 'a',
      explanation: '200 inscritos × 70% de asistencia efectiva = 140 asistentes reales, compensando el 30% de No-Show.',
      competencyStandard: 'Gestión Cuantitativa de Convocatoria.'
    },
    {
      scenario: 'Para un evento de lanzamiento se requieren 30 minutos de registro, 20 de apertura, 90 de panel central, 25 de coffee break y 45 de networking.',
      question: '¿Cuál es la duración total de la agenda del evento?',
      options: [
        { id: 'a', text: '3 horas y 30 minutos (210 minutos).' },
        { id: 'b', text: '2 horas y 45 minutos (165 minutos).' },
        { id: 'c', text: '4 horas exactas (240 minutos).' },
        { id: 'd', text: '3 horas exactas (180 minutos).' }
      ],
      correctOptionId: 'a',
      explanation: '30 + 20 + 90 + 25 + 45 = 210 minutos = 3.5 horas.',
      competencyStandard: 'Programación Temporal de Agenda.'
    },
    {
      scenario: 'Un congreso recibe ingresos por patrocinios de $18.000.000 y boletería de $22.000.000, con costos totales ejecutados de $32.000.000.',
      question: '¿Cuál fue el excedente financiero neto y el margen de rentabilidad sobre ingresos totales?',
      options: [
        { id: 'a', text: 'Excedente $8.000.000 y margen 20% ($8M / $40M × 100).' },
        { id: 'b', text: 'Excedente $8.000.000 y margen 25%.' },
        { id: 'c', text: 'Excedente $10.000.000 y margen 25%.' },
        { id: 'd', text: 'Pérdida de $10.000.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ingresos = $40M - Costos $32M = $8M excedente. Margen = 8M / 40M = 20%.',
      competencyStandard: 'Balance Financiero de Eventos.'
    }
  ],
  Asimilador: [
    {
      scenario: 'En el turismo y gestión corporativa internacional de eventos se utiliza el acrónimo MICE.',
      question: '¿Qué tipologías de eventos agrupa la industria MICE?',
      options: [
        { id: 'a', text: 'Meetings (Reuniones), Incentives (Viajes/eventos de Incentivo), Conferences/Congresses (Congresos) y Exhibitions (Ferias y Exposiciones).' },
        { id: 'b', text: 'Mercadeo, Inventario, Contabilidad y Estadística.' },
        { id: 'c', text: 'Únicamente conciertos musicales masivos.' },
        { id: 'd', text: 'Solo fiestas infantiles privadas.' }
      ],
      correctOptionId: 'a',
      explanation: 'La sigla MICE clasifica los grandes segmentos profesionales de eventos corporativos y asociativos.',
      competencyStandard: 'Taxonomía de Eventos Corporativos MICE.'
    },
    {
      scenario: 'Todo evento profesional se estructura metodológicamente en tres grandes fases de gestión.',
      question: '¿Cuáles son las tres etapas del ciclo de vida de un evento?',
      options: [
        { id: 'a', text: 'Pre-evento (planeación, presupuesto, contratación y convocatoria), Evento (ejecución y protocolo en sitio) y Post-evento (desmontaje, cierre contable, evaluación e informe).' },
        { id: 'b', text: 'Invitación, música y cobro únicamente.' },
        { id: 'c', text: 'Improvisación, fiesta y olvido.' },
        { id: 'd', text: 'Registro, almuerzo y clausura sin planeación.' }
      ],
      correctOptionId: 'a',
      explanation: 'El 80% del éxito de la fase Evento depende de la rigurosidad del Pre-evento, consolidado con la medición del Post-evento.',
      competencyStandard: 'Fases de Organización de Eventos SENA.'
    },
    {
      scenario: 'Al diferenciar Simposio, Panel y Mesa Redonda en eventos académicos/empresariales:',
      question: '¿Qué caracteriza específicamente a un Panel de Expertos?',
      options: [
        { id: 'a', text: 'Un grupo de especialistas dialoga e intercambia puntos de vista complementarios o diversos sobre un tema, guiados por un moderador.' },
        { id: 'b', text: 'Un único orador lee un decreto por tres horas sin preguntas.' },
        { id: 'c', text: 'Una exhibición silenciosa de productos en vitrinas.' },
        { id: 'd', text: 'Una asamblea estatutaria de votación financiera.' }
      ],
      correctOptionId: 'a',
      explanation: 'El panel promueve conversación ágil entre expertos bajo conducción de un moderador.',
      competencyStandard: 'Formatos de Eventos Académicos y Empresariales.'
    },
    {
      scenario: 'En el comité organizador de un gran evento corporativo se designan comisiones operativas especializadas.',
      question: '¿Qué comisiones son esenciales en la estructura organizativa de un evento?',
      options: [
        { id: 'a', text: 'Dirección/Coordinación General, Logística y Producción, Comunicaciones/Convocatoria, Protocolo y Finanzas/Contratación.' },
        { id: 'b', text: 'Únicamente decoración floral.' },
        { id: 'c', text: 'Solo vigilancia sin coordinación.' },
        { id: 'd', text: 'Comisión de azar.' }
      ],
      correctOptionId: 'a',
      explanation: 'La división funcional por comités evita vacíos de responsabilidad antes, durante y después del evento.',
      competencyStandard: 'Estructura de Comités Organizadores.'
    },
    {
      scenario: 'Un evento corporativo debe responder al "Objeto Social" y planeación estratégica de la empresa.',
      question: '¿Qué implica alinear el evento con el objeto social?',
      options: [
        { id: 'a', text: 'Que el evento aporte directamente a la misión, relaciones con grupos de interés, reputación o metas comerciales legítimas de la organización.' },
        { id: 'b', text: 'Realizar actividades ajenas o contrarias a la actividad económica y valores corporativos.' },
        { id: 'c', text: 'Gastar utilidades sin justificación estratégica.' },
        { id: 'd', text: 'Excluir a los clientes del sector.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cada evento es una herramienta estratégica de comunicación y relaciones corporativas coherente con la razón de ser empresarial.',
      competencyStandard: 'Relaciones Empresariales y Objeto Social.'
    }
  ]
});

const rap2Diff = makeQuestions('c02_r2', {
  Acomodador: [
    {
      scenario: 'El día del montaje previo, el proveedor de sonido llega con consola análoga cuando el rider técnico del conferencista exigía consola digital y micrófonos de diadema.',
      question: '¿Qué acción práctica inmediata previene un fallo el día del evento?',
      options: [
        { id: 'a', text: 'Exigir reemplazo inmediato conforme al contrato y rider técnico firmado y realizar prueba completa de sonido antes de abrir puertas.' },
        { id: 'b', text: 'Dejar el equipo incorrecto esperando que el conferencista grite.' },
        { id: 'c', text: 'No hacer prueba técnica previa.' },
        { id: 'd', text: 'Culpar al conferencista durante el evento.' }
      ],
      correctOptionId: 'a',
      explanation: 'El montaje con lista de chequeo y pruebas técnicas anticipadas (rider check) permite corregir desviaciones a tiempo.',
      competencyStandard: 'Logística Técnica y Riders de Producción.'
    },
    {
      scenario: 'En un salón con montaje tipo auditorio para 200 personas se observa que las mesas de registro obstruyen la puerta principal de evacuación.',
      question: '¿Qué decisión inmediata exige la seguridad del evento?',
      options: [
        { id: 'a', text: 'Reubicar la zona de registro en un área amplia previa despejando por completo vías y salidas de emergencia señalizadas.' },
        { id: 'b', text: 'Mantener el obstáculo porque se ve más simétrico.' },
        { id: 'c', text: 'Apagar la luz de emergencia.' },
        { id: 'd', text: 'Cerrar con llave las salidas secundarias.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las rutas de evacuación deben permanecer 100% despejadas y señalizadas en todo montaje.',
      competencyStandard: 'Seguridad Industrial y Evacuación en Eventos.'
    },
    {
      scenario: 'Un evento utilizará música ambiental y presentación artística en vivo con ingreso de público en un hotel.',
      question: '¿Qué requisito legal de derechos de autor debe verificarse previamente en Colombia?',
      options: [
        { id: 'a', text: 'Contar con paz y salvo o autorización vigente de derechos de autor y conexos (SAYCO / ACINPRO o gestión equivalente).' },
        { id: 'b', text: 'Reproducir música comercial sin licencia alegando que es evento privado empresarial.' },
        { id: 'c', text: 'No firmar contratos con artistas.' },
        { id: 'd', text: 'Evadir impuestos de espectáculos si aplican.' }
      ],
      correctOptionId: 'a',
      explanation: 'La comunicación pública de obras musicales en eventos requiere autorización previa de titulares o sociedades de gestión colectiva.',
      competencyStandard: 'Normatividad Legal de Eventos (Ley 23/1982).'
    },
    {
      scenario: 'Durante un evento de día completo se detecta que el catering entregó alimentos refrigerados sin cadena de frío adecuada.',
      question: '¿Qué medida sanitaria inmediata protege a los asistentes?',
      options: [
        { id: 'a', text: 'Retirar de inmediato el lote sospechoso de consumo, activar reemplazo seguro con el proveedor y documentar el incumplimiento.' },
        { id: 'b', text: 'Servir los alimentos esperando que nadie se intoxique.' },
        { id: 'c', text: 'Mezclarlos con café caliente para disimular.' },
        { id: 'd', text: 'No reportar el incidente.' }
      ],
      correctOptionId: 'a',
      explanation: 'La inocuidad alimentaria (BPM / Res. 2674 de 2013) es innegociable en eventos con catering.',
      competencyStandard: 'Inocuidad Alimentaria y Catering.'
    },
    {
      scenario: 'Al contratar proveedores externos de montaje eléctrico y trabajo en alturas para tarimas:',
      question: '¿Qué exigencia SST debe verificarse antes de autorizar su ingreso al recinto?',
      options: [
        { id: 'a', text: 'Afiliación vigente a seguridad social (ARL riesgo correspondiente), certificado de trabajo seguro en alturas y EPP completos.' },
        { id: 'b', text: 'Solo pedirles que firmen su nombre en portería.' },
        { id: 'c', text: 'Permitir trabajo en andamios sin arnés ni ARL.' },
        { id: 'd', text: 'Pagar después sin verificar seguridad.' }
      ],
      correctOptionId: 'a',
      explanation: 'El organizador responde solidariamente por verificar requisitos SST de contratistas en montaje.',
      competencyStandard: 'SG-SST en Montaje de Eventos (Decreto 1072).'
    }
  ],
  Divergente: [
    {
      scenario: 'Al escoger el montaje de mesas del salón para un taller colaborativo de 36 gerentes donde trabajarán en subgrupos:',
      question: '¿Qué disposición espacial favorece mayor interacción y diálogo?',
      options: [
        { id: 'a', text: 'Montaje en Cabaret (medias lunas) o Espiga (grupos de 6 mesas redondas orientadas al escenario) en lugar de filas rígidas de auditorio.' },
        { id: 'b', text: 'Montaje tipo Auditorio con sillas atornilladas.' },
        { id: 'c', text: 'Dejar a todos de pie en un pasillo.' },
        { id: 'd', text: 'Mesa imperial gigante donde nadie escucha a los extremos.' }
      ],
      correctOptionId: 'a',
      explanation: 'El montaje tipo Cabaret o Grupos facilita trabajo en equipo sin dar la espalda al expositor principal.',
      competencyStandard: 'Tipos de Montaje de Salones.'
    },
    {
      scenario: 'Un proveedor local pequeño ofrece excelente calidad artesanal pero necesita claridad sobre tiempos de pago y entregas.',
      question: '¿Cómo construir relaciones éticas y confiables con proveedores del evento?',
      options: [
        { id: 'a', text: 'Establecer contratos claros con especificaciones técnicas, cronograma de montaje/desmontaje y fechas ciertas de pago.' },
        { id: 'b', text: 'Cambiar condiciones verbales el día del evento sin pagar adicionales justos.' },
        { id: 'c', text: 'Retener pagos 120 días sin justificación.' },
        { id: 'd', text: 'Pedir entregas sin orden de compra.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los acuerdos transparentes con proveedores garantizan compromiso en momentos críticos de producción.',
      competencyStandard: 'Gestión Ética de Proveedores.'
    },
    {
      scenario: 'El equipo planifica una feria al aire libre en temporada de lluvias.',
      question: '¿Qué enfoque preventivo y de experiencia asegura el bienestar de asistentes y expositores?',
      options: [
        { id: 'a', text: 'Plan B formal con carpas certificadas, drenajes/tarimas elevadas, protección eléctrica impermeable o salón alterno pre-reservado.' },
        { id: 'b', text: 'Confiar únicamente en el pronóstico de hace un mes.' },
        { id: 'c', text: 'Dejar equipos electrónicos expuestos sin cubierta.' },
        { id: 'd', text: 'Cancelar todo cuando ya estén los asistentes mojándose.' }
      ],
      correctOptionId: 'a',
      explanation: 'La gestión de contingencias climáticas protege seguridad eléctrica, activos y experiencia del público.',
      competencyStandard: 'Plan de Contingencias Logísticas.'
    },
    {
      scenario: 'Para reducir filas largas durante el registro matutino de 500 invitados en 30 minutos:',
      question: '¿Qué diseño operativo mejora fluidez desde el ingreso?',
      options: [
        { id: 'a', text: 'Check-in digital con código QR por orden alfabético/categoría en múltiples carriles y entrega ágil de escarapela.' },
        { id: 'b', text: 'Una única persona buscando nombres a mano en hojas impresas.' },
        { id: 'c', text: 'Escribir a mano cada escarapela en la puerta.' },
        { id: 'd', text: 'Dejar entrar sin control ni lista.' }
      ],
      correctOptionId: 'a',
      explanation: 'La primera impresión en el registro define el ánimo del evento; el QR multivía agiliza el flujo.',
      competencyStandard: 'Logística de Recepción y Acreditación.'
    },
    {
      scenario: 'Al evaluar dos locaciones candidatas: una muy económica pero ruidosa y sin parqueadero; otra un 15% más costosa con acústica, accesibilidad y transporte cercano.',
      question: '¿Qué criterio integral debe primar en la selección?',
      options: [
        { id: 'a', text: 'Matriz multicriterio de calidad, acústica, accesibilidad, seguridad y costo total (no solo el menor precio aislado).' },
        { id: 'b', text: 'Elegir siempre la más barata aunque nadie escuche ni pueda parquear.' },
        { id: 'c', text: 'Elegir la más lejana para probar paciencia del invitado.' },
        { id: 'd', text: 'Decidir sin visitar el recinto.' }
      ],
      correctOptionId: 'a',
      explanation: 'La visita técnica de inspección (Site Inspection) evalúa factores integrales de experiencia y seguridad.',
      competencyStandard: 'Selección de Recintos y Site Inspection.'
    }
  ],
  Convergente: [
    {
      scenario: 'Un salón mide 200 m² útiles. Para montaje tipo Escuela (mesas y sillas) se requiere en promedio 1.6 m² por persona, descontando 40 m² para tarima y pasillos.',
      question: '¿Cuál es la capacidad máxima segura de asistentes sentados en ese montaje?',
      options: [
        { id: 'a', text: '100 personas ((200 - 40) / 1.6 = 160 / 1.6).' },
        { id: 'b', text: '125 personas.' },
        { id: 'c', text: '160 personas.' },
        { id: 'd', text: '200 personas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Área neta disponible para público = 200 - 40 = 160 m². 160 / 1.6 m² por persona = 100 asistentes.',
      competencyStandard: 'Cálculo Técnico de Aforos y Espacios.'
    },
    {
      scenario: 'Para el registro de 360 invitados en 30 minutos, cada módulo de escaneo QR procesa en promedio 4 personas por minuto.',
      question: '¿Cuántos módulos (estaciones) de registro se necesitan como mínimo para atender sin congestión?',
      options: [
        { id: 'a', text: '3 módulos (360 / (30 min × 4 personas/min) = 360 / 120).' },
        { id: 'b', text: '1 módulo.' },
        { id: 'c', text: '6 módulos.' },
        { id: 'd', text: '10 módulos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un módulo atiende 4 × 30 = 120 personas en 30 minutos; para 360 se requieren 360 / 120 = 3 estaciones.',
      competencyStandard: 'Dimensionamiento Operativo de Registro.'
    },
    {
      scenario: 'Un contrato de catering fija anticipo del 40% al firmar, 40% tres días antes y 20% contra entrega a satisfacción. Si el contrato vale $9.000.000:',
      question: '¿Cuánto corresponde desembolsar en el primer y último pago respectivamente?',
      options: [
        { id: 'a', text: 'Primer pago $3.600.000 (40%) y pago final $1.800.000 (20%).' },
        { id: 'b', text: 'Primer pago $4.500.000 y final $4.500.000.' },
        { id: 'c', text: 'Primer pago $1.800.000 y final $3.600.000.' },
        { id: 'd', text: 'Pago único anticipado de $9.000.000.' }
      ],
      correctOptionId: 'a',
      explanation: '40% de $9M = $3.6M; 20% de $9M = $1.8M retenido hasta acta de satisfacción.',
      competencyStandard: 'Contratación y Pagos a Proveedores.'
    },
    {
      scenario: 'Si la tarifa de energía eléctrica y planta de respaldo exige conocer la carga: luces 4.000W + sonido 3.500W + pantallas LED 4.500W.',
      question: '¿Cuántos kilovatios (kW) suma la carga técnica requerida más un margen de seguridad del 25%?',
      options: [
        { id: 'a', text: '15 kW (12 kW nominales × 1.25).' },
        { id: 'b', text: '12 kW exactos sin margen.' },
        { id: 'c', text: '9 kW.' },
        { id: 'd', text: '20 kW.' }
      ],
      correctOptionId: 'a',
      explanation: 'Suma nominal = 12.000W = 12 kW. Con 25% margen de seguridad = 12 × 1.25 = 15 kW.',
      competencyStandard: 'Planeación Técnica de Producción.'
    },
    {
      scenario: 'Para un coffee break de 150 asistentes se calculan 2 bocadillos por persona más 10% adicional de reserva.',
      question: '¿Cuántos bocadillos deben contratarse en total?',
      options: [
        { id: 'a', text: '330 bocadillos (300 base + 30 reserva).' },
        { id: 'b', text: '300 bocadillos.' },
        { id: 'c', text: '165 bocadillos.' },
        { id: 'd', text: '360 bocadillos.' }
      ],
      correctOptionId: 'a',
      explanation: '150 × 2 = 300 unidades + 10% (30) = 330 unidades.',
      competencyStandard: 'Cálculo de Catering e Insumos.'
    }
  ],
  Asimilador: [
    {
      scenario: 'En logística de eventos, los distintos montajes de salón determinan la dinámica del encuentro.',
      question: '¿Cuál es la característica del montaje tipo "Espina de Pescado" o "Espiga" frente al montaje en "U"?',
      options: [
        { id: 'a', text: 'Espiga usa mesas rectangulares inclinadas en ángulo hacia el frente para facilitar visibilidad y trabajo grupal; el montaje en U dispone mesas formando herradura abierta para debate directo.' },
        { id: 'b', text: 'Ambos eliminan sillas y mesas.' },
        { id: 'c', text: 'El montaje en U solo sirve para conciertos de rock.' },
        { id: 'd', text: 'Espiga significa sentar al público de espaldas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Elegir montaje (Auditorio, Escuela, U, Imperial, Cabaret, Cóctel, Espiga) depende del aforo y nivel de interacción buscado.',
      competencyStandard: 'Arquitectura y Montajes de Salones.'
    },
    {
      scenario: 'Un "Rider Técnico" es un documento contractual esencial al contratar artistas, ponentes o producción audiovisual.',
      question: '¿Qué especifica el Rider Técnico?',
      options: [
        { id: 'a', text: 'Requerimientos exactos de sonido, iluminación, escenario, energía eléctrica, conectividad, pantallas y camerino necesarios para la presentación.' },
        { id: 'b', text: 'La declaración de renta del organizador.' },
        { id: 'c', text: 'El menú exclusivo de la junta directiva.' },
        { id: 'd', text: 'La lista de invitados VIP únicamente.' }
      ],
      correctOptionId: 'a',
      explanation: 'El rider garantiza compatibilidad técnica antes del montaje evitando fallas en vivo.',
      competencyStandard: 'Producción Técnica y Riders.'
    },
    {
      scenario: 'En seguridad y gestión del riesgo en eventos masivos o corporativos (Ley 1523/2012 y normativa distrital/municipal):',
      question: '¿Qué elementos integra el Plan de Emergencias y Contingencias (PEC) de un evento?',
      options: [
        { id: 'a', text: 'Análisis de riesgos y aforo, brigadas/logística de emergencia, rutas de evacuación, punto de encuentro, atención prehospitalaria (APH) y pólizas.' },
        { id: 'b', text: 'Únicamente diseño de tarjetas de invitación.' },
        { id: 'c', text: 'Lista de canciones de fondo.' },
        { id: 'd', text: 'Solo facturas de publicidad.' }
      ],
      correctOptionId: 'a',
      explanation: 'El PEC coordina prevención, primeros auxilios, control de incendios, evacuación y autoridades competentes.',
      competencyStandard: 'Planes de Emergencia en Eventos.'
    },
    {
      scenario: 'La diferencia entre "Logística de Montaje" y "Desmontaje / Strike" dentro del cronograma maestro:',
      question: '¿Qué controla la lista de chequeo del Desmontaje?',
      options: [
        { id: 'a', text: 'Retiro ordenado de equipos/estructuras, verificación de estado del recinto sin daños (acta de entrega), clasificación de residuos y recuperación de activos propios.' },
        { id: 'b', text: 'La bienvenida a los primeros invitados.' },
        { id: 'c', text: 'El envío de invitaciones por correo.' },
        { id: 'd', text: 'El diseño del logotipo inicial.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un desmontaje planificado evita multas por daños al salón, pérdida de equipos y retrasos de entrega.',
      competencyStandard: 'Logística Integral de Eventos.'
    },
    {
      scenario: 'Al suscribir contratos con hoteles o centros de convenciones suele incluirse la cláusula de "Garantía Mínima (Guarantee)" y "Cutoff Date".',
      question: '¿Qué regulan estas cláusulas?',
      options: [
        { id: 'a', text: 'La fecha límite (Cutoff) para confirmar número definitivo de asistentes/habitaciones y el mínimo facturable garantizado por alimentos o cupos.' },
        { id: 'b', text: 'El color de la corbata del maestro de ceremonias.' },
        { id: 'c', text: 'La prohibición de usar micrófonos.' },
        { id: 'd', text: 'El salario del gerente del hotel.' }
      ],
      correctOptionId: 'a',
      explanation: 'Controlar el Cutoff Date evita pagar platos o cupos no utilizados por falta de confirmación oportuna.',
      competencyStandard: 'Contratación Hotelera y MICE.'
    }
  ]
});

const rap3Diff = makeQuestions('c02_r3', {
  Acomodador: [
    {
      scenario: 'Faltan 10 minutos para iniciar la ceremonia de apertura y el invitado especial de honor acaba de avisar que llegará 25 minutos tarde por tráfico.',
      question: '¿Qué ajuste inmediato aplica el coordinador de protocolo y maestro de ceremonias?',
      options: [
        { id: 'a', text: 'Activar el bloque de protocolo flexible (video institucional / intervención de apertura interna o networking previo) reorganizando el orden sin dejar silencio vacío.' },
        { id: 'b', text: 'Dejar al público mirando un escenario vacío 25 minutos en silencio.' },
        { id: 'c', text: 'Cerrar el evento diciendo que fracasó.' },
        { id: 'd', text: 'Regañar por micrófono al invitado ausente.' }
      ],
      correctOptionId: 'a',
      explanation: 'El guion minuto a minuto debe contar con módulos puente flexibles para sostener ritmo y elegancia ante imprevistos.',
      competencyStandard: 'Ejecución Protocolaria y Manejo de Tiempo.'
    },
    {
      scenario: 'Al colocar las banderas en la mesa principal, deben ir la Bandera de Colombia, la Bandera del Departamento y la Bandera Corporativa de la Empresa.',
      question: 'Según las reglas de precedencia protocolaria vista desde el público (o a la derecha del estrado):',
      options: [
        { id: 'a', text: 'La Bandera Nacional de Colombia ocupa el lugar de máximo honor (centro en número impar o derecha protocolaria - izquierda del espectador), seguida en orden jerárquico por Departamento y Empresa.' },
        { id: 'b', text: 'La Bandera de la empresa siempre va en el centro por encima de la nacional.' },
        { id: 'c', text: 'Se colocan en el piso frente a la mesa.' },
        { id: 'd', text: 'No existe ningún orden jerárquico.' }
      ],
      correctOptionId: 'a',
      explanation: 'La precedencia oficial sitúa siempre los símbolos patrios nacionales en primer lugar de honor.',
      competencyStandard: 'Precedencia de Símbolos y Banderas.'
    },
    {
      scenario: 'Un ponente comienza a extenderse 15 minutos más allá de su tiempo asignado afectando el almuerzo y siguientes charlas.',
      question: '¿Cómo debe manejar el moderador el control del tiempo con cortesía?',
      options: [
        { id: 'a', text: 'Usar señales discretas previamente acordadas (tarjetas 5 min / 1 min / cierre) y retomar cordialmente la palabra agradeciendo su aporte.' },
        { id: 'b', text: 'Apagarle el micrófono abruptamente sin previo aviso.' },
        { id: 'c', text: 'Dejarlo hablar dos horas eliminando a los demás conferencistas.' },
        { id: 'd', text: 'Hacer ruidos molestos desde la primera fila.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los acuerdos previos de tiempo con tarjetas visuales permiten puntualidad sin descortesía.',
      competencyStandard: 'Moderación y Control de Agenda.'
    },
    {
      scenario: 'En el acto protocolario asisten un Ministro/Alcalde, el Gerente General anfitrión y un invitado extranjero.',
      question: '¿Cuál es el error más frecuente que debe evitarse en el saludo vocativo inicial del Maestro de Ceremonias?',
      options: [
        { id: 'a', text: 'Alterar la jerarquía de precedencia o pronunciar mal los nombres y cargos de las autoridades presentes.' },
        { id: 'b', text: 'Verificar previamente pronunciación y presencia confirmada en sala antes de subir al atril.' },
        { id: 'c', text: 'Mantener postura erguida y dicción clara.' },
        { id: 'd', text: 'Agradecer la asistencia del público.' }
      ],
      correctOptionId: 'a',
      explanation: 'Confirmar in-situ la presencia y títulos exactos evita omisiones protocolarias incómodas.',
      competencyStandard: 'Maestro de Ceremonias y Vocativos.'
    },
    {
      scenario: 'Durante un panel en vivo falla el archivo de presentación del ponente en el computador principal.',
      question: '¿Qué respaldo operativo inmediato evita paralizar la sala?',
      options: [
        { id: 'a', text: 'Conmutar inmediatamente al computador espejo (backup) previamente cargado con todas las presentaciones en USB local sin depender solo de internet.' },
        { id: 'b', text: 'Ponerse a descargar el archivo lento frente a 400 personas.' },
        { id: 'c', text: 'Suspender el panel.' },
        { id: 'd', text: 'Pedir al público que imagine las diapositivas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Todo evento profesional opera con backup local offline y equipo espejo sincronizado.',
      competencyStandard: 'Producción Escénica y Backups en Vivo.'
    }
  ],
  Divergente: [
    {
      scenario: 'En una cena empresarial internacional participan ejecutivos con distintas costumbres culturales y alimentarias.',
      question: '¿Qué actitud protocolaria demuestra verdadera inteligencia intercultural?',
      options: [
        { id: 'a', text: 'Investigar previamente costumbres de saludo, horarios, restricciones dietéticas y normas de etiqueta de los invitados.' },
        { id: 'b', text: 'Burlarse de costumbres distintas.' },
        { id: 'c', text: 'Obligar a todos a brindar con alcohol por cortesía.' },
        { id: 'd', text: 'Ignorar tradiciones de saludo de los visitantes.' }
      ],
      correctOptionId: 'a',
      explanation: 'El protocolo moderno combina normas universales con sensibilidad cultural hacia los huéspedes.',
      competencyStandard: 'Protocolo Internacional y Empresarial.'
    },
    {
      scenario: 'Se diseña un espacio de networking dentro de una convención donde muchos asistentes no se conocen entre sí.',
      question: '¿Qué dinámica facilita conexiones de valor sin incomodidad?',
      options: [
        { id: 'a', text: 'Rondas guiadas cortas (speed networking), escarapelas legibles con área/interés y anfitriones conectores.' },
        { id: 'b', text: 'Apagar luces y poner volumen ensordecedor que impide conversar.' },
        { id: 'c', text: 'Dejar mesas cerradas sin rotación.' },
        { id: 'd', text: 'Prohibir el intercambio de tarjetas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Facilitar rompehielos estructurados multiplica el retorno relacional percibido por los asistentes.',
      competencyStandard: 'Facilitación de Networking Empresarial.'
    },
    {
      scenario: 'Al definir el código de vestimenta (Dress Code) en la invitación oficial:',
      question: '¿Por qué es importante indicarlo con precisión?',
      options: [
        { id: 'a', text: 'Evita incomodidad o desajuste del invitado frente al tono formal, business casual o coctel del encuentro.' },
        { id: 'b', text: 'Sirve para discriminar el ingreso arbitrariamente sin aviso.' },
        { id: 'c', text: 'No tiene relevancia en eventos corporativos.' },
        { id: 'd', text: 'Obliga a comprar ropa nueva siempre.' }
      ],
      correctOptionId: 'a',
      explanation: 'Informar el dress code es un acto de consideración y cortesía hacia los asistentes.',
      competencyStandard: 'Etiqueta de Invitaciones y Vestimenta.'
    },
    {
      scenario: 'Una ceremonia incluye firma de convenio interinstitucional con cobertura de prensa.',
      question: '¿Qué detalles cuidan la imagen y puesta en escena?',
      options: [
        { id: 'a', text: 'Backing institucional limpio detrás, carpetas protocolarias iguales, lapiceros corporativos, ubicación ordenada para fotografía oficial y bandera.' },
        { id: 'b', text: 'Cables tirados sobre la mesa y botellas plásticas frente a las cámaras.' },
        { id: 'c', text: 'Firmar sobre una caja de cartón en el pasillo.' },
        { id: 'd', text: 'Impedir visibilidad de fotógrafos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cuidar la estética escénica proyecta solidez institucional en medios y memorias.',
      competencyStandard: 'Puesta en Escena y Protocolo de Firma.'
    },
    {
      scenario: 'El equipo de logística en sitio utiliza radios de comunicación durante todo el evento.',
      question: '¿Qué regla de etiqueta operativa mejora la coordinación en vivo?',
      options: [
        { id: 'a', text: 'Uso obligatorio de audífono/manos libres, mensajes breves por canal asignado y lenguaje discreto lejos del micrófono abierto.' },
        { id: 'b', text: 'Gritar por radio sin auricular al lado del presidente.' },
        { id: 'c', text: 'Hacer chistes por el canal de emergencias.' },
        { id: 'd', text: 'Apagar los radios al iniciar el evento.' }
      ],
      correctOptionId: 'a',
      explanation: 'La comunicación silenciosa de backstage mantiene invisible la complejidad operativa frente al invitado.',
      competencyStandard: 'Coordinación Backstage en Vivo.'
    }
  ],
  Convergente: [
    {
      scenario: 'En una mesa de honor de 5 asientos (número impar), los puestos se numeran según precedencia alternada derecha-izquierda desde el centro.',
      question: 'Si la Presidencia (Puesto 1) va en el centro, ¿dónde se ubica el Puesto 2 (segundo en jerarquía)?',
      options: [
        { id: 'a', text: 'Inmediatamente a la derecha del Puesto 1 (que corresponde a la izquierda vista desde el público).' },
        { id: 'b', text: 'En el extremo más alejado del lado izquierdo.' },
        { id: 'c', text: 'En la segunda fila del público.' },
        { id: 'd', text: 'En cualquier asiento al azar.' }
      ],
      correctOptionId: 'a',
      explanation: 'La regla universal de precedencia alterna desde el centro: 1 Centro, 2 a su derecha, 3 a su izquierda, 4 derecha del 2, 5 izquierda del 3.',
      competencyStandard: 'Precedencia en Mesas Directivas (Ley de la Derecha).'
    },
    {
      scenario: 'Un guion minuto a minuto (Run of Show) programa apertura a las 08:30, himnos 08:35, palabras de bienvenida 08:42, conferencia magistral 08:55 (45 min) y receso.',
      question: '¿A qué hora exacta inicia el receso según el guion?',
      options: [
        { id: 'a', text: '09:40 a.m. (08:55 + 45 minutos).' },
        { id: 'b', text: '09:25 a.m.' },
        { id: 'c', text: '09:55 a.m.' },
        { id: 'd', text: '10:00 a.m.' }
      ],
      correctOptionId: 'a',
      explanation: '08:55 + 45 minutos = 09:40 a.m.',
      competencyStandard: 'Control de Guion Minuto a Minuto.'
    },
    {
      scenario: 'En un banquete formal de etiqueta occidental, un comensal encuentra tres copas encima de los cubiertos.',
      question: '¿Qué orden correcto tienen las copas de izquierda a derecha o cuál es su uso básico?',
      options: [
        { id: 'a', text: 'Copa de Agua (la más grande, izquierda), Copa de Vino Tinto (centro) y Copa de Vino Blanco o Champaña (derecha/fondo).' },
        { id: 'b', text: 'Todas sirven únicamente para café caliente.' },
        { id: 'c', text: 'Se usan de afuera hacia adentro indistintamente para sopa.' },
        { id: 'd', text: 'Deben colocarse debajo de la silla.' }
      ],
      correctOptionId: 'a',
      explanation: 'En montaje formal de mesa, los cubiertos se usan de afuera hacia adentro y las copas siguen el orden agua, tinto, blanco/espumoso.',
      competencyStandard: 'Etiqueta de Mesa y Banquetes.'
    },
    {
      scenario: 'De 180 invitados confirmados, llegaron 162 al registro en puerta.',
      question: '¿Cuál fue el porcentaje real de asistencia (Show-up Rate)?',
      options: [
        { id: 'a', text: '90% (162 / 180 × 100).' },
        { id: 'b', text: '80%.' },
        { id: 'c', text: '10%.' },
        { id: 'd', text: '95%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Tasa de asistencia efectiva = (162 / 180) × 100 = 90%.',
      competencyStandard: 'Métricas de Ejecución en Sitio.'
    },
    {
      scenario: 'El protocolo de discursos en una ceremonia sigue la regla de jerarquía inversa o directa según el tipo de acto.',
      question: 'En ceremonias oficiales con máxima autoridad presente (ej. Alcalde o Presidente de Junta), ¿en qué momento interviene normalmente la máxima autoridad?',
      options: [
        { id: 'a', text: 'Al cierre del bloque de intervenciones (orden ascendente de jerarquía, culminando con la autoridad de mayor rango).' },
        { id: 'b', text: 'Siempre interrumpiendo a mitad de los demás.' },
        { id: 'c', text: 'Solo después de que se haya ido el público.' },
        { id: 'd', text: 'Nunca toma la palabra.' }
      ],
      correctOptionId: 'a',
      explanation: 'En actos solemnes, los discursos suelen ir en orden ascendente cerrando con la máxima autoridad; la bienvenida la abre el anfitrión.',
      competencyStandard: 'Orden de Intervenciones Protocolarias.'
    }
  ],
  Asimilador: [
    {
      scenario: 'En protocolo oficial y empresarial se aplican tres principios fundamentales de ordenamiento.',
      question: '¿Qué significan Precedencia, Anfitrionía y Cortesía?',
      options: [
        { id: 'a', text: 'Precedencia asigna lugar jerárquico de honor; Anfitrionía define deberes de acogida del organizador (incluso cediendo su lugar al huésped de honor); Cortesía rige trato deferente.' },
        { id: 'b', text: 'Son sinónimos de facturación electrónica.' },
        { id: 'c', text: 'Precedencia significa llegar primero a la fila sin importar cargo.' },
        { id: 'd', text: 'Anfitrionía implica ignorar a los invitados.' }
      ],
      correctOptionId: 'a',
      explanation: 'Estos pilares estructuran la ubicación en mesas, vocativos, banderas y orden de discursos.',
      competencyStandard: 'Fundamentos de Protocolo y Ceremonial.'
    },
    {
      scenario: 'El "Guion Técnico" y el "Guion Protocolario (Minuto a Minuto)" cumplen roles complementarios en vivo.',
      question: '¿Qué información agrega el Guion Técnico (Cue Sheet)?',
      options: [
        { id: 'a', text: 'Señales exactas de audio, video, luces, micrófonos, diapositivas y entradas escénicas coordinadas por el productor con el maestro de ceremonias.' },
        { id: 'b', text: 'Únicamente la biografía extensa de los socios.' },
        { id: 'c', text: 'Las facturas de papelería.' },
        { id: 'd', text: 'Los aportes a seguridad social.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Cue Sheet sincroniza cabina audiovisual, escenario y logística segundo a segundo.',
      competencyStandard: 'Producción y Guion Escénico.'
    },
    {
      scenario: 'La regla de la "Derecha" y el "Centro Métrico" en protocolo establece cómo ubicar autoridades en estrados.',
      question: '¿Cómo se define la "Derecha Protocolaria" en un presídium?',
      options: [
        { id: 'a', text: 'Es el lado derecho físico de quien preside el acto mirando hacia el público (corresponde a la izquierda visual del espectador).' },
        { id: 'b', text: 'Es el lado derecho mirando desde la última fila del público.' },
        { id: 'c', text: 'Es la esquina trasera del escenario.' },
        { id: 'd', text: 'Depende únicamente de la hora del día.' }
      ],
      correctOptionId: 'a',
      explanation: 'La derecha del presidente/anfitrión sobre el estrado determina la segunda posición de honor.',
      competencyStandard: 'Reglas de Precedencia Escénica.'
    },
    {
      scenario: 'Al redactar tarjetas o invitaciones oficiales para autoridades y directivos:',
      question: '¿Qué datos esenciales debe contener toda invitación formal (GTC 185 / Etiqueta)?',
      options: [
        { id: 'a', text: 'Anfitrión, motivo del evento, fecha, hora exacta, dirección/enlace, código de vestimenta y solicitud de confirmación (RSVP) con fecha límite.' },
        { id: 'b', text: 'Únicamente una imagen sin dirección ni fecha.' },
        { id: 'c', text: 'Solo el número de cuenta bancaria del proveedor.' },
        { id: 'd', text: 'Omitir el nombre de quien invita.' }
      ],
      correctOptionId: 'a',
      explanation: 'La sigla RSVP (Répondez S\'il Vous Plaît) garantiza confirmación oportuna para controlar aforo y catering.',
      competencyStandard: 'Etiqueta de Invitaciones Corporativas.'
    },
    {
      scenario: 'En etiqueta ejecutiva de mesa (continental o americana), el lenguaje silencioso de los cubiertos comunica al mesero si se terminó el plato.',
      question: '¿Cómo se colocan los cubiertos al terminar definitivamente el plato?',
      options: [
        { id: 'a', text: 'Paralelos juntos sobre el plato (en posición de las 4:20 o las 6:30 del reloj), nunca apoyados en el mantel.' },
        { id: 'b', text: 'Cruzados en X o en V abierta.' },
        { id: 'c', text: 'Fuera del plato encima del mantel.' },
        { id: 'd', text: 'Guardados en la servilleta.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los cubiertos en paralelo indican fin del servicio; en V invertida indican pausa mientras el comensal conversa.',
      competencyStandard: 'Etiqueta de Mesa Ejecutiva.'
    }
  ]
});

const rap4Diff = makeQuestions('c02_r4', {
  Acomodador: [
    {
      scenario: 'Termina la jornada del congreso y los asistentes están saliendo por el pasillo principal.',
      question: '¿Qué acción práctica inmediata multiplica la tasa de respuesta de la encuesta de satisfacción?',
      options: [
        { id: 'a', text: 'Proyectar código QR en pantalla de cierre y enviar enlace breve por WhatsApp/correo al instante ligando la descarga de certificado o memorias.' },
        { id: 'b', text: 'Enviar una encuesta de 40 preguntas tres semanas después.' },
        { id: 'c', text: 'No medir satisfacción.' },
        { id: 'd', text: 'Exigir llenar hojas en papel sin lápices.' }
      ],
      correctOptionId: 'a',
      explanation: 'Capturar retroalimentación inmediata en caliente garantiza respuestas frescas y alta participación.',
      competencyStandard: 'Evaluación Inmediata Post-Evento.'
    },
    {
      scenario: 'Durante el desmontaje, el hotel reporta una mancha permanente en la alfombra cerca de la estación de café.',
      question: '¿Cómo debe proceder el coordinador de logística antes de abandonar el recinto?',
      options: [
        { id: 'a', text: 'Inspeccionar conjuntamente con el hotel, verificar si ocurrió durante el evento (registro fotográfico previo/posterior), firmar acta objetiva y activar póliza/acuerdo.' },
        { id: 'b', text: 'Salir corriendo sin entregar el salón.' },
        { id: 'c', text: 'Negarse a hablar con administración del recinto.' },
        { id: 'd', text: 'Pagar en efectivo sin recibo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El acta de entrega de recinto comparada con el inventario previo protege legal y financieramente a la empresa.',
      competencyStandard: 'Cierre Logístico y Entrega de Recintos.'
    },
    {
      scenario: 'Al día siguiente de una rueda de negocios, los expositores aún no reciben la base de contactos de los visitantes de su stand.',
      question: '¿Qué gestión post-evento inmediata maximiza el impacto comercial?',
      options: [
        { id: 'a', text: 'Enviar en menos de 48h reporte de leads autorizados (Habeas Data), memorias del evento, galería fotográfica y agradecimientos personalizados.' },
        { id: 'b', text: 'Archivar las listas por tres meses.' },
        { id: 'c', text: 'Publicar teléfonos sin autorización.' },
        { id: 'd', text: 'Dar por terminado el evento sin seguimiento.' }
      ],
      correctOptionId: 'a',
      explanation: 'El post-evento oportuno convierte la experiencia relacional en oportunidades reales de negocio.',
      competencyStandard: 'Seguimiento Comercial Post-Evento.'
    },
    {
      scenario: 'El equipo contable detecta dos facturas pendientes de proveedores de sonido sin acta de recibido a satisfacción.',
      question: '¿Qué procedimiento de cierre administrativo corresponde?',
      options: [
        { id: 'a', text: 'Verificar cumplimiento contractual contra listas de chequeo en sitio, emitir acta de conformidad (o descuento por incumplimiento) y conciliar presupuesto ejecutado.' },
        { id: 'b', text: 'Pagar sin verificar si prestaron el servicio completo.' },
        { id: 'c', text: 'Destruir el presupuesto inicial.' },
        { id: 'd', text: 'Desconocer contratos firmados.' }
      ],
      correctOptionId: 'a',
      explanation: 'El cierre financiero compara presupuesto planeado vs ejecutado y valida entregables reales antes del pago final.',
      competencyStandard: 'Liquidación y Cierre Presupuestal de Eventos.'
    },
    {
      scenario: 'Para evitar generar toneladas de plástico de un solo uso y papel desperdiciado en el próximo foro anual:',
      question: '¿Qué acciones prácticas de sostenibilidad inmediata pueden aplicarse?',
      options: [
        { id: 'a', text: 'Programación y memorias digitales (QR/App), estaciones de hidratación sin botellas desechables, escarapelas reciclables y separación de residuos.' },
        { id: 'b', text: 'Imprimir 1.000 carpetas de 200 hojas que nadie lee.' },
        { id: 'c', text: 'Entregar triple bolsa plástica a cada visitante.' },
        { id: 'd', text: 'Usar icopor desechable en todo el catering.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las prácticas de eventos sostenibles (ISO 20121) reducen huella ambiental y suelen ahorrar costos de impresión.',
      competencyStandard: 'Sostenibilidad en Eventos (ISO 20121).'
    }
  ],
  Divergente: [
    {
      scenario: 'Al evaluar el éxito de un evento de relaciones corporativas, un directivo solo mira si sobró dinero del presupuesto.',
      question: '¿Qué visión más amplia demuestra el verdadero valor del evento?',
      options: [
        { id: 'a', text: 'Evaluar satisfacción (CSAT/NPS), calidad de contactos generados, cobertura mediática, alianzas logradas y retorno comercial (ROI/ROO).' },
        { id: 'b', text: 'Gastar cero pesos aunque no asista ningún cliente.' },
        { id: 'c', text: 'Medir únicamente cuántos bombillos había en el salón.' },
        { id: 'd', text: 'Ignorar la percepción de los asistentes.' }
      ],
      correctOptionId: 'a',
      explanation: 'El retorno del evento combina ROI financiero y ROO (Return on Objectives) cualitativo y relacional.',
      competencyStandard: 'Evaluación Integral ROI y ROO en Eventos.'
    },
    {
      scenario: 'Para capitalizar el aprendizaje del comité organizador tras cerrar una feria compleja:',
      question: '¿Qué práctica fortalece la memoria institucional?',
      options: [
        { id: 'a', text: 'Realizar reunión participativa de lecciones aprendidas documentando aciertos, fallas, proveedores recomendados y archivo fotográfico/memorias.' },
        { id: 'b', text: 'Buscar culpables individuales para sancionarlos.' },
        { id: 'c', text: 'Borrar toda la carpeta del proyecto al terminar.' },
        { id: 'd', text: 'No documentar proveedores confiables.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Informe Final y lecciones aprendidas aceleran la curva de mejora para futuras ediciones.',
      competencyStandard: 'Informe Final y Memoria Corporativa.'
    },
    {
      scenario: 'Los organizadores quieren medir también el impacto social positivo del evento en la comunidad anfitriona.',
      question: '¿Qué iniciativa genera valor compartido real?',
      options: [
        { id: 'a', text: 'Contratar catering o logística con proveedores locales/emprendedores y donar excedentes aptos de alimentos o materiales reutilizables a fundaciones.' },
        { id: 'b', text: 'Dejar las calles alrededor bloqueadas de basura.' },
        { id: 'c', text: 'Botar alimentos sobrantes en buen estado.' },
        { id: 'd', text: 'Excluir comercio local.' }
      ],
      correctOptionId: 'a',
      explanation: 'La sostenibilidad social articula economía local y aprovechamiento responsable de recursos.',
      competencyStandard: 'Responsabilidad Social en Eventos.'
    },
    {
      scenario: 'Tras un seminario académico empresarial, los participantes solicitan seguir conectados con los ponentes.',
      question: '¿Cómo extender la vida útil del evento después de la clausura?',
      options: [
        { id: 'a', text: 'Publicar memorias digitales, resúmenes en video y comunidad de seguimiento manteniendo el diálogo abierto.' },
        { id: 'b', text: 'Negar las presentaciones y desaparecer hasta el año siguiente.' },
        { id: 'c', text: 'Bloquear el contacto con los asistentes.' },
        { id: 'd', text: 'Cobrar nuevamente por enviar un correo de gracias.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los contenidos post-evento prolongan posicionamiento de marca y nutrición de relaciones.',
      competencyStandard: 'Extensión Digital Post-Evento.'
    },
    {
      scenario: 'En el informe final al patrocinador principal se busca fidelizarlo para la próxima edición.',
      question: '¿Qué entrega pos-evento convence mejor al patrocinador?',
      options: [
        { id: 'a', text: 'Dossier personalizado con cifras de asistencia, impresiones de marca, tráfico a su stand, encuestas y fotos de su participación.' },
        { id: 'b', text: 'Un mensaje corto diciendo "todo salió bien".' },
        { id: 'c', text: 'Solo la cuenta de cobro.' },
        { id: 'd', text: 'Cifras infladas sin soporte.' }
      ],
      correctOptionId: 'a',
      explanation: 'Demostrar retorno tangible al patrocinador asegura renovaciones y crecimiento de alianzas.',
      competencyStandard: 'Reportes a Patrocinadores y Stakeholders.'
    }
  ],
  Convergente: [
    {
      scenario: 'Un evento comercial tuvo costo total de $20.000.000 y generó negocios cerrados con margen neto atribuible de $50.000.000.',
      question: '¿Cuál fue el ROI (Retorno sobre la Inversión) del evento?',
      options: [
        { id: 'a', text: '150% ((($50.000.000 - $20.000.000) / $20.000.000) × 100).' },
        { id: 'b', text: '250%.' },
        { id: 'c', text: '40%.' },
        { id: 'd', text: '60%.' }
      ],
      correctOptionId: 'a',
      explanation: 'ROI = (Utilidad neta generada $50M - Inversión $20M) / $20M × 100 = 30M / 20M = 150%.',
      competencyStandard: 'Cálculo de ROI de Eventos.'
    },
    {
      scenario: 'El presupuesto aprobado fue $30.000.000 y el costo real ejecutado al cierre cerró en $28.200.000.',
      question: '¿Cuál fue la desviación presupuestal porcentual y cómo se interpreta?',
      options: [
        { id: 'a', text: 'Ahorro favorable del 6.0% ($1.800.000 por debajo del presupuesto).' },
        { id: 'b', text: 'Sobrecosto del 6.0%.' },
        { id: 'c', text: 'Ahorro del 18.0%.' },
        { id: 'd', text: 'Ejecución del 106%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Variación = ($28.2M - $30M) / $30M = -6.0% (ahorro presupuestal manteniendo alcance).',
      competencyStandard: 'Control de Ejecución Presupuestal.'
    },
    {
      scenario: 'De 250 asistentes al evento, 200 diligenciaron la encuesta de satisfacción; 180 calificaron el evento como Excelente o Bueno (4-5/5).',
      question: '¿Cuál fue la tasa de respuesta de la encuesta y el índice de satisfacción global?',
      options: [
        { id: 'a', text: 'Tasa de respuesta 80% (200/250) y Satisfacción 90% (180/200).' },
        { id: 'b', text: 'Tasa de respuesta 72% y Satisfacción 80%.' },
        { id: 'c', text: 'Tasa de respuesta 90% y Satisfacción 72%.' },
        { id: 'd', text: 'Tasa de respuesta 50% y Satisfacción 95%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Respuesta = 200/250 = 80%; Satisfacción sobre encuestados = 180/200 = 90%.',
      competencyStandard: 'Indicadores de Evaluación Post-Evento.'
    },
    {
      scenario: 'En un congreso se recogieron 400 kg de residuos: 280 kg fueron separados correctamente para reciclaje/compostaje y 120 kg fueron a relleno.',
      question: '¿Cuál es el porcentaje de aprovechamiento/desvío de residuos del evento?',
      options: [
        { id: 'a', text: '70% de aprovechamiento (280 / 400 × 100).' },
        { id: 'b', text: '30%.' },
        { id: 'c', text: '42.8%.' },
        { id: 'd', text: '85%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Aprovechamiento ambiental = (280 / 400) × 100 = 70%.',
      competencyStandard: 'Métricas Ambientales ISO 20121.'
    },
    {
      scenario: 'Si una empresa invirtió $16.000.000 en una feria donde captó 80 leads B2B calificados:',
      question: '¿Cuál fue el Costo por Lead (CPL) generado en el evento?',
      options: [
        { id: 'a', text: '$200.000 por lead calificado ($16.000.000 / 80).' },
        { id: 'b', text: '$160.000.' },
        { id: 'c', text: '$500.000.' },
        { id: 'd', text: '$80.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'CPL = Inversión total ($16M) / Leads calificados (80) = $200.000.',
      competencyStandard: 'Métricas Comerciales de Eventos.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La norma internacional ISO 20121 establece requisitos para los sistemas de gestión de la sostenibilidad de eventos.',
      question: '¿Qué dimensiones equilibra la norma ISO 20121 bajo el ciclo PHVA?',
      options: [
        { id: 'a', text: 'Sostenibilidad económica, ambiental y social a lo largo de todo el ciclo de vida del evento (proveedores, montaje, operación y cierre).' },
        { id: 'b', text: 'Únicamente la compra de flores ornamentales.' },
        { id: 'c', text: 'Solo auditoría de nómina.' },
        { id: 'd', text: 'Exclusivamente eventos deportivos olímpicos.' }
      ],
      correctOptionId: 'a',
      explanation: 'ISO 20121 aplica a cualquier tipo de evento aplicando la triple cuenta de resultados y mejora continua.',
      competencyStandard: 'NTC-ISO 20121 Gestión de Eventos Sostenibles.'
    },
    {
      scenario: 'Al evaluar resultados en la fase Post-evento se distinguen el ROI (Return on Investment) y el ROO (Return on Objectives).',
      question: '¿Cuál es la diferencia teórica entre ambos?',
      options: [
        { id: 'a', text: 'El ROI mide rendimiento financiero monetario neto; el ROO evalúa logros estratégicos no monetarios inmediatos (reputación, alianzas, posicionamiento, clima).' },
        { id: 'b', text: 'Son siglas exactamente idénticas.' },
        { id: 'c', text: 'El ROO prohíbe tener metas.' },
        { id: 'd', text: 'El ROI solo mide temperatura ambiental.' }
      ],
      correctOptionId: 'a',
      explanation: 'Muchos eventos institucionales o de relaciones públicas buscan objetivos cualitativos y relacionales medidos mediante ROO.',
      competencyStandard: 'Evaluación ROI vs ROO en Eventos.'
    },
    {
      scenario: 'El Informe Final Post-Evento constituye el cierre formal ante la alta dirección.',
      question: '¿Qué secciones indispensables debe estructurar este informe ejecutivo?',
      options: [
        { id: 'a', text: 'Cumplimiento de objetivos, indicadores de asistencia/satisfacción/ROI, liquidación presupuestal comparativa, evaluación de proveedores, evidencias y lecciones aprendidas.' },
        { id: 'b', text: 'Solo una foto grupal sin datos.' },
        { id: 'c', text: 'Únicamente facturas sueltas sin consolidar.' },
        { id: 'd', text: 'Opiniones sin encuestas ni cifras.' }
      ],
      correctOptionId: 'a',
      explanation: 'El informe ejecutivo integra rendición de cuentas financiera, operativa y estratégica.',
      competencyStandard: 'Informe Ejecutivo Post-Evento SENA.'
    },
    {
      scenario: 'El archivo documental y memoria corporativa de un evento requiere conservación organizada según tablas de retención (TRD).',
      question: '¿Qué documentos hacen parte del expediente maestro del evento?',
      options: [
        { id: 'a', text: 'Briefing, contratos y pólizas, permisos/Sayco, guiones, listas de asistencia autorizadas, soportes contables, resultados de evaluación e informe final.' },
        { id: 'b', text: 'Solo servilletas usadas.' },
        { id: 'c', text: 'Únicamente el borrador inicial descartado.' },
        { id: 'd', text: 'Solo invitaciones sobrantes.' }
      ],
      correctOptionId: 'a',
      explanation: 'Conservar el expediente completo facilita auditorías, replicabilidad y defensa contractual.',
      competencyStandard: 'Gestión Documental de Eventos.'
    },
    {
      scenario: 'Al cierre del ciclo PHVA en organización de eventos:',
      question: '¿Cómo retroalimenta la evaluación Post-evento al siguiente Pre-evento?',
      options: [
        { id: 'a', text: 'Convierte las desviaciones de presupuesto, tiempos y calificación de proveedores en criterios ajustados para planear la siguiente edición con menor riesgo.' },
        { id: 'b', text: 'No tiene relación con futuros eventos.' },
        { id: 'c', text: 'Sirve únicamente para repetir los mismos errores.' },
        { id: 'd', text: 'Obliga a cambiar de objeto social.' }
      ],
      correctOptionId: 'a',
      explanation: 'El aprendizaje institucional continuo eleva la madurez y eficiencia en cada evento organizacional.',
      competencyStandard: 'Ciclo PHVA en Gestión de Eventos.'
    }
  ]
});

export const COMP_210601002: CompetencyDefinition = {
  id: '210601002',
  code: '210601002',
  name: 'ORGANIZAR EVENTOS QUE PROMUEVAN LAS RELACIONES EMPRESARIALES, TENIENDO EN CUENTA EL OBJETO SOCIAL DE LA EMPRESA',
  shortName: 'Organización de Eventos',
  area: 'Relaciones Empresariales y Eventos (MICE)',
  description: 'Planeación y presupuestación de eventos MICE, logística técnica y gestión de seguridad/proveedores, protocolo y precedencia en sitio, y evaluación ROI/ROO con sostenibilidad ISO 20121.',
  program: 'Tecnólogo en Gestión Empresarial',
  programCode: '621201',
  level: 'Tecnólogo',
  institution: 'SERVICIO NACIONAL DE APRENDIZAJE - SENA',
  totalHours: 160,
  passingScorePercentage: 70,
  normativeStandards: ['Industria MICE (Pre/Durante/Post)', 'Protocolo y Precedencia Empresarial', 'ISO 20121 Eventos Sostenibles', 'Ley 1581/2012 y Derechos de Autor'],
  raps: [
    {
      id: 'rap1',
      code: 'RAP 01',
      shortName: 'Planeación y Presupuesto',
      title: 'RAP 1: Planeación Estratégica y Presupuesto de Eventos',
      learningOutcome: 'Formular el briefing, tipología MICE, estructura de comités, cronograma y presupuesto con punto de equilibrio acorde al objeto social empresarial.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Briefing, Tipología MICE, Fases Pre/Evento/Post, Comités, Punto de Equilibrio, Contingencia 10% y Gestión de Patrocinios.',
      topics: [
        {
          id: 'c02_t1_1',
          title: '1. Tipología MICE, Briefing y Comités',
          subtitle: 'Alineación del evento con el objeto social',
          keyConcept: 'Todo evento empresarial nace de un objetivo estratégico claro (Briefing), estructurado en tres fases (Pre-evento, Evento, Post-evento) y comités funcionales.',
          content: [
            'MICE: Meetings, Incentives, Conferences y Exhibitions; más formatos académicos (Panel, Simposio, Foro).',
            'Modalidades: Presencial, Virtual e Híbrido para maximizar alcance y relación con stakeholders.'
          ],
          normativeReference: 'Planeación de Eventos Empresariales SENA.'
        },
        {
          id: 'c02_t1_2',
          title: '2. Presupuesto, Punto de Equilibrio y Contingencias',
          subtitle: 'Viabilidad financiera y control de asistencia',
          keyConcept: 'El presupuesto discrimina costos fijos y variables por participante, incluye 10% de imprevistos y modela tasa de inasistencia (No-Show).',
          content: [
            'Punto de Equilibrio = Costos Fijos / (Tarifa - Costo Variable por asistente).',
            'Ley 1581/2012: Toda inscripción requiere autorización explícita de tratamiento de datos e imagen.'
          ],
          normativeReference: 'Gestión Financiera de Eventos.'
        }
      ],
      questions: rap1Diff.Convergente,
      differentiatedQuestions: rap1Diff,
      simulator: {
        title: 'Simulador de Planeación MICE y Estructura de Eventos',
        subtitle: 'Clasifique cada decisión organizativa en su fase o frente correcto',
        instruction: 'Asigne cada tarea del organizador a Conceptualización y Briefing, Presupuesto y Finanzas o Convocatoria y Patrocinios:',
        categories: [
          { id: 'briefing', label: 'Briefing y Conceptualización', shortLabel: 'Briefing/Concepto', description: 'Objetivo, formato MICE, comités, agenda y lugar', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'finanzas', label: 'Presupuesto y Equilibrio', shortLabel: 'Presupuesto', description: 'Cotizaciones, costos fijos/variables, contingencia 10% y balance', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'convocatoria', label: 'Convocatoria y Patrocinios', shortLabel: 'Convocatoria', description: 'Inscripciones, Habeas Data, control No-Show y alianzas', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Definir objetivo comercial B2B, público objetivo, formato híbrido y comités responsables.', category: 'briefing', feedback: '¡Correcto! Estructura medular del Briefing y diseño conceptual.' },
          { id: '2', prompt: 'Calcular que con $12M fijos y margen $120k/persona se requieren 100 pagos para equilibrio.', category: 'finanzas', feedback: '¡Exacto! Análisis financiero de punto de equilibrio en Pre-evento.' },
          { id: '3', prompt: 'Incluir cláusula Ley 1581 de datos/imagen en el formulario QR y proyectar 30% de No-Show.', category: 'convocatoria', feedback: '¡Muy bien! Protege el registro legal y optimiza ocupación del aforo.' },
          { id: '4', prompt: 'Sumar reserva del 10% para imprevistos y comparar tres cotizaciones antes de contratar.', category: 'finanzas', feedback: '¡Correcto! Práctica sana de control presupuestal.' },
          { id: '5', prompt: 'Acordar stand y presencia de marca para patrocinadores sin invadir las charlas técnicas.', category: 'convocatoria', feedback: '¡Exacto! Gestión equilibrada de alianzas y patrocinios.' },
          { id: '6', prompt: 'Diseñar agenda con pausas activas, accesibilidad universal y zonas de networking.', category: 'briefing', feedback: '¡Correcto! Cuida coherencia con el objeto social y experiencia humana.' }
        ]
      }
    },
    {
      id: 'rap2',
      code: 'RAP 02',
      shortName: 'Logística, Proveedores y SST',
      title: 'RAP 2: Logística, Contratación, Montaje y Seguridad',
      learningOutcome: 'Coordinar selección de recintos, montajes espaciales, riders técnicos, contratos (Cutoff/Garantía), derechos de autor y planes de emergencia/SG-SST.',
      durationHours: 40,
      accentColor: '#007832',
      evaluationKeyContent: 'Tipos de Montaje (Auditorio, Escuela, U, Cabaret, Espiga), Rider Técnico, Cálculo de Aforo, Cutoff Date, Sayco/Acinpro, BPM Catering y PEC/SG-SST.',
      topics: [
        {
          id: 'c02_t2_1',
          title: '1. Selección de Recinto, Montajes y Rider Técnico',
          subtitle: 'Aforos seguros, acústica y producción audiovisual',
          keyConcept: 'Cada formato exige un montaje específico (Auditorio, Escuela, U, Cabaret, Espiga) validado mediante Site Inspection y Rider Técnico.',
          content: [
            'Aforo Seguro: Descontar áreas de tarima/pasillos y respetar salidas de emergencia siempre despejadas.',
            'Contratación: Cláusulas Cutoff Date y garantía mínima; pagos escalonados contra conformidad.'
          ],
          normativeReference: 'Logística de Producción MICE.'
        },
        {
          id: 'c02_t2_2',
          title: '2. Permisos Legales, Inocuidad y Seguridad (SG-SST)',
          subtitle: 'Cumplimiento normativo y plan de emergencias',
          keyConcept: 'El organizador verifica ARL/alturas de contratistas, derechos de autor musicales, cadena de frío en catering y Plan de Emergencias (PEC).',
          content: [
            'Derechos de Autor: Autorización previa SAYCO/ACINPRO cuando haya música pública.',
            'SG-SST y Emergencias: Brigadistas, APH, carga eléctrica dimensionada y plan B climático.'
          ],
          normativeReference: 'Decreto 1072/2015, Ley 1523/2012 y Res. 2674/2013.'
        }
      ],
      questions: rap2Diff.Convergente,
      differentiatedQuestions: rap2Diff,
      simulator: {
        title: 'Simulador de Logística, Montajes y Seguridad en Eventos',
        subtitle: 'Clasifique cada requerimiento en el frente logístico correcto',
        instruction: 'Asigne cada acción a Espacios y Montaje, Producción Técnica y Proveedores o Seguridad, Legal e Inocuidad:',
        categories: [
          { id: 'montaje', label: 'Espacios y Montajes', shortLabel: 'Espacios/Aforo', description: 'Site inspection, aforos m², Cabaret/U/Auditorio y check-in QR', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'tecnica', label: 'Producción y Proveedores', shortLabel: 'Técnica/Contratos', description: 'Rider técnico, carga kW, contratos, Cutoff y pruebas previas', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'seguridad', label: 'Seguridad, Legal e Inocuidad', shortLabel: 'SST/Legal/BPM', description: 'Rutas evacuación, ARL alturas, Sayco/Acinpro y cadena de frío', colorClass: 'bg-rose-50 border-rose-300 text-rose-900' }
        ],
        items: [
          { id: '1', prompt: 'Calcular cupo máximo de 100 sillas en montaje Escuela descontando tarima y pasillos.', category: 'montaje', feedback: '¡Correcto! Dimensionamiento técnico seguro de espacio.' },
          { id: '2', prompt: 'Validar Rider Técnico de audio, planta eléctrica de 15 kW y pruebas de sonido previas.', category: 'tecnica', feedback: '¡Exacto! Asegura respaldo técnico sin fallas en vivo.' },
          { id: '3', prompt: 'Exigir afiliación ARL, EPP y certificado de alturas a montajistas antes de armar tarima.', category: 'seguridad', feedback: '¡Muy bien! Cumplimiento estricto del SG-SST con contratistas.' },
          { id: '4', prompt: 'Elegir montaje en Cabaret/Espiga para facilitar trabajo en subgrupos durante taller gerencial.', category: 'montaje', feedback: '¡Correcto! Adapta la disposición espacial al propósito colaborativo.' },
          { id: '5', prompt: 'Gestionar licencia SAYCO/ACINPRO para música en vivo y verificar cadena de frío del catering.', category: 'seguridad', feedback: '¡Exacto! Cumple propiedad intelectual y normativa sanitaria.' },
          { id: '6', prompt: 'Controlar Cutoff Date hotelero y retener 20% de pago contra acta de entrega satisfactoria.', category: 'tecnica', feedback: '¡Correcto! Gobernanza contractual sobre proveedores.' }
        ]
      }
    },
    {
      id: 'rap3',
      code: 'RAP 03',
      shortName: 'Protocolo, Precedencia y Sitio',
      title: 'RAP 3: Protocolo Empresarial, Precedencia y Ejecución en Sitio',
      learningOutcome: 'Dirigir la ejecución en sitio aplicando reglas de precedencia, ceremonial de banderas y mesas, guion minuto a minuto y etiqueta ejecutiva.',
      durationHours: 40,
      accentColor: '#00324D',
      evaluationKeyContent: 'Precedencia (Derecha Protocolaria y Centro Métrico), Banderas, Maestro de Ceremonias, Cue Sheet, Backup Local, Dress Code y Etiqueta de Mesa.',
      topics: [
        {
          id: 'c02_t3_1',
          title: '1. Precedencia, Banderas y Etiqueta Corporativa',
          subtitle: 'Jerarquía de honor, anfitrionía y ceremonial',
          keyConcept: 'La precedencia ordena autoridades, invitados, banderas y discursos aplicando la regla del centro métrico y la derecha protocolaria.',
          content: [
            'Centro y Derecha: Puesto 1 al centro, Puesto 2 a su derecha física (izquierda del público), Puesto 3 a su izquierda.',
            'Banderas: La Bandera Nacional siempre ocupa el puesto de máximo honor.',
            'Etiqueta de Mesa y Vestimenta: Dress code explícito, uso de cubiertos de afuera hacia adentro y postura en paralelo al finalizar.'
          ],
          normativeReference: 'Manual de Protocolo y Etiqueta Empresarial.'
        },
        {
          id: 'c02_t3_2',
          title: '2. Guion Minuto a Minuto y Dirección en Vivo',
          subtitle: 'Coordinación backstage, tiempo de ponentes y respaldos',
          keyConcept: 'El Guion Técnico (Cue Sheet) sincroniza al Maestro de Ceremonias, cabina audiovisual y logística mediante módulos flexibles y backups offline.',
          content: [
            'Control de Tiempo: Tarjetas discretas acordadas para moderar ponentes con cortesía.',
            'Continuidad: Computador espejo offline y comunicación silenciosa por radio con diadema.'
          ],
          normativeReference: 'Dirección Escénica y Ceremonial.'
        }
      ],
      questions: rap3Diff.Convergente,
      differentiatedQuestions: rap3Diff,
      simulator: {
        title: 'Simulador de Protocolo, Precedencia y Dirección en Vivo',
        subtitle: 'Clasifique cada situación en su regla protocolaria o operativa correcta',
        instruction: 'Asigne cada decisión en sitio a Precedencia y Símbolos, Dirección Escénica y Guion o Etiqueta y Hospitalidad:',
        categories: [
          { id: 'precedencia', label: 'Precedencia y Símbolos', shortLabel: 'Precedencia', description: 'Ubicación de mesa directiva, banderas y orden de discursos', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'escena', label: 'Guion y Backstage en Vivo', shortLabel: 'Guion/Escena', description: 'Cue Sheet, backup offline, radios y control de tiempos', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'etiqueta', label: 'Etiqueta y Networking', shortLabel: 'Etiqueta', description: 'Dress code, cubiertos, invitación RSVP y sensibilidad cultural', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Ubicar la Bandera de Colombia en el centro de honor y al Puesto 2 a la derecha del presidente en mesa.', category: 'precedencia', feedback: '¡Correcto! Aplica estrictamente la ley de la derecha y centro métrico.' },
          { id: '2', prompt: 'Activar bloque puente flexible ante retraso de invitado y conmutar al portátil espejo offline.', category: 'escena', feedback: '¡Exacto! Mantiene fluidez profesional ante imprevistos en vivo.' },
          { id: '3', prompt: 'Indicar Dress Code y RSVP en la invitación y respetar restricciones culturales en el menú.', category: 'etiqueta', feedback: '¡Muy bien! Cortesía e inteligencia intercultural en hospitalidad.' },
          { id: '4', prompt: 'Programar intervenciones en orden ascendente cerrando con la máxima autoridad presente.', category: 'precedencia', feedback: '¡Correcto! Regla estándar de precedencia en ceremonias solemnes.' },
          { id: '5', prompt: 'Usar audífono discreto en radios y tarjetas de 5 min / 1 min para moderar ponentes.', category: 'escena', feedback: '¡Exacto! Control silencioso y cortés del Run of Show.' },
          { id: '6', prompt: 'Disponer copas en orden agua-tinto-blanco y colocar cubiertos en paralelo al concluir.', category: 'etiqueta', feedback: '¡Correcto! Normas clásicas de etiqueta ejecutiva de mesa.' }
        ]
      }
    },
    {
      id: 'rap4',
      code: 'RAP 04',
      shortName: 'Evaluación, ROI e ISO 20121',
      title: 'RAP 4: Evaluación Post-Evento, ROI y Sostenibilidad (ISO 20121)',
      learningOutcome: 'Ejecutar el cierre administrativo y logístico, calcular satisfacción, ROI/ROO e indicadores ambientales ISO 20121, y consolidar el informe final y memoria corporativa.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Encuesta QR Inmediata, Acta de Entrega de Recinto, ROI vs ROO, Costo por Lead (CPL), ISO 20121 Sostenibilidad, Informe Final y Lecciones Aprendidas.',
      topics: [
        {
          id: 'c02_t4_1',
          title: '1. Cierre Logístico, Presupuestal y Medición ROI/ROO',
          subtitle: 'Rendición de cuentas y retorno relacional/comercial',
          keyConcept: 'El Post-evento valida entrega sin daños del recinto, liquida contratos contra conformidad, mide satisfacción inmediata y cuantifica ROI y ROO.',
          content: [
            'ROI = ((Margen generado - Inversión) / Inversión) * 100; CPL = Inversión / Leads calificados.',
            'ROO: Mide objetivos estratégicos de reputación, alianzas y satisfacción (CSAT/NPS).',
            'Seguimiento < 48h: Envío de memorias, agradecimientos y reporte a patrocinadores.'
          ],
          normativeReference: 'Evaluación de Eventos Corporativos.'
        },
        {
          id: 'c02_t4_2',
          title: '2. Eventos Sostenibles (ISO 20121) y Memoria',
          subtitle: 'Responsabilidad ambiental, social y mejora continua',
          keyConcept: 'ISO 20121 integra sostenibilidad económica, ambiental y social mediante reducción de plásticos/papel, separación de residuos y lecciones aprendidas.',
          content: [
            'Prácticas Verdes: Memorias QR, cero icopor, hidratación reutilizable y medición de aprovechamiento de residuos.',
            'Expediente TRD: Archivo estructurado de contratos, permisos, listas y dossier final.'
          ],
          normativeReference: 'NTC-ISO 20121 Gestión Sostenible de Eventos.'
        }
      ],
      questions: rap4Diff.Convergente,
      differentiatedQuestions: rap4Diff,
      simulator: {
        title: 'Simulador de Cierre Post-Evento, ROI e ISO 20121',
        subtitle: 'Clasifique cada actividad de cierre en su dimensión evaluativa o de sostenibilidad',
        instruction: 'Asigne cada acción posterior al evento a Cierre Logístico y Financiero, Medición ROI / ROO y Seguimiento o Sostenibilidad ISO 20121:',
        categories: [
          { id: 'cierre', label: 'Cierre Logístico y Financiero', shortLabel: 'Cierre/Contable', description: 'Acta de recinto, conformidad de facturas, desviación presupuestal y TRD', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'roi', label: 'Evaluación ROI / ROO y Leads', shortLabel: 'ROI/Seguimiento', description: 'Encuesta QR, NPS, ROI, CPL, memorias <48h y dossier sponsor', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'iso20121', label: 'Sostenibilidad ISO 20121', shortLabel: 'ISO 20121', description: 'Cero desechables, digitalización QR, reciclaje e impacto social', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Inspeccionar recinto con el hotel para firmar acta objetiva de entrega y validar facturas pendientes.', category: 'cierre', feedback: '¡Correcto! Protege legal y contablemente el cierre contractual.' },
          { id: '2', prompt: 'Calcular ROI del 150%, CPL de $200k y enviar memorias y leads en menos de 48 horas.', category: 'roi', feedback: '¡Exacto! Convierte la asistencia en resultados comerciales medibles.' },
          { id: '3', prompt: 'Reemplazar carpetas impresas por memorias QR y lograr 70% de aprovechamiento de residuos separados.', category: 'iso20121', feedback: '¡Muy bien! Aplica criterios ambientales de la norma ISO 20121.' },
          { id: '4', prompt: 'Entregar dossier con fotos, asistencia y métricas de tráfico al patrocinador principal.', category: 'roi', feedback: '¡Correcto! Demuestra valor y fideliza aliados estratégicos.' },
          { id: '5', prompt: 'Donar excedentes aptos de alimentos y contratar logística con emprendedores locales.', category: 'iso20121', feedback: '¡Exacto! Dimensión social de la sostenibilidad en eventos.' },
          { id: '6', prompt: 'Conciliar presupuesto ejecutado (-6% ahorro), documentar lecciones aprendidas y archivar expediente.', category: 'cierre', feedback: '¡Correcto! Consolida la memoria institucional y mejora para futuras ediciones.' }
        ]
      }
    }
  ]
};
