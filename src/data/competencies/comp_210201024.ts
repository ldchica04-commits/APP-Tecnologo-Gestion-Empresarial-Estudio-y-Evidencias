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

const rap1Diff = makeQuestions('c24_r1', {
  Acomodador: [
    {
      scenario: 'La línea de empaque requiere cubrir urgentemente dos vacantes técnicas para responder a un pedido extraordinario esta semana.',
      question: '¿Qué acción práctica agiliza la vinculación sin perder calidad en la selección?',
      options: [
        { id: 'a', text: 'Activar la base de candidatos preseleccionados del SENA y aplicar prueba técnica práctica en planta.' },
        { id: 'b', text: 'Contratar al primer conocido que llegue sin verificar competencias ni afiliaciones.' },
        { id: 'c', text: 'Esperar tres meses a abrir convocatoria pública sin atender el pedido.' },
        { id: 'd', text: 'Asignar menores de edad sin autorización legal.' }
      ],
      correctOptionId: 'a',
      explanation: 'El banco de candidatos precalificados junto con pruebas prácticas de desempeño reduce tiempos manteniendo rigor técnico.',
      competencyStandard: 'Reclutamiento y Selección de Talento Humano SENA.'
    },
    {
      scenario: 'En el primer día laboral de tres auxiliares nuevos, nadie les explica sus funciones ni los riesgos del área.',
      question: '¿Qué intervención inmediata garantiza una integración segura y productiva?',
      options: [
        { id: 'a', text: 'Ejecutar una inducción estructurada con entrega del manual de funciones, recorrido SST y tutoría en puesto.' },
        { id: 'b', text: 'Dejar que aprendan por ensayo y error frente a la maquinaria.' },
        { id: 'c', text: 'Entregarles únicamente un reglamento de 100 páginas para leer en casa.' },
        { id: 'd', text: 'Evaluar su desempeño al mediodía y despedirlos si cometen errores.' }
      ],
      correctOptionId: 'a',
      explanation: 'La inducción y entrenamiento en el puesto previenen accidentes, reducen la curva de aprendizaje y evitan rotación temprana.',
      competencyStandard: 'Proceso de Inducción y Entrenamiento.'
    },
    {
      scenario: 'Durante una entrevista de selección, un aspirante muestra nerviosismo ante preguntas abiertas sobre un cargo operativo.',
      question: '¿Qué técnica práctica permite validar su capacidad real en el cargo?',
      options: [
        { id: 'a', text: 'Aplicar una simulación situacional breve o muestra de trabajo propia del puesto.' },
        { id: 'b', text: 'Descalificarlo inmediatamente sin evaluar su destreza técnica.' },
        { id: 'c', text: 'Hacer preguntas personales sobre su estado civil y creencias.' },
        { id: 'd', text: 'Aprobarlo sin ninguna verificación técnica.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las pruebas prácticas y situacionales evalúan competencias reales minimizando el sesgo de ansiedad verbal.',
      competencyStandard: 'Evaluación por Competencias en Selección.'
    },
    {
      scenario: 'Un jefe de área solicita crear un cargo nuevo sin definir responsabilidades, requisitos ni salario.',
      question: '¿Qué paso inmediato debe exigir Gestión Humana antes de publicar la vacante?',
      options: [
        { id: 'a', text: 'Levantamiento de la requisición y perfil del cargo con funciones, competencias y escala salarial aprobada.' },
        { id: 'b', text: 'Publicar la oferta diciendo "salario a convenir según cara del candidato".' },
        { id: 'c', text: 'Contratar primero y definir funciones después de seis meses.' },
        { id: 'd', text: 'Copiar el perfil de otra empresa sin adaptarlo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El análisis y descripción del cargo es el insumo indispensable para reclutar, contratar y evaluar objetivamente.',
      competencyStandard: 'Análisis y Descripción de Cargos.'
    },
    {
      scenario: 'El trabajador seleccionado aún no cuenta con afiliación a ARL ni examen médico ocupacional de ingreso, pero el supervisor exige que entre hoy a turno nocturno.',
      question: '¿Qué decisión responsable protege al trabajador y a la empresa?',
      options: [
        { id: 'a', text: 'Completar el examen médico de ingreso y radicar la afiliación previa a ARL (24h antes) antes de iniciar labores.' },
        { id: 'b', text: 'Permitir el ingreso nocturno y afiliarlo la semana siguiente.' },
        { id: 'c', text: 'Hacerle firmar una carta renunciando a la seguridad social.' },
        { id: 'd', text: 'Pagarle en efectivo sin contrato durante el primer mes.' }
      ],
      correctOptionId: 'a',
      explanation: 'La afiliación al Sistema General de Riesgos Laborales (ARL) y la evaluación médica ocupacional son obligatorias antes del inicio efectivo del trabajo.',
      competencyStandard: 'Decreto 1072 de 2015 y Código Sustantivo del Trabajo.'
    }
  ],
  Divergente: [
    {
      scenario: 'Dos candidatos igualan el puntaje técnico, pero el equipo requiere fortalecer la colaboración y comunicación asertiva.',
      question: '¿Qué herramienta permite observar su interacción interpersonal en grupo?',
      options: [
        { id: 'a', text: 'Un Assessment Center con dinámica grupal de resolución colaborativa de casos.' },
        { id: 'b', text: 'Un examen individual de memoria sobre fechas históricas.' },
        { id: 'c', text: 'Un sorteo aleatorio frente a los candidatos.' },
        { id: 'd', text: 'Revisar únicamente la foto de la hoja de vida.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Assessment Center observa competencias blandas como liderazgo, escucha y trabajo en equipo en acción.',
      competencyStandard: 'Selección por Competencias Conductuales.'
    },
    {
      scenario: 'La empresa nota alta rotación en personal joven recién vinculado durante los primeros 60 días.',
      question: '¿Qué estrategia humana y participativa identifica las causas reales del retiro?',
      options: [
        { id: 'a', text: 'Implementar entrevistas de retiro confidenciales, encuestas de onboarding y programa de padrinos.' },
        { id: 'b', text: 'Aumentar las multas disciplinarias a quienes renuncien.' },
        { id: 'c', text: 'Dejar de contratar personal menor de 35 años.' },
        { id: 'd', text: 'Ignorar las salidas asumiendo que el mercado laboral es así.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las entrevistas de salida y mentoría temprana mejoran la experiencia del colaborador y la retención del talento.',
      competencyStandard: 'Retención y Onboarding Humano.'
    },
    {
      scenario: 'Al diseñar una convocatoria laboral, el equipo busca promover la inclusión y no discriminación.',
      question: '¿Cómo debe redactarse el anuncio de empleo?',
      options: [
        { id: 'a', text: 'Enfocado exclusivamente en competencias, funciones y requisitos objetivos sin sesgos de edad, género o apariencia.' },
        { id: 'b', text: 'Exigiendo fotografía reciente, edad máxima de 25 años y estado civil específico.' },
        { id: 'c', text: 'Pidiendo únicamente candidatos de un género determinado sin justificación técnica.' },
        { id: 'd', text: 'Omitiendo las funciones reales del cargo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El reclutamiento inclusivo se basa en mérito y competencias, evitando criterios discriminatorios.',
      competencyStandard: 'Políticas de Diversidad, Equidad e Inclusión.'
    },
    {
      scenario: 'Una vacante estratégica puede cubrirse externamente o promoviendo talento interno con potencial.',
      question: '¿Qué beneficio organizacional genera priorizar el reclutamiento interno?',
      options: [
        { id: 'a', text: 'Fortalece el plan de carrera, la motivación, el sentido de pertenencia y reduce el tiempo de adaptación cultural.' },
        { id: 'b', text: 'Impide que la empresa conozca sus propios empleados.' },
        { id: 'c', text: 'Elimina la necesidad de evaluar competencias para el nuevo rol.' },
        { id: 'd', text: 'Aumenta los costos de publicación en portales externos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La movilidad interna reconoce el desempeño previo y consolida la cultura organizacional.',
      competencyStandard: 'Desarrollo y Plan de Carrera.'
    },
    {
      scenario: 'El área de Gestión Humana diseña la reinducción anual para colaboradores con más de tres años.',
      question: '¿Qué contenido aporta mayor sentido de propósito en la reinducción?',
      options: [
        { id: 'a', text: 'Actualización estratégica, reconocimiento de logros del equipo, cambios normativos y espacios de escucha activa.' },
        { id: 'b', text: 'Repetir exactamente las mismas diapositivas sin interacción ni actualización.' },
        { id: 'c', text: 'Leer únicamente sanciones del reglamento interno.' },
        { id: 'd', text: 'Suspender la jornada para no distraer la producción.' }
      ],
      correctOptionId: 'a',
      explanation: 'La reinducción alinea al talento antiguo con la evolución del negocio y refuerza su vínculo.',
      competencyStandard: 'Gestión del Clima y Reinducción.'
    }
  ],
  Convergente: [
    {
      scenario: 'De 120 postulantes recibidos, 30 pasan preselección, 12 presentan entrevista técnica y 3 son contratados.',
      question: '¿Cuál es el porcentaje de selectividad final (contratados sobre total de postulantes)?',
      options: [
        { id: 'a', text: '2.5% (3 / 120 × 100).' },
        { id: 'b', text: '25.0% (30 / 120 × 100).' },
        { id: 'c', text: '10.0% (12 / 120 × 100).' },
        { id: 'd', text: '40.0% (12 / 30 × 100).' }
      ],
      correctOptionId: 'a',
      explanation: 'La razón de selección final relaciona contratados efectivos frente al universo total de candidatos: (3/120)*100 = 2.5%.',
      competencyStandard: 'Indicadores de Selección de Personal.'
    },
    {
      scenario: 'Un proceso de selección costó $3.600.000 entre pauta, pruebas psicotécnicas y exámenes médicos para vincular 4 analistas.',
      question: '¿Cuál es el costo promedio de contratación por vacante cubierta?',
      options: [
        { id: 'a', text: '$900.000 por colaborador vinculado.' },
        { id: 'b', text: '$1.800.000 por colaborador vinculado.' },
        { id: 'c', text: '$3.600.000 por colaborador vinculado.' },
        { id: 'd', text: '$450.000 por colaborador vinculado.' }
      ],
      correctOptionId: 'a',
      explanation: 'Costo por contratación = Costo total del proceso ($3.600.000) / Número de contrataciones (4) = $900.000.',
      competencyStandard: 'Métricas y Presupuesto de Talento Humano.'
    },
    {
      scenario: 'En un contrato a término fijo de 6 meses en Colombia se pacta periodo de prueba por escrito.',
      question: 'Según el Código Sustantivo del Trabajo, ¿cuál es la duración máxima legal del periodo de prueba?',
      options: [
        { id: 'a', text: 'La quinta parte (1/5) del término pactado, es decir, 36 días (1.2 meses).' },
        { id: 'b', text: 'Tres meses exactos sin importar la duración del contrato.' },
        { id: 'c', text: 'Seis meses completos iguales al contrato.' },
        { id: 'd', text: 'Un año calendario.' }
      ],
      correctOptionId: 'a',
      explanation: 'En contratos inferiores a un año, el periodo de prueba no puede exceder la quinta parte del término inicial ni superar dos meses.',
      competencyStandard: 'Código Sustantivo del Trabajo Art. 78.'
    },
    {
      scenario: 'Al ponderar candidatos para Auxiliar Contable: Prueba técnica (50%), Entrevista competencias (30%) y Prueba psicotécnica (20%). Un aspirante obtiene 90, 80 y 70 respectivamente.',
      question: '¿Cuál es su puntaje ponderado final?',
      options: [
        { id: 'a', text: '83 puntos ((90×0.5) + (80×0.3) + (70×0.2) = 45 + 24 + 14).' },
        { id: 'b', text: '80 puntos exactos.' },
        { id: 'c', text: '75 puntos.' },
        { id: 'd', text: '88 puntos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La suma ponderada es 45 + 24 + 14 = 83 puntos sobre 100.',
      competencyStandard: 'Matriz Cuantitativa de Selección.'
    },
    {
      scenario: 'Una vacante se abrió el 1 de marzo y el candidato firmó contrato el 21 de marzo.',
      question: '¿Cuál fue el indicador de Tiempo de Cobertura (Time to Fill)?',
      options: [
        { id: 'a', text: '20 días calendario.' },
        { id: 'b', text: '45 días calendario.' },
        { id: 'c', text: '7 días calendario.' },
        { id: 'd', text: '30 días calendario.' }
      ],
      correctOptionId: 'a',
      explanation: 'Time to Fill mide los días transcurridos entre la apertura oficial de la requisición y la aceptación/firma del candidato (21 - 1 = 20 días).',
      competencyStandard: 'KPIs de Gestión del Talento.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La organización documenta la secuencia lógica del subproceso de vinculación laboral.',
      question: '¿Cuál es el orden sistémico correcto de las etapas del proceso de provisión de personal?',
      options: [
        { id: 'a', text: 'Requisición y perfil -> Reclutamiento -> Preselección y pruebas -> Entrevistas -> Contratación -> Inducción.' },
        { id: 'b', text: 'Contratación -> Entrevista -> Reclutamiento -> Análisis de cargo -> Inducción.' },
        { id: 'c', text: 'Inducción -> Preselección -> Requisición -> Firma de contrato.' },
        { id: 'd', text: 'Evaluación anual -> Reclutamiento -> Despido -> Entrevista.' }
      ],
      correctOptionId: 'a',
      explanation: 'Todo proceso técnico de vinculación parte de definir la necesidad y perfil antes de atraer, filtrar, contratar e inducir.',
      competencyStandard: 'Gestión del Talento Humano (Chiavenato / SENA).'
    },
    {
      scenario: 'En derecho laboral colombiano existen tres elementos esenciales que configuran un contrato de trabajo independientemente de su nombre.',
      question: '¿Cuáles son esos tres elementos según el artículo 23 del Código Sustantivo del Trabajo?',
      options: [
        { id: 'a', text: 'Actividad personal del trabajador, continuada subordinación o dependencia y salario como retribución.' },
        { id: 'b', text: 'Horario nocturno, uniforme corporativo y oficina propia.' },
        { id: 'c', text: 'Contrato autenticado en notaría, póliza de seguro y título profesional.' },
        { id: 'd', text: 'Pago por factura electrónica, autonomía total y ausencia de horario.' }
      ],
      correctOptionId: 'a',
      explanation: 'Si concurren prestación personal, subordinación y remuneración existe contrato realidad de trabajo.',
      competencyStandard: 'Código Sustantivo del Trabajo Art. 23.'
    },
    {
      scenario: 'Un documento técnico describe qué hace el trabajador, cómo lo hace y con qué herramientas, mientras otro detalla escolaridad, experiencia y competencias requeridas.',
      question: '¿Cómo se denominan técnicamente ambos conceptos?',
      options: [
        { id: 'a', text: 'Descripción del cargo (tareas/funciones) y Especificación o Perfil del cargo (requisitos del ocupante).' },
        { id: 'b', text: 'Nómina y liquidación definitiva.' },
        { id: 'c', text: 'Reglamento interno y convención colectiva.' },
        { id: 'd', text: 'Evaluación 360 y plan de bienestar.' }
      ],
      correctOptionId: 'a',
      explanation: 'La descripción define el contenido del puesto; la especificación o perfil determina los requisitos humanos y técnicos para ocuparlo.',
      competencyStandard: 'Diseño y Análisis de Cargos.'
    },
    {
      scenario: 'El archivo laboral debe custodiar documentos sensibles como historias clínicas ocupacionales y hojas de vida.',
      question: '¿Qué principio normativo rige la custodia de la historia clínica ocupacional en Colombia?',
      options: [
        { id: 'a', text: 'Reserva legal médica bajo custodia de la IPS o médico ocupacional, sin acceso libre administrativo (Resolución 2346/2007).' },
        { id: 'b', text: 'Publicación en la cartelera interna de cada área.' },
        { id: 'c', text: 'Archivo abierto en la carpeta compartida de ventas.' },
        { id: 'd', text: 'Destrucción inmediata al terminar la entrevista.' }
      ],
      correctOptionId: 'a',
      explanation: 'La historia clínica ocupacional tiene reserva legal; el empleador solo recibe el certificado de aptitud laboral.',
      competencyStandard: 'Resolución 2346 de 2007 y Ley 1581 Habeas Data.'
    },
    {
      scenario: 'El aprendizaje corporativo distingue entre inducción general y entrenamiento específico.',
      question: '¿Qué diferencia conceptual existe entre ambos?',
      options: [
        { id: 'a', text: 'La inducción presenta cultura, misión, políticas y SST global; el entrenamiento capacita procedimientos concretos del puesto.' },
        { id: 'b', text: 'La inducción solo aplica a directivos y el entrenamiento a clientes.' },
        { id: 'c', text: 'Ambos términos son idénticos y excluyentes.' },
        { id: 'd', text: 'El entrenamiento reemplaza la afiliación a seguridad social.' }
      ],
      correctOptionId: 'a',
      explanation: 'Inducción integra a la organización y cultura; el entrenamiento desarrolla dominio técnico en el cargo asignado.',
      competencyStandard: 'Modelo de Vinculación y Socialización SENA.'
    }
  ]
});

const rap2Diff = makeQuestions('c24_r2', {
  Acomodador: [
    {
      scenario: 'Durante un cierre mensual, dos auxiliares cometen errores reiterados manejando el nuevo módulo de facturación electrónica.',
      question: '¿Qué acción formativa práctica soluciona la brecha de inmediato?',
      options: [
        { id: 'a', text: 'Organizar un taller práctico guiado en ambiente de pruebas sobre los casos reales de error.' },
        { id: 'b', text: 'Sancionar económicamente sin capacitar en el software.' },
        { id: 'c', text: 'Eliminar la facturación electrónica.' },
        { id: 'd', text: 'Enviar un enlace de video genérico de otro país sin seguimiento.' }
      ],
      correctOptionId: 'a',
      explanation: 'La capacitación práctica en el puesto (learning by doing) corrige errores operativos con inmediatez.',
      competencyStandard: 'Formación y Desarrollo por Competencias.'
    },
    {
      scenario: 'El presupuesto anual de capacitación se redujo en un 30%, pero persisten brechas críticas en servicio al cliente y Excel.',
      question: '¿Cómo ejecutar el plan sin exceder recursos?',
      options: [
        { id: 'a', text: 'Priorizar brechas de mayor impacto mediante formación interna con instructores expertos propios y convenios SENA.' },
        { id: 'b', text: 'Cancelar toda capacitación durante el año.' },
        { id: 'c', text: 'Pagar un congreso internacional para una sola persona.' },
        { id: 'd', text: 'Descontar el costo de los cursos del salario mínimo de los empleados.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las alianzas institucionales (como SENA) y formadores internos maximizan cobertura e impacto a bajo costo.',
      competencyStandard: 'Gestión Eficiente de Capacitación.'
    },
    {
      scenario: 'Al finalizar un curso de seguridad vial para mensajeros, los participantes aprobaron el examen escrito pero siguen sin usar elementos de protección en ruta.',
      question: '¿Qué ajuste operativo requiere el programa de capacitación?',
      options: [
        { id: 'a', text: 'Implementar verificación práctica en campo, acompañamiento de supervisores y refuerzo conductual.' },
        { id: 'b', text: 'Repetir la misma presentación teórica en salón cerrado.' },
        { id: 'c', text: 'Dar por cumplido el plan porque aprobaron el cuestionario.' },
        { id: 'd', text: 'Eliminar el uso de elementos de protección.' }
      ],
      correctOptionId: 'a',
      explanation: 'El nivel 3 de Kirkpatrick evalúa la transferencia real del aprendizaje al comportamiento diario en el trabajo.',
      competencyStandard: 'Transferencia del Aprendizaje en Puesto.'
    },
    {
      scenario: 'Un líder de bodega tiene dificultades para dar retroalimentación respetuosa a su equipo cuando hay retrasos.',
      question: '¿Qué intervención práctica fortalece su liderazgo inmediato?',
      options: [
        { id: 'a', text: 'Entrenamiento con juego de roles (role-play) en comunicación asertiva y seguimiento de coaching.' },
        { id: 'b', text: 'Prohibirle hablar con su equipo.' },
        { id: 'c', text: 'Entregarle un diccionario de sinónimos.' },
        { id: 'd', text: 'Rotar al equipo cada semana sin formar al líder.' }
      ],
      correctOptionId: 'a',
      explanation: 'El role-play permite practicar conversaciones difíciles en entorno seguro antes de aplicarlas en planta.',
      competencyStandard: 'Desarrollo de Habilidades Directivas.'
    },
    {
      scenario: 'La empresa instala maquinaria automatizada nueva la próxima semana y los operarios aún no saben calibrarla.',
      question: '¿Cuál es la prioridad operativa del plan de entrenamiento?',
      options: [
        { id: 'a', text: 'Capacitar y certificar en operación segura a los operarios antes de encender la máquina en producción.' },
        { id: 'b', text: 'Iniciar producción y capacitar seis meses después.' },
        { id: 'c', text: 'Dejar los manuales en inglés guardados en gerencia.' },
        { id: 'd', text: 'Subcontratar el turno sin transferir conocimiento.' }
      ],
      correctOptionId: 'a',
      explanation: 'La capacitación previa ante cambio tecnológico garantiza seguridad industrial y continuidad operativa.',
      competencyStandard: 'Gestión del Cambio Tecnológico y SST.'
    }
  ],
  Divergente: [
    {
      scenario: 'Al realizar el Diagnóstico de Necesidades de Capacitación (DNC), los directivos piden cursos técnicos pero los operarios manifiestan desgaste emocional y conflictos.',
      question: '¿Cómo integrar ambas perspectivas en un plan equilibrado?',
      options: [
        { id: 'a', text: 'Combinar módulos técnicos de productividad con talleres de bienestar, manejo del estrés y comunicación colaborativa.' },
        { id: 'b', text: 'Ignorar la voz de los trabajadores y dictar solo cursos técnicos.' },
        { id: 'c', text: 'Reemplazar toda formación técnica por actividades recreativas.' },
        { id: 'd', text: 'Publicar los nombres de quienes reportaron conflictos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un DNC participativo articula requerimientos estratégicos del negocio con necesidades humanas y de clima laboral.',
      competencyStandard: 'Diagnóstico de Necesidades de Capacitación.'
    },
    {
      scenario: 'En una organización multigeneracional conviven aprendices jóvenes digitales y técnicos veteranos con amplia experiencia práctica.',
      question: '¿Qué estrategia formativa potencia el aprendizaje mutuo?',
      options: [
        { id: 'a', text: 'Programa de mentoría inversa y comunidades de práctica donde intercambian destrezas digitales y oficio técnico.' },
        { id: 'b', text: 'Separar completamente ambos grupos en turnos distintos sin comunicación.' },
        { id: 'c', text: 'Ridiculizar a los veteranos por desconocer herramientas nuevas.' },
        { id: 'd', text: 'Impedir que los jóvenes opinen sobre mejoras.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las comunidades de práctica convierten la diversidad generacional en gestión del conocimiento compartida.',
      competencyStandard: 'Gestión del Conocimiento Organizacional.'
    },
    {
      scenario: 'El equipo comercial siente que las capacitaciones son largas y alejadas de sus clientes reales.',
      question: '¿Cómo rediseñar la metodología pedagógica para aumentar compromiso?',
      options: [
        { id: 'a', text: 'Usar microcápsulas basadas en casos reales de clientes locales y sesiones participativas de cocreación.' },
        { id: 'b', text: 'Hacer obligatorias jornadas teóricas de 8 horas continuas los domingos.' },
        { id: 'c', text: 'Sancionar a quienes hagan preguntas durante la clase.' },
        { id: 'd', text: 'Eliminar el espacio de retroalimentación.' }
      ],
      correctOptionId: 'a',
      explanation: 'La andragogía (educación de adultos) exige relevancia práctica inmediata y participación activa.',
      competencyStandard: 'Andragogía y Diseño Instruccional.'
    },
    {
      scenario: 'Una colaboradora con alto desempeño solicita apoyo para cursar una especialización relacionada con su área.',
      question: '¿Cómo alinear el desarrollo individual con la retención organizacional?',
      options: [
        { id: 'a', text: 'Estructurar un plan de desarrollo individual (PDI) con cofinanciación y proyecto aplicativo en la empresa.' },
        { id: 'b', text: 'Negar cualquier apoyo por temor a que luego renuncie.' },
        { id: 'c', text: 'Desincentivar la formación académica en todo el personal.' },
        { id: 'd', text: 'Aprobar becas sin relación ni compromiso de transferencia.' }
      ],
      correctOptionId: 'a',
      explanation: 'Vincular el PDI a retos reales de la empresa genera compromiso mutuo y retorno tangible del talento.',
      competencyStandard: 'Planes de Desarrollo Individual (PDI).'
    },
    {
      scenario: 'Al diseñar un programa de bienestar laboral, se busca impactar positivamente la calidad de vida y motivación.',
      question: '¿Cuál enfoque garantiza mayor pertinencia del programa?',
      options: [
        { id: 'a', text: 'Realizar encuesta previa de intereses familiares, salud y recreación para adaptar beneficios por segmento.' },
        { id: 'b', text: 'Comprar un único obsequio igual sin consultar necesidades.' },
        { id: 'c', text: 'Limitar el bienestar a una fiesta anual.' },
        { id: 'd', text: 'Excluir al personal operativo de planta.' }
      ],
      correctOptionId: 'a',
      explanation: 'El bienestar segmentado responde a las realidades familiares y de ciclo vital de cada colaborador.',
      competencyStandard: 'Programas de Bienestar Laboral SENA.'
    }
  ],
  Convergente: [
    {
      scenario: 'Una empresa invierte $10.000.000 en capacitar a su equipo de ventas, generando un incremento neto de utilidad atribuible de $28.000.000.',
      question: '¿Cuál es el Retorno sobre la Inversión (ROI) de la capacitación?',
      options: [
        { id: 'a', text: '180% (((28.000.000 - 10.000.000) / 10.000.000) × 100).' },
        { id: 'b', text: '280% directo.' },
        { id: 'c', text: '35.7%.' },
        { id: 'd', text: '18%.' }
      ],
      correctOptionId: 'a',
      explanation: 'ROI = ((Beneficio Neto - Costo) / Costo) × 100 = (18.000.000 / 10.000.000) × 100 = 180%.',
      competencyStandard: 'Nivel 5 Phillips / ROI de Capacitación.'
    },
    {
      scenario: 'En la matriz de competencias de un área de 20 personas, 16 alcanzaron el nivel requerido en auditoría interna.',
      question: '¿Cuál es el porcentaje de cierre de cobertura de la competencia y cuántas personas mantienen brecha?',
      options: [
        { id: 'a', text: '80% de cumplimiento; 4 colaboradores requieren plan de cierre de brecha.' },
        { id: 'b', text: '20% de cumplimiento; 16 requieren cierre.' },
        { id: 'c', text: '85% de cumplimiento; 3 requieren cierre.' },
        { id: 'd', text: '75% de cumplimiento; 5 requieren cierre.' }
      ],
      correctOptionId: 'a',
      explanation: '16 / 20 = 0.80 (80% de cobertura); restan 20 - 16 = 4 colaboradores con brecha por cerrar.',
      competencyStandard: 'Indicadores de Brecha de Competencias.'
    },
    {
      scenario: 'El plan anual proyectó 1.200 horas de formación para 60 trabajadores y se ejecutaron 1.020 horas.',
      question: '¿Cuál es el cumplimiento del cronograma de horas y el promedio de horas recibidas por trabajador?',
      options: [
        { id: 'a', text: '85% de cumplimiento y 17 horas promedio por colaborador.' },
        { id: 'b', text: '75% de cumplimiento y 20 horas promedio.' },
        { id: 'c', text: '90% de cumplimiento y 15 horas promedio.' },
        { id: 'd', text: '85% de cumplimiento y 12 horas promedio.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cumplimiento: (1020/1200)*100 = 85%. Promedio: 1020/60 = 17 horas por trabajador.',
      competencyStandard: 'Control de Ejecución de Capacitación.'
    },
    {
      scenario: 'Antes de un taller de servicio al cliente, las quejas por mal trato eran 40 mensuales. Tres meses después bajaron a 14.',
      question: '¿En qué porcentaje se redujeron las quejas asociadas al desempeño?',
      options: [
        { id: 'a', text: '65% de reducción ((40 - 14) / 40 × 100).' },
        { id: 'b', text: '35% de reducción.' },
        { id: 'c', text: '26% de reducción.' },
        { id: 'd', text: '54% de reducción.' }
      ],
      correctOptionId: 'a',
      explanation: 'Reducción = 26 quejas menos sobre base 40 = (26/40)*100 = 65%.',
      competencyStandard: 'Nivel 4 Kirkpatrick: Impacto en Resultados.'
    },
    {
      scenario: 'Un puesto exige Nivel 4 en "Análisis Financiero" (escala 1-5) y el titular actual demuestra Nivel 2.',
      question: '¿Cómo se cuantifica técnicamente la brecha de competencia?',
      options: [
        { id: 'a', text: 'Brecha negativa de -2 niveles (Nivel Requerido 4 - Nivel Actual 2), priorizando capacitación focalizada.' },
        { id: 'b', text: 'Superávit de +2 niveles sin necesidad de formación.' },
        { id: 'c', text: 'Brecha cero porque ambos son números pares.' },
        { id: 'd', text: 'Incompetencia definitiva que obliga a despido inmediato.' }
      ],
      correctOptionId: 'a',
      explanation: 'Brecha = Nivel Actual - Nivel Requerido (2 - 4 = -2), insumo directo para el plan de cierre.',
      competencyStandard: 'Gestión por Competencias Laborales.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Donald Kirkpatrick formuló un modelo clásico de cuatro niveles para evaluar programas de capacitación.',
      question: '¿Cuál es la secuencia jerárquica correcta de los 4 niveles de Kirkpatrick?',
      options: [
        { id: 'a', text: '1. Reacción (satisfacción), 2. Aprendizaje (conocimientos), 3. Comportamiento (transferencia al cargo), 4. Resultados (impacto organizacional).' },
        { id: 'b', text: '1. Resultados, 2. Costos, 3. Asistencia, 4. Certificados.' },
        { id: 'c', text: '1. Aprendizaje, 2. Despido, 3. Reacción, 4. Salario.' },
        { id: 'd', text: '1. Comportamiento, 2. Planeación, 3. Contratación, 4. Retiro.' }
      ],
      correctOptionId: 'a',
      explanation: 'El modelo Kirkpatrick evalúa progresivamente desde la reacción inmediata hasta los resultados de negocio.',
      competencyStandard: 'Modelo de Evaluación de Capacitación Kirkpatrick.'
    },
    {
      scenario: 'La norma ISO 9001:2015 en su numeral 7.2 exige asegurar la competencia del personal que afecta el desempeño del sistema.',
      question: '¿Qué cuatro acciones normativas contempla dicho numeral?',
      options: [
        { id: 'a', text: 'Determinar competencia necesaria, asegurar educación/formación/experiencia, tomar acciones para adquirirla y conservar información documentada.' },
        { id: 'b', text: 'Contratar solo doctores, publicar salarios y eliminar capacitaciones.' },
        { id: 'c', text: 'Memorizar la norma sin llevar registros de formación.' },
        { id: 'd', text: 'Evaluar únicamente a proveedores externos.' }
      ],
      correctOptionId: 'a',
      explanation: 'ISO 9001 (7.2) obliga a definir competencias, cerrar brechas, verificar eficacia y conservar evidencias documentadas.',
      competencyStandard: 'ISO 9001:2015 Numeral 7.2 Competencia.'
    },
    {
      scenario: 'En el ciclo de la capacitación corporativa, el Diagnóstico de Necesidades (DNC) se sustenta en tres niveles de análisis.',
      question: '¿Cuáles son esos tres niveles clásicos del DNC?',
      options: [
        { id: 'a', text: 'Análisis organizacional (estrategia), análisis de tareas/procesos (cargo) y análisis de personas (desempeño individual).' },
        { id: 'b', text: 'Análisis climático, análisis geológico y análisis contable.' },
        { id: 'c', text: 'Reclutamiento, nómina y liquidación.' },
        { id: 'd', text: 'Marketing, ventas y logística.' }
      ],
      correctOptionId: 'a',
      explanation: 'El DNC integral cruza objetivos estratégicos, requerimientos del puesto y brechas de cada colaborador.',
      competencyStandard: 'Diseño de Planes de Capacitación SENA.'
    },
    {
      scenario: 'El Marco Nacional de Cualificaciones y la taxonomía SENA distinguen entre saber, saber hacer y saber ser.',
      question: '¿Qué describe cada dimensión en una competencia laboral?',
      options: [
        { id: 'a', text: 'Conocimientos conceptuales (saber), destrezas técnicas aplicadas (saber hacer) y actitudes éticas/socioemocionales (saber ser).' },
        { id: 'b', text: 'Horario, salario y vacaciones.' },
        { id: 'c', text: 'Solo títulos universitarios de posgrado.' },
        { id: 'd', text: 'Exclusivamente fuerza física.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Formación Profesional Integral SENA articula saber, hacer y ser en el desempeño productivo.',
      competencyStandard: 'Modelo Pedagógico FPI SENA.'
    },
    {
      scenario: 'Al distinguir Capacitación de Desarrollo Profesional dentro de Gestión Humana:',
      question: '¿Cuál es la diferencia conceptual clave?',
      options: [
        { id: 'a', text: 'La capacitación prepara para el desempeño eficaz en el cargo actual; el desarrollo proyecta capacidades para roles y retos futuros.' },
        { id: 'b', text: 'No existe ninguna diferencia práctica ni temporal.' },
        { id: 'c', text: 'El desarrollo es solo para aprendices y la capacitación para gerentes.' },
        { id: 'd', text: 'La capacitación está prohibida en horarios laborales.' }
      ],
      correctOptionId: 'a',
      explanation: 'La capacitación es de corto plazo orientada al puesto actual; el desarrollo es integral y de mediano/largo plazo.',
      competencyStandard: 'Desarrollo del Talento Humano.'
    }
  ]
});

const rap3Diff = makeQuestions('c24_r3', {
  Acomodador: [
    {
      scenario: 'Al revisar las tarjetas de control de asistencia en planta, un operario acumula 4 llegadas tarde injustificadas esta semana.',
      question: '¿Cómo debe actuar el supervisor siguiendo el debido proceso laboral?',
      options: [
        { id: 'a', text: 'Citar a diligencia de descargos respetando el derecho de defensa conforme al Reglamento Interno de Trabajo antes de sancionar.' },
        { id: 'b', text: 'Descontar arbitrariamente la mitad del salario sin escuchar explicaciones.' },
        { id: 'c', text: 'Gritarle frente a sus compañeros en el pasillo.' },
        { id: 'd', text: 'Despedirlo verbalmente sin acta ni liquidación.' }
      ],
      correctOptionId: 'a',
      explanation: 'Toda medida disciplinaria exige debido proceso: citación formal, pruebas, descargos y decisión motivada (Sentencia C-593/2014).',
      competencyStandard: 'Debido Proceso Disciplinario Laboral.'
    },
    {
      scenario: 'En plena quincena, un trabajador reporta que no recibió el recargo por 4 horas extras diurnas autorizadas.',
      question: '¿Qué acción operativa inmediata debe ejecutar Gestión Humana / Nómina?',
      options: [
        { id: 'a', text: 'Verificar los registros de autorización y marcación, recalcular el 25% adicional y generar novedad de ajuste o pago inmediato.' },
        { id: 'b', text: 'Decirle que las horas extras no se pagan en empresas privadas.' },
        { id: 'c', text: 'Posponer la revisión hasta diciembre del año siguiente.' },
        { id: 'd', text: 'Compensarlas ilegalmente reduciendo su salario básico.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las novedades de nómina verificadas deben subsanarse con transparencia para proteger los derechos salariales y el clima laboral.',
      competencyStandard: 'Liquidación de Nómina y Recargos CST.'
    },
    {
      scenario: 'Durante una evaluación de desempeño semestral, un colaborador se altera al recibir un puntaje bajo en puntualidad.',
      question: '¿Cómo debe manejar la sesión el evaluador?',
      options: [
        { id: 'a', text: 'Mantener la calma, presentar hechos objetivos medibles (registros) y construir conjuntamente un plan de mejora.' },
        { id: 'b', text: 'Responder con agresividad y cerrar la reunión.' },
        { id: 'c', text: 'Cambiar la calificación a 100% para evitar incomodidad.' },
        { id: 'd', text: 'Publicar su evaluación en el grupo de WhatsApp de la empresa.' }
      ],
      correctOptionId: 'a',
      explanation: 'La retroalimentación basada en evidencias objetivas y orientada al mejoramiento desactiva tensiones personales.',
      competencyStandard: 'Evaluación del Desempeño Laboral.'
    },
    {
      scenario: 'Un colaborador presenta incapacidad médica de 5 días por enfermedad general emitida por su EPS.',
      question: '¿Qué trámite operativo inmediato corresponde a Gestión Humana?',
      options: [
        { id: 'a', text: 'Registrar la novedad en nómina, reconocer los 2 primeros días al empleador (según ley) y recobrar ante la EPS desde el día 3.' },
        { id: 'b', text: 'Descontar los 5 días completos sin pagar nada.' },
        { id: 'c', text: 'Exigirle trabajar desde casa durante la incapacidad médica.' },
        { id: 'd', text: 'Terminar el contrato por haber enfermado.' }
      ],
      correctOptionId: 'a',
      explanation: 'En Colombia los dos primeros días de incapacidad común los asume el empleador y desde el día 3 la EPS (al 66.67%, respetando el SMLMV).',
      competencyStandard: 'Seguridad Social y Novedades de Nómina.'
    },
    {
      scenario: 'En una zona de bodega se detectan síntomas de agotamiento extremo por jornadas continuas sin pausas.',
      question: '¿Qué intervención práctica aplica de inmediato?',
      options: [
        { id: 'a', text: 'Reorganizar turnos rotativos respetando jornada máxima legal e instituir pausas activas supervisadas.' },
        { id: 'b', text: 'Aumentar dos horas adicionales diarias para terminar más rápido.' },
        { id: 'c', text: 'Prohibir el descanso del almuerzo.' },
        { id: 'd', text: 'Ignorar las señales hasta que ocurra un accidente.' }
      ],
      correctOptionId: 'a',
      explanation: 'El control de jornada y pausas activas previenen riesgos ergonómicos y psicosociales (SG-SST).',
      competencyStandard: 'SG-SST Decreto 1072 / Bienestar.'
    }
  ],
  Divergente: [
    {
      scenario: 'Al diseñar el sistema de evaluación del desempeño, los empleados sienten que la evaluación tradicional jefe-subordinado es subjetiva.',
      question: '¿Qué metodología amplía las perspectivas de retroalimentación?',
      options: [
        { id: 'a', text: 'Implementar evaluación 360° incorporando autoevaluación, pares, subordinados, líder y clientes internos.' },
        { id: 'b', text: 'Dejar que solo el gerente general califique a 300 personas sin conocerlas.' },
        { id: 'c', text: 'Eliminar cualquier tipo de evaluación del desempeño.' },
        { id: 'd', text: 'Evaluar únicamente por antigüedad en la empresa.' }
      ],
      correctOptionId: 'a',
      explanation: 'La evaluación 360 grados reduce sesgos individuales brindando una visión integral del desempeño.',
      competencyStandard: 'Sistemas de Evaluación 360 Grados.'
    },
    {
      scenario: 'La encuesta anual de clima organizacional revela baja calificación en "reconocimiento y comunicación interna".',
      question: '¿Qué plan participativo mejora este indicador sin altos costos?',
      options: [
        { id: 'a', text: 'Crear espacios mensuales de escucha con líderes, programa de reconocimiento entre pares y carteleras de logros.' },
        { id: 'b', text: 'Ocultar los resultados de la encuesta.' },
        { id: 'c', text: 'Reprender a los empleados por calificar mal a la empresa.' },
        { id: 'd', text: 'Suspender las reuniones de equipo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El reconocimiento simbólico y la comunicación bidireccional impactan directamente el compromiso y clima laboral.',
      competencyStandard: 'Gestión del Clima Organizacional.'
    },
    {
      scenario: 'Se presenta una queja por presunto trato irrespetuoso entre dos compañeros de oficina.',
      question: '¿Cuál instancia interna debe intervenir desde un enfoque conciliador y preventivo?',
      options: [
        { id: 'a', text: 'El Comité de Convivencia Laboral conforme a la Ley 1010 de 2006 y Resolución 652 de 2012.' },
        { id: 'b', text: 'Publicar un chat masivo pidiendo votos de quién tiene la razón.' },
        { id: 'c', text: 'Despedir a ambos sin escuchar versiones.' },
        { id: 'd', text: 'Trasladar el caso a la recepción.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Comité de Convivencia Laboral recibe quejas de presunto acoso laboral de forma confidencial y promueve acuerdos de convivencia.',
      competencyStandard: 'Ley 1010 de 2006 y Resolución 652/2012.'
    },
    {
      scenario: 'Una empresa busca diseñar un esquema de salario emocional para complementar la compensación fija.',
      question: '¿Qué beneficios integran adecuadamente el salario emocional?',
      options: [
        { id: 'a', text: 'Flexibilidad horaria, día libre de cumpleaños, trabajo híbrido cuando aplique y apoyo educativo.' },
        { id: 'b', text: 'Pagar menos del salario mínimo legal a cambio de elogios.' },
        { id: 'c', text: 'Retrasar el pago de la prima de servicios.' },
        { id: 'd', text: 'Eliminar el derecho a vacaciones.' }
      ],
      correctOptionId: 'a',
      explanation: 'El salario emocional complementa (nunca reemplaza) la remuneración legal para mejorar bienestar y equilibrio vida-trabajo.',
      competencyStandard: 'Compensación Total y Salario Emocional.'
    },
    {
      scenario: 'Al finalizar la evaluación de desempeño, el jefe y el colaborador acuerdan metas de mejoramiento.',
      question: '¿Qué característica hace motivador este compromiso?',
      options: [
        { id: 'a', text: 'Metas concertadas, alcanzables, acompañadas de capacitación y revisiones trimestrales de apoyo.' },
        { id: 'b', text: 'Imponer objetivos imposibles bajo amenaza de despido inmediato.' },
        { id: 'c', text: 'Guardar el formulario sin volver a revisarlo en todo el año.' },
        { id: 'd', text: 'Comparar públicamente al colaborador con el peor del área.' }
      ],
      correctOptionId: 'a',
      explanation: 'El seguimiento formativo convierte la evaluación en motor de desarrollo continuo.',
      competencyStandard: 'Gestión del Desempeño Orientada al Desarrollo.'
    }
  ],
  Convergente: [
    {
      scenario: 'Un trabajador con salario básico mensual de $1.500.000 labora 4 horas extras diurnas en el mes (jornada semanal vigente de 44h / 220h mes de referencia: $6.818 valor hora ordinaria aprox., factor HE diurna 1.25).',
      question: '¿Cuál es el valor aproximado a pagar por esas 4 horas extras diurnas?',
      options: [
        { id: 'a', text: '$34.091 (4 horas × $6.818 × 1.25).' },
        { id: 'b', text: '$27.272 (sin recargo del 25%).' },
        { id: 'c', text: '$47.727 (con recargo nocturno del 75%).' },
        { id: 'd', text: '$15.000 fijos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La hora extra diurna tiene un recargo del 25% (factor 1.25 sobre el valor de la hora ordinaria).',
      competencyStandard: 'Liquidación de Trabajo Suplementario CST.'
    },
    {
      scenario: 'Un trabajador tiene salario mensual de $2.000.000 sin auxilio de transporte (por superar 2 SMLMV o cálculo base) y labora 180 días en el semestre.',
      question: '¿A cuánto asciende su Prima de Servicios semestral (Fórmula: Salario × Días / 360)?',
      options: [
        { id: 'a', text: '$1.000.000 ($2.000.000 × 180 / 360).' },
        { id: 'b', text: '$2.000.000 completos.' },
        { id: 'c', text: '$500.000.' },
        { id: 'd', text: '$1.500.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'La prima equivale a 15 días de salario por semestre trabajado: ($2.000.000 × 180) / 360 = $1.000.000.',
      competencyStandard: 'Prestaciones Sociales CST Art. 306.'
    },
    {
      scenario: 'Para calcular el aporte obligatorio a pensión (16% total) de un salario base de $2.000.000 en Colombia:',
      question: '¿Qué porcentaje asume el empleador y qué porcentaje se deduce al trabajador?',
      options: [
        { id: 'a', text: 'Empleador 12% ($240.000) y Trabajador 4% ($80.000).' },
        { id: 'b', text: 'Empleador 8% y Trabajador 8%.' },
        { id: 'c', text: 'Empleador 4% y Trabajador 12%.' },
        { id: 'd', text: 'Trabajador 16% total.' }
      ],
      correctOptionId: 'a',
      explanation: 'Según Ley 100 de 1993, el aporte a pensión es 16% del IBC: 75% (12%) a cargo del empleador y 25% (4%) a cargo del trabajador.',
      competencyStandard: 'Aportes al Sistema de Seguridad Social.'
    },
    {
      scenario: 'Al cierre del año se provisionan cesantías para un trabajador con IBC salarial promedio de $2.400.000 durante 360 días.',
      question: '¿Cuál es el valor de sus Cesantías e Intereses a las Cesantías (12% anual)?',
      options: [
        { id: 'a', text: 'Cesantías $2.400.000 e Intereses $288.000.' },
        { id: 'b', text: 'Cesantías $1.200.000 e Intereses $144.000.' },
        { id: 'c', text: 'Cesantías $2.400.000 e Intereses $240.000.' },
        { id: 'd', text: 'Cesantías $2.880.000 e Intereses $0.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cesantías = 1 mes de salario por año ($2.400.000); Intereses = 12% anual sobre cesantías ($288.000).',
      competencyStandard: 'Liquidación de Cesantías e Intereses.'
    },
    {
      scenario: 'En una evaluación de desempeño se ponderan Objetivos Metas (60%) y Competencias (40%). Un analista logra 90% en metas y 75% en competencias.',
      question: '¿Cuál es su calificación global del desempeño?',
      options: [
        { id: 'a', text: '84% ((90×0.6) + (75×0.4) = 54 + 30).' },
        { id: 'b', text: '82.5%.' },
        { id: 'c', text: '79%.' },
        { id: 'd', text: '88%.' }
      ],
      correctOptionId: 'a',
      explanation: 'El promedio ponderado arroja 54 + 30 = 84%.',
      competencyStandard: 'Evaluación Cuantitativa del Desempeño.'
    }
  ],
  Asimilador: [
    {
      scenario: 'En la compensación laboral colombiana se diferencia entre pagos salariales y prestaciones sociales.',
      question: '¿Cuál es la naturaleza jurídica de las prestaciones sociales (prima, cesantías, intereses, dotación)?',
      options: [
        { id: 'a', text: 'Beneficios legales adicionales al salario ordinario orientados a cubrir riesgos, ahorro y bienestar del trabajador.' },
        { id: 'b', text: 'Descuentos voluntarios que el trabajador paga al empleador.' },
        { id: 'c', text: 'Pagos exclusivos de contratos civiles de prestación de servicios.' },
        { id: 'd', text: 'Bonificaciones opcionales según humor del jefe.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las prestaciones sociales son irrenunciables en los contratos laborales y no constituyen salario base para otros recargos.',
      competencyStandard: 'Legislación Laboral Colombiana.'
    },
    {
      scenario: 'La Ley 2101 de 2021 establece la reducción gradual de la jornada laboral máxima semanal en Colombia sin disminuir el salario.',
      question: '¿Cuál es la meta final de horas semanales establecida por esta ley?',
      options: [
        { id: 'a', text: '42 horas semanales, manteniendo íntegro el salario y los derechos adquiridos.' },
        { id: 'b', text: '52 horas semanales con reducción salarial proporcional.' },
        { id: 'c', text: '30 horas semanales obligatorias.' },
        { id: 'd', text: '60 horas semanales.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ley 2101 reduce gradualmente la jornada ordinaria máxima de 48 hasta 42 horas semanales en 2026 sin afectar remuneración.',
      competencyStandard: 'Ley 2101 de 2021 Jornada Laboral.'
    },
    {
      scenario: 'En evaluación del desempeño existen errores cognitivos del evaluador como el "Efecto Halo".',
      question: '¿En qué consiste el Efecto Halo?',
      options: [
        { id: 'a', text: 'Generalizar una única característica sobresaliente (positiva o negativa) del evaluado hacia todos los demás criterios.' },
        { id: 'b', text: 'Evaluar únicamente los hechos documentados durante los 12 meses.' },
        { id: 'c', text: 'Calificar exactamente igual a toda la empresa en el punto medio.' },
        { id: 'd', text: 'Recordar solo la última semana del año.' }
      ],
      correctOptionId: 'a',
      explanation: 'El efecto halo distorsiona la objetividad al contaminar toda la evaluación por un rasgo aislado (a diferencia de la tendencia central o recencia).',
      competencyStandard: 'Control de Sesgos en Evaluación del Desempeño.'
    },
    {
      scenario: 'El trabajo suplementario nocturno en Colombia tiene reglas específicas en el CST.',
      question: '¿A partir de qué hora inicia la jornada nocturna según la reforma vigente (Ley 1846/2017 y actualizaciones)?',
      options: [
        { id: 'a', text: 'Desde las 9:00 p.m. (21:00) hasta las 6:00 a.m. (sujeto a reformas vigentes), con recargo nocturno del 35%.' },
        { id: 'b', text: 'Desde las 12:00 medianoche hasta las 4:00 a.m. sin recargo.' },
        { id: 'c', text: 'Únicamente los domingos.' },
        { id: 'd', text: 'Desde las 4:00 p.m. sin distinción.' }
      ],
      correctOptionId: 'a',
      explanation: 'El recargo nocturno ordinario es del 35% sobre el valor de la hora ordinaria diurna.',
      competencyStandard: 'Código Sustantivo del Trabajo Art. 160 y 168.'
    },
    {
      scenario: 'Según la Ley 1010 de 2006 sobre Acoso Laboral en Colombia:',
      question: '¿Qué elemento define jurídicamente el acoso laboral?',
      options: [
        { id: 'a', text: 'Toda conducta persistente y demostrable ejercida sobre un trabajador encaminada a infundir miedo, intimidación, terror, angustia o inducir la renuncia.' },
        { id: 'b', text: 'Cualquier exigencia legítima de cumplimiento de metas, horarios o normas del reglamento interno.' },
        { id: 'c', text: 'Una única observación respetuosa sobre un error técnico.' },
        { id: 'd', text: 'La programación de vacaciones anuales.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ley 1010 exige persistencia y finalidad intimidatoria; la potestad disciplinaria legítima y exigencia de calidad no constituyen acoso.',
      competencyStandard: 'Ley 1010 de 2006 Acoso Laboral.'
    }
  ]
});

const rap4Diff = makeQuestions('c24_r4', {
  Acomodador: [
    {
      scenario: 'En el último trimestre la rotación voluntaria en el área comercial subió al 18%, afectando la atención de cuentas clave.',
      question: '¿Qué medida práctica inmediata debe tomar el área de Talento Humano?',
      options: [
        { id: 'a', text: 'Cruzar entrevistas de salida, revisar esquemas de comisiones y realizar grupos focales inmediatos con el equipo actual.' },
        { id: 'b', text: 'Aceptar la rotación sin investigar causas.' },
        { id: 'c', text: 'Congelar la contratación de reemplazos indefinidamente.' },
        { id: 'd', text: 'Retener los documentos de los empleados que renuncien.' }
      ],
      correctOptionId: 'a',
      explanation: 'Analizar causas inmediatas de fuga permite intervenir variables críticas (compensación, liderazgo o carga) antes de perder más talento.',
      competencyStandard: 'Gestión de Retención de Talento.'
    },
    {
      scenario: 'Un colaborador presenta su carta de renuncia irrevocable con efecto inmediato y solicita su liquidación final.',
      question: '¿Qué acciones operativas debe coordinar Talento Humano en el offboarding?',
      options: [
        { id: 'a', text: 'Paz y salvo de activos, examen médico de egreso, liquidación oportuna de salarios/prestaciones, certificación laboral y entrevista de retiro.' },
        { id: 'b', text: 'Negarse a recibir la carta de renuncia y retener el pago dos años.' },
        { id: 'c', text: 'No emitir certificación laboral.' },
        { id: 'd', text: 'Cobrarle una multa ilegal por renunciar.' }
      ],
      correctOptionId: 'a',
      explanation: 'El trabajador tiene libertad de renuncia; la empresa debe liquidar oportunamente y expedir orden de examen de egreso y certificación (Art. 57 CST).',
      competencyStandard: 'Proceso de Desvinculación (Offboarding) CST.'
    },
    {
      scenario: 'El tablero de ausentismo muestra un pico de incapacidades cortas los lunes en la planta de producción.',
      question: '¿Qué acción práctica aborda integralmente el fenómeno?',
      options: [
        { id: 'a', text: 'Analizar datos por sección, revisar condiciones ergonómicas/turnos con SST y dialogar preventivamente con el equipo.' },
        { id: 'b', text: 'Despedir masivamente a quienes hayan faltado un lunes.' },
        { id: 'c', text: 'Eliminar el registro de asistencia.' },
        { id: 'd', text: 'Negar atención médica en EPS.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los indicadores de ausentismo deben impulsar análisis de salud ocupacional y clima antes que medidas punitivas ciegas.',
      competencyStandard: 'Control de Ausentismo y SG-SST.'
    },
    {
      scenario: 'Un proyecto estratégico depende de una única analista próxima a salir a licencia de maternidad.',
      question: '¿Qué plan operativo de continuidad debe ejecutarse desde ahora?',
      options: [
        { id: 'a', text: 'Planear empalme anticipado, documentar procedimientos clave y contratar o entrenar reemplazo temporal con respeto pleno a su fuero.' },
        { id: 'b', text: 'Terminar el contrato antes de que inicie la licencia.' },
        { id: 'c', text: 'Pedirle que trabaje gratis durante su licencia.' },
        { id: 'd', text: 'No planificar nada hasta el día del parto.' }
      ],
      correctOptionId: 'a',
      explanation: 'La licencia de maternidad cuenta con protección constitucional reforzada; la planeación sucesoria asegura continuidad del negocio.',
      competencyStandard: 'Estabilidad Laboral Reforzada y Continuidad.'
    },
    {
      scenario: 'Durante una inspección del Ministerio de Trabajo, solicitan evidencias de cumplimiento del SG-SST en Talento Humano.',
      question: '¿Qué carpeta digital debe tener lista de inmediato?',
      options: [
        { id: 'a', text: 'Planillas PILA al día, actas de COPASST y Comité de Convivencia, matriz de peligros y registros de capacitaciones SST.' },
        { id: 'b', text: 'Únicamente facturas de ventas comerciales.' },
        { id: 'c', text: 'Hojas de vida sin afiliaciones ni firmas.' },
        { id: 'd', text: 'Fotos de eventos recreativos únicamente.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Decreto 1072 de 2015 exige mantener documentados comités paritarios, seguridad social, capacitaciones y gestión de riesgos.',
      competencyStandard: 'Decreto 1072 de 2015 SG-SST.'
    }
  ],
  Divergente: [
    {
      scenario: 'Al evaluar el plan de sucesión para cargos directivos, solo se considera antigüedad sin observar potencial ni habilidades humanas.',
      question: '¿Qué matriz visual facilita identificar talento de alto potencial con criterios balanceados?',
      options: [
        { id: 'a', text: 'Matriz 9-Box (Desempeño actual vs. Potencial futuro) calibrada en comité interdisciplinario.' },
        { id: 'b', text: 'Lista ordenada únicamente por fecha de nacimiento.' },
        { id: 'c', text: 'Rifa interna de cargos directivos.' },
        { id: 'd', text: 'Contratación exclusiva por parentesco.' }
      ],
      correctOptionId: 'a',
      explanation: 'La matriz Nine-Box cruza desempeño demostrado y potencial de crecimiento para planes de sucesión justos.',
      competencyStandard: 'Gestión del Potencial y Sucesión (9-Box).'
    },
    {
      scenario: 'Los indicadores de Talento Humano solo muestran costos de nómina, pero gerencia no percibe el valor humano generado.',
      question: '¿Qué métricas culturales y de experiencia enriquecen el tablero integral?',
      options: [
        { id: 'a', text: 'eNPS (Employee Net Promoter Score), índice de clima, retención de talento clave y promoción interna.' },
        { id: 'b', text: 'Número de memorandos sancionatorios emitidos.' },
        { id: 'c', text: 'Consumo de papel en impresoras.' },
        { id: 'd', text: 'Cantidad de llamadas telefónicas personales.' }
      ],
      correctOptionId: 'a',
      explanation: 'El tablero People Analytics integra métricas de compromiso, desarrollo y retención junto con eficiencia financiera.',
      competencyStandard: 'People Analytics y Tableros de Talento.'
    },
    {
      scenario: 'Al comunicar una reestructuración organizacional necesaria para la sostenibilidad, crece la incertidumbre entre equipos.',
      question: '¿Qué enfoque comunicativo preserva confianza y dignidad?',
      options: [
        { id: 'a', text: 'Comunicación transparente, oportuna, diálogo directo con equipos y programas de apoyo a transición laboral cuando haya egresos.' },
        { id: 'b', text: 'Dejar circular rumores por semanas hasta bloquear accesos sin previo aviso.' },
        { id: 'c', text: 'Comunicar despidos mediante publicación pública masiva.' },
        { id: 'd', text: 'Negar cambios obvios hasta el último minuto.' }
      ],
      correctOptionId: 'a',
      explanation: 'La comunicación ética y programas de outplacement cuidan la marca empleadora y el bienestar emocional.',
      competencyStandard: 'Comunicación Organizacional y Offboarding Ético.'
    },
    {
      scenario: 'La empresa implementa teletrabajo/trabajo en casa para áreas administrativas.',
      question: '¿Qué política fomenta bienestar sostenible evitando agotamiento digital?',
      options: [
        { id: 'a', text: 'Garantizar el derecho a la desconexión laboral (Ley 2191 de 2022) y respeto por horarios de descanso.' },
        { id: 'b', text: 'Exigir disponibilidad 24 horas los 7 días de la semana.' },
        { id: 'c', text: 'Instalar cámaras encendidas todo el día vigilando el hogar.' },
        { id: 'd', text: 'Eliminar el auxilio de conectividad cuando aplique.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ley 2191 protege el derecho a la desconexión laboral fuera de la jornada acordada.',
      competencyStandard: 'Ley 2191 de 2022 Desconexión Laboral.'
    },
    {
      scenario: 'Un equipo diverso presenta ideas innovadoras que requieren validación cultural en la organización.',
      question: '¿Cómo promueve Gestión Humana una cultura de seguridad psicológica?',
      options: [
        { id: 'a', text: 'Fomentando la escucha sin represalias frente a errores constructivos y reconociendo aportes de mejora.' },
        { id: 'b', text: 'Sancionando a quien proponga cambios a procesos antiguos.' },
        { id: 'c', text: 'Excluyendo a los nuevos aprendices de las reuniones.' },
        { id: 'd', text: 'Centralizando todas las decisiones sin retroalimentación.' }
      ],
      correctOptionId: 'a',
      explanation: 'La seguridad psicológica impulsa innovación, reporte temprano de riesgos y mejora continua.',
      competencyStandard: 'Cultura Organizacional e Innovación.'
    }
  ],
  Convergente: [
    {
      scenario: 'Una empresa inicia el mes con 100 trabajadores, finaliza con 100 y durante el mes se retiraron 4 personas (reemplazadas).',
      question: '¿Cuál es el Índice de Rotación de Personal mensual?',
      options: [
        { id: 'a', text: '4% ((4 retiros / 100 promedio de personal) × 100).' },
        { id: 'b', text: '40%.' },
        { id: 'c', text: '0.4%.' },
        { id: 'd', text: '8%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Tasa de rotación mensual = (Número de desvinculaciones / Promedio de trabajadores del periodo) × 100 = (4/100)*100 = 4%.',
      competencyStandard: 'Indicadores de Rotación de Talento Humano.'
    },
    {
      scenario: 'En una planta de 50 trabajadores con 20 días hábiles de 8 horas en el mes (8.000 horas programadas totales), se registraron 320 horas de ausencia por incapacidad y permisos.',
      question: '¿Cuál es la Tasa de Ausentismo Laboral del mes?',
      options: [
        { id: 'a', text: '4.0% ((320 / 8.000) × 100).' },
        { id: 'b', text: '6.4%.' },
        { id: 'c', text: '16.0%.' },
        { id: 'd', text: '2.5%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ausentismo = (Horas ausentes / Horas hombre programadas) × 100 = (320/8000)*100 = 4.0%.',
      competencyStandard: 'Indicadores de Ausentismo Laboral.'
    },
    {
      scenario: 'Un colaborador gana $1.800.000 mensuales y termina su contrato tras 240 días sin haber disfrutado vacaciones.',
      question: '¿Cuánto le corresponde por compensación de vacaciones proporcionales (Fórmula: Salario × Días / 720)?',
      options: [
        { id: 'a', text: '$600.000 ($1.800.000 × 240 / 720).' },
        { id: 'b', text: '$1.200.000.' },
        { id: 'c', text: '$900.000.' },
        { id: 'd', text: '$300.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Vacaciones = (Salario básico × Días trabajados) / 720 = (1.800.000 × 240) / 720 = $600.000.',
      competencyStandard: 'Liquidación Final de Contrato CST Art. 186.'
    },
    {
      scenario: 'La meta de retención anual es >= 92%. Si de 80 colaboradores al inicio del año permanecen 76 de ese grupo al cierre:',
      question: '¿Cuál fue la tasa de retención y en qué estado queda frente a la meta?',
      options: [
        { id: 'a', text: '95% (76 / 80 × 100), cumpliendo en semáforo verde sobre la meta del 92%.' },
        { id: 'b', text: '90%, en alerta amarilla.' },
        { id: 'c', text: '5%, incumpliendo la meta.' },
        { id: 'd', text: '92% exacto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Retención = (76/80)*100 = 95%, superior a la meta institucional del 92%.',
      competencyStandard: 'KPIs Estratégicos de Gestión Humana.'
    },
    {
      scenario: 'El costo anual de rotación no deseada se estima en $4.500.000 por vacante reemplazada. Al reducir 6 renuncias mediante mejoras salariales y de clima:',
      question: '¿Cuánto ahorro bruto representa para la organización?',
      options: [
        { id: 'a', text: '$27.000.000 anuales.' },
        { id: 'b', text: '$18.000.000 anuales.' },
        { id: 'c', text: '$750.000 anuales.' },
        { id: 'd', text: '$31.500.000 anuales.' }
      ],
      correctOptionId: 'a',
      explanation: '6 retiros evitados × $4.500.000 = $27.000.000 en ahorro directo de selección y entrenamiento.',
      competencyStandard: 'Costeo Financiero de Talento Humano.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Al clasificar los indicadores del área de Gestión del Talento Humano según el Balanced Scorecard:',
      question: '¿En qué perspectiva se ubican principalmente capacitación, clima organizacional y retención de competencias clave?',
      options: [
        { id: 'a', text: 'Perspectiva de Aprendizaje y Crecimiento (activos intangibles y capital humano).' },
        { id: 'b', text: 'Exclusivamente en logística de transporte.' },
        { id: 'c', text: 'Solo en inventarios de materias primas.' },
        { id: 'd', text: 'Únicamente en cuentas por pagar.' }
      ],
      correctOptionId: 'a',
      explanation: 'En Kaplan y Norton, el capital humano, la cultura y las competencias forman la base de la perspectiva de Aprendizaje y Crecimiento.',
      competencyStandard: 'Balanced Scorecard Aplicado a Talento Humano.'
    },
    {
      scenario: 'En Colombia, la terminación de contrato sin justa causa por parte del empleador genera una obligación legal específica.',
      question: '¿Cuál es esa obligación establecida en el artículo 64 del CST?',
      options: [
        { id: 'a', text: 'El pago de indemnización por despido injustificado acorde al tipo de contrato, salario y antigüedad, además de la liquidación ordinaria.' },
        { id: 'b', text: 'Exoneración total del pago de prestaciones sociales pendientes.' },
        { id: 'c', text: 'Retención de los aportes previos a pensión.' },
        { id: 'd', text: 'Suspensión de certificación laboral.' }
      ],
      correctOptionId: 'a',
      explanation: 'El despido sin justa causa es válido pero genera indemnización tarifada legalmente en favor del trabajador.',
      competencyStandard: 'Código Sustantivo del Trabajo Art. 64.'
    },
    {
      scenario: 'El Decreto 1072 de 2015 compila las normas del Sector Trabajo en Colombia.',
      question: '¿Qué ciclo metodológico exige este decreto para el Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST)?',
      options: [
        { id: 'a', text: 'Ciclo PHVA (Planear, Hacer, Verificar, Actuar) mediante mejora continua.' },
        { id: 'b', text: 'Únicamente inspección reactiva después de accidentes fatales.' },
        { id: 'c', text: 'Encuesta voluntaria sin seguimiento documental.' },
        { id: 'd', text: 'Reglas exclusivas de exportación aduanera.' }
      ],
      correctOptionId: 'a',
      explanation: 'El SG-SST colombiano adopta la estructura lógica y por etapas basada en el ciclo PHVA.',
      competencyStandard: 'Decreto 1072 de 2015 Libro 2 Parte 2 Título 4.'
    },
    {
      scenario: 'La analítica de talento humano (People Analytics) clasifica los análisis en descriptivos, predictivos y prescriptivos.',
      question: '¿Qué caracteriza al análisis predictivo?',
      options: [
        { id: 'a', text: 'Utiliza datos históricos y patrones para anticipar probabilidades futuras, como riesgo de fuga o deserción.' },
        { id: 'b', text: 'Únicamente cuenta cuántos empleados ingresaron el año pasado.' },
        { id: 'c', text: 'Imprime listados alfabéticos de cédulas.' },
        { id: 'd', text: 'Sustituye la entrevista personal por completo sin criterio ético.' }
      ],
      correctOptionId: 'a',
      explanation: 'Mientras la analítica descriptiva explica qué pasó, la predictiva estima qué es probable que ocurra para actuar preventivamente.',
      competencyStandard: 'People Analytics Estratégico.'
    },
    {
      scenario: 'En gestión estratégica del talento, la sucesión y retención protegen la continuidad operativa.',
      question: '¿Por qué es indispensable identificar "cargos críticos"?',
      options: [
        { id: 'a', text: 'Porque su vacancia o salida abrupta afecta directamente la operación, conocimiento clave o ingresos, requiriendo sucesores preparados.' },
        { id: 'b', text: 'Porque son los únicos empleados con derecho a seguridad social.' },
        { id: 'c', text: 'Para pagar menos del salario mínimo a los demás cargos.' },
        { id: 'd', text: 'Para evitar elaborar manuales de funciones.' }
      ],
      correctOptionId: 'a',
      explanation: 'Focalizar planes de sucesión en posiciones críticas optimiza los recursos de desarrollo del talento.',
      competencyStandard: 'Planes de Sucesión y Continuidad del Talento.'
    }
  ]
});

export const COMP_210201024: CompetencyDefinition = {
  id: '210201024',
  code: '210201024',
  name: 'DIRIGIR EL TALENTO HUMANO SEGÚN NECESIDADES DE LA ORGANIZACIÓN',
  shortName: 'Dirección del Talento Humano',
  area: 'Gestión del Talento Humano y SG-SST',
  description: 'Planeación y provisión de personal, capacitación y desarrollo por competencias, administración de nómina y desempeño laboral, e indicadores de retención y SST.',
  program: 'Tecnólogo en Gestión Empresarial',
  programCode: '621201',
  level: 'Tecnólogo',
  institution: 'SERVICIO NACIONAL DE APRENDIZAJE - SENA',
  totalHours: 160,
  passingScorePercentage: 70,
  normativeStandards: ['Código Sustantivo del Trabajo', 'Decreto 1072/2015 SG-SST', 'ISO 9001 Numeral 7.2', 'Ley 1010/2006 y Ley 2101/2021'],
  raps: [
    {
      id: 'rap1',
      code: 'RAP 01',
      shortName: 'Reclutamiento e Inducción',
      title: 'RAP 1: Planeación, Selección e Inducción de Personal',
      learningOutcome: 'Ejecutar los subprocesos de análisis de cargos, reclutamiento, selección por competencias, contratación legal e inducción del talento humano.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Análisis y Descripción de Cargos, Fuentes de Reclutamiento, Assessment Center, Inducción y Requisitos Legales de Ingreso (ARL/CST).',
      topics: [
        {
          id: 'c24_t1_1',
          title: '1. Análisis de Cargos y Reclutamiento Estratégico',
          subtitle: 'Del perfil por competencias a la atracción de candidatos',
          keyConcept: 'Todo proceso de selección inicia con la requisición formal y la definición clara de funciones (descripción) y requisitos (especificación).',
          content: [
            'Reclutamiento Interno: Promoción o traslado de colaboradores actuales; fortalece motivación y plan de carrera.',
            'Reclutamiento Externo: Atracción a través de portales, bolsas de empleo SENA y redes profesionales para renovar capacidades.',
            'Criterios Objetivos: Evitar sesgos discriminatorios evaluando competencias técnicas (saber hacer) y conductuales (saber ser).'
          ],
          normativeReference: 'Gestión del Talento Humano por Competencias SENA.',
          practicalExample: {
            title: 'Preselección Estructurada',
            description: 'En lugar de entrevistas improvisadas, se diseña una matriz ponderada (50% prueba técnica, 30% entrevista por incidentes críticos, 20% psicotécnica).'
          },
          tips: ['Verifique siempre autenticidad de certificados y referencias antes de ofertar.']
        },
        {
          id: 'c24_t1_2',
          title: '2. Contratación e Inducción Corporativa',
          subtitle: 'Formalización legal y socialización temprana',
          keyConcept: 'En Colombia el contrato laboral reúne tres elementos (actividad personal, subordinación y salario) y requiere afiliación previa a seguridad social.',
          content: [
            'Modalidades de Contrato: Término indefinido, término fijo, por obra o labor determinada y contrato de aprendizaje (Ley 789).',
            'Requisitos Previos Obligatorios: Examen médico ocupacional de ingreso y afiliación a EPS, Pensión, ARL y Caja de Compensación.',
            'Inducción y Entrenamiento: Acompañamiento inicial en cultura, SST y estándares del puesto para reducir la rotación temprana.'
          ],
          normativeReference: 'Código Sustantivo del Trabajo Art. 23, 37-47 y Decreto 1072/2015.',
          tips: ['Ningún trabajador debe iniciar actividades operativas sin afiliación activa a ARL.']
        }
      ],
      questions: rap1Diff.Convergente,
      differentiatedQuestions: rap1Diff,
      simulator: {
        title: 'Simulador del Ciclo de Provisión e Inducción de Personal',
        subtitle: 'Clasifique cada actividad en la etapa correcta del proceso de vinculación',
        instruction: 'Asigne cada acción de Gestión Humana a la fase correspondiente: Análisis y Reclutamiento, Selección y Evaluación o Contratación e Inducción:',
        categories: [
          { id: 'reclutamiento', label: '1. Perfil y Reclutamiento', shortLabel: 'Reclutamiento', description: 'Definición de vacante, perfil y atracción de hojas de vida', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'seleccion', label: '2. Selección y Pruebas', shortLabel: 'Selección', description: 'Entrevistas, pruebas técnicas, Assessment y verificación', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'vinculacion', label: '3. Contratación e Inducción', shortLabel: 'Vinculación', description: 'Exámenes de ingreso, afiliación ARL/EPS, firma e inducción', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Redactar el manual de funciones y publicar la oferta en la Agencia Pública de Empleo SENA sin sesgos discriminatorios.', category: 'reclutamiento', feedback: '¡Correcto! Pertenece a la fase inicial de análisis del puesto y atracción de talento.' },
          { id: '2', prompt: 'Aplicar un Assessment Center grupal y una prueba práctica en Excel para ponderar a los finalistas.', category: 'seleccion', feedback: '¡Exacto! Evalúa competencias técnicas y conductuales para elegir al mejor candidato.' },
          { id: '3', prompt: 'Radicar afiliación a ARL 24 horas antes del ingreso, firmar contrato y entregar certificado de aptitud médica.', category: 'vinculacion', feedback: '¡Muy bien! Garantiza formalización legal y protección de riesgos antes de iniciar labores.' },
          { id: '4', prompt: 'Revisar internamente si algún auxiliar actual cumple requisitos para ascender al cargo vacante.', category: 'reclutamiento', feedback: '¡Correcto! Corresponde a reclutamiento interno previo a salir al mercado.' },
          { id: '5', prompt: 'Realizar entrevista estructurada por competencias y validar referencias laborales del candidato elegido.', category: 'seleccion', feedback: '¡Exacto! Son filtros de validación propios de la etapa de selección.' },
          { id: '6', prompt: 'Ejecutar recorrido guiado por planta, socializar políticas SST y asignar padrino de entrenamiento.', category: 'vinculacion', feedback: '¡Correcto! Hace parte integral de la inducción al puesto y a la cultura.' }
        ]
      }
    },
    {
      id: 'rap2',
      code: 'RAP 02',
      shortName: 'Capacitación y Desarrollo',
      title: 'RAP 2: Capacitación, Entrenamiento y Planes de Desarrollo',
      learningOutcome: 'Diagnosticar brechas de competencias, estructurar planes de formación continua y evaluar su impacto según el modelo de Kirkpatrick.',
      durationHours: 40,
      accentColor: '#007832',
      evaluationKeyContent: 'Diagnóstico DNC (Organizacional, Cargos, Personas), Cierre de Brechas, Modelo Kirkpatrick (4 Niveles), ROI de Capacitación e ISO 9001 7.2.',
      topics: [
        {
          id: 'c24_t2_1',
          title: '1. Diagnóstico de Necesidades de Capacitación (DNC)',
          subtitle: 'Detección precisa de brechas de competencia',
          keyConcept: 'El DNC identifica la distancia entre el desempeño requerido por la estrategia y las competencias actuales del colaborador.',
          content: [
            'Nivel Organizacional: Metas estratégicas, nuevas tecnologías o cambios normativos.',
            'Nivel de Procesos/Cargos: Requisitos críticos de seguridad, calidad y productividad por puesto.',
            'Nivel Individual: Resultados de evaluación del desempeño y Planes de Desarrollo Individual (PDI).'
          ],
          normativeReference: 'ISO 9001:2015 Numeral 7.2 Competencia.',
          tips: ['No dicte cursos genéricos; enfoque el presupuesto en brechas medibles.']
        },
        {
          id: 'c24_t2_2',
          title: '2. Evaluación de Impacto (Modelo Kirkpatrick & ROI)',
          subtitle: 'Medición del aprendizaje y transferencia al puesto',
          keyConcept: 'Una capacitación solo es eficaz cuando el colaborador transfiere lo aprendido a su trabajo diario y mejora resultados del negocio.',
          content: [
            'Nivel 1 Reacción: Satisfacción inmediata de los participantes.',
            'Nivel 2 Aprendizaje: Dominio conceptual y práctico demostrado en prueba.',
            'Nivel 3 Comportamiento: Aplicación real y sostenida en el puesto de trabajo.',
            'Nivel 4 Resultados y Nivel 5 ROI: Reducción de errores, ahorro de costos o aumento de ventas.'
          ],
          practicalExample: {
            title: 'ROI Formativo',
            description: 'Inversión de $10M en taller de servicio generó ahorro de $28M al reducir devoluciones: ROI = (18M / 10M)*100 = 180%.'
          }
        }
      ],
      questions: rap2Diff.Convergente,
      differentiatedQuestions: rap2Diff,
      simulator: {
        title: 'Simulador del Modelo de Evaluación de Capacitación Kirkpatrick',
        subtitle: 'Identifique a qué nivel corresponde cada evidencia de evaluación formativa',
        instruction: 'Clasifique cada instrumento o métrica dentro de los niveles de Kirkpatrick (Reacción/Aprendizaje, Comportamiento en Puesto o Resultados/ROI):',
        categories: [
          { id: 'nivel12', label: 'Nivel 1-2: Reacción / Aprendizaje', shortLabel: 'Reacción / Aprendizaje', description: 'Encuesta de satisfacción y evaluación de conocimientos al cerrar el curso', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'nivel3', label: 'Nivel 3: Comportamiento en Cargo', shortLabel: 'Transferencia', description: 'Observación de aplicación práctica en la rutina laboral semanas después', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'nivel4', label: 'Nivel 4: Resultados / ROI', shortLabel: 'Impacto / ROI', description: 'Efecto medible en indicadores de productividad, calidad o ingresos', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Encuesta de cierre donde el 94% calificó positivamente la claridad del instructor y el material didáctico.', category: 'nivel12', feedback: '¡Correcto! Mide la percepción y satisfacción inmediata (Nivel 1 Reacción).' },
          { id: '2', prompt: 'Lista de chequeo aplicada 30 días después en planta verificando que los operarios calibran la máquina correctamente.', category: 'nivel3', feedback: '¡Exacto! Evalúa la transferencia real de habilidades al puesto de trabajo (Nivel 3).' },
          { id: '3', prompt: 'Reducción del 65% en quejas mensuales de clientes y retorno financiero del 180% sobre el presupuesto del curso.', category: 'nivel4', feedback: '¡Muy bien! Cuantifica el impacto directo en los objetivos organizacionales (Nivel 4/ROI).' },
          { id: '4', prompt: 'Examen práctico al finalizar la sesión de Excel donde los asistentes aprueban con promedio de 88/100.', category: 'nivel12', feedback: '¡Correcto! Verifica la adquisición inmediata del conocimiento (Nivel 2 Aprendizaje).' },
          { id: '5', prompt: 'Observación de supervisores confirmando que los asesores aplican el protocolo de escucha activa con clientes reales.', category: 'nivel3', feedback: '¡Exacto! Demuestra cambio de conducta laboral sostenida.' },
          { id: '6', prompt: 'Disminución de accidentes laborales en bodega en un 40% durante el semestre posterior al entrenamiento SST.', category: 'nivel4', feedback: '¡Correcto! Representa un resultado organizacional tangible.' }
        ]
      }
    },
    {
      id: 'rap3',
      code: 'RAP 03',
      shortName: 'Desempeño, Nómina y Clima',
      title: 'RAP 3: Evaluación del Desempeño, Nómina y Relaciones Laborales',
      learningOutcome: 'Administrar la evaluación del desempeño 360°, novedades de nómina y prestaciones sociales conforme a la legislación laboral colombiana y el clima organizacional.',
      durationHours: 40,
      accentColor: '#00324D',
      evaluationKeyContent: 'Evaluación 360° y Sesgos, Nómina (Recargos, Prima, Cesantías, Seguridad Social), Debido Proceso Disciplinario, Ley 1010 y Ley 2101.',
      topics: [
        {
          id: 'c24_t3_1',
          title: '1. Evaluación del Desempeño y Clima Laboral',
          subtitle: 'Medición objetiva libre de sesgos cognitivos',
          keyConcept: 'La evaluación del desempeño integra logro de objetivos cuantitativos (metas) y demostración de competencias (comportamientos) mediante retroalimentación 360°.',
          content: [
            'Control de Sesgos: Evitar Efecto Halo (generalizar un rasgo), Tendencia Central (calificar todo medio) y Sesgo de Recencia.',
            'Clima y Convivencia: El Comité de Convivencia Laboral (Res. 652/2012) previene conductas de acoso bajo la Ley 1010 de 2006.',
            'Debido Proceso: Toda sanción disciplinaria exige citación previa, presentación de pruebas y derecho a descargos.'
          ],
          normativeReference: 'Ley 1010/2006, Resolución 652/2012 y Sentencia C-593/2014.'
        },
        {
          id: 'c24_t3_2',
          title: '2. Administración de Nómina y Prestaciones Sociales',
          subtitle: 'Liquidación de recargos, seguridad social y provisiones',
          keyConcept: 'El tecnólogo verifica la correcta liquidación de trabajo suplementario, aportes parafiscales/seguridad social y prestaciones legales.',
          content: [
            'Recargos CST: Hora Extra Diurna (+25%), Hora Extra Nocturna (+75%), Recargo Nocturno (+35%), Dominical/Festivo (+75%).',
            'Seguridad Social: Pensión 16% (12% empleador / 4% trabajador), Salud (8.5% empleador salvo exoneración Art. 114-1 ET / 4% trabajador) y ARL según clase de riesgo.',
            'Prestaciones: Prima de Servicios (Salario*Días/360), Cesantías (Salario*Días/360), Intereses (12% anual) y Vacaciones (Salario*Días/720).'
          ],
          normativeReference: 'Código Sustantivo del Trabajo y Ley 2101 de 2021.',
          tips: ['Recuerde que las vacaciones se liquidan sobre salario básico (sin auxilio de transporte), mientras prima y cesantías sí lo incluyen cuando aplica.']
        }
      ],
      questions: rap3Diff.Convergente,
      differentiatedQuestions: rap3Diff,
      simulator: {
        title: 'Simulador de Nómina, Prestaciones y Relaciones Laborales',
        subtitle: 'Clasifique cada concepto laboral en la categoría normativa correspondiente',
        instruction: 'Determine si cada elemento corresponde a Trabajo Suplementario/Recargo, Prestación Social / Seguridad Social o Gestión Disciplinaria y Clima:',
        categories: [
          { id: 'recargos', label: 'Recargos y Salario', shortLabel: 'Recargos/Salario', description: 'Horas extras, recargo nocturno, dominical y salario base', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'prestaciones', label: 'Prestaciones y Seg. Social', shortLabel: 'Prestaciones/SS', description: 'Prima, cesantías, intereses, vacaciones y aportes PILA', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'relaciones', label: 'Disciplina y Convivencia', shortLabel: 'Relaciones/SST', description: 'Debido proceso, descargos, Comité de Convivencia y 360°', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Pago adicional del 25% sobre la hora ordinaria por tiempo autorizado laborado después de la jornada diurna.', category: 'recargos', feedback: '¡Correcto! Corresponde a Hora Extra Diurna (+25% CST).' },
          { id: '2', prompt: 'Provisión anual equivalente a un mes de salario más el 12% anual de intereses por cada año laborado.', category: 'prestaciones', feedback: '¡Exacto! Describe las Cesantías y sus Intereses legales.' },
          { id: '3', prompt: 'Citar por escrito al colaborador para diligencia de descargos antes de imponer una suspensión.', category: 'relaciones', feedback: '¡Muy bien! Garantiza el debido proceso disciplinario constitucional.' },
          { id: '4', prompt: 'Aporte mensual a pensión del 16% del IBC distribuido 12% empleador y 4% trabajador.', category: 'prestaciones', feedback: '¡Correcto! Es un aporte obligatorio al Sistema General de Pensiones.' },
          { id: '5', prompt: 'Recargo del 35% por trabajar en horario ordinario nocturno posterior a las 9:00 p.m.', category: 'recargos', feedback: '¡Exacto! Corresponde al recargo nocturno ordinario del CST.' },
          { id: '6', prompt: 'Sesión confidencial del Comité de Convivencia Laboral para mediar conflictos y prevenir acoso.', category: 'relaciones', feedback: '¡Correcto! Mecanismo preventivo exigido por la Ley 1010 y Res. 652.' }
        ]
      }
    },
    {
      id: 'rap4',
      code: 'RAP 04',
      shortName: 'Indicadores, Retención y SST',
      title: 'RAP 4: Indicadores de Talento, Retención, Sucesión y SST',
      learningOutcome: 'Analizar indicadores de rotación, ausentismo y retención mediante People Analytics y gestionar planes de sucesión, offboarding ético y cumplimiento SG-SST.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Índice de Rotación, Tasa de Ausentismo, Matriz 9-Box de Sucesión, People Analytics, Ley 2191 Desconexión y SG-SST Decreto 1072.',
      topics: [
        {
          id: 'c24_t4_1',
          title: '1. People Analytics: Rotación, Ausentismo y Retención',
          subtitle: 'Indicadores cuantitativos para decisiones preventivas',
          keyConcept: 'Medir rotación, ausentismo y costo de reemplazo convierte a Talento Humano en socio estratégico del negocio.',
          content: [
            'Índice de Rotación: (Retiros del periodo / Promedio de colaboradores) * 100.',
            'Tasa de Ausentismo: (Horas de ausencia / Horas hombre programadas) * 100.',
            'eNPS y Retención de Cargos Críticos: Monitoreo temprano del compromiso y preparación de sucesores mediante matriz 9-Box.'
          ],
          normativeReference: 'People Analytics y Cuadro de Mando Integral (Perspectiva Aprendizaje).'
        },
        {
          id: 'c24_t4_2',
          title: '2. Bienestar, Desconexión Laboral y Cumplimiento SG-SST',
          subtitle: 'Sostenibilidad humana y cierre ético del ciclo laboral',
          keyConcept: 'El ciclo concluye con condiciones de trabajo seguras (Decreto 1072/2015), desconexión laboral (Ley 2191) y offboarding respetuoso.',
          content: [
            'SG-SST: Ciclo PHVA, COPASST, matriz de peligros, exámenes ocupacionales y plan de emergencias.',
            'Desconexión Laboral: Respeto al tiempo de descanso fuera de la jornada ordinaria.',
            'Offboarding Legal: Liquidación oportuna, examen de egreso, certificación laboral y entrevista de retiro.'
          ],
          normativeReference: 'Decreto 1072/2015, Ley 2191/2022 y CST Art. 57 y 64.'
        }
      ],
      questions: rap4Diff.Convergente,
      differentiatedQuestions: rap4Diff,
      simulator: {
        title: 'Simulador de Tablero People Analytics y Sucesión (9-Box)',
        subtitle: 'Clasifique cada situación en la acción gerencial de talento más acertada',
        instruction: 'Asocie cada diagnóstico de talento humano con su acción estratégica correspondiente: Retención / Sucesión, Control de Ausentismo y SST o Offboarding Legal:',
        categories: [
          { id: 'sucesion', label: 'Retención y Sucesión (9-Box)', shortLabel: 'Sucesión/Retención', description: 'Planes de carrera, cargos críticos y mitigación de rotación', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'sst', label: 'Bienestar, Ausentismo y SST', shortLabel: 'Bienestar/SST', description: 'Control de incapacidades, ergonomía, desconexión y COPASST', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'egreso', label: 'Offboarding y Cumplimiento Legal', shortLabel: 'Offboarding', description: 'Liquidación final, examen de egreso, paz y salvo y entrevista de salida', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Identificar mediante matriz 9-Box a los sucesores de alto potencial para cargos gerenciales críticos.', category: 'sucesion', feedback: '¡Correcto! Asegura continuidad del liderazgo y retención de talento clave.' },
          { id: '2', prompt: 'Garantizar el derecho a la desconexión laboral tras la jornada y realizar pausas activas supervisadas.', category: 'sst', feedback: '¡Exacto! Protege la salud física/mental y cumple Ley 2191 y Decreto 1072.' },
          { id: '3', prompt: 'Expedir orden de examen médico de egreso, certificación laboral y liquidación definitiva tras renuncia.', category: 'egreso', feedback: '¡Muy bien! Cierra el ciclo contractual cumpliendo el CST y evitando demandas.' },
          { id: '4', prompt: 'Analizar por área el pico de incapacidades de los lunes e intervenir condiciones ergonómicas de planta.', category: 'sst', feedback: '¡Correcto! Ataca las causas de salud y ausentismo laboral de manera preventiva.' },
          { id: '5', prompt: 'Implementar plan de desarrollo y ajuste competitivo al detectar rotación del 18% en asesores comerciales.', category: 'sucesion', feedback: '¡Exacto! Frena la fuga de talento reduciendo costos de reemplazo.' },
          { id: '6', prompt: 'Aplicar entrevista confidencial de retiro y paz y salvo de activos corporativos en el último día.', category: 'egreso', feedback: '¡Correcto! Recoge retroalimentación valiosa y protege los bienes de la empresa.' }
        ]
      }
    }
  ]
};
