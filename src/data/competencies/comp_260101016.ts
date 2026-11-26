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

const rap1Diff = makeQuestions('c16_r1', {
  Acomodador: [
    {
      scenario: 'La gerencia quiere lanzar mañana un nuevo sabor de bebida funcional sin haber consultado si el segmento objetivo acepta su sabor ni su precio.',
      question: '¿Qué prueba rápida en campo reduce el riesgo comercial antes de producir en masa?',
      options: [
        { id: 'a', text: 'Realizar una prueba piloto de producto (degustación y encuesta breve) en puntos de venta representativos del segmento.' },
        { id: 'b', text: 'Producir 50.000 unidades inmediatamente confiando en la intuición.' },
        { id: 'c', text: 'Preguntar únicamente a familiares en la oficina.' },
        { id: 'd', text: 'Cancelar la innovación sin validar nada.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los prototipos y pruebas piloto validan aceptación real del mercado con bajo costo antes del escalamiento.',
      competencyStandard: 'Investigación de Mercados Aplicada.'
    },
    {
      scenario: 'Un equipo de encuestadores en campo reporta que los transeúntes rechazan responder un cuestionario de 45 preguntas.',
      question: '¿Qué ajuste operativo inmediato mejora la tasa de respuesta y calidad del dato?',
      options: [
        { id: 'a', text: 'Depurar el instrumento a 8-10 preguntas clave enfocadas en el problema de decisión y aplicar captura digital ágil.' },
        { id: 'b', text: 'Pedir a los encuestadores que llenen ellos mismos las encuestas faltantes.' },
        { id: 'c', text: 'Aumentar a 80 preguntas para recoger más datos.' },
        { id: 'd', text: 'Obligar a los clientes a responder reteniendo su compra.' }
      ],
      correctOptionId: 'a',
      explanation: 'Instrumentos claros y breves evitan fatiga del encuestado y sesgos de respuesta.',
      competencyStandard: 'Diseño de Instrumentos de Recolección.'
    },
    {
      scenario: 'Las ventas de una tienda física cayeron 22% en el último mes en una zona específica.',
      question: '¿Qué paso diagnóstico inmediato debe ejecutar el analista de mercadeo?',
      options: [
        { id: 'a', text: 'Cruzar datos internos de POS (ticket promedio, tráfico, categorías) con observación en punto de venta y encuestas a clientes perdidos.' },
        { id: 'b', text: 'Cambiar el logotipo sin investigar causas.' },
        { id: 'c', text: 'Bajar todos los precios a la mitad sin análisis.' },
        { id: 'd', text: 'Culpar al departamento contable.' }
      ],
      correctOptionId: 'a',
      explanation: 'Combinar datos internos de facturación con observación de campo permite detectar si cayó el tráfico, la conversión o el ticket.',
      competencyStandard: 'Sistema de Información de Mercadeo (SIM).'
    },
    {
      scenario: 'Al recolectar datos personales y correos de clientes en un formulario de estudio de mercado en Colombia:',
      question: '¿Qué requisito legal obligatorio debe incluir el formulario antes de capturar datos?',
      options: [
        { id: 'a', text: 'Autorización previa, expresa e informada de tratamiento de datos personales conforme a la Ley 1581 de 2012 (Habeas Data).' },
        { id: 'b', text: 'Vender automáticamente los datos a terceros.' },
        { id: 'c', text: 'Omitir el aviso de privacidad para no asustar al usuario.' },
        { id: 'd', text: 'Exigir contraseña bancaria del cliente.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ley 1581 de 2012 exige consentimiento informado y finalidad explícita para recopilar datos personales.',
      competencyStandard: 'Ley 1581 de 2012 Protección de Datos.'
    },
    {
      scenario: 'Un competidor lanzó un empaque más práctico que está atrayendo a nuestros compradores habituales.',
      question: '¿Qué acción de inteligencia competitiva rápida aporta insumos accionables?',
      options: [
        { id: 'a', text: 'Realizar benchmarking de producto (mystery shopper y análisis comparativo de atributos/precio) para definir mejoras diferenciadoras.' },
        { id: 'b', text: 'Difamar al competidor en redes sociales.' },
        { id: 'c', text: 'Copiar exactamente su marca registrada y colores.' },
        { id: 'd', text: 'Ignorar el lanzamiento hasta perder toda la participación.' }
      ],
      correctOptionId: 'a',
      explanation: 'El benchmarking ético analiza desempeño y propuesta de valor competitiva para superar brechas.',
      competencyStandard: 'Inteligencia Competitiva y Benchmarking.'
    }
  ],
  Divergente: [
    {
      scenario: 'Una empresa quiere entender motivaciones profundas y emociones detrás de la compra de alimentos saludables.',
      question: '¿Qué técnica cualitativa explora mejor percepciones y significados del consumidor?',
      options: [
        { id: 'a', text: 'Sesiones de grupo (Focus Group) y entrevistas en profundidad con observación etnográfica.' },
        { id: 'b', text: 'Contar únicamente cuántas facturas se imprimieron ayer.' },
        { id: 'c', text: 'Revisar solo el saldo bancario.' },
        { id: 'd', text: 'Enviar una única pregunta de sí o no por SMS.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las técnicas cualitativas revelan el "por qué" emocional, hábitos y motivaciones ocultas de compra.',
      competencyStandard: 'Investigación Cualitativa de Mercados.'
    },
    {
      scenario: 'El equipo comercial describe a su mercado objetivo de forma vaga: "todas las personas entre 18 y 65 años".',
      question: '¿Cómo transformar esa definición en una segmentación y Buyer Persona útil?',
      options: [
        { id: 'a', text: 'Combinar variables geográficas, demográficas, psicográficas (estilo de vida/valores) y conductuales (frecuencia, beneficio buscado).' },
        { id: 'b', text: 'Ampliar aún más a "todo el país de 0 a 100 años".' },
        { id: 'c', text: 'Segmentar solo por color de cabello.' },
        { id: 'd', text: 'No segmentar y usar un único mensaje genérico.' }
      ],
      correctOptionId: 'a',
      explanation: 'La segmentación multidimensional y el Buyer Persona permiten diseñar ofertas y mensajes altamente relevantes.',
      competencyStandard: 'Segmentación y Buyer Persona.'
    },
    {
      scenario: 'Al mapear la experiencia del comprador (Customer Journey Map), detectan entusiasmo en redes pero abandono en la entrega.',
      question: '¿Para qué sirve visualizar el mapa de viaje del cliente?',
      options: [
        { id: 'a', text: 'Identificar puntos de dolor y momentos de verdad desde el descubrimiento hasta la postventa para rediseñar la experiencia.' },
        { id: 'b', text: 'Calcular únicamente el impuesto de renta anual.' },
        { id: 'c', text: 'Reemplazar el contrato de trabajo.' },
        { id: 'd', text: 'Evitar atender reclamos.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Customer Journey evidencia fricciones reales vividas por el cliente en cada punto de contacto.',
      competencyStandard: 'Experiencia del Cliente y Mapa de Empatía.'
    },
    {
      scenario: 'Dos generaciones (Centennials y Baby Boomers) compran el mismo servicio bancario digital pero con expectativas distintas.',
      question: '¿Qué estrategia de posicionamiento respeta las diferencias de cada segmento?',
      options: [
        { id: 'a', text: 'Diferenciar propuesta de valor y canales de acompañamiento (autoservicio ágil vs. asesoría asistida cercana).' },
        { id: 'b', text: 'Obligar a todos a usar un solo canal sin soporte.' },
        { id: 'c', text: 'Excluir a los clientes mayores.' },
        { id: 'd', text: 'Eliminar la aplicación móvil.' }
      ],
      correctOptionId: 'a',
      explanation: 'El marketing segmentado adapta la entrega del servicio a las preferencias reales de cada grupo.',
      competencyStandard: 'Estrategia de Posicionamiento Diferenciado.'
    },
    {
      scenario: 'Para generar ideas de nuevos servicios con enfoque centrado en el usuario:',
      question: '¿Qué metodología participativa parte de empatizar antes de idear y prototipar?',
      options: [
        { id: 'a', text: 'Design Thinking (Empatizar, Definir, Idear, Prototipar, Testear).' },
        { id: 'b', text: 'Partida doble contable.' },
        { id: 'c', text: 'Sanción disciplinaria.' },
        { id: 'd', text: 'Inventario físico cíclico.' }
      ],
      correctOptionId: 'a',
      explanation: 'Design Thinking conecta necesidades humanas reales con soluciones comerciales viables.',
      competencyStandard: 'Innovación y Desarrollo de Mercados.'
    }
  ],
  Convergente: [
    {
      scenario: 'En una ciudad hay 10.000 hogares en el segmento objetivo; el consumo promedio es 2 unidades/mes a $15.000 c/u y la empresa estima captar el 5% de participación.',
      question: '¿Cuál es el Mercado Potencial mensual en pesos y las ventas mensuales estimadas para la empresa?',
      options: [
        { id: 'a', text: 'Mercado total $300.000.000/mes; Ventas estimadas empresa (5%) $15.000.000/mes.' },
        { id: 'b', text: 'Mercado total $150.000.000/mes; Ventas empresa $7.500.000/mes.' },
        { id: 'c', text: 'Mercado total $300.000.000/mes; Ventas empresa $30.000.000/mes.' },
        { id: 'd', text: 'Mercado total $15.000.000/mes; Ventas empresa $750.000/mes.' }
      ],
      correctOptionId: 'a',
      explanation: 'Demanda total = 10.000 × 2 × $15.000 = $300.000.000. Participación 5% = $15.000.000/mes.',
      competencyStandard: 'Estimación Cuantitativa de Demanda.'
    },
    {
      scenario: 'Un estudio requiere calcular muestra probabilística simple sobre un universo finito pequeño o validar margen de error.',
      question: 'Si se aumenta la exigencia del nivel de confianza del 90% al 95% manteniendo igual margen de error, ¿qué ocurre con el tamaño de muestra requerido?',
      options: [
        { id: 'a', text: 'Aumenta el tamaño de muestra necesario para garantizar mayor precisión estadística.' },
        { id: 'b', text: 'Disminuye a la mitad.' },
        { id: 'c', text: 'Basta con encuestar 5 personas siempre.' },
        { id: 'd', text: 'No cambia en absoluto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Mayor nivel de confianza (Z) y menor margen de error (e) exigen un tamaño de muestra (n) mayor.',
      competencyStandard: 'Muestreo Estadístico en Mercados.'
    },
    {
      scenario: 'En una categoría de consumo masivo de $500.000.000 mensuales, nuestra marca vende $125.000.000 y el líder vende $200.000.000.',
      question: '¿Cuál es nuestra Participación de Mercado (Market Share) y nuestra participación relativa frente al líder?',
      options: [
        { id: 'a', text: 'Participación de Mercado 25% y Participación Relativa 0.625 (62.5% del líder).' },
        { id: 'b', text: 'Participación de Mercado 40% y Relativa 1.60.' },
        { id: 'c', text: 'Participación de Mercado 12.5% y Relativa 0.25.' },
        { id: 'd', text: 'Participación de Mercado 62.5% y Relativa 0.25.' }
      ],
      correctOptionId: 'a',
      explanation: 'Market Share = 125M / 500M = 25%. Relativa = Ventas propias / Ventas del líder = 125M / 200M = 0.625.',
      competencyStandard: 'Indicadores de Participación de Mercado.'
    },
    {
      scenario: 'En una encuesta a 400 consumidores, 260 manifestaron intención de compra favorable y 140 negativa.',
      question: '¿Qué porcentaje representa la aceptación preliminar en la muestra?',
      options: [
        { id: 'a', text: '65% de aceptación (260 / 400 × 100).' },
        { id: 'b', text: '35% de aceptación.' },
        { id: 'c', text: '55% de aceptación.' },
        { id: 'd', text: '72% de aceptación.' }
      ],
      correctOptionId: 'a',
      explanation: '260 / 400 = 0.65 = 65%.',
      competencyStandard: 'Tabulación y Análisis de Encuestas.'
    },
    {
      scenario: 'Al medir elasticidad precio de la demanda, al subir el precio un 10%, la cantidad demandada cae un 25%.',
      question: '¿Cómo se clasifica la demanda de este producto (Elasticidad = |-25% / 10%| = 2.5)?',
      options: [
        { id: 'a', text: 'Demanda Elástica (> 1): los clientes son muy sensibles al cambio de precio.' },
        { id: 'b', text: 'Demanda Inelástica (< 1): los clientes no reaccionan al precio.' },
        { id: 'c', text: 'Demanda Unitaria (= 1).' },
        { id: 'd', text: 'Demanda perfectamente nula.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cuando el cambio porcentual en cantidad supera al del precio (|E| > 1), la demanda es elástica.',
      competencyStandard: 'Elasticidad Precio de la Demanda.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La investigación de mercados distingue entre fuentes de información primarias y secundarias.',
      question: '¿Cuál es el orden técnico recomendado en el proceso de investigación?',
      options: [
        { id: 'a', text: 'Consultar primero fuentes secundarias (DANE, gremios, historial interno) por su rapidez y bajo costo antes de diseñar investigación primaria.' },
        { id: 'b', text: 'Contratar encuestas costosas antes de revisar datos históricos internos.' },
        { id: 'c', text: 'Usar solo fuentes secundarias de hace 20 años sin validar.' },
        { id: 'd', text: 'Definir conclusiones antes de plantear el problema.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las fuentes secundarias orientan el diseño y evitan duplicar esfuerzos en recolección primaria.',
      competencyStandard: 'Metodología de Investigación de Mercados.'
    },
    {
      scenario: 'Según el enfoque clásico de investigación de mercados existen tres tipos de diseño: Exploratoria, Descriptiva y Causal.',
      question: '¿Qué caracteriza a la investigación Causal (Experimental)?',
      options: [
        { id: 'a', text: 'Determina relaciones de causa y efecto manipulando una variable independiente (ej. prueba A/B de precios o empaque).' },
        { id: 'b', text: 'Solo genera lluvia de ideas inicial sin hipótesis.' },
        { id: 'c', text: 'Describe únicamente edades sin probar variables.' },
        { id: 'd', text: 'Reemplaza la estadística.' }
      ],
      correctOptionId: 'a',
      explanation: 'Mientras la exploratoria descubre ideas y la descriptiva cuantifica características, la causal valida relaciones causa-efecto.',
      competencyStandard: 'Diseños de Investigación (Malhotra).'
    },
    {
      scenario: 'En la segmentación estratégica (STP: Segmentación, Targeting, Posicionamiento):',
      question: '¿Qué criterios hacen viable un segmento de mercado para la empresa?',
      options: [
        { id: 'a', text: 'Que sea Medible, Accesible, Sustancial (rentable), Diferenciable y Accionable.' },
        { id: 'b', text: 'Que sea invisible, inaccesible y sin poder adquisitivo.' },
        { id: 'c', text: 'Que cambie de identidad cada día.' },
        { id: 'd', text: 'Que tenga máximo dos personas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Kotler define estos cinco requisitos para asegurar que el segmento elegido sea atendible con rentabilidad.',
      competencyStandard: 'Marketing Estratégico STP (Kotler & Keller).'
    },
    {
      scenario: 'La diferencia entre Muestreo Probabilístico y No Probabilístico radica en:',
      question: '¿Qué propiedad garantiza el muestreo probabilístico (aleatorio simple, estratificado, conglomerados)?',
      options: [
        { id: 'a', text: 'Todos los elementos de la población tienen probabilidad conocida y distinta de cero de ser seleccionados, permitiendo inferencia estadística.' },
        { id: 'b', text: 'Elegir únicamente amigos por conveniencia.' },
        { id: 'c', text: 'No requerir marco muestral ni cálculo de error.' },
        { id: 'd', text: 'Entrevistar solo al primer voluntario.' }
      ],
      correctOptionId: 'a',
      explanation: 'Solo el muestreo probabilístico permite proyectar resultados a la población con margen de error medible.',
      competencyStandard: 'Estadística Aplicada al Mercadeo.'
    },
    {
      scenario: 'El macroentorno de mercadeo analiza fuerzas no controlables similares al PESTEL, mientras el microentorno evalúa:',
      question: '¿Qué actores integran el microentorno cercano de mercadeo?',
      options: [
        { id: 'a', text: 'La empresa, proveedores, intermediarios de marketing, competidores, clientes y públicos de interés.' },
        { id: 'b', text: 'Únicamente reformas tributarias internacionales.' },
        { id: 'c', text: 'Solo fenómenos meteorológicos globales.' },
        { id: 'd', text: 'Exclusivamente tasas de interés de bancos centrales.' }
      ],
      correctOptionId: 'a',
      explanation: 'El microentorno comprende los actores inmediatos que afectan la capacidad de servir al cliente.',
      competencyStandard: 'Entorno de Marketing (Kotler & Armstrong).'
    }
  ]
});

const RAP2_CORE_QUESTIONS: Array<Omit<Question, 'id' | 'questionNumber'>> = [
  {
    scenario: 'Al estructurar el perfil estratégico del comprador para orientar las decisiones de producto y comunicación:',
    question: '¿Qué es un buyer person?',
    options: [
      { id: 'a', text: 'El gerente que aprueba las compras' },
      { id: 'b', text: 'Una representación semificticia del cliente ideal, basada en datos e investigación' },
      { id: 'c', text: 'Un vendedor del equipo comercial' },
      { id: 'd', text: 'El cliente más antiguo de la empresa' }
    ],
    correctOptionId: 'b',
    explanation: 'El Buyer Persona sintetiza datos reales e investigación de mercados en un perfil semificticio del cliente ideal para alinear oferta, mensajes y canales.',
    competencyStandard: 'Perfilamiento de Clientes (Buyer Persona).'
  },
  {
    scenario: 'El equipo de mercadeo está construyendo la ficha completa del buyer person de la línea empresarial.',
    question: '¿Cuál de estos elementos NO suele incluirse en un buyer person?',
    options: [
      { id: 'a', text: 'Datos demográficos (edad, ocupación, ubicación)' },
      { id: 'b', text: 'Canales y medios que usa para informarse' },
      { id: 'c', text: 'Objetivos, necesidades y puntos de dolor' },
      { id: 'd', text: 'El balance general contable de la empresa' }
    ],
    correctOptionId: 'd',
    explanation: 'El Buyer Persona recoge datos demográficos, hábitos de información, objetivos, necesidades y puntos de dolor del cliente; el balance general pertenece a los estados financieros internos de la empresa.',
    competencyStandard: 'Construcción de Ficha Buyer Persona.'
  },
  {
    scenario: 'Una compañía decide enfocarse en su portafolio vigente dentro de las ciudades donde ya opera actualmente.',
    question: '¿Qué busca la estrategia de penetración de mercado?',
    options: [
      { id: 'a', text: 'Llevar los productos actuales a mercados nuevos' },
      { id: 'b', text: 'Dejar de vender en los mercados donde hay competencia' },
      { id: 'c', text: 'Aumentar las ventas de los productos actuales en los mercados actuales' },
      { id: 'd', text: 'Vender productos nuevos en mercados nuevos' }
    ],
    correctOptionId: 'c',
    explanation: 'Según la Matriz Ansoff, la penetración de mercado busca incrementar la cuota y volumen de ventas de productos existentes en mercados existentes.',
    competencyStandard: 'Estrategias de Crecimiento (Matriz Ansoff).'
  },
  {
    scenario: 'Frente a competidores que compiten únicamente bajando precios, la dirección decide apostar por atributos distintivos de marca y diseño.',
    question: '¿Qué busca una estrategia de diferenciación?',
    options: [
      { id: 'a', text: 'Copiar los productos de la competencia' },
      { id: 'b', text: 'Atender únicamente a un grupo muy pequeño de clientes' },
      { id: 'c', text: 'Ofrecer siempre el precio más bajo del mercado' },
      { id: 'd', text: 'Que el producto o servicio sea percibido como único frente a la competencia' }
    ],
    correctOptionId: 'd',
    explanation: 'La estrategia competitiva de diferenciación (Porter) crea valor singular en calidad, diseño, servicio o marca para que el cliente perciba la oferta como única.',
    competencyStandard: 'Estrategia Competitiva de Diferenciación.'
  },
  {
    scenario: 'Para operacionalizar el plan táctico de mercadeo de bienes y productos se emplea el modelo clásico de Jerome McCarthy:',
    question: '¿Cuáles son las 4 P del marketing mix?',
    options: [
      { id: 'a', text: 'Planeación, Producción, Promoción y Ventas' },
      { id: 'b', text: 'Producto, Precio, Plaza y Promoción' },
      { id: 'c', text: 'Producto, Proveedor, Precio y Personal' },
      { id: 'd', text: 'Persona, Proceso, Posicionamiento y Publicidad' }
    ],
    correctOptionId: 'b',
    explanation: 'Las 4 P tradicionales del Marketing Mix son Producto, Precio, Plaza (distribución) y Promoción (comunicación).',
    competencyStandard: 'Marketing Mix Clásico (4P).'
  },
  {
    scenario: 'El gerente comercial define si la nueva línea estará disponible en supermercados, tiendas especializadas o canal digital propio.',
    question: 'Decidir en qué tiendas, canales o puntos de venta se distribuirá un producto corresponde a la P de:',
    options: [
      { id: 'a', text: 'Plaza' },
      { id: 'b', text: 'Promoción' },
      { id: 'c', text: 'Precio' },
      { id: 'd', text: 'Producto' }
    ],
    correctOptionId: 'a',
    explanation: 'La P de Plaza abarca todas las decisiones de canales, cobertura, puntos de venta y logística comercial para poner el producto al alcance del comprador.',
    competencyStandard: 'Marketing Mix: Variable Plaza.'
  },
  {
    scenario: 'Antes del lanzamiento trimestral, el área comercial establece el valor de lista al público y rebajas en temporada escolar.',
    question: 'Definir cuánto va a costar un producto y si se aplicarán descuentos por temporada corresponde a la P de:',
    options: [
      { id: 'a', text: 'Plaza' },
      { id: 'b', text: 'Promoción' },
      { id: 'c', text: 'Producto' },
      { id: 'd', text: 'Precio' }
    ],
    correctOptionId: 'd',
    explanation: 'La P de Precio define el valor monetario, escalas de descuentos por temporada o volumen, márgenes y política comercial.',
    competencyStandard: 'Marketing Mix: Variable Precio.'
  },
  {
    scenario: 'Para dar a conocer una nueva colección entre miles de consumidores jóvenes y familias:',
    question: 'Lanzar una campaña publicitaria en redes sociales y televisión corresponde a la P de:',
    options: [
      { id: 'a', text: 'Producto' },
      { id: 'b', text: 'Promoción' },
      { id: 'c', text: 'Precio' },
      { id: 'd', text: 'Plaza' }
    ],
    correctOptionId: 'b',
    explanation: 'La P de Promoción agrupa publicidad en medios tradicionales y digitales, relaciones públicas, marketing directo y promoción de ventas.',
    competencyStandard: 'Marketing Mix: Variable Promoción.'
  },
  {
    scenario: 'El equipo de desarrollo define materiales reciclables para el envase, el logotipo frontal y los estándares técnicos del bien.',
    question: 'Diseñar el empaque, la marca y la calidad de un producto corresponde a la P de:',
    options: [
      { id: 'a', text: 'Promoción' },
      { id: 'b', text: 'Producto' },
      { id: 'c', text: 'Plaza' },
      { id: 'd', text: 'Precio' }
    ],
    correctOptionId: 'b',
    explanation: 'La P de Producto integra atributos físicos y simbólicos como calidad, diseño, empaque, marca, tamaño y garantía.',
    competencyStandard: 'Marketing Mix: Variable Producto.'
  },
  {
    scenario: 'Para garantizar cobertura regional en municipios intermedios sin asumir flota propia en cada zona:',
    question: 'Elegir distribuidores mayoristas y puntos de venta para que el producto llegue al cliente corresponde a la P de:',
    options: [
      { id: 'a', text: 'Plaza' },
      { id: 'b', text: 'Producto' },
      { id: 'c', text: 'Precio' },
      { id: 'd', text: 'Promoción' }
    ],
    correctOptionId: 'a',
    explanation: 'La selección de intermediarios mayoristas, minoristas y cobertura territorial hace parte de la estrategia de Plaza (distribución).',
    competencyStandard: 'Marketing Mix: Variable Plaza y Canales.'
  },
  {
    scenario: 'Para facilitar el cierre de ventas en clientes corporativos y consumidores finales:',
    question: 'Definir las formas de pago y las condiciones de crédito para los clientes corresponde a la P de:',
    options: [
      { id: 'a', text: 'Precio' },
      { id: 'b', text: 'Promoción' },
      { id: 'c', text: 'Producto' },
      { id: 'd', text: 'Plaza' }
    ],
    correctOptionId: 'a',
    explanation: 'Además de la tarifa base y descuentos, la P de Precio comprende plazos de crédito, financiación, bonificaciones y medios de pago aceptados.',
    competencyStandard: 'Marketing Mix: Política de Precio y Crédito.'
  },
  {
    scenario: 'La empresa instala un stand interactivo en una rueda de negocios sectorial para generar visibilidad y prospectos:',
    question: 'Participar en una feria comercial para presentar la marca a nuevos clientes corresponde a la P de:',
    options: [
      { id: 'a', text: 'Plaza' },
      { id: 'b', text: 'Promoción' },
      { id: 'c', text: 'Producto' },
      { id: 'd', text: 'Precio' }
    ],
    correctOptionId: 'b',
    explanation: 'Las ferias comerciales, exhibiciones y eventos de relacionamiento forman parte de las acciones de comunicación y Promoción de la marca.',
    competencyStandard: 'Marketing Mix: Promoción y Eventos Comerciales.'
  }
];

const rap2Diff = makeQuestions('c16_r2', {
  Acomodador: [
    {
      scenario: 'Un cliente compra un electrodoméstico que presenta falla de fábrica dentro del periodo de garantía legal.',
      question: '¿Cómo debe responder la empresa conforme al Estatuto del Consumidor (Ley 1480 de 2011)?',
      options: [
        { id: 'a', text: 'Atender oportunamente la garantía sin costo (reparación, reposición o devolución del dinero según corresponda).' },
        { id: 'b', text: 'Cobrar nuevamente el valor del producto.' },
        { id: 'c', text: 'Decir que la promoción no tenía garantía.' },
        { id: 'd', text: 'Enviar al cliente directamente al extranjero.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Ley 1480 obliga a responder por calidad, idoneidad y seguridad de los bienes comercializados.',
      competencyStandard: 'Ley 1480 de 2011 Estatuto del Consumidor.'
    },
    {
      scenario: 'Al lanzar una promoción de descuento "50% en toda la tienda", el sistema solo aplica descuento a 3 referencias generando quejas en caja.',
      question: '¿Qué medida inmediata corrige el riesgo legal y reputacional?',
      options: [
        { id: 'a', text: 'Honrar el precio/descuento anunciado al consumidor, corregir de inmediato la parametrización del POS y aclarar condiciones exactas en publicidad.' },
        { id: 'b', text: 'Retirar los avisos negando que existió promoción.' },
        { id: 'c', text: 'Cobrar el precio lleno alegando error de sistema.' },
        { id: 'd', text: 'Cerrar las cajas registradoras.' }
      ],
      correctOptionId: 'a',
      explanation: 'La publicidad es vinculante (Ley 1480) y la información al consumidor debe ser veraz, clara y verificable.',
      competencyStandard: 'Publicidad Veraz y Promociones.'
    },
    {
      scenario: 'Un producto estrella entra en etapa de madurez con fuerte guerra de precios frente a marcas económicas.',
      question: '¿Qué táctica práctica protege rentabilidad sin destruir valor de marca?',
      options: [
        { id: 'a', text: 'Crear paquetes de valor agregado, programas de fidelización o extensiones diferenciadas en lugar de recortar precio indiscriminadamente.' },
        { id: 'b', text: 'Bajar la calidad de los insumos dañando al cliente.' },
        { id: 'c', text: 'Vender por debajo del costo variable para siempre.' },
        { id: 'd', text: 'Abandonar el producto siendo el más rentable.' }
      ],
      correctOptionId: 'a',
      explanation: 'La diferenciación y empaquetamiento de valor defienden márgenes en mercados maduros.',
      competencyStandard: 'Gestión del Ciclo de Vida del Producto.'
    },
    {
      scenario: 'En el punto de venta el cliente no percibe el atributo diferenciador del nuevo empaque ecológico.',
      question: '¿Qué acción de merchandising visual resuelve la brecha al instante?',
      options: [
        { id: 'a', text: 'Destacar la propuesta de valor en habladores, exhibición a la altura de los ojos y etiquetado frontal claro.' },
        { id: 'b', text: 'Esconder el producto en la bodega.' },
        { id: 'c', text: 'Subir el precio un 80% sin explicación.' },
        { id: 'd', text: 'Eliminar el empaque protector.' }
      ],
      correctOptionId: 'a',
      explanation: 'El empaque y merchandising comunican la propuesta de valor en el momento decisivo de compra en góndola.',
      competencyStandard: 'Merchandising y Empaque.'
    },
    {
      scenario: 'Antes de publicar el precio final de un servicio B2B, ventas aplicó un descuento no autorizado que deja margen negativo.',
      question: '¿Qué control comercial inmediato debe operar?',
      options: [
        { id: 'a', text: 'Parametrizar escala de descuentos máximos en el CRM requiriendo aprobación de gerencia por debajo del margen mínimo.' },
        { id: 'b', text: 'Permitir que cada vendedor regale el servicio.' },
        { id: 'c', text: 'Dejar de cotizar por escrito.' },
        { id: 'd', text: 'Facturar un valor distinto al cotizado sin avisar.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las políticas de precios y topes de descuento protegen la rentabilidad del negocio.',
      competencyStandard: 'Política Comercial y Fijación de Precios.'
    },
    ...RAP2_CORE_QUESTIONS
  ],
  Divergente: [
    {
      scenario: 'Una empresa de servicios médicos o educativos aplica las 4P tradicionales, pero los usuarios evalúan sobre todo la calidez del personal y la comodidad del lugar.',
      question: '¿Qué ampliación del Marketing Mix explica mejor la gestión de servicios?',
      options: [
        { id: 'a', text: 'Las 7P del Marketing de Servicios: agrega Personas (talento), Procesos (agilidad) y Evidencia Física (Physical Evidence).' },
        { id: 'b', text: 'Eliminar el precio y el producto.' },
        { id: 'c', text: 'Reducir la estrategia únicamente a vallas en carreteras.' },
        { id: 'd', text: 'Tratar los servicios exactamente como inventario físico en estantería.' }
      ],
      correctOptionId: 'a',
      explanation: 'Dada la intangibilidad de los servicios, las personas, los procesos y las evidencias físicas son decisivos para la calidad percibida.',
      competencyStandard: 'Marketing de Servicios (7P Booms & Bitner).'
    },
    {
      scenario: 'Una marca artesanal colombiana quiere posicionarse en mercados internacionales sin competir únicamente por precio bajo.',
      question: '¿Cómo construir valor simbólico y diferenciación emocional?',
      options: [
        { id: 'a', text: 'Storytelling auténtico de origen, certificación sostenible, diseño único y experiencia de marca.' },
        { id: 'b', text: 'Ocultar su origen artesanal vendiendo genéricos sin marca.' },
        { id: 'c', text: 'Imitar marcas extranjeras de lujo.' },
        { id: 'd', text: 'Reducir calidad de acabados.' }
      ],
      correctOptionId: 'a',
      explanation: 'El branding emocional y storytelling conectan identidad, cultura y propósito con disposición a pagar mayor valor.',
      competencyStandard: 'Branding y Propuesta de Valor.'
    },
    {
      scenario: 'Al diseñar un portafolio de productos para clientes corporativos y consumidores finales:',
      question: '¿Por qué es útil aplicar la Matriz BCG (Estrella, Vaca Lechera, Interrogante, Perro)?',
      options: [
        { id: 'a', text: 'Permite balancear productos que generan caja hoy (Vacas) para financiar productos en crecimiento (Estrellas/Interrogantes).' },
        { id: 'b', text: 'Sirve para calcular la nómina de operarios.' },
        { id: 'c', text: 'Obliga a vender solo un producto único.' },
        { id: 'd', text: 'Reemplaza los estados contables.' }
      ],
      correctOptionId: 'a',
      explanation: 'La matriz BCG orienta la asignación estratégica de recursos entre líneas según crecimiento y participación.',
      competencyStandard: 'Gestión de Portafolio y Matriz BCG.'
    },
    {
      scenario: 'En una campaña publicitaria digital surge debate por usar estereotipos excluyentes.',
      question: '¿Qué principio de comunicación responsable fortalece la reputación de marca?',
      options: [
        { id: 'a', text: 'Comunicación ética, inclusiva, respetuosa de la diversidad cultural y libre de engaño.' },
        { id: 'b', text: 'Usar polémica ofensiva para generar clics a cualquier costo.' },
        { id: 'c', text: 'Prometer beneficios falsos.' },
        { id: 'd', text: 'Ignorar a los consumidores críticos.' }
      ],
      correctOptionId: 'a',
      explanation: 'El marketing sostenible protege la confianza y legitimidad social de la marca a largo plazo.',
      competencyStandard: 'Ética y Responsabilidad en Marketing.'
    },
    {
      scenario: 'Al definir la estrategia de precios para una innovación tecnológica única sin competidores directos aún:',
      question: '¿Cuándo conviene usar fijación de precios por Descremado (Skimming) vs Penetración?',
      options: [
        { id: 'a', text: 'Descremado entra con precio alto para primeros adoptantes de alto valor; Penetración entra con precio bajo para capturar volumen rápido.' },
        { id: 'b', text: 'Descremado regala el producto y Penetración cobra el triple.' },
        { id: 'c', text: 'Ambas significan exactamente lo mismo.' },
        { id: 'd', text: 'Ninguna considera al consumidor.' }
      ],
      correctOptionId: 'a',
      explanation: 'La estrategia de entrada de precios alinea elasticidad, capacidad instalada y velocidad deseada de adopción.',
      competencyStandard: 'Estrategias de Fijación de Precios.'
    },
    ...RAP2_CORE_QUESTIONS
  ],
  Convergente: [
    {
      scenario: 'Un producto tiene costo unitario de $35.000 y la política exige un Margen de Utilidad del 30% sobre el PRECIO de venta (Fórmula: Precio = Costo / (1 - %Margen)).',
      question: '¿Cuál debe ser el precio de venta unitario antes de IVA?',
      options: [
        { id: 'a', text: '$50.000 ($35.000 / (1 - 0.30) = $35.000 / 0.70).' },
        { id: 'b', text: '$45.500 ($35.000 × 1.30).' },
        { id: 'c', text: '$65.000.' },
        { id: 'd', text: '$40.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Si el precio es $50.000 y el costo $35.000, la utilidad es $15.000, que equivale exactamente al 30% sobre el precio ($15.000/$50.000).',
      competencyStandard: 'Cálculo de Precios y Márgenes sobre Venta.'
    },
    {
      scenario: 'Si un artículo cuesta $80.000 y se aplica un Mark-up (margen sobre el costo) del 25%, luego un descuento comercial del 10%:',
      question: '¿Cuál es el precio neto final al cliente?',
      options: [
        { id: 'a', text: '$90.000 (Precio lista $100.000 menos 10% descuento).' },
        { id: 'b', text: '$92.000.' },
        { id: 'c', text: '$88.000.' },
        { id: 'd', text: '$100.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Precio lista = $80.000 × 1.25 = $100.000. Menos 10% ($10.000) = $90.000.',
      competencyStandard: 'Matemática Comercial y Descuentos.'
    },
    {
      scenario: 'Una empresa invierte $8.000.000 en campaña publicitaria y genera 200 ventas nuevas con margen bruto unitario de $75.000.',
      question: '¿Cuál fue el Retorno sobre la Inversión de Marketing (ROMI)?',
      options: [
        { id: 'a', text: '87.5% (Margen generado $15.000.000 - Inversión $8.000.000) / $8.000.000 × 100.' },
        { id: 'b', text: '187.5%.' },
        { id: 'c', text: '53.3%.' },
        { id: 'd', text: '25.0%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Beneficio bruto atribuible = 200 × $75.000 = $15M. ROMI neto = ($15M - $8M) / $8M = 7/8 = 87.5%.',
      competencyStandard: 'Métricas de Retorno en Mercadeo (ROMI).'
    },
    {
      scenario: 'Un producto se vende en $119.000 IVA incluido (tarifa general del 19% en Colombia).',
      question: '¿Cuál es el valor base gravable antes de IVA y el valor del IVA?',
      options: [
        { id: 'a', text: 'Base $100.000 y IVA $19.000 ($119.000 / 1.19).' },
        { id: 'b', text: 'Base $96.390 y IVA $22.610.' },
        { id: 'c', text: 'Base $105.000 y IVA $14.000.' },
        { id: 'd', text: 'Base $119.000 y IVA $0.' }
      ],
      correctOptionId: 'a',
      explanation: 'Para discriminar IVA del 19% incluido se divide entre 1.19: $119.000 / 1.19 = $100.000 base.',
      competencyStandard: 'Precios al Público y Discriminación de IVA.'
    },
    {
      scenario: 'La Matriz BCG ubica una línea con Participación Relativa de 1.8 (alta) y Tasa de Crecimiento del Mercado del 2% anual (bajo).',
      question: '¿En qué cuadrante de la Matriz BCG se clasifica esta línea?',
      options: [
        { id: 'a', text: 'Vaca Lechera (Alta participación en mercado maduro de bajo crecimiento; genera alta liquidez).' },
        { id: 'b', text: 'Estrella.' },
        { id: 'c', text: 'Interrogante.' },
        { id: 'd', text: 'Perro.' }
      ],
      correctOptionId: 'a',
      explanation: 'Alta participación relativa (>1.0) + bajo crecimiento del mercado caracteriza a los productos Vaca Lechera.',
      competencyStandard: 'Matriz BCG (Boston Consulting Group).'
    },
    ...RAP2_CORE_QUESTIONS
  ],
  Asimilador: [
    {
      scenario: 'Las 4P clásicas del Marketing Mix de Jerome McCarthy articulan las variables controlables por la empresa.',
      question: '¿Cuál es la correspondencia entre las 4P de la empresa y las 4C centradas en el cliente (Lauterborn)?',
      options: [
        { id: 'a', text: 'Producto -> Solución para el Cliente; Precio -> Costo total; Plaza -> Conveniencia; Promoción -> Comunicación.' },
        { id: 'b', text: 'Producto -> Contabilidad; Precio -> Contrato; Plaza -> Cargo; Promoción -> Cierre.' },
        { id: 'c', text: 'No existe relación entre ambos modelos.' },
        { id: 'd', text: 'Las 4C eliminan el producto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las 4C traducen las herramientas internas (4P) a la perspectiva real de valor para el comprador.',
      competencyStandard: 'Marketing Mix 4P y 4C.'
    },
    {
      scenario: 'En gestión de producto, Theodore Levitt plantea tres niveles de valor del producto (básico, real y aumentado).',
      question: '¿Qué elementos integran el "Producto Aumentado"?',
      options: [
        { id: 'a', text: 'Garantía extendida, instalación, soporte postventa, financiación y entrega oportuna.' },
        { id: 'b', text: 'Únicamente la materia prima sin empaque.' },
        { id: 'c', text: 'Solo el nombre legal en cámara de comercio.' },
        { id: 'd', text: 'El impuesto predial de la fábrica.' }
      ],
      correctOptionId: 'a',
      explanation: 'El producto aumentado añade servicios y beneficios complementarios que diferencian la oferta frente a la competencia.',
      competencyStandard: 'Niveles del Producto (Kotler / Levitt).'
    },
    {
      scenario: 'El Ciclo de Vida del Producto (CVP) comprende cuatro etapas: Introducción, Crecimiento, Madurez y Declive.',
      question: '¿Qué comportamiento típico de ventas y utilidades ocurre en la etapa de Madurez?',
      options: [
        { id: 'a', text: 'Las ventas alcanzan su punto máximo con crecimiento desacelerado y alta competencia, requiriendo diferenciación o defensa de participación.' },
        { id: 'b', text: 'Las ventas son cero y el producto aún no se lanza.' },
        { id: 'c', text: 'No existe ningún competidor en el mercado.' },
        { id: 'd', text: 'El precio sube infinitamente sin demanda.' }
      ],
      correctOptionId: 'a',
      explanation: 'En madurez el mercado se satura, los competidores luchan por cuota y la innovación incremental cobra protagonismo.',
      competencyStandard: 'Ciclo de Vida del Producto.'
    },
    {
      scenario: 'La Ley 1480 de 2011 (Estatuto del Consumidor en Colombia) protege a los compradores frente a prácticas abusivas.',
      question: '¿Qué establece sobre "Publicidad Engañosa"?',
      options: [
        { id: 'a', text: 'Está prohibida y el anunciante responde solidariamente por perjuicios cuando el mensaje no corresponde a la realidad o induce a error.' },
        { id: 'b', text: 'Está permitida si el texto está en letra ilegible.' },
        { id: 'c', text: 'Solo aplica a productos exportados.' },
        { id: 'd', text: 'Exime al vendedor de responder por garantías.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Superintendencia de Industria y Comercio (SIC) vigila la veracidad publicitaria y sanciona la inducción a error.',
      competencyStandard: 'Ley 1480 de 2011 / SIC Colombia.'
    },
    {
      scenario: 'Al definir estrategias de fijación de precios existen tres enfoques teóricos principales.',
      question: '¿Cuáles son esos tres enfoques de fijación de precios?',
      options: [
        { id: 'a', text: 'Basado en Costos, basado en el Valor Percibido por el Cliente y basado en la Competencia.' },
        { id: 'b', text: 'Por sorteo, por intuición y por antigüedad.' },
        { id: 'c', text: 'Únicamente por salario mínimo.' },
        { id: 'd', text: 'Exclusivamente por orden alfabético.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los costos fijan el piso mínimo, el valor percibido fija el techo máximo y la competencia orienta la posición intermedia.',
      competencyStandard: 'Teoría de Precios (Kotler).'
    },
    ...RAP2_CORE_QUESTIONS
  ]
});

const rap3Diff = makeQuestions('c16_r3', {
  Acomodador: [
    {
      scenario: 'Un cliente compra en línea pero al llegar a tienda física a recoger su pedido (BOPIS), la tienda no tiene integrado el inventario web y le dice que está agotado.',
      question: '¿Qué corrección operativa inmediata exige una estrategia omnicanal?',
      options: [
        { id: 'a', text: 'Sincronizar inventario en tiempo real entre e-commerce y tiendas físicas y reservar el stock al momento del pago.' },
        { id: 'b', text: 'Dejar de vender por internet.' },
        { id: 'c', text: 'Pedir al cliente que pague dos veces.' },
        { id: 'd', text: 'Culpar al cliente por usar internet.' }
      ],
      correctOptionId: 'a',
      explanation: 'La omnicanalidad requiere visibilidad unificada de inventario y experiencia fluida sin fricciones entre canales.',
      competencyStandard: 'Distribución Omnicanal y Logística Comercial.'
    },
    {
      scenario: 'Un distribuidor mayorista comienza a vender nuestro producto por debajo del precio sugerido destruyendo la rentabilidad de las demás tiendas.',
      question: '¿Qué medida comercial inmediata debe tomar el gerente de canales?',
      options: [
        { id: 'a', text: 'Revisar acuerdos comerciales de canal, diferenciar portafolio/presentaciones por canal y regular escalas de descuentos por cumplimiento.' },
        { id: 'b', text: 'Obligar ilegalmente mediante amenazas físicas.' },
        { id: 'c', text: 'Cortar suministro a las tiendas afectadas.' },
        { id: 'd', text: 'No hacer nada frente al conflicto de canales.' }
      ],
      correctOptionId: 'a',
      explanation: 'La gestión de conflictos de canal utiliza acuerdos claros de nivel de servicio, presentaciones diferenciadas e incentivos de valor.',
      competencyStandard: 'Gestión de Canales de Distribución.'
    },
    {
      scenario: 'Durante una feria comercial, el equipo recoge 300 tarjetas de prospectos pero pasan tres semanas sin contactarlos.',
      question: '¿Qué protocolo práctico evita perder esas oportunidades de venta?',
      options: [
        { id: 'a', text: 'Registrar los leads en el CRM el mismo día, clasificarlos (frío/tibio/caliente) y activar seguimiento en menos de 24 horas.' },
        { id: 'b', text: 'Guardar las tarjetas en un cajón hasta fin de año.' },
        { id: 'c', text: 'Enviarles spam diario no autorizado sin segmentar.' },
        { id: 'd', text: 'Botar las tarjetas tras la feria.' }
      ],
      correctOptionId: 'a',
      explanation: 'La velocidad de respuesta (speed-to-lead) y registro en CRM multiplican exponencialmente la tasa de conversión.',
      competencyStandard: 'Gestión de CRM y Prospección Comercial.'
    },
    {
      scenario: 'Una campaña digital genera muchos clics pero ninguna compra porque el enlace lleva a una página lenta y sin botón claro de pago.',
      question: '¿Qué acción técnica inmediata resuelve la fuga del embudo?',
      options: [
        { id: 'a', text: 'Optimizar la página de aterrizaje (Landing Page) para móviles, simplificar el formulario y habilitar pasarela de pago visible.' },
        { id: 'b', text: 'Duplicar el gasto en anuncios hacia la misma página rota.' },
        { id: 'c', text: 'Cerrar la página web.' },
        { id: 'd', text: 'Cambiar el color del anuncio sin revisar la conversión.' }
      ],
      correctOptionId: 'a',
      explanation: 'Optimizar la tasa de conversión (CRO) corrige cuellos de botella antes de escalar pauta.',
      competencyStandard: 'Marketing Digital y Optimización CRO.'
    },
    {
      scenario: 'Un vendedor clave presenta su renuncia llevándose las cotizaciones en su celular personal porque no usaban CRM corporativo.',
      question: '¿Qué control inmediato protege los activos comerciales de la empresa?',
      options: [
        { id: 'a', text: 'Centralizar todo historial de clientes, cotizaciones y pipeline en el CRM institucional con cuentas corporativas.' },
        { id: 'b', text: 'Prohibir tener vendedores.' },
        { id: 'c', text: 'Anotar pedidos en cuadernos de papel.' },
        { id: 'd', text: 'Dejar que cada asesor trabaje aislado.' }
      ],
      correctOptionId: 'a',
      explanation: 'El CRM convierte la relación comercial en conocimiento institucional trazable y continuado.',
      competencyStandard: 'Administración de Fuerza de Ventas y CRM.'
    }
  ],
  Divergente: [
    {
      scenario: 'Al estructurar la comunicación comercial, la marca busca equilibrar canales pagados, propios y ganados.',
      question: '¿Qué combinación refleja una estrategia integral moderna?',
      options: [
        { id: 'a', text: 'Articular medios propios (web/blog/email), medios pagados (pauta segmentada) y medios ganados (reseñas y recomendaciones orgánicas).' },
        { id: 'b', text: 'Invertir 100% en volantes impresos sin medir.' },
        { id: 'c', text: 'Depender únicamente de un solo algoritmo externo.' },
        { id: 'd', text: 'Eliminar el sitio web propio.' }
      ],
      correctOptionId: 'a',
      explanation: 'El ecosistema POEM (Paid, Owned, Earned Media) construye alcance inmediato y activos de audiencia propios.',
      competencyStandard: 'Comunicaciones Integradas de Marketing (CIM).'
    },
    {
      scenario: 'Una empresa B2B nota que sus clientes investigan mucho en línea antes de hablar con un vendedor.',
      question: '¿Qué estrategia atrae prospectos aportando valor educativo en lugar de interrumpir?',
      options: [
        { id: 'a', text: 'Inbound Marketing (guías, casos de éxito, webinars y SEO) para acompañar el proceso consultivo.' },
        { id: 'b', text: 'Llamadas telefónicas frías a las 10:00 p.m.' },
        { id: 'c', text: 'Ocultar información técnica de sus productos.' },
        { id: 'd', text: 'Enviar correos masivos sin permiso.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Inbound Marketing educa y genera autoridad, atrayendo clientes calificados con mayor disposición de compra.',
      competencyStandard: 'Inbound Marketing y Venta Consultiva.'
    },
    {
      scenario: 'Al seleccionar canales para un producto de consumo masivo vs un equipo médico de alta especialidad:',
      question: '¿Qué diferencia debe existir en la cobertura de distribución?',
      options: [
        { id: 'a', text: 'Consumo masivo exige distribución Intensiva (máximos puntos); equipo especializado exige distribución Selectiva o Exclusiva con soporte técnico.' },
        { id: 'b', text: 'Vender el equipo médico en todos los semáforos y el pan en un solo lugar del país.' },
        { id: 'c', text: 'Usar distribución idéntica para cualquier bien.' },
        { id: 'd', text: 'Eliminar intermediarios sin capacidad logística.' }
      ],
      correctOptionId: 'a',
      explanation: 'La intensidad de distribución responde a la frecuencia de compra y complejidad técnica del producto.',
      competencyStandard: 'Estrategias de Distribución (Intensiva/Selectiva/Exclusiva).'
    },
    {
      scenario: 'La relación entre Marketing y Ventas suele fracturarse cuando Marketing entrega "leads" que Ventas considera de baja calidad.',
      question: '¿Cómo alinear ambos equipos bajo el enfoque "Smarketing"?',
      options: [
        { id: 'a', text: 'Definir juntos qué es un Lead Calificado (MQL/SQL), acuerdos de seguimiento SLA y metas compartidas de ingresos.' },
        { id: 'b', text: 'Separar sus oficinas y prohibir reuniones conjuntas.' },
        { id: 'c', text: 'Medir a Marketing solo por "Me gusta" y a Ventas sin CRM.' },
        { id: 'd', text: 'Culparse mutuamente al cierre de mes.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los SLA compartidos entre Marketing y Ventas aseguran foco en calidad de prospectos e ingresos reales.',
      competencyStandard: 'Alineación Marketing y Ventas (Smarketing).'
    },
    {
      scenario: 'Una marca local quiere fidelizar compradores recurrentes más allá de descuentos puntuales.',
      question: '¿Qué programa genera comunidad y lealtad sostenible?',
      options: [
        { id: 'a', text: 'Club de beneficios por niveles, experiencias exclusivas, contenido útil y recompensas por referidos.' },
        { id: 'b', text: 'Subir precios únicamente a los clientes antiguos.' },
        { id: 'c', text: 'Atender bien solo la primera compra.' },
        { id: 'd', text: 'Complicar el canje de puntos hasta hacerlo imposible.' }
      ],
      correctOptionId: 'a',
      explanation: 'Retener y desarrollar clientes actuales es mucho más rentable que adquirir clientes nuevos desde cero.',
      competencyStandard: 'Marketing Relacional y Fidelización.'
    }
  ],
  Convergente: [
    {
      scenario: 'En un embudo digital se logran 20.000 impresiones, 1.000 clics hacia la landing (CTR) y 50 compras efectivas.',
      question: '¿Cuál es el CTR (Click-Through Rate) del anuncio y la tasa de conversión de la landing page?',
      options: [
        { id: 'a', text: 'CTR = 5.0% (1.000 / 20.000) y Tasa de Conversión = 5.0% (50 / 1.000).' },
        { id: 'b', text: 'CTR = 0.25% y Conversión = 10%.' },
        { id: 'c', text: 'CTR = 20% y Conversión = 2%.' },
        { id: 'd', text: 'CTR = 50% y Conversión = 5%.' }
      ],
      correctOptionId: 'a',
      explanation: 'CTR = (1000/20000)*100 = 5%. Conversión = (50/1000)*100 = 5%.',
      competencyStandard: 'Métricas de Embudo Digital (CTR y Conversión).'
    },
    {
      scenario: 'Una campaña en buscadores costó $2.000.000 en pauta y generó ventas directas por $10.000.000.',
      question: '¿Cuál fue el ROAS (Return on Ad Spend) de la campaña?',
      options: [
        { id: 'a', text: '5.0x (o 500%: $10.000.000 ingresos / $2.000.000 pauta).' },
        { id: 'b', text: '0.2x (20%).' },
        { id: 'c', text: '4.0x.' },
        { id: 'd', text: '8.0x.' }
      ],
      correctOptionId: 'a',
      explanation: 'ROAS = Ingresos atribuibles a publicidad / Costo de publicidad = $10M / $2M = 5x.',
      competencyStandard: 'Indicadores de Pauta Digital (ROAS).'
    },
    {
      scenario: 'En un canal minorista, el fabricante vende al mayorista en $60.000, quien aplica margen del 20% sobre su precio de venta, y el minorista aplica un 25% sobre su precio de venta final.',
      question: '¿Aproximadamente en cuánto llega el producto al consumidor final (Precio Mayorista = $60k/0.8 = $75k; Minorista = $75k/0.75)?',
      options: [
        { id: 'a', text: '$100.000 al consumidor final.' },
        { id: 'b', text: '$87.000.' },
        { id: 'c', text: '$90.000.' },
        { id: 'd', text: '$105.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Mayorista vende en $60.000/0.80 = $75.000. Minorista vende en $75.000/0.75 = $100.000.',
      competencyStandard: 'Estructura de Precios en Cadena de Distribución.'
    },
    {
      scenario: 'La fuerza de ventas tiene una meta mensual de $120.000.000 entre 6 asesores. Si el ticket promedio es $2.000.000 y la tasa de cierre sobre cotizaciones es del 25%:',
      question: '¿Cuántas ventas cerradas y cuántas cotizaciones totales debe generar el equipo en el mes?',
      options: [
        { id: 'a', text: '60 ventas cerradas ($120M / $2M), requiriendo 240 cotizaciones (60 / 0.25).' },
        { id: 'b', text: '40 ventas y 160 cotizaciones.' },
        { id: 'c', text: '60 ventas y 120 cotizaciones.' },
        { id: 'd', text: '30 ventas y 120 cotizaciones.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ventas necesarias = 120M/2M = 60. Con tasa de cierre 25%, se necesitan 60 / 0.25 = 240 cotizaciones.',
      competencyStandard: 'Planeación Cuantitativa de Fuerza de Ventas.'
    },
    {
      scenario: 'Se envían 5.000 correos a suscriptores, 1.500 los abren y 150 hacen clic en el enlace promocional.',
      question: '¿Cuál es la Tasa de Apertura (Open Rate) y el CTOR (Click-to-Open Rate)?',
      options: [
        { id: 'a', text: 'Apertura 30% (1.500/5.000) y CTOR 10% (150/1.500).' },
        { id: 'b', text: 'Apertura 3% y CTOR 30%.' },
        { id: 'c', text: 'Apertura 10% y CTOR 3%.' },
        { id: 'd', text: 'Apertura 30% y CTOR 3%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Open Rate = 1500/5000 = 30%. CTOR mide clics sobre correos abiertos = 150/1500 = 10%.',
      competencyStandard: 'Analítica de Email Marketing.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Al comparar los modelos Multicanal y Omnicanal en la arquitectura comercial:',
      question: '¿Cuál es la diferencia conceptual determinante entre ambos?',
      options: [
        { id: 'a', text: 'Multicanal opera múltiples canales aislados en silos; Omnicanal los integra alrededor del cliente con datos, inventario y experiencia unificada.' },
        { id: 'b', text: 'Omnicanal significa tener solo un punto físico.' },
        { id: 'c', text: 'Multicanal prohíbe tener tienda web.' },
        { id: 'd', text: 'No existe diferencia operativa ni tecnológica.' }
      ],
      correctOptionId: 'a',
      explanation: 'La omnicanalidad sincroniza trazabilidad, precios, inventario y atención continua entre canales físicos y digitales.',
      competencyStandard: 'Arquitectura Comercial Omnicanal.'
    },
    {
      scenario: 'El modelo clásico AIDA estructura la persuasión en comunicaciones comerciales.',
      question: '¿Qué significan las siglas del modelo AIDA?',
      options: [
        { id: 'a', text: 'Atención, Interés, Deseo y Acción.' },
        { id: 'b', text: 'Auditoría, Inventario, Despacho y Archivo.' },
        { id: 'c', text: 'Activo, Ingreso, Deuda y Amortización.' },
        { id: 'd', text: 'Análisis, Inducción, Desempeño y Ascenso.' }
      ],
      correctOptionId: 'a',
      explanation: 'AIDA guía al prospecto secuencialmente desde captar su atención hasta concretar la compra.',
      competencyStandard: 'Modelos de Comunicación Comercial.'
    },
    {
      scenario: 'La longitud de un canal de distribución se clasifica en Nivel Cero (Directo) e Indirectos (Corto, Largo).',
      question: '¿Qué define a un canal de Nivel Cero o Directo?',
      options: [
        { id: 'a', text: 'El fabricante vende directamente al consumidor o usuario final sin intermediarios externos (ej. e-commerce propio o tiendas propias).' },
        { id: 'b', text: 'Participan agente, mayorista y dos minoristas.' },
        { id: 'c', text: 'No se entrega el producto nunca.' },
        { id: 'd', text: 'Interviene únicamente exportación marítima.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los canales directos eliminan intermediación externa manteniendo control directo de marca, datos y margen.',
      competencyStandard: 'Estructura de Canales de Distribución.'
    },
    {
      scenario: 'En trade marketing, las estrategias Push (Empuje) y Pull (Atracción) cumplen roles complementarios.',
      question: '¿Cuál es la lógica de cada una?',
      options: [
        { id: 'a', text: 'Push incentiva a intermediarios/distribuidores para exhibir y mover el producto; Pull dirige promoción al consumidor final para que lo solicite al canal.' },
        { id: 'b', text: 'Push prohíbe vender en tiendas y Pull elimina la publicidad.' },
        { id: 'c', text: 'Ambas operan exclusivamente dentro de fábrica.' },
        { id: 'd', text: 'Push significa bajar precios al consumidor final.' }
      ],
      correctOptionId: 'a',
      explanation: 'Combinar empuje al canal y atracción del consumidor acelera rotación en puntos de venta.',
      competencyStandard: 'Trade Marketing: Estrategias Push y Pull.'
    },
    {
      scenario: 'Dentro de la gestión de clientes, un CRM (Customer Relationship Management) integra tres pilares.',
      question: '¿Cuáles son las funciones medulares de un CRM?',
      options: [
        { id: 'a', text: 'Centralizar historial de contactos, gestionar el embudo comercial (pipeline) y automatizar seguimiento postventa para retención.' },
        { id: 'b', text: 'Liquidar impuestos ante la DIAN.' },
        { id: 'c', text: 'Controlar únicamente horarios de vigilancia.' },
        { id: 'd', text: 'Diseñar logotipos vectoriales.' }
      ],
      correctOptionId: 'a',
      explanation: 'El CRM articula mercadeo, ventas y servicio alrededor de una vista única del cliente.',
      competencyStandard: 'Gestión de Relaciones con Clientes (CRM).'
    }
  ]
});

const rap4Diff = makeQuestions('c16_r4', {
  Acomodador: [
    {
      scenario: 'A mitad de año, el Plan de Mercadeo muestra solo 42% de cumplimiento en ventas de la línea B aunque el presupuesto publicitario ya se gastó en 75%.',
      question: '¿Qué ajuste gerencial inmediato requiere el plan de mercadeo?',
      options: [
        { id: 'a', text: 'Pausar canales de bajo retorno (CAC alto), reasignar presupuesto a tácticas de mayor conversión y activar acciones comerciales tácticas.' },
        { id: 'b', text: 'Gastar el 25% restante en los mismos canales ineficientes.' },
        { id: 'c', text: 'Esperar hasta el próximo año para evaluar.' },
        { id: 'd', text: 'Eliminar el seguimiento de metas.' }
      ],
      correctOptionId: 'a',
      explanation: 'El control concurrente del Plan de Mercadeo corrige desviaciones presupuestales reasignando inversión hacia canales rentables.',
      competencyStandard: 'Control y Ajuste del Plan de Mercadeo.'
    },
    {
      scenario: 'El Costo de Adquisición de Cliente (CAC) superó al Valor de Vida del Cliente (LTV) en una nueva línea de suscripción.',
      question: '¿Qué intervención práctica urgente corrige esa pérdida económica?',
      options: [
        { id: 'a', text: 'Optimizar segmentación para bajar CAC y mejorar retención, recompra y venta cruzada (upselling) para elevar el LTV.' },
        { id: 'b', text: 'Comprar más clientes a pérdida esperando milagros.' },
        { id: 'c', text: 'Dejar de calcular el CAC.' },
        { id: 'd', text: 'Regalar suscripciones vitalicias.' }
      ],
      correctOptionId: 'a',
      explanation: 'Para ser sostenible, la relación LTV / CAC debe ser significativamente mayor a 1 (ideal >= 3:1).',
      competencyStandard: 'Unit Economics de Mercadeo (CAC y LTV).'
    },
    {
      scenario: 'Un lanzamiento en redes sufrió una crisis de comentarios negativos por retrasos logísticos en entregas.',
      question: '¿Cómo debe responder el plan de contingencia comunicativa de inmediato?',
      options: [
        { id: 'a', text: 'Emitir respuesta transparente con solución concreta para afectados, pausar anuncios temporalmente y coordinar entregas con logística.' },
        { id: 'b', text: 'Borrar comentarios y bloquear a todos los clientes afectados.' },
        { id: 'c', text: 'Insultar públicamente a quienes se quejan.' },
        { id: 'd', text: 'Fingir que no pasa nada.' }
      ],
      correctOptionId: 'a',
      explanation: 'La gestión de crisis transparente protege la reputación de marca y convierte fallas operativas en recuperación de confianza.',
      competencyStandard: 'Gestión de Crisis y Reputación de Marca.'
    },
    {
      scenario: 'Al revisar las encuestas postventa, el Net Promoter Score (NPS) bajó de +45 a +12 en un trimestre.',
      question: '¿Qué acción práctica inmediata ayuda a revertir la caída de lealtad?',
      options: [
        { id: 'a', text: 'Contactar directamente a los clientes Detractores (0-6), resolver sus fallas raíz y ajustar promesas de servicio.' },
        { id: 'b', text: 'Eliminar a los detractores de la encuesta para subir el promedio.' },
        { id: 'c', text: 'Cambiar la fórmula matemática del NPS.' },
        { id: 'd', text: 'Dejar de medir satisfacción.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cerrar el ciclo (close the loop) con detractores resuelve causas reales de deserción (churn).',
      competencyStandard: 'Métricas de Lealtad (NPS) y Retención.'
    },
    {
      scenario: 'El calendario de eventos promocionales del trimestre carece de fechas límite y responsables definidos.',
      question: '¿Qué herramienta práctica ordena inmediatamente su ejecución?',
      options: [
        { id: 'a', text: 'Construir un Cronograma 5W2H / Gantt con hitos de producción creativa, pauta, stock en tienda y responsable único por campaña.' },
        { id: 'b', text: 'Improvisar promociones el mismo día en la mañana.' },
        { id: 'c', text: 'Delegar sin fecha a toda la empresa al tiempo.' },
        { id: 'd', text: 'Omitir la coordinación con compras e inventario.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un plan táctico requiere cronograma, presupuesto y coordinación previa con inventario y logística.',
      competencyStandard: 'Plan Táctico y Cronograma de Mercadeo.'
    }
  ],
  Divergente: [
    {
      scenario: 'Una empresa quiere diseñar su Plan Estratégico de Mercadeo del próximo año buscando nuevas vías de crecimiento.',
      question: '¿Cómo orienta la Matriz Ansoff la discusión creativa de crecimiento?',
      options: [
        { id: 'a', text: 'Evalúa cuatro rutas: Penetración de mercado, Desarrollo de mercados, Desarrollo de productos y Diversificación según nivel de riesgo.' },
        { id: 'b', text: 'Calcula únicamente descuentos tributarios.' },
        { id: 'c', text: 'Limita a vender lo mismo en el mismo sitio siempre.' },
        { id: 'd', text: 'Sirve solo para auditoría contable.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Matriz Producto-Mercado de Ansoff estructura el portafolio de opciones de crecimiento.',
      competencyStandard: 'Matriz de Crecimiento Ansoff.'
    },
    {
      scenario: 'Los consumidores actuales valoran cada vez más el impacto ambiental y social de las marcas que eligen.',
      question: '¿Cómo integrar sostenibilidad genuina en el Plan de Mercadeo evitando "Greenwashing"?',
      options: [
        { id: 'a', text: 'Respaldar toda comunicación ambiental con acciones verificables en empaque, trazabilidad, reciclaje o impacto social real.' },
        { id: 'b', text: 'Pintar de verde el empaque sin cambiar nada contaminante.' },
        { id: 'c', text: 'Usar sellos ambientales inventados.' },
        { id: 'd', text: 'Ocultar la composición del producto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Evitar el greenwashing protege contra sanciones legales (SIC) y consolida confianza auténtica.',
      competencyStandard: 'Marketing Sostenible y Ético.'
    },
    {
      scenario: 'Un negocio tradicional depende de ventas estacionales de diciembre y sufre caída fuerte entre febrero y abril.',
      question: '¿Qué estrategia creativa estabiliza la demanda en meses valle?',
      options: [
        { id: 'a', text: 'Diseñar campañas contraestacionales, suscripciones anuales, combos B2B y lanzamientos adaptados a temporadas intermedias.' },
        { id: 'b', text: 'Cerrar la empresa nueve meses al año.' },
        { id: 'c', text: 'Despedir a todo el equipo comercial cada enero.' },
        { id: 'd', text: 'Subir precios en temporada baja.' }
      ],
      correctOptionId: 'a',
      explanation: 'La gestión de estacionalidad suaviza la curva de ingresos mediante nuevos usos, segmentos y ofertas programadas.',
      competencyStandard: 'Planeación Comercial Contraestacional.'
    },
    {
      scenario: 'Al presentar el Plan Anual de Mercadeo ante la gerencia financiera, piden justificar la inversión solicitada.',
      question: '¿Cómo lograr una aprobación colaborativa y sólida?',
      options: [
        { id: 'a', text: 'Vincular cada rubro presupuestal con metas cuantificables de leads, conversión, ingresos incrementales, CAC y ROI esperado.' },
        { id: 'b', text: 'Pedir dinero solo para "hacer bulla de marca" sin métricas.' },
        { id: 'c', text: 'Presentar únicamente artes gráficos sin proyecciones.' },
        { id: 'd', text: 'Ignorar el presupuesto disponible.' }
      ],
      correctOptionId: 'a',
      explanation: 'Hablar en lenguaje de retorno, margen y métricas de negocio alinea Mercadeo con Dirección General y Finanzas.',
      competencyStandard: 'Presupuesto y Sustentación de Plan de Mercadeo.'
    },
    {
      scenario: 'La marca detecta que sus clientes actuales recomiendan espontáneamente el servicio a colegas.',
      question: '¿Cómo potenciar este fenómeno dentro del plan anual?',
      options: [
        { id: 'a', text: 'Estructurar un programa formal de referidos (Member-Get-Member) con incentivos bilaterales y seguimiento de NPS.' },
        { id: 'b', text: 'Prohibir que los clientes compartan su experiencia.' },
        { id: 'c', text: 'Ignorar a los clientes Promotores.' },
        { id: 'd', text: 'Subir el precio a quienes recomiendan.' }
      ],
      correctOptionId: 'a',
      explanation: 'El marketing de referidos reduce drásticamente el CAC aprovechando la confianza social de Promotores.',
      competencyStandard: 'Growth Marketing y Referidos.'
    }
  ],
  Convergente: [
    {
      scenario: 'En un trimestre se invirtieron $15.000.000 en mercadeo y ventas para captar nuevos clientes, logrando 50 clientes nuevos.',
      question: '¿Cuál es el Costo de Adquisición de Cliente (CAC)?',
      options: [
        { id: 'a', text: '$300.000 por cliente nuevo ($15.000.000 / 50).' },
        { id: 'b', text: '$750.000.' },
        { id: 'c', text: '$150.000.' },
        { id: 'd', text: '$30.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'CAC = Total inversión de adquisición ($15M) / Clientes nuevos adquiridos (50) = $300.000.',
      competencyStandard: 'Cálculo de CAC (Customer Acquisition Cost).'
    },
    {
      scenario: 'Un cliente promedio genera margen bruto mensual de $80.000 y permanece activo durante 15 meses antes de rotar.',
      question: '¿Cuál es su Valor de Vida del Cliente (LTV) y la relación LTV / CAC si el CAC es $300.000?',
      options: [
        { id: 'a', text: 'LTV = $1.200.000 ($80.000 × 15); Relación LTV/CAC = 4.0x (modelo saludable >= 3x).' },
        { id: 'b', text: 'LTV = $800.000; Relación 2.6x.' },
        { id: 'c', text: 'LTV = $1.200.000; Relación 0.25x.' },
        { id: 'd', text: 'LTV = $400.000; Relación 1.3x.' }
      ],
      correctOptionId: 'a',
      explanation: 'LTV = $80.000 × 15 = $1.200.000. LTV/CAC = 1.200.000 / 300.000 = 4:1, altamente rentable.',
      competencyStandard: 'Cálculo de LTV y Relación LTV/CAC.'
    },
    {
      scenario: 'En una encuesta NPS de 200 clientes: 120 son Promotores (nota 9-10), 50 Pasivos (nota 7-8) y 30 Detractores (nota 0-6).',
      question: '¿Cuál es el puntaje Net Promoter Score (NPS = %Promotores - %Detractores)?',
      options: [
        { id: 'a', text: '+45 puntos (60% Promotores - 15% Detractores).' },
        { id: 'b', text: '+90 puntos.' },
        { id: 'c', text: '+35 puntos.' },
        { id: 'd', text: '+75 puntos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Promotores = 120/200 = 60%. Detractores = 30/200 = 15%. NPS = 60 - 15 = +45.',
      competencyStandard: 'Medición de Net Promoter Score (NPS).'
    },
    {
      scenario: 'Una plataforma de suscripción inicia el mes con 1.000 clientes activos y durante el mes cancelan 35 clientes de esa base.',
      question: '¿Cuál es la Tasa de Cancelación (Churn Rate) mensual y la tasa de retención?',
      options: [
        { id: 'a', text: 'Churn Rate 3.5% y Retención 96.5%.' },
        { id: 'b', text: 'Churn Rate 35% y Retención 65%.' },
        { id: 'c', text: 'Churn Rate 0.35% y Retención 99.65%.' },
        { id: 'd', text: 'Churn Rate 7.0% y Retención 93.0%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Churn = (35 / 1000) × 100 = 3.5%; por complemento la retención fue 96.5%.',
      competencyStandard: 'Indicadores de Churn y Retención.'
    },
    {
      scenario: 'Una marca ya existente lanza una nueva línea de productos dirigida a un segmento geográfico totalmente nuevo para la empresa.',
      question: 'Según la Matriz Ansoff, ¿en qué cuadrante se ubica esta estrategia?',
      options: [
        { id: 'a', text: 'Diversificación (Producto Nuevo + Mercado Nuevo).' },
        { id: 'b', text: 'Penetración de Mercado (Producto Actual + Mercado Actual).' },
        { id: 'c', text: 'Desarrollo de Productos únicamente.' },
        { id: 'd', text: 'Desarrollo de Mercados únicamente.' }
      ],
      correctOptionId: 'a',
      explanation: 'Combinar productos nuevos con mercados nuevos define la estrategia de Diversificación.',
      competencyStandard: 'Matriz Producto-Mercado de Ansoff.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Un Plan Estratégico de Mercadeo profesional sigue una arquitectura lógica secuencial.',
      question: '¿Cuál es el orden estructural correcto del Plan de Mercadeo?',
      options: [
        { id: 'a', text: 'Análisis Situacional (DOFA/Mercado) -> Objetivos SMART -> Estrategia STP y Propuesta de Valor -> Tácticas (Mix 4P/7P) -> Presupuesto y Cronograma -> KPIs y Control.' },
        { id: 'b', text: 'Diseño de logo -> Pauta -> Análisis situacional -> Objetivos.' },
        { id: 'c', text: 'Presupuesto -> Descuentos -> Investigación.' },
        { id: 'd', text: 'Control final -> Segmentación -> Lanzamiento.' }
      ],
      correctOptionId: 'a',
      explanation: 'El plan parte del diagnóstico para fijar objetivos, definir estrategia STP, desplegar tácticas y establecer control.',
      competencyStandard: 'Estructura del Plan de Mercadeo SENA.'
    },
    {
      scenario: 'La Matriz Ansoff clasifica las estrategias de crecimiento en cuatro opciones según novedad de producto y mercado.',
      question: '¿Qué diferencia a "Desarrollo de Mercados" de "Desarrollo de Productos"?',
      options: [
        { id: 'a', text: 'Desarrollo de Mercados lleva productos actuales a nuevos segmentos/regiones; Desarrollo de Productos ofrece productos nuevos a mercados actuales.' },
        { id: 'b', text: 'Ambos significan exactamente lo mismo.' },
        { id: 'c', text: 'Desarrollo de Mercados solo reduce precios.' },
        { id: 'd', text: 'Desarrollo de Productos abandona a los clientes actuales.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ansoff distingue claramente expansión geográfica/segmento (mercados) frente a innovación de portafolio (productos).',
      competencyStandard: 'Planeación Estratégica de Mercadeo (Ansoff).'
    },
    {
      scenario: 'Dentro de la Ley de Pareto aplicada a carteras comerciales (regla 80/20):',
      question: '¿Qué principio orienta la gestión de cuentas clave (Key Account Management)?',
      options: [
        { id: 'a', text: 'Una minoría vital de clientes (aprox. 20%) suele generar cerca del 80% de los ingresos o margen, ameritando atención diferenciada.' },
        { id: 'b', text: 'Ignorar al 80% de clientes pequeños tratándolos mal.' },
        { id: 'c', text: 'Vender únicamente el 20% del año.' },
        { id: 'd', text: 'Cobrar 80% más a los clientes fieles.' }
      ],
      correctOptionId: 'a',
      explanation: 'Pareto permite segmentar niveles de servicio y fidelización optimizando los recursos comerciales.',
      competencyStandard: 'Análisis ABC de Clientes y Pareto.'
    },
    {
      scenario: 'En analítica de marketing existen métricas de vanidad frente a métricas accionables de negocio.',
      question: '¿Cuál par ejemplifica mejor una Métrica Accionable de Negocio frente a una Métrica de Vanidad?',
      options: [
        { id: 'a', text: 'Accionable: Tasa de conversión, CAC, LTV y ROMI; Vanidad: número bruto de seguidores o vistas sin impacto en ventas/leads.' },
        { id: 'b', text: 'Accionable: Likes; Vanidad: Utilidad neta.' },
        { id: 'c', text: 'Todas las métricas tienen el mismo valor estratégico.' },
        { id: 'd', text: 'Ninguna métrica digital es útil.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las métricas accionables orientan decisiones de inversión vinculadas a rentabilidad y crecimiento.',
      competencyStandard: 'Analítica e Indicadores de Mercadeo.'
    },
    {
      scenario: 'En el presupuesto de mercadeo, el enfoque "Basado en Objetivos y Tareas" supera al "Porcentaje sobre ventas pasadas".',
      question: '¿Por qué es metodológicamente superior presupuestar por Objetivos y Tareas?',
      options: [
        { id: 'a', text: 'Porque calcula la inversión necesaria a partir de metas comerciales concretas y actividades requeridas para alcanzarlas, no por inercia del pasado.' },
        { id: 'b', text: 'Porque recorta publicidad justo cuando más se necesita vender.' },
        { id: 'c', text: 'Porque gasta todo lo que sobre en caja.' },
        { id: 'd', text: 'Porque evita definir metas de ventas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Presupuestar por objetivos y tareas alinea costo de adquisición esperado con metas de crecimiento.',
      competencyStandard: 'Presupuestación Estratégica de Mercadeo.'
    }
  ]
});

export const COMP_260101016: CompetencyDefinition = {
  id: '260101016',
  code: '260101016',
  name: 'PLANEAR ACTIVIDADES DE MERCADEO QUE RESPONDAN A LAS NECESIDADES Y EXPECTATIVAS DE LOS CLIENTES Y A LOS OBJETIVOS DE LA EMPRESA',
  shortName: 'Planeación de Mercadeo',
  area: 'Mercadeo y Gestión Comercial',
  description: 'Investigación de mercados y segmentación STP, diseño de mezcla de mercadeo 4P/7P y precios, gestión omnicanal y CRM, y control del Plan de Mercadeo con KPIs (CAC, LTV, NPS, ROMI).',
  program: 'Tecnólogo en Gestión Empresarial',
  programCode: '621201',
  level: 'Tecnólogo',
  institution: 'SERVICIO NACIONAL DE APRENDIZAJE - SENA',
  totalHours: 160,
  passingScorePercentage: 70,
  normativeStandards: ['Ley 1480/2011 Estatuto del Consumidor', 'Ley 1581/2012 Habeas Data', 'Modelo STP & 7P Kotler', 'Matriz Ansoff y Unit Economics'],
  raps: [
    {
      id: 'rap1',
      code: 'RAP 01',
      shortName: 'Investigación y Segmentación',
      title: 'RAP 1: Investigación de Mercados y Segmentación de Clientes',
      learningOutcome: 'Diagnosticar el mercado mediante técnicas cuantitativas y cualitativas, estimar demanda y segmentar mercados objetivo con criterios STP y protección de datos.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Fuentes Primarias/Secundarias, Investigación Exploratoria/Descriptiva/Causal, Segmentación STP, Buyer Persona, Ley 1581 y Market Share.',
      topics: [
        {
          id: 'c16_t1_1',
          title: '1. Investigación de Mercados y Cumplimiento Legal',
          subtitle: 'Del diseño muestral a la obtención ética de insights',
          keyConcept: 'La investigación sistemática reduce la incertidumbre comercial al combinar fuentes secundarias previas con estudios cualitativos y cuantitativos.',
          content: [
            'Diseños de Investigación: Exploratoria (cualitativa/Focus Group), Descriptiva (encuestas cuantitativas) y Causal (experimentos A/B).',
            'Muestreo y Demanda: A mayor confianza y menor error, mayor muestra; estimación de Mercado Potencial y Market Share.',
            'Ley 1581 de 2012 (Habeas Data): Exige autorización previa e informada para capturar y tratar datos de clientes.'
          ],
          normativeReference: 'Ley 1581 de 2012 y Metodología de Investigación de Mercados.'
        },
        {
          id: 'c16_t1_2',
          title: '2. Segmentación STP y Buyer Persona',
          subtitle: 'Enfoque preciso en segmentos rentables y accionables',
          keyConcept: 'Un segmento viable es medible, accesible, sustancial, diferenciable y accionable, perfilado mediante variables demográficas, geográficas, psicográficas y conductuales.',
          content: [
            'Segmentación -> Targeting (Selección de público) -> Posicionamiento (Lugar en la mente del cliente).',
            'Customer Journey Map: Identifica puntos de dolor y momentos de verdad a lo largo del viaje del comprador.'
          ],
          normativeReference: 'Marketing Estratégico STP (Kotler & Keller).'
        }
      ],
      questions: rap1Diff.Convergente,
      differentiatedQuestions: rap1Diff,
      simulator: {
        title: 'Simulador de Investigación de Mercados y Segmentación STP',
        subtitle: 'Clasifique cada técnica o variable en su etapa diagnóstica correspondiente',
        instruction: 'Asigne cada acción de mercadeo a Investigación Cualitativa/Exploratoria, Investigación Cuantitativa/Métrica o Segmentación y Posicionamiento:',
        categories: [
          { id: 'cualitativa', label: 'Investigación Cualitativa', shortLabel: 'Cualitativa', description: 'Focus groups, entrevistas, etnografía y Design Thinking', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'cuantitativa', label: 'Cuantitativa y Métricas', shortLabel: 'Cuantitativa', description: 'Encuestas muestrales, Market Share, elasticidad y pruebas A/B', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'segmentacion', label: 'Segmentación STP y Persona', shortLabel: 'Segmentación STP', description: 'Variables psicográficas, Buyer Persona y Customer Journey', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Realizar un Focus Group para explorar emociones y barreras frente a envases reutilizables.', category: 'cualitativa', feedback: '¡Correcto! Indaga percepciones profundas mediante diseño exploratorio cualitativo.' },
          { id: '2', prompt: 'Calcular participación de mercado del 25% y muestra probabilística con 95% de confianza.', category: 'cuantitativa', feedback: '¡Exacto! Produce mediciones numéricas proyectables y estadísticas.' },
          { id: '3', prompt: 'Definir Buyer Persona integrando estilo de vida, hábitos digitales y beneficio buscado.', category: 'segmentacion', feedback: '¡Muy bien! Traduce variables multidimensionales en un perfil claro de segmento objetivo.' },
          { id: '4', prompt: 'Ejecutar experimento A/B controlando cambio de empaque para medir impacto causal en ventas.', category: 'cuantitativa', feedback: '¡Correcto! Diseño causal cuantitativo basado en datos.' },
          { id: '5', prompt: 'Mapear el Customer Journey identificando fricciones emocionales entre la compra web y la entrega.', category: 'segmentacion', feedback: '¡Exacto! Permite adaptar la propuesta de valor a cada punto de contacto.' },
          { id: '6', prompt: 'Conducir entrevistas en profundidad y observación etnográfica en hogares consumidores.', category: 'cualitativa', feedback: '¡Correcto! Revela hábitos reales no evidentes en encuestas cerradas.' }
        ]
      }
    },
    {
      id: 'rap2',
      code: 'RAP 02',
      shortName: 'Mezcla 4P/7P y Precios',
      title: 'RAP 2: Estrategias de Producto, Precio y Mezcla de Mercadeo',
      learningOutcome: 'Estructurar propuestas de valor y portafolio (BCG/CVP), caracterizar el Buyer Persona, aplicar estrategias de penetración y diferenciación, diseñar la mezcla 4P/7P y asegurar cumplimiento del Estatuto del Consumidor.',
      durationHours: 40,
      accentColor: '#007832',
      evaluationKeyContent: 'Buyer Persona, Penetración de Mercado y Diferenciación, 4P del Marketing Mix (Producto, Precio, Plaza, Promoción) y 7P, Matriz BCG, Fijación de Precios y Ley 1480/2011.',
      topics: [
        {
          id: 'c16_t2_1',
          title: '1. Las 4P del Marketing Mix, Portafolio y Ley 1480',
          subtitle: 'Producto, Precio, Plaza, Promoción y 7P de servicios',
          keyConcept: 'Las 4P del Marketing Mix (Producto, Precio, Plaza y Promoción) articulan las decisiones controlables por la empresa, ampliándose a 7P en servicios (Personas, Procesos y Evidencia Física).',
          content: [
            'Producto: Diseño del empaque, marca, calidad y niveles de valor (Básico, Real y Aumentado con garantía y soporte).',
            'Precio: Definición de cuánto cuesta el producto, descuentos por temporada, formas de pago y condiciones de crédito para los clientes.',
            'Plaza (Distribución): Decidir tiendas, canales, distribuidores mayoristas y puntos de venta para que el producto llegue al cliente.',
            'Promoción (Comunicación): Campañas publicitarias en redes sociales y televisión, y participación en ferias comerciales para presentar la marca.',
            'Matriz BCG y Ley 1480 de 2011: Balance de Estrellas/Vacas/Interrogantes/Perros, honrando garantías y evitando publicidad engañosa.'
          ],
          normativeReference: 'Marketing Mix (McCarthy / Kotler) y Ley 1480 de 2011.'
        },
        {
          id: 'c16_t2_2',
          title: '2. Estrategias de Precios y Cálculo de Márgenes',
          subtitle: 'Rentabilidad comercial y condiciones de pago',
          keyConcept: 'Un precio sostenible equilibra piso de costos, techo de valor percibido, formas de pago, crédito y referencia competitiva.',
          content: [
            'Margen sobre Precio de Venta: Precio = Costo / (1 - %Margen deseado).',
            'Mark-up sobre Costo: Precio = Costo × (1 + %Mark-up).',
            'Descremado vs Penetración en precios y gestión de descuentos por temporada sin sacrificar margen mínimo.'
          ],
          normativeReference: 'Fijación Estratégica de Precios.'
        },
        {
          id: 'c16_t2_3',
          title: '3. Buyer Persona, Penetración y Diferenciación',
          subtitle: 'Perfil del cliente ideal y posicionamiento competitivo',
          keyConcept: 'El Buyer Persona es una representación semificticia del cliente ideal basada en datos e investigación, clave para orientar estrategias de penetración de mercado y diferenciación.',
          content: [
            'Elementos del Buyer Persona: Incluye datos demográficos (edad, ocupación, ubicación), canales y medios que usa para informarse, y objetivos, necesidades y puntos de dolor. No incluye información financiera interna de la empresa como su balance general contable.',
            'Estrategia de Penetración de Mercado (Ansoff): Busca aumentar las ventas de los productos actuales en los mercados actuales.',
            'Estrategia de Diferenciación (Porter): Busca que el producto o servicio sea percibido como único frente a la competencia por su valor, calidad, empaque o experiencia.'
          ],
          practicalExample: {
            title: 'Lanzamiento Diferenciado con Buyer Persona Definido',
            description: 'Una empresa de alimentos saludables perfila a su Buyer Persona (profesional urbano de 28-40 años que se informa en Instagram), diseña un empaque compostable diferenciador (Producto), vende en tiendas saludables y mayoristas (Plaza), ofrece pago digital y crédito a tiendas (Precio) y presenta la marca en ferias comerciales y pauta en redes (Promoción).'
          },
          normativeReference: 'Segmentación Buyer Persona, Matriz Ansoff y Ventaja Competitiva (Porter).'
        }
      ],
      questions: rap2Diff.Convergente,
      differentiatedQuestions: rap2Diff,
      simulator: {
        title: 'Simulador de Marketing Mix (4P), Buyer Persona y Estrategias',
        subtitle: 'Clasifique cada decisión comercial dentro de la variable de las 4P o estrategia correspondiente',
        instruction: 'Asigne cada acción empresarial a Producto y Diferenciación, Precio y Crédito, Plaza (Distribución) o Promoción y Buyer Persona:',
        categories: [
          { id: 'producto', label: 'Producto y Diferenciación', shortLabel: 'Producto', description: 'Empaque, marca, calidad, Matriz BCG y percepción única frente a competencia', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'precio', label: 'Precio, Descuentos y Crédito', shortLabel: 'Precio', description: 'Valor de venta, descuentos por temporada, formas de pago y crédito', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'plaza', label: 'Plaza y Penetración', shortLabel: 'Plaza', description: 'Tiendas, puntos de venta, distribuidores mayoristas y penetración actual', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
          { id: 'promocion', label: 'Promoción y Buyer Persona', shortLabel: 'Promoción', description: 'Campañas en redes/TV, ferias comerciales, Buyer Persona y Ley 1480', colorClass: 'bg-violet-50 border-violet-300 text-violet-900' }
        ],
        items: [
          { id: '1', prompt: 'Diseñar el empaque ecológico, la marca y los estándares de calidad para que el bien sea percibido como único.', category: 'producto', feedback: '¡Correcto! Empaque, marca, calidad y diferenciación corresponden a la P de Producto.' },
          { id: '2', prompt: 'Definir el precio de lista, descuentos por temporada, formas de pago y condiciones de crédito al cliente.', category: 'precio', feedback: '¡Exacto! Tarifas, descuentos, medios de pago y crédito integran la P de Precio.' },
          { id: '3', prompt: 'Elegir tiendas minoristas, distribuidores mayoristas y puntos de venta para hacer llegar el producto al comprador.', category: 'plaza', feedback: '¡Muy bien! Canales de distribución, mayoristas y puntos de venta pertenecen a la P de Plaza.' },
          { id: '4', prompt: 'Lanzar pauta en redes sociales y televisión y participar en una feria comercial para presentar la marca.', category: 'promocion', feedback: '¡Correcto! Publicidad en medios y ferias comerciales hacen parte de la P de Promoción.' },
          { id: '5', prompt: 'Construir el perfil semificticio del cliente ideal con datos demográficos, canales de información y puntos de dolor.', category: 'promocion', feedback: '¡Exacto! El Buyer Persona orienta las campañas de comunicación y propuesta de valor (sin incluir el balance contable).' },
          { id: '6', prompt: 'Impulsar mayor volumen de ventas de los productos actuales en las mismas ciudades donde ya opera la empresa.', category: 'plaza', feedback: '¡Correcto! Corresponde a una estrategia de Penetración de Mercado en canales actuales.' },
          { id: '7', prompt: 'Usar liquidez de línea Vaca Lechera (BCG) para mejorar atributos diferenciadores de producto Estrella.', category: 'producto', feedback: '¡Exacto! Gestión estratégica de portafolio y diferenciación de producto.' },
          { id: '8', prompt: 'Fijar precio de $50.000 sobre costo de $35.000 asegurando 30% de margen y honrando el aviso en caja.', category: 'precio', feedback: '¡Correcto! Combina cálculo de margen de Precio con cumplimiento legal.' }
        ]
      }
    },
    {
      id: 'rap3',
      code: 'RAP 03',
      shortName: 'Canales, CRM y Ventas',
      title: 'RAP 3: Canales de Distribución, Omnicanalidad y CRM',
      learningOutcome: 'Diseñar estrategias de canales de distribución (intensiva, selectiva, exclusiva), experiencias omnicanal, comunicación AIDA/Inbound y embudos en CRM.',
      durationHours: 40,
      accentColor: '#00324D',
      evaluationKeyContent: 'Multicanal vs Omnicanal, Distribución Intensiva/Selectiva/Exclusiva, Push vs Pull, Inbound & AIDA, CTR, ROAS, Smarketing y CRM.',
      topics: [
        {
          id: 'c16_t3_1',
          title: '1. Canales de Distribución y Omnicanalidad',
          subtitle: 'Disponibilidad sincronizada sin fricciones entre canales',
          keyConcept: 'La omnicanalidad integra tienda física, e-commerce y atención digital con inventario y trazabilidad unificada.',
          content: [
            'Cobertura: Intensiva (consumo masivo), Selectiva (especializados) y Exclusiva (lujo/técnico).',
            'Estrategias Push y Pull: Incentivar al canal intermediario (Push) y atraer al consumidor final (Pull).'
          ],
          normativeReference: 'Gestión de Canales y Trade Marketing.'
        },
        {
          id: 'c16_t3_2',
          title: '2. Comunicación Digital, Embudo y CRM',
          subtitle: 'Conversión medible y alineación Marketing-Ventas',
          keyConcept: 'El embudo comercial convierte impresiones en leads y ventas mediante CRM, SLA compartidos y analítica (CTR, Conversión, ROAS).',
          content: [
            'Ecosistema POEM: Medios Propios, Pagados y Ganados; Inbound Marketing y modelo AIDA.',
            'Smarketing: Acuerdos MQL/SQL entre Mercadeo y Ventas para seguimiento ágil (< 24h) en CRM.'
          ],
          normativeReference: 'Inbound Marketing & Gestión CRM.'
        }
      ],
      questions: rap3Diff.Convergente,
      differentiatedQuestions: rap3Diff,
      simulator: {
        title: 'Simulador de Estrategia Omnicanal y Embudo CRM',
        subtitle: 'Clasifique cada acción en su frente comercial correspondiente',
        instruction: 'Determine si cada práctica corresponde a Distribución y Omnicanalidad, Atracción y Comunicación (Inbound/POEM) o Conversión y CRM:',
        categories: [
          { id: 'canales', label: 'Canales y Omnicanalidad', shortLabel: 'Canales/Omni', description: 'Cobertura de canal, BOPIS, inventario sincronizado y Push/Pull', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'comunicacion', label: 'Comunicación e Inbound', shortLabel: 'Comunicación', description: 'POEM, AIDA, contenidos educativos y pauta digital (CTR/ROAS)', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'crm', label: 'Conversión y CRM', shortLabel: 'Embudo/CRM', description: 'Landing pages, calificación MQL/SQL, cotización y fidelización', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Sincronizar stock en tiempo real para que el cliente compre web y recoja en tienda física sin quiebres.', category: 'canales', feedback: '¡Correcto! Práctica esencial de logística comercial omnicanal.' },
          { id: '2', prompt: 'Publicar guías prácticas y webinars B2B (Inbound) para educar prospectos antes de la venta.', category: 'comunicacion', feedback: '¡Exacto! Atrae prospectos cualificados mediante contenido de valor.' },
          { id: '3', prompt: 'Registrar leads de feria el mismo día en CRM y contactar en menos de 24 horas según SLA.', category: 'crm', feedback: '¡Muy bien! Acelera conversión y asegura trazabilidad del pipeline.' },
          { id: '4', prompt: 'Elegir distribución exclusiva con soporte técnico especializado para equipos médicos complejos.', category: 'canales', feedback: '¡Correcto! Alinea la intensidad del canal con la complejidad del producto.' },
          { id: '5', prompt: 'Optimizar landing page móvil simplificando el formulario para subir tasa de conversión del 5%.', category: 'crm', feedback: '¡Exacto! Mejora directamente el cierre en la parte baja del embudo.' },
          { id: '6', prompt: 'Medir CTR del 5% y ROAS de 5x integrando medios pagados, propios y reseñas ganadas.', category: 'comunicacion', feedback: '¡Correcto! Evalúa desempeño del ecosistema de medios POEM.' }
        ]
      }
    },
    {
      id: 'rap4',
      code: 'RAP 04',
      shortName: 'Plan de Mercadeo y KPIs',
      title: 'RAP 4: Formulación, Presupuesto y Control del Plan de Mercadeo',
      learningOutcome: 'Integrar el Plan Estratégico de Mercadeo (Ansoff, presupuesto por objetivos) y controlar su ejecución mediante KPIs clave (CAC, LTV, Churn, NPS).',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Estructura del Plan de Mercadeo, Matriz Ansoff, Pareto 80/20, Unit Economics (CAC, LTV, LTV/CAC >= 3), Churn, NPS y Gestión de Crisis.',
      topics: [
        {
          id: 'c16_t4_1',
          title: '1. Estructura del Plan de Mercadeo y Matriz Ansoff',
          subtitle: 'De la estrategia de crecimiento al presupuesto por objetivos',
          keyConcept: 'El Plan de Mercadeo articula diagnóstico, objetivos SMART, crecimiento Ansoff, mezcla 7P, cronograma 5W2H y presupuesto sustentado en retorno.',
          content: [
            'Matriz Ansoff: Penetración, Desarrollo de Mercados, Desarrollo de Productos y Diversificación.',
            'Presupuesto por Objetivos y Tareas: Estima recursos según metas concretas y no por inercia histórica.',
            'Sostenibilidad Auténtica: Evitar greenwashing respaldando afirmaciones con hechos verificables.'
          ],
          normativeReference: 'Planeación Estratégica de Mercadeo SENA.'
        },
        {
          id: 'c16_t4_2',
          title: '2. Unit Economics y Tablero de Control Comercial',
          subtitle: 'CAC, LTV, NPS, Churn y manejo de crisis',
          keyConcept: 'Las métricas accionables (CAC, LTV, Churn y NPS) aseguran crecimiento rentable y lealtad sostenida.',
          content: [
            'CAC = Inversión adquisición / Nuevos clientes; LTV = Margen mensual × Meses de permanencia (Meta LTV/CAC >= 3).',
            'NPS = %Promotores (9-10) - %Detractores (0-6); cerrar ciclo atendiendo a detractores.',
            'Manejo de Crisis: Transparencia, pausa táctica de pauta y solución rápida.'
          ],
          normativeReference: 'Analítica de Mercadeo y Fidelización.'
        }
      ],
      questions: rap4Diff.Convergente,
      differentiatedQuestions: rap4Diff,
      simulator: {
        title: 'Simulador del Plan de Mercadeo, Ansoff y Unit Economics',
        subtitle: 'Clasifique cada estrategia o métrica de control comercial en su categoría',
        instruction: 'Asigne cada elemento a Crecimiento Ansoff y Planificación, Unit Economics y Lealtad (CAC/LTV/NPS) o Control y Contingencia Comercial:',
        categories: [
          { id: 'ansoff', label: 'Crecimiento Ansoff y Plan', shortLabel: 'Ansoff / Plan', description: 'Estrategias de expansión, presupuesto por tareas y cronograma', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'kpis', label: 'Métricas Accionables (KPIs)', shortLabel: 'CAC/LTV/NPS', description: 'CAC, LTV, Churn Rate, NPS y Pareto 80/20 de cuentas', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'crisis', label: 'Control y Contingencia', shortLabel: 'Control/Crisis', description: 'Reasignación presupuestal, anti-greenwashing y manejo de crisis', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Lanzar nueva línea de productos hacia un segmento geográfico totalmente nuevo (Diversificación Ansoff).', category: 'ansoff', feedback: '¡Correcto! Combina producto nuevo y mercado nuevo en la Matriz Ansoff.' },
          { id: '2', prompt: 'Verificar relación LTV ($1.200.000) / CAC ($300.000) = 4.0x para validar rentabilidad.', category: 'kpis', feedback: '¡Exacto! Confirma salud financiera en la adquisición y retención.' },
          { id: '3', prompt: 'Pausar pauta de un canal con CAC alto a mitad de año y reasignar hacia el canal de mayor conversión.', category: 'crisis', feedback: '¡Muy bien! Control concurrente del presupuesto del Plan de Mercadeo.' },
          { id: '4', prompt: 'Contactar directamente a detractores tras caída del NPS a +12 para resolver fallas de raíz.', category: 'kpis', feedback: '¡Correcto! Acciona el indicador NPS reduciendo futura tasa de Churn.' },
          { id: '5', prompt: 'Emitir comunicado transparente y solución logística ante ola de comentarios negativos por demoras.', category: 'crisis', feedback: '¡Exacto! Protocolo efectivo de gestión de crisis de reputación.' },
          { id: '6', prompt: 'Formular presupuesto por objetivos y tareas vinculado a metas SMART y cronograma Gantt.', category: 'ansoff', feedback: '¡Correcto! Metodología rigurosa para estructurar el plan anual.' }
        ]
      }
    }
  ]
};
