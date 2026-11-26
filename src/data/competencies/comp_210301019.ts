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

const rap1Diff = makeQuestions('c19_r1', {
  Acomodador: [
    {
      scenario: 'En caja menor se detecta un recibo de almuerzo sin NIT del proveedor, sin firma de recibido y sin autorización del jefe de área.',
      question: '¿Qué acción inmediata debe tomar el auxiliar contable antes de aprobar el reembolso?',
      options: [
        { id: 'a', text: 'Rechazar temporalmente el soporte para exigir factura electrónica o documento equivalente válido con autorización formal.' },
        { id: 'b', text: 'Contabilizar el gasto a nombre propio del gerente.' },
        { id: 'c', text: 'Descontar el dinero de los ingresos por ventas sin dejar registro.' },
        { id: 'd', text: 'Inventar un NIT para cerrar la caja hoy mismo.' }
      ],
      correctOptionId: 'a',
      explanation: 'Todo hecho económico requiere soporte contable válido (Art. 617 ET / Facturación electrónica DIAN) para su deducibilidad y control.',
      competencyStandard: 'Soportes Contables y Control de Caja Menor.'
    },
    {
      scenario: 'Un cliente paga hoy $8.500.000 por transferencia bancaria correspondiente a una factura emitida hace 25 días.',
      question: '¿Cómo debe registrarse de inmediato este recaudo en la contabilidad?',
      options: [
        { id: 'a', text: 'Débito a Bancos (1110) por $8.500.000 y Crédito a Clientes Nacionales (1305) por $8.500.000.' },
        { id: 'b', text: 'Crédito a Ingresos Operacionales nuevamente duplicando la venta.' },
        { id: 'c', text: 'Débito a Proveedores (2205) y Crédito a Capital.' },
        { id: 'd', text: 'No registrar nada hasta finalizar el año.' }
      ],
      correctOptionId: 'a',
      explanation: 'El recaudo aumenta el activo efectivo (Débito Bancos) y cancela el derecho por cobrar (Crédito Clientes), manteniendo el devengo correcto.',
      competencyStandard: 'Dinámica Contable PUC / NIIF PYMES.'
    },
    {
      scenario: 'Al recibir mercancía de un proveedor, la factura trae 50 unidades cobradas pero físicamente en bodega solo ingresaron 46 unidades.',
      question: '¿Qué procedimiento contable y operativo inmediato evita registrar pasivos inflados?',
      options: [
        { id: 'a', text: 'Levantar acta de inconsistencia con bodega y solicitar nota crédito al proveedor antes de causar el valor total.' },
        { id: 'b', text: 'Causar las 50 unidades completas esperando que algún día lleguen las faltantes.' },
        { id: 'c', text: 'Alterar el documento de inventario sumando 4 unidades ficticias.' },
        { id: 'd', text: 'Pagar en efectivo las 46 sin exigir factura.' }
      ],
      correctOptionId: 'a',
      explanation: 'La causación debe reflejar únicamente los bienes efectivamente recibidos y soportados mediante conciliación compra-almacén-factura.',
      competencyStandard: 'Control Interno de Compras y Causación.'
    },
    {
      scenario: 'Al realizar la conciliación bancaria de cierre de mes, aparece una nota débito por $68.000 por comisiones y GMF (4x1000) aún no registrada en libros.',
      question: '¿Qué ajuste contable inmediato cuadra los saldos?',
      options: [
        { id: 'a', text: 'Registrar el gasto bancario / impuesto (Débito clase 5) contra Bancos (Crédito 1110) por $68.000.' },
        { id: 'b', text: 'Cambiar manualmente el extracto del banco en PDF.' },
        { id: 'c', text: 'Sumar $68.000 al saldo en libros para igualar.' },
        { id: 'd', text: 'Ignorar la partida conciliatoria indefinidamente.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los cargos bancarios reales del extracto deben reconocerse como gasto financiero/impuesto disminuyendo el saldo contable en bancos.',
      competencyStandard: 'Conciliación Bancaria y Ajustes de Cierre.'
    },
    {
      scenario: 'Un proveedor entrega un comprobante físico antiguo en papel sabiendo que es facturador electrónico obligado ante la DIAN.',
      question: '¿Qué medida preventiva protege la deducibilidad tributaria de la empresa?',
      options: [
        { id: 'a', text: 'Exigir la Factura Electrónica de Venta validada con CUFE y XML antes de procesar el pago.' },
        { id: 'b', text: 'Aceptar el papel escrito a lápiz sin validar requisitos.' },
        { id: 'c', text: 'Registrar el pago como préstamo personal.' },
        { id: 'd', text: 'Pagar el doble del valor en compensación.' }
      ],
      correctOptionId: 'a',
      explanation: 'Según Estatuto Tributario Art. 771-2, la procedencia de costos y deducciones exige factura electrónica validada o documento soporte en adquisiciones con no obligados.',
      competencyStandard: 'Facturación Electrónica DIAN y Soportes.'
    }
  ],
  Divergente: [
    {
      scenario: 'Los socios de una pyme discuten si pueden pagar gastos personales familiares desde la cuenta bancaria empresarial.',
      question: '¿Qué principio contable básico se debe explicar con claridad para proteger la entidad?',
      options: [
        { id: 'a', text: 'El principio de Entidad Económica: la empresa es un ente independiente de sus propietarios y sus finanzas no deben mezclarse.' },
        { id: 'b', text: 'El principio de libre disposición familiar de caja.' },
        { id: 'c', text: 'La partida simple sin soportes.' },
        { id: 'd', text: 'El principio de confidencialidad bancaria.' }
      ],
      correctOptionId: 'a',
      explanation: 'La separación patrimonial entre empresa y socios garantiza información financiera fidedigna y transparencia fiscal.',
      competencyStandard: 'Principios de Contabilidad Generalmente Aceptados / NIIF.'
    },
    {
      scenario: 'El área comercial solicita vender a crédito a 90 días sin evaluar la capacidad de pago de los clientes nuevos.',
      question: '¿Cómo conciliar el crecimiento en ventas con la salud financiera de la empresa?',
      options: [
        { id: 'a', text: 'Implementar política de estudio crediticio, cupos escalonados y seguimiento conjunto de cartera entre Ventas y Contabilidad.' },
        { id: 'b', text: 'Prohibir toda venta a crédito.' },
        { id: 'c', text: 'Aprobar crédito ilimitado sin firmar pagarés ni facturas.' },
        { id: 'd', text: 'Culpar a contabilidad si el cliente no paga.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las políticas de cartera equilibran expansión comercial con liquidez y control de deterioro de cartera.',
      competencyStandard: 'Gestión de Cartera y Políticas Financieras.'
    },
    {
      scenario: 'En una capacitación a emprendedores, preguntan por qué la contabilidad no se limita a anotar solo cuando entra o sale plata en efectivo.',
      question: '¿Cómo explicar el valor de la contabilidad de causación (devengo)?',
      options: [
        { id: 'a', text: 'Permite conocer derechos y obligaciones reales en el periodo en que ocurren, mostrando rentabilidad y deudas reales aunque no haya flujo inmediato.' },
        { id: 'b', text: 'Solo sirve para complicar los libros con más números.' },
        { id: 'c', text: 'Reemplaza la necesidad de tener cuenta bancaria.' },
        { id: 'd', text: 'Permite ocultar deudas a los proveedores.' }
      ],
      correctOptionId: 'a',
      explanation: 'La base de acumulación o devengo (NIIF) refleja fielmente la situación económica completa más allá del efectivo inmediato.',
      competencyStandard: 'Marco Conceptual NIIF: Base de Devengo.'
    },
    {
      scenario: 'Un equipo administrativo siente que los informes contables usan un lenguaje demasiado técnico para tomar decisiones rápidas.',
      question: '¿Qué práctica mejora la comprensión transversal de la información financiera?',
      options: [
        { id: 'a', text: 'Presentar resúmenes ejecutivos visuales acompañados de notas explicativas claras sobre variaciones clave.' },
        { id: 'b', text: 'Entregar únicamente comprobantes de diario sin consolidar.' },
        { id: 'c', text: 'Dejar de elaborar estados financieros.' },
        { id: 'd', text: 'Ocultar cifras negativas para no preocupar a los gerentes.' }
      ],
      correctOptionId: 'a',
      explanation: 'La comprensibilidad y relevancia son características cualitativas fundamentales bajo NIIF para apoyar decisiones.',
      competencyStandard: 'Características Cualitativas de la Información Financiera.'
    },
    {
      scenario: 'Al definir políticas contables de Propiedad, Planta y Equipo (PPyE), deben acordar desde qué monto se capitaliza un activo menor.',
      question: '¿Qué criterio orienta la definición de política de materialidad?',
      options: [
        { id: 'a', text: 'Establecer un umbral razonable (ej. en UVT o SMLMV) considerando vida útil mayor a un año, costo-beneficio y relevancia operativa.' },
        { id: 'b', text: 'Activar una engrapadora de escritorio a 20 años de depreciación.' },
        { id: 'c', text: 'Enviar al gasto inmediato maquinaria industrial de $300 millones.' },
        { id: 'd', text: 'Cambiar el umbral cada semana según convenga.' }
      ],
      correctOptionId: 'a',
      explanation: 'El principio de materialidad o importancia relativa permite políticas consistentes de capitalización vs gasto.',
      competencyStandard: 'NIC 16 / NIIF PYMES Sección 17 PPyE.'
    }
  ],
  Convergente: [
    {
      scenario: 'Una empresa posee Activos totales por $280.000.000 y Pasivos por $115.000.000.',
      question: 'Aplicando la ecuación patrimonial, ¿cuál es el valor del Patrimonio Neto?',
      options: [
        { id: 'a', text: '$165.000.000 (Activo $280M - Pasivo $115M).' },
        { id: 'b', text: '$395.000.000.' },
        { id: 'c', text: '$115.000.000.' },
        { id: 'd', text: '$185.000.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ecuación patrimonial: Activo = Pasivo + Patrimonio -> Patrimonio = 280.000.000 - 115.000.000 = $165.000.000.',
      competencyStandard: 'Ecuación Contable Fundamental.'
    },
    {
      scenario: 'Se adquiere mercancía gravada por valor base de $10.000.000 más IVA del 19% ($1.900.000). Aplica Retención en la Fuente por compras del 2.5% sobre la base ($250.000).',
      question: '¿Cuál es el valor neto por pagar al proveedor?',
      options: [
        { id: 'a', text: '$11.650.000 ($10.000.000 + $1.900.000 - $250.000).' },
        { id: 'b', text: '$11.900.000.' },
        { id: 'c', text: '$9.750.000.' },
        { id: 'd', text: '$12.150.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Total facturado ($11.900.000) menos Retefuente practicada ($250.000) = $11.650.000 neto a girar al proveedor.',
      competencyStandard: 'Contabilización de IVA y Retención en la Fuente.'
    },
    {
      scenario: 'Un equipo de cómputo comprado el 1 de enero por $6.000.000 tiene vida útil de 5 años y valor residual $0 bajo método de línea recta.',
      question: '¿Cuál es el gasto por depreciación anual y el valor en libros al finalizar el año 2?',
      options: [
        { id: 'a', text: 'Depreciación anual $1.200.000; valor en libros al año 2: $3.600.000.' },
        { id: 'b', text: 'Depreciación anual $600.000; valor en libros: $4.800.000.' },
        { id: 'c', text: 'Depreciación anual $1.500.000; valor en libros: $3.000.000.' },
        { id: 'd', text: 'Depreciación anual $1.200.000; valor en libros: $2.400.000.' }
      ],
      correctOptionId: 'a',
      explanation: '$6.000.000 / 5 = $1.200.000 por año. En 2 años acumula $2.400.000; saldo neto en libros = $6.000.000 - $2.400.000 = $3.600.000.',
      competencyStandard: 'Depreciación Línea Recta NIIF Sección 17.'
    },
    {
      scenario: 'Durante un bimestre una empresa facturó IVA generado por $7.600.000 y registró IVA descontable en compras por $4.900.000.',
      question: '¿Cuál es el saldo neto de IVA a declarar y pagar a la DIAN?',
      options: [
        { id: 'a', text: '$2.700.000 por pagar ($7.600.000 - $4.900.000).' },
        { id: 'b', text: '$12.500.000 por pagar.' },
        { id: 'c', text: 'Saldo a favor de $2.700.000.' },
        { id: 'd', text: '$7.600.000 sin descontar compras.' }
      ],
      correctOptionId: 'a',
      explanation: 'Impuesto sobre las ventas neto = IVA Generado ($7.6M) - IVA Descontable ($4.9M) = $2.700.000 a cargo.',
      competencyStandard: 'Liquidación de Impuesto sobre las Ventas (IVA).'
    },
    {
      scenario: 'En una cuenta de naturaleza crédito (Pasivo - Proveedores 2205) se inicia con saldo $12.000.000, se realizan créditos por $8.000.000 y débitos (pagos) por $14.000.000.',
      question: '¿Cuál es el saldo final de la cuenta Proveedores?',
      options: [
        { id: 'a', text: '$6.000.000 saldo crédito.' },
        { id: 'b', text: '$18.000.000 saldo crédito.' },
        { id: 'c', text: '$6.000.000 saldo débito.' },
        { id: 'd', text: '$20.000.000 saldo crédito.' }
      ],
      correctOptionId: 'a',
      explanation: 'Saldo Pasivo = Saldo Inicial ($12M) + Créditos ($8M) - Débitos ($14M) = $6.000.000 crédito.',
      competencyStandard: 'Naturaleza de Cuentas y Movimiento T.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Según la estructura del Plan Único de Cuentas (PUC) utilizado en Colombia para codificación contable:',
      question: '¿Qué clases de cuentas corresponden al Estado de Situación Financiera (Balance General) y cuáles al Estado de Resultados?',
      options: [
        { id: 'a', text: 'Situación Financiera: 1 Activo, 2 Pasivo, 3 Patrimonio. Resultados: 4 Ingresos, 5 Gastos, 6 Costos.' },
        { id: 'b', text: 'Situación Financiera: 4, 5, 6. Resultados: 1, 2, 3.' },
        { id: 'c', text: 'Todas pertenecen a la clase 1 exclusivamente.' },
        { id: 'd', text: 'Clase 1 es Gastos y Clase 5 es Activos.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las cuentas reales o de balance son 1, 2 y 3; las cuentas nominales o de resultado (temporales) son 4, 5, 6 y 7.',
      competencyStandard: 'Clasificación Contable PUC Colombia.'
    },
    {
      scenario: 'Al estudiar la naturaleza contable de los distintos grupos de cuentas bajo partida doble:',
      question: '¿Qué clases de cuentas aumentan por el Débito y disminuyen por el Crédito?',
      options: [
        { id: 'a', text: 'Activos (1), Gastos (5) y Costos (6/7).' },
        { id: 'b', text: 'Pasivos (2), Patrimonio (3) e Ingresos (4).' },
        { id: 'c', text: 'Únicamente los Pasivos e Ingresos.' },
        { id: 'd', text: 'Todas las cuentas sin excepción.' }
      ],
      correctOptionId: 'a',
      explanation: 'Por regla de partida doble, Activos, Costos y Gastos son de naturaleza débito; Pasivos, Patrimonio e Ingresos son crédito.',
      competencyStandard: 'Principio de Partida Doble (Fray Luca Pacioli).'
    },
    {
      scenario: 'En Colombia, la Ley 1314 de 2009 reguló los principios y normas de contabilidad hacia estándares internacionales (NIIF).',
      question: '¿Qué grupos de convergencia existen para las organizaciones colombianas?',
      options: [
        { id: 'a', text: 'Grupo 1 (NIIF Plenas), Grupo 2 (NIIF para PYMES) y Grupo 3 (Contabilidad Simplificada para Microempresas).' },
        { id: 'b', text: 'Únicamente contabilidad fiscal sin estados financieros.' },
        { id: 'c', text: 'Solo normas estadounidenses US-GAAP.' },
        { id: 'd', text: 'Grupos A, B y C exclusivos de bancos.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Decreto Único Reglamentario 2420 de 2015 compila los marcos técnicos normativos para Grupos 1, 2 y 3.',
      competencyStandard: 'Ley 1314 de 2009 y DUR 2420 de 2015.'
    },
    {
      scenario: 'La Retención en la Fuente sobre renta, IVA o ICA es confundida frecuentemente con un impuesto independiente.',
      question: '¿Cuál es su definición tributaria exacta?',
      options: [
        { id: 'a', text: 'Un mecanismo de recaudo anticipado de un impuesto en el mismo momento en que ocurre el pago o abono en cuenta.' },
        { id: 'b', text: 'Una multa sancionatoria impuesta por los bancos.' },
        { id: 'c', text: 'Un ingreso adicional libre de impuestos para el comprador.' },
        { id: 'd', text: 'Un aporte voluntario de bienestar social.' }
      ],
      correctOptionId: 'a',
      explanation: 'La retención anticipa el recaudo fiscal para el Estado; para el retenedor es un pasivo por pagar y para el retenido un anticipo de impuesto.',
      competencyStandard: 'Estatuto Tributario Colombiano: Retención.'
    },
    {
      scenario: 'Al cierre del ejercicio fiscal se ejecuta el asiento de cierre contable.',
      question: '¿Cuál es el propósito técnico del cierre de cuentas nominales (4, 5 y 6)?',
      options: [
        { id: 'a', text: 'Dejar en cero las cuentas de ingresos, gastos y costos trasladando la utilidad o pérdida neta al Patrimonio (clase 3).' },
        { id: 'b', text: 'Borrar los saldos de bancos y cuentas por cobrar.' },
        { id: 'c', text: 'Eliminar las deudas con proveedores.' },
        { id: 'd', text: 'Anular todas las facturas del año.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las cuentas de resultados miden un periodo específico y se cancelan al cierre contra Ganancias y Pérdidas / Resultado del Ejercicio.',
      competencyStandard: 'Ciclo Contable y Cierre Fiscal.'
    }
  ]
});

const rap2Diff = makeQuestions('c19_r2', {
  Acomodador: [
    {
      scenario: 'Al cerrar una orden de producción de 1.000 camisetas, el supervisor nota que el desperdicio de tela subió del 3% al 11% por mal corte.',
      question: '¿Qué acción de control de costos inmediata debe ejecutar?',
      options: [
        { id: 'a', text: 'Detener temporalmente el corte, recalibrar moldes/máquina, registrar el desperdicio anormal como pérdida del periodo y capacitar.' },
        { id: 'b', text: 'Ocultar el desperdicio dentro del inventario bueno para inflar activos.' },
        { id: 'c', text: 'Duplicar el precio al cliente sin avisar.' },
        { id: 'd', text: 'Dejar de costear la materia prima.' }
      ],
      correctOptionId: 'a',
      explanation: 'Bajo NIC 2 / Sección 13 NIIF, el desperdicio anormal no se capitaliza en el costo del inventario; se lleva al gasto y se corrige operativamente.',
      competencyStandard: 'Control de Costos y NIIF Inventarios.'
    },
    {
      scenario: 'Un pedido en bodega requiere salida de inventario perecedero (lácteos o alimentos) que tiene varias fechas de vencimiento.',
      question: '¿Qué flujo físico y de valuación previene pérdidas por vencimiento?',
      options: [
        { id: 'a', text: 'Aplicar PEPS (FIFO - Primeras en Entrar, Primeras en Salir) despachando los lotes más antiguos primero.' },
        { id: 'b', text: 'Despachar siempre los lotes recién llegados dejando los viejos al fondo.' },
        { id: 'c', text: 'Mezclar todas las fechas sin control de lote.' },
        { id: 'd', text: 'Valorar por UEPS (LIFO) prohibido bajo NIIF.' }
      ],
      correctOptionId: 'a',
      explanation: 'PEPS (FIFO) optimiza rotación de perecederos y es un método admitido por las NIIF (a diferencia de UEPS/LIFO).',
      competencyStandard: 'Valuación de Inventarios NIC 2 / Sección 13.'
    },
    {
      scenario: 'En una toma física de inventario en almacén aparece un faltante injustificado de 15 repuestos costosos frente al Kardex.',
      question: '¿Qué paso inmediato corresponde tras verificar el conteo?',
      options: [
        { id: 'a', text: 'Recontar, auditar movimientos recientes del Kardex, investigar causas/responsabilidades y contabilizar el ajuste aprobado.' },
        { id: 'b', text: 'Borrar los 15 registros del historial del Kardex sin soporte.' },
        { id: 'c', text: 'Facturar los 15 repuestos a un cliente al azar.' },
        { id: 'd', text: 'No reportar la diferencia para no incomodar al jefe.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las diferencias de inventario físico vs contable exigen investigación documental y ajuste autorizado por gerencia.',
      competencyStandard: 'Auditoría y Control de Inventarios.'
    },
    {
      scenario: 'La gerencia evalúa aceptar hoy un pedido especial de 500 unidades con descuento, teniendo capacidad instalada ociosa en planta.',
      question: '¿Qué criterio práctico de costos define si conviene aceptar el pedido?',
      options: [
        { id: 'a', text: 'Verificar que el precio ofertado supere el Costo Variable unitario generando margen de contribución positivo sin afectar ventas normales.' },
        { id: 'b', text: 'Rechazar cualquier venta menor al costo fijo histórico total sin analizar capacidad ociosa.' },
        { id: 'c', text: 'Aceptar aunque el precio esté por debajo del costo variable directo.' },
        { id: 'd', text: 'Decidir sin revisar costos de materiales.' }
      ],
      correctOptionId: 'a',
      explanation: 'Cuando hay capacidad ociosa y costos fijos ya cubiertos, todo ingreso superior al costo variable marginal aporta utilidad.',
      competencyStandard: 'Costeo Directo y Toma de Decisiones.'
    },
    {
      scenario: 'Una empresa adquiere maquinaria industrial por $45.000.000 más $3.000.000 de flete e instalación técnica necesaria para dejarla operando.',
      question: '¿Cómo debe contabilizarse el valor de los $3.000.000 de flete e instalación?',
      options: [
        { id: 'a', text: 'Mayor valor del costo del Activo (PPyE - $48.000.000 totales) por ser costos directamente atribuibles para su puesta en marcha.' },
        { id: 'b', text: 'Como gasto de papelería administrativa.' },
        { id: 'c', text: 'Como ingreso financiero.' },
        { id: 'd', text: 'Como disminución del patrimonio.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las NIIF establecen que el costo de un elemento de PPyE incluye precio de compra más costos necesarios para ubicarlo y dejarlo en condiciones de operar.',
      competencyStandard: 'Medición Inicial PPyE NIIF Sección 17.'
    }
  ],
  Divergente: [
    {
      scenario: 'Producción y Contabilidad difieren sobre cómo distribuir los Costos Indirectos de Fabricación (CIF) como energía y supervisión entre tres líneas de producto.',
      question: '¿Qué enfoque colaborativo mejora la precisión del costeo?',
      options: [
        { id: 'a', text: 'Analizar conjuntamente inductores reales de actividad (Costeo ABC: horas máquina, órdenes, inspecciones) en lugar de prorrateos arbitrarios.' },
        { id: 'b', text: 'Cargar el 100% de la energía al producto más barato.' },
        { id: 'c', text: 'Omitir los CIF del costo total.' },
        { id: 'd', text: 'Dividir exactamente en partes iguales aunque una línea consuma 80% de horas máquina.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Costeo Basado en Actividades (ABC) asigna CIF según consumo real de recursos evitando subsidios cruzados entre productos.',
      competencyStandard: 'Costeo ABC y Asignación de CIF.'
    },
    {
      scenario: 'Una empresa de servicios profesionales no tiene inventario físico y pregunta cómo controlar sus costos reales.',
      question: '¿Qué modelo permite visibilizar la rentabilidad por cliente o proyecto?',
      options: [
        { id: 'a', text: 'Costeo por órdenes de servicio midiendo horas-hombre dedicadas, insumos directos y gastos asignados por proyecto.' },
        { id: 'b', text: 'Asumir que los servicios no tienen costos directos.' },
        { id: 'c', text: 'Mezclar todos los proyectos en una sola bolsa sin trazabilidad.' },
        { id: 'd', text: 'Cobrar únicamente por intuición.' }
      ],
      correctOptionId: 'a',
      explanation: 'En empresas de servicios el recurso crítico es el tiempo profesional y costos directos por proyecto u orden.',
      competencyStandard: 'Costeo en Empresas de Servicios.'
    },
    {
      scenario: 'El área de compras sugiere comprar un lote gigante de materia prima para obtener 8% de descuento, aunque requerirá alquilar otra bodega y pagar intereses.',
      question: '¿Qué análisis integral evita una decisión subóptima?',
      options: [
        { id: 'a', text: 'Evaluar el Costo Total de Posesión (descuento vs. almacenamiento, seguro, obsolescencia y costo de capital).' },
        { id: 'b', text: 'Mirar únicamente el porcentaje de descuento en la factura.' },
        { id: 'c', text: 'Comprar sin verificar espacio en almacén.' },
        { id: 'd', text: 'Dejar vencer la materia prima.' }
      ],
      correctOptionId: 'a',
      explanation: 'El costo integral de inventarios pondera ahorro por volumen contra costos de mantener y financiar stock excesivo.',
      competencyStandard: 'Gestión Económica de Inventarios.'
    },
    {
      scenario: 'La dirección quiere fijar precios estratégicos con conciencia social y competitiva.',
      question: '¿Por qué no basta con sumar "costo + margen fijo" sin mirar el mercado?',
      options: [
        { id: 'a', text: 'Porque el precio también responde al valor percibido por el cliente y competencia (enfoque Target Costing).' },
        { id: 'b', text: 'Porque los costos no importan en la empresa.' },
        { id: 'c', text: 'Porque la ley prohíbe calcular márgenes.' },
        { id: 'd', text: 'Porque se debe vender siempre por debajo del costo.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Costeo Objetivo (Target Costing) parte del precio competitivo de mercado y optimiza procesos para asegurar el margen deseado.',
      competencyStandard: 'Target Costing y Estrategia de Precios.'
    },
    {
      scenario: 'Al diseñar un proyecto de inversión sostenible (ej. paneles solares en planta), cómo integrar beneficios ambientales y financieros.',
      question: '¿Qué evaluación respalda mejor la inversión ante socios?',
      options: [
        { id: 'a', text: 'Cuantificar ahorro mensual en tarifa eléctrica (VPN/TIR) junto con reducción de huella de carbono e incentivos tributarios.' },
        { id: 'b', text: 'Presentar solo fotos sin cifras financieras.' },
        { id: 'c', text: 'Ignorar los beneficios tributarios de energías limpias.' },
        { id: 'd', text: 'Ocultar el costo de la inversión inicial.' }
      ],
      correctOptionId: 'a',
      explanation: 'La evaluación integral combina flujo financiero descontado (VPN/TIR), beneficios fiscales y valor ambiental.',
      competencyStandard: 'Evaluación Integral de Proyectos de Inversión.'
    }
  ],
  Convergente: [
    {
      scenario: 'Un producto se vende a $50.000 por unidad, su Costo Variable unitario es $30.000 y los Costos Fijos mensuales ascienden a $12.000.000.',
      question: '¿Cuántas unidades debe vender mensualmente para alcanzar el Punto de Equilibrio?',
      options: [
        { id: 'a', text: '600 unidades ($12.000.000 / ($50.000 - $30.000)).' },
        { id: 'b', text: '400 unidades.' },
        { id: 'c', text: '240 unidades.' },
        { id: 'd', text: '1.000 unidades.' }
      ],
      correctOptionId: 'a',
      explanation: 'Margen de contribución unitario = $50.000 - $30.000 = $20.000. PE = Costos Fijos / MC = $12.000.000 / $20.000 = 600 unidades.',
      competencyStandard: 'Análisis Costo-Volumen-Utilidad (Punto de Equilibrio).'
    },
    {
      scenario: 'El Kardex inicia con 10 unidades a $10.000 c/u ($100.000) y se compran 10 unidades adicionales a $14.000 c/u ($140.000). Luego se venden 8 unidades.',
      question: 'Bajo el método de Promedio Ponderado, ¿cuál es el costo unitario y el costo de venta de las 8 unidades?',
      options: [
        { id: 'a', text: 'Costo unitario $12.000; Costo de venta $96.000.' },
        { id: 'b', text: 'Costo unitario $10.000; Costo de venta $80.000.' },
        { id: 'c', text: 'Costo unitario $14.000; Costo de venta $112.000.' },
        { id: 'd', text: 'Costo unitario $12.500; Costo de venta $100.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Promedio = ($100.000 + $140.000) / 20 = $12.000/u. Venta 8 u × $12.000 = $96.000.',
      competencyStandard: 'Método de Valuación Promedio Ponderado.'
    },
    {
      scenario: 'En una orden de producción de 200 muebles se consumen: Materia Prima Directa $8.000.000, Mano de Obra Directa $4.000.000 y CIF aplicados $2.000.000.',
      question: '¿Cuál es el Costo Primo total y el Costo Unitario de producción?',
      options: [
        { id: 'a', text: 'Costo Primo $12.000.000 (MPD+MOD); Costo Unitario $70.000 ($14.000.000 / 200).' },
        { id: 'b', text: 'Costo Primo $6.000.000; Costo Unitario $60.000.' },
        { id: 'c', text: 'Costo Primo $14.000.000; Costo Unitario $80.000.' },
        { id: 'd', text: 'Costo Primo $10.000.000; Costo Unitario $50.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Costo Primo = MPD + MOD ($12M). Costo Total = $14M / 200 = $70.000 por unidad.',
      competencyStandard: 'Elementos del Costo de Producción.'
    },
    {
      scenario: 'La empresa solicita un préstamo bancario de $60.000.000 para inversión a tasa efectiva del 1.5% mensual sobre saldo.',
      question: '¿Cuánto corresponde a gasto financiero por intereses en el primer mes?',
      options: [
        { id: 'a', text: '$900.000 ($60.000.000 × 1.5%).' },
        { id: 'b', text: '$90.000.' },
        { id: 'c', text: '$1.500.000.' },
        { id: 'd', text: '$450.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Interés primer periodo = Capital insoluto ($60.000.000) × tasa (0.015) = $900.000.',
      competencyStandard: 'Matemáticas Financieras y Financiación.'
    },
    {
      scenario: 'Un inventario registrado en libros por $25.000.000 tiene un Valor Neto Realizable (VNR: precio estimado de venta menos gastos de venta) de $21.500.000 por daño parcial.',
      question: 'Según las NIIF (NIC 2 / Sec. 13), ¿por qué valor debe quedar medido el inventario y qué ajuste ocurre?',
      options: [
        { id: 'a', text: 'Medido por $21.500.000 (menor entre costo y VNR), reconociendo un gasto por deterioro de $3.500.000.' },
        { id: 'b', text: 'Mantener $25.000.000 ocultando el deterioro.' },
        { id: 'c', text: 'Subir el valor a $28.500.000.' },
        { id: 'd', text: 'Eliminar el activo por completo a $0.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los inventarios se miden al menor entre el costo y el VNR; el deterioro de $3.500.000 afecta resultados.',
      competencyStandard: 'Deterioro de Inventarios NIIF.'
    }
  ],
  Asimilador: [
    {
      scenario: 'La contabilidad de costos clasifica los egresos según su comportamiento frente al volumen de producción.',
      question: '¿Cómo se comportan los Costos Fijos totales y los Costos Fijos unitarios al aumentar la producción dentro del rango relevante?',
      options: [
        { id: 'a', text: 'El Costo Fijo total permanece constante, mientras el Costo Fijo unitario disminuye al distribuirse entre más unidades.' },
        { id: 'b', text: 'Ambos aumentan proporcionalmente con cada unidad.' },
        { id: 'c', text: 'El Costo Fijo unitario siempre es cero.' },
        { id: 'd', text: 'El Costo Fijo total desaparece si se produce más.' }
      ],
      correctOptionId: 'a',
      explanation: 'La economía de escala reduce el costo fijo asignado por unidad al incrementar el volumen producido.',
      competencyStandard: 'Comportamiento de Costos Fijos y Variables.'
    },
    {
      scenario: 'Al diferenciar Costo de Gasto en la estructura de estados financieros:',
      question: '¿Cuál es la distinción conceptual precisa?',
      options: [
        { id: 'a', text: 'El Costo se asocia directamente a la producción o adquisición de bienes/servicios generadores de ingreso; el Gasto corresponde a administración, ventas y financiación del periodo.' },
        { id: 'b', text: 'El Costo nunca sale de la empresa y el Gasto siempre genera inventarios.' },
        { id: 'c', text: 'Son términos idénticos sin efecto en la Utilidad Bruta.' },
        { id: 'd', text: 'Los impuestos son costos directos de materia prima.' }
      ],
      correctOptionId: 'a',
      explanation: 'El costo de producción/venta determina la Utilidad Bruta; los gastos operacionales determinan la Utilidad Operacional (EBIT).',
      competencyStandard: 'Teoría de Costos y Estado de Resultados.'
    },
    {
      scenario: 'En contabilidad de fuentes de financiación, la empresa distingue entre pasivos financieros y patrimonio.',
      question: '¿Cuál es la diferencia estructural según las NIIF (NIC 32 / Sección 22)?',
      options: [
        { id: 'a', text: 'Un pasivo implica obligación contractual ineludible de entregar efectivo u otro activo; el patrimonio representa participación residual sin obligación de reembolso.' },
        { id: 'b', text: 'Los préstamos bancarios son patrimonio de los socios.' },
        { id: 'c', text: 'El capital social genera gasto deducible obligatorio mensual.' },
        { id: 'd', text: 'No existe diferencia jurídica ni financiera.' }
      ],
      correctOptionId: 'a',
      explanation: 'La existencia de obligación contractual de pago define el pasivo financiero frente al instrumento de patrimonio.',
      competencyStandard: 'Pasivo vs Patrimonio NIIF.'
    },
    {
      scenario: 'Para evaluar proyectos de inversión de largo plazo existen criterios dinámicos que consideran el valor del dinero en el tiempo.',
      question: '¿Qué indican el VPN (Valor Presente Neto) y la TIR (Tasa Interna de Retorno) cuando un proyecto es viable?',
      options: [
        { id: 'a', text: 'VPN > 0 y TIR superior a la tasa mínima de rendimiento o costo de capital (WACC / TIO).' },
        { id: 'b', text: 'VPN < 0 y TIR igual a cero.' },
        { id: 'c', text: 'TIR menor que la inflación anual.' },
        { id: 'd', text: 'VPN igual a la inversión inicial negativa.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un VPN positivo indica creación de valor por encima del costo de oportunidad del capital.',
      competencyStandard: 'Evaluación Financiera de Inversiones.'
    },
    {
      scenario: 'Dentro del control de inventarios bajo estándares internacionales NIIF:',
      question: '¿Qué fórmulas de cálculo del costo de inventarios son permitidas y cuál está prohibida?',
      options: [
        { id: 'a', text: 'Se permiten Identificación Específica, PEPS (FIFO) y Promedio Ponderado; está prohibido UEPS (LIFO).' },
        { id: 'b', text: 'Solo se permite UEPS (LIFO).' },
        { id: 'c', text: 'Está prohibido el Promedio Ponderado.' },
        { id: 'd', text: 'No existe ningún método regulado.' }
      ],
      correctOptionId: 'a',
      explanation: 'La NIC 2 / NIIF PYMES Sección 13 prohíben expresamente el método UEPS (LIFO).',
      competencyStandard: 'NIC 2 / NIIF PYMES Sección 13.'
    }
  ]
});

const rap3Diff = makeQuestions('c19_r3', {
  Acomodador: [
    {
      scenario: 'Al revisar el Balance de Prueba antes de emitir estados financieros, el débito total suma $150.400.000 y el crédito $149.900.000.',
      question: '¿Qué acción práctica inmediata debe ejecutarse antes de emitir el Estado de Situación Financiera?',
      options: [
        { id: 'a', text: 'Localizar el comprobante descuadrado de $500.000 mediante auditoría de asientos y corregir la partida doble.' },
        { id: 'b', text: 'Imprimir el balance descuadrado y enviarlo a bancos.' },
        { id: 'c', text: 'Crear una cuenta ficticia "Cuadre manual" por $500.000.' },
        { id: 'd', text: 'Cambiar el año fiscal.' }
      ],
      correctOptionId: 'a',
      explanation: 'Ningún estado financiero puede emitirse sin equilibrio exacto de partida doble en el balance de comprobación.',
      competencyStandard: 'Cierre y Emisión de Estados Financieros.'
    },
    {
      scenario: 'En el cierre mensual, el gasto de nómina del mes ya se causó pero las prestaciones sociales (prima, cesantías) aún no se habían provisionado.',
      question: '¿Qué ajuste operativo garantiza utilidad real antes de presentar el informe a gerencia?',
      options: [
        { id: 'a', text: 'Contabilizar el ajuste de causación mensual de provisiones de prestaciones sociales y vacaciones.' },
        { id: 'b', text: 'Esperar hasta diciembre para registrar todo el año de golpe.' },
        { id: 'c', text: 'Omitir las prestaciones porque no han salido de caja.' },
        { id: 'd', text: 'Registrarlas como activo diferido.' }
      ],
      correctOptionId: 'a',
      explanation: 'El principio de devengo obliga a reconocer mensualmente el pasivo estimado/consolidado de obligaciones laborales.',
      competencyStandard: 'Ajustes de Cierre Mensual NIIF.'
    },
    {
      scenario: 'El Estado de Resultados refleja utilidad contable alta, pero no hay efectivo suficiente en bancos para pagar la quincena de mañana.',
      question: '¿Qué reporte financiero inmediato debe revisar el gestor para diagnosticar y resolver la crisis de caja?',
      options: [
        { id: 'a', text: 'El Flujo de Caja / Estado de Flujos de Efectivo y el informe de edades de cartera vencida.' },
        { id: 'b', text: 'Únicamente la lista de activos fijos depreciados.' },
        { id: 'c', text: 'El manual de imagen corporativa.' },
        { id: 'd', text: 'El registro histórico de aportes iniciales.' }
      ],
      correctOptionId: 'a',
      explanation: 'Utilidad contable no equivale a liquidez; el flujo de efectivo identifica dónde está atrapado el dinero (ej. cartera o inventarios).',
      competencyStandard: 'Gestión de Liquidez y Flujo de Efectivo.'
    },
    {
      scenario: 'El presupuesto de gastos de ventas del primer trimestre presenta una desviación desfavorable del +35% en viáticos.',
      question: '¿Qué respuesta inmediata corresponde al control presupuestal?',
      options: [
        { id: 'a', text: 'Auditar los soportes de viaje por vendedor, identificar causas del sobrecosto y establecer topes de autorización previa.' },
        { id: 'b', text: 'Aumentar el presupuesto del resto de áreas sin investigar.' },
        { id: 'c', text: 'Dejar de comparar el presupuesto contra lo ejecutado.' },
        { id: 'd', text: 'Eliminar toda actividad comercial.' }
      ],
      correctOptionId: 'a',
      explanation: 'El análisis de variaciones presupuestales dispara acciones correctivas oportunas antes de agotar el presupuesto anual.',
      competencyStandard: 'Control Presupuestal Empresarial.'
    },
    {
      scenario: 'Al preparar el presupuesto maestro anual, el área de producción exige comprar materias primas antes de conocer la proyección de ventas.',
      question: '¿Qué paso práctico corrige la secuencia de planeación presupuestal?',
      options: [
        { id: 'a', text: 'Iniciar con el Presupuesto de Ventas como base para derivar el presupuesto de producción, compras y gastos.' },
        { id: 'b', text: 'Comprar al azar sin mirar demanda estimada.' },
        { id: 'c', text: 'Elaborar primero el flujo de caja sin ventas proyectadas.' },
        { id: 'd', text: 'Copiar el presupuesto de hace cinco años sin ajustar inflación.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Presupuesto de Ventas es el punto de partida técnico de todo el Presupuesto Maestro.',
      competencyStandard: 'Elaboración del Presupuesto Maestro.'
    }
  ],
  Divergente: [
    {
      scenario: 'Al presentar los Estados Financieros anuales a la asamblea de socios, varios inversionistas no contadores muestran confusión ante la jerga técnica.',
      question: '¿Qué práctica facilita una comunicación transparente y constructiva?',
      options: [
        { id: 'a', text: 'Acompañar los estados con Notas Revelatorias claras, gráficos de tendencias y análisis narrativo de causas y proyecciones.' },
        { id: 'b', text: 'Leer rápidamente 400 cuentas PUC sin explicar tendencias.' },
        { id: 'c', text: 'Entregar los informes en inglés sin traducir.' },
        { id: 'd', text: 'Omitir las notas a los estados financieros.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las Notas a los Estados Financieros forman parte integral de los reportes NIIF y dan contexto comprensible a las cifras.',
      competencyStandard: 'NIC 1 / NIIF PYMES Sección 3 Presentación.'
    },
    {
      scenario: 'Al presupuestar el próximo año, los gerentes de área tienden a "inflar" sus gastos estimados para tener holgura (holgura presupuestal).',
      question: '¿Qué metodología participativa fomenta presupuestos realistas y justificados?',
      options: [
        { id: 'a', text: 'Aplicar Presupuesto Base Cero (PBC) sustentando cada partida por objetivo y beneficio esperado en mesas técnicas.' },
        { id: 'b', text: 'Recortar 50% a todos a ciegas sin diálogo.' },
        { id: 'c', text: 'Aprobar cualquier cifra sin sustento.' },
        { id: 'd', text: 'Castigar a quienes ahorran presupuesto.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Presupuesto Base Cero obliga a justificar cada gasto desde cero según su aporte estratégico actual, no por inercia histórica.',
      competencyStandard: 'Presupuesto Base Cero y Participativo.'
    },
    {
      scenario: 'Una empresa familiar busca obtener financiamiento bancario para crecer, pero sus estados reflejan baja rentabilidad histórica por gastos personales mezclados.',
      question: '¿Cómo reconstruir la confianza financiera ante entidades externas?',
      options: [
        { id: 'a', text: 'Formalizar gobierno financiero, depurar gastos no operacionales y emitir estados financieros dictaminados bajo NIIF.' },
        { id: 'b', text: 'Presentar doble contabilidad al banco.' },
        { id: 'c', text: 'Ocultar pasivos vigentes en las notas.' },
        { id: 'd', text: 'Cambiar de razón social cada semestre.' }
      ],
      correctOptionId: 'a',
      explanation: 'La transparencia contable bajo NIIF abre acceso a crédito formal en mejores tasas y condiciones.',
      competencyStandard: 'Transparencia Financiera y Gobierno Corporativo.'
    },
    {
      scenario: 'El equipo comercial y el financiero discuten sobre la proyección de ventas para el presupuesto anual (Ventas es muy optimista, Finanzas muy conservador).',
      question: '¿Cómo lograr un presupuesto robusto que contemple la incertidumbre?',
      options: [
        { id: 'a', text: 'Modelar tres escenarios (Pesimista, Base/Realista y Optimista) con planes de contingencia asociados.' },
        { id: 'b', text: 'Dejar que gane quien grite más fuerte.' },
        { id: 'c', text: 'No elaborar presupuesto anual.' },
        { id: 'd', text: 'Fijar metas imposibles del +300% sin recursos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La presupuestación por escenarios prepara a la gerencia para ajustar gastos e inversiones según evolucione la demanda real.',
      competencyStandard: 'Planeación Financiera por Escenarios.'
    },
    {
      scenario: 'Para fortalecer la cultura de ahorro y eficiencia financiera en toda la planta:',
      question: '¿Qué iniciativa involucra positivamente a los colaboradores?',
      options: [
        { id: 'a', text: 'Socializar metas de costos de área comprensibles y reconocer equipos que logren eficiencias sin sacrificar calidad ni seguridad.' },
        { id: 'b', text: 'Apagar el aire acondicionado y las luces de seguridad industrial.' },
        { id: 'c', text: 'Retrasar el pago de nómina.' },
        { id: 'd', text: 'Mantener las metas financieras en secreto absoluto.' }
      ],
      correctOptionId: 'a',
      explanation: 'La pedagogía financiera interna alinea el trabajo operativo con la sostenibilidad económica.',
      competencyStandard: 'Cultura Financiera Organizacional.'
    }
  ],
  Convergente: [
    {
      scenario: 'En el Estado de Resultados: Ingresos Netos $200.000.000, Costo de Ventas $120.000.000, Gastos Operacionales $45.000.000 e Intereses/Impuestos $11.000.000.',
      question: '¿Cuál es la Utilidad Bruta y la Utilidad Neta del periodo?',
      options: [
        { id: 'a', text: 'Utilidad Bruta $80.000.000 y Utilidad Neta $24.000.000.' },
        { id: 'b', text: 'Utilidad Bruta $155.000.000 y Utilidad Neta $35.000.000.' },
        { id: 'c', text: 'Utilidad Bruta $80.000.000 y Utilidad Neta $35.000.000.' },
        { id: 'd', text: 'Utilidad Bruta $120.000.000 y Utilidad Neta $24.000.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Utilidad Bruta = 200M - 120M = $80M. Utilidad Operacional = 80M - 45M = $35M. Utilidad Neta = 35M - 11M = $24M.',
      competencyStandard: 'Estructura del Estado de Resultados Integral.'
    },
    {
      scenario: 'Una empresa tiene saldo inicial en caja de $5.000.000. Proyecta recaudos del mes por $40.000.000 y desembolsos operativos/financieros por $32.500.000.',
      question: '¿Cuál será el saldo final proyectado de caja del mes?',
      options: [
        { id: 'a', text: '$12.500.000 ($5M + $40M - $32.5M).' },
        { id: 'b', text: '$7.500.000.' },
        { id: 'c', text: '$45.000.000.' },
        { id: 'd', text: '$2.500.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'Flujo Neto = $40M - $32.5M = +$7.5M. Saldo Final = Saldo Inicial ($5M) + Flujo Neto ($7.5M) = $12.500.000.',
      competencyStandard: 'Presupuesto de Efectivo / Tesorería.'
    },
    {
      scenario: 'Se presupuestaron ventas de 2.000 unidades a $25.000 ($50.000.000), pero las ventas reales alcanzaron $55.000.000.',
      question: '¿Cuál fue el porcentaje de ejecución y variación presupuestal de ingresos?',
      options: [
        { id: 'a', text: 'Ejecución del 110% (Variación favorable de +$5.000.000 o +10%).' },
        { id: 'b', text: 'Ejecución del 90% (-10%).' },
        { id: 'c', text: 'Ejecución del 105% (+5%).' },
        { id: 'd', text: 'Ejecución del 120% (+20%).' }
      ],
      correctOptionId: 'a',
      explanation: 'Ejecución = (55M / 50M) × 100 = 110%, es decir +10% por encima de la meta.',
      competencyStandard: 'Control y Ejecución Presupuestal.'
    },
    {
      scenario: 'En el Estado de Flujos de Efectivo se reportan: Flujo de Operación +$30.000.000, Flujo de Inversión -$18.000.000 (compra de equipo) y Flujo de Financiación +$8.000.000 (crédito).',
      question: '¿Cuál fue la variación neta del efectivo en el periodo?',
      options: [
        { id: 'a', text: 'Aumento neto de +$20.000.000 (+30M - 18M + 8M).' },
        { id: 'b', text: '+$56.000.000.' },
        { id: 'c', text: '+$4.000.000.' },
        { id: 'd', text: '-$10.000.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'La variación neta del efectivo suma las tres actividades: 30 - 18 + 8 = +$20.000.000.',
      competencyStandard: 'NIC 7 Estado de Flujos de Efectivo.'
    },
    {
      scenario: 'Si se estima vender 1.200 unidades en marzo, el inventario final deseado es 300 unidades y el inventario inicial es 150 unidades:',
      question: '¿Cuántas unidades debe programar el Presupuesto de Producción para marzo?',
      options: [
        { id: 'a', text: '1.350 unidades (Ventas 1.200 + Inv. Final 300 - Inv. Inicial 150).' },
        { id: 'b', text: '1.050 unidades.' },
        { id: 'c', text: '1.500 unidades.' },
        { id: 'd', text: '1.650 unidades.' }
      ],
      correctOptionId: 'a',
      explanation: 'Producción requerida = Ventas presupuestadas + Inventario final deseado - Inventario inicial = 1200 + 300 - 150 = 1.350.',
      competencyStandard: 'Presupuesto de Producción.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Bajo NIIF para PYMES (Sección 3) y NIC 1, el conjunto completo de estados financieros comprende cinco componentes clave.',
      question: '¿Cuáles conforman el juego completo de estados financieros?',
      options: [
        { id: 'a', text: 'Situación Financiera, Resultado Integral, Cambios en el Patrimonio, Flujos de Efectivo y Notas Explicativas.' },
        { id: 'b', text: 'Solo Balance de Prueba y Kardex.' },
        { id: 'c', text: 'Extractos bancarios y facturas de venta.' },
        { id: 'd', text: 'Únicamente la Declaración de Renta y nómina.' }
      ],
      correctOptionId: 'a',
      explanation: 'Las NIIF establecen los cuatro estados cuantitativos básicos más las notas revelatorias de políticas y desgloses.',
      competencyStandard: 'NIC 1 / NIIF PYMES Sección 3.'
    },
    {
      scenario: 'El Estado de Flujos de Efectivo (NIC 7 / Sección 7) clasifica entradas y salidas en tres categorías.',
      question: '¿A qué actividad pertenece la compra de una bodega propia para uso operativo y a cuál el pago de dividendos a socios?',
      options: [
        { id: 'a', text: 'Compra de bodega: Actividad de Inversión; Pago de dividendos o abono a créditos: Actividad de Financiación.' },
        { id: 'b', text: 'Ambos son Actividades de Operación.' },
        { id: 'c', text: 'Compra de bodega es Financiación y dividendos es Inversión.' },
        { id: 'd', text: 'Ninguna aparece en el flujo de efectivo.' }
      ],
      correctOptionId: 'a',
      explanation: 'Adquisición de activos no corrientes es Inversión; transacciones con acreedores financieros y propietarios son Financiación.',
      competencyStandard: 'NIC 7 / NIIF PYMES Sección 7.'
    },
    {
      scenario: 'En el Estado de Situación Financiera se distingue entre Activo Corriente y Activo No Corriente.',
      question: '¿Cuál es el criterio temporal normativo para clasificar un activo o pasivo como Corriente?',
      options: [
        { id: 'a', text: 'Que se espere realizar, vender, consumir o liquidar dentro del ciclo normal de operación o en los 12 meses siguientes al cierre.' },
        { id: 'b', text: 'Que sea superior a 10 años.' },
        { id: 'c', text: 'Que pertenezca únicamente a socios fundadores.' },
        { id: 'd', text: 'Que tenga valor superior a $100 millones.' }
      ],
      correctOptionId: 'a',
      explanation: 'El horizonte de 12 meses (o ciclo operativo normal) define la liquidez/exigibilidad corriente frente al largo plazo.',
      competencyStandard: 'Clasificación Corriente vs No Corriente NIIF.'
    },
    {
      scenario: 'La estructura jerárquica del Presupuesto Maestro integra presupuestos operativos y financieros.',
      question: '¿Qué elementos integran el Presupuesto Financiero?',
      options: [
        { id: 'a', text: 'Presupuesto de Efectivo (Flujo de Caja), Presupuesto de Inversiones (CAPEX) y Estados Financieros Proyectados (Proforma).' },
        { id: 'b', text: 'Únicamente listas de asistencia.' },
        { id: 'c', text: 'Solo inventario físico de papelería.' },
        { id: 'd', text: 'Exclusivamente actas de asamblea.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los presupuestos operativos (ventas, producción, gastos) alimentan el presupuesto financiero y proformas.',
      competencyStandard: 'Presupuesto Maestro Empresarial.'
    },
    {
      scenario: 'Al comparar Presupuesto Rígido (Estático) contra Presupuesto Flexible:',
      question: '¿Qué ventaja ofrece el Presupuesto Flexible en control gerencial?',
      options: [
        { id: 'a', text: 'Ajusta automáticamente los costos variables esperados al nivel real de actividad alcanzado para comparar de forma justa.' },
        { id: 'b', text: 'Permite gastar sin límite ni autorización.' },
        { id: 'c', text: 'Elimina las metas de ventas.' },
        { id: 'd', text: 'Impide calcular variaciones.' }
      ],
      correctOptionId: 'a',
      explanation: 'El presupuesto flexible separa variaciones de volumen de variaciones de eficiencia o precio.',
      competencyStandard: 'Contabilidad Administrativa y Presupuestos.'
    }
  ]
});

const rap4Diff = makeQuestions('c19_r4', {
  Acomodador: [
    {
      scenario: 'El análisis de razones muestra que la Razón Corriente cayó de 1.8 a 0.85, poniendo en riesgo pagos de proveedores de corto plazo.',
      question: '¿Qué plan de choque financiero inmediato mejora la liquidez?',
      options: [
        { id: 'a', text: 'Acelerar recaudo de cartera vencida, liquidar inventario de baja rotación y reperfilar deuda de corto a largo plazo.' },
        { id: 'b', text: 'Comprar terrenos de contado vaciando la cuenta bancaria.' },
        { id: 'c', text: 'Repartir dividendos extraordinarios hoy en efectivo.' },
        { id: 'd', text: 'Dejar de facturar a los clientes.' }
      ],
      correctOptionId: 'a',
      explanation: 'Una razón corriente < 1 indica capital de trabajo neto negativo; urge convertir activos realizables en caja y extender vencimientos.',
      competencyStandard: 'Gestión de Capital de Trabajo y Liquidez.'
    },
    {
      scenario: 'La rotación de cartera pasó de 30 días a 78 días en el último trimestre.',
      question: '¿Qué acción operativa corrige de inmediato la demora en recaudos?',
      options: [
        { id: 'a', text: 'Segmentar mora por edades, activar cobranza preventiva antes del vencimiento y ofrecer descuentos controlados por pronto pago.' },
        { id: 'b', text: 'Suspender llamadas de cobro para no incomodar al cliente.' },
        { id: 'c', text: 'Borrar las cuentas por cobrar del balance.' },
        { id: 'd', text: 'Ampliar crédito a clientes en mora crítica.' }
      ],
      correctOptionId: 'a',
      explanation: 'Reducir los días de cartera libera capital de trabajo atrapado y reduce riesgo de incobrabilidad.',
      competencyStandard: 'Control de Cartera y Ciclo de Efectivo.'
    },
    {
      scenario: 'El Margen Bruto disminuyó 6 puntos porcentuales este mes frente al promedio del año.',
      question: '¿Qué revisión práctica inmediata explica la caída del margen?',
      options: [
        { id: 'a', text: 'Auditar incrementos en costo de materias primas, mermas de producción o descuentos comerciales excesivos en facturación.' },
        { id: 'b', text: 'Revisar únicamente el gasto de cafetería administrativa.' },
        { id: 'c', text: 'Cambiar la fecha del estado financiero.' },
        { id: 'd', text: 'Suponer que es un error de la impresora.' }
      ],
      correctOptionId: 'a',
      explanation: 'El Margen Bruto depende directamente de precios de venta netos y costos de ventas.',
      competencyStandard: 'Análisis de Rentabilidad Bruta.'
    },
    {
      scenario: 'El nivel de endeudamiento total alcanzó el 78% y los gastos financieros consumen casi toda la utilidad operativa.',
      question: '¿Qué medida práctica protege la solvencia de la empresa?',
      options: [
        { id: 'a', text: 'Frenar nueva deuda financiera, capitalizar utilidades o aportes de socios y abonar a créditos de mayor tasa.' },
        { id: 'b', text: 'Solicitar más créditos de consumo de tasa alta para pagar los actuales.' },
        { id: 'c', text: 'Ignorar las cuotas bancarias hasta el embargo.' },
        { id: 'd', text: 'Vender toda la maquinaria productiva sin reemplazo.' }
      ],
      correctOptionId: 'a',
      explanation: 'Reducir apalancamiento costoso mejora la cobertura de intereses y disminuye riesgo de insolvencia.',
      competencyStandard: 'Gestión de Endeudamiento y Solvencia.'
    },
    {
      scenario: 'Antes de presentar estados financieros definitivos ante junta de socios, el gerente solicita revisar indicadores de alerta.',
      question: '¿Qué herramienta resume salud financiera en una sola vista?',
      options: [
        { id: 'a', text: 'Un Tablero de Control Financiero con semaforización de Liquidez, Endeudamiento, Rotación, EBITDA y ROE.' },
        { id: 'b', text: 'Un listado alfabético de facturas emitidas.' },
        { id: 'c', text: 'El manual de archivo físico.' },
        { id: 'd', text: 'Una copia de la cédula de los empleados.' }
      ],
      correctOptionId: 'a',
      explanation: 'Un tablero financiero integral combina liquidez, actividad, endeudamiento y rentabilidad para decisiones ejecutivas.',
      competencyStandard: 'Tableros de Indicadores Financieros.'
    }
  ],
  Divergente: [
    {
      scenario: 'Dos empresas tienen exactamente la misma Utilidad Neta de $50 millones, pero la Empresa A vende $250 millones y la Empresa B vende $1.000 millones.',
      question: '¿Qué análisis comparativo permite interpretar la diferencia real entre ambas?',
      options: [
        { id: 'a', text: 'El Análisis Vertical de Márgenes: A logra 20% de margen neto siendo mucho más rentable por peso vendido que B (5%).' },
        { id: 'b', text: 'Concluir que ambas tienen exactamente la misma eficiencia.' },
        { id: 'c', text: 'Afirmar que B es cuatro veces más eficiente en margen.' },
        { id: 'd', text: 'Omitir las ventas del análisis.' }
      ],
      correctOptionId: 'a',
      explanation: 'Los porcentajes relativos (análisis vertical y márgenes) normalizan escalas permitiendo comparabilidad justa.',
      competencyStandard: 'Análisis Vertical y Comparabilidad Financiera.'
    },
    {
      scenario: 'Al evaluar si abrir una nueva sucursal, la junta observa solo las ventas estimadas sin considerar inversión necesaria ni capital de trabajo.',
      question: '¿Qué perspectiva enriquece el análisis de los socios?',
      options: [
        { id: 'a', text: 'Evaluar el ROI / ROA y flujo de caja libre incremental para medir qué tan productivos serán los activos invertidos.' },
        { id: 'b', text: 'Abrir la sucursal únicamente porque el local es bonito.' },
        { id: 'c', text: 'Ignorar los costos de arrendamiento y nómina.' },
        { id: 'd', text: 'Medir solo el número de seguidores en redes sociales.' }
      ],
      correctOptionId: 'a',
      explanation: 'La rentabilidad sobre la inversión y activos (ROA/ROI) vincula utilidad con el capital requerido para generarla.',
      competencyStandard: 'Rentabilidad sobre Activos y Capital.'
    },
    {
      scenario: 'En una pyme comercial, la Prueba Ácida es mucho menor que la Razón Corriente (ej. Razón Corriente 2.2 vs Prueba Ácida 0.6).',
      question: '¿Qué diagnóstico integral revela esa brecha?',
      options: [
        { id: 'a', text: 'Excesiva concentración de liquidez en inventarios de lenta realización; si no se venden rápido habrá estrés de caja.' },
        { id: 'b', text: 'Exceso de dinero ocioso en cuentas bancarias.' },
        { id: 'c', text: 'Ausencia total de pasivos.' },
        { id: 'd', text: 'Error automático en la suma de activos fijos.' }
      ],
      correctOptionId: 'a',
      explanation: 'La diferencia entre Razón Corriente y Prueba Ácida mide el peso crítico de los inventarios dentro del activo corriente.',
      competencyStandard: 'Interpretación de Liquidez (Prueba Ácida).'
    },
    {
      scenario: 'La gerencia busca equilibrar crecimiento rápido con sostenibilidad financiera (Crecimiento Sostenible).',
      question: '¿Por qué crecer en ventas sin capital de trabajo suficiente puede quebrar una empresa?',
      options: [
        { id: 'a', text: 'Porque exige financiar más cartera e inventarios antes de recaudar, generando asfixia de efectivo (overtrading).' },
        { id: 'b', text: 'Porque vender más siempre reduce las ganancias brutas.' },
        { id: 'c', text: 'Porque los clientes pagan por adelantado el doble siempre.' },
        { id: 'd', text: 'Porque las ventas no afectan la cartera ni inventarios.' }
      ],
      correctOptionId: 'a',
      explanation: 'El sobreapalancamiento operativo (overtrading) ocurre cuando el crecimiento excede la capacidad de caja para sostener capital de trabajo.',
      competencyStandard: 'Capital de Trabajo Neto Operativo (KTNO).'
    },
    {
      scenario: 'Al comunicar el indicador EBITDA al equipo directivo no financiero:',
      question: '¿Cómo explicar su utilidad práctica en términos sencillos?',
      options: [
        { id: 'a', text: 'Muestra la capacidad operativa pura del negocio para generar caja antes de intereses, impuestos, depreciaciones y amortizaciones.' },
        { id: 'b', text: 'Es exactamente el dinero libre en la caja menor hoy.' },
        { id: 'c', text: 'Representa el total de impuestos pagados a la DIAN.' },
        { id: 'd', text: 'Es el valor comercial de la marca.' }
      ],
      correctOptionId: 'a',
      explanation: 'El EBITDA aísla el desempeño operativo medular de la estructura financiera, tributaria y partidas no monetarias.',
      competencyStandard: 'Análisis EBITDA y Generación de Caja.'
    }
  ],
  Convergente: [
    {
      scenario: 'Una empresa presenta Activo Corriente $180.000.000 (incluye Inventarios por $60.000.000) y Pasivo Corriente $100.000.000.',
      question: '¿Cuál es su Razón Corriente y su Prueba Ácida?',
      options: [
        { id: 'a', text: 'Razón Corriente 1.80 y Prueba Ácida 1.20.' },
        { id: 'b', text: 'Razón Corriente 1.20 y Prueba Ácida 1.80.' },
        { id: 'c', text: 'Razón Corriente 0.80 y Prueba Ácida 0.60.' },
        { id: 'd', text: 'Razón Corriente 2.40 y Prueba Ácida 1.00.' }
      ],
      correctOptionId: 'a',
      explanation: 'Razón Corriente = 180M / 100M = 1.80. Prueba Ácida = (180M - 60M) / 100M = 120M / 100M = 1.20.',
      competencyStandard: 'Indicadores de Liquidez Financiera.'
    },
    {
      scenario: 'En el año 2025 la empresa tuvo Activos Totales por $500.000.000, Pasivos Totales por $300.000.000, Patrimonio $200.000.000 y Utilidad Neta de $40.000.000.',
      question: '¿Cuál es el Nivel de Endeudamiento Total y la Rentabilidad sobre el Patrimonio (ROE)?',
      options: [
        { id: 'a', text: 'Endeudamiento 60% ($300M / $500M) y ROE 20% ($40M / $200M).' },
        { id: 'b', text: 'Endeudamiento 40% y ROE 8%.' },
        { id: 'c', text: 'Endeudamiento 60% y ROE 8%.' },
        { id: 'd', text: 'Endeudamiento 150% y ROE 13.3%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Endeudamiento = Pasivo / Activo = 300/500 = 60%. ROE = Utilidad Neta / Patrimonio = 40/200 = 20%.',
      competencyStandard: 'Razones de Endeudamiento y Rentabilidad (ROE).'
    },
    {
      scenario: 'Las ventas a crédito del año fueron $720.000.000 y el saldo promedio de Cuentas por Cobrar es $90.000.000 (año comercial de 360 días).',
      question: '¿Cuál es la Rotación de Cartera en veces y en días promedio de cobro?',
      options: [
        { id: 'a', text: '8 veces al año; 45 días promedio de cobro (360 / 8).' },
        { id: 'b', text: '12 veces al año; 30 días.' },
        { id: 'c', text: '6 veces al año; 60 días.' },
        { id: 'd', text: '4 veces al año; 90 días.' }
      ],
      correctOptionId: 'a',
      explanation: 'Rotación = 720M / 90M = 8 veces. Días = 360 / 8 = 45 días.',
      competencyStandard: 'Indicadores de Actividad y Rotación.'
    },
    {
      scenario: 'En análisis horizontal, el Gasto de Administración pasó de $40.000.000 en 2024 a $50.000.000 en 2025.',
      question: '¿Cuál fue la variación absoluta y la variación relativa porcentual?',
      options: [
        { id: 'a', text: 'Variación absoluta +$10.000.000 y variación relativa +25%.' },
        { id: 'b', text: 'Variación absoluta +$10.000.000 y variación relativa +20%.' },
        { id: 'c', text: 'Variación absoluta -$10.000.000 y variación relativa -25%.' },
        { id: 'd', text: 'Variación absoluta +$50.000.000 y variación relativa +125%.' }
      ],
      correctOptionId: 'a',
      explanation: 'Absoluta = 50M - 40M = +$10M. Relativa = (10M / 40M) × 100 = +25%.',
      competencyStandard: 'Análisis Financiero Horizontal.'
    },
    {
      scenario: 'En el año la empresa logró Utilidad Operacional (EBIT) de $70.000.000, y registró Gasto por Depreciaciones y Amortizaciones por $15.000.000.',
      question: '¿A cuánto asciende el EBITDA del periodo?',
      options: [
        { id: 'a', text: '$85.000.000 ($70.000.000 + $15.000.000).' },
        { id: 'b', text: '$55.000.000.' },
        { id: 'c', text: '$70.000.000.' },
        { id: 'd', text: '$15.000.000.' }
      ],
      correctOptionId: 'a',
      explanation: 'EBITDA = Utilidad Operacional + Depreciaciones + Amortizaciones = $70M + $15M = $85.000.000.',
      competencyStandard: 'Cálculo de EBITDA Financiero.'
    }
  ],
  Asimilador: [
    {
      scenario: 'Las metodologías clásicas de Diagnóstico Financiero incluyen Análisis Vertical y Análisis Horizontal.',
      question: '¿Cuál es la diferencia conceptual y estructural entre ambos?',
      options: [
        { id: 'a', text: 'El Vertical evalúa la participación porcentual de cada cuenta dentro de un mismo periodo (estático); el Horizontal compara cambios de un periodo a otro (dinámico).' },
        { id: 'b', text: 'El Vertical compara 5 años y el Horizontal solo un día.' },
        { id: 'c', text: 'Ambos calculan exactamente la misma fórmula.' },
        { id: 'd', text: 'El Análisis Horizontal no usa cifras monetarias.' }
      ],
      correctOptionId: 'a',
      explanation: 'El análisis vertical muestra estructura porcentual (ej. % de cada gasto sobre ventas); el horizontal muestra tendencias interanuales.',
      competencyStandard: 'Técnicas de Análisis Financiero.'
    },
    {
      scenario: 'El Ciclo de Conversión de Efectivo (CCE) integra tres indicadores operativos de rotación en días.',
      question: '¿Cuál es la fórmula estructural del Ciclo de Conversión de Efectivo?',
      options: [
        { id: 'a', text: 'CCE = Días de Inventario + Días de Cuentas por Cobrar - Días de Cuentas por Pagar.' },
        { id: 'b', text: 'CCE = Días de Inventario + Días de Cuentas por Pagar.' },
        { id: 'c', text: 'CCE = Ventas / Patrimonio.' },
        { id: 'd', text: 'CCE = Activos Fijos - Pasivos de Largo Plazo.' }
      ],
      correctOptionId: 'a',
      explanation: 'Mide los días en que la empresa financia con recursos propios su operación desde que paga al proveedor hasta que recauda del cliente.',
      competencyStandard: 'Ciclo de Conversión de Efectivo.'
    },
    {
      scenario: 'El Sistema DuPont descompone la Rentabilidad sobre el Patrimonio (ROE) en tres palancas gerenciales.',
      question: '¿Cuáles son esos tres factores del análisis DuPont?',
      options: [
        { id: 'a', text: 'Margen Neto (eficiencia operativa) × Rotación de Activos (eficiencia comercial) × Multiplicador de Apalancamiento (estructura financiera).' },
        { id: 'b', text: 'Caja + Bancos + Inventarios.' },
        { id: 'c', text: 'IVA + Retefuente + ICA.' },
        { id: 'd', text: 'Sueldos + Prima + Vacaciones.' }
      ],
      correctOptionId: 'a',
      explanation: 'DuPont permite identificar si el ROE proviene de rentabilidad en ventas, uso ágil de activos o apalancamiento con deuda.',
      competencyStandard: 'Modelo DuPont de Rentabilidad.'
    },
    {
      scenario: 'En administración de capital de trabajo, el Capital de Trabajo Neto Operativo (KTNO) se enfoca en las partidas operativas medulares.',
      question: '¿Cómo se define el KTNO?',
      options: [
        { id: 'a', text: 'KTNO = Cuentas por Cobrar + Inventarios - Cuentas por Pagar a Proveedores de bienes/servicios.' },
        { id: 'b', text: 'KTNO = Activos Fijos + Terrenos.' },
        { id: 'c', text: 'KTNO = Capital Social + Reservas.' },
        { id: 'd', text: 'KTNO = Total Ingresos - Impuestos.' }
      ],
      correctOptionId: 'a',
      explanation: 'El KTNO cuantifica los recursos netos requeridos para sostener el ciclo operativo diario de cartera e inventario descontando crédito de proveedores.',
      competencyStandard: 'Finanzas Corporativas: KTNO.'
    },
    {
      scenario: 'Los indicadores financieros se agrupan técnicamente en cuatro grandes familias diagnósticas.',
      question: '¿Cuáles son esas cuatro categorías tradicionales de razones financieras?',
      options: [
        { id: 'a', text: 'Liquidez, Actividad (Rotación), Endeudamiento (Apalancamiento) y Rentabilidad.' },
        { id: 'b', text: 'Clima, Ventas, Publicidad y Archivo.' },
        { id: 'c', text: 'Nómina, Contratación, Inducción y Retiro.' },
        { id: 'd', text: 'PESTEL, Porter, DOFA y SIPOC.' }
      ],
      correctOptionId: 'a',
      explanation: 'Esta taxonomía cubre corto plazo (liquidez/actividad) y sostenibilidad estructural (endeudamiento/rentabilidad).',
      competencyStandard: 'Diagnóstico Financiero Empresarial.'
    }
  ]
});

export const COMP_210301019: CompetencyDefinition = {
  id: '210301019',
  code: '210301019',
  name: 'CONTABILIZAR LOS RECURSOS DE OPERACIÓN, INVERSIÓN Y FINANCIACIÓN DE ACUERDO CON LAS NORMAS Y POLÍTICAS ORGANIZACIONALES',
  shortName: 'Contabilidad, Costos y Finanzas',
  area: 'Gestión Contable y Financiera (NIIF)',
  description: 'Registro de transacciones contables bajo NIIF e impuestos, costeo y valuación de inventarios, emisión de estados financieros y presupuestos, y análisis de razones financieras.',
  program: 'Tecnólogo en Gestión Empresarial',
  programCode: '621201',
  level: 'Tecnólogo',
  institution: 'SERVICIO NACIONAL DE APRENDIZAJE - SENA',
  totalHours: 160,
  passingScorePercentage: 70,
  normativeStandards: ['Ley 1314/2009 y DUR 2420/2015 (NIIF PYMES)', 'PUC Colombia', 'Estatuto Tributario (IVA/Retefuente)', 'NIC 1, NIC 2 y NIC 7'],
  raps: [
    {
      id: 'rap1',
      code: 'RAP 01',
      shortName: 'Fundamentos, PUC e Impuestos',
      title: 'RAP 1: Fundamentos Contables, Soportes e Impuestos',
      learningOutcome: 'Clasificar y registrar transacciones comerciales con sus soportes contables, dinámica del PUC, IVA, retención en la fuente y conciliación bancaria bajo NIIF.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Ecuación Patrimonial, Partida Doble, Clases PUC (1-6), Facturación Electrónica, IVA/Retefuente, Depreciación Línea Recta y Conciliación Bancaria.',
      topics: [
        {
          id: 'c19_t1_1',
          title: '1. Ecuación Patrimonial, Partida Doble y PUC',
          subtitle: 'Base estructural del registro contable colombiano',
          keyConcept: 'Todo hecho económico afecta al menos dos cuentas manteniendo en equilibrio Activo = Pasivo + Patrimonio bajo el principio de devengo.',
          content: [
            'Naturaleza Débito (aumentan en el Debe): Activos (1), Gastos (5) y Costos (6/7).',
            'Naturaleza Crédito (aumentan en el Haber): Pasivos (2), Patrimonio (3) e Ingresos (4).',
            'Convergencia NIIF (Ley 1314/2009): Grupo 1 NIIF Plenas, Grupo 2 NIIF PYMES y Grupo 3 Contabilidad Simplificada.'
          ],
          normativeReference: 'Ley 1314 de 2009 y DUR 2420 de 2015.'
        },
        {
          id: 'c19_t1_2',
          title: '2. Soportes Legales, IVA y Retención en la Fuente',
          subtitle: 'Cumplimiento tributario y control interno de caja',
          keyConcept: 'Las operaciones deben respaldarse con factura electrónica validada o documento soporte para reconocer IVA descontable y retenciones practicadas.',
          content: [
            'IVA Neto por Pagar: IVA Generado en ventas - IVA Descontable en compras gravadas.',
            'Retención en la Fuente: Recaudo anticipado de renta/ICA/IVA descontado al pagar al proveedor.',
            'Conciliación Bancaria: Ajustar partidas pendientes entre libros contables y extracto bancario (GMF, comisiones).'
          ],
          normativeReference: 'Estatuto Tributario Art. 617 y 771-2.'
        }
      ],
      questions: rap1Diff.Convergente,
      differentiatedQuestions: rap1Diff,
      simulator: {
        title: 'Simulador de Clasificación Contable y Naturaleza PUC',
        subtitle: 'Clasifique cada cuenta o hecho económico en su elemento NIIF y naturaleza',
        instruction: 'Asigne cada partida contable a Activo (Débito), Pasivo/Patrimonio (Crédito) o Resultado Operacional (Ingresos/Gastos):',
        categories: [
          { id: 'activo', label: 'Activo (Clase 1 · Débito)', shortLabel: 'Activo', description: 'Recursos controlados con beneficios económicos futuros', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'pasivo_pat', label: 'Pasivo / Patrimonio (2-3 · Crédito)', shortLabel: 'Pasivo/Patrimonio', description: 'Obligaciones con terceros y aportes/reservas de socios', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'resultado', label: 'Resultados (4-5-6)', shortLabel: 'Ingresos/Gastos', description: 'Cuentas nominales de operación del periodo', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Saldo disponible en Bancos Nacionales (1110) y Cuentas por Cobrar a Clientes (1305).', category: 'activo', feedback: '¡Correcto! Son recursos controlados y derechos de cobro (Activo - naturaleza débito).' },
          { id: '2', prompt: 'Retención en la Fuente por Pagar (2365) y Obligaciones Financieras con bancos (2105).', category: 'pasivo_pat', feedback: '¡Exacto! Son obligaciones presentes por pagar (Pasivo - naturaleza crédito).' },
          { id: '3', prompt: 'Comisiones bancarias, GMF (4x1000) y Gasto por Depreciación mensual de equipos.', category: 'resultado', feedback: '¡Muy bien! Son gastos del periodo reconocidos en el Estado de Resultados (Clase 5).' },
          { id: '4', prompt: 'Aportes Sociales de los socios y Utilidades Acumuladas en el Patrimonio (Clase 3).', category: 'pasivo_pat', feedback: '¡Correcto! Pertenecen al Patrimonio Neto con naturaleza crédito.' },
          { id: '5', prompt: 'Maquinaria y Equipo en planta incluyendo costos de instalación técnica (PPyE 1520).', category: 'activo', feedback: '¡Exacto! Forma parte de los activos no corrientes de la organización.' },
          { id: '6', prompt: 'Ingresos operacionales por venta de mercancías devengadas en el mes (4135).', category: 'resultado', feedback: '¡Correcto! Es una cuenta nominal de resultado que se cierra al final del ejercicio.' }
        ]
      }
    },
    {
      id: 'rap2',
      code: 'RAP 02',
      shortName: 'Costos, Inventarios y PPyE',
      title: 'RAP 2: Costeo de Operaciones, Inventarios e Inversiones',
      learningOutcome: 'Calcular costos de producción y punto de equilibrio, valuar inventarios bajo NIIF (PEPS/Promedio) y evaluar proyectos de inversión (VPN/TIR).',
      durationHours: 40,
      accentColor: '#007832',
      evaluationKeyContent: 'Elementos del Costo (MPD, MOD, CIF), Costeo ABC, PEPS vs Promedio Ponderado, VNR, Punto de Equilibrio, PPyE y VPN/TIR.',
      topics: [
        {
          id: 'c19_t2_1',
          title: '1. Elementos del Costo y Punto de Equilibrio',
          subtitle: 'Estructura productiva y análisis Costo-Volumen-Utilidad',
          keyConcept: 'El costo de producción suma MPD + MOD + CIF; el Punto de Equilibrio indica cuántas unidades cubren exactamente costos fijos y variables.',
          content: [
            'Costo Primo: Materia Prima Directa + Mano de Obra Directa.',
            'Costeo ABC: Distribuye Costos Indirectos (CIF) según inductores reales de actividad.',
            'Punto de Equilibrio (Unidades): Costos Fijos Totales / (Precio Unitario - Costo Variable Unitario).'
          ],
          normativeReference: 'Contabilidad de Costos Gerencial.'
        },
        {
          id: 'c19_t2_2',
          title: '2. Valuación de Inventarios (NIC 2) e Inversiones',
          subtitle: 'Kardex PEPS/Promedio, VNR y criterios VPN/TIR',
          keyConcept: 'Las NIIF permiten PEPS y Promedio Ponderado midiendo el inventario al menor entre costo y Valor Neto Realizable (VNR).',
          content: [
            'Desperdicio Anormal: Se lleva directo al gasto del periodo sin inflar el costo del inventario.',
            'PPyE (NIC 16): Incluye precio + fletes/instalación necesarios para operar.',
            'Inversiones: Un proyecto crea valor cuando VPN > 0 y TIR > Costo de Capital.'
          ],
          normativeReference: 'NIC 2 / NIIF PYMES Sección 13 y 17.'
        }
      ],
      questions: rap2Diff.Convergente,
      differentiatedQuestions: rap2Diff,
      simulator: {
        title: 'Simulador de Costos, Inventarios e Inversiones NIIF',
        subtitle: 'Clasifique cada partida de operación o inversión según su tratamiento contable',
        instruction: 'Determine si cada elemento corresponde a Costo Capitalizable (Inventario/PPyE), Costo/Gasto del Periodo o Criterio de Decisión Financiera:',
        categories: [
          { id: 'capitalizable', label: 'Activo / Costo Capitalizable', shortLabel: 'Capitalizable', description: 'Se suma al costo del inventario o Propiedad Planta y Equipo', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'gasto_periodo', label: 'Gasto / Deterioro del Periodo', shortLabel: 'Gasto Periodo', description: 'Afecta directamente resultados sin incrementar activos', colorClass: 'bg-rose-50 border-rose-300 text-rose-900' },
          { id: 'decision', label: 'Criterio de Viabilidad / Equilibrio', shortLabel: 'Decisión/CVU', description: 'Herramienta gerencial para fijar precios, volumen o inversión', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' }
        ],
        items: [
          { id: '1', prompt: 'Flete e instalación técnica indispensable para dejar operando una máquina nueva en planta.', category: 'capitalizable', feedback: '¡Correcto! Se integra al costo inicial de la maquinaria (NIC 16 / Sec. 17).' },
          { id: '2', prompt: 'Desperdicio anormal de tela del 11% generado por descalibración en la línea de corte.', category: 'gasto_periodo', feedback: '¡Exacto! El desperdicio anormal se reconoce como gasto del periodo según NIC 2.' },
          { id: '3', prompt: 'Calcular cuántas unidades cubren $12M de costos fijos con margen de contribución de $20.000/u.', category: 'decision', feedback: '¡Muy bien! Corresponde al análisis Costo-Volumen-Utilidad (Punto de Equilibrio = 600 u).' },
          { id: '4', prompt: 'Pérdida de $3.500.000 al ajustar inventario dañado desde su costo hacia su Valor Neto Realizable (VNR).', category: 'gasto_periodo', feedback: '¡Correcto! El deterioro de inventarios afecta inmediatamente el resultado del periodo.' },
          { id: '5', prompt: 'Costo unitario calculado por Promedio Ponderado en el Kardex para mercancía disponible para la venta.', category: 'capitalizable', feedback: '¡Exacto! Permanece en el activo Inventarios hasta el momento de su venta.' },
          { id: '6', prompt: 'Evaluar VPN > 0 y TIR superior al costo de capital antes de aprobar compra de paneles solares.', category: 'decision', feedback: '¡Correcto! Son criterios dinámicos de factibilidad financiera.' }
        ]
      }
    },
    {
      id: 'rap3',
      code: 'RAP 03',
      shortName: 'Estados Financieros y Presupuestos',
      title: 'RAP 3: Estados Financieros (NIIF) y Presupuesto Maestro',
      learningOutcome: 'Estructurar los estados financieros básicos bajo NIIF y formular presupuestos maestros operativos y de efectivo con control de variaciones.',
      durationHours: 40,
      accentColor: '#00324D',
      evaluationKeyContent: 'Juego Completo NIIF (ESF, ER, Flujos de Efectivo, Cambios Patrimonio, Notas), Corriente vs No Corriente, Presupuesto Maestro, Flexible y Base Cero.',
      topics: [
        {
          id: 'c19_t3_1',
          title: '1. Juego Completo de Estados Financieros NIIF',
          subtitle: 'Lectura estructurada de la situación financiera y desempeño',
          keyConcept: 'Los cinco componentes NIIF muestran patrimonio, rentabilidad devengada y movimientos reales de efectivo.',
          content: [
            'Estado de Situación Financiera: Activos (Corriente <=12m / No Corriente), Pasivos y Patrimonio.',
            'Estado de Resultados Integral: Ventas Netas -> Utilidad Bruta -> Utilidad Operacional (EBIT) -> Utilidad Neta.',
            'Estado de Flujos de Efectivo (NIC 7): Actividades de Operación, Inversión y Financiación.'
          ],
          normativeReference: 'NIC 1, NIC 7 y NIIF PYMES Secciones 3 a 8.'
        },
        {
          id: 'c19_t3_2',
          title: '2. Presupuesto Maestro, Base Cero y Control de Desviaciones',
          subtitle: 'Planeación operativa, flujo de caja y presupuesto flexible',
          keyConcept: 'El Presupuesto Maestro parte del presupuesto de ventas para proyectar producción, compras, flujo de caja y estados proforma.',
          content: [
            'Presupuesto de Producción: Ventas estimadas + Inventario final deseado - Inventario inicial.',
            'Presupuesto Base Cero: Justificar cada partida desde cero según prioridades vigentes.',
            'Escenarios y Presupuesto Flexible: Ajustar metas variables al volumen real ejecutado.'
          ],
          normativeReference: 'Planeación y Control Presupuestal SENA.'
        }
      ],
      questions: rap3Diff.Convergente,
      differentiatedQuestions: rap3Diff,
      simulator: {
        title: 'Simulador de Flujos de Efectivo y Estructura de Estados NIIF',
        subtitle: 'Clasifique cada partida en el Estado Financiero o Actividad de Flujo correcta',
        instruction: 'Asigne cada movimiento al bloque correspondiente del Estado de Flujos de Efectivo (Operación, Inversión o Financiación):',
        categories: [
          { id: 'operacion', label: 'Flujo de Operación', shortLabel: 'Operación', description: 'Cobros de ventas, pagos a proveedores, nómina e impuestos', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'inversion', label: 'Flujo de Inversión', shortLabel: 'Inversión', description: 'Compra o venta de activos fijos (PPyE), intangibles y títulos', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'financiacion', label: 'Flujo de Financiación', shortLabel: 'Financiación', description: 'Créditos bancarios, aportes de socios y pago de dividendos', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Recaudo en efectivo de $40.000.000 por facturas de clientes y pago quincenal de nómina.', category: 'operacion', feedback: '¡Correcto! Corresponde a actividades ordinarias generadoras de ingresos (Operación).' },
          { id: '2', prompt: 'Desembolso de $18.000.000 para adquirir un vehículo de reparto y una bodega.', category: 'inversion', feedback: '¡Exacto! Adquisición de activos productivos de largo plazo (Inversión).' },
          { id: '3', prompt: 'Desembolso recibido de banco por crédito a 36 meses y pago de dividendos a socios.', category: 'financiacion', feedback: '¡Muy bien! Modifica la estructura de deuda financiera y patrimonio (Financiación).' },
          { id: '4', prompt: 'Pago bimestral de IVA a la DIAN y compra de mercancía para la venta de contado.', category: 'operacion', feedback: '¡Correcto! Hace parte del giro operativo recurrente del negocio.' },
          { id: '5', prompt: 'Ingreso de efectivo por venta de una máquina usada reemplazada en planta.', category: 'inversion', feedback: '¡Exacto! Desinversión de Propiedad, Planta y Equipo (Inversión).' },
          { id: '6', prompt: 'Capitalización en efectivo realizada por nuevos inversionistas de la sociedad.', category: 'financiacion', feedback: '¡Correcto! Entrada de recursos propios procedentes de propietarios (Financiación).' }
        ]
      }
    },
    {
      id: 'rap4',
      code: 'RAP 04',
      shortName: 'Análisis Financiero y KPIs',
      title: 'RAP 4: Análisis e Interpretación Financiera Empresarial',
      learningOutcome: 'Diagnosticar la salud financiera organizacional aplicando análisis vertical/horizontal, razones de liquidez, actividad, endeudamiento, rentabilidad (DuPont) y KTNO.',
      durationHours: 40,
      accentColor: '#39A900',
      evaluationKeyContent: 'Análisis Vertical/Horizontal, Razón Corriente, Prueba Ácida, Rotación Cartera, Endeudamiento, ROE/ROA, DuPont, EBITDA, KTNO y CCE.',
      topics: [
        {
          id: 'c19_t4_1',
          title: '1. Análisis Vertical, Horizontal y Razones Financieras',
          subtitle: 'Lectura diagnóstica de liquidez, actividad y solvencia',
          keyConcept: 'Las razones financieras traducen estados contables en alertas de liquidez, eficiencia operativa, riesgo de deuda y retorno.',
          content: [
            'Liquidez: Razón Corriente = Activo Corriente / Pasivo Corriente; Prueba Ácida = (AC - Inventarios) / PC.',
            'Actividad: Rotación de Cartera = Ventas Crédito / CxC Promedio; Días = 360 / Rotación.',
            'Endeudamiento: Pasivo Total / Activo Total y Cobertura de Intereses.'
          ],
          normativeReference: 'Diagnóstico Financiero Corporativo.'
        },
        {
          id: 'c19_t4_2',
          title: '2. Rentabilidad (ROE/DuPont), EBITDA y KTNO',
          subtitle: 'Creación de valor y gestión del ciclo de efectivo',
          keyConcept: 'El sistema DuPont explica el ROE mediante margen neto, rotación de activos y apalancamiento; el KTNO mide el efectivo requerido para operar.',
          content: [
            'EBITDA: Utilidad Operacional + Depreciaciones + Amortizaciones (caja operativa bruta).',
            'KTNO: Cuentas por Cobrar + Inventarios - Proveedores.',
            'Ciclo de Conversión de Efectivo (CCE): Días Inventario + Días Cartera - Días Proveedores.'
          ],
          normativeReference: 'Gerencia Basada en Valor.'
        }
      ],
      questions: rap4Diff.Convergente,
      differentiatedQuestions: rap4Diff,
      simulator: {
        title: 'Simulador de Diagnóstico por Razones Financieras',
        subtitle: 'Identifique la familia de indicador adecuada para responder a cada problema gerencial',
        instruction: 'Asigne cada métrica financiera a su dimensión diagnóstica: Liquidez y Capital de Trabajo, Actividad / Eficiencia o Endeudamiento y Rentabilidad:',
        categories: [
          { id: 'liquidez', label: 'Liquidez y KTNO', shortLabel: 'Liquidez/KTNO', description: 'Capacidad de pago inmediato sin asfixia de caja', colorClass: 'bg-blue-50 border-blue-300 text-blue-900' },
          { id: 'actividad', label: 'Actividad y Rotación (CCE)', shortLabel: 'Actividad/CCE', description: 'Velocidad de cobro, inventario y pago en días', colorClass: 'bg-emerald-50 border-emerald-300 text-emerald-900' },
          { id: 'rent_end', label: 'Endeudamiento y Rentabilidad', shortLabel: 'Deuda/Rentabilidad', description: 'Estructura de deuda, EBITDA, Margen Neto, ROE y DuPont', colorClass: 'bg-amber-50 border-amber-300 text-amber-900' }
        ],
        items: [
          { id: '1', prompt: 'Medir Razón Corriente (1.80) y Prueba Ácida (1.20) para garantizar pago de proveedores este mes.', category: 'liquidez', feedback: '¡Correcto! Evalúa capacidad de cobertura de obligaciones a corto plazo.' },
          { id: '2', prompt: 'Detectar que los días promedio de cobro a clientes subieron de 30 a 78 días.', category: 'actividad', feedback: '¡Exacto! Mide la velocidad de rotación de cartera dentro del ciclo operativo.' },
          { id: '3', prompt: 'Descomponer el ROE del 20% mediante Margen Neto, Rotación de Activos y Multiplicador (DuPont).', category: 'rent_end', feedback: '¡Muy bien! Explica cómo la empresa genera retorno sobre el patrimonio de los socios.' },
          { id: '4', prompt: 'Calcular KTNO = CxC + Inventarios - Proveedores para evitar asfixia de caja al crecer ventas.', category: 'liquidez', feedback: '¡Correcto! Cuantifica el capital neto atrapado en la operación diaria.' },
          { id: '5', prompt: 'Evaluar Nivel de Endeudamiento del 78% frente a la capacidad de generación de EBITDA.', category: 'rent_end', feedback: '¡Exacto! Diagnostica solvencia estructural y riesgo financiero.' },
          { id: '6', prompt: 'Calcular Ciclo de Conversión de Efectivo = Días Inventario + Días Cartera - Días Proveedores.', category: 'actividad', feedback: '¡Correcto! Integra los plazos operativos de rotación del negocio.' }
        ]
      }
    }
  ]
};
