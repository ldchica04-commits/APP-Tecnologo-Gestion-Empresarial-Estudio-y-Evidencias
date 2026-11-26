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

const rap1Diff = makeQuestions('c13_r1', {
  Acomodador: [
    {
      scenario: 'La gerencia necesita validar hoy en campo por qué bajó la recompra de 120 clientes corporativos en el último trimestre.',
      question: '¿Qué combinación de instrumento y fuente primaria produce información confiable y accionable de inmediato?',
      options: [
        { id: 'a', text: 'Diseñar un cuestionario estructurado corto (escala Likert + pregunta abierta) aplicado por llamada o formulario digital a una muestra estratificada de esos clientes.' },
        { id: 'b', text: 'Inventar respuestas basándose en la opinión del mensajero sin consultar clientes.' },
        { id: 'c', text: 'Leer únicamente noticias económicas de otro país.' },
        { id: 'd', text: 'Aplicar una encuesta de 90 preguntas técnicas sobre contabilidad.' }
      ],
      correctOptionId: 'a',
      explanation: 'La fuente primaria directa con cuestionario breve, estructurado y muestreo pertinente maximiza tasa de respuesta y validez.',
      competencyStandard: 'Recolección de Información Primaria y Diseño de Instrumentos.'
    },
    {
      scenario: 'Durante una prueba piloto de una encuesta a clientes en punto de venta, el 40% deja sin responder tres preguntas por ser confusas.',
      question: '¿Qué decisión práctica debe tomar antes de lanzar el trabajo de campo masivo?',
      options: [
        { id: 'a', text: 'Ajustar la redacción de las preguntas ambiguas, simplificar las opciones de respuesta y validar nuevamente el instrumento con una submuestra.' },
        { id: 'b', text: 'Imprimir 5.000 encuestas tal como están para ahorrar tiempo.' },
        { id: 'c', text: 'Rellenar manualmente los espacios en blanco del encuestado.' },
        { id: 'd', text: 'Eliminar el objetivo de la investigación.' }
      ],
      correctOptionId: 'a',
      explanation: 'La prueba piloto detecta sesgos y ambigüedades; corregir antes del despliegue evita recolectar datos inválidos.',
      competencyStandard: 'Validación y Prueba Piloto de Instrumentos.'
    },
    {
      scenario: 'En una observación directa de tiempos de atención en caja, los asesores cambian su ritmo habitual al notar al observador con cronómetro visible.',
      question: '¿Cómo mitigar de inmediato este sesgo de observación (efecto Hawthorne)?',
      options: [
        { id: 'a', text: 'Explicar el propósito de mejora no punitivo del estudio, realizar observaciones discretas en varios turnos o usar registros automáticos del sistema POS.' },
        { id: 'b', text: 'Sancionar a los asesores frente al público.' },
        { id: 'c', text: 'Registrar un tiempo promedio inventado.' },
        { id: 'd', text: 'Suspender para siempre cualquier medición operativa.' }
      ],
      correctOptionId: 'a',
      explanation: 'Reducir la reactividad mediante comunicación clara, observación repetida o telemetría POS preserva la objetividad del dato.',
      competencyStandard: 'Técnicas de Observación y Control de Sesgos.'
    },
    {
      scenario: 'Un encuestador entrega una base de datos de satisfacción con el mismo correo y número telefónico repetido en 18 registros consecutivos.',
      question: '¿Qué acción de control de calidad en campo procede de inmediato?',
      options: [
        { id: 'a', text: 'Auditar las marcas de tiempo/geolocalización, excluir los registros duplicados fraudulentos y reponer las encuestas con supervisión.' },
        { id: 'b', text: 'Dejar los 18 registros para aumentar el porcentaje favorable.' },
        { id: 'c', text: 'Borrar toda la base de datos incluyendo registros válidos.' },
        { id: 'd', text: 'Publicar los datos sin revisar.' }
      ],
      correctOptionId: 'a',
      explanation: 'La auditoría de campo garantiza integridad de la muestra y elimina datos fabricados o duplicados.',
      competencyStandard: 'Supervisión y Auditoría de Trabajo de Campo.'
    },
    {
      scenario: 'Al recolectar datos personales de participantes en un estudio de mercado presencial:',
      question: '¿Qué requisito legal obligatorio debe incorporarse en el instrumento antes de recoger datos de contacto?',
      options: [
        { id: 'a', text: 'Incluir cláusula visible de autorización previa, expresa e informada de tratamiento de datos personales conforme a la Ley 1581 de 2012.' },
        { id: 'b', text: 'Solicitar clave de tarjeta débito para validar identidad.' },
        { id: 'c', text: 'Vender la base recolectada sin permiso.' },
        { id: 'd', text: 'Omitir el nombre de la empresa responsable del estudio.' }
      ],
      correctOptionId: 'a',
      explanation: 'Toda recolección de datos personales exige consentimiento informado y finalidad explícita bajo Habeas Data.',
      competencyStandard: 'Ética y Legalidad en Recolección de Datos (Ley 1581).'
    }
  ],
  Divergente: [
    {
      scenario: 'Una empresa quiere entender no solo cuántos clientes abandonan el servicio, sino las emociones, percepciones y motivos profundos detrás de la deserción.',
      question: '¿Qué enfoque investigativo y técnica cualitativa aporta mayor riqueza comprensiva?',
      options: [
        { id: 'a', text: 'Enfoque cualitativo mediante entrevistas semiestructuradas a profundidad y grupos focales (Focus Groups) moderados.' },
        { id: 'b', text: 'Únicamente conteo de facturas anuladas sin hablar con nadie.' },
        { id: 'c', text: 'Encuesta cerrada de solo "Sí / No" sin espacio de contexto.' },
        { id: 'd', text: 'Cálculo exclusivo de la varianza de precios.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las entrevistas y grupos focales revelan motivaciones, percepciones y narrativas que un conteo numérico aislado no capta.',
      competencyStandard: 'Investigación Cualitativa y Grupos Focales.'
    },
    {
      scenario: 'Al analizar una problemática organizacional compleja de clima y productividad:',
      question: '¿Por qué es valioso combinar fuentes secundarias internas con fuentes primarias externas?',
      options: [
        { id: 'a', text: 'Porque triangular registros históricos internos (rotación, PQRS) con la voz actual de colaboradores y clientes ofrece una visión integral y reduce sesgos.' },
        { id: 'b', text: 'Porque las fuentes secundarias sustituyen por completo la realidad actual.' },
        { id: 'c', text: 'Porque permite duplicar el presupuesto sin propósito.' },
        { id: 'd', text: 'Porque evita formular objetivos de investigación.' }
      ],
      correctOptionId: 'a',
      explanation: 'La triangulación de fuentes contrasta hechos históricos documentados con percepciones vigentes en terreno.',
      competencyStandard: 'Triangulación de Fuentes de Información.'
    },
    {
      scenario: 'Un equipo diseña una encuesta dirigida a tenderos de barrio con baja familiaridad con tecnicismos administrativos.',
      question: '¿Qué principio de diseño comunicativo asegura respuestas genuinas y comprensibles?',
      options: [
        { id: 'a', text: 'Usar lenguaje claro, cercano y neutral, evitando jerga académica, preguntas dobles o inducciones que sugieran una respuesta esperada.' },
        { id: 'b', text: 'Redactar preguntas en inglés técnico corporativo.' },
        { id: 'c', text: 'Formular preguntas tendenciosas como "¿No cree usted que nuestro excelente servicio es el mejor?".' },
        { id: 'd', text: 'Combinar tres temas distintos en una sola pregunta.' }
      ],
      correctOptionId: 'a',
      explanation: 'La claridad lingüística y la neutralidad evitan el sesgo de aquiescencia y garantizan validez de contenido.',
      competencyStandard: 'Redacción Neutral de Cuestionarios.'
    },
    {
      scenario: 'En un estudio sectorial, un analista utiliza estadísticas del DANE, informes de Cámara de Comercio y boletines gremiales de ANDI/FENALCO.',
      question: '¿Cómo se clasifican estas fuentes en metodología de investigación?',
      options: [
        { id: 'a', text: 'Fuentes secundarias externas institucionales de alta confiabilidad.' },
        { id: 'b', text: 'Fuentes primarias experimentales de laboratorio.' },
        { id: 'c', text: 'Rumores informales sin trazabilidad.' },
        { id: 'd', text: 'Registros contables privados de la competencia.' }
      ],
      correctOptionId: 'a',
      explanation: 'Son datos ya recopilados y publicados por entidades externas reconocidas, fundamentales para el contexto macro.',
      competencyStandard: 'Fuentes Secundarias Institucionales.'
    },
    {
      scenario: 'Al moderar un grupo focal con 8 clientes de distintos segmentos:',
      question: '¿Cuál es el rol esencial del moderador para preservar la diversidad de criterios?',
      options: [
        { id: 'a', text: 'Facilitar la participación equitativa con guía temática flexible, evitando que una persona domine o que el moderador imponga su opinión.' },
        { id: 'b', text: 'Debatir con los clientes para convencerlos de que están equivocados.' },
        { id: 'c', text: 'Leer preguntas sin escuchar las intervenciones.' },
        { id: 'd', text: 'Solo dar la palabra a quien hable bien de la marca.' }
      ],
      correctOptionId: 'a',
      explanation: 'La moderación imparcial fomenta diálogo abierto y captura puntos de vista divergentes útiles para la mejora.',
      competencyStandard: 'Conducción de Focus Groups.'
    }
  ],
  Convergente: [
    {
      scenario: 'Una empresa cuenta con una población finita de N = 400 clientes activos y requiere calcular una muestra aleatoria simple con 95% de confianza (Z = 1.96), p = 0.5, q = 0.5 y margen de error e = 0.05.',
      question: 'Aplicando la fórmula para población finita n = (N·Z²·p·q) / [e²·(N-1) + Z²·p·q], ¿cuál es el tamaño aproximado de la muestra requerida?',
      options: [
        { id: 'a', text: 'Aproximadamente 196 clientes (numerador ≈ 384.16; denominador ≈ 0.9975 + 0.9604 = 1.9579; 384.16 / 1.9579 ≈ 196.2).' },
        { id: 'b', text: 'Exactamente 25 clientes.' },
        { id: 'c', text: '450 clientes (mayor que la población total).' },
        { id: 'd', text: '10 clientes sin margen de error.' }
      ],
      correctOptionId: 'a',
      explanation: 'Con N=400, Z=1.96, p=q=0.5 y e=5%, la muestra representativa finita es ~196 individuos.',
      competencyStandard: 'Cálculo de Tamaño de Muestra (Población Finita).'
    },
    {
      scenario: 'Se evalúa la satisfacción del cliente mediante cinco ítems medidos en categorías: Muy Insatisfecho (1), Insatisfecho (2), Neutral (3), Satisfecho (4), Muy Satisfecho (5).',
      question: '¿A qué nivel de escala de medición estadística corresponde esta variable?',
      options: [
        { id: 'a', text: 'Escala Ordinal (tipo Likert), pues establece un orden jerárquico de menor a mayor satisfacción.' },
        { id: 'b', text: 'Escala Nominal pura sin orden alguno, como el número de cédula.' },
        { id: 'c', text: 'Escala de Razón física con cero absoluto de masa.' },
        { id: 'd', text: 'Variable continua de temperatura.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las escalas Likert clasifican atributos en categorías ordenadas jerárquicamente (escala ordinal).',
      competencyStandard: 'Escalas de Medición (Nominal, Ordinal, Intervalo, Razón).'
    },
    {
      scenario: 'Una compañía tiene sucursales en Bogotá (60% de empleados), Medellín (25%) y Cali (15%) y desea estudiar el clima laboral manteniendo esa proporción exacta en una muestra de 200 personas.',
      question: '¿Qué técnica de muestreo probabilístico y cuántas personas por ciudad corresponden?',
      options: [
        { id: 'a', text: 'Muestreo Aleatorio Estratificado proporcional: 120 en Bogotá, 50 en Medellín y 30 en Cali.' },
        { id: 'b', text: 'Muestreo por conveniencia entrevistando 200 personas únicamente en Bogotá.' },
        { id: 'c', text: 'Muestreo bola de nieve sin marco muestral.' },
        { id: 'd', text: 'Muestreo estratificado con 67 personas en cada ciudad sin ponderar.' }
      ],
      correctOptionId: 'a',
      explanation: 'El muestreo estratificado proporcional respeta el peso de cada subgrupo (0.60×200=120, 0.25×200=50, 0.15×200=30).',
      competencyStandard: 'Muestreo Probabilístico Estratificado.'
    },
    {
      scenario: 'En un formulario de registro de PQRS, el campo "Canal de ingreso" registra: Web, Teléfono, Presencial, WhatsApp.',
      question: '¿Cómo se clasifica técnicamente esta variable?',
      options: [
        { id: 'a', text: 'Variable Cualitativa Nominal, ya que clasifica categorías sin jerarquía numérica intrínseca.' },
        { id: 'b', text: 'Variable Cuantitativa Continua.' },
        { id: 'c', text: 'Variable Cuantitativa Discreta.' },
        { id: 'd', text: 'Indicador financiero de liquidez.' }
      ],
      correctOptionId: 'a',
      explanation: 'El canal de ingreso es una etiqueta cualitativa no ordenable (nominal).',
      competencyStandard: 'Clasificación de Variables Estadísticas.'
    },
    {
      scenario: 'Se midió el "Número de unidades defectuosas por lote" en 30 lotes inspeccionados (valores posibles: 0, 1, 2, 3...).',
      question: '¿Qué tipo de variable representa este conteo?',
      options: [
        { id: 'a', text: 'Variable Cuantitativa Discreta, porque surge de un conteo en números enteros finitos o numerables.' },
        { id: 'b', text: 'Variable Cualitativa Ordinal.' },
        { id: 'c', text: 'Variable Cuantitativa Continua porque admite decimales infinitos como 2.473 defectos.' },
        { id: 'd', text: 'Variable Nominal.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los conteos de eventos o unidades son variables cuantitativas discretas.',
      competencyStandard: 'Variables Cuantitativas Discretas vs. Continuas.'
    }
  ],
  Asimilador: [
    {
      scenario: 'En el marco metodológico de una investigación administrativa, un investigador redacta preguntas antes de precisar el problema y los objetivos.',
      question: '¿Cuál es la secuencia lógica científica correcta de un proceso de investigación organizacional?',
      options: [
        { id: 'a', text: 'Planteamiento del problema y objetivos → Diseño metodológico y definición de variables → Selección de fuentes/muestra → Diseño y validación de instrumentos → Recolección.' },
        { id: 'b', text: 'Recolección aleatoria → Redacción de conclusiones → Definición del problema.' },
        { id: 'c', text: 'Impresión de gráficos → Selección de muestra → Diseño de encuesta.' },
        { id: 'd', text: 'Publicación de informe → Prueba piloto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los instrumentos deben operacionalizar variables derivadas directamente de los objetivos específicos del estudio.',
      competencyStandard: 'Metodología de la Investigación Administrativa.'
    },
    {
      scenario: 'Al evaluar la calidad psicométrica o técnica de un instrumento de medición se mencionan dos conceptos fundamentales: Confiabilidad y Validez.',
      question: '¿Qué diferencia conceptual precisa distingue ambos criterios?',
      options: [
        { id: 'a', text: 'La Validez indica si el instrumento mide realmente el constructo que pretende medir; la Confiabilidad refleja consistencia y estabilidad de resultados al aplicarse repetidamente.' },
        { id: 'b', text: 'La Confiabilidad es la ortografía del texto y la Validez es el color de la portada.' },
        { id: 'c', text: 'Son exactamente sinónimos y se miden solo por el costo de impresión.' },
        { id: 'd', text: 'La Validez depende únicamente de usar preguntas abiertas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un instrumento puede ser consistente (confiable) pero medir algo distinto (inválido); la investigación exige ambos criterios.',
      competencyStandard: 'Criterios de Validez y Confiabilidad Metodológica.'
    },
    {
      scenario: 'Una matriz de operacionalización de variables se construye durante la fase de planeación metodológica.',
      question: '¿Qué función cumple conceptualmente esta matriz?',
      options: [
        { id: 'a', text: 'Descomponer conceptos abstractos en dimensiones, indicadores medibles e ítems concretos del instrumento de recolección.' },
        { id: 'b', text: 'Calcular únicamente la nómina de los encuestadores.' },
        { id: 'c', text: 'Reemplazar los estados financieros de la empresa.' },
        { id: 'd', text: 'Archivar las actas de junta directiva.' }
      ],
      correctOptionId: 'a',
      explanation: 'La operacionalización conecta la teoría/objetivos con preguntas concretas y escalas medibles.',
      competencyStandard: 'Operacionalización de Variables.'
    },
    {
      scenario: 'Respecto a la distinción entre Población (N), Marco Muestral y Muestra (n):',
      question: '¿Cuál definición teórica es rigurosamente correcta?',
      options: [
        { id: 'a', text: 'Población es la totalidad de elementos de estudio; Marco Muestral es el listado o registro operativo desde el cual se selecciona; Muestra es el subconjunto representativo analizado.' },
        { id: 'b', text: 'Muestra es siempre el 100% de la población (censo).' },
        { id: 'c', text: 'Marco Muestral es el presupuesto asignado al proyecto.' },
        { id: 'd', text: 'Población y muestra son conceptos idénticos en cualquier estudio.' }
      ],
      correctOptionId: 'a',
      explanation: 'Precisar población, marco muestral actualizado y método de extracción previene sesgos de cobertura.',
      competencyStandard: 'Fundamentos de Teoría del Muestreo.'
    },
    {
      scenario: 'Bajo estándares éticos y normativos colombianos en manejo de información organizacional:',
      question: '¿Qué principio de la Ley 1581 de 2012 establece que los datos recolectados deben obedecer a un propósito legítimo previamente informado al titular?',
      options: [
        { id: 'a', text: 'Principio de Finalidad (junto con Libertad, Veracidad, Transparencia, Acceso restringido y Seguridad).' },
        { id: 'b', text: 'Principio de Divulgación Irrestricta sin permiso.' },
        { id: 'c', text: 'Principio de Retención Indefinida sin uso.' },
        { id: 'd', text: 'Principio de Anonimato del responsable.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Artículo 4 de la Ley 1581 consagra el Principio de Finalidad para evitar el uso abusivo o no consentido de los datos.',
      competencyStandard: 'Principios Rectores de Protección de Datos (Ley 1581).'
    }
  ]
});

const rap2Diff = makeQuestions('c13_r2', {
  Acomodador: [
    {
      scenario: 'Al recibir un archivo CSV exportado del ERP con 12.000 registros de ventas, nota fechas escritas como "15/03/2026", "2026-03-15" y textos con espacios extras y acentos dañados.',
      question: '¿Cuál es el primer paso operativo antes de generar tablas dinámicas o indicadores?',
      options: [
        { id: 'a', text: 'Ejecutar depuración y normalización (ETL): estandarizar codificación UTF-8, unificar formatos de fecha/moneda, limpiar espacios (ESPACIOS/TRIM) y eliminar duplicados.' },
        { id: 'b', text: 'Construir de inmediato gráficos con las fechas mezcladas como texto.' },
        { id: 'c', text: 'Borrar al azar las filas que tengan fechas distintas.' },
        { id: 'd', text: 'Imprimir las 12.000 filas y sumar con calculadora.' }
      ],
      correctOptionId: 'a',
      explanation: 'Sin limpieza previa (Data Cleaning), los agrupamientos por mes o categoría fragmentan registros y distorsionan totales.',
      competencyStandard: 'Depuración y Normalización de Bases de Datos.'
    },
    {
      scenario: 'En una hoja de cálculo de pedidos, un colaborador ingresa manualmente el nombre de la ciudad generando variantes: "Bogotá", "bogota", "Bogotá D.C.", "Bta".',
      question: '¿Qué herramienta práctica en Excel/formularios previene que vuelva a ocurrir en futuras capturas?',
      options: [
        { id: 'a', text: 'Implementar Validación de Datos con lista desplegable normalizada (catálogo maestro de ciudades) y consolidar las variantes actuales.' },
        { id: 'b', text: 'Dejar la celda en texto libre confiando en la memoria del digitador.' },
        { id: 'c', text: 'Cambiar el color de la fuente a verde.' },
        { id: 'd', text: 'Ocultar la columna de ciudad.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las listas desplegables y catálogos maestros aseguran integridad referencial y evitan errores tipográficos.',
      competencyStandard: 'Validación de Datos y Control de Calidad en Captura.'
    },
    {
      scenario: 'Un analista necesita cruzar 3.500 registros de facturas con una tabla maestra de 400 clientes usando el NIT como llave común.',
      question: '¿Qué práctica garantiza que el cruce con BUSCARV / BUSCARX o Power Query no arroje falsos errores #N/A?',
      options: [
        { id: 'a', text: 'Verificar que el NIT tenga el mismo tipo de dato (texto o número sin guiones/espacios) y sin duplicados en la tabla maestra antes de cruzar.' },
        { id: 'b', text: 'Cruzar usando el nombre completo escrito a mano aunque falten apellidos.' },
        { id: 'c', text: 'Reemplazar todos los #N/A con cero sin investigar la causa.' },
        { id: 'd', text: 'Copiar y pegar fila por fila manualmente.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las llaves primarias deben coincidir en formato y unicidad para garantizar cruces relacionales exactos.',
      competencyStandard: 'Cruce Relacional de Tablas y Llaves Únicas.'
    },
    {
      scenario: 'Durante una tabulación de encuesta con 600 respuestas, descubre 24 registros con edad = "999" y salario = "-500000".',
      question: '¿Cómo debe tratar de inmediato estas anomalías detectadas en la limpieza?',
      options: [
        { id: 'a', text: 'Auditar el formulario original si existe; de no ser corregible, imputar como dato faltante (NA/nulo) o excluir bajo regla documentada en bitácora de limpieza.' },
        { id: 'b', text: 'Dejar "999" para calcular el promedio de edad.' },
        { id: 'c', text: 'Poner edad 30 a todos sin registrar el cambio.' },
        { id: 'd', text: 'Eliminar toda la columna de edad del estudio.' }
      ],
      correctOptionId: 'a',
      explanation: 'Valores imposibles deforman promedios y varianzas; deben aislarse y documentarse en bitácora de depuración.',
      competencyStandard: 'Tratamiento de Valores Atípicos y Nulos.'
    },
    {
      scenario: 'Al consolidar archivos mensuales de cinco regionales que llegan con columnas en distinto orden:',
      question: '¿Cuál es la solución más rápida, reproducible y libre de errores manuales?',
      options: [
        { id: 'a', text: 'Usar Power Query (Obtener y Transformar Datos) para combinar la carpeta por encabezados estandarizados en un flujo automatizado.' },
        { id: 'b', text: 'Cortar y pegar manualmente cada mes arriesgando desplazar columnas.' },
        { id: 'c', text: 'Guardar cinco archivos separados sin consolidar.' },
        { id: 'd', text: 'Convertir todo a imágenes JPG.' }
      ],
      correctOptionId: 'a',
      explanation: 'Power Query automatiza la ingesta, limpieza y consolidación reproducible de múltiples fuentes.',
      competencyStandard: 'Automatización ETL con Hojas de Cálculo Avanzadas.'
    }
  ],
  Divergente: [
    {
      scenario: 'Un equipo administrativo discute cómo estructurar una base de datos de clientes y ventas que usarán tanto Comercial como Cartera y Servicio.',
      question: '¿Qué enfoque colaborativo asegura una estructura de datos útil para todas las áreas?',
      options: [
        { id: 'a', text: 'Definir un diccionario de datos consensuado con campos obligatorios, llaves únicas (ID/NIT), formatos homogéneos y reglas de actualización por área.' },
        { id: 'b', text: 'Permitir que cada área cree su propia hoja incompatible en computadores locales.' },
        { id: 'c', text: 'Guardar toda la información en párrafos largos de un documento Word.' },
        { id: 'd', text: 'Eliminar el código único del cliente.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un diccionario de datos compartido evita silos de información y unifica criterios analíticos entre procesos.',
      competencyStandard: 'Gobierno y Diccionario de Datos Organizacional.'
    },
    {
      scenario: 'Una encuesta incluye 300 respuestas abiertas en texto libre sobre "Sugerencias para mejorar el servicio".',
      question: '¿Cómo transformar ese material cualitativo en información tabulable sin perder riqueza interpretativa?',
      options: [
        { id: 'a', text: 'Codificar temáticamente las respuestas en categorías emergentes (ej. Tiempos, Trato, Precio, Plataforma), contar frecuencias y conservar citas representativas.' },
        { id: 'b', text: 'Borrar todas las respuestas abiertas por no ser números.' },
        { id: 'c', text: 'Leer solo las primeras tres respuestas.' },
        { id: 'd', text: 'Asignar un número aleatorio a cada frase.' }
      ],
      correctOptionId: 'a',
      explanation: 'La codificación categorial permite cuantificar recurrencia de temas preservando ejemplos cualitativos clave.',
      competencyStandard: 'Codificación y Tabulación de Preguntas Abiertas.'
    },
    {
      scenario: 'Al diseñar una tabla matriz para registro diario de novedades operativas:',
      question: '¿Por qué es un error combinar varias piezas de información dentro de una misma celda (ej. "Juan Pérez - Bogotá - $250.000 - Pendiente")?',
      options: [
        { id: 'a', text: 'Porque viola la atomicidad de los datos, impidiendo filtrar, ordenar, sumar ventas o cruzar por ciudad o estado.' },
        { id: 'b', text: 'Porque ocupa menos espacio visual.' },
        { id: 'c', text: 'Porque las hojas de cálculo solo permiten números.' },
        { id: 'd', text: 'Porque impide cambiar el tipo de letra.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cada columna debe representar un único atributo atómico (Primera Forma Normal) para habilitar análisis ágil.',
      competencyStandard: 'Diseño Tabular y Atomicidad (Datos Ordenados).'
    },
    {
      scenario: 'En una base de datos de satisfacción, algunas celdas quedaron vacías porque la pregunta aplicaba solo a quienes compraron en línea (pregunta filtro).',
      question: '¿Cómo interpretar y codificar correctamente esos espacios vacíos frente a una no-respuesta real?',
      options: [
        { id: 'a', text: 'Diferenciar explícitamente "No Aplica (N/A por filtro)" de "No Responde (NR)", evitando sustituir ambos por cero.' },
        { id: 'b', text: 'Rellenar todo con cero (0) y promediar sobre el total.' },
        { id: 'c', text: 'Inventar calificación 5 para quienes no compraron en línea.' },
        { id: 'd', text: 'Eliminar toda la encuesta del participante.' }
      ],
      correctOptionId: 'a',
      explanation: 'Distinguir N/A de dato perdido evita sesgar denominadores y promedios en la tabulación.',
      competencyStandard: 'Codificación de Filtros y Datos Faltantes.'
    },
    {
      scenario: 'Al comparar tablas planas de Excel frente a modelos relacionales de múltiples tablas:',
      question: '¿Qué beneficio sistémico aporta separar tablas de Hechos (Ventas) y Dimensiones (Clientes, Productos, Sucursales)?',
      options: [
        { id: 'a', text: 'Elimina redundancia masiva, evita inconsistencias al actualizar un cliente/producto y acelera consultas analíticas.' },
        { id: 'b', text: 'Obliga a repetir la dirección del cliente en mil filas distintas.' },
        { id: 'c', text: 'Impide usar tablas dinámicas.' },
        { id: 'd', text: 'Aumenta el riesgo de errores tipográficos en cada factura.' }
      ],
      correctOptionId: 'a',
      explanation: 'El modelo estrella (hechos + dimensiones relacionadas por clave) es la base de la analítica empresarial moderna.',
      competencyStandard: 'Modelado Relacional de Datos (Hechos y Dimensiones).'
    }
  ],
  Convergente: [
    {
      scenario: 'En Excel tiene una tabla con Columnas: Fecha, Vendedor, Región, Venta ($). Desea calcular el total vendido únicamente en la Región "Antioquia" para ventas mayores a $1.000.000.',
      question: '¿Qué función lógica-matemática resuelve el cálculo de forma directa y dinámica?',
      options: [
        { id: 'a', text: '=SUMAR.SI.CONJUNTO(rango_venta; rango_region; "Antioquia"; rango_venta; ">1000000")' },
        { id: 'b', text: '=SUMA(rango_venta) sin criterios.' },
        { id: 'c', text: '=CONTAR(rango_region).' },
        { id: 'd', text: '=CONCATENAR(rango_region; rango_venta).' }
      ],
      correctOptionId: 'a',
      explanation: 'SUMAR.SI.CONJUNTO permite sumar valores aplicando múltiples condiciones simultáneas sobre distintos rangos.',
      competencyStandard: 'Funciones Condicionales en Hoja de Cálculo.'
    },
    {
      scenario: 'Se tabulan 250 encuestas donde una pregunta de selección múltiple (casillas de verificación) permitía marcar hasta 3 canales favoritos de compra.',
      question: '¿Cómo se calcula correctamente la frecuencia porcentual de cada canal?',
      options: [
        { id: 'a', text: 'Dividiendo las menciones de cada canal sobre el total de encuestados (n = 250) para conocer penetración por usuario, aclarando en nota que los porcentajes suman más de 100%.' },
        { id: 'b', text: 'Prohibiendo analizar preguntas de respuesta múltiple.' },
        { id: 'c', text: 'Borrando las segundas y terceras elecciones de cada persona.' },
        { id: 'd', text: 'Multiplicando las respuestas por 10.' }
      ],
      correctOptionId: 'a',
      explanation: 'En respuestas múltiples, el % sobre casos (encuestados) indica qué proporción eligió cada opción, superando 100% la suma total.',
      competencyStandard: 'Tabulación de Respuestas Múltiples.'
    },
    {
      scenario: 'Una tabla de distribución de frecuencias agrupadas presenta intervalos de tiempo de atención (minutos): [0-5), [5-10), [10-15), [15-20], con frecuencias absolutas f = 18, 42, 25, 15 (Total N = 100).',
      question: '¿Cuál es la Frecuencia Relativa Acumulada (Hi) hasta menos de 15 minutos?',
      options: [
        { id: 'a', text: '0.85 u 85% (18 + 42 + 25 = 85 casos de 100).' },
        { id: 'b', text: '0.25 o 25%.' },
        { id: 'c', text: '1.00 o 100%.' },
        { id: 'd', text: '0.42 o 42%.' }
      ],
      correctOptionId: 'a',
      explanation: 'La frecuencia acumulada hasta [10-15) suma los tres primeros intervalos: (18+42+25)/100 = 85%.',
      competencyStandard: 'Tablas de Frecuencia Absoluta, Relativa y Acumulada.'
    },
    {
      scenario: 'Al construir una Tabla Dinámica de ventas por Categoría y Trimestre, los valores aparecen como "Cuenta de Ventas" en vez de suma monetaria.',
      question: '¿Qué causa técnica explica este comportamiento y cómo se corrige?',
      options: [
        { id: 'a', text: 'La columna Ventas contiene celdas vacías o texto oculto; debe limpiarse a formato numérico puro y cambiar "Resumir valores por" a Suma.' },
        { id: 'b', text: 'Las tablas dinámicas nunca pueden sumar dinero.' },
        { id: 'c', text: 'Falta poner bordes gruesos a la tabla.' },
        { id: 'd', text: 'Debe borrarse la fila de encabezados.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un solo dato de texto o vacío hace que Excel asigne "Cuenta" por defecto; al depurar a número se habilita Suma.',
      competencyStandard: 'Tablas Dinámicas y Resumen Multidimensional.'
    },
    {
      scenario: 'Para calcular el número óptimo de intervalos de clase (k) al agrupar n = 128 datos cuantitativos continuos mediante la Regla de Sturges (k ≈ 1 + 3.322 · log10(n)):',
      question: 'Sabiendo que log10(128) ≈ 2.107, ¿cuál es el número aproximado de clases recomendado?',
      options: [
        { id: 'a', text: '8 clases (1 + 3.322 × 2.107 ≈ 1 + 7.00 = 8).' },
        { id: 'b', text: '2 clases.' },
        { id: 'c', text: '64 clases.' },
        { id: 'd', text: '128 clases.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Regla de Sturges para n=128 sugiere k = 8 intervalos equilibrados para construir histogramas.',
      competencyStandard: 'Construcción de Intervalos de Clase (Sturges).'
    }
  ],
  Asimilador: [
    {
      scenario: 'En gestión y procesamiento de bases de datos se distingue entre Dato, Información y Conocimiento.',
      question: '¿Cuál secuencia conceptual describe rigurosamente esta jerarquía (pirámide DIKW)?',
      options: [
        { id: 'a', text: 'Dato (hecho bruto sin contexto, ej. "450") → Información (dato procesado con contexto, ej. "450 quejas en marzo, +12%") → Conocimiento (comprensión de causas para decidir acciones).' },
        { id: 'b', text: 'Conocimiento es un número suelto sin unidades y Dato es la estrategia corporativa.' },
        { id: 'c', text: 'Dato e Información son exactamente lo mismo antes de tabular.' },
        { id: 'd', text: 'La Información no requiere contexto temporal ni unidad de medida.' }
      ],
      correctOptionId: 'a',
      explanation: 'Procesar datos implica darles estructura, contexto y comparación para convertirlos en información útil para decisiones.',
      competencyStandard: 'Conceptualización Dato, Información y Conocimiento.'
    },
    {
      scenario: 'Dentro de la arquitectura de bases de datos relacionales, el concepto de "Integridad Referencial" es clave.',
      question: '¿Qué garantiza teóricamente la integridad referencial entre una tabla Facturas y una tabla Clientes?',
      options: [
        { id: 'a', text: 'Que toda clave foránea (ID_Cliente en Facturas) corresponda obligatoriamente a un registro existente en la tabla primaria Clientes, evitando registros huérfanos.' },
        { id: 'b', text: 'Que los nombres estén escritos siempre en mayúsculas sostenidas.' },
        { id: 'c', text: 'Que el archivo pese menos de 1 megabyte.' },
        { id: 'd', text: 'Que cualquier usuario pueda borrar clientes con facturas vigentes sin restricción.' }
      ],
      correctOptionId: 'a',
      explanation: 'La integridad referencial asegura consistencia lógica entre entidades relacionadas en bases de datos.',
      competencyStandard: 'Principios de Bases de Datos Relacionales.'
    },
    {
      scenario: 'El proceso ETL constituye el estándar metodológico previo al análisis en inteligencia de negocios.',
      question: '¿Qué significan y abarcan las tres etapas del ciclo ETL?',
      options: [
        { id: 'a', text: 'Extract (Extraer de fuentes heterogéneas), Transform (Limpiar, normalizar, validar y calcular) y Load (Cargar en repositorio/modelo analítico).' },
        { id: 'b', text: 'Escribir, Imprimir y Archivar en carpeta física.' },
        { id: 'c', text: 'Evaluar, Terminar y Liquidar presupuestos.' },
        { id: 'd', text: 'Enviar, Transmitir y Leer correos electrónicos.' }
      ],
      correctOptionId: 'a',
      explanation: 'ETL estructura el flujo técnico desde fuentes crudas hasta un repositorio confiable listo para análisis.',
      competencyStandard: 'Procesos ETL en Procesamiento de Información.'
    },
    {
      scenario: 'Para analizar simultáneamente la relación conjunta entre dos variables cualitativas (ej. Nivel Educativo vs. Preferencia de Canal Digital):',
      question: '¿Qué estructura tabular clásica se emplea?',
      options: [
        { id: 'a', text: 'Tabla de Contingencia (o tabulación cruzada bivariada), cruzando categorías en filas y columnas con frecuencias conjuntas y marginales.' },
        { id: 'b', text: 'Gráfico de dispersión continua X-Y sin categorías.' },
        { id: 'c', text: 'Lista alfabética simple.' },
        { id: 'd', text: 'Histograma univariado.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las tablas de contingencia permiten evaluar asociación y porcentajes condicionales entre dos variables categóricas.',
      competencyStandard: 'Tablas de Contingencia (Análisis Bivariado).'
    },
    {
      scenario: 'En el estándar Tidy Data (Datos Ordenados) formulado por Hadley Wickham para análisis estadístico:',
      question: '¿Cuáles son las tres reglas estructurales de una tabla limpia y analizable?',
      options: [
        { id: 'a', text: 'Cada variable forma una columna, cada observación forma una fila y cada tipo de unidad observacional forma una tabla.' },
        { id: 'b', text: 'Cada mes tiene una columna horizontal separada y títulos combinados en celdas.' },
        { id: 'c', text: 'Se mezclan subtotales intermedios entre las filas de detalle.' },
        { id: 'd', text: 'Cada celda contiene múltiples valores separados por coma.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las tablas en formato Tidy Data (sin celdas combinadas ni subtotales mezclados) son requisito para automatizar análisis.',
      competencyStandard: 'Estándar Tidy Data de Estructuración Tabular.'
    }
  ]
});

const rap3Diff = makeQuestions('c13_r3', {
  Acomodador: [
    {
      scenario: 'El departamento de Talento Humano reporta un "salario promedio" de $6.200.000, pero el 85% de los operarios gana entre $1.600.000 y $2.100.000; solo 3 altos ejecutivos ganan más de $35.000.000.',
      question: '¿Qué medida debe calcular y presentar de inmediato para reflejar la realidad típica de la mayoría sin distorsión?',
      options: [
        { id: 'a', text: 'La Mediana y los Cuartiles (Q1, Q2, Q3), pues son medidas robustas que no se distorsionan por valores extremos atípicos.' },
        { id: 'b', text: 'Mantener únicamente la media aritmética sin aclarar nada.' },
        { id: 'c', text: 'Multiplicar el promedio por dos.' },
        { id: 'd', text: 'Eliminar el salario de los operarios de la nómina.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ante distribuciones muy asimétricas o con outliers, la mediana representa mucho mejor el valor central típico.',
      competencyStandard: 'Selección Práctica de Medidas de Tendencia Central.'
    },
    {
      scenario: 'Dos proveedores entregan en promedio en 5 días exactos. Sin embargo, el Proveedor A oscila entre 4 y 6 días, mientras el Proveedor B entrega entre 1 y 14 días.',
      question: '¿Qué indicador estadístico debe revisar de inmediato el jefe de compras para evitar desabastecimiento?',
      options: [
        { id: 'a', text: 'La Desviación Estándar y el Rango (medidas de dispersión), eligiendo al Proveedor A por su alta estabilidad y menor variabilidad.' },
        { id: 'b', text: 'Únicamente la media aritmética, pues ambos son idénticos en promedio.' },
        { id: 'c', text: 'Solo el valor mínimo de 1 día del Proveedor B.' },
        { id: 'd', text: 'La moda alfabética de los nombres.' }
      ],
      correctOptionId: 'a',
      explanation: 'El promedio oculta el riesgo operativo; la desviación estándar mide qué tan predecible es un proceso o proveedor.',
      competencyStandard: 'Dispersión y Control de Variabilidad Operativa.'
    },
    {
      scenario: 'En una planta, los tiempos de empaque de 5 turnos presentan un Coeficiente de Variación (CV) del 38%, muy por encima del límite interno del 15%.',
      question: '¿Qué diagnóstico operativo inmediato se desprende de ese CV elevado?',
      options: [
        { id: 'a', text: 'Existe alta heterogeneidad e inestabilidad en los métodos de trabajo entre turnos; urge estandarizar procedimientos operativos.' },
        { id: 'b', text: 'El proceso es perfectamente uniforme y estable.' },
        { id: 'c', text: 'La planta duplicó su producción.' },
        { id: 'd', text: 'No hay errores posibles cuando el CV es 38%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un CV alto indica dispersión significativa relativa a la media, señal de procesos no estandarizados.',
      competencyStandard: 'Interpretación del Coeficiente de Variación.'
    },
    {
      scenario: 'Un supervisor quiere identificar rápidamente qué 20% de las referencias generan el 80% de las devoluciones del mes.',
      question: '¿Qué análisis cuantitativo ejecuta de inmediato en su hoja de cálculo?',
      options: [
        { id: 'a', text: 'Ordenar las causas/referencias de mayor a menor frecuencia, calcular % individual y % acumulado para trazar un Análisis de Pareto.' },
        { id: 'b', text: 'Ordenar alfabéticamente de A a Z sin frecuencias.' },
        { id: 'c', text: 'Calcular solo la desviación de la primera fila.' },
        { id: 'd', text: 'Hacer un gráfico circular de 45 categorías iguales.' }
      ],
      correctOptionId: 'a',
      explanation: 'Pareto concentra los esfuerzos correctivos en los "pocos vitales" que explican la mayor proporción del problema.',
      competencyStandard: 'Análisis Estadístico de Pareto.'
    },
    {
      scenario: 'Al revisar las ventas históricas de 24 meses para proyectar el próximo trimestre, observa picos recurrentes cada diciembre seguidos de caídas cada enero.',
      question: '¿Qué componente de serie de tiempo debe incorporar en el pronóstico para no errar en inventarios?',
      options: [
        { id: 'a', text: 'El componente de Estacionalidad mediante índices estacionales o promedios móviles centrados, evitando proyectar linealmente diciembre hacia enero.' },
        { id: 'b', text: 'Asumir que diciembre se repetirá idéntico todos los meses del año.' },
        { id: 'c', text: 'Borrar los datos de diciembre y enero.' },
        { id: 'd', text: 'Calcular el promedio simple de los últimos dos días.' }
      ],
      correctOptionId: 'a',
      explanation: 'Reconocer patrones estacionales periódicos evita sobrestock en temporada baja y quiebres en temporada alta.',
      competencyStandard: 'Series de Tiempo y Estacionalidad en Ventas.'
    }
  ],
  Divergente: [
    {
      scenario: 'Al cruzar inversión en capacitación comercial vs. incremento de ventas por sucursal, se halla un coeficiente de correlación de Pearson r = +0.86.',
      question: '¿Qué precaución interpretativa debe tener el equipo antes de afirmar que "capacitar automáticamente causó el 100% de las ventas"?',
      options: [
        { id: 'a', text: 'Recordar que "correlación no implica causalidad directa única": pueden existir variables de contexto (tamaño de sucursal, temporada, promociones) que ameritan análisis adicional.' },
        { id: 'b', text: 'Afirmar que r = +0.86 significa relación inversa negativa.' },
        { id: 'c', text: 'Concluir que no existe ningún vínculo entre ambas variables.' },
        { id: 'd', text: 'Despedir al área financiera.' }
      ],
      correctOptionId: 'a',
      explanation: 'Pearson mide asociación lineal conjunta, pero establecer causalidad requiere control de variables confusoras o diseño experimental.',
      competencyStandard: 'Correlación vs. Causalidad en Análisis Empresarial.'
    },
    {
      scenario: 'Un equipo analiza la distribución de puntajes de evaluación de desempeño de 300 empleados y observa una "distribución bimodal" (dos picos claros).',
      question: '¿Qué hipótesis organizacional relevante sugiere esa forma visual?',
      options: [
        { id: 'a', text: 'Que probablemente coexisten dos subgrupos distintos mezclados en los datos (ej. sedes, turnos o niveles de antigüedad con desempeños muy diferentes) que conviene segmentar.' },
        { id: 'b', text: 'Que todos los 300 empleados tienen exactamente la misma nota.' },
        { id: 'c', text: 'Que la encuesta no tiene ningún dato numérico.' },
        { id: 'd', text: 'Que es obligatorio borrar un pico para que parezca normal.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las distribuciones bimodales suelen revelar la mezcla de dos poblaciones o dinámicas operativas diferenciadas.',
      competencyStandard: 'Análisis Exploratorio de Distribuciones.'
    },
    {
      scenario: 'Un comité compara tasas de variación interanual: la Sucursal Norte creció de $10M a $15M (+50%), mientras la Sucursal Centro creció de $200M a $220M (+10%).',
      question: '¿Por qué es indispensable analizar tanto la variación relativa (%) como la variación absoluta ($)?',
      options: [
        { id: 'a', text: 'Porque bases pequeñas generan porcentajes altos (+50% = +$5M), mientras bases grandes aportan mayor volumen absoluto (+10% = +$20M) al resultado total.' },
        { id: 'b', text: 'Porque el porcentaje siempre aporta más dinero que el valor absoluto.' },
        { id: 'c', text: 'Porque $5M es mayor que $20M en caja real.' },
        { id: 'd', text: 'Porque los valores absolutos no sirven en contabilidad.' }
      ],
      correctOptionId: 'a',
      explanation: 'Contextualizar tasas porcentuales con magnitudes absolutas evita decisiones estratégicas miopes.',
      competencyStandard: 'Análisis Relativo vs. Absoluto en Gestión.'
    },
    {
      scenario: 'En un análisis de percentiles de tiempos de respuesta a PQRS, el Percentil 90 (P90) se ubica en 12 días hábiles.',
      question: '¿Qué explica de forma comprensible este indicador para un director de servicio?',
      options: [
        { id: 'a', text: 'Que el 90% de las PQRS se resuelven en 12 días hábiles o menos, y el 10% más lento supera ese umbral.' },
        { id: 'b', text: 'Que el 90% de las PQRS tarda exactamente 90 días.' },
        { id: 'c', text: 'Que solo se respondieron 12 casos en el año.' },
        { id: 'd', text: 'Que el promedio aritmético es 90 días.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los percentiles describen acuerdos de nivel de servicio (SLA) con precisión sobre la cola de demoras.',
      competencyStandard: 'Medidas de Posición (Cuartiles y Percentiles).'
    },
    {
      scenario: 'Cuando se presenta un estudio de clima con promedios nacionales agregados que ocultan conflictos graves en una planta específica:',
      question: '¿Qué fenómeno analítico se está cometiendo si no se desagrega por sede?',
      options: [
        { id: 'a', text: 'Sesgo de agregación (similar a la paradoja de Simpson / falacia ecológica), donde el promedio global oculta realidades críticas locales.' },
        { id: 'b', text: 'Exceso de segmentación estadística.' },
        { id: 'c', text: 'Muestreo estratificado perfecto.' },
        { id: 'd', text: 'Cálculo exacto de mediana.' }
      ],
      correctOptionId: 'a',
      explanation: 'Desagregar datos por unidad de análisis evita que buenos resultados de áreas grandes maquillen crisis locales.',
      competencyStandard: 'Segmentación y Desagregación Analítica.'
    }
  ],
  Convergente: [
    {
      scenario: 'Las ventas mensuales (en millones COP) de los últimos 5 meses fueron: 40, 45, 50, 45, 70.',
      question: 'Calcule con exactitud la Media aritmética, la Mediana y la Moda de esta serie.',
      options: [
        { id: 'a', text: 'Media = 50 (250/5); Mediana = 45 (serie ordenada: 40, 45, 45, 50, 70); Moda = 45.' },
        { id: 'b', text: 'Media = 45; Mediana = 50; Moda = 70.' },
        { id: 'c', text: 'Media = 50; Mediana = 50; Moda = 40.' },
        { id: 'd', text: 'Media = 62.5; Mediana = 45; Moda = 50.' }
      ],
      correctOptionId: 'a',
      explanation: 'Suma = 250 / 5 = 50 (media). Ordenado [40, 45, 45, 50, 70]: centro = 45 (mediana) y valor más repetido = 45 (moda).',
      competencyStandard: 'Cálculo de Media, Mediana y Moda.'
    },
    {
      scenario: 'Un indicador de tiempo de entrega muestra una media aritmética x̄ = 20 horas y una desviación estándar s = 5 horas.',
      question: '¿Cuál es el Coeficiente de Variación (CV = s / x̄ × 100)?',
      options: [
        { id: 'a', text: '25% (5 / 20 × 100 = 25%).' },
        { id: 'b', text: '400% (20 / 5 × 100).' },
        { id: 'c', text: '15% (20 - 5).' },
        { id: 'd', text: '4% (20 / 5).' }
      ],
      correctOptionId: 'a',
      explanation: 'CV = (5 / 20) × 100% = 25%, permitiendo comparar dispersión entre variables con distintas unidades.',
      competencyStandard: 'Cálculo del Coeficiente de Variación.'
    },
    {
      scenario: 'En una fábrica, el 60% de las órdenes se procesan en Línea A (tasa de error 2%) y el 40% en Línea B (tasa de error 5%).',
      question: '¿Cuál es la probabilidad total de que una orden elegida al azar presente un error?',
      options: [
        { id: 'a', text: '3.2% (0.60 × 0.02 + 0.40 × 0.05 = 0.012 + 0.020 = 0.032).' },
        { id: 'b', text: '7.0% (2% + 5%).' },
        { id: 'c', text: '3.5% (promedio simple sin ponderar).' },
        { id: 'd', text: '1.0%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Por el teorema de probabilidad total, se ponderan las probabilidades condicionales por el peso de cada línea.',
      competencyStandard: 'Probabilidad Total y Ponderación Estadística.'
    },
    {
      scenario: 'La variación de ventas pasó de $120.000.000 en 2024 a $150.000.000 en 2025.',
      question: '¿Cuál es el porcentaje exacto de crecimiento interanual?',
      options: [
        { id: 'a', text: '+25% ((150 - 120) / 120 × 100 = 30 / 120 × 100 = 25%).' },
        { id: 'b', text: '+20% (30 / 150 × 100).' },
        { id: 'c', text: '+30%.' },
        { id: 'd', text: '+125%.' }
      ],
      correctOptionId: 'a',
      explanation: 'La tasa de variación porcentual siempre divide el cambio neto sobre el periodo base inicial ((Vf - Vi) / Vi × 100).',
      competencyStandard: 'Cálculo de Variación Porcentual.'
    },
    {
      scenario: 'Un modelo de regresión lineal simple entre horas de publicidad digital (X) y pedidos diarios (Y) arroja la ecuación Ŷ = 15 + 4X, con R² = 0.81.',
      question: 'Si se invierten X = 10 horas, ¿cuál es el pronóstico de pedidos y qué indica R² = 0.81?',
      options: [
        { id: 'a', text: 'Ŷ = 55 pedidos (15 + 4×10) y el 81% de la variabilidad en los pedidos es explicada por las horas de publicidad en este modelo.' },
        { id: 'b', text: 'Ŷ = 190 pedidos y hay un error del 81%.' },
        { id: 'c', text: 'Ŷ = 40 pedidos y no hay relación lineal.' },
        { id: 'd', text: 'Ŷ = 19 pedidos y solo aplica si X es cero.' }
      ],
      correctOptionId: 'a',
      explanation: 'Sustituyendo X=10 da 55; el coeficiente de determinación R² cuantifica la proporción de varianza explicada.',
      competencyStandard: 'Regresión Lineal Simple y Coeficiente R².'
    }
  ],
  Asimilador: [
    {
      scenario: 'La estadística aplicada a las organizaciones se divide en dos grandes ramas complementarias.',
      question: '¿Qué diferencia teórica separa la Estadística Descriptiva de la Estadística Inferencial?',
      options: [
        { id: 'a', text: 'La Descriptiva organiza, resume y presenta características de los datos observados; la Inferencial estima parámetros, intervalos de confianza y prueba hipótesis sobre la población a partir de una muestra.' },
        { id: 'b', text: 'La Descriptiva usa solo texto y la Inferencial solo gráficos circulares.' },
        { id: 'c', text: 'La Inferencial prohíbe el uso de muestras.' },
        { id: 'd', text: 'No existe ninguna diferencia metodológica entre ambas.' }
      ],
      correctOptionId: 'a',
      explanation: 'La estadística descriptiva resume la muestra o censo; la inferencial generaliza con márgenes de incertidumbre medidos.',
      competencyStandard: 'Estadística Descriptiva vs. Inferencial.'
    },
    {
      scenario: 'En una distribución aproximadamente normal (campana de Gauss) con media μ y desviación estándar σ:',
      question: '¿Qué establece la regla empírica respecto al intervalo μ ± 2σ?',
      options: [
        { id: 'a', text: 'Que aproximadamente el 95% de las observaciones se encuentran comprendidas dentro de dos desviaciones estándar alrededor de la media (y ~68% en μ ± 1σ).' },
        { id: 'b', text: 'Que exactamente el 10% de los datos cae en ese rango.' },
        { id: 'c', text: 'Que la media es siempre igual a cero y la desviación negativa.' },
        { id: 'd', text: 'Que el 100% de los datos está fuera de μ ± 2σ.' }
      ],
      correctOptionId: 'a',
      explanation: 'La regla 68-95-99.7 fundamenta el control estadístico de procesos y límites de tolerancia.',
      competencyStandard: 'Distribución Normal y Regla Empírica.'
    },
    {
      scenario: 'Respecto a las medidas de forma: Asimetría (Sesgo) y Curtosis:',
      question: '¿Qué describe una asimetría positiva (sesgo hacia la derecha) en ingresos o tiempos de espera?',
      options: [
        { id: 'a', text: 'Concentración de valores en el extremo bajo y una cola larga hacia valores altos extremos, haciendo que Media > Mediana > Moda.' },
        { id: 'b', text: 'Distribución perfectamente simétrica donde Media = Mediana = Moda.' },
        { id: 'c', text: 'Cola larga hacia la izquierda con valores negativos únicamente.' },
        { id: 'd', text: 'Desviación estándar igual a cero.' }
      ],
      correctOptionId: 'a',
      explanation: 'En variables económicas y tiempos de respuesta es típico hallar asimetría positiva donde pocos valores altos arrastran la media.',
      competencyStandard: 'Medidas de Forma: Asimetría y Curtosis.'
    },
    {
      scenario: 'El coeficiente de correlación lineal de Pearson (r) toma valores estrictos dentro de un rango matemático.',
      question: '¿Cuál es el rango teórico válido de r y qué significa r = -0.92?',
      options: [
        { id: 'a', text: 'Varía entre -1 y +1; r = -0.92 indica una correlación lineal negativa muy fuerte (al aumentar una variable, la otra disminuye sistemáticamente).' },
        { id: 'b', text: 'Varía entre 0 y 100; -0.92 es un error de cálculo imposible.' },
        { id: 'c', text: 'r = -0.92 indica ausencia total de relación entre variables.' },
        { id: 'd', text: 'Varía entre -∞ y +∞.' }
      ],
      correctOptionId: 'a',
      explanation: 'r ∈ [-1, 1]; valores cercanos a -1 o +1 revelan fuerte asociación lineal inversa o directa respectivamente.',
      competencyStandard: 'Teoría del Coeficiente de Correlación de Pearson.'
    },
    {
      scenario: 'Al formular una prueba estadística de hipótesis sobre el impacto de un programa de mejora:',
      question: '¿Qué representan la Hipótesis Nula (H₀) y el valor p (p-value < 0.05)?',
      options: [
        { id: 'a', text: 'H₀ plantea ausencia de diferencia o efecto; si p < 0.05, la evidencia muestral es suficientemente improbable bajo H₀, permitiendo rechazar H₀ con 95% de confianza.' },
        { id: 'b', text: 'H₀ es la conclusión final deseada y p < 0.05 significa error del 95%.' },
        { id: 'c', text: 'p < 0.05 obliga siempre a aceptar la hipótesis nula.' },
        { id: 'd', text: 'H₀ solo se aplica a encuestas sin números.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las pruebas de hipótesis evitan tomar decisiones gerenciales basadas en fluctuaciones aleatorias del muestreo.',
      competencyStandard: 'Fundamentos de Prueba de Hipótesis.'
    }
  ]
});

const rap4Diff = makeQuestions('c13_r4', {
  Acomodador: [
    {
      scenario: 'La junta directiva revisará en 10 minutos el desempeño trimestral de ventas de 12 meses de 4 líneas de producto.',
      question: '¿Qué tipo de gráfico comunica la evolución temporal comparada de forma más clara e inmediata?',
      options: [
        { id: 'a', text: 'Un gráfico de líneas múltiples (tiempo en eje X, ventas en eje Y, una línea por categoría) con etiquetas directas en los valores finales.' },
        { id: 'b', text: 'Un gráfico circular (torta) 3D con 48 porciones.' },
        { id: 'c', text: 'Una tabla de texto plano con 480 celdas sin formato.' },
        { id: 'd', text: 'Un radar de 12 puntas con fondo negro y letras grises.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las series temporales se leen intuitivamente en gráficos de líneas, evitando tortas sobrecargadas o efectos 3D distorsionantes.',
      competencyStandard: 'Selección Efectiva de Gráficos de Visualización.'
    },
    {
      scenario: 'Un analista prepara un gráfico de barras de quejas donde el eje vertical (Y) empieza en 980 y termina en 1.000, haciendo que 995 parezca 10 veces mayor que 982.',
      question: '¿Qué corrección ética y técnica debe realizar antes de enviar el informe?',
      options: [
        { id: 'a', text: 'Iniciar el eje Y de gráficos de barras en cero (0) para preservar la proporcionalidad visual real de las longitudes.' },
        { id: 'b', text: 'Mantener el eje truncado para asustar a la gerencia.' },
        { id: 'c', text: 'Eliminar todos los números de los ejes.' },
        { id: 'd', text: 'Inclinar las barras en 3D para disimular la escala.' }
      ],
      correctOptionId: 'a',
      explanation: 'En gráficos de barras la magnitud se juzga por longitud desde cero; truncar el eje Y induce engaño visual.',
      competencyStandard: 'Integridad Visual y Ética en Gráficos.'
    },
    {
      scenario: 'Al diseñar un tablero gerencial (Dashboard) en Power BI o Excel para uso diario de supervisores:',
      question: '¿Qué decisión de diseño garantiza adopción rápida en la operación?',
      options: [
        { id: 'a', text: 'Priorizar 4 a 6 KPI clave en la parte superior, incluir segmentadores interactivos (fecha, sede), usar semáforos consistentes y mostrar comparación contra meta.' },
        { id: 'b', text: 'Llenar una sola pantalla con 35 gráficos diminutos y 8 colores neón.' },
        { id: 'c', text: 'Omitir las metas de referencia para que no se sepa si el valor es bueno o malo.' },
        { id: 'd', text: 'Actualizar los datos únicamente una vez cada dos años.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un buen dashboard responde en segundos qué pasó, frente a qué meta y dónde filtrar para actuar.',
      competencyStandard: 'Diseño Práctico de Dashboards Operativos.'
    },
    {
      scenario: 'Al enviar por correo un informe ejecutivo con datos sensibles de nómina y márgenes por cliente a gerentes externos:',
      question: '¿Qué medida práctica protege la confidencialidad antes de despachar el reporte?',
      options: [
        { id: 'a', text: 'Anonimizar o agregar datos personales innecesarios, exportar en PDF protegido o compartir enlace con permisos restringidos según necesidad de conocer.' },
        { id: 'b', text: 'Adjuntar la base cruda completa con cédulas y teléfonos sin restricción en copia oculta.' },
        { id: 'c', text: 'Subirlo a un enlace público indexable en buscadores.' },
        { id: 'd', text: 'Publicarlo en redes sociales corporativas.' }
      ],
      correctOptionId: 'a',
      explanation: 'La entrega de informes exige mínimo privilegio, anonimización cuando aplique y control de acceso.',
      competencyStandard: 'Seguridad en Distribución de Informes Ejecutivos.'
    },
    {
      scenario: 'Cinco minutos antes de presentar el informe, descubre que la tasa de rotación se calculó con un denominador desactualizado.',
      question: '¿Qué conducta profesional corresponde de inmediato?',
      options: [
        { id: 'a', text: 'Corregir el cálculo de inmediato con transparencia, actualizar cifras y tablas derivadas, y advertir la corrección antes de decidir.' },
        { id: 'b', text: 'Presentar el dato erróneo esperando que nadie lo note.' },
        { id: 'c', text: 'Borrar el indicador sin decir nada.' },
        { id: 'd', text: 'Culpar al programa de cómputo sin revisar la fórmula.' }
      ],
      correctOptionId: 'a',
      explanation: 'La credibilidad del analista de información reposa en la veracidad verificada y corrección oportuna.',
      competencyStandard: 'Veracidad y Calidad de Informes Gerenciales.'
    }
  ],
  Divergente: [
    {
      scenario: 'Debe presentar los mismos resultados de investigación de mercados tanto a la Junta Directiva (tiempo limitado, foco estratégico) como al equipo operativo de tienda.',
      question: '¿Cómo adaptar la narrativa (Data Storytelling) manteniendo rigor único de cifras?',
      options: [
        { id: 'a', text: 'Para gerencia, abrir con Resumen Ejecutivo, hallazgos clave, impacto financiero y recomendaciones; para operación, detallar causas prácticas, ejemplos de clientes y acciones de turno.' },
        { id: 'b', text: 'Entregar 120 diapositivas idénticas llenas de fórmulas a ambos grupos.' },
        { id: 'c', text: 'Cambiar las cifras numéricas según convenga a cada público.' },
        { id: 'd', text: 'Omitir las conclusiones en ambas presentaciones.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Data Storytelling adapta profundidad y enfoque al público decisor sin alterar jamás la veracidad del dato.',
      competencyStandard: 'Comunicación Estratégica y Data Storytelling.'
    },
    {
      scenario: 'En una presentación visual sobre causas de deserción estudiantil/clientes, el gráfico muestra seis barras grises idénticas y un título genérico "Gráfico 1".',
      question: '¿Cómo transformar ese visual para comunicar una conclusión inmediata (Preattentive Attributes)?',
      options: [
        { id: 'a', text: 'Usar un título accionable con el hallazgo ("El tiempo de espera genera 54% de las bajas"), resaltar en color acento la barra principal y atenuar en gris las secundarias.' },
        { id: 'b', text: 'Pintar cada barra de un color brillante distinto del arcoíris con sombras 3D.' },
        { id: 'c', text: 'Quitar todas las etiquetas de categoría.' },
        { id: 'd', text: 'Aumentar el tamaño de la cuadrícula de fondo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El uso intencional del color y títulos declarativos guía la atención del lector hacia el mensaje central en segundos.',
      competencyStandard: 'Storytelling Visual y Jerarquía Atencional.'
    },
    {
      scenario: 'Al redactar las conclusiones y recomendaciones de un informe administrativo:',
      question: '¿Qué diferencia clara hace que un informe impulse decisiones en lugar de quedarse engavetado?',
      options: [
        { id: 'a', text: 'Cada conclusión responde directamente a un objetivo con evidencia numérica, y cada recomendación precisa acción, responsable sugerido, plazo e impacto esperado.' },
        { id: 'b', text: 'Escribir deseos genéricos como "Hay que mejorar todo mucho más".' },
        { id: 'c', text: 'Repetir textualmente todas las tablas de anexos sin interpretarlas.' },
        { id: 'd', text: 'Evitar mencionar brechas negativas halladas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las recomendaciones accionables traducen hallazgos estadísticos en hojas de ruta gerenciales.',
      competencyStandard: 'Redacción de Conclusiones y Recomendaciones.'
    },
    {
      scenario: 'Un equipo compara mostrar participación de mercado de 8 competidores en un gráfico de torta vs. un gráfico de barras horizontales ordenadas.',
      question: '¿Por qué el gráfico de barras horizontales ordenadas resulta superior en claridad perceptiva?',
      options: [
        { id: 'a', text: 'Porque el ojo humano compara longitudes alineadas mucho más rápido y preciso que ángulos o áreas circulares, además de facilitar leer etiquetas largas.' },
        { id: 'b', text: 'Porque las tortas no pueden mostrar porcentajes.' },
        { id: 'c', text: 'Porque las barras horizontales no necesitan datos reales.' },
        { id: 'd', text: 'Porque las tortas son ilegales en Excel.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cuando existen más de 3-4 categorías, las barras ordenadas superan ampliamente a los gráficos circulares.',
      competencyStandard: 'Percepción Visual en Gráficos Estadísticos.'
    },
    {
      scenario: 'Antes de emitir un informe comparativo donde una cifra cayó 15% por cierre temporal de vía pública durante 10 días:',
      question: '¿Por qué es clave incluir una nota metodológica o contexto cualitativo junto al gráfico?',
      options: [
        { id: 'a', text: 'Para evitar interpretaciones erróneas atribuyendo el descenso a fallas del equipo comercial cuando existió un evento externo extraordinario.' },
        { id: 'b', text: 'Para ocultar la caída de ventas.' },
        { id: 'c', text: 'Para justificar no volver a medir ventas.' },
        { id: 'd', text: 'Para reemplazar la tabla de datos por una anécdota.' }
      ],
      correctOptionId: 'a',
      explanation: 'El contexto documentado protege la objetividad interpretativa frente a factores exógenos.',
      competencyStandard: 'Contextualización de Resultados Analíticos.'
    }
  ],
  Convergente: [
    {
      scenario: 'Necesita graficar simultáneamente tres variables cuantitativas para 15 sucursales: Inversión en mercadeo (eje X), Ventas logradas (eje Y) y Margen de utilidad (tamaño).',
      question: '¿Qué tipo de gráfico estadístico corresponde exactamente a esta necesidad?',
      options: [
        { id: 'a', text: 'Gráfico de Burbujas (extensión del gráfico de dispersión X-Y con tercera dimensión en área de burbuja).' },
        { id: 'b', text: 'Gráfico circular simple.' },
        { id: 'c', text: 'Histograma de frecuencias univariado.' },
        { id: 'd', text: 'Diagrama de Pareto.' }
      ],
      correctOptionId: 'a',
      explanation: 'El gráfico de burbujas representa relaciones bivariadas X-Y añadiendo una tercera variable cuantitativa mediante tamaño.',
      competencyStandard: 'Gráficos Multivariados (Dispersión y Burbujas).'
    },
    {
      scenario: 'Debe representar cómo evoluciona la distribución (mediana, rango intercuartílico, mínimos, máximos y outliers) de tiempos de entrega entre 4 transportadoras.',
      question: '¿Qué gráfico técnico resume todos esos estadísticos de posición y dispersión en una sola vista?',
      options: [
        { id: 'a', text: 'Diagrama de Caja y Bigotes (Boxplot).' },
        { id: 'b', text: 'Gráfico de anillos.' },
        { id: 'c', text: 'Pictograma de camiones.' },
        { id: 'd', text: 'Gráfico de área apilada.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Boxplot compara simultáneamente mediana, cuartiles Q1-Q3, amplitud y valores atípicos entre grupos.',
      competencyStandard: 'Diagrama de Caja y Bigotes (Boxplot).'
    },
    {
      scenario: 'En un informe gerencial de resultados se muestra: Utilidad Bruta (+$120M), Gastos Administrativos (-$45M), Gastos Ventas (-$30M), Impuestos (-$15M) y Utilidad Neta Final ($30M).',
      question: '¿Qué gráfico explica secuencialmente cómo el valor inicial se suma y resta hasta llegar al resultado final?',
      options: [
        { id: 'a', text: 'Gráfico de Cascada (Waterfall Chart).' },
        { id: 'b', text: 'Gráfico de dispersión XY.' },
        { id: 'c', text: 'Histograma de barras agrupadas.' },
        { id: 'd', text: 'Gráfico de torta.' }
      ],
      correctOptionId: 'a',
      explanation: 'El gráfico de cascada visualiza el efecto acumulativo positivo y negativo de cada partida financiera u operativa.',
      competencyStandard: 'Gráfico de Cascada (Waterfall) en Informes.'
    },
    {
      scenario: 'Un Dashboard comercial indica: Ventas Reales = $84.000.000 frente a Presupuesto Meta = $80.000.000; Margen Neto = 14% frente a Meta = 18%.',
      question: '¿Cuál es el porcentaje de cumplimiento de cada KPI y su estado correcto?',
      options: [
        { id: 'a', text: 'Cumplimiento Ventas = 105% (Verde/Superado); Cumplimiento Margen = 77.8% de la meta (Amarillo o Rojo según umbral de tolerancia).' },
        { id: 'b', text: 'Ambos indicadores están en 100% de cumplimiento.' },
        { id: 'c', text: 'Ventas cumplió 95% y Margen cumplió 128%.' },
        { id: 'd', text: 'No pueden medirse juntos en un tablero.' }
      ],
      correctOptionId: 'a',
      explanation: '84/80 = 105% en ventas y 14/18 = 77.8% en margen; cruzar volumen con rentabilidad evita crecer destruyendo margen.',
      competencyStandard: 'Lectura de KPIs y Cumplimiento de Metas.'
    },
    {
      scenario: 'En Power BI / tablas dinámicas, un usuario crea un campo calculado de Margen sumando porcentajes individuales en lugar de dividir la suma de utilidad sobre la suma de ventas.',
      question: '¿Por qué es obligatorio calcular proporciones con medidas agregadas (SUM(Utilidad) / SUM(Ventas))?',
      options: [
        { id: 'a', text: 'Porque promediar o sumar porcentajes de filas distintas arroja resultados matemáticamente falsos al ignorar el peso ponderado de cada transacción.' },
        { id: 'b', text: 'Porque las divisiones están prohibidas en Power BI.' },
        { id: 'c', text: 'Porque sumar porcentajes da siempre 100%.' },
        { id: 'd', text: 'Solo por estética de fuente.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las razones o tasas deben calcularse siempre sobre los numeradores y denominadores agregados del nivel filtrado.',
      competencyStandard: 'Cálculo Correcto de Razones Agregadas en BI.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Un informe técnico formal de procesamiento de información organizacional sigue una estructura lógica estándar (NTC / metodológica).',
      question: '¿Qué secciones esenciales garantizan rigor, trazabilidad y utilidad ejecutiva del informe?',
      options: [
        { id: 'a', text: 'Portada e identificación, Resumen Ejecutivo, Introducción y Objetivos, Ficha Técnica/Metodología (población, muestra, fuentes), Análisis y Resultados Visuales, Conclusiones, Recomendaciones y Anexos.' },
        { id: 'b', text: 'Únicamente tres capturas de pantalla sin título ni explicación.' },
        { id: 'c', text: 'Anexos crudos de 500 páginas sin resumen ni metodología.' },
        { id: 'd', text: 'Opiniones personales sin citar fuentes ni periodos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ficha Técnica metodológica y el Resumen Ejecutivo otorgan validez científica y agilidad directiva al informe.',
      competencyStandard: 'Estructura Técnica de Informes de Investigación y Gestión.'
    },
    {
      scenario: 'En Inteligencia de Negocios (Business Intelligence) se distinguen cuatro niveles de analítica organizacional.',
      question: '¿Qué progresión teórica conecta estos cuatro niveles?',
      options: [
        { id: 'a', text: 'Descriptiva (¿qué pasó?) → Diagnóstica (¿por qué pasó?) → Predictiva (¿qué probablemente pasará?) → Prescriptiva (¿qué debemos hacer para optimizarlo?).' },
        { id: 'b', text: 'Prescriptiva → Descriptiva sin diagnóstico.' },
        { id: 'c', text: 'Únicamente descriptiva histórica sin análisis de causas.' },
        { id: 'd', text: 'Adivinación cualitativa → Eliminación de registros.' }
      ],
      correctOptionId: 'a',
      explanation: 'Escalar de lo descriptivo hacia lo diagnóstico, predictivo y prescriptivo multiplica el valor estratégico del dato.',
      competencyStandard: 'Niveles de Madurez Analítica (BI).'
    },
    {
      scenario: 'El principio de Edward Tufte sobre "Razón Tinta-Dato" (Data-Ink Ratio) guía el diseño profesional de visualización.',
      question: '¿Qué postula conceptualmente este principio?',
      options: [
        { id: 'a', text: 'Maximizar la proporción de elementos gráficos dedicados a mostrar datos reales, eliminando adornos innecesarios ("chartjunk") como fondos 3D, sombras pesadas y cuadrículas saturadas.' },
        { id: 'b', text: 'Usar la mayor cantidad posible de íconos decorativos y colores brillantes.' },
        { id: 'c', text: 'Ocultar los ejes numéricos bajo texturas.' },
        { id: 'd', text: 'Imprimir siempre a doble tinta negra.' }
      ],
      correctOptionId: 'a',
      explanation: 'La claridad visual surge de eliminar ruido decorativo para que el patrón de los datos resalte sin fricción cognitiva.',
      competencyStandard: 'Principios de Visualización de Datos (Tufte).'
    },
    {
      scenario: 'Al documentar la Ficha Técnica de un estudio estadístico publicado en un informe corporativo:',
      question: '¿Qué elementos mínimos aseguran auditabilidad y transparencia metodológica?',
      options: [
        { id: 'a', text: 'Entidad realizadora, población objetivo, marco muestral, tamaño de muestra, técnica de muestreo, margen de error, nivel de confianza, periodo de recolección y técnica aplicada.' },
        { id: 'b', text: 'Únicamente el nombre del diseñador de la portada.' },
        { id: 'c', text: 'El salario del encuestador y marca del computador.' },
        { id: 'd', text: 'Solo la fecha de impresión.' }
      ],
      correctOptionId: 'a',
      explanation: 'La ficha técnica permite evaluar la representatividad, alcance temporal y margen de error de cualquier cifra reportada.',
      competencyStandard: 'Ficha Técnica Estadística y Auditabilidad.'
    },
    {
      scenario: 'Dentro de la gestión del conocimiento y toma de decisiones basada en evidencia (ISO 9001 Numeral 7.1.6 / Principio 6):',
      question: '¿Por qué la norma exige "Toma de Decisiones Basada en la Evidencia"?',
      options: [
        { id: 'a', text: 'Porque analizar información objetiva y verificada reduce la incertidumbre y subjetividad, aumentando la probabilidad de lograr los resultados planificados.' },
        { id: 'b', text: 'Porque prohíbe escuchar la experiencia del talento humano.' },
        { id: 'c', text: 'Porque obliga a esperar cinco años antes de tomar cualquier medida.' },
        { id: 'd', text: 'Porque solo aplica al departamento de sistemas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Integrar análisis estadístico confiable en las decisiones gerenciales es un pilar central de los sistemas de gestión.',
      competencyStandard: 'Toma de Decisiones Basada en la Evidencia (ISO 9001).'
    }
  ]
});

export const COMP_210601013: CompetencyDefinition = {
  id: '210601013',
  code: '210601013',
  name: 'PROCESAR LA INFORMACIÓN DE ACUERDO CON LAS NECESIDADES DE LA ORGANIZACIÓN',
  shortName: 'Procesamiento de Información',
  area: 'Analítica, Estadística y Datos',
  description: 'Recolección, validación, tabulación, análisis estadístico descriptivo/inferencial, visualización en tableros e informes ejecutivos para la toma de decisiones.',
  program: 'Tecnólogo en Gestión Empresarial',
  programCode: '621201',
  level: 'Tecnólogo',
  institution: 'SERVICIO NACIONAL DE APRENDIZAJE - SENA',
  totalHours: 160,
  passingScorePercentage: 70,
  normativeStandards: ['Ley 1581/2012', 'ISO 9001:2015', 'Estadística Aplicada', 'Inteligencia de Negocios'],
  raps: [
    {
      id: 'rap1',
      code: 'RAP 01',
      shortName: 'Recolección e Instrumentos',
      title: 'RAP 1: Diseño de Instrumentos y Recolección de Datos',
      learningOutcome: 'Determinar fuentes, técnicas de muestreo e instrumentos válidos y confiables para recolectar información organizacional conforme a estándares éticos y normativos.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Fuentes Primarias/Secundarias, Variables y Escalas (Nominal, Ordinal, Intervalo, Razón), Muestreo Probabilístico, Validez/Confiabilidad y Ley 1581.',
      topics: [
        {
          id: 'c13_t1_1',
          title: '1. Fuentes de Información, Variables y Escalas de Medición',
          subtitle: 'Fundamentos del levantamiento de datos',
          keyConcept: 'Toda variable debe definirse desde los objetivos en su escala correcta (Nominal, Ordinal, Intervalo o Razón) antes de elegir instrumento.',
          content: [
            'Fuentes Primarias (encuestas, entrevistas, focus groups, observación) vs. Fuentes Secundarias (ERP, DANE, gremios).',
            'Variables Cualitativas (Nominal/Ordinal) vs. Cuantitativas (Discretas/Continuas).',
            'Operacionalización: Dimensión → Indicador → Ítem de pregunta neutral.'
          ],
          normativeReference: 'Ley 1581 de 2012 (Autorización de Tratamiento de Datos).'
        },
        {
          id: 'c13_t1_2',
          title: '2. Muestreo, Prueba Piloto y Calidad en Campo',
          subtitle: 'Representatividad sin sesgos',
          keyConcept: 'La muestra finita y la prueba piloto previenen errores de diseño antes del despliegue masivo.',
          content: [
            'Muestreo Probabilístico: Aleatorio simple, Estratificado proporcional y Sistemático.',
            'Validez (mide el constructo esperado) y Confiabilidad (consistencia al repetir).'
          ],
          normativeReference: 'Estándares DANE / Investigación Metodológica.'
        }
      ],
      questions: rap1Diff.Convergente,
      differentiatedQuestions: rap1Diff,
      simulator: {
        title: 'Simulador de Clasificación de Variables y Escalas',
        subtitle: 'Clasifique cada dato organizacional según su escala estadística correcta',
        instruction: 'Asigne cada variable del cuestionario a Nominal, Ordinal o Cuantitativa (Discreta/Continua):',
        categories: [
          { id: 'nominal', label: 'Cualitativa Nominal', shortLabel: 'Nominal', description: 'Categorías o etiquetas sin orden jerárquico', colorClass: 'bg-sky-50 border-sky-300 text-sky-900' },
          { id: 'ordinal', label: 'Cualitativa Ordinal', shortLabel: 'Ordinal', description: 'Categorías ordenadas jerárquicamente (ej. Likert)', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
          { id: 'cuanti', label: 'Cuantitativa (Discreta / Continua)', shortLabel: 'Cuantitativa', description: 'Conteos o mediciones numéricas operables', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
        ],
        items: [
          { id: '1', prompt: 'Ciudad de residencia del cliente (Bogotá, Medellín, Cali, Barranquilla).', category: 'nominal', feedback: '¡Correcto! Etiqueta categórica sin jerarquía numérica.' },
          { id: '2', prompt: 'Nivel de satisfacción en escala de 1 (Muy insatisfecho) a 5 (Muy satisfecho).', category: 'ordinal', feedback: '¡Exacto! Las escalas Likert son ordinales.' },
          { id: '3', prompt: 'Número de devoluciones registradas por sucursal al mes.', category: 'cuanti', feedback: '¡Muy bien! Conteo numérico (cuantitativa discreta).' },
          { id: '4', prompt: 'Canal de ingreso de la PQRS (Web, Teléfono, Presencial, WhatsApp).', category: 'nominal', feedback: '¡Correcto! Categorías nominales sin orden.' },
          { id: '5', prompt: 'Rango jerárquico del cargo (Operario, Supervisor, Coordinador, Gerente).', category: 'ordinal', feedback: '¡Exacto! Existe orden ascendente claro entre categorías.' },
          { id: '6', prompt: 'Valor facturado mensual en pesos colombianos (COP).', category: 'cuanti', feedback: '¡Correcto! Magnitud monetaria cuantitativa de razón.' }
        ]
      }
    },
    {
      id: 'rap2',
      code: 'RAP 02',
      shortName: 'Tabulación y Limpieza ETL',
      title: 'RAP 2: Depuración, Tabulación y Estructuración de Bases de Datos',
      learningOutcome: 'Tabular, depurar y consolidar bases de datos organizacionales aplicando principios de integridad, Tidy Data y herramientas ofimáticas avanzadas.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Ciclo ETL, Limpieza de Anomalías y Duplicados, Tidy Data, Llaves Primarias/Integridad Referencial, Tablas Dinámicas y Tablas de Contingencia.',
      topics: [
        {
          id: 'c13_t2_1',
          title: '1. Depuración (Data Cleaning), ETL y Tidy Data',
          subtitle: 'De datos crudos a tablas confiables',
          keyConcept: 'Cada variable en una columna, cada observación en una fila y un catálogo único sin errores tipográficos.',
          content: [
            'Etapas ETL: Extract (extraer), Transform (estandarizar fechas/textos, quitar duplicados, tratar nulos) y Load.',
            'Validación de Datos con listas cerradas y bitácora de valores atípicos.'
          ],
          normativeReference: 'Estándar Tidy Data y Calidad de Datos ISO 8000.'
        },
        {
          id: 'c13_t2_2',
          title: '2. Modelado Relacional, Tablas Dinámicas y Contingencia',
          subtitle: 'Consolidación multidimensional',
          keyConcept: 'Separar hechos de dimensiones con llaves únicas y cruzar variables mediante tablas dinámicas y funciones condicionales.',
          content: [
            'Integridad referencial: clave primaria única vs. clave foránea válida.',
            'Tablas de frecuencia (absoluta, relativa, acumulada) y regla de Sturges para datos agrupados.'
          ],
          normativeReference: 'Estándares de Gestión de Bases de Datos Relacionales.'
        }
      ],
      questions: rap2Diff.Convergente,
      differentiatedQuestions: rap2Diff,
      simulator: {
        title: 'Simulador de Auditoría de Calidad de Datos (ETL)',
        subtitle: 'Identifique si cada registro cumple reglas de tabulación limpia o presenta falla',
        instruction: 'Clasifique cada práctica como Base Limpia / Válida o Defecto de Calidad (Requiere ETL):',
        categories: [
          { id: 'clean', label: 'Cumple Estructura Limpia', shortLabel: 'Válido / Limpio', description: 'Atomicidad, formato homogéneo y trazabilidad', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'dirty', label: 'Defecto de Calidad / Falla ETL', shortLabel: 'Requiere Limpieza', description: 'Compromete cruces, sumas o integridad', colorClass: 'bg-rose-50 border-rose-300 text-rose-900' },
        ],
        items: [
          { id: '1', prompt: 'Una celda contiene "Juan Gómez - Cali - $450.000 - Pagado" todo junto.', category: 'dirty', feedback: '¡Correcto! Viola atomicidad; debe separarse en 4 columnas.' },
          { id: '2', prompt: 'Columna Ciudad alimentada con catálogo desplegable normalizado DANE.', category: 'clean', feedback: '¡Exacto! Previene variantes tipográficas.' },
          { id: '3', prompt: 'Edad registrada como "999" y 14 filas repetidas con el mismo ID de factura.', category: 'dirty', feedback: '¡Muy bien! Requiere depuración de outliers y duplicados.' },
          { id: '4', prompt: 'Tabla de Hechos de Ventas vinculada por NIT único a tabla Maestra de Clientes.', category: 'clean', feedback: '¡Correcto! Modelo relacional sin redundancia.' },
          { id: '5', prompt: 'Subtotales manuales intercalados cada 10 filas dentro de la tabla de registros.', category: 'dirty', feedback: '¡Exacto! Rompe tablas dinámicas y duplica sumas.' },
          { id: '6', prompt: 'Diferenciar explícitamente "N/A (no aplica por filtro)" de "NR (sin respuesta)" en encuesta.', category: 'clean', feedback: '¡Correcto! Protege los denominadores del análisis.' }
        ]
      }
    },
    {
      id: 'rap3',
      code: 'RAP 03',
      shortName: 'Análisis Estadístico',
      title: 'RAP 3: Análisis Estadístico Descriptivo, Dispersión y Tendencias',
      learningOutcome: 'Aplicar medidas de tendencia central, posición, dispersión, probabilidad, correlación y series de tiempo para interpretar fenómenos empresariales.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Media vs. Mediana/Moda, Desviación Estándar y CV, Percentiles/Cuartiles, Correlación de Pearson vs. Causalidad, Regresión R² y Estacionalidad.',
      topics: [
        {
          id: 'c13_t3_1',
          title: '1. Tendencia Central, Posición y Dispersión',
          subtitle: 'Más allá del promedio simple',
          keyConcept: 'La media sin desviación estándar oculta la variabilidad; ante valores extremos atípicos, la mediana es el centro robusto.',
          content: [
            'Tendencia Central: Media (sensible a extremos), Mediana (centro robusto) y Moda.',
            'Dispersión: Rango, Varianza, Desviación Estándar (s) y Coeficiente de Variación (CV = s/x̄).',
            'Posición: Cuartiles (Q1-Q3) y Percentiles para SLA.'
          ],
          normativeReference: 'Control Estadístico de Procesos / ISO 22514.'
        },
        {
          id: 'c13_t3_2',
          title: '2. Correlación, Regresión, Pareto y Series Temporales',
          subtitle: 'Relaciones entre variables y pronóstico',
          keyConcept: 'Correlación (r ∈ [-1, 1]) mide asociación lineal, pero no demuestra causalidad por sí sola.',
          content: [
            'Regresión lineal simple (Ŷ = a + bX) y coeficiente de determinación R².',
            'Análisis de Pareto (80/20) y descomposición de estacionalidad vs. tendencia.'
          ],
          normativeReference: 'Métodos Cuantitativos para la Toma de Decisiones.'
        }
      ],
      questions: rap3Diff.Convergente,
      differentiatedQuestions: rap3Diff,
      simulator: {
        title: 'Simulador de Selección de Métrica Estadística',
        subtitle: 'Elija la medida estadística adecuada para cada problema gerencial',
        instruction: 'Asigne cada caso a Tendencia Robusta/Posición, Dispersión/Riesgo o Relación/Tendencia:',
        categories: [
          { id: 'posicion', label: 'Mediana / Percentiles (Robusta)', shortLabel: 'Mediana / Percentil', description: 'Distribuciones asimétricas o umbrales SLA', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'dispersion', label: 'Desviación Estándar / CV', shortLabel: 'Dispersión / CV', description: 'Estabilidad, riesgo operativo y uniformidad', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
          { id: 'relacion', label: 'Correlación / Regresión / Estacionalidad', shortLabel: 'Asociación / Tiempo', description: 'Vínculos entre variables y pronósticos', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
        ],
        items: [
          { id: '1', prompt: 'Representar el ingreso típico en nómina donde 2 ejecutivos ganan 20 veces más que los operarios.', category: 'posicion', feedback: '¡Correcto! La mediana evita la distorsión de salarios extremos.' },
          { id: '2', prompt: 'Evaluar cuál de dos proveedores con igual promedio de 5 días tiene entregas más impredecibles.', category: 'dispersion', feedback: '¡Exacto! La desviación estándar mide variabilidad del cumplimiento.' },
          { id: '3', prompt: 'Determinar qué tanto se asocia la inversión en pauta digital con el número mensual de pedidos.', category: 'relacion', feedback: '¡Muy bien! Se analiza mediante correlación r y regresión R².' },
          { id: '4', prompt: 'Garantizar que el 90% de las PQRS se respondan máximo en 10 días hábiles.', category: 'posicion', feedback: '¡Correcto! Corresponde al control del Percentil 90 (P90).' },
          { id: '5', prompt: 'Comparar variabilidad relativa de tiempos de empaque entre turnos usando CV (%).', category: 'dispersion', feedback: '¡Exacto! El CV mide estabilidad relativa a la media.' },
          { id: '6', prompt: 'Ajustar inventarios previendo picos históricos recurrentes cada diciembre.', category: 'relacion', feedback: '¡Correcto! Es modelamiento de estacionalidad en series de tiempo.' }
        ]
      }
    },
    {
      id: 'rap4',
      code: 'RAP 04',
      shortName: 'Visualización e Informes',
      title: 'RAP 4: Visualización de Datos, Dashboards e Informes Ejecutivos',
      learningOutcome: 'Diseñar visualizaciones íntegras, tableros gerenciales e informes técnicos con conclusiones y recomendaciones basadas en evidencia para la alta dirección.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Elección de Gráficos (Líneas, Barras desde cero, Cascada, Boxplot, Burbujas), Principio Data-Ink (Tufte), Data Storytelling, Ficha Técnica y Analítica BI.',
      topics: [
        {
          id: 'c13_t4_1',
          title: '1. Visualización Íntegra y Arquitectura de Dashboards',
          subtitle: 'Claridad visual sin distorsión',
          keyConcept: 'Cada gráfico responde a una pregunta: líneas para tiempo, barras desde cero para categorías, cascada para puentes financieros y boxplot para dispersión.',
          content: [
            'Principio Data-Ink de Tufte: eliminar 3D, saturación cromática y ruido decorativo.',
            'Reglas críticas: ejes de barras siempre en cero (0) y medidas agregadas para porcentajes.'
          ],
          normativeReference: 'Principios de Visualización de Datos e Inteligencia de Negocios.'
        },
        {
          id: 'c13_t4_2',
          title: '2. Data Storytelling e Informe Técnico Gerencial',
          subtitle: 'De los números a la decisión',
          keyConcept: 'Un informe efectivo integra Ficha Técnica transparente, Resumen Ejecutivo, hallazgos visuales y recomendaciones accionables.',
          content: [
            'Madurez Analítica: Descriptiva → Diagnóstica → Predictiva → Prescriptiva.',
            'ISO 9001 Principio 6: Toma de decisiones basada en la evidencia verificada y segura.'
          ],
          normativeReference: 'ISO 9001:2015 - Toma de Decisiones Basada en Evidencia.'
        }
      ],
      questions: rap4Diff.Convergente,
      differentiatedQuestions: rap4Diff,
      simulator: {
        title: 'Simulador de Selección de Gráficos Gerenciales',
        subtitle: 'Asocie cada necesidad comunicativa con el tipo de gráfico óptimo',
        instruction: 'Seleccione el gráfico ideal para cada requerimiento del informe ejecutivo:',
        categories: [
          { id: 'line_cascade', label: 'Líneas / Cascada (Evolución o Puente)', shortLabel: 'Líneas / Cascada', description: 'Tendencias en el tiempo o pasos suma/resta', colorClass: 'bg-sky-50 border-sky-300 text-sky-900' },
          { id: 'bars', label: 'Barras Ordenadas / Pareto', shortLabel: 'Barras / Pareto', description: 'Comparación precisa entre múltiples categorías', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'multi', label: 'Dispersión-Burbujas / Boxplot', shortLabel: 'Burbujas / Boxplot', description: 'Relación 2-3 variables o comparación de dispersión', colorClass: 'bg-violet-50 border-violet-300 text-violet-900' },
        ],
        items: [
          { id: '1', prompt: 'Mostrar la evolución mensual de ventas de 3 regiones durante 24 meses.', category: 'line_cascade', feedback: '¡Correcto! El gráfico de líneas múltiples muestra tendencias temporales.' },
          { id: '2', prompt: 'Comparar participación de 9 canales comerciales evitando ángulos confusos de torta.', category: 'bars', feedback: '¡Exacto! Barras horizontales ordenadas con eje en cero.' },
          { id: '3', prompt: 'Visualizar relación entre inversión (X), ingresos (Y) y margen (tamaño) de 15 sedes.', category: 'multi', feedback: '¡Muy bien! El gráfico de burbujas integra tres variables cuantitativas.' },
          { id: '4', prompt: 'Explicar paso a paso cómo la utilidad bruta llega a utilidad neta tras gastos e impuestos.', category: 'line_cascade', feedback: '¡Correcto! Gráfico de cascada (Waterfall).' },
          { id: '5', prompt: 'Priorizar los 3 defectos que generan el 80% de las reclamaciones.', category: 'bars', feedback: '¡Exacto! Diagrama de Pareto (barras ordenadas + línea acumulada).' },
          { id: '6', prompt: 'Comparar mediana, cuartiles y valores atípicos de tiempos de entrega entre 4 couriers.', category: 'multi', feedback: '¡Correcto! Diagrama de Caja y Bigotes (Boxplot).' }
        ]
      }
    }
  ]
};
