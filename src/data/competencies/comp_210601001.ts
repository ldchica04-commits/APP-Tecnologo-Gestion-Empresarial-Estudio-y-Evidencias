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

const rap1Diff = makeQuestions('c01_r1', {
  Acomodador: [
    {
      scenario: 'La gerencia solicita enviar hoy mismo una comunicación externa formal a un proveedor notificando la terminación de contrato.',
      question: 'Según la GTC 185, ¿qué tipo de documento debe elaborar de inmediato?',
      options: [
        { id: 'a', text: 'Una Carta Comercial formal con código, fecha, destinatario, asunto, cuerpo cortés y firma autorizada.' },
        { id: 'b', text: 'Un memorando informal escrito a mano sin registro.' },
        { id: 'c', text: 'Un mensaje de texto personal sin radicado.' },
        { id: 'd', text: 'Una circular general dirigida a todos los empleados.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las comunicaciones externas formales se elaboran como Carta según la GTC 185.',
      competencyStandard: 'NTC GTC 185 Documentación Organizacional.'
    },
    {
      scenario: 'Durante una reunión extraordinaria de compras se deciden ajustes de presupuesto y el secretario está ausente.',
      question: '¿Cómo debe proceder para dar validez documental al encuentro?',
      options: [
        { id: 'a', text: 'Registrar asistentes, orden del día, decisiones y compromisos para redactar el Acta conforme a GTC 185.' },
        { id: 'b', text: 'No registrar nada por ausencia del secretario.' },
        { id: 'c', text: 'Emitir un certificado laboral en lugar del acta.' },
        { id: 'd', text: 'Redactar compromisos inventados al día siguiente.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Acta deja constancia verificable de lo tratado y acordado en reuniones formales.',
      competencyStandard: 'GTC 185 Elaboración de Actas.'
    },
    {
      scenario: 'Un cliente reclama porque recibió una carta corporativa con errores de ortografía y sin número de radicado.',
      question: '¿Qué medida inmediata corrige el incidente?',
      options: [
        { id: 'a', text: 'Emitir carta aclaratoria en plantilla GTC 185 con radicado y activar revisión previa de estilo.' },
        { id: 'b', text: 'Bloquear el correo del cliente.' },
        { id: 'c', text: 'Culpar al procesador de texto.' },
        { id: 'd', text: 'Dejar de responder comunicaciones.' }
      ],
      correctOptionId: 'a',
      explanation: 'La imagen corporativa exige calidad formal, ortográfica y trazabilidad documental.',
      competencyStandard: 'Calidad en Producción Documental.'
    },
    {
      scenario: 'Se requiere avisar hoy a los 120 empleados sobre un cambio temporal de horario por mantenimiento eléctrico.',
      question: '¿Cuál documento interno de difusión general es el más adecuado según GTC 185?',
      options: [
        { id: 'a', text: 'Una Circular Interna dirigida a todo el personal con fecha, asunto y firma.' },
        { id: 'b', text: 'Un certificado individual de salario.' },
        { id: 'c', text: 'Una carta notarial externa.' },
        { id: 'd', text: 'Una hoja de vida corporativa.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Circular comunica avisos de interés general simultáneamente a varios destinatarios.',
      competencyStandard: 'GTC 185 Circulares Organizacionales.'
    },
    {
      scenario: 'Un trabajador pide con urgencia una Certificación Laboral para trámite bancario hoy.',
      question: '¿Qué información verídica debe validar antes de emitirla?',
      options: [
        { id: 'a', text: 'Nombre completo, documento, cargo, tipo de contrato, fecha de ingreso y salario validados contra nómina.' },
        { id: 'b', text: 'Solo el apodo del trabajador y un monto aproximado.' },
        { id: 'c', text: 'Faltas disciplinarias confidenciales.' },
        { id: 'd', text: 'Firmarla sin verificar en Talento Humano.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las certificaciones acreditan hechos reales verificables en registros oficiales.',
      competencyStandard: 'GTC 185 Certificados y Constancias.'
    }
  ],
  Divergente: [
    {
      scenario: 'Un memorando interno dice: "Por su ineptitud reiterada, quedan advertidos de sanción si vuelven a fallar".',
      question: 'Desde la comunicación asertiva y la GTC 185, ¿por qué es inadecuado este tono?',
      options: [
        { id: 'a', text: 'Usa lenguaje agresivo en vez de un tono objetivo, cortés, respetuoso y orientado al cumplimiento.' },
        { id: 'b', text: 'Debería escribirse en mayúsculas sostenidas.' },
        { id: 'c', text: 'Los memorandos no llevan fecha.' },
        { id: 'd', text: 'Falta incluir insultos específicos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La GTC 185 exige cortesía, claridad, objetividad y respeto hacia el interlocutor.',
      competencyStandard: 'Redacción Asertiva y Estilo GTC 185.'
    },
    {
      scenario: 'Al renovar plantillas documentales, se busca que clientes de distintas regiones comprendan fácilmente los comunicados.',
      question: '¿Qué beneficio aporta la redacción en lenguaje claro?',
      options: [
        { id: 'a', text: 'Evita ambigüedades, reduce reclamos por malentendidos y fortalece la confianza.' },
        { id: 'b', text: 'Anula la validez legal del documento.' },
        { id: 'c', text: 'Aumenta los costos de archivo.' },
        { id: 'd', text: 'Impide usar radicados.' }
      ],
      correctOptionId: 'a',
      explanation: 'La claridad permite comprensión inmediata sin malentendidos.',
      competencyStandard: 'Comunicación Empresarial Clara.'
    },
    {
      scenario: 'Dos áreas entregan informes ejecutivos con formatos y estilos completamente dispares.',
      question: '¿Qué solución colaborativa estandariza la producción documental?',
      options: [
        { id: 'a', text: 'Construir un manual de estilo y plantillas unificadas GTC 185 socializadas con todos los equipos.' },
        { id: 'b', text: 'Prohibir informes a una de las áreas.' },
        { id: 'c', text: 'Aceptar documentos sin estructura ni portada.' },
        { id: 'd', text: 'Contratar redactor externo para cada correo.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las plantillas corporativas garantizan identidad visual, coherencia y ahorro de tiempo.',
      competencyStandard: 'Estandarización Documental.'
    },
    {
      scenario: 'Un acta de comité omite las salvedades expresadas por dos miembros y solo registra la postura del director.',
      question: '¿Qué principio documental se vulnera?',
      options: [
        { id: 'a', text: 'La fidelidad e imparcialidad del registro frente a los acuerdos y salvedades de la sesión.' },
        { id: 'b', text: 'El margen derecho de la página.' },
        { id: 'c', text: 'El uso de papel oficio.' },
        { id: 'd', text: 'Ninguno, las actas son subjetivas.' }
      ],
      correctOptionId: 'a',
      explanation: 'El acta debe reflejar fielmente decisiones, votos y constancias planteadas.',
      competencyStandard: 'Ética y Fidelidad en Actas.'
    },
    {
      scenario: 'La empresa envía cartas corporativas en PDF por correo electrónico.',
      question: '¿Qué debe cuidarse para conservar el estándar formal de la GTC 185?',
      options: [
        { id: 'a', text: 'Membrete institucional, firma autorizada, radicado, márgenes limpios y asunto descriptivo.' },
        { id: 'b', text: 'Enviar capturas de pantalla borrosas.' },
        { id: 'c', text: 'Omitir el nombre del remitente.' },
        { id: 'd', text: 'Escribir todo el cuerpo en el asunto del correo.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los documentos electrónicos conservan los mismos requisitos estructurales de la GTC 185.',
      competencyStandard: 'Documentos Electrónicos GTC 185.'
    }
  ],
  Convergente: [
    {
      scenario: 'Al configurar la plantilla oficial de Carta Comercial bajo la Guía Técnica Colombiana GTC 185.',
      question: '¿Cuáles son los márgenes estándar recomendados?',
      options: [
        { id: 'a', text: 'Superior: 3 a 4 cm; Inferior: 2 a 3 cm; Izquierdo: 3 a 4 cm; Derecho: 2 a 3 cm.' },
        { id: 'b', text: '0.5 cm en todos los bordes.' },
        { id: 'c', text: '8 cm a la derecha y 1 cm a la izquierda.' },
        { id: 'd', text: 'No existen recomendaciones de márgenes.' }
      ],
      correctOptionId: 'a',
      explanation: 'La GTC 185 define márgenes equilibrados (sup/izq 3-4 cm, inf/der 2-3 cm).',
      competencyStandard: 'Especificaciones Técnicas GTC 185.'
    },
    {
      scenario: 'Una carta tiene 14 líneas de texto en el cuerpo y un destinatario único.',
      question: 'Según la GTC 185, ¿cómo se clasifica por extensión?',
      options: [
        { id: 'a', text: 'Carta mediana (entre 101 y 200 palabras / 11-20 líneas), a interlineado sencillo.' },
        { id: 'b', text: 'Informe extenso.' },
        { id: 'c', text: 'Memorando breve.' },
        { id: 'd', text: 'Certificado laboral.' }
      ],
      correctOptionId: 'a',
      explanation: 'La GTC 185 clasifica las cartas en cortas, medianas y largas según extensión.',
      competencyStandard: 'Estilos y Extensión GTC 185.'
    },
    {
      scenario: 'Se deben generar 400 cartas personalizadas desde una tabla de Excel y una plantilla de texto.',
      question: '¿Qué herramienta ofimática automatiza el proceso sin errores de digitación?',
      options: [
        { id: 'a', text: 'Combinación de correspondencia (Mail Merge) vinculando campos dinámicos.' },
        { id: 'b', text: 'Copiar y pegar manualmente los 400 nombres.' },
        { id: 'c', text: 'Escribir las 400 cartas a mano.' },
        { id: 'd', text: 'Imprimir espacios en blanco para llenar con esfero.' }
      ],
      correctOptionId: 'a',
      explanation: 'La combinación de correspondencia agiliza envíos masivos manteniendo precisión.',
      competencyStandard: 'Producción Documental Automatizada.'
    },
    {
      scenario: 'Un Memorando de la dependencia 120 con consecutivo 045 se emite en Medellín el 15 de mayo de 2026.',
      question: '¿Qué formato de código y fecha cumple correctamente la GTC 185?',
      options: [
        { id: 'a', text: 'Código: 120-045 · Medellín, 15 de mayo de 2026.' },
        { id: 'b', text: 'Código: xxx · 15/5/26 aprox.' },
        { id: 'c', text: 'Sin código · Mayo quince.' },
        { id: 'd', text: 'Solo la hora sin año.' }
      ],
      correctOptionId: 'a',
      explanation: 'La GTC 185 exige ciudad, fecha completa (mes en minúscula, año 4 dígitos) y código numérico.',
      competencyStandard: 'Codificación y Datación GTC 185.'
    },
    {
      scenario: 'Un informe administrativo tiene 18 páginas, portada, tabla de contenido, cuerpo y conclusiones.',
      question: '¿Cómo se clasifica según la GTC 185?',
      options: [
        { id: 'a', text: 'Informe Extenso (más de 10 páginas, con páginas preliminares y material complementario).' },
        { id: 'b', text: 'Resumen ejecutivo.' },
        { id: 'c', text: 'Memorando corto.' },
        { id: 'd', text: 'Constancia de asistencia.' }
      ],
      correctOptionId: 'a',
      explanation: 'La GTC 185 distingue resumen ejecutivo (1-3 pág.), informe corto (hasta 10) e informe extenso (>10).',
      competencyStandard: 'Clasificación de Informes GTC 185.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La GTC 185 diferencia los documentos comunicativos internos y externos.',
      question: '¿Cuál es la diferencia conceptual entre Carta y Memorando?',
      options: [
        { id: 'a', text: 'La Carta es comunicación formal principalmente externa; el Memorando es estrictamente interno entre áreas o colaboradores.' },
        { id: 'b', text: 'El Memorando es solo para clientes y la Carta para empleados.' },
        { id: 'c', text: 'La Carta no lleva firma.' },
        { id: 'd', text: 'Son sinónimos exactos.' }
      ],
      correctOptionId: 'a',
      explanation: 'El memorando atiende comunicación interna; la carta se orienta a relaciones organizacionales externas.',
      competencyStandard: 'Taxonomía Documental GTC 185.'
    },
    {
      scenario: 'La norma GTC 185 distingue entre Certificado y Constancia.',
      question: '¿Cuál definición es técnicamente exacta?',
      options: [
        { id: 'a', text: 'El Certificado acredita hechos solemnes de carácter probatorio; la Constancia describe hechos o eventos ocurridos sin solemnidad adicional.' },
        { id: 'b', text: 'El Certificado solo lo emiten bancos.' },
        { id: 'c', text: 'La Constancia nunca lleva fecha.' },
        { id: 'd', text: 'Ambos sirven para anular facturas.' }
      ],
      correctOptionId: 'a',
      explanation: 'El certificado es documento probatorio solemne; la constancia declara hechos o asistencia.',
      competencyStandard: 'GTC 185 Cap. 8.'
    },
    {
      scenario: 'En redacción comercial aplican reglas de cortesía y tratamiento protocolario.',
      question: '¿Qué exige la unidad de estilo respecto al tratamiento en una carta?',
      options: [
        { id: 'a', text: 'Coherencia gramatical: mantener trato formal de "usted" desde el saludo hasta la despedida.' },
        { id: 'b', text: 'Mezclar saludo formal con despedida coloquial.' },
        { id: 'c', text: 'Tutear obligatoriamente en documentos jurídicos.' },
        { id: 'd', text: 'Omitir saludo y despedida.' }
      ],
      correctOptionId: 'a',
      explanation: 'La unidad de estilo exige coherencia de tratamiento entre encabezamiento, cuerpo y cierre.',
      competencyStandard: 'Protocolo Redaccional GTC 185.'
    },
    {
      scenario: 'Los compromisos registrados en un Acta deben permitir seguimiento en la siguiente reunión.',
      question: '¿Qué elementos estructurales garantizan su auditabilidad?',
      options: [
        { id: 'a', text: 'Actividad comprometida, nombre del responsable y fecha límite de cumplimiento.' },
        { id: 'b', text: 'Frases generales sin responsables.' },
        { id: 'c', text: 'Solo la hora del refrigerio.' },
        { id: 'd', text: 'Acuerdos verbales no escritos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Todo compromiso en acta define qué, quién y cuándo.',
      competencyStandard: 'GTC 185 Cap. 6 Actas.'
    },
    {
      scenario: 'La Hoja de Vida Corporativa forma parte del repertorio de la GTC 185.',
      question: '¿Cuál es su propósito organizacional?',
      options: [
        { id: 'a', text: 'Estandarizar datos personales, formación, experiencia y referencias verificables para selección o contratación.' },
        { id: 'b', text: 'Reemplazar el contrato laboral.' },
        { id: 'c', text: 'Servir como factura comercial.' },
        { id: 'd', text: 'Registrar egresos contables.' }
      ],
      correctOptionId: 'a',
      explanation: 'Resume verazmente la trayectoria e idoneidad del talento humano.',
      competencyStandard: 'GTC 185 Hoja de Vida Corporativa.'
    }
  ]
});

const rap2Diff = makeQuestions('c01_r2', {
  Acomodador: [
    {
      scenario: 'Encuentra 30 cajas con contratos y facturas en el piso de un sótano húmedo sin rotular.',
      question: '¿Cuál es la primera acción operativa urgente?',
      options: [
        { id: 'a', text: 'Trasladar las cajas a un espacio seco y ventilado e iniciar clasificación por series documentales.' },
        { id: 'b', text: 'Botar a la basura los papeles húmedos.' },
        { id: 'c', text: 'Dejarlas en el piso otro mes.' },
        { id: 'd', text: 'Mezclarlas aún más.' }
      ],
      correctOptionId: 'a',
      explanation: 'La conservación preventiva protege primero los documentos de riesgos físicos antes de clasificar.',
      competencyStandard: 'Conservación Documental Ley 594.'
    },
    {
      scenario: 'Gerencia exige hoy el contrato de un proveedor de 2022 pero las carpetas no tienen rótulos.',
      question: '¿Qué instrumento archivístico permite ubicar rápidamente el expediente?',
      options: [
        { id: 'a', text: 'El Formato Único de Inventario Documental (FUID) y la Tabla de Retención Documental (TRD).' },
        { id: 'b', text: 'Abrir cajas al azar por tres días.' },
        { id: 'c', text: 'Pedir un contrato nuevo inventado.' },
        { id: 'd', text: 'Consultar la planilla de aseo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El FUID ubica caja, carpeta, serie y posición topográfica del expediente.',
      competencyStandard: 'Instrumentos Archivísticos AGN.'
    },
    {
      scenario: 'Un auxiliar perfora documentos originales con ganchos metálicos oxidables.',
      question: '¿Qué corrección inmediata exige la norma archivística?',
      options: [
        { id: 'a', text: 'Retirar ganchos metálicos y usar material plástico y carpetas desacidificadas.' },
        { id: 'b', text: 'Poner más grapas metálicas.' },
        { id: 'c', text: 'Pegar folios con cinta adhesiva común.' },
        { id: 'd', text: 'Doblar los folios en cuatro.' }
      ],
      correctOptionId: 'a',
      explanation: 'El metal oxidado y cintas corrientes deterioran químicamente el papel.',
      competencyStandard: 'Conservación Física de Documentos.'
    },
    {
      scenario: 'Los archivadores de oficina están al 100% de capacidad y llegan nuevos expedientes de 2026.',
      question: '¿Qué procedimiento resuelve el espacio sin perder documentos vigentes?',
      options: [
        { id: 'a', text: 'Ejecutar transferencia documental primaria al Archivo Central según los tiempos de la TRD.' },
        { id: 'b', text: 'Vender archivos recientes como reciclaje.' },
        { id: 'c', text: 'Apilar carpetas en el pasillo.' },
        { id: 'd', text: 'Botar facturas de hace 2 años.' }
      ],
      correctOptionId: 'a',
      explanation: 'La transferencia primaria traslada documentos semiactivos al Archivo Central.',
      competencyStandard: 'Transferencias Documentales TRD.'
    },
    {
      scenario: 'Una carpeta superó los 250 folios y se está rompiendo por el lomo.',
      question: '¿Qué acción práctica aplica?',
      options: [
        { id: 'a', text: 'Dividir en una segunda carpeta (Tomo 2 de 2) conservando la foliación continua.' },
        { id: 'b', text: 'Arrancar hojas antiguas.' },
        { id: 'c', text: 'Amarrarla con cuerda plástica apretada.' },
        { id: 'd', text: 'Dejarla abierta.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las carpetas no deben exceder ~200 folios; se abren tomos consecutivos manteniendo la foliación.',
      competencyStandard: 'Ordenación y Foliación Documental.'
    }
  ],
  Divergente: [
    {
      scenario: 'Cada empleado nombra carpetas por su nombre propio ("Carpeta de Juan") en lugar de procesos.',
      question: '¿Por qué es valioso concertar un Cuadro de Clasificación Documental (CCD)?',
      options: [
        { id: 'a', text: 'Asegura que cualquier persona encuentre expedientes por función/serie sin depender de una sola memoria.' },
        { id: 'b', text: 'Prohíbe el trabajo colaborativo.' },
        { id: 'c', text: 'Permite desorden intencional.' },
        { id: 'd', text: 'Solo aplica a bibliotecas.' }
      ],
      correctOptionId: 'a',
      explanation: 'El CCD convierte los documentos en memoria institucional accesible.',
      competencyStandard: 'Principio de Procedencia.'
    },
    {
      scenario: 'El equipo ve la foliación como una tarea tediosa e innecesaria.',
      question: '¿Cómo sensibilizar sobre su importancia real?',
      options: [
        { id: 'a', text: 'Explicar que protege la integridad probatoria en auditorías, evita pérdida de folios y agiliza consultas jurídicas.' },
        { id: 'b', text: 'Permitir omitir la foliación.' },
        { id: 'c', text: 'Foliar solo la primera hoja.' },
        { id: 'd', text: 'Imponer multas sin explicar.' }
      ],
      correctOptionId: 'a',
      explanation: 'Comprender el valor legal fomenta disciplina archivística.',
      competencyStandard: 'Cultura de Gestión Documental.'
    },
    {
      scenario: 'El comité de archivo valora qué series pasan a Conservación Total (CT).',
      question: '¿Qué criterio orienta esta selección?',
      options: [
        { id: 'a', text: 'Preservar documentos con valor secundario (histórico, científico, cultural o constitutivo).' },
        { id: 'b', text: 'Guardar solo recibos de cafetería.' },
        { id: 'c', text: 'Destruir todo lo mayor de 5 años.' },
        { id: 'd', text: 'Conservar solo volantes publicitarios.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los documentos de valor secundario testimonian la historia e identidad institucional.',
      competencyStandard: 'Valoración Documental Ley 594.'
    },
    {
      scenario: 'En la empresa conviven expedientes físicos y carpetas digitales sin estructura común.',
      question: '¿Qué enfoque integrador facilita la consulta?',
      options: [
        { id: 'a', text: 'Aplicar las mismas series y subseries de la TRD tanto al archivo físico como al digital.' },
        { id: 'b', text: 'Mantener clasificaciones opuestas.' },
        { id: 'c', text: 'Imprimir todos los correos.' },
        { id: 'd', text: 'Borrar archivos digitales cada viernes.' }
      ],
      correctOptionId: 'a',
      explanation: 'La homología física-digital bajo una sola TRD unifica la gestión documental.',
      competencyStandard: 'Gestión Documental Híbrida.'
    },
    {
      scenario: 'Se adecua un depósito para el Archivo Central.',
      question: '¿Qué condiciones protegen documentos y salud del personal?',
      options: [
        { id: 'a', text: 'Humedad estable, sin luz UV directa, estantería metálica segura y ventilación adecuada.' },
        { id: 'b', text: 'Sótanos inundables sin ventilación.' },
        { id: 'c', text: 'Estanterías de madera húmeda.' },
        { id: 'd', text: 'Depósito junto a químicos inflamables.' }
      ],
      correctOptionId: 'a',
      explanation: 'El control ambiental evita hongos, deterioro y riesgos laborales.',
      competencyStandard: 'Acuerdo 049 de 2000 AGN.'
    }
  ],
  Convergente: [
    {
      scenario: 'Según TRD, "Contratos" dura 2 años en Gestión y 8 años en Central. Un contrato cerró el 1 de enero de 2026.',
      question: '¿En qué años se realiza la transferencia primaria y la disposición final?',
      options: [
        { id: 'a', text: 'Transferencia primaria en 2028 y disposición final en 2036.' },
        { id: 'b', text: 'Transferencia en 2026 y eliminación en 2027.' },
        { id: 'c', text: 'Transferencia en 2034 y disposición en 2028.' },
        { id: 'd', text: 'Permanece siempre en oficina.' }
      ],
      correctOptionId: 'a',
      explanation: '2026 + 2 = 2028 (Gestión -> Central); 2028 + 8 = 2036 (Disposición Final).',
      competencyStandard: 'Aplicación de Tiempos TRD.'
    },
    {
      scenario: 'Una carpeta tiene 145 hojas escritas por una cara y 10 hojas impresas por ambas caras.',
      question: '¿Cuántos folios numerados se registran en total?',
      options: [
        { id: 'a', text: '155 folios (se numera cada hoja por su cara recta del 1 al 155).' },
        { id: 'b', text: '165 páginas.' },
        { id: 'c', text: '145 folios.' },
        { id: 'd', text: '310 folios.' }
      ],
      correctOptionId: 'a',
      explanation: 'En archivística se folia por hoja (145 + 10 = 155), no por página.',
      competencyStandard: 'Reglas de Foliación AGN.'
    },
    {
      scenario: 'Un expediente laboral reúne documentos de 2020 a 2026.',
      question: '¿En qué orden cronológico deben disponerse los folios al abrir la carpeta?',
      options: [
        { id: 'a', text: 'Del documento más antiguo (folio 1, 2020) al más reciente al final.' },
        { id: 'b', text: 'Por orden alfabético de quien firmó.' },
        { id: 'c', text: 'Por tamaño de papel.' },
        { id: 'd', text: 'Sin orden específico.' }
      ],
      correctOptionId: 'a',
      explanation: 'El orden original cronológico sigue la secuencia natural del trámite.',
      competencyStandard: 'Principio de Orden Original.'
    },
    {
      scenario: 'El Código de Comercio y la Ley 962 de 2005 (Art. 28) fijan la conservación mínima de libros y soportes contables.',
      question: '¿Cuál es ese plazo mínimo legal?',
      options: [
        { id: 'a', text: '10 años contados desde el cierre o último asiento.' },
        { id: 'b', text: '6 meses.' },
        { id: 'c', text: '2 años.' },
        { id: 'd', text: '1 año.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los soportes contables y papeles comerciales tienen retención mínima de 10 años.',
      competencyStandard: 'Normativa Comercial de Retención.'
    },
    {
      scenario: 'Cada caja X-200 almacena 5 carpetas de 200 folios. Se transferirán 12.000 folios.',
      question: '¿Cuántas cajas se requieren?',
      options: [
        { id: 'a', text: '12 cajas (60 carpetas / 5 por caja).' },
        { id: 'b', text: '60 cajas.' },
        { id: 'c', text: '3 cajas.' },
        { id: 'd', text: '24 cajas.' }
      ],
      correctOptionId: 'a',
      explanation: '12.000 / 200 = 60 carpetas; 60 / 5 = 12 cajas.',
      competencyStandard: 'Planeación de Unidades de Conservación.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La Ley 594 de 2000 establece el Ciclo Vital de los Documentos.',
      question: '¿Cuáles son sus tres etapas?',
      options: [
        { id: 'a', text: 'Archivo de Gestión, Archivo Central y Archivo Histórico.' },
        { id: 'b', text: 'Borrador, Impresión y Basura.' },
        { id: 'c', text: 'Compra, Venta y Cierre.' },
        { id: 'd', text: 'Público, Privado y Secreto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Art. 23 de la Ley 594: Gestión (activo), Central (semiactivo) e Histórico (permanente).',
      competencyStandard: 'Ley 594 de 2000 Art. 23.'
    },
    {
      scenario: 'Dos principios universales rigen toda organización archivística.',
      question: '¿Qué definen Procedencia y Orden Original?',
      options: [
        { id: 'a', text: 'Procedencia: no mezclar fondos o dependencias productoras; Orden Original: mantener la secuencia interna de producción.' },
        { id: 'b', text: 'Ordenar archivos por color de carpeta.' },
        { id: 'c', text: 'Agrupar sin importar quién produjo el documento.' },
        { id: 'd', text: 'Eliminar encabezados.' }
      ],
      correctOptionId: 'a',
      explanation: 'Preservan la autenticidad contextual y probatoria del archivo.',
      competencyStandard: 'Principios Universales de Archivística.'
    },
    {
      scenario: 'Una TRD define cuatro códigos oficiales de Disposición Final.',
      question: '¿Qué significan CT, E, M/D y S?',
      options: [
        { id: 'a', text: 'Conservación Total, Eliminación, Microfilmación/Digitalización y Selección.' },
        { id: 'b', text: 'Control, Entrada, Manejo y Salida.' },
        { id: 'c', text: 'PDF, DOC, XLS y JPG.' },
        { id: 'd', text: 'Planear, Hacer, Verificar y Actuar.' }
      ],
      correctOptionId: 'a',
      explanation: 'Son las siglas reglamentarias del formato oficial TRD del AGN.',
      competencyStandard: 'Acuerdo 004 de 2019 AGN.'
    },
    {
      scenario: 'En taxonomía archivística se distinguen Serie y Tipo Documental.',
      question: '¿Cuál relación es correcta?',
      options: [
        { id: 'a', text: 'La Serie agrupa documentos de un mismo asunto (Contratos); el Tipo Documental es cada pieza que la conforma (minuta, póliza, acta).' },
        { id: 'b', text: 'El Tipo Documental contiene a la Serie.' },
        { id: 'c', text: 'Son sinónimos.' },
        { id: 'd', text: 'La Serie solo es digital.' }
      ],
      correctOptionId: 'a',
      explanation: 'Jerarquía: Fondo -> Sección -> Serie -> Subserie -> Tipo Documental.',
      competencyStandard: 'Jerarquía Documental AGN.'
    },
    {
      scenario: 'Un grupo de documentos cumple su retención y la TRD indica Eliminación (E).',
      question: '¿Qué requisito previo es obligatorio antes de destruirlos?',
      options: [
        { id: 'a', text: 'Aprobación del Comité de Archivo, inventario y Acta de Eliminación Documental.' },
        { id: 'b', text: 'Botarlos sin registro.' },
        { id: 'c', text: 'Regalarlos a terceros.' },
        { id: 'd', text: 'No requiere acta.' }
      ],
      correctOptionId: 'a',
      explanation: 'Toda eliminación debe quedar soportada en inventario y acta aprobada.',
      competencyStandard: 'Procedimiento de Eliminación Documental.'
    }
  ]
});

const rap3Diff = makeQuestions('c01_r3', {
  Acomodador: [
    {
      scenario: 'Llega a Ventanilla Única una tutela judicial con plazo de 48 horas y la dejan en una bandeja sin radicar.',
      question: '¿Qué corrección inmediata aplica?',
      options: [
        { id: 'a', text: 'Radicarla de inmediato con sello de fecha/hora y escalarla urgente al área jurídica.' },
        { id: 'b', text: 'Esperar tres días.' },
        { id: 'c', text: 'Devolverla al mensajero.' },
        { id: 'd', text: 'Archivarla sin abrir.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ventanilla Única radica de inmediato y prioriza términos legales perentorios.',
      competencyStandard: 'Gestión de Comunicaciones Oficiales.'
    },
    {
      scenario: 'Al digitalizar 300 facturas, varias imágenes salieron cortadas e ilegibles en el valor total.',
      question: '¿Qué exige el control de calidad?',
      options: [
        { id: 'a', text: 'Re-escanear los folios defectuosos verificando mínimo 300 DPI y legibilidad completa antes de indexar.' },
        { id: 'b', text: 'Subir imágenes borrosas.' },
        { id: 'c', text: 'Destruir originales antes de revisar.' },
        { id: 'd', text: 'Digitar valores aproximados.' }
      ],
      correctOptionId: 'a',
      explanation: 'La digitalización certificada exige inspección de calidad al 100%.',
      competencyStandard: 'Control de Calidad en Digitalización.'
    },
    {
      scenario: 'Un colaborador intenta enviarse por correo personal una base de datos de clientes en Excel.',
      question: '¿Qué medida inmediata corresponde?',
      options: [
        { id: 'a', text: 'Bloquear la transferencia no autorizada, reportar el incidente y usar canales corporativos cifrados.' },
        { id: 'b', text: 'Permitirlo si promete borrarlo.' },
        { id: 'c', text: 'Subirlo a redes sociales.' },
        { id: 'd', text: 'Imprimirlo sin control.' }
      ],
      correctOptionId: 'a',
      explanation: 'Previene fuga de información y violación de datos personales.',
      competencyStandard: 'Seguridad de la Información.'
    },
    {
      scenario: 'El SGDEA cae temporalmente en la mañana y llegan 20 sobres físicos.',
      question: '¿Cómo opera la contingencia en recepción?',
      options: [
        { id: 'a', text: 'Registrar en planilla manual de contingencia con consecutivo y cargar al SGDEA al restablecerse.' },
        { id: 'b', text: 'Cerrar la recepción todo el día.' },
        { id: 'c', text: 'Recibir sin comprobante.' },
        { id: 'd', text: 'Rechazar mensajeros.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las planillas manuales trazables aseguran continuidad del servicio.',
      competencyStandard: 'Continuidad en Ventanilla Única.'
    },
    {
      scenario: 'Un usuario consulta un oficio radicado hace dos años sin recordar quién lo atendió.',
      question: '¿Cómo lo ubica en segundos el SGDEA?',
      options: [
        { id: 'a', text: 'Buscando por número de radicado, asunto, remitente o metadatos indexados.' },
        { id: 'b', text: 'Preguntando oficina por oficina.' },
        { id: 'c', text: 'Pidiendo que vuelva en un mes.' },
        { id: 'd', text: 'Inventando una respuesta.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los metadatos indexados permiten trazabilidad instantánea.',
      competencyStandard: 'Trazabilidad y Metadatos SGDEA.'
    }
  ],
  Divergente: [
    {
      scenario: 'La empresa adopta "Cero Papel", pero adultos mayores solicitan copia impresa en ventanilla.',
      question: '¿Cómo equilibrar sostenibilidad e inclusión?',
      options: [
        { id: 'a', text: 'Priorizar canales digitales por defecto manteniendo atención asistida e impresión cuando el usuario la necesite.' },
        { id: 'b', text: 'Negar el servicio a quien no tenga correo.' },
        { id: 'c', text: 'Abandonar la digitalización.' },
        { id: 'd', text: 'Cobrar multas por pedir papel.' }
      ],
      correctOptionId: 'a',
      explanation: 'La transformación digital responsable garantiza accesibilidad multicanal.',
      competencyStandard: 'Servicio Inclusivo.'
    },
    {
      scenario: 'Los mensajeros hacen filas de 30 minutos para radicar sobres.',
      question: '¿Qué innovación reduce esperas y errores?',
      options: [
        { id: 'a', text: 'Habilitar pre-radicación web con QR y buzón de radicación electrónica certificada.' },
        { id: 'b', text: 'Reducir atención a 1 hora diaria.' },
        { id: 'c', text: 'Dejar sobres sin radicar.' },
        { id: 'd', text: 'Eliminar radicados.' }
      ],
      correctOptionId: 'a',
      explanation: 'La pre-radicación agiliza recepción preservando trazabilidad.',
      competencyStandard: 'Innovación en Trámites.'
    },
    {
      scenario: 'Algunos directivos desconfían de la firma electrónica frente a la manuscrita.',
      question: '¿Cómo generar confianza organizacional?',
      options: [
        { id: 'a', text: 'Capacitar sobre la Ley 527 de 1999 y demostrar los certificados criptográficos de autenticidad.' },
        { id: 'b', text: 'Imprimir y volver a firmar en papel todo.' },
        { id: 'c', text: 'Pegar imágenes escaneadas sin seguridad.' },
        { id: 'd', text: 'Prohibir firmas electrónicas.' }
      ],
      correctOptionId: 'a',
      explanation: 'La pedagogía jurídica aclara la equivalencia funcional legal.',
      competencyStandard: 'Ley 527 de 1999.'
    },
    {
      scenario: 'Los departamentos nombran archivos como "final_ok_v2_definitivo.pdf".',
      question: '¿Qué acuerdo ordena los repositorios?',
      options: [
        { id: 'a', text: 'Adoptar nomenclatura estándar: Fecha_Dependencia_Tipo_Asunto_V01.pdf.' },
        { id: 'b', text: 'Usar emojis y apodos.' },
        { id: 'c', text: 'Guardar en escritorios locales.' },
        { id: 'd', text: 'Renombrar cada viernes al azar.' }
      ],
      correctOptionId: 'a',
      explanation: 'La nomenclatura uniforme evita duplicidades y facilita ordenación.',
      competencyStandard: 'Nomenclatura Digital.'
    },
    {
      scenario: 'La organización lanza un programa Cero Papel.',
      question: '¿Cómo motivar positivamente la adopción?',
      options: [
        { id: 'a', text: 'Visibilizar mensualmente las resmas ahorradas, promover revisión en pantalla y doble cara solo cuando aplique.' },
        { id: 'b', text: 'Retirar impresoras sin dar alternativas.' },
        { id: 'c', text: 'Descontar salario por hoja.' },
        { id: 'd', text: 'No comunicar avances.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los indicadores positivos de impacto ambiental fomentan cultura sostenible.',
      competencyStandard: 'Política Cero Papel.'
    }
  ],
  Convergente: [
    {
      scenario: 'El reparto de 1.200 comunicaciones bajó de 4 horas diarias a 1.2 horas con el SGDEA.',
      question: '¿Cuál es el porcentaje de reducción en tiempo?',
      options: [
        { id: 'a', text: '70% de reducción ( (4 - 1.2) / 4 = 70% ).' },
        { id: 'b', text: '30%.' },
        { id: 'c', text: '50%.' },
        { id: 'd', text: '28%.' }
      ],
      correctOptionId: 'a',
      explanation: '(4 - 1.2) / 4 * 100 = 70%.',
      competencyStandard: 'Eficiencia SGDEA.'
    },
    {
      scenario: 'Para digitalización probatoria y preservación a largo plazo.',
      question: '¿Qué formato y resolución mínima recomiendan los estándares AGN?',
      options: [
        { id: 'a', text: 'PDF/A (o TIFF sin pérdida) con resolución mínima de 300 DPI.' },
        { id: 'b', text: 'GIF a 72 DPI.' },
        { id: 'c', text: 'BMP a 50 DPI.' },
        { id: 'd', text: 'WEBP comprimido.' }
      ],
      correctOptionId: 'a',
      explanation: 'PDF/A a 300 DPI asegura legibilidad y preservación independiente de software.',
      competencyStandard: 'Estándares de Digitalización AGN.'
    },
    {
      scenario: 'Un escáner procesa 50 páginas/minuto. Deben digitalizarse 4.500 folios por una cara.',
      question: '¿Cuántos minutos de escaneo continuo toma el lote?',
      options: [
        { id: 'a', text: '90 minutos.' },
        { id: 'b', text: '45 minutos.' },
        { id: 'c', text: '180 minutos.' },
        { id: 'd', text: '225 minutos.' }
      ],
      correctOptionId: 'a',
      explanation: '4.500 / 50 = 90 minutos.',
      competencyStandard: 'Planeación de Digitalización.'
    },
    {
      scenario: 'En la radicación oficial de comunicaciones (Acuerdo 060 de 2001).',
      question: '¿Qué metadatos mínimos garantizan identificación única?',
      options: [
        { id: 'a', text: 'Consecutivo único, fecha y hora exacta, remitente/destinatario, folios y anexos.' },
        { id: 'b', text: 'Solo el nombre del mensajero.' },
        { id: 'c', text: 'Peso del sobre sin fecha.' },
        { id: 'd', text: 'Color de tinta.' }
      ],
      correctOptionId: 'a',
      explanation: 'Son los campos obligatorios para trazabilidad oficial.',
      competencyStandard: 'Acuerdo 060 de 2001 AGN.'
    },
    {
      scenario: 'Una empresa consumía 120 resmas/mes a $18.000 c/u y redujo el consumo en 65%.',
      question: '¿Cuál es el ahorro económico mensual directo?',
      options: [
        { id: 'a', text: '$1.404.000 mensuales (78 resmas * $18.000).' },
        { id: 'b', text: '$756.000.' },
        { id: 'c', text: '$2.160.000.' },
        { id: 'd', text: '$650.000.' }
      ],
      correctOptionId: 'a',
      explanation: '120 * 18.000 = 2.160.000; 65% de ahorro = $1.404.000.',
      competencyStandard: 'Indicadores Cero Papel.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La Ley 527 de 1999 regula mensajes de datos y firmas digitales en Colombia.',
      question: '¿Qué consagra el principio de Equivalencia Funcional?',
      options: [
        { id: 'a', text: 'Un mensaje de datos tiene la misma fuerza probatoria que un documento escrito si garantiza integridad, autenticidad y accesibilidad.' },
        { id: 'b', text: 'Ningún archivo digital es válido.' },
        { id: 'c', text: 'Solo los correos impresos valen.' },
        { id: 'd', text: 'No se requiere autenticación.' }
      ],
      correctOptionId: 'a',
      explanation: 'Equivalencia funcional equipara validez jurídica del documento electrónico y físico.',
      competencyStandard: 'Ley 527 de 1999.'
    },
    {
      scenario: 'Diferencia entre Firma Digitalizada y Firma Digital.',
      question: '¿Cuál es la distinción técnica y legal?',
      options: [
        { id: 'a', text: 'La Firma Digital usa criptografía y certificado válido garantizando autenticidad, integridad y no repudio; la digitalizada es solo imagen.' },
        { id: 'b', text: 'Son iguales ante un juez.' },
        { id: 'c', text: 'La digitalizada ofrece mayor seguridad.' },
        { id: 'd', text: 'La digital solo sirve para gráficos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Solo la firma digital criptográfica garantiza integridad y no repudio.',
      competencyStandard: 'Decreto 2364 de 2012.'
    },
    {
      scenario: 'Un SGDEA se diferencia de una carpeta compartida simple.',
      question: '¿Qué capacidades definen técnicamente a un SGDEA?',
      options: [
        { id: 'a', text: 'Radicación, metadatos, flujos de trabajo, aplicación de TRD, control de acceso y preservación.' },
        { id: 'b', text: 'Permitir borrado libre sin registro.' },
        { id: 'c', text: 'Editar fotografías.' },
        { id: 'd', text: 'Almacenar sin clasificación.' }
      ],
      correctOptionId: 'a',
      explanation: 'El SGDEA controla el ciclo de vida completo con trazabilidad normativa.',
      competencyStandard: 'Requisitos SGDEA.'
    },
    {
      scenario: 'La Preservación Digital a Largo Plazo evita pérdida de acceso futuro.',
      question: '¿Qué riesgo neutraliza?',
      options: [
        { id: 'a', text: 'Obsolescencia de formatos y software mediante formatos abiertos (PDF/A) y migración periódica.' },
        { id: 'b', text: 'Óxido de grapas metálicas.' },
        { id: 'c', text: 'Falta de tinta.' },
        { id: 'd', text: 'Exceso de fotocopias.' }
      ],
      correctOptionId: 'a',
      explanation: 'Protege la legibilidad futura de documentos electrónicos.',
      competencyStandard: 'ISO 14721 (OAIS).'
    },
    {
      scenario: 'El Acuerdo 060 de 2001 define la Ventanilla Única.',
      question: '¿Cuál es su función principal?',
      options: [
        { id: 'a', text: 'Centralizar recepción, radicación, registro, distribución y control de despacho de comunicaciones oficiales.' },
        { id: 'b', text: 'Vender estampillas.' },
        { id: 'c', text: 'Manejar caja menor.' },
        { id: 'd', text: 'Liquidar nómina.' }
      ],
      correctOptionId: 'a',
      explanation: 'Garantiza control único y trazabilidad de correspondencia.',
      competencyStandard: 'Acuerdo 060 de 2001 AGN.'
    }
  ]
});

const rap4Diff = makeQuestions('c01_r4', {
  Acomodador: [
    {
      scenario: 'Un ciudadano exige revisar historias clínicas y hojas de vida de empleados en ventanilla.',
      question: '¿Qué decisión inmediata exige la Ley 1581 de 2012?',
      options: [
        { id: 'a', text: 'Negar el acceso directo protegiendo datos personales/sensibles e indicar el canal formal.' },
        { id: 'b', text: 'Prestar las carpetas para fotografiar.' },
        { id: 'c', text: 'Leer salarios por teléfono.' },
        { id: 'd', text: 'Publicarlas en cartelera.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los datos personales y sensibles están protegidos por reserva legal.',
      competencyStandard: 'Ley 1581 de 2012.'
    },
    {
      scenario: 'Un cliente solicita eliminar su teléfono de listas comerciales.',
      question: '¿Qué procedimiento aplica?',
      options: [
        { id: 'a', text: 'Radicar el reclamo, verificar identidad y suprimir el dato en máximo 15 días hábiles.' },
        { id: 'b', text: 'Ignorar la solicitud.' },
        { id: 'c', text: 'Vender el número a terceros.' },
        { id: 'd', text: 'Cobrar por eliminarlo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El derecho de Habeas Data faculta a revocar autorización y suprimir datos.',
      competencyStandard: 'Derechos ARCO Ley 1581.'
    },
    {
      scenario: 'Al desechar borradores con cédulas y salarios, alguien los arroja enteros a la basura común.',
      question: '¿Qué corrección inmediata aplica?',
      options: [
        { id: 'a', text: 'Retirarlos y destruirlos con trituradora de corte cruzado antes de reciclar.' },
        { id: 'b', text: 'Usar el reverso para visitas.' },
        { id: 'c', text: 'Dejarlos en recepción.' },
        { id: 'd', text: 'Regalarlos como borrador.' }
      ],
      correctOptionId: 'a',
      explanation: 'La trituración cruzada previene robo de identidad y fuga de datos.',
      competencyStandard: 'Disposición Segura.'
    },
    {
      scenario: 'Un servidor sufre ataque de ransomware cifrando archivos compartidos.',
      question: '¿Qué acción de contingencia recupera la operación?',
      options: [
        { id: 'a', text: 'Aislar equipos de la red y restaurar desde copia de respaldo (backup) desconectada e íntegra.' },
        { id: 'b', text: 'Pagar rescate sin soporte técnico.' },
        { id: 'c', text: 'Formatear sin revisar copias.' },
        { id: 'd', text: 'Ocultar el incidente.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las copias aisladas (3-2-1) garantizan recuperación segura.',
      competencyStandard: 'Continuidad Documental.'
    },
    {
      scenario: 'Un practicante pide acceso de administrador a contratos y nómina.',
      question: '¿Qué principio de seguridad aplica?',
      options: [
        { id: 'a', text: 'Mínimo Privilegio: otorgar acceso solo a las series necesarias para su rol.' },
        { id: 'b', text: 'Dar la clave del gerente.' },
        { id: 'c', text: 'Permitir descarga masiva libre.' },
        { id: 'd', text: 'Usar una clave compartida grupal.' }
      ],
      correctOptionId: 'a',
      explanation: 'El acceso basado en roles reduce riesgos de filtración.',
      competencyStandard: 'ISO/IEC 27001 Control de Acceso.'
    }
  ],
  Divergente: [
    {
      scenario: 'Al redactar el Aviso de Privacidad en formularios de clientes.',
      question: '¿Qué enfoque genera confianza y cumplimiento?',
      options: [
        { id: 'a', text: 'Informar claramente finalidad, derechos del titular y canales de contacto antes de recolectar datos.' },
        { id: 'b', text: 'Esconder cláusulas en letra diminuta.' },
        { id: 'c', text: 'No pedir autorización.' },
        { id: 'd', text: 'Copiar textos sin adaptarlos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La transparencia exige consentimiento previo, expreso e informado.',
      competencyStandard: 'Principio de Transparencia Ley 1581.'
    },
    {
      scenario: 'Un colaborador comparte su contraseña para "agilizar" trámites.',
      question: '¿Por qué es clave concientizar sobre credenciales individuales?',
      options: [
        { id: 'a', text: 'Cada usuario responde por la trazabilidad de consultas y cambios en la bitácora de auditoría.' },
        { id: 'b', text: 'El sistema cobra por clic.' },
        { id: 'c', text: 'No importa si hay confianza.' },
        { id: 'd', text: 'Solo jefes tienen clave.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las cuentas individuales garantizan auditoría y responsabilidad.',
      competencyStandard: 'Cultura de Seguridad.'
    },
    {
      scenario: 'Se implementa política de escritorio limpio en atención al público.',
      question: '¿Qué hábito protege la confidencialidad?',
      options: [
        { id: 'a', text: 'Guardar expedientes con datos personales y bloquear la pantalla al ausentarse.' },
        { id: 'b', text: 'Dejar contratos abiertos en recepción.' },
        { id: 'c', text: 'Pegar claves en el monitor.' },
        { id: 'd', text: 'Prohibir computadores.' }
      ],
      correctOptionId: 'a',
      explanation: 'Evita accesos incidentales o exposición visual de datos.',
      competencyStandard: 'Buenas Prácticas ISO 27001.'
    },
    {
      scenario: 'Una entidad publica información de contratos respetando intimidad.',
      question: '¿Cómo armonizar transparencia y reserva de datos?',
      options: [
        { id: 'a', text: 'Publicar gestión contractual anonimizando o tachando datos privados/sensibles de terceros.' },
        { id: 'b', text: 'Publicar historias clínicas.' },
        { id: 'c', text: 'Ocultar toda contratación.' },
        { id: 'd', text: 'Ignorar derechos de petición.' }
      ],
      correctOptionId: 'a',
      explanation: 'La anonimización cumple transparencia sin vulnerar privacidad.',
      competencyStandard: 'Ley 1712 y Ley 1581.'
    },
    {
      scenario: 'Un coordinador renuncia y cambia de empleo.',
      question: '¿Qué práctica protege la memoria documental del área?',
      options: [
        { id: 'a', text: 'Entrega formal inventariada de archivos físicos y digitales mediante acta.' },
        { id: 'b', text: 'Borrar su correo institucional al salir.' },
        { id: 'c', text: 'Guardar archivos en cuentas personales.' },
        { id: 'd', text: 'Salir sin entregar cargo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El inventario de entrega evita expedientes huérfanos.',
      competencyStandard: 'Entrega Documental de Cargos.'
    }
  ],
  Convergente: [
    {
      scenario: 'Un titular radica una "Consulta" de datos personales bajo Ley 1581 (Art. 14).',
      question: '¿Cuál es el plazo legal máximo de respuesta?',
      options: [
        { id: 'a', text: '10 días hábiles desde su recibo (prorrogables hasta 5 días hábiles informando motivos).' },
        { id: 'b', text: '90 días calendario.' },
        { id: 'c', text: '1 año.' },
        { id: 'd', text: '24 horas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Art. 14 Ley 1581: 10 días hábiles para consultas.',
      competencyStandard: 'Términos Ley 1581.'
    },
    {
      scenario: 'Un titular presenta un "Reclamo" para corregir o suprimir un dato (Art. 15).',
      question: '¿Cuál es el término legal máximo para resolverlo?',
      options: [
        { id: 'a', text: '15 días hábiles (prorrogables hasta 8 días hábiles adicionales).' },
        { id: 'b', text: '2 días hábiles.' },
        { id: 'c', text: '60 días hábiles.' },
        { id: 'd', text: 'Sin límite de tiempo.' }
      ],
      correctOptionId: 'a',
      explanation: 'Art. 15 Ley 1581: 15 días hábiles para reclamos.',
      competencyStandard: 'Ley 1581 Art. 15.'
    },
    {
      scenario: 'Se aplica la regla de respaldo 3-2-1 a los archivos digitales.',
      question: '¿Qué significa exactamente 3-2-1?',
      options: [
        { id: 'a', text: '3 copias de los datos, en 2 medios diferentes, con 1 copia fuera de sitio (nube/sede alterna).' },
        { id: 'b', text: '3 carpetas en 2 discos del mismo PC.' },
        { id: 'c', text: 'Borrar cada 3 días.' },
        { id: 'd', text: '1 copia en 3 USB en el mismo cajón.' }
      ],
      correctOptionId: 'a',
      explanation: 'Protege contra fallas locales y desastres en la sede.',
      competencyStandard: 'Estrategias de Backup.'
    },
    {
      scenario: 'De 200 expedientes auditados, 190 tienen autorización firmada de datos personales.',
      question: '¿Cuál es el cumplimiento y qué procede con los 10 restantes?',
      options: [
        { id: 'a', text: '95% de cumplimiento; gestionar de inmediato las 10 autorizaciones faltantes.' },
        { id: 'b', text: '90%; no hacer nada.' },
        { id: 'c', text: '100%.' },
        { id: 'd', text: '80%.' }
      ],
      correctOptionId: 'a',
      explanation: '190 / 200 = 95%. Se requiere 100% de cobertura legal.',
      competencyStandard: 'Auditoría Habeas Data.'
    },
    {
      scenario: 'De 400 series: 80 son Públicas, 220 Internas y 100 Reservadas.',
      question: '¿Qué porcentaje requiere control estricto de acceso (Internas + Reservadas)?',
      options: [
        { id: 'a', text: '80% (320 de 400).' },
        { id: 'b', text: '20%.' },
        { id: 'c', text: '55%.' },
        { id: 'd', text: '25%.' }
      ],
      correctOptionId: 'a',
      explanation: '(220 + 100) / 400 = 80%.',
      competencyStandard: 'Clasificación de Seguridad.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La Ley 1581 de 2012 define categorías especiales de protección.',
      question: '¿Qué caracteriza a un Dato Sensible?',
      options: [
        { id: 'a', text: 'Afecta la intimidad o puede generar discriminación (salud, biometría, origen racial, religión, orientación política o sindical).' },
        { id: 'b', text: 'El nombre comercial de una empresa.' },
        { id: 'c', text: 'La dirección de una tienda.' },
        { id: 'd', text: 'El NIT societario.' }
      ],
      correctOptionId: 'a',
      explanation: 'Art. 5 Ley 1581: datos sensibles tienen prohibición general salvo excepciones legales.',
      competencyStandard: 'Ley 1581 Art. 5.'
    },
    {
      scenario: 'En ISO/IEC 27001, la tríada CID rige la seguridad documental.',
      question: '¿Qué significan sus tres pilares?',
      options: [
        { id: 'a', text: 'Confidencialidad, Integridad y Disponibilidad.' },
        { id: 'b', text: 'Copia, Impresión y Destrucción.' },
        { id: 'c', text: 'Comercio, Industria y Desarrollo.' },
        { id: 'd', text: 'Control, Inspección y Despacho.' }
      ],
      correctOptionId: 'a',
      explanation: 'Solo acceden autorizados, sin alteraciones y cuando se requiera.',
      competencyStandard: 'ISO/IEC 27001.'
    },
    {
      scenario: 'El Decreto 1377 de 2013 reglamenta obligaciones internas de privacidad.',
      question: '¿Qué documento debe adoptar y divulgar toda empresa que trate datos personales?',
      options: [
        { id: 'a', text: 'Política de Tratamiento de Datos Personales y Aviso de Privacidad.' },
        { id: 'b', text: 'Reglamento de cafetería.' },
        { id: 'c', text: 'Catálogo de precios.' },
        { id: 'd', text: 'Listado público de cédulas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Exigencia obligatoria del Decreto 1377.',
      competencyStandard: 'Decreto 1377 de 2013.'
    },
    {
      scenario: 'La Ley 1581 distingue Responsable y Encargado del Tratamiento.',
      question: '¿Cuál es la diferencia?',
      options: [
        { id: 'a', text: 'El Responsable decide finalidad y base de datos; el Encargado trata datos por cuenta del Responsable.' },
        { id: 'b', text: 'El Encargado es siempre el cliente.' },
        { id: 'c', text: 'El Responsable es solo el mensajero.' },
        { id: 'd', text: 'No hay diferencia.' }
      ],
      correctOptionId: 'a',
      explanation: 'Delimita responsabilidades frente a proveedores que procesan datos.',
      competencyStandard: 'Roles Legales Ley 1581.'
    },
    {
      scenario: 'Las Tablas de Control de Acceso (TCA) complementan las TRD.',
      question: '¿Qué determinan las TCA?',
      options: [
        { id: 'a', text: 'Qué perfiles tienen permisos de consulta, edición, impresión o reserva sobre cada serie documental.' },
        { id: 'b', text: 'El peso de las cajas.' },
        { id: 'c', text: 'Impuestos prediales.' },
        { id: 'd', text: 'Precios de venta.' }
      ],
      correctOptionId: 'a',
      explanation: 'Alinean seguridad de acceso con las series archivísticas.',
      competencyStandard: 'Tablas de Control de Acceso AGN.'
    }
  ]
});

export const COMP_210601001: CompetencyDefinition = {
  id: '210601001',
  code: '210601001',
  name: 'PRODUCIR LOS DOCUMENTOS QUE SE ORIGINEN DE LAS FUNCIONES ADMINISTRATIVAS, SIGUIENDO LA NORMA TÉCNICA Y LA LEGISLACIÓN VIGENTE',
  shortName: 'Producción y Gestión Documental',
  area: 'Gestión Documental y Archivo',
  description: 'Elaboración de comunicaciones empresariales bajo GTC 185, administración de archivos y TRD según Ley 594, digitalización SGDEA y seguridad de datos Ley 1581.',
  program: 'Tecnólogo en Gestión Empresarial',
  programCode: '621201',
  level: 'Tecnólogo',
  institution: 'SERVICIO NACIONAL DE APRENDIZAJE - SENA',
  totalHours: 160,
  passingScorePercentage: 70,
  normativeStandards: ['NTC GTC 185 ICONTEC', 'Ley 594 de 2000 (AGN)', 'Ley 527 de 1999', 'Ley 1581 de 2012 (Habeas Data)'],
  raps: [
    {
      id: 'rap1',
      code: 'RAP 01',
      shortName: 'Redacción y GTC 185',
      title: 'RAP 1: Redacción Empresarial y Norma GTC 185',
      learningOutcome: 'Elaborar documentos administrativos (cartas, memorandos, circulares, actas e informes) aplicando la Guía Técnica Colombiana GTC 185 y normas de redacción corporativa.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'GTC 185 (Carta, Memorando, Circular, Acta, Informe, Certificado vs Constancia), márgenes y redacción asertiva.',
      topics: [
        {
          id: 'c01_t1_1',
          title: '1. Tipología Documental Administrativa (GTC 185)',
          subtitle: 'Estructura y propósito de cada documento empresarial',
          keyConcept: 'La GTC 185 estandariza la presentación de cartas, memorandos, circulares, actas, informes, certificados y constancias en Colombia.',
          content: [
            'Carta: Comunicación formal externa con código, fecha, destinatario, asunto, cuerpo, despedida y firma.',
            'Memorando: Comunicación interna entre dependencias o colaboradores.',
            'Circular: Comunicación general dirigida simultáneamente a múltiples destinatarios.',
            'Acta: Registro oficial de lo tratado y acordado en reuniones formales.'
          ],
          normativeReference: 'Guía Técnica Colombiana GTC 185 (ICONTEC).',
          tips: ['Mantenga coherencia gramatical en el trato formal ("usted") desde el saludo hasta la despedida.']
        },
        {
          id: 'c01_t1_2',
          title: '2. Márgenes, Estilos y Certificaciones',
          subtitle: 'Presentación técnica y valor probatorio',
          keyConcept: 'Los márgenes estandarizados (3-4 cm sup/izq, 2-3 cm inf/der) y la distinción Certificado vs. Constancia aseguran rigor formal.',
          content: [
            'Certificado: Acredita hechos solemnes probatorios (estudios, vinculación, paz y salvo).',
            'Constancia: Describe hechos o asistencia sin solemnidad adicional.',
            'Combinación de correspondencia: Automatiza envíos personalizados desde bases de datos.'
          ],
          practicalExample: {
            title: 'Codificación Institucional',
            description: 'Un memorando de Talento Humano (120) usa código 120-045, ciudad y fecha: Medellín, 15 de mayo de 2026.'
          }
        }
      ],
      questions: rap1Diff.Convergente,
      differentiatedQuestions: rap1Diff,
      simulator: {
        title: 'Simulador de Tipología Documental GTC 185',
        subtitle: 'Seleccione el tipo de documento correcto para cada necesidad comunicativa',
        instruction: 'Analice la situación empresarial y asigne el documento estándar GTC 185 apropiado:',
        categories: [
          { id: 'carta', label: 'Carta / Circular', shortLabel: 'Carta / Circular', description: 'Comunicaciones formales externas o avisos masivos generales', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'memo', label: 'Memorando Interno', shortLabel: 'Memorando', description: 'Comunicaciones internas entre dependencias o colaboradores', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'acta_cert', label: 'Acta / Certificado', shortLabel: 'Acta / Certificado', description: 'Registro de reuniones formales o acreditación probatoria', colorClass: 'bg-indigo-50 border-indigo-300 text-indigo-900' },
        ],
        items: [
          { id: '1', prompt: 'Notificar formalmente a un proveedor externo la renovación de contrato anual de suministro.', category: 'carta', feedback: '¡Correcto! Al ser comunicación externa individual, corresponde elaborar una Carta.' },
          { id: '2', prompt: 'Solicitar internamente al área de Contabilidad el envío de soportes de caja menor.', category: 'memo', feedback: '¡Exacto! Es una comunicación de trabajo interna entre áreas (Memorando).' },
          { id: '3', prompt: 'Dejar constancia de acuerdos, votos y compromisos de la reunión del comité de calidad.', category: 'acta_cert', feedback: '¡Muy bien! Toda reunión formal se soporta mediante un Acta.' },
          { id: '4', prompt: 'Comunicar a los 180 empleados de planta las fechas de la jornada de vacunación.', category: 'carta', feedback: '¡Correcto! La difusión simultánea a todo el personal se realiza mediante Circular.' },
          { id: '5', prompt: 'Acreditar tiempo de servicio, cargo y salario de un trabajador para trámite bancario.', category: 'acta_cert', feedback: '¡Exacto! Es una acreditación laboral probatoria (Certificado Laboral).' },
          { id: '6', prompt: 'Solicitar informe semanal de novedades al coordinador de bodega dentro de la misma sede.', category: 'memo', feedback: '¡Correcto! Se gestiona internamente mediante Memorando formal.' }
        ]
      }
    },
    {
      id: 'rap2',
      code: 'RAP 02',
      shortName: 'TRD y Gestión de Archivo',
      title: 'RAP 2: Tablas de Retención Documental (TRD) y Archivo',
      learningOutcome: 'Organizar, foliar, inventariar y transferir archivos físicos aplicando la Ley 594 de 2000, principios archivísticos y TRD.',
      durationHours: 40,
      accentColor: '#007832',
      evaluationKeyContent: 'Ley 594 de 2000, Procedencia y Orden Original, Ciclo Vital, Foliación, FUID y Disposición Final (CT, E, M/D, S).',
      topics: [
        {
          id: 'c01_t2_1',
          title: '1. Ley 594 de 2000 y Ciclo Vital del Documento',
          subtitle: 'Archivo de Gestión, Central e Histórico',
          keyConcept: 'Todo documento transita por Gestión (activo), Central (semiactivo) e Histórico (permanente).',
          content: [
            'Principio de Procedencia: No mezclar documentos de distintas dependencias productoras.',
            'Principio de Orden Original: Respetar la secuencia cronológica de producción.',
            'Foliación: Numerar consecutivamente cada hoja por su cara recta con lápiz de mina negra.'
          ],
          normativeReference: 'Ley 594 de 2000 y Acuerdo 004 de 2019 AGN.'
        },
        {
          id: 'c01_t2_2',
          title: '2. Tablas de Retención Documental (TRD) y FUID',
          subtitle: 'Tiempos de retención y disposición final',
          keyConcept: 'La TRD fija los años en Gestión y Central y define su disposición final (CT, E, M/D, S).',
          content: [
            'CT (Conservación Total): Valor permanente histórico o institucional.',
            'E (Eliminación): Pérdida de valor administrativo y legal tras cumplir retención, previa acta.',
            'FUID: Formato Único de Inventario Documental.'
          ],
          normativeReference: 'Ley 962 de 2005 Art. 28 (10 años para papeles comerciales).'
        }
      ],
      questions: rap2Diff.Convergente,
      differentiatedQuestions: rap2Diff,
      simulator: {
        title: 'Simulador de Ciclo Vital y Disposición TRD',
        subtitle: 'Ubique cada expediente en su etapa del ciclo vital o disposición final',
        instruction: 'Analice el estado de cada serie documental y seleccione la fase o acción correspondiente:',
        categories: [
          { id: 'gestion', label: 'Archivo de Gestión (Activo)', shortLabel: 'Gestión', description: 'Documentos en trámite actual o consulta frecuente', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'central', label: 'Archivo Central (Semiactivo)', shortLabel: 'Central', description: 'Trámites cerrados en depósito por retención legal', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'final', label: 'Disposición Final (CT / E)', shortLabel: 'Disposición Final', description: 'Conservación Total o Eliminación autorizada por TRD', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
        ],
        items: [
          { id: '1', prompt: 'Contratos de clientes vigentes durante 2026 en consulta semanal por el área comercial.', category: 'gestion', feedback: '¡Correcto! Pertenecen al Archivo de Gestión.' },
          { id: '2', prompt: 'Comprobantes contables cerrados de 2021 que deben conservarse 10 años por norma comercial.', category: 'central', feedback: '¡Exacto! Cumplen su retención legal en el Archivo Central.' },
          { id: '3', prompt: 'Acta de constitución societaria tras cumplir 20 años de historia empresarial.', category: 'final', feedback: '¡Muy bien! Pasa a Conservación Total (CT).' },
          { id: '4', prompt: 'Solicitudes de permisos temporales de hace 4 años cuya TRD fija 2 años y Eliminación.', category: 'final', feedback: '¡Correcto! Procede a Eliminación con acta.' },
          { id: '5', prompt: 'Expedientes de selección de personal en curso este mes.', category: 'gestion', feedback: '¡Exacto! Son trámites activos en Archivo de Gestión.' },
          { id: '6', prompt: 'Historias laborales de extrabajadores retirados hace 5 años (retención 80 años).', category: 'central', feedback: '¡Correcto! Se custodian en Archivo Central.' }
        ]
      }
    },
    {
      id: 'rap3',
      code: 'RAP 03',
      shortName: 'Digitalización y SGDEA',
      title: 'RAP 3: Ventanilla Única y Gestión Electrónica (SGDEA)',
      learningOutcome: 'Administrar comunicaciones oficiales en Ventanilla Única, digitalización certificada y SGDEA bajo Ley 527 de 1999.',
      durationHours: 40,
      accentColor: '#00324D',
      evaluationKeyContent: 'Acuerdo 060 de 2001, Ley 527 de 1999 (Equivalencia Funcional y Firma Digital), PDF/A 300 DPI y SGDEA.',
      topics: [
        {
          id: 'c01_t3_1',
          title: '1. Ventanilla Única y Radicación Oficial',
          subtitle: 'Control de entradas, salidas y trazabilidad',
          keyConcept: 'La Ventanilla Única centraliza recepción, radicación consecutiva, distribución y seguimiento.',
          content: [
            'Radicación: Número consecutivo, fecha y hora exacta sin saltos ni reservas.',
            'Priorización: Tutelas y derechos de petición requieren escalamiento inmediato.'
          ],
          normativeReference: 'Acuerdo 060 de 2001 AGN.'
        },
        {
          id: 'c01_t3_2',
          title: '2. Digitalización Certificada, Firma Digital y SGDEA',
          subtitle: 'Validez jurídica y preservación digital',
          keyConcept: 'La Ley 527 consagra la equivalencia funcional garantizando autenticidad, integridad y disponibilidad.',
          content: [
            'Estándares: Digitalización a mínimo 300 DPI en formatos abiertos como PDF/A.',
            'Firma Digital vs. Digitalizada: La firma digital usa criptografía y certificado válido (no repudio).'
          ],
          normativeReference: 'Ley 527 de 1999 y Decreto 2364 de 2012.'
        }
      ],
      questions: rap3Diff.Convergente,
      differentiatedQuestions: rap3Diff,
      simulator: {
        title: 'Simulador de Gestión Electrónica y Digitalización',
        subtitle: 'Clasifique cada práctica según su validez en un SGDEA',
        instruction: 'Determine si cada práctica Cumple Estándar SGDEA o representa un Riesgo de Validez:',
        categories: [
          { id: 'valid', label: 'Cumple Estándar SGDEA', shortLabel: 'Válido SGDEA', description: 'Garantiza autenticidad, integridad y trazabilidad', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'risk', label: 'Riesgo de Validez / Falla', shortLabel: 'Riesgo / Falla', description: 'Compromete valor probatorio o legibilidad', colorClass: 'bg-rose-50 border-rose-300 text-rose-900' },
        ],
        items: [
          { id: '1', prompt: 'Digitalizar contratos en PDF/A a 300 DPI con revisión visual del 100% de folios.', category: 'valid', feedback: '¡Correcto! Cumple estándar de preservación digital.' },
          { id: '2', prompt: 'Pegar una imagen PNG de firma en Word sin certificado digital.', category: 'risk', feedback: '¡Exacto! No ofrece integridad ni no repudio.' },
          { id: '3', prompt: 'Indexar radicados con fecha, remitente, dependencia y serie TRD.', category: 'valid', feedback: '¡Muy bien! Asegura recuperación instantánea.' },
          { id: '4', prompt: 'Guardar archivos como "Varios_final2.docx" en escritorios locales.', category: 'risk', feedback: '¡Correcto! Rompe nomenclatura y control de versiones.' },
          { id: '5', prompt: 'Firmar actas mediante certificado digital autorizado bajo Ley 527.', category: 'valid', feedback: '¡Exacto! Tiene plena equivalencia funcional.' },
          { id: '6', prompt: 'Destruir originales físicos tras escanear a 72 DPI sin validar.', category: 'risk', feedback: '¡Correcto! Produce pérdida irreversible de prueba.' }
        ]
      }
    },
    {
      id: 'rap4',
      code: 'RAP 04',
      shortName: 'Seguridad y Habeas Data',
      title: 'RAP 4: Seguridad de la Información y Habeas Data (Ley 1581)',
      learningOutcome: 'Aplicar políticas de confidencialidad, control de acceso y protección de datos personales conforme a Ley 1581 y ISO 27001.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Ley 1581 de 2012 (Públicos, Privados y Sensibles), Plazos (10 días consultas, 15 reclamos), Tríada CID y Backup 3-2-1.',
      topics: [
        {
          id: 'c01_t4_1',
          title: '1. Ley 1581 de 2012 y Protección de Datos',
          subtitle: 'Autorización, derechos ARCO y términos legales',
          keyConcept: 'Se requiere autorización previa e informada; consultas se responden en 10 días hábiles y reclamos en 15.',
          content: [
            'Dato Sensible: Salud, biometría, origen, convicciones políticas o religiosas.',
            'Roles: Responsable vs. Encargado del tratamiento.',
            'Política de Tratamiento y Aviso de Privacidad obligatorios.'
          ],
          normativeReference: 'Ley 1581 de 2012 y Decreto 1377 de 2013.'
        },
        {
          id: 'c01_t4_2',
          title: '2. Seguridad Documental y Continuidad (Tríada CID)',
          subtitle: 'Confidencialidad, Integridad y Disponibilidad',
          keyConcept: 'Mínimo privilegio, trituración segura y respaldos 3-2-1 protegen los activos documentales.',
          content: [
            'Tríada CID: Confidencialidad, Integridad y Disponibilidad.',
            'Regla 3-2-1: 3 copias, en 2 medios, 1 fuera de sitio.'
          ],
          normativeReference: 'ISO/IEC 27001.'
        }
      ],
      questions: rap4Diff.Convergente,
      differentiatedQuestions: rap4Diff,
      simulator: {
        title: 'Simulador de Clasificación de Datos (Ley 1581)',
        subtitle: 'Clasifique cada registro según su nivel de protección legal',
        instruction: 'Determine si el dato corresponde a Dato Público, Dato Privado o Dato Sensible:',
        categories: [
          { id: 'publico', label: 'Dato Público', shortLabel: 'Público', description: 'RUT empresarial, registro mercantil o cargo público', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'privado', label: 'Dato Privado / Semiprivado', shortLabel: 'Privado', description: 'Teléfono personal, correo privado o desprendible salarial', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'sensible', label: 'Dato Sensible (Alta Reserva)', shortLabel: 'Sensible', description: 'Salud, incapacidad médica, biometría o afiliación sindical', colorClass: 'bg-rose-50 border-rose-300 text-rose-900' },
        ],
        items: [
          { id: '1', prompt: 'Diagnóstico médico de incapacidad laboral en historia laboral.', category: 'sensible', feedback: '¡Correcto! Datos de salud son Sensibles.' },
          { id: '2', prompt: 'Número de NIT y razón social en registro mercantil.', category: 'publico', feedback: '¡Exacto! Información mercantil de naturaleza pública.' },
          { id: '3', prompt: 'Celular personal y correo privado de un cliente en el CRM.', category: 'privado', feedback: '¡Muy bien! Requiere autorización previa del titular.' },
          { id: '4', prompt: 'Plantilla biométrica de huella dactilar para control de ingreso.', category: 'sensible', feedback: '¡Correcto! La biometría es Dato Sensible (Art. 5).' },
          { id: '5', prompt: 'Desprendible de nómina con deducciones y cuenta bancaria.', category: 'privado', feedback: '¡Exacto! Información privada bajo control de mínimo privilegio.' },
          { id: '6', prompt: 'Registro de afiliación sindical o convicción religiosa.', category: 'sensible', feedback: '¡Correcto! Dato Sensible de estricta reserva.' }
        ]
      }
    }
  ]
};
