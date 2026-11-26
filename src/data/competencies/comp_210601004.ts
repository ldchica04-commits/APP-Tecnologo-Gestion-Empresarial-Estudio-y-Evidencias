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

const rap1Diff = makeQuestions('c04_r1', {
  Acomodador: [
    {
      scenario: 'Un supervisor de producción solicita verbalmente en pasillo comprar de urgencia un repuesto importado de $4.800.000 sin código SKU ni ficha técnica.',
      question: '¿Cuál es el procedimiento operativo correcto antes de emitir orden de compra?',
      options: [
        { id: 'a', text: 'Exigir Requisición de Compra formal con especificaciones técnicas, verificar existencias en almacén/bodega, validar presupuesto y solicitar al menos tres cotizaciones.' },
        { id: 'b', text: 'Comprar por teléfono al primer contacto sin cotización ni soporte.' },
        { id: 'c', text: 'Entregar dinero en efectivo sin factura.' },
        { id: 'd', text: 'Ignorar la necesidad hasta que se detenga toda la planta.' }
      ],
      correctOptionId: 'a',
      explanation: 'La requisición formal con validación de stock y cotizaciones comparativas previene compras duplicadas, errores técnicos y sobrecostos.',
      competencyStandard: 'Ciclo Operativo de Requisición y Compras.'
    },
    {
      scenario: 'A dos días de agotarse un insumo crítico, el proveedor principal informa que su planta sufrió un paro y no entregará en 15 días.',
      question: '¿Qué acción de contingencia inmediata ejecuta el área de abastecimiento?',
      options: [
        { id: 'a', text: 'Activar proveedor alterno previamente homologado en el registro calificado negociando entrega parcial urgente mientras se normaliza el suministro.' },
        { id: 'b', text: 'Esperar 15 días sin hacer nada.' },
        { id: 'c', text: 'Comprar materia prima falsificada sin certificación de calidad.' },
        { id: 'd', text: 'Ocultar la novedad a producción.' }
      ],
      correctOptionId: 'a',
      explanation: 'Mantener proveedores homologados de respaldo (multi-sourcing en ítems críticos) garantiza continuidad operativa.',
      competencyStandard: 'Gestión de Contingencias de Suministro.'
    },
    {
      scenario: 'Al recibir tres cotizaciones para dotación y equipos de oficina, un proveedor ofrece 15% menos precio pero exige 100% de pago anticipado y entrega en 45 días.',
      question: '¿Cómo evaluar integralmente la mejor opción práctica para la empresa?',
      options: [
        { id: 'a', text: 'Aplicar matriz multicriterio ponderando precio, plazo de entrega (Lead Time), garantía, forma de pago y cumplimiento histórico del proveedor.' },
        { id: 'b', text: 'Elegir ciegamente el precio más bajo sin evaluar plazo ni riesgo financiero.' },
        { id: 'c', text: 'Elegir al proveedor amigo del asistente.' },
        { id: 'd', text: 'Sortear con una moneda.' }
      ],
      correctOptionId: 'a',
      explanation: 'La evaluación multicriterio evita que ahorros aparentes en precio generen quiebres de stock o riesgo de incumplimiento.',
      competencyStandard: 'Evaluación y Selección Multicriterio de Proveedores.'
    },
    {
      scenario: 'Se detecta que tres áreas administrativas compran por separado papelería y tóners semanalmente a precios minoristas sin descuento.',
      question: '¿Qué medida inmediata optimiza el gasto de abastecimiento?',
      options: [
        { id: 'a', text: 'Consolidar la demanda mensual mediante compra centralizada y acuerdo marco anual con tarifas negociadas por volumen.' },
        { id: 'b', text: 'Aumentar las compras diarias por caja menor.' },
        { id: 'c', text: 'Prohibir el uso de papelería sin dar alternativas.' },
        { id: 'd', text: 'Pedir a cada empleado que traiga sus insumos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Consolidar volúmenes reduce costos unitarios, gastos administrativos de transacción y mejora condiciones de crédito.',
      competencyStandard: 'Consolidación de Compras y Acuerdos Marco.'
    },
    {
      scenario: 'Antes de adjudicar un contrato recurrente de suministro de químicos industriales o maquinaria:',
      question: '¿Qué verificación documental y legal de proveedor debe realizarse?',
      options: [
        { id: 'a', text: 'Verificar RUT, Certificado de Existencia y Representación Legal, antecedentes fiscales, hojas de seguridad (MSDS) y pólizas de cumplimiento cuando aplique.' },
        { id: 'b', text: 'Únicamente pedir un perfil en redes sociales.' },
        { id: 'c', text: 'Omitir toda validación tributaria.' },
        { id: 'd', text: 'Aceptar facturas manuscritas sin NIT.' }
      ],
      correctOptionId: 'a',
      explanation: 'La debida diligencia documental protege a la organización ante riesgos tributarios, legales y de seguridad industrial.',
      competencyStandard: 'Homologación Legal y Técnica de Proveedores.'
    }
  ],
  Divergente: [
    {
      scenario: 'La organización quiere integrar criterios de Compras Sostenibles en su política de selección de proveedores.',
      question: '¿Qué aspectos amplían la evaluación más allá del precio tradicional?',
      options: [
        { id: 'a', text: 'Evaluar empaques reciclables o retornables, certificaciones ambientales, eficiencia energética de equipos, cumplimiento laboral justo y cercanía geográfica (menor huella).' },
        { id: 'b', text: 'Comprar únicamente productos desechables no reciclables.' },
        { id: 'c', text: 'Ignorar el consumo eléctrico de los equipos adquiridos.' },
        { id: 'd', text: 'Seleccionar proveedores con sanciones ambientales vigentes.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las compras sostenibles equilibran desempeño económico (TCO) con impacto ambiental y responsabilidad social (ISO 20400).',
      competencyStandard: 'Compras Sostenibles (ISO 20400).'
    },
    {
      scenario: 'Un equipo analiza la relación con proveedores estratégicos de empaques especializados frente a proveedores de artículos genéricos.',
      question: '¿Cómo diferenciar el enfoque relacional según la Matriz de Kraljic?',
      options: [
        { id: 'a', text: 'Con proveedores Estratégicos (alto impacto y alto riesgo) construir alianzas de largo plazo e innovación conjunta; con Rutinarios simplificar y automatizar compra.' },
        { id: 'b', text: 'Tratar todos los ítems con subastas agresivas de corto plazo destruyendo confianza técnica.' },
        { id: 'c', text: 'Firmar alianzas exclusivas de 10 años para comprar clips.' },
        { id: 'd', text: 'Eliminar el seguimiento a proveedores cuello de botella.' }
      ],
      correctOptionId: 'a',
      explanation: 'La Matriz de Kraljic segmenta el portafolio de compras según impacto financiero y riesgo de suministro.',
      competencyStandard: 'Segmentación Estratégica de Compras (Matriz de Kraljic).'
    },
    {
      scenario: 'El departamento de mantenimiento solicita comprar una impresora industrial barata, pero el análisis revela que sus repuestos y consumibles cuestan el triple que otra marca.',
      question: '¿Qué concepto financiero-logístico ayuda a convencer al equipo de tomar la mejor decisión integral?',
      options: [
        { id: 'a', text: 'El Costo Total de Propiedad (TCO), que suma precio de adquisición + mantenimiento + consumibles + energía + vida útil y disposición final.' },
        { id: 'b', text: 'El precio de vitrina inicial únicamente.' },
        { id: 'c', text: 'El color de la carcasa del equipo.' },
        { id: 'd', text: 'El descuento por pago en efectivo sin analizar operación.' }
      ],
      correctOptionId: 'a',
      explanation: 'Evaluar el TCO evita adquirir activos aparentemente económicos que generan altísimos costos ocultos de operación.',
      competencyStandard: 'Análisis de Costo Total de Propiedad (TCO).'
    },
    {
      scenario: 'En una reunión entre Compras, Almacén y Producción se presentan reprocesos porque cada área usa nombres distintos para el mismo tornillo o material.',
      question: '¿Qué solución colaborativa elimina la ambigüedad en toda la cadena?',
      options: [
        { id: 'a', text: 'Crear un Catálogo Único de Materiales con código SKU estandarizado, descripción técnica normalizada (nombre, medida, material, unidad) y ficha asociada.' },
        { id: 'b', text: 'Dejar que cada turno invente apodos distintos.' },
        { id: 'c', text: 'Comprar doble por si acaso.' },
        { id: 'd', text: 'Eliminar los códigos del sistema ERP.' }
      ],
      correctOptionId: 'a',
      explanation: 'La catalogación técnica estandarizada evita duplicidad de ítems, compras innecesarias y errores de despacho.',
      competencyStandard: 'Catalogación y Codificación de Materiales (SKU).'
    },
    {
      scenario: 'Al realizar seguimiento post-compra con los clientes internos (áreas usuarias):',
      question: '¿Por qué es clave recoger su retroalimentación periódica sobre la calidad y puntualidad de los proveedores?',
      options: [
        { id: 'a', text: 'Porque el desempeño real en uso alimenta la reevaluación periódica del proveedor (ISO 9001 Numeral 8.4) y permite planes de mejora o sustitución.' },
        { id: 'b', text: 'Para culpar a los usuarios si el proveedor falla.' },
        { id: 'c', text: 'Porque no se revisan indicadores de entregas.' },
        { id: 'd', text: 'Para aumentar trámites burocráticos sin impacto.' }
      ],
      correctOptionId: 'a',
      explanation: 'Retroalimentar la evaluación de proveedores cierra el ciclo de mejora continua en abastecimiento.',
      competencyStandard: 'Reevaluación de Proveedores (ISO 9001 8.4).'
    }
  ],
  Convergente: [
    {
      scenario: 'Se evalúan dos proveedores con ponderación: Calidad 40%, Precio 30%, Cumplimiento de Entrega 30% (escala 0 a 100). Proveedor X obtiene Calidad=90, Precio=70, Entrega=80. Proveedor Y obtiene Calidad=70, Precio=95, Entrega=70.',
      question: '¿Cuál proveedor obtiene el mayor puntaje ponderado exacto?',
      options: [
        { id: 'a', text: 'Proveedor X con 81.0 puntos (0.4×90 + 0.3×70 + 0.3×80 = 36 + 21 + 24 = 81.0), frente a 77.5 del Proveedor Y.' },
        { id: 'b', text: 'Proveedor Y con 85.0 puntos.' },
        { id: 'c', text: 'Empatan exactamente en 78.0 puntos.' },
        { id: 'd', text: 'Proveedor X con 240 puntos.' }
      ],
      correctOptionId: 'a',
      explanation: 'X = 36 + 21 + 24 = 81.0; Y = 28 + 28.5 + 21 = 77.5. La matriz ponderada prioriza objetivamente a X.',
      competencyStandard: 'Cálculo de Matriz Ponderada de Proveedores.'
    },
    {
      scenario: 'El consumo diario de un material es de 50 unidades/día y el proveedor tiene un tiempo de entrega (Lead Time) de 6 días. El stock de seguridad definido es de 100 unidades.',
      question: 'Calculando Punto de Reorden (ROP = Demanda diaria × Lead Time + Stock de Seguridad), ¿en qué nivel de inventario se debe lanzar una nueva orden de compra?',
      options: [
        { id: 'a', text: 'A las 400 unidades (50 × 6 + 100 = 300 + 100 = 400).' },
        { id: 'b', text: 'A las 100 unidades.' },
        { id: 'c', text: 'A las 300 unidades.' },
        { id: 'd', text: 'A las 0 unidades.' }
      ],
      correctOptionId: 'a',
      explanation: 'Al pedir cuando quedan 400 unidades, durante los 6 días de tránsito se consumen 300 y se arriba justo al colchón de 100.',
      competencyStandard: 'Cálculo del Punto de Reorden (ROP).'
    },
    {
      scenario: 'La Cotización A cuesta $1.000.000 por una máquina con mantenimiento anual de $350.000 durante 3 años. La Cotización B cuesta $1.200.000 con mantenimiento anual de $150.000 durante 3 años (mismo valor residual 0).',
      question: 'Comparando Costo Total de Propiedad (TCO) a 3 años, ¿cuál alternativa resulta financieramente más económica?',
      options: [
        { id: 'a', text: 'Cotización B con TCO = $1.650.000 ($1.200.000 + 3×$150.000), ahorrando $400.000 frente a la A ($2.050.000).' },
        { id: 'b', text: 'Cotización A con TCO = $1.000.000.' },
        { id: 'c', text: 'Ambas tienen exactamente el mismo TCO.' },
        { id: 'd', text: 'Cotización A por ahorrar $200.000 iniciales.' }
      ],
      correctOptionId: 'a',
      explanation: 'TCO(A) = 1.000k + 1.050k = $2.050.000; TCO(B) = 1.200k + 450k = $1.650.000.',
      competencyStandard: 'Cálculo de Costo Total de Propiedad (TCO).'
    },
    {
      scenario: 'De 80 órdenes de compra emitidas en el trimestre, 68 llegaron en la fecha pactada y con cantidades exactas.',
      question: '¿Cuál es el indicador de Cumplimiento de Proveedores (OTIF en compras)?',
      options: [
        { id: 'a', text: '85% (68 / 80 × 100).' },
        { id: 'b', text: '15%.' },
        { id: 'c', text: '68%.' },
        { id: 'd', text: '117.6%.' }
      ],
      correctOptionId: 'a',
      explanation: 'El cumplimiento perfecto (68/80 = 0.85) equivale al 85%, permitiendo detectar brechas frente a una meta usual ≥ 95%.',
      competencyStandard: 'Indicadores de Desempeño de Compras.'
    },
    {
      scenario: 'Un departamento consume 1.200 resmas al año (100/mes). El proveedor ofrece 8% de descuento si se compra el lote anual completo, pero almacenar tanto papel cuesta $180.000/año y el riesgo de humedad es alto.',
      question: '¿Qué criterio técnico decide si aceptar el descuento por volumen?',
      options: [
        { id: 'a', text: 'Comparar el ahorro bruto del 8% contra el costo financiero de capital inmovilizado, costo de bodegaje y riesgo de deterioro/obsolescencia.' },
        { id: 'b', text: 'Aceptar todo descuento automáticamente sin importar bodega ni flujo de caja.' },
        { id: 'c', text: 'Comprar 10 años de papel.' },
        { id: 'd', text: 'Dejar el papel en el patio al aire libre.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los descuentos por volumen deben superar los costos adicionales de mantenimiento de inventario (holding cost).',
      competencyStandard: 'Evaluación Económica de Descuentos por Cantidad.'
    }
  ],
  Asimilador: [
    {
      scenario: 'En la planeación de compras y suministros se distingue claramente entre Requisición de Compra, Solicitud de Cotización (RFQ) y Orden de Compra (OC).',
      question: '¿Cuál es la naturaleza conceptual y vinculante de cada documento?',
      options: [
        { id: 'a', text: 'La Requisición es solicitud interna de necesidad; la Cotización (RFQ) consulta precios y condiciones sin compromiso; la Orden de Compra (OC) aprobada formaliza el compromiso contractual con el proveedor.' },
        { id: 'b', text: 'La Cotización obliga legalmente a pagar al proveedor de inmediato.' },
        { id: 'c', text: 'La Orden de Compra es un documento interno informal que no se envía al proveedor.' },
        { id: 'd', text: 'Todos los documentos cumplen exactamente la misma función.' }
      ],
      correctOptionId: 'a',
      explanation: 'Diferenciar solicitud interna, indagación comercial y orden contractual garantiza control presupuestal y segregación de funciones.',
      competencyStandard: 'Documentación del Proceso de Compras.'
    },
    {
      scenario: 'El principio de control interno de "Segregación de Funciones" aplica de forma estricta en la gestión de abastecimiento.',
      question: '¿Qué busca prevenir este principio teórico en la organización?',
      options: [
        { id: 'a', text: 'Que una sola persona controle simultáneamente la solicitud, la selección/compra, la recepción física en almacén y la autorización de pago, previniendo fraudes o errores no detectados.' },
        { id: 'b', text: 'Que el almacenista firme los cheques de pago a proveedores.' },
        { id: 'c', text: 'Que ninguna área hable con otra.' },
        { id: 'd', text: 'Que los proveedores entren libremente a la bóveda.' }
      ],
      correctOptionId: 'a',
      explanation: 'Separar quién solicita, quién compra, quién recibe y quién paga constituye la primera línea de defensa en control interno.',
      competencyStandard: 'Control Interno y Segregación de Funciones en Compras.'
    },
    {
      scenario: 'La Norma ISO 9001:2015 en su Numeral 8.4 aborda el "Control de los procesos, productos y servicios suministrados externamente".',
      question: '¿Qué exige la norma a las organizaciones respecto a sus proveedores?',
      options: [
        { id: 'a', text: 'Determinar y aplicar criterios documentados para evaluación, selección, seguimiento del desempeño y reevaluación de proveedores externos, conservando información documentada.' },
        { id: 'b', text: 'Comprar siempre al proveedor más barato sin criterios.' },
        { id: 'c', text: 'Prohibir la tercerización de cualquier servicio.' },
        { id: 'd', text: 'Eliminar el control de recepción.' }
      ],
      correctOptionId: 'a',
      explanation: 'La calidad del producto final depende directamente del control sistemático sobre insumos y servicios externos.',
      competencyStandard: 'ISO 9001:2015 Numeral 8.4 (Proveedores Externos).'
    },
    {
      scenario: 'Al planear requerimientos de materiales en empresas manufactureras o de servicios se distingue entre Demanda Independiente y Demanda Dependiente.',
      question: '¿Qué diferencia conceptual guía su método de planeación?',
      options: [
        { id: 'a', text: 'La Demanda Independiente proviene del mercado/cliente (se pronostica); la Demanda Dependiente deriva directamente de la programación de otro ítem (ej. 4 ruedas por cada carro, planeada mediante MRP).' },
        { id: 'b', text: 'La Demanda Dependiente se calcula por adivinación.' },
        { id: 'c', text: 'Ambas son idénticas y usan únicamente pronósticos macroeconómicos.' },
        { id: 'd', text: 'La Demanda Independiente es siempre cero.' }
      ],
      correctOptionId: 'a',
      explanation: 'Mientras la demanda independiente requiere modelos estadísticos de pronóstico, la dependiente se calcula exactamente vía lista de materiales (BOM/MRP).',
      competencyStandard: 'Demanda Dependiente vs. Independiente y MRP.'
    },
    {
      scenario: 'En gestión de cadena de suministro (SCM), el "Efecto Látigo" (Bullwhip Effect) describe una distorsión clásica.',
      question: '¿En qué consiste teóricamente este fenómeno?',
      options: [
        { id: 'a', text: 'Pequeñas variaciones en la demanda del consumidor final se amplifican progresivamente en pedidos cada vez más volátiles aguas arriba hacia distribuidores, fabricantes y proveedores.' },
        { id: 'b', text: 'Reducción permanente de precios en toda la cadena.' },
        { id: 'c', text: 'Entrega instantánea en menos de una hora.' },
        { id: 'd', text: 'Eliminación total del inventario de seguridad.' }
      ],
      correctOptionId: 'a',
      explanation: 'Compartir información de demanda real (POS) y reducir lotes/tiempos atenúa el efecto látigo y evita sobreinventarios.',
      competencyStandard: 'Dinámica de la Cadena de Suministro (Efecto Látigo).'
    }
  ]
});

const rap2Diff = makeQuestions('c04_r2', {
  Acomodador: [
    {
      scenario: 'Llega un camión con 50 cajas de equipos electrónicos; al descargar, observa tres cajas golpeadas y húmedas, y faltan 4 unidades frente a la remisión.',
      question: '¿Cómo debe actuar de inmediato el responsable de recepción en bodega?',
      options: [
        { id: 'a', text: 'Aislar la mercancía averiada en zona de cuarentena/no conforme, registrar novedad fotográfica y cuantitativa en el acta de recepción/remisión y notificar de inmediato a Compras y Proveedor antes de ingresar al stock disponible.' },
        { id: 'b', text: 'Firmar "recibido a satisfacción" sin revisar e ingresar todo como apto.' },
        { id: 'c', text: 'Devolver el camión sin dejar constancia escrita.' },
        { id: 'd', text: 'Esconder las cajas dañadas en un rincón.' }
      ],
      correctOptionId: 'a',
      explanation: 'La verificación física y documental en muelle protege legalmente a la empresa para reclamaciones de garantía o faltantes.',
      competencyStandard: 'Recepción Técnica y Manejo de No Conformidades.'
    },
    {
      scenario: 'Un almacén recibe insumos químicos inflamables junto a alimentos o papelería seca en la misma estantería sin rotulación.',
      question: '¿Qué medida correctiva inmediata exige la seguridad industrial y almacenamiento técnico?',
      options: [
        { id: 'a', text: 'Segregar materiales por compatibilidad química/naturaleza en áreas ventiladas con contención de derrames, señalización SGA (Sistema Globalmente Armonizado) y hojas de seguridad FDS visibles.' },
        { id: 'b', text: 'Dejar todo mezclado para ahorrar estantería.' },
        { id: 'c', text: 'Quitar las etiquetas originales para que se vean iguales.' },
        { id: 'd', text: 'Guardar los solventes debajo de los tableros eléctricos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La compatibilidad en almacenamiento y el rotulado SGA previenen incendios, contaminación cruzada y accidentes laborales.',
      competencyStandard: 'Almacenamiento Seguro y Rotulado SGA.'
    },
    {
      scenario: 'En bodega de medicamentos o alimentos perecederos, un auxiliar está despachando las cajas recién llegadas de la semana porque quedaron adelante en el estante.',
      question: '¿Qué método operativo debe aplicarse de inmediato para evitar vencimientos?',
      options: [
        { id: 'a', text: 'Aplicar rotación FEFO (First Expired, First Out — Primero en Vencer, Primero en Salir), reubicando fechas próximas al frente de picking.' },
        { id: 'b', text: 'Continuar con LIFO (último en entrar, primero en salir).' },
        { id: 'c', text: 'Despachar al azar según el color de la caja.' },
        { id: 'd', text: 'Borrar las fechas de vencimiento.' }
      ],
      correctOptionId: 'a',
      explanation: 'En productos con fecha de caducidad, FEFO es obligatorio para minimizar mermas por vencimiento.',
      competencyStandard: 'Métodos de Rotación de Almacén (FEFO / FIFO).'
    },
    {
      scenario: 'Al realizar un despacho interno de 10 computadores portátiles a un área, el auxiliar entrega los equipos sin registrar seriales ni firma en el formato de entrega/Kardex.',
      question: '¿Qué riesgo inmediato genera esta omisión y cómo se corrige?',
      options: [
        { id: 'a', text: 'Pérdida de trazabilidad patrimonial y descuadre de inventarios; debe registrarse salida inmediata en Kardex y acta de asignación de activos con seriales y firma.' },
        { id: 'b', text: 'Ninguno, porque siguen dentro del edificio.' },
        { id: 'c', text: 'Mejora la agilidad eliminando controles.' },
        { id: 'd', text: 'Aumenta automáticamente el stock en sistema.' }
      ],
      correctOptionId: 'a',
      explanation: 'Todo movimiento físico en almacén debe tener soporte documental/digital simultáneo (Cero movimientos fantasma).',
      competencyStandard: 'Registro de Entradas/Salidas y Trazabilidad de Activos.'
    },
    {
      scenario: 'Un operario intenta levantar manualmente una caja de 45 kg desde el piso doblando la espalda porque la estiba obstruye el pasillo del montacargas.',
      question: '¿Qué acción inmediata de SST en almacén previene lesiones osteomusculares y accidentes?',
      options: [
        { id: 'a', text: 'Despejar los pasillos demarcados, utilizar ayuda mecánica (estibador/carretilla) respetando límites de carga manual (25 kg hombres / 12.5 kg mujeres en Colombia) y técnica ergonómica.' },
        { id: 'b', text: 'Pedirle que la cargue corriendo para terminar más rápido.' },
        { id: 'c', text: 'Apilar cajas más alto sobre los pasillos peatonales.' },
        { id: 'd', text: 'Retirar las líneas amarillas de señalización.' }
      ],
      correctOptionId: 'a',
      explanation: 'Pasillos libres, ayudas mecánicas y respeto a límites ergonómicos reducen accidentalidad grave en bodegas.',
      competencyStandard: 'Seguridad y Salud en el Trabajo en Almacenes (SST).'
    }
  ],
  Divergente: [
    {
      scenario: 'Al rediseñar el Layout (distribución física) de un centro de distribución con alta frecuencia de pedidos pequeños:',
      question: '¿Qué criterio espacial mejora drásticamente la productividad de los operarios de alistamiento (picking)?',
      options: [
        { id: 'a', text: 'Ubicar los productos de alta rotación (clase A) en zonas ergonómicas cercanas a los muelles de despacho y diseñar flujo en "U" o línea recta que minimice recorridos improductivos.' },
        { id: 'b', text: 'Esconder los productos más vendidos en el último rincón del fondo.' },
        { id: 'c', text: 'Cruzar la zona de recepción con la zona de despacho en un mismo pasillo estrecho.' },
        { id: 'd', text: 'Guardar todo en cajas sin identificar ordenadas al azar.' }
      ],
      correctOptionId: 'a',
      explanation: 'El slotting basado en rotación reduce hasta en un 50% el tiempo de desplazamiento durante el picking.',
      competencyStandard: 'Diseño de Layout y Slotting en Bodegas.'
    },
    {
      scenario: 'Se discute qué tecnología de identificación implementar en almacén entre códigos de barras tradicionales 1D, códigos QR o etiquetas RFID.',
      question: '¿Qué ventaja distintiva aporta RFID frente al código de barras cuando se requiere inventariar cientos de cajas rápidamente?',
      options: [
        { id: 'a', text: 'Permite lectura masiva simultánea sin línea de visión directa mediante radiofrecuencia, acelerando conteos e ingresos en pórticos.' },
        { id: 'b', text: 'Cuesta cero pesos y no requiere lectores.' },
        { id: 'c', text: 'Solo funciona escribiendo números a mano.' },
        { id: 'd', text: 'Impide identificar lotes.' }
      ],
      correctOptionId: 'a',
      explanation: 'Elegir entre barras, QR o RFID depende del costo unitario del ítem, velocidad requerida y volumen operativo.',
      competencyStandard: 'Tecnologías de Identificación Automática (WMS/RFID).'
    },
    {
      scenario: 'En bodega se observan cajas pesadas de archivo en los niveles superiores de la estantería (3 metros) y sobres livianos abajo.',
      question: '¿Por qué este criterio de estiba es inadecuado tanto operativa como estructuralmente?',
      options: [
        { id: 'a', text: 'Porque eleva el centro de gravedad de la estantería generando riesgo de volcamiento, fatiga del operario al bajar peso y demoras de acceso.' },
        { id: 'b', text: 'Porque las cajas pesadas pesan menos arriba.' },
        { id: 'c', text: 'Porque solo importa el color del empaque.' },
        { id: 'd', text: 'No tiene ningún inconveniente.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las cargas más pesadas y voluminosas deben ubicarse en los niveles inferiores; las livianas en niveles altos.',
      competencyStandard: 'Criterios Técnicos de Estibado y Almacenaje.'
    },
    {
      scenario: 'Para mantener orden, limpieza y cero extravíos de herramientas y equipos en un almacén técnico:',
      question: '¿Cómo aporta la metodología japonesa de las 5S al ambiente de almacenamiento?',
      options: [
        { id: 'a', text: 'Clasificando (Seiri) lo útil de lo obsoleto, Ordenando (Seiton) un lugar rotulado para cada cosa, Limpiando (Seiso), Estandarizando (Seiketsu) y manteniendo Disciplina (Shitsuke).' },
        { id: 'b', text: 'Acumulando chatarra por si algún día sirve.' },
        { id: 'c', text: 'Pintando las paredes sin etiquetar ubicaciones.' },
        { id: 'd', text: 'Haciendo limpieza solo una vez al año antes de auditoría.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las 5S transforman la bodega en un entorno visual donde cualquier desviación o faltante salta a la vista al instante.',
      competencyStandard: 'Metodología 5S en Almacenes y Bodegas.'
    },
    {
      scenario: 'La empresa decide migrar de tarjetas Kardex en cartulina a un sistema digital WMS (Warehouse Management System) integrado al ERP.',
      question: '¿Qué transformación cualitativa logra la organización en su operación diaria?',
      options: [
        { id: 'a', text: 'Visibilidad de stock en tiempo real por ubicación exacta (pasillo-rack-nivel), trazabilidad por lote/serial y eliminación de errores de transcripción.' },
        { id: 'b', text: 'Desaparece la necesidad de verificar físicamente mercancía averiada.' },
        { id: 'c', text: 'Se duplican los tiempos de digitación manual.' },
        { id: 'd', text: 'Impide despachar con código de barras.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un WMS dirige ubicaciones, rutas de picking y actualiza el Kardex en línea en cada escaneo.',
      competencyStandard: 'Sistemas de Gestión de Almacenes (WMS).'
    }
  ],
  Convergente: [
    {
      scenario: 'Un Kardex manejado bajo el método Promedio Ponderado inicia el mes con 100 unidades a $2.000 c/u ($200.000). El día 5 ingresan 100 unidades compradas a $2.600 c/u ($260.000). El día 10 salen 80 unidades.',
      question: '¿Cuál es el costo unitario promedio y el costo total de la salida de las 80 unidades?',
      options: [
        { id: 'a', text: 'Costo unitario = $2.300 (($200.000 + $260.000) / 200 und); Costo de la salida = $184.000 (80 × $2.300).' },
        { id: 'b', text: 'Costo unitario = $2.600; Costo salida = $208.000.' },
        { id: 'c', text: 'Costo unitario = $2.000; Costo salida = $160.000.' },
        { id: 'd', text: 'Costo unitario = $4.600; Costo salida = $368.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'El promedio ponderado recalcula el costo unitario tras cada compra: $460.000 / 200 = $2.300/und; salida 80 × $2.300 = $184.000.',
      competencyStandard: 'Valuación de Kardex: Promedio Ponderado.'
    },
    {
      scenario: 'Con los mismos datos anteriores (100 und a $2.000 luego 100 und a $2.600, salen 80 unidades), pero aplicando el método PEPS / FIFO (Primeras en Entrar, Primeras en Salir):',
      question: '¿Cuál es el valor del inventario final de las 120 unidades restantes?',
      options: [
        { id: 'a', text: '$300.000 (quedan 20 unidades de $2.000 = $40.000 más 100 unidades de $2.600 = $260.000).' },
        { id: 'b', text: '$240.000 (todas a $2.000).' },
        { id: 'c', text: '$276.000.' },
        { id: 'd', text: '$312.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Bajo PEPS, las 80 unidades vendidas salen del lote más antiguo ($2.000), quedando 20 de $2.000 y 100 de $2.600 = $300.000.',
      competencyStandard: 'Valuación de Kardex: PEPS / FIFO.'
    },
    {
      scenario: 'Una estiba estándar europea/americana soporta 10 cajas por tendido (cama) y permite apilar máximo 5 tendidos de altura por resistencia del cartón. Cada caja contiene 24 frascos.',
      question: '¿Cuántos frascos caben en una estiba completa respetando la ficha técnica?',
      options: [
        { id: 'a', text: '1.200 frascos (10 cajas × 5 niveles = 50 cajas × 24 frascos).' },
        { id: 'b', text: '240 frascos.' },
        { id: 'c', text: '150 frascos.' },
        { id: 'd', text: '2.400 frascos.' }
      ],
      correctOptionId: 'a',
      explanation: '50 cajas por estiba × 24 unidades/caja = 1.200 frascos sin exceder el factor de estiba máximo.',
      competencyStandard: 'Cálculo de Capacidad de Estiba y Almacenamiento.'
    },
    {
      scenario: 'Una bodega tiene 1.000 m² construidos totales, pero pasillos, muelles y oficinas ocupan 350 m², dejando 650 m² efectivos de estantería, con altura útil para almacenamiento de 4 metros.',
      question: '¿Cuál es el volumen útil disponible para almacenar (m³) y el porcentaje de aprovechamiento de área en piso?',
      options: [
        { id: 'a', text: '2.600 m³ útiles (650 m² × 4 m) y 65% de aprovechamiento de superficie en piso.' },
        { id: 'b', text: '4.000 m³ útiles y 100%.' },
        { id: 'c', text: '1.400 m³ útiles y 35%.' },
        { id: 'd', text: '650 m³ útiles y 40%.' }
      ],
      correctOptionId: 'a',
      explanation: 'El aprovechamiento cúbico multiplica área neta de almacenamiento (650 m²) por altura libre apilable (4 m) = 2.600 m³.',
      competencyStandard: 'Cubicaje y Aprovechamiento de Bodega.'
    },
    {
      scenario: 'Un equipo electrónico delicado debe conservarse entre 18°C y 22°C y humedad relativa máxima de 55%. Al revisar el termo-higrómetro registra 28°C y 78% HR.',
      question: '¿Cuál es la acción técnica cuantitativa inmediata?',
      options: [
        { id: 'a', text: 'Activar climatización/deshumidificador para retornar a ≤22°C y ≤55% HR, registrar desviación en bitácora ambiental e inspeccionar lotes expuestos.' },
        { id: 'b', text: 'Apagar el termo-higrómetro para no ver la alarma.' },
        { id: 'c', text: 'Abrir ventanas bajo la lluvia.' },
        { id: 'd', text: 'Cambiar la ficha técnica a mano.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las condiciones ambientales fuera de rango aceleran corrosión o deterioro; deben controlarse y documentarse.',
      competencyStandard: 'Control de Condiciones Ambientales en Almacén.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Bajo la Norma Internacional de Información Financiera NIC 2 (Inventarios) vigente en Colombia:',
      question: '¿Qué métodos de cálculo del costo de inventarios están permitidos y cuál está explícitamente prohibido?',
      options: [
        { id: 'a', text: 'Están permitidos Identificación Específica, PEPS (FIFO) y Costo Promedio Ponderado; está prohibido el método UEPS (LIFO).' },
        { id: 'b', text: 'El único permitido es UEPS (LIFO).' },
        { id: 'c', text: 'Solo se permite valuación por precio de venta futuro sin costo.' },
        { id: 'd', text: 'Cualquier método aleatorio mensual.' }
      ],
      correctOptionId: 'a',
      explanation: 'La NIC 2 prohíbe UEPS (LIFO) porque subvalúa el inventario final en balance frente a precios corrientes.',
      competencyStandard: 'Normativa Contable de Inventarios (NIC 2).'
    },
    {
      scenario: 'En gestión logística de almacenes se distinguen tres flujos operativos de rotación: FIFO, FEFO y LIFO.',
      question: '¿Cuál definición teórica caracteriza con precisión cada sigla?',
      options: [
        { id: 'a', text: 'FIFO (First In, First Out: primero en entrar, primero en salir), FEFO (First Expired, First Out: primero en vencer, primero en salir), LIFO (Last In, First Out: último en entrar, primero en salir).' },
        { id: 'b', text: 'FEFO aplica únicamente a tornillos de acero inoxidable.' },
        { id: 'c', text: 'FIFO significa almacenar sin registro.' },
        { id: 'd', text: 'LIFO significa destruir lo más antiguo.' }
      ],
      correctOptionId: 'a',
      explanation: 'FIFO aplica a bienes generales/tecnología sujetos a obsolescencia; FEFO a perecederos/fármacos; LIFO solo físicamente en graneles apilados no perecederos.',
      competencyStandard: 'Conceptos de Rotación FIFO, FEFO y LIFO.'
    },
    {
      scenario: 'Dentro de los tipos de almacén según función logística destaca el modelo "Cross-Docking" (Cruce de Andén).',
      question: '¿En qué consiste conceptualmente la operación Cross-Docking?',
      options: [
        { id: 'a', text: 'Recibir mercancía de proveedores, consolidarla/clasificarla por destino casi de inmediato y despacharla sin pasar por almacenamiento prolongado en estantería.' },
        { id: 'b', text: 'Guardar mercancía durante mínimo dos años antes de venderla.' },
        { id: 'c', text: 'Almacenar únicamente residuos peligrosos.' },
        { id: 'd', text: 'Vender sin factura ni remisión.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Cross-Docking reduce costos de bodegaje, manipulación y tiempos de entrega en cadenas de alto flujo.',
      competencyStandard: 'Modelos Logísticos: Cross-Docking.'
    },
    {
      scenario: 'El Kardex es el registro auxiliar fundamental del control de existencias.',
      question: '¿Qué información mínima estructural integra un Kardex técnico completo?',
      options: [
        { id: 'a', text: 'Identificación del artículo (SKU, unidad, ubicación, stock mín/máx), fecha, concepto/documento soporte, y columnas de Entradas, Salidas y Saldos en unidades y valores ($).' },
        { id: 'b', text: 'Únicamente el nombre del proveedor sin saldos.' },
        { id: 'c', text: 'Solo valores en dinero sin cantidades físicas.' },
        { id: 'd', text: 'El salario de los bodegueros.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Kardex vincula movimiento físico y valuación financiera asegurando conciliación permanente con contabilidad.',
      competencyStandard: 'Estructura Técnica del Kardex.'
    },
    {
      scenario: 'La norma técnica de almacenamiento exige respetar el concepto de "Zona de Cuarentena" en bodegas.',
      question: '¿Qué propósito cumple esta área física o lógica restringida?',
      options: [
        { id: 'a', text: 'Aislar temporalmente lotes recién recibidos pendientes de inspección de calidad, devoluciones o productos no conformes para impedir su despacho accidental.' },
        { id: 'b', text: 'Exhibir los productos más vendidos al público.' },
        { id: 'c', text: 'Almacenar cafetería y alimentación del personal.' },
        { id: 'd', text: 'Dejar las herramientas personales del vigilante.' }
      ],
      correctOptionId: 'a',
      explanation: 'La zona de cuarentena materializa el requisito ISO 9001 Numeral 8.7 de control de salidas no conformes.',
      competencyStandard: 'Control de Material No Conforme en Almacén.'
    }
  ]
});

const rap3Diff = makeQuestions('c04_r3', {
  Acomodador: [
    {
      scenario: 'El conteo físico anual obligó a cerrar la bodega tres días y reveló faltantes acumulados de hace diez meses sin saber quién ni cuándo los generó.',
      question: '¿Qué práctica operativa de control debe implementarse de inmediato para evitar cierres y detectar diferencias a tiempo?',
      options: [
        { id: 'a', text: 'Implementar Conteos Cíclicos diarios o semanales priorizando primero los artículos Clase A (mayor valor/rotación) sin paralizar la operación.' },
        { id: 'b', text: 'Dejar de contar el inventario para ahorrar trabajo.' },
        { id: 'c', text: 'Hacer conteo cada cinco años.' },
        { id: 'd', text: 'Ajustar el sistema a la fuerza sin investigar causas.' }
      ],
      correctOptionId: 'a',
      explanation: 'El conteo cíclico continuo mantiene la exactitud del registro (ERI) por encima del 98% e identifica fallas tempranas.',
      competencyStandard: 'Implementación de Conteos Cíclicos.'
    },
    {
      scenario: 'Al realizar un inventario físico en almacén de papelería, encuentra que el sistema marca 120 resmas pero en estantería hay 108 (diferencia de 12 resmas).',
      question: '¿Cuál es el paso correcto antes de ejecutar cualquier ajuste contable en el ERP?',
      options: [
        { id: 'a', text: 'Re-contar físicamente, revisar ubicaciones alternas, verificar despachos pendientes de registrar o cruces de código similar y documentar la causa en acta de conciliación.' },
        { id: 'b', text: 'Correr a comprar 12 resmas con dinero propio para ocultarlo.' },
        { id: 'c', text: 'Modificar el saldo del sistema borrando el historial sin autorización.' },
        { id: 'd', text: 'Anotar 120 en la planilla de conteo para que coincida.' }
      ],
      correctOptionId: 'a',
      explanation: 'Todo descuadre exige trazabilidad de causa raíz (error de registro, ubicación errónea o merma) y aprobación formal de ajuste.',
      competencyStandard: 'Conciliación de Inventario Físico vs. Teórico.'
    },
    {
      scenario: 'En una distribuidora, los mismos 15 artículos de altísimo valor representan el 78% del dinero invertido en bodega, pero sufren constantes quiebres de stock.',
      question: '¿Qué acción de control inmediato aplica bajo enfoque ABC?',
      options: [
        { id: 'a', text: 'Clasificarlos como Clase A con revisión continua de inventario, conteo cíclico mensual/quincenal, stock de seguridad calculado y seguimiento estrecho a proveedores.' },
        { id: 'b', text: 'Dedicar todo el tiempo a contar tornillos de $50 (Clase C).' },
        { id: 'c', text: 'Pedirlos una vez al año sin control.' },
        { id: 'd', text: 'Eliminar el stock de seguridad de la Clase A.' }
      ],
      correctOptionId: 'a',
      explanation: 'La gestión ABC concentra control riguroso donde se concentra el impacto económico y operativo.',
      competencyStandard: 'Gestión Diferenciada de Inventarios ABC.'
    },
    {
      scenario: 'Una bodega tiene $450 millones inmovilizados en repuestos que no han tenido ni un solo movimiento en 24 meses.',
      question: '¿Qué plan de acción práctica libera capital de trabajo y espacio de bodega?',
      options: [
        { id: 'a', text: 'Clasificar el inventario obsoleto o de lenta rotación (Baja Rotación), negociar devolución con proveedor, liquidación/remate, uso interno alterno o baja técnica fiscalmente soportada.' },
        { id: 'b', text: 'Comprar más unidades iguales para bajar el promedio.' },
        { id: 'c', text: 'Esconderlos en el techo.' },
        { id: 'd', text: 'Botarlos a la basura sin acta ni baja contable.' }
      ],
      correctOptionId: 'a',
      explanation: 'Depurar inventario muerto libera flujo de caja, reduce costos de mantenimiento y recupera metros cúbicos útiles.',
      competencyStandard: 'Control de Baja Rotación y Obsolescencia.'
    },
    {
      scenario: 'Durante una auditoría sorpresa se detectan "existencias negativas" en el sistema (-18 unidades) de un material.',
      question: '¿Qué falla de proceso refleja inmediatamente ese saldo negativo imposible físicamente?',
      options: [
        { id: 'a', text: 'Se registran o despachan salidas antes de ingresar formalmente las compras en el sistema o se digitaron códigos SKU equivocados.' },
        { id: 'b', text: 'El almacén produjo mercancía de la nada.' },
        { id: 'c', text: 'El sistema funciona con exactitud del 100%.' },
        { id: 'd', text: 'El inventario creció un 18%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los saldos negativos delatan desfase documental entre recepción física y digitación en ERP o errores de referencia.',
      competencyStandard: 'Control de Exactitud de Registros de Inventario.'
    }
  ],
  Divergente: [
    {
      scenario: 'El gerente financiero exige reducir el inventario al mínimo posible para ahorrar capital; el gerente comercial exige inventario altísimo para no perder ni una sola venta.',
      question: '¿Cómo equilibrar ambas tensiones organizacionales de manera técnica?',
      options: [
        { id: 'a', text: 'Establecer políticas diferenciadas por segmentación ABC-XYZ (niveles de servicio altos en A y stock ajustado en C, usando EOQ y pronósticos colaborativos S&OP).' },
        { id: 'b', text: 'Dejar cero inventario de todo para complacer solo a Finanzas.' },
        { id: 'c', text: 'Llenar tres bodegas alquiladas sin límite para complacer solo a Ventas.' },
        { id: 'd', text: 'Dejar de vender los productos rentables.' }
      ],
      correctOptionId: 'a',
      explanation: 'La planeación integrada (S&OP) y la segmentación ABC-XYZ balancean nivel de servicio al cliente con costo de capital.',
      competencyStandard: 'Equilibrio Nivel de Servicio vs. Costo de Inventario.'
    },
    {
      scenario: 'Al analizar mermas en una empresa comercializadora, descubren que el 60% corresponde a roturas en manipulación interna y el 40% a errores de facturación/conteo (merma administrativa).',
      question: '¿Por qué es útil clasificar las mermas en conocidas/operativas vs. desconocidas/administrativas?',
      options: [
        { id: 'a', text: 'Porque permite atacar causas distintas: capacitación/embalaje en manipulación física versus controles de caja, códigos y auditoría en registro.' },
        { id: 'b', text: 'Porque todas las mermas se solucionan instalando únicamente cámaras.' },
        { id: 'c', text: 'Para cobrarle todas las roturas aleatoriamente a vigilancia.' },
        { id: 'd', text: 'Para justificar no hacer inventarios.' }
      ],
      correctOptionId: 'a',
      explanation: 'Tipificar mermas evita soluciones genéricas y permite acciones preventivas específicas según causa raíz.',
      competencyStandard: 'Análisis y Reducción de Mermas.'
    },
    {
      scenario: 'En un taller de mantenimiento, aunque algunos repuestos valen poco dinero (Clase C por costo), su ausencia detiene toda la línea de producción durante semanas.',
      question: '¿Qué criterio complementario al ABC por valor conviene aplicar en estos ítems críticos?',
      options: [
        { id: 'a', text: 'Clasificación VED (Vital, Esencial, Deseable) cruzada con ABC, asegurando stock de seguridad alto en repuestos Vitales aunque sean económicos.' },
        { id: 'b', text: 'Eliminar el repuesto del almacén por ser barato.' },
        { id: 'c', text: 'Comprar diez máquinas nuevas cada mes.' },
        { id: 'd', text: 'Ignorar el tiempo de parada de planta.' }
      ],
      correctOptionId: 'a',
      explanation: 'La matriz ABC-VED combina impacto económico de consumo con criticidad operativa de parada.',
      competencyStandard: 'Clasificación de Inventarios ABC y VED.'
    },
    {
      scenario: 'Cuando se compara el modelo Just-in-Time (Justo a Tiempo) frente al modelo tradicional con altos stocks de reserva:',
      question: '¿Qué condición previa indispensable exige Just-in-Time para no colapsar ante imprevistos?',
      options: [
        { id: 'a', text: 'Proveedores altamente confiables y cercanos, calidad cero defectos en origen, transporte puntual y visibilidad de demanda compartida.' },
        { id: 'b', text: 'Proveedores informales con entregas tardías.' },
        { id: 'c', text: 'Ausencia total de comunicación con compras.' },
        { id: 'd', text: 'Aumento de defectos en planta.' }
      ],
      correctOptionId: 'a',
      explanation: 'JIT elimina el colchón de inventario, por lo que exige estabilidad de procesos y cadena de suministro sincronizada.',
      competencyStandard: 'Filosofía Just-in-Time vs. Stock de Seguridad.'
    },
    {
      scenario: 'Un equipo de almacén diseña un protocolo "ciego" para el conteo físico anual.',
      question: '¿En qué consiste el "conteo ciego" y por qué mejora la confiabilidad del inventario?',
      options: [
        { id: 'a', text: 'El contador recibe el listado de ubicaciones y SKU sin ver la cantidad teórica del sistema, evitando el sesgo psicológico de "forzar" el número que espera encontrar.' },
        { id: 'b', text: 'Contar con la luz apagada.' },
        { id: 'c', text: 'Copiar los saldos de la pantalla sin ir a la estantería.' },
        { id: 'd', text: 'Contar sin anotar nada.' }
      ],
      correctOptionId: 'a',
      explanation: 'El conteo ciego garantiza verificación física genuina e independiente del registro contable.',
      competencyStandard: 'Procedimiento de Toma Física (Conteo Ciego).'
    }
  ],
  Convergente: [
    {
      scenario: 'Una empresa tiene una Demanda anual D = 2.400 unidades, un Costo por emitir cada orden S = $50.000 y un Costo anual de mantener una unidad en inventario H = $1.200.',
      question: 'Aplicando la fórmula de Cantidad Económica de Pedido EOQ = √((2 × D × S) / H), ¿cuál es el lote óptimo de compra?',
      options: [
        { id: 'a', text: '447 unidades por pedido (√((2 × 2.400 × 50.000) / 1.200) = √200.000 ≈ 447,2).' },
        { id: 'b', text: 'Exactamente 2.400 unidades.' },
        { id: 'c', text: '12 unidades.' },
        { id: 'd', text: '50.000 unidades.' }
      ],
      correctOptionId: 'a',
      explanation: '2×D×S = 2×2.400×50.000 = 240.000.000; dividido entre H=1.200 da 200.000; √200.000 ≈ 447 unidades por orden (equilibra costo de pedir y mantener).',
      competencyStandard: 'Cálculo del Lote Económico de Compra (EOQ).'
    },
    {
      scenario: 'Durante un mes se auditaron 500 referencias (SKU) en bodega; 475 coincidieron exactamente entre físico y sistema (dentro de tolerancia 0).',
      question: '¿Cuál es el indicador de Exactitud de Registro de Inventario (ERI / IRA)?',
      options: [
        { id: 'a', text: '95% (475 / 500 × 100).' },
        { id: 'b', text: '5%.' },
        { id: 'c', text: '105%.' },
        { id: 'd', text: '47.5%.' }
      ],
      correctOptionId: 'a',
      explanation: 'ERI = (Ítems exactos / Ítems contados) × 100 = 475 / 500 = 95%.',
      competencyStandard: 'Indicador de Exactitud de Inventario (ERI).'
    },
    {
      scenario: 'Una compañía tuvo un Costo de Ventas Anual de $600.000.000 y mantuvo un Inventario Promedio de $100.000.000.',
      question: '¿Cuál es la Rotación de Inventario anual y cuántos días promedio de inventario (DOI) representa (base 360 días)?',
      options: [
        { id: 'a', text: 'Rotación = 6 veces al año (600M / 100M); Días de inventario = 60 días (360 / 6).' },
        { id: 'b', text: 'Rotación = 0.16 veces; Días = 6 días.' },
        { id: 'c', text: 'Rotación = 12 veces; Días = 30 días.' },
        { id: 'd', text: 'Rotación = 60 veces; Días = 6 días.' }
      ],
      correctOptionId: 'a',
      explanation: 'Rotación = Costo Ventas / Inventario Promedio = 6 veces/año; Cobertura = 360 / 6 = 60 días.',
      competencyStandard: 'Rotación y Días de Cobertura de Inventario.'
    },
    {
      scenario: 'En un catálogo de 10 artículos con consumo anual valorizado total de $100.000.000, dos artículos suman $79.000.000 (79%), tres suman $16.000.000 (16%) y cinco suman $5.000.000 (5%).',
      question: '¿Cómo se clasifican estos grupos bajo la regla clásica ABC (Pareto)?',
      options: [
        { id: 'a', text: 'Los 2 primeros son Clase A (79% del valor), los 3 siguientes Clase B (16%) y los 5 restantes Clase C (5%).' },
        { id: 'b', text: 'Los 5 últimos son Clase A.' },
        { id: 'c', text: 'Todos son Clase B por promedio.' },
        { id: 'd', text: 'Los 2 primeros son Clase C.' }
      ],
      correctOptionId: 'a',
      explanation: 'ABC ordena por valor de uso anual (Precio × Consumo): pocos ítems (~20%) explican ~80% del valor (Clase A).',
      competencyStandard: 'Clasificación Cuantitativa ABC.'
    },
    {
      scenario: 'Un artículo tiene inventario inicial de $80.000.000, sufrió mermas registradas de $2.400.000 en el periodo y sus ventas totales fueron $120.000.000.',
      question: '¿Qué porcentaje representa la merma sobre las ventas del periodo?',
      options: [
        { id: 'a', text: '2.0% ($2.400.000 / $120.000.000 × 100).' },
        { id: 'b', text: '3.0%.' },
        { id: 'c', text: '20.0%.' },
        { id: 'd', text: '0.2%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Índice de merma sobre ventas = (2.4M / 120M) × 100 = 2.0%, cifra crítica que exige plan de control.',
      competencyStandard: 'Cálculo del Indicador de Merma.'
    }
  ],
  Asimilador: [
    {
      scenario: 'El modelo EOQ (Cantidad Económica de Pedido) de Harris-Wilson busca minimizar los costos totales de gestión de inventario.',
      question: '¿Qué dos curvas de costos antagónicas equilibra matemáticamente el punto EOQ?',
      options: [
        { id: 'a', text: 'El Costo anual de Ordenar/Pedir (que baja al pedir lotes grandes menos veces) y el Costo anual de Mantener/Almacenar (que sube al guardar lotes grandes).' },
        { id: 'b', text: 'El salario del gerente y el impuesto predial.' },
        { id: 'c', text: 'El precio de venta y la publicidad.' },
        { id: 'd', text: 'El costo de empaque y la nómina comercial.' }
      ],
      correctOptionId: 'a',
      explanation: 'En el lote óptimo EOQ, el costo anual de ordenar se iguala al costo anual de mantener, minimizando su suma.',
      competencyStandard: 'Teoría de Costos de Inventario (Modelo EOQ).'
    },
    {
      scenario: 'En gestión de inventarios, el Stock de Seguridad cumple una función probabilística específica.',
      question: '¿Para qué existen teóricamente las existencias de seguridad y de qué variables dependen?',
      options: [
        { id: 'a', text: 'Amortiguan la incertidumbre ante picos inesperados de demanda y retrasos en el Lead Time del proveedor; dependen de la variabilidad (σ) de ambos y del nivel de servicio deseado (Z).' },
        { id: 'b', text: 'Para aumentar la obsolescencia intencionalmente.' },
        { id: 'c', text: 'Reemplazan por completo la compra regular.' },
        { id: 'd', text: 'Se fijan arbitrariamente siempre en 1.000 unidades.' }
      ],
      correctOptionId: 'a',
      explanation: 'Sin variabilidad en demanda ni en entregas, el stock de seguridad podría ser cero; a mayor variabilidad y nivel de servicio, mayor colchón.',
      competencyStandard: 'Fundamentos del Stock de Seguridad.'
    },
    {
      scenario: 'La clasificación ABC de inventarios se fundamenta en el Principio de Pareto (80/20) aplicado al Valor de Uso Anual.',
      question: '¿Cómo se calcula el criterio estándar de ordenamiento antes de asignar A, B o C?',
      options: [
        { id: 'a', text: 'Multiplicar el consumo anual en unidades de cada ítem por su costo unitario, ordenar de mayor a menor valor total y calcular el porcentaje acumulado.' },
        { id: 'b', text: 'Ordenar alfabéticamente por nombre del material.' },
        { id: 'c', text: 'Ordenar por peso en kilogramos únicamente.' },
        { id: 'd', text: 'Ordenar por fecha de creación del código.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un ítem barato con altísimo consumo anual puede tener mayor impacto financiero total que uno caro que casi no rota.',
      competencyStandard: 'Metodología de Segmentación ABC.'
    },
    {
      scenario: 'Entre los sistemas de revisión de inventarios destacan el Modelo de Revisión Continua (Q, R) y el Modelo de Revisión Periódica (P, T).',
      question: '¿Qué diferencia conceptual distingue ambos sistemas?',
      options: [
        { id: 'a', text: 'En Revisión Continua (Q, R) se vigila el saldo tras cada transacción y se pide cantidad fija Q al bajar del punto R; en Revisión Periódica (P, T) se revisa cada intervalo fijo P y se pide lo variable necesario para completar nivel objetivo T.' },
        { id: 'b', text: 'Ambos piden exactamente la misma cantidad todos los lunes.' },
        { id: 'c', text: 'La revisión continua no usa punto de reorden.' },
        { id: 'd', text: 'La revisión periódica prohíbe contar existencias.' }
      ],
      correctOptionId: 'a',
      explanation: 'Q fijo / tiempo variable (Continua) vs. Tiempo fijo / cantidad variable (Periódica) se eligen según criticidad y tecnología.',
      competencyStandard: 'Modelos de Revisión Continua vs. Periódica.'
    },
    {
      scenario: 'En contabilidad y control de almacén existen dos sistemas de registro: Inventario Permanente y Inventario Periódico.',
      question: '¿Por qué el sistema Permanente es indispensable para la gestión empresarial moderna?',
      options: [
        { id: 'a', text: 'Porque actualiza en tiempo real las existencias y el costo de ventas en cada entrada y salida vía Kardex, permitiendo control continuo y cálculo de mermas.' },
        { id: 'b', text: 'Porque solo permite saber cuánto inventario hay una vez al año.' },
        { id: 'c', text: 'Porque elimina el uso de facturas.' },
        { id: 'd', text: 'Porque no requiere conteos físicos de validación.' }
      ],
      correctOptionId: 'a',
      explanation: 'El inventario permanente provee información continua de saldos y costos, complementado con conteos cíclicos de auditoría.',
      competencyStandard: 'Sistema de Inventario Permanente vs. Periódico.'
    }
  ]
});

const rap4Diff = makeQuestions('c04_r4', {
  Acomodador: [
    {
      scenario: 'A las 8:00 a.m. deben despacharse 14 entregas urbanas a distintos clientes de la ciudad con dos vehículos propios, pero algunos puntos tienen ventana horaria restrictiva antes de las 10:00 a.m.',
      question: '¿Cómo planear de inmediato la distribución para cumplir a todos sin sobrecostos?',
      options: [
        { id: 'a', text: 'Zonificar geográficamente las entregas, priorizar en ruta las ventanas horarias tempranas, respetar capacidad de peso/volumen y cargar en orden inverso a la entrega (LIFO de cargue).' },
        { id: 'b', text: 'Cargar primero lo que se entrega primero dejándolo al fondo del furgón.' },
        { id: 'c', text: 'Enviar ambos vehículos al mismo barrio cruzando rutas opuestas.' },
        { id: 'd', text: 'Salir sin planilla de ruta ni dirección confirmada.' }
      ],
      correctOptionId: 'a',
      explanation: 'El cargue inverso (última parada al fondo, primera junto a puerta) junto con ruteo por zonas y ventanas horarias optimiza tiempos.',
      competencyStandard: 'Programación de Rutas y Cargue de Vehículos.'
    },
    {
      scenario: 'Un cliente interno solicita en ventanilla cinco cajas de dotación de EPP sin orden de pedido ni aprobación del jefe de área.',
      question: '¿Cómo procede el auxiliar de distribución interna?',
      options: [
        { id: 'a', text: 'Solicitar registro de requisición/solicitud autorizada en el sistema antes de alistar y entregar con acta firmada.' },
        { id: 'b', text: 'Entregarlas de palabra confiando en devolver después.' },
        { id: 'c', text: 'Prestar equipos propios.' },
        { id: 'd', text: 'Negarse groseramente sin explicar el conducto regular.' }
      ],
      correctOptionId: 'a',
      explanation: 'La distribución interna controlada requiere solicitud autorizada para imputar costos al centro de costos correcto.',
      competencyStandard: 'Despacho y Distribución Interna por Centros de Costo.'
    },
    {
      scenario: 'Durante un despacho a otra ciudad, la transportadora devuelve una caja por embalaje insuficiente que se rasgó en transbordo.',
      question: '¿Qué medida inmediata corrige el incidente y previene recurrencia?',
      options: [
        { id: 'a', text: 'Documentar el daño, reponer urgente al cliente con embalaje reforzado (cartón doble pared, esquineros, zuncho y rótulo de manipulación) y ajustar estándar de empaque.' },
        { id: 'b', text: 'Reenviar la misma caja rota pegada con cinta simple.' },
        { id: 'c', text: 'Cobrarle el empaque dañado al cliente.' },
        { id: 'd', text: 'Dejar de despachar a esa ciudad.' }
      ],
      correctOptionId: 'a',
      explanation: 'El embalaje debe resistir vibración, compresión de apilamiento y humedad propias del modo de transporte.',
      competencyStandard: 'Empaque, Embalaje y Protección de Carga.'
    },
    {
      scenario: 'Cinco clientes devuelven productos defectuosos bajo garantía comercial (logística inversa).',
      question: '¿Qué flujo operativo inmediato ordena estas devoluciones sin contaminar el inventario bueno?',
      options: [
        { id: 'a', text: 'Generar autorización de devolución (RMA), recibir en zona exclusiva de logística inversa, inspeccionar/clasificar (reacondicionar, reclamar a proveedor o disponer) y emitir nota crédito cuando aplique.' },
        { id: 'b', text: 'Mezclar los productos defectuosos directamente con la mercancía nueva para reventa.' },
        { id: 'c', text: 'Rechazar cualquier devolución aunque tenga garantía.' },
        { id: 'd', text: 'Acumular devoluciones sin registro en patio exterior.' }
      ],
      correctOptionId: 'a',
      explanation: 'La logística inversa ordenada recupera valor residual, alimenta calidad y mantiene íntegro el stock vendible.',
      competencyStandard: 'Operación de Logística Inversa y Devoluciones.'
    },
    {
      scenario: 'Al despachar equipos médicos o de cómputo de alto valor hacia sucursales:',
      question: '¿Qué documentos e información son obligatorios en el despacho?',
      options: [
        { id: 'a', text: 'Guía/Remisión valorizada con listado de seriales, acta de entrega, ficha de manejo/rotulado frágil y seguro de carga vigente.' },
        { id: 'b', text: 'Únicamente un mensaje de voz por chat.' },
        { id: 'c', text: 'Solo una bolsa negra sin etiqueta de destinatario.' },
        { id: 'd', text: 'No enviar ningún soporte para ahorrar papel.' }
      ],
      correctOptionId: 'a',
      explanation: 'Trazabilidad de seriales, remisión y cobertura de riesgo blindan el tránsito frente a pérdidas o siniestros.',
      competencyStandard: 'Documentación de Despacho y Transporte.'
    }
  ],
  Divergente: [
    {
      scenario: 'Una empresa evalúa cambiar su distribución directa punto a punto hacia todos los minoristas por un esquema con Centros de Consolidación regional.',
      question: '¿Qué ventaja estratégica ofrece consolidar carga frente a envíos pequeños fragmentados?',
      options: [
        { id: 'a', text: 'Maximiza ocupación vehicular (reduce fletes por unidad entregada y emisiones CO₂) y ordena entregas consolidadas en ventana única.' },
        { id: 'b', text: 'Duplica los kilómetros recorridos vacíos.' },
        { id: 'c', text: 'Aumenta necesariamente los costos de transporte por caja.' },
        { id: 'd', text: 'Impide usar vehículos grandes en tramos troncales.' }
      ],
      correctOptionId: 'a',
      explanation: 'La consolidación de carga optimiza economía de escala en transporte troncal y eficiencia ambiental.',
      competencyStandard: 'Redes de Distribución y Consolidación de Carga.'
    },
    {
      scenario: 'En programas de distribución interna de equipos y suministros a oficinas remotas o teletrabajadores:',
      question: '¿Cómo diseñar un proceso de asignación centrado en ergonomía, seguridad y control patrimonial?',
      options: [
        { id: 'a', text: 'Incluir kit estándar verificado, guía de instalación segura/ergonómica, acta digital de custodia de activos fijos y canal ágil de soporte o reemplazo.' },
        { id: 'b', text: 'Enviar equipos usados sin revisar ni registrar quién los tiene.' },
        { id: 'c', text: 'Dejar que cada empleado transporte equipos costosos en transporte público sin protección.' },
        { id: 'd', text: 'Omitir soporte técnico tras la entrega.' }
      ],
      correctOptionId: 'a',
      explanation: 'Combinar control de activos (custodia) con experiencia de usuario y seguridad garantiza continuidad laboral.',
      competencyStandard: 'Distribución de Equipos y Custodia de Activos.'
    },
    {
      scenario: 'Una compañía recibe empaques de cartón, estibas de madera y tambores plásticos reutilizables tras distribuir sus productos.',
      question: '¿Cómo integra la Logística Inversa y Economía Circular valor económico y ambiental?',
      options: [
        { id: 'a', text: 'Implementando recolección en ruta de retorno para reparar/reutilizar estibas y envases retornables, y canalizando cartón limpio a reciclaje certificado.' },
        { id: 'b', text: 'Quemando las estibas en terreno abierto.' },
        { id: 'c', text: 'Comprando estibas nuevas desechables en cada viaje aunque el camión regrese vacío.' },
        { id: 'd', text: 'Pagando relleno sanitario por material aprovechable.' }
      ],
      correctOptionId: 'a',
      explanation: 'Aprovechar viajes de retorno (backhaul) reduce costos de empaque y huella ambiental de la operación.',
      competencyStandard: 'Logística Inversa y Economía Circular.'
    },
    {
      scenario: 'Al seleccionar entre flota propia dedicada o tercerización logística (Operador 3PL) para picos estacionales de reparto:',
      question: '¿Qué análisis estratégico orienta la decisión equilibrada?',
      options: [
        { id: 'a', text: 'Mantener flota propia para la demanda base estable y contratar operadores 3PL flexibles para picos estacionales o zonas lejanas, convirtiendo costo fijo en variable.' },
        { id: 'b', text: 'Comprar veinte camiones propios que quedan parqueados 10 meses del año.' },
        { id: 'c', text: 'No tener indicadores de nivel de servicio con el operador externo.' },
        { id: 'd', text: 'Prohibir alianzas logísticas.' }
      ],
      correctOptionId: 'a',
      explanation: 'Combinar flota base con 3PL optimiza utilización de activos y flexibilidad ante variaciones de demanda.',
      competencyStandard: 'Flota Propia vs. Tercerización Logística (3PL).'
    },
    {
      scenario: 'El departamento de Servicio al Cliente reporta que varios clientes reciben pedidos completos pero con actitud descortés del conductor y cajas maltratadas.',
      question: '¿Por qué la "Última Milla" es crítica para la percepción de marca empresarial?',
      options: [
        { id: 'a', text: 'Porque el momento de la entrega es con frecuencia el único contacto físico humano de la marca con el cliente; un fallo allí arruina todo el esfuerzo previo de ventas y bodega.' },
        { id: 'b', text: 'Porque el transporte no tiene ninguna relación con la satisfacción del cliente.' },
        { id: 'c', text: 'Porque el cliente nunca nota el estado del paquete.' },
        { id: 'd', text: 'Porque los conductores no representan la imagen organizacional.' }
      ],
      correctOptionId: 'a',
      explanation: 'Capacitar en protocolo de entrega y trazabilidad en tiempo real convierte la última milla en ventaja competitiva.',
      competencyStandard: 'Calidad en Distribución de Última Milla.'
    }
  ],
  Convergente: [
    {
      scenario: 'Un camión furgón tiene capacidad útil de carga de 4.000 kg y volumen útil de 20 m³. Se van a despachar 160 cajas, cada una de 20 kg y dimensiones 0.5m × 0.4m × 0.5m (0.10 m³/caja).',
      question: 'Calcule el peso total, el volumen total y el porcentaje de utilización en peso y volumen del camión.',
      options: [
        { id: 'a', text: 'Peso = 3.200 kg (80% de capacidad); Volumen = 16 m³ (80% de capacidad); el despacho cabe cumpliendo ambos límites.' },
        { id: 'b', text: 'Peso = 4.500 kg (excede capacidad) y Volumen = 8 m³.' },
        { id: 'c', text: 'Peso = 3.200 kg (50%) y Volumen = 25 m³ (excede capacidad).' },
        { id: 'd', text: 'Peso = 1.600 kg y Volumen = 32 m³.' }
      ],
      correctOptionId: 'a',
      explanation: '160×20kg = 3.200 kg (3200/4000 = 80%); 160×0.10m³ = 16 m³ (16/20 = 80%).',
      competencyStandard: 'Cálculo de Ocupación Vehicular (Peso y Volumen).'
    },
    {
      scenario: 'De 400 pedidos despachados en el mes: 380 se entregaron dentro de la fecha prometida, y de esos 380, 360 llegaron con cantidades y calidad 100% completas sin averías ni devoluciones.',
      question: '¿Cuál es el indicador integral de Entregas Perfectas (OTIF)?',
      options: [
        { id: 'a', text: '90% (360 pedidos perfectos a tiempo y completos / 400 despachados × 100).' },
        { id: 'b', text: '95%.' },
        { id: 'c', text: '94.7%.' },
        { id: 'd', text: '100%.' }
      ],
      correctOptionId: 'a',
      explanation: 'OTIF exige cumplimiento simultáneo de tiempo (On Time) y completitud/calidad (In Full): 360 / 400 = 90%.',
      competencyStandard: 'Cálculo del Indicador Logístico OTIF.'
    },
    {
      scenario: 'Un pedido de distribución requiere alistar 300 unidades en total; las ventas del mes fueron $200.000.000 y el costo total de transporte y distribución ascendió a $12.000.000.',
      question: '¿Cuál es el indicador de Costo de Transporte sobre Ventas?',
      options: [
        { id: 'a', text: '6.0% ($12.000.000 / $200.000.000 × 100).' },
        { id: 'b', text: '16.6%.' },
        { id: 'c', text: '0.6%.' },
        { id: 'd', text: '12.0%.' }
      ],
      correctOptionId: 'a',
      explanation: 'El costo logístico de transporte representa 6.0% de las ventas, métrica clave para controlar eficiencia distributiva.',
      competencyStandard: 'Indicadores de Costo de Transporte y Distribución.'
    },
    {
      scenario: 'Un centro de distribución recibió 250 pedidos solicitando 1.000 cajas en total, pero por quiebre de stock solo pudo despachar 920 cajas en el primer envío.',
      question: '¿Cuál es el Fill Rate (Tasa de Surtido por Unidades)?',
      options: [
        { id: 'a', text: '92% (920 unidades despachadas / 1.000 unidades solicitadas × 100).' },
        { id: 'b', text: '8%.' },
        { id: 'c', text: '98%.' },
        { id: 'd', text: '108.7%.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Fill Rate mide el porcentaje de unidades demandadas que logran surtirse inmediatamente desde el inventario disponible.',
      competencyStandard: 'Cálculo de Fill Rate en Distribución.'
    },
    {
      scenario: 'En planeación de ruta urbana, un vehículo recorre 120 km diarios en 8 horas operativas, consumiendo 4 galones de combustible a $16.000/galón.',
      question: '¿Cuál es el rendimiento de combustible (km/galón) y el costo de combustible por kilómetro recorrido?',
      options: [
        { id: 'a', text: '30 km/galón (120 / 4) y $533.33 por km ($64.000 / 120 km).' },
        { id: 'b', text: '15 km/galón y $1.000 por km.' },
        { id: 'c', text: '40 km/galón y $400 por km.' },
        { id: 'd', text: '480 km/galón y $16.000 por km.' }
      ],
      correctOptionId: 'a',
      explanation: 'Rendimiento = 120/4 = 30 km/gal; Costo total combustible = 4×$16.000 = $64.000 / 120 km = $533.33/km.',
      competencyStandard: 'Costeo Operativo de Transporte.'
    }
  ],
  Asimilador: [
    {
      scenario: 'En logística de empaque y distribución se distinguen tres niveles funcionales: Empaque Primario, Secundario y Terciario (Embalaje).',
      question: '¿Cuál clasificación teórica describe correctamente cada nivel?',
      options: [
        { id: 'a', text: 'Primario: en contacto directo con el producto (ej. frasco); Secundario: agrupa unidades para venta/exhibición (ej. caja de 12 frascos); Terciario/Embalaje: unifica y protege para transporte y estiba (ej. caja master palletizada con film).' },
        { id: 'b', text: 'Terciario es la etiqueta de precio únicamente.' },
        { id: 'c', text: 'Primario es siempre el contenedor marítimo.' },
        { id: 'd', text: 'No hay diferencia técnica entre empaque y embalaje.' }
      ],
      correctOptionId: 'a',
      explanation: 'Diseñar coordinadamente los tres niveles de empaque optimiza cubicaje en estiba y reduce daños en tránsito.',
      competencyStandard: 'Niveles Técnicos de Envase, Empaque y Embalaje.'
    },
    {
      scenario: 'La simbología gráfica internacional ISO 780 / ISO 7000 en embalajes comunica instrucciones sin barreras idiomáticas.',
      question: '¿Qué función cumplen pictogramas como las dos flechas hacia arriba, la copa rota y el paraguas?',
      options: [
        { id: 'a', text: 'Indican respectivamente "Este lado hacia arriba", "Frágil - manipular con cuidado" y "Protéjase de la humedad/lluvia" durante cargue, estiba y transporte.' },
        { id: 'b', text: 'Son adornos publicitarios de marca.' },
        { id: 'c', text: 'Indican el precio de venta al público.' },
        { id: 'd', text: 'Significan que la caja puede apilarse al revés bajo la lluvia.' }
      ],
      correctOptionId: 'a',
      explanation: 'La rotulación pictórica ISO 780 previene averías mecánicas y climáticas a lo largo de la cadena logística.',
      competencyStandard: 'Norma ISO 780 de Rotulado y Manipulación de Carga.'
    },
    {
      scenario: 'El concepto de "Logística Inversa" (Reverse Logistics) abarca los flujos en sentido contrario al tradicional (cliente → proveedor/empresa).',
      question: '¿Qué procesos teóricos comprende la Logística Inversa en una organización?',
      options: [
        { id: 'a', text: 'Gestión de devoluciones por garantía o error, recuperación de envases/empaques retornables, remanufactura, reciclaje y disposición final responsable de residuos y equipos obsoletos.' },
        { id: 'b', text: 'Únicamente enviar facturas nuevas cada mes.' },
        { id: 'c', text: 'Conducir camiones en reversa dentro de la bodega.' },
        { id: 'd', text: 'Vender productos nuevos sin recibir retornos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La logística inversa genera ahorros por recuperación, cumplimiento ambiental (RAEE/posconsumo) y fidelización.',
      competencyStandard: 'Concepto y Alcance de Logística Inversa.'
    },
    {
      scenario: 'En gestión de distribución física internacional o nacional se emplea el concepto de "Trazabilidad Logística".',
      question: '¿Qué garantiza conceptualmente un sistema de trazabilidad integral?',
      options: [
        { id: 'a', text: 'La capacidad de reconstruir la historia, ubicación, movimientos y responsables de un lote, equipo o envío desde su origen/compra hasta su entrega final o disposición.' },
        { id: 'b', text: 'El diseño gráfico de las cajas únicamente.' },
        { id: 'c', text: 'La eliminación de remisiones y actas.' },
        { id: 'd', text: 'El aumento arbitrario del stock.' }
      ],
      correctOptionId: 'a',
      explanation: 'La trazabilidad es indispensable para retiros de mercado (recalls), garantías, auditorías y control de activos.',
      competencyStandard: 'Trazabilidad en la Cadena de Distribución.'
    },
    {
      scenario: 'Dentro de la gestión de equipos organizacionales y bienes de uso se diferencia entre "Bienes de Consumo" y "Activos Fijos / Devolutivos".',
      question: '¿Qué implicación administrativa y de control exige cada categoría al distribuirse internamente?',
      options: [
        { id: 'a', text: 'Los Bienes de Consumo se agotan con su uso (papelería, insumos) y causan gasto al salir; los Activos/Devolutivos (equipos, mobiliario) conservan placa de inventario, hoja de vida, mantenimiento y responsable asignado.' },
        { id: 'b', text: 'A los computadores se les da salida como consumo desechable sin placa.' },
        { id: 'c', text: 'Cada lápiz lleva placa metálica y depreciación a 10 años.' },
        { id: 'd', text: 'No se registra ninguno de los dos al entregarlos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Diferenciar bienes fungibles de activos devolutivos asegura control patrimonial, depreciación contable y reintegro al retiro del funcionario.',
      competencyStandard: 'Control de Bienes de Consumo vs. Activos Devolutivos.'
    }
  ]
});

export const COMP_210601004: CompetencyDefinition = {
  id: '210601004',
  code: '210601004',
  name: 'DISTRIBUIR LOS MATERIALES, EQUIPOS Y ELEMENTOS SEGÚN NECESIDADES DE LA ORGANIZACIÓN',
  shortName: 'Logística, Compras e Inventarios',
  area: 'Abastecimiento, Almacén y Distribución',
  description: 'Planeación de compras y proveedores, recepción y almacenamiento técnico con Kardex/WMS, control de inventarios ABC/EOQ y logística de distribución y retornos.',
  program: 'Tecnólogo en Gestión Empresarial',
  programCode: '621201',
  level: 'Tecnólogo',
  institution: 'SERVICIO NACIONAL DE APRENDIZAJE - SENA',
  totalHours: 160,
  passingScorePercentage: 70,
  normativeStandards: ['NIC 2 Inventarios', 'ISO 9001 (8.4)', 'ISO 780 / SGA', 'ISO 20400'],
  raps: [
    {
      id: 'rap1',
      code: 'RAP 01',
      shortName: 'Compras y Proveedores',
      title: 'RAP 1: Planeación de Compras y Selección de Proveedores',
      learningOutcome: 'Programar requerimientos de materiales y equipos, evaluar y seleccionar proveedores aplicando criterios técnicos, económicos, legales y de sostenibilidad.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Ciclo Requisición-RFQ-OC, Segregación de Funciones, Matriz Ponderada, Punto de Reorden (ROP), TCO, Kraljic y Numeral 8.4 ISO 9001.',
      topics: [
        {
          id: 'c04_t1_1',
          title: '1. Requisiciones, Selección de Proveedores y TCO',
          subtitle: 'Compras técnicas basadas en valor total',
          keyConcept: 'Evaluar cotizaciones exige matriz multicriterio (calidad, precio, plazo, garantía) y Costo Total de Propiedad (TCO), nunca precio aislado.',
          content: [
            'Documentos: Requisición interna → Cotización (RFQ) → Orden de Compra (OC) contractual.',
            'Segregación de funciones: quien solicita, compra, recibe y paga deben ser roles separados.',
            'Matriz de Kraljic y Compras Sostenibles (ISO 20400).'
          ],
          normativeReference: 'ISO 9001:2015 Numeral 8.4 y ISO 20400.'
        },
        {
          id: 'c04_t1_2',
          title: '2. Planeación de Abastecimiento y Punto de Reorden (ROP)',
          subtitle: 'Continuidad sin desabastecimiento',
          keyConcept: 'El Punto de Reorden (ROP = Demanda diaria × Lead Time + Stock Seguridad) señala el momento exacto para emitir un nuevo pedido.',
          content: [
            'Demanda Independiente (pronosticable) vs. Demanda Dependiente (MRP/BOM).',
            'Homologación documental de proveedores y planes de respaldo (multi-sourcing).'
          ],
          normativeReference: 'Gestión de Cadena de Suministro (SCM).'
        }
      ],
      questions: rap1Diff.Convergente,
      differentiatedQuestions: rap1Diff,
      simulator: {
        title: 'Simulador de Clasificación de Compras (Matriz de Kraljic)',
        subtitle: 'Clasifique cada suministro según su riesgo de abastecimiento e impacto financiero',
        instruction: 'Asigne cada requerimiento a Estratégico, Cuello de Botella o Rutinario/Apalancado:',
        categories: [
          { id: 'estrategico', label: 'Compra Estratégica (Alto Impacto / Alto Riesgo)', shortLabel: 'Estratégico', description: 'Alianzas de largo plazo, homologación rigurosa y TCO', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'cuello', label: 'Cuello de Botella (Bajo Impacto / Alto Riesgo)', shortLabel: 'Cuello de Botella', description: 'Pocos proveedores; asegurar stock de respaldo', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
          { id: 'rutinario', label: 'Rutinario / Estandarizado (Bajo Riesgo)', shortLabel: 'Rutinario / Acuerdo', description: 'Catálogo, compra consolidada o acuerdo marco ágil', colorClass: 'bg-sky-50 border-sky-300 text-sky-900' },
        ],
        items: [
          { id: '1', prompt: 'Resmas de papel, bolígrafos y artículos de aseo de oficina estándar.', category: 'rutinario', feedback: '¡Correcto! Se consolidan con acuerdo marco automatizado.' },
          { id: '2', prompt: 'Empaque especializado personalizado que representa 45% del costo del producto con único fabricante.', category: 'estrategico', feedback: '¡Exacto! Exige alianza estrecha y plan de contingencia.' },
          { id: '3', prompt: 'Repuesto electrónico importado económico, pero cuya falta detiene toda la línea 3 semanas.', category: 'cuello', feedback: '¡Muy bien! Su riesgo de parada exige stock de seguridad y proveedor alterno.' },
          { id: '4', prompt: 'Maquinaria productiva principal evaluada por TCO (adquisición + mantenimiento a 5 años).', category: 'estrategico', feedback: '¡Correcto! Alto impacto financiero y técnico.' },
          { id: '5', prompt: 'Tóners y suministros de cafetería para cinco sedes regionales.', category: 'rutinario', feedback: '¡Exacto! Compra rutinaria optimizada por consolidación.' },
          { id: '6', prompt: 'Reactivo químico específico con licencia especial de importación.', category: 'cuello', feedback: '¡Correcto! Alta restricción de oferta; requiere contratos de respaldo.' }
        ]
      }
    },
    {
      id: 'rap2',
      code: 'RAP 02',
      shortName: 'Almacén y Kardex',
      title: 'RAP 2: Recepción, Almacenamiento Técnico, Seguridad y Kardex',
      learningOutcome: 'Ejecutar recepción técnica, ubicación por layout, rotación FIFO/FEFO, valuación de Kardex bajo NIC 2 y normas SST/ambientales de almacenamiento.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Recepción y Cuarentena, Rotación FIFO/FEFO vs. LIFO, Valuación Kardex NIC 2 (PEPS y Promedio Ponderado), 5S, Slotting, Cubicaje y Rotulado SGA/SST.',
      topics: [
        {
          id: 'c04_t2_1',
          title: '1. Recepción Técnica, Cuarentena, Layout y 5S',
          subtitle: 'Control físico desde el muelle hasta el rack',
          keyConcept: 'Ningún material averiado o sin verificar debe mezclarse con el inventario apto; toda ubicación responde a rotación, peso y compatibilidad.',
          content: [
            'Rotación: FEFO (perecederos por fecha de vencimiento) y FIFO (primero en entrar, primero en salir).',
            'Almacenamiento seguro: compatibilidad química SGA, cargas pesadas abajo, pasillos libres y 5S.'
          ],
          normativeReference: 'Decreto 1496 de 2018 (SGA) y SST Almacenes.'
        },
        {
          id: 'c04_t2_2',
          title: '2. Kardex, Valuación NIC 2 y Cubicaje',
          subtitle: 'Trazabilidad física y contable',
          keyConcept: 'La NIC 2 admite PEPS (FIFO), Promedio Ponderado e Identificación Específica, prohibiendo UEPS (LIFO).',
          content: [
            'Cero movimientos fantasma: toda entrada o salida física se registra al instante en Kardex/WMS.',
            'Aprovechamiento volumétrico: área útil × altura apilable y factor de estiba.'
          ],
          normativeReference: 'NIC 2 (Inventarios).'
        }
      ],
      questions: rap2Diff.Convergente,
      differentiatedQuestions: rap2Diff,
      simulator: {
        title: 'Simulador de Protocolos de Recepción y Almacenaje',
        subtitle: 'Decida la acción correcta ante cada situación física en bodega',
        instruction: 'Asigne cada caso a Zona de Cuarentena, Rotación FEFO/FIFO o Almacenamiento Seguro/Ubicación:',
        categories: [
          { id: 'cuarentena', label: 'Zona de Cuarentena / No Conforme', shortLabel: 'Cuarentena', description: 'Aislamiento por avería, faltante o pendiente de calidad', colorClass: 'bg-rose-50 border-rose-300 text-rose-900' },
          { id: 'rotacion', label: 'Criterio de Rotación (FEFO / FIFO)', shortLabel: 'FEFO / FIFO', description: 'Prioridad de salida por vencimiento o antigüedad', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
          { id: 'seguro', label: 'Ubicación / Seguridad SST y Layout', shortLabel: 'Layout / SST', description: 'Estiba por peso, compatibilidad química y ergonomía', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
        ],
        items: [
          { id: '1', prompt: 'Llegan 3 cajas mojadas y con sellos rotos en el muelle de descarga.', category: 'cuarentena', feedback: '¡Correcto! Se aíslan en cuarentena con acta de novedad antes de ingresar.' },
          { id: '2', prompt: 'Lote de insumos médicos que vence en 2 meses frente a lote nuevo que vence en 18 meses.', category: 'rotacion', feedback: '¡Exacto! Bajo FEFO se ubica adelante para despachar primero el próximo a vencer.' },
          { id: '3', prompt: 'Bidones de solvente inflamable cerca de cajas de papel y tableros eléctricos.', category: 'seguro', feedback: '¡Muy bien! Requiere segregación por compatibilidad química y rotulado SGA.' },
          { id: '4', prompt: 'Lote recién fabricado de equipo electrónico pendiente de prueba de inspección técnica.', category: 'cuarentena', feedback: '¡Correcto! Permanece bloqueado en cuarentena hasta liberación de calidad.' },
          { id: '5', prompt: 'Estibas de 800 kg ubicadas en nivel inferior del rack y cajas livianas en nivel 4.', category: 'seguro', feedback: '¡Exacto! Reduce riesgo de volcamiento y cumple estabilidad estructural.' },
          { id: '6', prompt: 'Resmas de papel de archivo ingresadas en enero frente a lote ingresado en mayo.', category: 'rotacion', feedback: '¡Correcto! Bajo FIFO sale primero lo más antiguo evitando deterioro.' }
        ]
      }
    },
    {
      id: 'rap3',
      code: 'RAP 03',
      shortName: 'Control de Inventarios',
      title: 'RAP 3: Control de Inventarios ABC, EOQ, Conteos Cíclicos y Mermas',
      learningOutcome: 'Controlar niveles de existencias aplicando segmentación ABC/VED, lote óptimo EOQ, conteos cíclicos, conciliación física-contable y reducción de mermas.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Clasificación ABC/VED, Modelo EOQ, Stock de Seguridad, Revisión Continua vs. Periódica, Conteo Ciego/Cíclico, ERI, Rotación/DOI y Control de Mermas.',
      topics: [
        {
          id: 'c04_t3_1',
          title: '1. Segmentación ABC-VED y Modelos EOQ / Revisión',
          subtitle: 'Optimizando capital de trabajo y servicio',
          keyConcept: 'ABC ordena por valor de uso anual (Pareto 80/20); EOQ equilibra el costo anual de ordenar contra el costo anual de mantener.',
          content: [
            'Clase A (~20% ítems / ~80% valor): revisión continua y conteos frecuentes.',
            'VED (Vital, Esencial, Deseable) protege repuestos baratos pero críticos.'
          ],
          normativeReference: 'Modelos Cuantitativos de Inventarios.'
        },
        {
          id: 'c04_t3_2',
          title: '2. Conteos Cíclicos, Exactitud (ERI), Rotación y Mermas',
          subtitle: 'Integridad del inventario y depuración',
          keyConcept: 'El conteo cíclico ciego mantiene el indicador ERI ≥ 98%, previene saldos negativos y controla mermas operativas y administrativas.',
          content: [
            'Rotación = Costo de Ventas / Inventario Promedio; Cobertura (DOI) = 360 / Rotación.',
            'Baja rotación y obsolescencia: planes de liquidación, devolución o baja documentada.'
          ],
          normativeReference: 'Mejores Prácticas de Control de Existencias.'
        }
      ],
      questions: rap3Diff.Convergente,
      differentiatedQuestions: rap3Diff,
      simulator: {
        title: 'Simulador de Política de Control de Inventarios (ABC / Mermas)',
        subtitle: 'Asigne la estrategia correcta según el comportamiento del inventario',
        instruction: 'Determine la acción de control adecuada para cada situación:',
        categories: [
          { id: 'clase_a', label: 'Control Intensivo (Clase A / Vital)', shortLabel: 'Control Clase A', description: 'Conteo cíclico frecuente, revisión continua y stock seguridad', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'ajuste', label: 'Conciliación y Conteo Ciego', shortLabel: 'Conciliación / Auditoría', description: 'Investigar causa raíz antes de ajustar saldos', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'depuracion', label: 'Gestión de Obsoletos / Mermas', shortLabel: 'Obsoletos / Mermas', description: 'Liquidación, empaque protector o baja documentada', colorClass: 'bg-rose-50 border-rose-300 text-rose-900' },
        ],
        items: [
          { id: '1', prompt: '12 referencias representan el 78% del valor total del inventario en bodega.', category: 'clase_a', feedback: '¡Correcto! Son Clase A y exigen monitoreo continuo y conteos cíclicos periódicos.' },
          { id: '2', prompt: 'El sistema muestra -14 unidades en un SKU y faltantes de 10 cajas frente al estante.', category: 'ajuste', feedback: '¡Exacto! Hay desfase de registros que exige auditoría de movimientos antes de ajustar.' },
          { id: '3', prompt: 'Repuestos descontinuados sin rotación durante 30 meses ocupando el 20% del rack.', category: 'depuracion', feedback: '¡Muy bien! Debe activarse plan de liquidación, retorno o baja contable.' },
          { id: '4', prompt: 'Repuesto de $35.000 cuya falta detiene la máquina empacadora principal.', category: 'clase_a', feedback: '¡Correcto! Vital (VED) con stock de seguridad obligatorio.' },
          { id: '5', prompt: 'Roturas frecuentes de vidrio durante el traslado interno en carretillas sin amortiguación.', category: 'depuracion', feedback: '¡Exacto! Merma operativa conocida que requiere mejora en embalaje y manejo.' },
          { id: '6', prompt: 'Toma física donde el auxiliar no ve en pantalla la cantidad teórica registrada.', category: 'ajuste', feedback: '¡Correcto! Procedimiento de conteo ciego para verificar ERI.' }
        ]
      }
    },
    {
      id: 'rap4',
      code: 'RAP 04',
      shortName: 'Distribución y Logística',
      title: 'RAP 4: Distribución Interna, Despacho, Última Milla y Logística Inversa',
      learningOutcome: 'Coordinar la distribución interna de materiales y activos, ruteo de despachos, embalaje ISO 780, logística inversa y KPIs de nivel de servicio (OTIF, Fill Rate).',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Ruteo y Cargue Inverso, Ocupación Peso/Volumen, Activos Devolutivos vs. Consumo, Empaque Primario/Secundario/Terciario e ISO 780, Logística Inversa, OTIF y Fill Rate.',
      topics: [
        {
          id: 'c04_t4_1',
          title: '1. Distribución Interna, Empaque, ISO 780 y Ruteo',
          subtitle: 'Del almacén al usuario o cliente final',
          keyConcept: 'Distinguir bienes de consumo de activos devolutivos (con placa y custodia), proteger carga en tres niveles de empaque y rutear por zonas y capacidad.',
          content: [
            'Empaques: Primario (producto), Secundario (unidad de venta), Terciario/Embalaje (transporte y estiba).',
            'Ruteo eficiente: ventanas horarias, consolidación, cargue inverso (LIFO) y límites peso/volumen.'
          ],
          normativeReference: 'ISO 780 (Rotulación Gráfica de Embalajes).'
        },
        {
          id: 'c04_t4_2',
          title: '2. Logística Inversa, 3PL e Indicadores de Distribución',
          subtitle: 'Retorno de valor y medición de servicio',
          keyConcept: 'OTIF (% entregas a tiempo y completas) y Fill Rate (% unidades surtidas) miden la promesa de servicio; logística inversa ordena devoluciones y empaques retornables.',
          content: [
            'Logística Inversa (RMA): recepción aislada, clasificación (reacondicionar, reciclar, disponer) y backhaul.',
            'Costo de transporte sobre ventas y equilibrio entre flota propia y operador 3PL.'
          ],
          normativeReference: 'Indicadores Logísticos de Distribución.'
        }
      ],
      questions: rap4Diff.Convergente,
      differentiatedQuestions: rap4Diff,
      simulator: {
        title: 'Simulador de Operaciones de Distribución y Despacho',
        subtitle: 'Clasifique cada requerimiento según el flujo y control logístico correspondiente',
        instruction: 'Asigne cada situación a Distribución Interna/Custodia, Ruteo y Embalaje o Logística Inversa:',
        categories: [
          { id: 'interna', label: 'Distribución Interna / Activos', shortLabel: 'Distribución Interna', description: 'Requisición, centro de costos y acta de custodia', colorClass: 'bg-sky-50 border-sky-300 text-sky-900' },
          { id: 'despacho', label: 'Despacho, Ruteo y Embalaje', shortLabel: 'Despacho y Rutas', description: 'Cargue inverso, cubicaje, remisión e ISO 780', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'inversa', label: 'Logística Inversa y Retorno', shortLabel: 'Logística Inversa', description: 'RMA, devoluciones, garantías y economía circular', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' },
        ],
        items: [
          { id: '1', prompt: 'Asignar 8 computadores portátiles con placa de inventario y acta firmada a analistas.', category: 'interna', feedback: '¡Correcto! Activo fijo devolutivo bajo custodia patrimonial.' },
          { id: '2', prompt: 'Cargar el furgón ubicando la última entrega al fondo y rotulando frágil según ISO 780.', category: 'despacho', feedback: '¡Exacto! Cargue inverso y protección de carga en ruta.' },
          { id: '3', prompt: 'Recibir 12 productos devueltos por garantía en zona separada con código RMA.', category: 'inversa', feedback: '¡Muy bien! Flujo controlado de devolución sin contaminar stock bueno.' },
          { id: '4', prompt: 'Validar que 160 cajas no excedan ni los 4.000 kg ni los 20 m³ del camión antes de salir.', category: 'despacho', feedback: '¡Correcto! Control cuantitativo de ocupación vehicular.' },
          { id: '5', prompt: 'Entregar cajas de papelería y tóners cargando el gasto al centro de costo Contabilidad.', category: 'interna', feedback: '¡Exacto! Bienes de consumo controlados por requisición interna.' },
          { id: '6', prompt: 'Recoger estibas reutilizables en viaje de regreso del camión para reparación y reciclaje.', category: 'inversa', feedback: '¡Correcto! Backhaul de logística inversa y economía circular.' }
        ]
      }
    }
  ]
};
