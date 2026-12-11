export type FinanceToolCategoryId =
  | 'conversion'
  | 'rates-analysis'
  | 'fees-transfers'
  | 'planning-tables';

export interface FinanceToolCategory {
  id: FinanceToolCategoryId;
  nameEs: string;
  descriptionEs: string;
}

export interface FinanceFormulaVariable {
  symbol: string;
  meaning: string;
}

export interface FinanceExampleBlock {
  title: string;
  note: string;
  inputs: string[];
  calculation: string;
  outcome: string;
}

export interface FinanceHowToUse {
  whatItDoes: string;
  whoShouldUse: string;
  requiredInfo: string[];
  steps: string[];
  howToUnderstand: string;
  commonMistakes: string[];
  limitations: string[];
}

export interface FinanceToolFaq {
  question: string;
  answer: string;
}

export type FinanceThumbnailVariant =
  | 'photo-usd-mxn'
  | 'photo-precio-dolar'
  | 'photo-transfer'
  | 'photo-historical'
  | 'photo-bank'
  | 'photo-multi'
  | 'svg-mxn-usd'
  | 'svg-fee'
  | 'svg-profit'
  | 'svg-percent'
  | 'svg-comparison'
  | 'svg-peso'
  | 'svg-custom-fx'
  | 'svg-table'
  | 'svg-rate-diff';

export interface FinanceToolMeta {
  slug: string;
  path: string;
  category: FinanceToolCategoryId;
  badgeEs: string;
  titleEs: string;
  shortTitleEs: string;
  seoTitle: string;
  metaDescription: string;
  shortIntro: string;
  thumbnailVariant: FinanceThumbnailVariant;
  thumbnailAlt: string;
  formulaExpression: string;
  formulaVariables: FinanceFormulaVariable[];
  example: FinanceExampleBlock;
  howToUse: FinanceHowToUse;
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
  faqs: FinanceToolFaq[];
}

export const FINANCE_TOOL_CATEGORIES: FinanceToolCategory[] = [
  {
    id: 'conversion',
    nameEs: 'Convertidores de Divisas',
    descriptionEs: 'Convierte dólares estadounidenses, pesos mexicanos y divisas internacionales con tipo de cambio real.',
  },
  {
    id: 'rates-analysis',
    nameEs: 'Precio del Dólar y Análisis',
    descriptionEs: 'Consulta el precio del dólar hoy en México, historial de cotizaciones, comparaciones y variaciones.',
  },
  {
    id: 'fees-transfers',
    nameEs: 'Comisiones, Bancos y Envíos',
    descriptionEs: 'Calcula comisiones ocultas, spreads bancarios, remesas de EE. UU. a México y ganancias cambiarias.',
  },
  {
    id: 'planning-tables',
    nameEs: 'Tablas y Diferenciales',
    descriptionEs: 'Genera tablas rápidas USD a MXN descargables en CSV y mide el impacto exacto entre dos tipos de cambio.',
  },
];

export const FINANCE_TOOLS: FinanceToolMeta[] = [
  {
    slug: 'usd-to-mxn-converter',
    path: '/finance/usd-to-mxn-converter',
    category: 'conversion',
    badgeEs: 'Convertidor Principal',
    titleEs: 'Convertidor de Dólares a Pesos Mexicanos (USD a MXN)',
    shortTitleEs: 'USD a MXN',
    seoTitle: 'Convertidor de Dólares a Pesos Mexicanos (USD a MXN) Hoy | RajInvestBox',
    metaDescription:
      'Convierte dólares estadounidenses (USD) a pesos mexicanos (MXN) al instante con tipo de cambio de referencia en vivo, opción manual, fórmula y tabla rápida.',
    shortIntro:
      'Convierte cualquier monto en dólares estadounidenses (USD) a pesos mexicanos (MXN) usando el tipo de cambio indicativo más reciente o tu propia cotización bancaria.',
    thumbnailVariant: 'photo-usd-mxn',
    thumbnailAlt: 'Billetes de dólares estadounidenses y pesos mexicanos junto a un convertidor de divisas USD a MXN',
    formulaExpression: 'Monto en MXN = Monto en USD × Tipo de Cambio (USD/MXN)',
    formulaVariables: [
      { symbol: 'Monto en USD', meaning: 'Cantidad en dólares estadounidenses que deseas convertir.' },
      { symbol: 'Tipo de Cambio (USD/MXN)', meaning: 'Cuántos pesos mexicanos equivalen a 1 dólar estadounidense.' },
      { symbol: 'Monto en MXN', meaning: 'Equivalente resultante en pesos mexicanos antes de comisiones bancarias.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de conversión USD a MXN',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Monto: $250.00 USD', 'Tipo de cambio ilustrativo: 18.0000 MXN por 1 USD'],
      calculation: '250 × 18.0000 = 4,500.00 MXN',
      outcome: 'Con un tipo de cambio ilustrativo de 18.00 MXN, $250 USD equivalen a $4,500.00 MXN antes de comisiones.',
    },
    howToUse: {
      whatItDoes:
        'Esta herramienta transforma de forma inmediata cualquier cantidad en dólares estadounidenses a pesos mexicanos utilizando el tipo de cambio de referencia obtenido vía API o una tasa manual que tú ingreses.',
      whoShouldUse:
        'Viajeros, compradores en tiendas internacionales, freelancers que cobran en dólares, familias que reciben remesas desde Estados Unidos e inversionistas en México.',
      requiredInfo: [
        'La cantidad exacta en dólares estadounidenses (USD) que quieres calcular.',
        'El tipo de cambio actual (cargado automáticamente) o la tasa específica de tu banco o casa de cambio.',
      ],
      steps: [
        'Verifica que el tipo de cambio indicativo en la parte superior esté actualizado o activa el modo manual si tienes la tasa de tu banco.',
        'Escribe el monto en dólares dentro del campo “Cantidad en USD” (o elige un acceso rápido como $100, $500 o $1,000 USD).',
        'Revisa de inmediato el equivalente exacto en pesos mexicanos (MXN) y la tasa inversa (1 MXN en USD).',
        'Usa el botón “Copiar resultado” para guardar la cifra o “Invertir” para pasar al convertidor de MXN a USD.',
      ],
      howToUnderstand:
        'El resultado principal muestra el valor bruto en pesos mexicanos al tipo de cambio interbancario o de referencia. Si cambias efectivo en ventanilla o pagas con tarjeta, tu banco puede aplicar una tasa distinta.',
      commonMistakes: [
        'Confundir el tipo de cambio interbancario con el precio de ventanilla bancaria, que incluye margen de compra-venta.',
        'Olvidar comisiones fijas de transferencia internacional o cargos por pago en moneda extranjera.',
        'Ingresar cantidades en pesos mexicanos en el campo diseñado para dólares.',
      ],
      limitations: [
        'Los datos de referencia provienen de fuentes oficiales/indicativas (como el Banco Central Europeo vía Frankfurter) y se actualizan en días hábiles.',
        'No incluye automáticamente comisiones ni spreads individuales de cada banco comercial.',
      ],
    },
    relatedToolSlugs: ['mxn-to-usd-converter', 'precio-del-dolar-hoy', 'dollar-exchange-fee-calculator', 'usd-mxn-conversion-table'],
    relatedArticleSlugs: ['como-convertir-dolares-a-pesos-mexicanos', 'precio-del-dolar-hoy-en-mexico-como-consultarlo'],
    faqs: [
      {
        question: '¿Cómo se calcula la conversión de dólares a pesos mexicanos?',
        answer: 'Se multiplica la cantidad de dólares (USD) por el tipo de cambio vigente de USD a MXN. Por ejemplo, si el dólar está en 18.00 MXN, 100 USD equivalen a 1,800 MXN.',
      },
      {
        question: '¿El tipo de cambio mostrado es el mismo que me dará mi banco?',
        answer: 'No necesariamente. La herramienta muestra una tasa de referencia de mercado. Los bancos y casas de cambio aplican su propio precio de compra y venta más posibles comisiones.',
      },
      {
        question: '¿Puedo usar mi propio tipo de cambio manual?',
        answer: 'Sí. Activa la opción “Usar tipo de cambio manual” en la barra superior para calcular con la cotización exacta de tu banco, casa de cambio o plataforma de envío.',
      },
    ],
  },
  {
    slug: 'mxn-to-usd-converter',
    path: '/finance/mxn-to-usd-converter',
    category: 'conversion',
    badgeEs: 'Conversión Inversa',
    titleEs: 'Convertidor de Pesos Mexicanos a Dólares (MXN a USD)',
    shortTitleEs: 'MXN a USD',
    seoTitle: 'Convertidor de Pesos Mexicanos a Dólares (MXN a USD) Hoy | RajInvestBox',
    metaDescription:
      'Convierte pesos mexicanos (MXN) a dólares estadounidenses (USD) al instante con tipo de cambio real, tasa inversa, opción manual y fórmula clara.',
    shortIntro:
      'Calcula cuántos dólares estadounidenses (USD) obtienes por tus pesos mexicanos (MXN) con el tipo de cambio indicativo actual o una tasa personalizada.',
    thumbnailVariant: 'svg-mxn-usd',
    thumbnailAlt: 'Ilustración financiera de conversión de pesos mexicanos MXN a dólares estadounidenses USD',
    formulaExpression: 'Monto en USD = Monto en MXN ÷ Tipo de Cambio (USD/MXN)',
    formulaVariables: [
      { symbol: 'Monto en MXN', meaning: 'Cantidad en pesos mexicanos que deseas convertir a dólares.' },
      { symbol: 'Tipo de Cambio (USD/MXN)', meaning: 'Precio de 1 dólar expresado en pesos mexicanos.' },
      { symbol: 'Monto en USD', meaning: 'Equivalente resultante en dólares estadounidenses.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de MXN a USD',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Monto: $18,000.00 MXN', 'Tipo de cambio ilustrativo: 18.0000 MXN por 1 USD'],
      calculation: '18,000 ÷ 18.0000 = 1,000.00 USD',
      outcome: 'Con un tipo de cambio ilustrativo de 18.00 MXN, $18,000 MXN equivalen a $1,000.00 USD.',
    },
    howToUse: {
      whatItDoes:
        'Divide tu cantidad en pesos mexicanos entre el tipo de cambio USD/MXN actual para indicarte exactamente cuántos dólares estadounidenses representa.',
      whoShouldUse:
        'Personas en México que planean viajar a Estados Unidos, pagar suscripciones en dólares, importar mercancía o ahorrar e invertir en activos denominados en USD.',
      requiredInfo: [
        'Tu presupuesto o saldo en pesos mexicanos (MXN).',
        'El tipo de cambio USD/MXN en vivo o el precio de venta del dólar de tu banco.',
      ],
      steps: [
        'Revisa el tipo de cambio USD/MXN cargado automáticamente o ingresa la tasa de venta de tu banco en modo manual.',
        'Escribe la cantidad en pesos mexicanos dentro del campo “Cantidad en MXN”.',
        'Consulta al instante el total en dólares (USD) y el valor unitario de 1 MXN en USD.',
        'Copia el resultado o presiona “Reiniciar” para calcular otro presupuesto.',
      ],
      howToUnderstand:
        'Cuando compras dólares con pesos en un banco mexicano, normalmente se te aplica el “tipo de cambio de venta” (más alto que la compra). A mayor tipo de cambio USD/MXN, menos dólares obtienes por la misma cantidad de pesos.',
      commonMistakes: [
        'Multiplicar pesos por el tipo de cambio USD/MXN en lugar de dividir.',
        'Usar el tipo de cambio de compra bancaria cuando en realidad vas a comprar dólares (debes usar el de venta).',
        'No considerar la comisión por disposición o pago internacional con tarjeta.',
      ],
      limitations: [
        'Muestra el valor indicativo sin spreads bancarios ni cargos por envío internacional.',
        'Si el tipo de cambio manual es cero o inválido, el cálculo se detiene para evitar errores de división.',
      ],
    },
    relatedToolSlugs: ['usd-to-mxn-converter', 'mexican-peso-converter', 'precio-del-dolar-hoy', 'bank-exchange-rate-comparison'],
    relatedArticleSlugs: ['como-convertir-dolares-a-pesos-mexicanos', 'diferencia-entre-tipo-de-cambio-de-compra-y-venta'],
    faqs: [
      {
        question: '¿Cómo convertir pesos mexicanos a dólares manualmente?',
        answer: 'Divide la cantidad de pesos mexicanos entre el precio actual de 1 dólar en pesos. Por ejemplo, $3,600 MXN entre 18.00 da $200 USD.',
      },
      {
        question: '¿Qué tipo de cambio aplica cuando compro dólares en México?',
        answer: 'Al cambiar pesos por dólares en un banco o casa de cambio, te corresponde el tipo de cambio de venta publicado por la institución.',
      },
      {
        question: '¿Cuántos dólares son 1,000 pesos mexicanos?',
        answer: 'Depende del tipo de cambio del día. Ingresa 1000 en la calculadora superior para ver la cifra exacta con la tasa de referencia actual.',
      },
    ],
  },
  {
    slug: 'precio-del-dolar-hoy',
    path: '/finance/precio-del-dolar-hoy',
    category: 'rates-analysis',
    badgeEs: 'Cotización Hoy',
    titleEs: 'Precio del Dólar Hoy en México (Tipo de Cambio USD/MXN)',
    shortTitleEs: 'Precio del Dólar Hoy',
    seoTitle: 'Precio del Dólar Hoy en México | Tipo de Cambio USD a MXN | RajInvestBox',
    metaDescription:
      'Consulta el precio del dólar hoy en México en pesos mexicanos (USD/MXN), variación diaria, tabla rápida de conversión, gráfica histórica y aviso sobre bancos.',
    shortIntro:
      'Consulta el tipo de cambio de referencia USD/MXN actualizado, su variación frente a la jornada hábil anterior, equivalencias rápidas y evolución histórica reciente.',
    thumbnailVariant: 'photo-precio-dolar',
    thumbnailAlt: 'Distrito financiero de Paseo de la Reforma en Ciudad de México representando el precio del dólar hoy',
    formulaExpression: 'Variación diaria (%) = ((Tasa Actual − Tasa Anterior) ÷ Tasa Anterior) × 100',
    formulaVariables: [
      { symbol: 'Tasa Actual', meaning: 'Último tipo de cambio de referencia USD/MXN publicado por el proveedor.' },
      { symbol: 'Tasa Anterior', meaning: 'Tipo de cambio de referencia de la jornada hábil previa.' },
      { symbol: 'Variación (%)', meaning: 'Porcentaje de apreciación o depreciación del dólar frente al peso mexicano.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de lectura del precio del dólar',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Tasa ilustrativa anterior: 17.8500 MXN', 'Tasa ilustrativa actual: 18.0000 MXN'],
      calculation: '((18.0000 − 17.8500) ÷ 17.8500) × 100 = +0.84%',
      outcome: 'Un avance de +0.1500 MXN equivale a una variación positiva de +0.84% en el tipo de cambio USD/MXN.',
    },
    howToUse: {
      whatItDoes:
        'Reúne en un solo tablero el tipo de cambio de referencia USD/MXN del día, su cambio porcentual reciente, un conversor rápido integrado, la tendencia de los últimos 30 días y transparencia sobre tasas bancarias.',
      whoShouldUse:
        'Cualquier persona en México o Estados Unidos que necesite consultar el valor del dólar hoy antes de enviar dinero, pagar facturas en USD, viajar o analizar inversiones.',
      requiredInfo: [
        'No necesitas ingresar datos para consultar la tasa de referencia actual.',
        'Opcionalmente, escribe una cantidad en dólares para conocer su equivalencia al instante.',
      ],
      steps: [
        'Revisa la tarjeta principal con el tipo de cambio USD/MXN, la fecha de referencia y el proveedor de datos.',
        'Observa el indicador de variación diaria y la gráfica de tendencia reciente para entender el movimiento del dólar.',
        'Usa la calculadora rápida integrada o la tabla de montos comunes ($1, $10, $50, $100, $500 y $1,000 USD).',
        'Si vas a operar en un banco comercial mexicano, usa nuestro Comparador Bancario para ingresar las cotizaciones de ventanilla.',
      ],
      howToUnderstand:
        'Cuando el número USD/MXN sube, el dólar se fortalece y necesitas más pesos por cada dólar. Cuando baja, el peso mexicano se fortalece. Recuerda que las referencias institucionales (como Banxico FIX o BCE) se publican en días hábiles.',
      commonMistakes: [
        'Esperar que el precio de referencia de mercado sea idéntico al que cobra una casa de cambio del aeropuerto.',
        'No verificar la fecha y hora de actualización durante fines de semana o días festivos bancarios.',
        'Ignorar la diferencia entre tipo de cambio de compra y tipo de cambio de venta.',
      ],
      limitations: [
        'Los precios de ventanilla de bancos comerciales mexicanos no están disponibles en APIs abiertas en tiempo real, por lo que no se inventan ni simulan.',
        'En sábados, domingos y festivos, los proveedores de referencia muestran el cierre del último día hábil.',
      ],
    },
    relatedToolSlugs: ['usd-to-mxn-converter', 'usd-mxn-rate-comparison', 'bank-exchange-rate-comparison', 'usd-mxn-historical-rate'],
    relatedArticleSlugs: ['precio-del-dolar-hoy-en-mexico-como-consultarlo', 'que-es-el-tipo-de-cambio-usd-mxn'],
    faqs: [
      {
        question: '¿De dónde proviene el precio del dólar mostrado en RajInvestBox?',
        answer: 'Se obtiene directamente de fuentes reales de tipo de cambio de referencia (Frankfurter basado en el Banco Central Europeo y respaldo Open ExchangeRate-API), mostrando siempre la fecha de referencia.',
      },
      {
        question: '¿Por qué el precio del dólar cambia entre bancos en México?',
        answer: 'Cada banco fija su propio margen (spread) de compra y venta según costos operativos, liquidez, horario y si la operación es en efectivo o transferencia electrónica.',
      },
      {
        question: '¿El tipo de cambio se actualiza los fines de semana?',
        answer: 'El mercado cambiario interbancario y los bancos centrales descansan los fines de semana, por lo que la referencia oficial corresponde al último día hábil bancario.',
      },
    ],
  },
  {
    slug: 'dollar-exchange-fee-calculator',
    path: '/finance/dollar-exchange-fee-calculator',
    category: 'fees-transfers',
    badgeEs: 'Comisiones y Spread',
    titleEs: 'Calculadora de Comisiones al Cambiar Dólares (USD/MXN)',
    shortTitleEs: 'Comisiones USD/MXN',
    seoTitle: 'Calculadora de Comisiones al Cambiar Dólares a Pesos | RajInvestBox',
    metaDescription:
      'Calcula cuánto pierdes en comisiones fijas, porcentaje y margen cambiario (spread) al cambiar dólares a pesos mexicanos y descubre tu tipo de cambio efectivo.',
    shortIntro:
      'Descubre el costo real de cambiar dólares a pesos mexicanos sumando comisiones fijas, porcentajes cobrados y la diferencia oculta entre el tipo de cambio de mercado y la tasa ofrecida.',
    thumbnailVariant: 'svg-fee',
    thumbnailAlt: 'Ilustración de calculadora de comisiones y margen cambiario al cambiar dólares',
    formulaExpression: 'Recibido Neto (MXN) = (USD × Tasa Ofrecida) − Comisión Fija (MXN) − Comisión (%)',
    formulaVariables: [
      { symbol: 'Tasa Mercado', meaning: 'Tipo de cambio de referencia USD/MXN sin sobreprecio.' },
      { symbol: 'Tasa Ofrecida', meaning: 'Tipo de cambio que realmente te ofrece el banco, app o casa de cambio.' },
      { symbol: 'Spread Cambiario', meaning: 'Diferencia (Tasa Mercado − Tasa Ofrecida) × USD que reduce tus pesos recibidos.' },
      { symbol: 'Tasa Efectiva', meaning: 'Recibido Neto (MXN) ÷ USD totales; muestra el valor real obtenido por cada dólar.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de comisiones al cambiar dólares',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Monto: $500 USD', 'Tasa de mercado ilustrativa: 18.00 MXN', 'Tasa ofrecida: 17.40 MXN', 'Comisión fija: $5 USD', 'Comisión porcentual: 1%'],
      calculation: 'Bruto ofrecido = 500 × 17.40 = $8,700 MXN; menos $87 MXN (fija) y $87 MXN (1%) = $8,526 MXN netos frente a $9,000 MXN de mercado.',
      outcome: 'Costo total real: $474.00 MXN (5.27%), con una tasa efectiva de 17.0520 MXN por dólar.',
    },
    howToUse: {
      whatItDoes:
        'Desglosa de manera transparente cuánto pagas por comisión explícita (fija y porcentual) y cuánto pagas por margen oculto en el tipo de cambio (spread) al convertir dólares a pesos.',
      whoShouldUse:
        'Usuarios que comparan casas de cambio, bancos tradicionales, tarjetas internacionales o plataformas fintech antes de cambiar sus dólares.',
      requiredInfo: [
        'Monto en dólares que deseas cambiar.',
        'Tipo de cambio de mercado (cargado automáticamente o manual).',
        'Tipo de cambio ofrecido por el proveedor.',
        'Comisión fija en USD y/o comisión porcentual, si aplica.',
      ],
      steps: [
        'Ingresa la cantidad en USD a cambiar y verifica la tasa de mercado actual.',
        'Introduce la tasa ofrecida por tu banco, casa de cambio o plataforma.',
        'Agrega cualquier comisión fija en dólares y porcentaje adicional que cobre el servicio.',
        'Analiza el desglose: costo por spread, comisiones explícitas, monto neto en MXN y tasa efectiva final.',
      ],
      howToUnderstand:
        'Incluso cuando un proveedor anuncia “$0 de comisión”, puede cobrar un costo alto mediante un tipo de cambio muy por debajo del mercado. La métrica clave para comparar es el “Recibido Neto (MXN)” y la “Tasa Efectiva”.',
      commonMistakes: [
        'Fijarse únicamente en la comisión fija y pasar por alto un spread desfavorable en el tipo de cambio.',
        'Comparar servicios con montos distintos sin revisar el porcentaje de costo total.',
        'Olvidar incluir cargos bancarios intermediarios en transferencias internacionales.',
      ],
      limitations: [
        'No incluye impuestos locales específicos ni cargos por retiro en cajeros automáticos a menos que los sumes en comisión fija.',
        'Las cotizaciones de proveedores cambian a lo largo del día; valida la tasa final justo antes de confirmar tu operación.',
      ],
    },
    relatedToolSlugs: ['money-transfer-calculator', 'bank-exchange-rate-comparison', 'dollar-rate-difference-calculator', 'usd-to-mxn-converter'],
    relatedArticleSlugs: ['como-calcular-comisiones-al-cambiar-dolares', 'diferencia-entre-tipo-de-cambio-de-compra-y-venta'],
    faqs: [
      {
        question: '¿Qué significa “sin comisión” en una casa de cambio?',
        answer: 'Significa que no cobran una tarifa fija aparte, pero su ganancia suele estar integrada en la diferencia (spread) entre el tipo de cambio interbancario y la tasa que te ofrecen.',
      },
      {
        question: '¿Cómo sé si una comisión de cambio es alta?',
        answer: 'Compara el porcentaje de costo total frente al tipo de cambio de mercado. Costos por debajo del 1%–2% suelen ser competitivos, mientras que superiores al 4%–6% encarecen notablemente la operación.',
      },
      {
        question: '¿Qué es el tipo de cambio efectivo?',
        answer: 'Es el resultado de dividir los pesos mexicanos netos que realmente llegan a tus manos entre el total de dólares que entregaste.',
      },
    ],
  },
  {
    slug: 'usd-mxn-profit-calculator',
    path: '/finance/usd-mxn-profit-calculator',
    category: 'fees-transfers',
    badgeEs: 'Ganancia Cambiaria',
    titleEs: 'Calculadora de Ganancia o Pérdida USD/MXN',
    shortTitleEs: 'Ganancia USD/MXN',
    seoTitle: 'Calculadora de Ganancia o Pérdida en Dólares (USD/MXN) | RajInvestBox',
    metaDescription:
      'Calcula tu ganancia o pérdida neta en pesos mexicanos al comprar y vender dólares, incluyendo comisiones, retorno (ROI %) y tipo de cambio de equilibrio.',
    shortIntro:
      'Evalúa con precisión cuánto ganaste o perdiste en pesos mexicanos al comprar dólares a un tipo de cambio y venderlos a otro, considerando comisiones y punto de equilibrio.',
    thumbnailVariant: 'svg-profit',
    thumbnailAlt: 'Gráfica de cálculo de ganancia o pérdida cambiaria en operaciones USD/MXN',
    formulaExpression: 'Ganancia Neta (MXN) = (USD × Tasa Venta) − (USD × Tasa Compra) − Comisiones',
    formulaVariables: [
      { symbol: 'USD', meaning: 'Cantidad de dólares comprados y posteriormente vendidos.' },
      { symbol: 'Tasa Compra', meaning: 'Precio en MXN al que adquiriste cada dólar.' },
      { symbol: 'Tasa Venta', meaning: 'Precio en MXN al que vendiste cada dólar (o la tasa actual para valuación).' },
      { symbol: 'Comisiones', meaning: 'Suma total de costos o comisiones en pesos mexicanos.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de ganancia cambiaria USD/MXN',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Monto: $1,000 USD', 'Tasa de compra: 17.50 MXN', 'Tasa de venta: 18.40 MXN', 'Comisiones: $150 MXN'],
      calculation: 'Venta ($18,400 MXN) − Compra ($17,500 MXN) − Comisiones ($150 MXN) = +$750.00 MXN',
      outcome: 'Ganancia neta de +$750.00 MXN (ROI de +4.25%), con punto de equilibrio en 17.6500 MXN.',
    },
    howToUse: {
      whatItDoes:
        'Determina el resultado financiero exacto en pesos mexicanos y porcentaje de rendimiento (ROI) de una operación de compra-venta de dólares, además del precio mínimo de venta necesario para no perder dinero.',
      whoShouldUse:
        'Ahorradores en dólares, inversionistas que evalúan exposición cambiaria, importadores/exportadores y viajeros que vendieron dólares sobrantes.',
      requiredInfo: [
        'Monto total en dólares de la operación.',
        'Tipo de cambio al que compraste los dólares.',
        'Tipo de cambio al que vendiste (o el tipo de cambio actual de referencia).',
        'Comisiones o gastos totales en MXN, si existieron.',
      ],
      steps: [
        'Ingresa el monto en USD que compraste.',
        'Escribe tu tipo de cambio de compra original.',
        'Ingresa tu tipo de cambio de venta o haz clic en “Usar tasa actual” para valuar tu posición hoy.',
        'Añade las comisiones totales en MXN y revisa la ganancia o pérdida neta, ROI y precio de equilibrio.',
      ],
      howToUnderstand:
        'Un valor positivo indica ganancia cambiaria neta en pesos; un valor negativo señala pérdida. El “Tipo de cambio de equilibrio” te indica el nivel mínimo al que debes vender para recuperar exactamente tu inversión más comisiones.',
      commonMistakes: [
        'Olvidar restar comisiones de compra, transferencia o retiro al evaluar la rentabilidad.',
        'No considerar la inflación en México ni el rendimiento alternativo (por ejemplo, CETES) que pudo haber generado ese dinero en pesos.',
        'Confundir el tipo de cambio de compra con el de venta en el recibo del banco.',
      ],
      limitations: [
        'No calcula impuestos sobre ganancia cambiaria (ISR) aplicables en México; consulta a un contador para obligaciones fiscales.',
        'No descuenta inflación ni rendimientos por intereses generados durante el periodo.',
      ],
    },
    relatedToolSlugs: ['usd-mxn-percentage-change', 'dollar-exchange-fee-calculator', 'usd-mxn-historical-rate', 'dollar-rate-difference-calculator'],
    relatedArticleSlugs: ['que-es-el-tipo-de-cambio-usd-mxn', 'diferencia-entre-tipo-de-cambio-de-compra-y-venta'],
    faqs: [
      {
        question: '¿Qué es el tipo de cambio de equilibrio (break-even)?',
        answer: 'Es el tipo de cambio mínimo al que necesitas vender tus dólares para cubrir exactamente lo que pagaste por ellos más las comisiones de la operación.',
      },
      {
        question: '¿Puedo usar esta calculadora para valuar dólares que aún no vendo?',
        answer: 'Sí. Ingresa tu precio de compra y utiliza el botón para cargar la tasa actual de referencia como tasa de venta y conocer tu ganancia o pérdida no realizada.',
      },
      {
        question: '¿Incluye el cálculo de impuestos por ganancia cambiaria?',
        answer: 'No. Muestra el resultado financiero antes de impuestos, ya que el tratamiento fiscal depende de tu régimen tributario.',
      },
    ],
  },
  {
    slug: 'usd-mxn-percentage-change',
    path: '/finance/usd-mxn-percentage-change',
    category: 'rates-analysis',
    badgeEs: 'Variación %',
    titleEs: 'Calculadora de Cambio Porcentual USD/MXN',
    shortTitleEs: 'Cambio Porcentual',
    seoTitle: 'Calculadora de Cambio Porcentual del Dólar (USD/MXN) | RajInvestBox',
    metaDescription:
      'Calcula el porcentaje de subida o bajada entre dos cotizaciones del dólar en México (USD/MXN), la diferencia absoluta en pesos y su significado económico.',
    shortIntro:
      'Mide rápidamente cuánto subió o bajó el tipo de cambio USD/MXN en porcentaje y en pesos entre dos fechas o cotizaciones distintas.',
    thumbnailVariant: 'svg-percent',
    thumbnailAlt: 'Indicador de variación porcentual del tipo de cambio USD/MXN',
    formulaExpression: 'Cambio (%) = ((Tasa Final − Tasa Inicial) ÷ Tasa Inicial) × 100',
    formulaVariables: [
      { symbol: 'Tasa Inicial', meaning: 'Tipo de cambio USD/MXN de partida (anterior o base).' },
      { symbol: 'Tasa Final', meaning: 'Tipo de cambio USD/MXN final o actual.' },
      { symbol: 'Diferencia Absoluta', meaning: 'Resta directa (Tasa Final − Tasa Inicial) en pesos por dólar.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de cambio porcentual USD/MXN',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Tasa inicial: 17.2000 MXN', 'Tasa final: 18.0600 MXN'],
      calculation: '((18.0600 − 17.2000) ÷ 17.2000) × 100 = +5.00%',
      outcome: 'El dólar aumentó +$0.8600 MXN por unidad, lo que representa una subida de +5.00%.',
    },
    howToUse: {
      whatItDoes:
        'Calcula de forma exacta la variación absoluta (en pesos) y porcentual (%) entre dos tipos de cambio USD/MXN e indica si el dólar se apreció o se depreció frente al peso mexicano.',
      whoShouldUse:
        'Analistas financieros, estudiantes de economía, empresas que presupuestan costos en dólares y personas que siguen la volatilidad del tipo de cambio.',
      requiredInfo: [
        'Tipo de cambio inicial (precio de referencia anterior).',
        'Tipo de cambio final (precio nuevo o actual).',
      ],
      steps: [
        'Escribe el tipo de cambio inicial en el primer campo.',
        'Ingresa el tipo de cambio final o presiona “Cargar tasa actual” para usar el dato en vivo.',
        'Revisa el cambio porcentual, la diferencia en pesos por cada dólar y el resumen de tendencia.',
        'Usa “Copiar resultado” o “Reiniciar” para probar otros escenarios.',
      ],
      howToUnderstand:
        'Un porcentaje positivo significa que el dólar subió (el peso se depreció); un porcentaje negativo significa que el dólar bajó (el peso se apreció).',
      commonMistakes: [
        'Dividir entre la tasa final en lugar de la tasa inicial (lo cual distorsiona el porcentaje real).',
        'Confundir una subida de 1 peso con un cambio de 1%.',
        'Ingresar valores negativos o cero en la tasa inicial.',
      ],
      limitations: [
        'Mide únicamente la variación entre dos puntos específicos sin capturar la volatilidad intermedia.',
        'Para ver el comportamiento diario, semanal y mensual con gráfica, utiliza nuestra herramienta de Comparación de Tasas USD/MXN.',
      ],
    },
    relatedToolSlugs: ['dollar-rate-difference-calculator', 'usd-mxn-rate-comparison', 'usd-mxn-profit-calculator', 'usd-mxn-historical-rate'],
    relatedArticleSlugs: ['que-es-el-tipo-de-cambio-usd-mxn', 'precio-del-dolar-hoy-en-mexico-como-consultarlo'],
    faqs: [
      {
        question: '¿Cómo se interpreta un cambio porcentual negativo en USD/MXN?',
        answer: 'Significa que el tipo de cambio bajó, es decir, ahora se necesitan menos pesos mexicanos para comprar 1 dólar estadounidense.',
      },
      {
        question: '¿Por qué es importante dividir entre la tasa inicial?',
        answer: 'Porque el porcentaje mide cuánto cambió el valor respecto a su punto de partida original.',
      },
      {
        question: '¿Sirve esta calculadora para otros pares de divisas?',
        answer: 'Sí. Aunque está optimizada para USD/MXN, la fórmula matemática aplica exactamente igual a cualquier par de divisas positivo.',
      },
    ],
  },
  {
    slug: 'money-transfer-calculator',
    path: '/finance/money-transfer-calculator',
    category: 'fees-transfers',
    badgeEs: 'Remesas EE. UU. → MX',
    titleEs: 'Calculadora de Envío de Dinero de Estados Unidos a México',
    shortTitleEs: 'Envío de Dinero',
    seoTitle: 'Calculadora de Envío de Dinero de Estados Unidos a México (Remesas) | RajInvestBox',
    metaDescription:
      'Calcula cuántos pesos mexicanos recibirá tu familia al enviar dinero de Estados Unidos a México, desglosando tarifa de envío, margen cambiario y costo total.',
    shortIntro:
      'Simula envíos de remesas desde Estados Unidos a México para conocer cuántos pesos exactos llegan al destinatario y cuánto cuesta realmente la transferencia.',
    thumbnailVariant: 'photo-transfer',
    thumbnailAlt: 'Teléfono inteligente y tableta mostrando resumen de envío de dinero internacional de Estados Unidos a México',
    formulaExpression: 'Recibido (MXN) = Monto Convertido (USD) × Tipo de Cambio del Proveedor',
    formulaVariables: [
      { symbol: 'Monto a Enviar (USD)', meaning: 'Cantidad en dólares que deseas transferir a México.' },
      { symbol: 'Tarifa de Envío', meaning: 'Comisión fija en USD más cualquier cargo porcentual cobrado por la remesadora.' },
      { symbol: 'Tipo de Cambio del Proveedor', meaning: 'Tasa USD/MXN aplicada por la empresa de envío (suele ser menor a la de mercado).' },
      { symbol: 'Margen Oculto (MXN)', meaning: 'Diferencia entre la tasa de mercado y la tasa del proveedor multiplicada por los dólares enviados.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de remesa EE. UU. a México',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Envío: $400 USD', 'Tarifa fija: $4.99 USD (adicional)', 'Tasa de mercado ilustrativa: 18.00 MXN', 'Tasa del proveedor: 17.65 MXN'],
      calculation: 'Destinatario recibe: 400 × 17.65 = $7,060.00 MXN; total pagado: $404.99 USD (valor de mercado equivalente: $7,289.82 MXN).',
      outcome: 'Costo total real de la remesa: $229.82 MXN (3.15%), incluyendo tarifa de envío y margen cambiario.',
    },
    howToUse: {
      whatItDoes:
        'Calcula el monto exacto en pesos mexicanos que recibirá tu destinatario en México y compara el total que pagaste contra el tipo de cambio de mercado para revelar el costo real del envío.',
      whoShouldUse:
        'Personas que envían remesas familiares desde Estados Unidos a México, trabajadores binacionales y negocios que realizan pagos transfronterizos.',
      requiredInfo: [
        'Cantidad en dólares que planeas enviar.',
        'Comisión fija y/o porcentaje de envío cobrado por la remesadora o banco.',
        'Tipo de cambio que ofrece la plataforma de envío.',
        'Si la comisión se cobra aparte o se descuenta del monto enviado.',
      ],
      steps: [
        'Introduce el monto en USD que deseas enviar y verifica la tasa de referencia del mercado.',
        'Escribe el tipo de cambio USD/MXN que te ofrece tu servicio de remesas o banco.',
        'Ingresa la tarifa fija en USD y el porcentaje de comisión (si aplica), e indica si la comisión se suma o se descuenta.',
        'Revisa cuántos pesos llegan a México, el costo oculto por tipo de cambio y la tasa efectiva por cada dólar pagado.',
      ],
      howToUnderstand:
        'Para elegir la mejor remesadora, compara siempre la cifra “Tu destinatario recibe en MXN” usando el mismo “Total pagado en USD”. Una tarifa fija baja con un mal tipo de cambio puede resultar más cara.',
      commonMistakes: [
        'Elegir un servicio solo porque cobra “$0 de tarifa” sin revisar cuántos pesos menos entrega por el tipo de cambio.',
        'No distinguir si el envío es a depósito bancario (SPEI) o cobro en efectivo, ya que suelen tener tarifas distintas.',
        'Olvidar cargos adicionales al pagar con tarjeta de crédito en lugar de cuenta bancaria o débito.',
      ],
      limitations: [
        'No representa cotizaciones en vivo de empresas específicas de remesas; debes ingresar la oferta real que te muestre tu proveedor.',
        'Los tiempos de acreditación y límites diarios dependen de cada empresa y regulación vigente.',
      ],
    },
    relatedToolSlugs: ['dollar-exchange-fee-calculator', 'usd-to-mxn-converter', 'bank-exchange-rate-comparison', 'dollar-rate-difference-calculator'],
    relatedArticleSlugs: ['como-enviar-dinero-de-estados-unidos-a-mexico', 'como-calcular-comisiones-al-cambiar-dolares'],
    faqs: [
      {
        question: '¿Por qué el costo total de una remesa es mayor que la tarifa anunciada?',
        answer: 'Porque la mayoría de los proveedores combinan dos cobros: la comisión visible de envío y un margen integrado en el tipo de cambio USD/MXN que aplican.',
      },
      {
        question: '¿Qué conviene más: tarifa cero o mejor tipo de cambio?',
        answer: 'En montos pequeños suele pesar más la tarifa fija; en envíos medianos o grandes (desde $300–$500 USD en adelante), un mejor tipo de cambio suele dejar más pesos en México.',
      },
      {
        question: '¿Cómo verifico que un proveedor sea confiable en México?',
        answer: 'Revisa comparativos oficiales como “Quién es Quién en el Envío de Dinero” de Profeco y confirma que la institución esté debidamente registrada.',
      },
    ],
  },
  {
    slug: 'bank-exchange-rate-comparison',
    path: '/finance/bank-exchange-rate-comparison',
    category: 'fees-transfers',
    badgeEs: 'Comparador Bancario',
    titleEs: 'Comparador de Tipo de Cambio Bancario en México (USD/MXN)',
    shortTitleEs: 'Comparador Bancario',
    seoTitle: 'Comparador de Tipo de Cambio Bancario en México (USD/MXN) | RajInvestBox',
    metaDescription:
      'Compara cotizaciones reales de compra y venta del dólar entre bancos mexicanos ingresando sus tasas verificadas frente al tipo de cambio de referencia del mercado.',
    shortIntro:
      'Consulta la referencia de mercado en vivo y compara cotizaciones verificadas de bancos en México para calcular spreads, mejor precio de compra, mejor precio de venta e impacto en pesos.',
    thumbnailVariant: 'photo-bank',
    thumbnailAlt: 'Especialista financiero comparando hojas de cotización bancaria del tipo de cambio USD/MXN',
    formulaExpression: 'Spread Bancario (MXN) = Tipo de Cambio Venta − Tipo de Cambio Compra',
    formulaVariables: [
      { symbol: 'Tipo de Cambio Compra', meaning: 'Precio que paga el banco cuando tú le vendes dólares (recibes MXN).' },
      { symbol: 'Tipo de Cambio Venta', meaning: 'Precio que cobra el banco cuando tú compras dólares (pagas MXN).' },
      { symbol: 'Spread Bancario', meaning: 'Brecha en pesos y porcentaje entre venta y compra; mide el margen del banco.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de comparación bancaria',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo ni cotización oficial de ningún banco).',
      inputs: ['Monto: $1,000 USD', 'Banco A (ilustrativo): Compra 17.40 / Venta 18.45', 'Banco B (ilustrativo): Compra 17.65 / Venta 18.25'],
      calculation: 'Spread Banco A = $1.05 MXN (6.03%) vs. Spread Banco B = $0.60 MXN (3.40%).',
      outcome: 'En $1,000 USD, el Banco B entregaría $250 MXN más al vender dólares y ahorraría $200 MXN al comprarlos.',
    },
    howToUse: {
      whatItDoes:
        'Muestra el tipo de cambio indicativo de mercado verificado por API, informa con transparencia que las tasas de ventanilla de bancos comerciales mexicanos no están disponibles en tiempo real por API pública, y te permite capturar cotizaciones reales de tus bancos para compararlas al instante.',
      whoShouldUse:
        'Clientes bancarios en México, empresas y personas que cotizan dólares en dos o más bancos o casas de cambio antes de cerrar una operación.',
      requiredInfo: [
        'Monto en dólares que planeas comprar o vender.',
        'Las cotizaciones de compra y venta consultadas directamente en las apps o portales oficiales de los bancos que quieras comparar.',
      ],
      steps: [
        'Revisa el tipo de cambio indicativo de mercado en la barra superior como referencia base.',
        'Escribe el monto en USD que vas a operar.',
        'Ingresa las tasas de compra y venta verificadas que consultaste en cada banco (BBVA, Citibanamex, Banorte, Santander, Scotiabank, Banco Azteca u otro).',
        'Observa automáticamente qué banco ofrece la mejor compra, la mejor venta, el menor spread y cuántos pesos de diferencia representa.',
      ],
      howToUnderstand:
        'Si vas a vender dólares (recibir pesos), busca el precio de COMPRA más alto. Si vas a comprar dólares (pagar con pesos), busca el precio de VENTA más bajo. Un spread más reducido suele reflejar condiciones más competitivas.',
      commonMistakes: [
        'Asumir que tasas publicadas en sitios no oficiales sin fuente o sin actualización en vivo son vigentes en ventanilla.',
        'Invertir los conceptos de compra y venta (siempre se leen desde la perspectiva del banco).',
        'No verificar si la tasa aplica a ventanilla en efectivo o a banca digital/interbancaria.',
      ],
      limitations: [
        'Los bancos comerciales en México no ofrecen APIs abiertas públicas con sus cotizaciones de ventanilla en tiempo real; por honestidad financiera, nunca inventamos ni mostramos tasas bancarias falsas.',
        'Las tasas bancarias cambian varias veces al día y pueden variar por sucursal, monto o tipo de cuenta.',
      ],
    },
    relatedToolSlugs: ['precio-del-dolar-hoy', 'dollar-exchange-fee-calculator', 'dollar-rate-difference-calculator', 'money-transfer-calculator'],
    relatedArticleSlugs: ['diferencia-entre-tipo-de-cambio-de-compra-y-venta', 'precio-del-dolar-hoy-en-mexico-como-consultarlo'],
    faqs: [
      {
        question: '¿Por qué no aparecen llenos automáticamente los precios de ventanilla de bancos mexicanos?',
        answer: 'Porque los bancos comerciales mexicanos no publican una API oficial abierta en tiempo real. En RajInvestBox preferimos mostrar el estado real (“No disponible en tiempo real”) y darte un comparador exacto donde ingreses cotizaciones verificadas, en lugar de inventar números.',
      },
      {
        question: '¿Qué columna debo mirar si quiero comprar dólares en el banco?',
        answer: 'Debes mirar la columna de VENTA: es el precio al que el banco te vende cada dólar. Mientras más bajo sea, menos pesos pagas.',
      },
      {
        question: '¿Qué columna importa si quiero cambiar mis dólares a pesos?',
        answer: 'La columna de COMPRA: es lo que el banco te paga por cada dólar. Mientras más alta sea, más pesos recibes.',
      },
    ],
  },
  {
    slug: 'usd-mxn-historical-rate',
    path: '/finance/usd-mxn-historical-rate',
    category: 'rates-analysis',
    badgeEs: 'Histórico Real',
    titleEs: 'Calculadora Histórica del Tipo de Cambio USD/MXN',
    shortTitleEs: 'Histórico USD/MXN',
    seoTitle: 'Tipo de Cambio Histórico USD/MXN por Fecha | Calculadora | RajInvestBox',
    metaDescription:
      'Consulta el tipo de cambio histórico oficial USD/MXN en cualquier fecha pasada, convierte montos históricos, compáralo con hoy y visualiza la gráfica del periodo.',
    shortIntro:
      'Consulta el tipo de cambio oficial de referencia USD/MXN de una fecha pasada específica, calcula equivalencias históricas y compáralo contra la cotización más reciente.',
    thumbnailVariant: 'photo-historical',
    thumbnailAlt: 'Gráfica histórica del tipo de cambio dólar a peso mexicano con línea de tendencia dorada',
    formulaExpression: 'Diferencia vs. Hoy (%) = ((Tasa Actual − Tasa Histórica) ÷ Tasa Histórica) × 100',
    formulaVariables: [
      { symbol: 'Fecha Consultada', meaning: 'Día calendario seleccionado; en fines de semana o festivos se muestra el día hábil previo publicado.' },
      { symbol: 'Tasa Histórica', meaning: 'Tipo de cambio de referencia USD/MXN vigente en esa fecha.' },
      { symbol: 'Tasa Actual', meaning: 'Tipo de cambio de referencia USD/MXN más reciente.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de consulta histórica',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Monto: $1,000 USD', 'Tasa histórica ilustrativa: 17.1000 MXN', 'Tasa actual ilustrativa: 18.0000 MXN'],
      calculation: 'Histórico: $17,100.00 MXN vs. Actual: $18,000.00 MXN (diferencia de +$900.00 MXN o +5.26%).',
      outcome: 'Permite evaluar contablemente cuánto valía un monto en dólares en una fecha específica frente al valor actual.',
    },
    howToUse: {
      whatItDoes:
        'Consulta la serie histórica oficial del Banco Central Europeo (vía Frankfurter, disponible desde 1999) para obtener el tipo de cambio USD/MXN exacto de la fecha elegida, calcular un monto y graficar el comportamiento alrededor de ese periodo.',
      whoShouldUse:
        'Contadores, auditores, empresas que concilian facturas en dólares, investigadores, estudiantes y personas que analizan la evolución del peso mexicano.',
      requiredInfo: [
        'Una fecha histórica válida (entre el 4 de enero de 1999 y la fecha actual).',
        'Opcionalmente, el monto en dólares para calcular su equivalente histórico y compararlo contra hoy.',
      ],
      steps: [
        'Selecciona la fecha pasada en el selector de calendario y presiona “Consultar fecha”.',
        'Revisa el tipo de cambio histórico devuelto y la fecha hábil oficial reportada por el proveedor.',
        'Ingresa un monto en USD para comparar su valor histórico en MXN contra su valor actual.',
        'Explora la gráfica de tendencia de 30 días alrededor de la fecha consultada.',
      ],
      howToUnderstand:
        'Si seleccionas un sábado, domingo o día festivo europeo, el proveedor devuelve la tasa del último día hábil anterior y la herramienta te muestra claramente ambas fechas para total transparencia.',
      commonMistakes: [
        'Usar la referencia del BCE para trámites fiscales del SAT sin cotejar con el tipo de cambio FIX publicado en el Diario Oficial de la Federación (DOF).',
        'Seleccionar fechas futuras (no existen cotizaciones históricas futuras).',
        'Asumir que una tasa histórica incluye comisiones bancarias de aquella fecha.',
      ],
      limitations: [
        'Para obligaciones fiscales y facturación oficial en México (CFDI / SAT), verifica siempre el tipo de cambio publicado por Banxico en el Diario Oficial de la Federación.',
        'El historial en esta API comienza el 4 de enero de 1999.',
      ],
    },
    relatedToolSlugs: ['usd-mxn-rate-comparison', 'precio-del-dolar-hoy', 'usd-mxn-percentage-change', 'usd-mxn-profit-calculator'],
    relatedArticleSlugs: ['que-es-el-tipo-de-cambio-usd-mxn', 'precio-del-dolar-hoy-en-mexico-como-consultarlo'],
    faqs: [
      {
        question: '¿Desde qué año puedo consultar el historial USD/MXN?',
        answer: 'Los registros oficiales de referencia disponibles a través de Frankfurter / Banco Central Europeo cubren desde el 4 de enero de 1999 hasta el día hábil más reciente.',
      },
      {
        question: '¿Qué pasa si elijo un sábado o domingo?',
        answer: 'Como los bancos centrales no publican cotizaciones en fines de semana, la herramienta muestra la tasa del último día hábil anterior e indica explícitamente la fecha efectiva.',
      },
      {
        question: '¿Esta tasa histórica sustituye al FIX de Banxico para el SAT?',
        answer: 'No. Es una excelente referencia informativa y analítica, pero para fines fiscales en México siempre debes confirmar el tipo de cambio publicado en el DOF por Banco de México.',
      },
    ],
  },
  {
    slug: 'multi-currency-converter',
    path: '/finance/multi-currency-converter',
    category: 'conversion',
    badgeEs: '6 Divisas',
    titleEs: 'Convertidor Multidivisa (USD, MXN, EUR, GBP, CAD, INR)',
    shortTitleEs: 'Multidivisa',
    seoTitle: 'Convertidor Multidivisa en Vivo: USD, MXN, EUR, GBP, CAD e INR | RajInvestBox',
    metaDescription:
      'Convierte al mismo tiempo entre dólar estadounidense (USD), peso mexicano (MXN), euro (EUR), libra esterlina (GBP), dólar canadiense (CAD) y rupia india (INR).',
    shortIntro:
      'Ingresa una cantidad en cualquiera de las 6 divisas principales y consulta al instante su equivalencia simultánea en USD, MXN, EUR, GBP, CAD e INR con tipos de cambio reales.',
    thumbnailVariant: 'photo-multi',
    thumbnailAlt: 'Monedas y billetes internacionales junto a una calculadora financiera representando un convertidor multidivisa',
    formulaExpression: 'Monto Destino = (Monto Origen ÷ Tasa Origen vs. USD) × Tasa Destino vs. USD',
    formulaVariables: [
      { symbol: 'Monto Origen', meaning: 'Cantidad ingresada en la moneda base seleccionada.' },
      { symbol: 'Tasa Origen vs. USD', meaning: 'Equivalencia de 1 USD en la moneda de origen.' },
      { symbol: 'Tasa Destino vs. USD', meaning: 'Equivalencia de 1 USD en cada moneda de destino.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de conversión multidivisa',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Monto origen: $100 USD', 'Tasas ilustrativas: 18.00 MXN, 0.92 EUR, 0.79 GBP, 1.36 CAD, 83.50 INR'],
      calculation: 'Se multiplica $100 USD por cada tipo de cambio de referencia.',
      outcome: '$100 USD equivaldrían a $1,800 MXN, €92.00 EUR, £79.00 GBP, C$136.00 CAD y ₹8,350 INR.',
    },
    howToUse: {
      whatItDoes:
        'Convierte simultáneamente cualquier monto entre 6 divisas internacionales (USD, MXN, EUR, GBP, CAD e INR) mostrando todas las equivalencias y tipos de cambio cruzados en una sola pantalla.',
      whoShouldUse:
        'Viajeros internacionales, profesionales remotos con clientes en distintos países, tiendas de comercio electrónico y personas que gestionan presupuestos globales.',
      requiredInfo: [
        'La divisa de origen (USD, MXN, EUR, GBP, CAD o INR).',
        'La cantidad numérica que deseas convertir.',
      ],
      steps: [
        'Selecciona la moneda de origen en el selector superior.',
        'Escribe el monto que quieres convertir (admite decimales y montos altos).',
        'Revisa las 6 tarjetas simultáneas con el monto convertido y la tasa unitaria de cada par.',
        'Copia el resumen completo en un clic o cambia la divisa base para comparar desde otra moneda.',
      ],
      howToUnderstand:
        'Todas las conversiones utilizan tasas cruzadas consistentes derivadas del mismo proveedor de mercado, evitando descuadres entre pares de monedas.',
      commonMistakes: [
        'Olvidar seleccionar la moneda de origen correcta antes de leer las equivalencias.',
        'Suponer que los pagos con tarjeta en euros o libras usan el tipo de cambio exacto sin comisión por conversión de red (Visa/Mastercard/banco).',
        'No distinguir entre dólar estadounidense (USD) y dólar canadiense (CAD), ya que ambos usan el símbolo “$”.',
      ],
      limitations: [
        'Cubre las 6 divisas clave del ecosistema: USD, MXN, EUR, GBP, CAD e INR.',
        'Los tipos de cambio son de referencia informativa sin spreads bancarios.',
      ],
    },
    relatedToolSlugs: ['mexican-peso-converter', 'usd-to-mxn-converter', 'currency-exchange-calculator', 'precio-del-dolar-hoy'],
    relatedArticleSlugs: ['como-convertir-dolares-a-pesos-mexicanos', 'que-es-el-tipo-de-cambio-usd-mxn'],
    faqs: [
      {
        question: '¿Qué divisas incluye el convertidor multidivisa?',
        answer: 'Incluye Dólar estadounidense (USD), Peso mexicano (MXN), Euro (EUR), Libra esterlina (GBP), Dólar canadiense (CAD) y Rupia india (INR).',
      },
      {
        question: '¿Cómo se calculan las tasas cruzadas entre MXN y EUR o GBP?',
        answer: 'Se derivan directamente de las cotizaciones oficiales del mismo proveedor de referencia para garantizar coherencia matemática entre todas las divisas.',
      },
      {
        question: '¿Puedo cambiar rápidamente la divisa base?',
        answer: 'Sí. Haz clic en cualquiera de las monedas o usa el selector superior para recalcular todas las tarjetas al instante.',
      },
    ],
  },
  {
    slug: 'usd-mxn-rate-comparison',
    path: '/finance/usd-mxn-rate-comparison',
    category: 'rates-analysis',
    badgeEs: 'Comparativa Temporal',
    titleEs: 'Comparador de Evolución USD/MXN (Diario, Semanal y Mensual)',
    shortTitleEs: 'Comparador Diario/Mensual',
    seoTitle: 'Comparación USD/MXN: Cambio Diario, Semanal y Mensual | RajInvestBox',
    metaDescription:
      'Analiza el comportamiento del dólar frente al peso mexicano con comparativa diaria, semanal y mensual, máximos, mínimos, promedio y gráfica histórica interactiva.',
    shortIntro:
      'Compara el tipo de cambio actual USD/MXN frente al día hábil anterior, hace 7 días y hace 30 días con indicadores porcentuales, rango del periodo y gráfica histórica.',
    thumbnailVariant: 'svg-comparison',
    thumbnailAlt: 'Comparativa gráfica diaria, semanal y mensual del tipo de cambio USD/MXN',
    formulaExpression: 'Cambio de Periodo (%) = ((Tasa Reciente − Tasa del Periodo) ÷ Tasa del Periodo) × 100',
    formulaVariables: [
      { symbol: 'Tasa Reciente', meaning: 'Último cierre hábil disponible en la serie histórica.' },
      { symbol: 'Tasa del Periodo', meaning: 'Cotización de referencia hace 1 día hábil, ~7 días o ~30 días.' },
      { symbol: 'Máximo / Mínimo', meaning: 'Valores extremos registrados durante la ventana seleccionada.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de comparación mensual USD/MXN',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Tasa hace 30 días: 17.6000 MXN', 'Tasa actual: 18.0400 MXN'],
      calculation: 'Diferencia: +$0.4400 MXN | Cambio: (+0.44 ÷ 17.60) × 100 = +2.50%',
      outcome: 'En el último mes el dólar subió +2.50% frente al peso mexicano.',
    },
    howToUse: {
      whatItDoes:
        'Descarga la serie histórica real de los últimos 30, 60 o 90 días y calcula automáticamente las variaciones diaria, semanal y mensual, además del máximo, mínimo, promedio y gráfica interactiva.',
      whoShouldUse:
        'Personas que buscan el mejor momento para cambiar divisas, exportadores, importadores, inversionistas y familias que monitorean tendencias del dólar.',
      requiredInfo: [
        'No requieres capturar datos; solo selecciona la ventana de análisis (30, 60 o 90 días).',
      ],
      steps: [
        'Elige el horizonte de la gráfica (30 días, 60 días o 90 días).',
        'Revisa las tres tarjetas comparativas: cambio diario, semanal (~7 días) y mensual (~30 días).',
        'Consulta el máximo, mínimo y promedio del periodo para contextualizar si el dólar está cerca de su techo o piso reciente.',
        'Pasa el cursor o toca la gráfica para inspeccionar la tasa exacta de cada día hábil.',
      ],
      howToUnderstand:
        'Si el tipo de cambio actual está por debajo del promedio de 30 días, el dólar está relativamente más barato que en semanas recientes; si está por encima, el dólar se ha fortalecido.',
      commonMistakes: [
        'Asumir que una tendencia de 7 o 30 días garantiza el movimiento futuro del tipo de cambio.',
        'Comparar datos de fin de semana sin notar que las series bancarias registran solo días hábiles.',
        'Tomar decisiones de inversión únicamente por fluctuaciones de un solo día.',
      ],
      limitations: [
        'Los datos históricos muestran cierres de días hábiles del Banco Central Europeo, no ticks intradía minuto a minuto.',
        'El desempeño pasado del tipo de cambio no garantiza movimientos futuros.',
      ],
    },
    relatedToolSlugs: ['usd-mxn-historical-rate', 'precio-del-dolar-hoy', 'usd-mxn-percentage-change', 'dollar-rate-difference-calculator'],
    relatedArticleSlugs: ['que-es-el-tipo-de-cambio-usd-mxn', 'precio-del-dolar-hoy-en-mexico-como-consultarlo'],
    faqs: [
      {
        question: '¿Con qué frecuencia se actualiza la gráfica histórica?',
        answer: 'Cada día hábil bancario conforme se publica la nueva referencia oficial del proveedor, con caché local para carga veloz y opción de actualización manual.',
      },
      {
        question: '¿Por qué la comparación semanal dice “~7 días”?',
        answer: 'Porque si hace exactamente 7 días cayó en fin de semana o festivo, el sistema selecciona automáticamente el día hábil más cercano disponible y muestra esa fecha exacta.',
      },
      {
        question: '¿Qué significa el promedio del periodo?',
        answer: 'Es la media aritmética de todas las cotizaciones hábiles dentro del rango seleccionado (30, 60 o 90 días), útil como referencia de precio medio.',
      },
    ],
  },
  {
    slug: 'mexican-peso-converter',
    path: '/finance/mexican-peso-converter',
    category: 'conversion',
    badgeEs: 'Peso Mexicano',
    titleEs: 'Convertidor de Peso Mexicano (MXN a USD, EUR, GBP, CAD, INR)',
    shortTitleEs: 'Peso Mexicano (MXN)',
    seoTitle: 'Convertidor de Peso Mexicano (MXN) a USD, EUR, GBP, CAD e INR | RajInvestBox',
    metaDescription:
      'Convierte pesos mexicanos (MXN) a dólares estadounidenses (USD), euros (EUR), libras esterlinas (GBP), dólares canadienses (CAD) y rupias indias (INR) al instante.',
    shortIntro:
      'Calcula al instante el valor de tus pesos mexicanos (MXN) frente a las principales monedas internacionales: USD, EUR, GBP, CAD e INR con tipo de cambio real.',
    thumbnailVariant: 'svg-peso',
    thumbnailAlt: 'Convertidor de peso mexicano MXN a dólar, euro, libra, dólar canadiense y rupia india',
    formulaExpression: 'Monto en Divisa Extranjera = Monto en MXN × Tasa (MXN → Divisa)',
    formulaVariables: [
      { symbol: 'Monto en MXN', meaning: 'Cantidad en pesos mexicanos que deseas convertir.' },
      { symbol: 'Tasa (MXN → Divisa)', meaning: 'Fracción de moneda extranjera equivalente a 1 peso mexicano.' },
      { symbol: 'Tasa Inversa', meaning: 'Cuántos pesos mexicanos cuesta 1 unidad de la moneda extranjera.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo del convertidor de peso mexicano',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Monto: $10,000 MXN', 'Tasas ilustrativas: 1 USD = 18.00 MXN, 1 EUR = 19.50 MXN, 1 CAD = 13.20 MXN'],
      calculation: 'USD: 10,000 ÷ 18.00 = $555.56 USD | EUR: 10,000 ÷ 19.50 = €512.82 EUR | CAD: 10,000 ÷ 13.20 = C$757.58 CAD',
      outcome: 'Permite presupuestar viajes o pagos al extranjero directamente desde tu saldo en pesos mexicanos.',
    },
    howToUse: {
      whatItDoes:
        'Toma una cantidad en pesos mexicanos (MXN) y muestra simultáneamente su equivalencia en cinco monedas extranjeras clave (USD, EUR, GBP, CAD e INR) junto con el precio de cada divisa en pesos.',
      whoShouldUse:
        'Mexicanos que planean viajes al extranjero, estudiantes en el exterior, compradores en sitios internacionales y ahorradores en pesos.',
      requiredInfo: [
        'Tu cantidad disponible en pesos mexicanos (MXN).',
      ],
      steps: [
        'Escribe el monto en pesos mexicanos en el campo principal o usa un acceso rápido ($500, $1,000, $5,000 o $10,000 MXN).',
        'Consulta la tabla y tarjetas de resultado para USD, EUR, GBP, CAD e INR.',
        'Revisa tanto la equivalencia total como el precio unitario de cada divisa expresado en pesos.',
        'Copia el resumen de conversiones para tu presupuesto de viaje o compra.',
      ],
      howToUnderstand:
        'Cada tarjeta te indica cuánto dinero extranjero representa tu monto en pesos y cuántos pesos cuesta 1 unidad de esa divisa en el mercado de referencia.',
      commonMistakes: [
        'Presupuestar viajes sin agregar un margen de 3%–5% por spreads de casas de cambio o tarjetas bancarias.',
        'Confundir el símbolo de dólar canadiense (C$) con dólar estadounidense (USD).',
        'No verificar si el comercio extranjero aplica conversión dinámica de divisas (DCC), que suele encarecer el cobro.',
      ],
      limitations: [
        'Las cotizaciones son indicativas de mercado y no incluyen comisiones bancarias de compra de divisas en efectivo.',
      ],
    },
    relatedToolSlugs: ['mxn-to-usd-converter', 'multi-currency-converter', 'usd-to-mxn-converter', 'currency-exchange-calculator'],
    relatedArticleSlugs: ['como-convertir-dolares-a-pesos-mexicanos', 'como-calcular-comisiones-al-cambiar-dolares'],
    faqs: [
      {
        question: '¿Cuál es el código oficial del peso mexicano?',
        answer: 'El código ISO 4217 oficial del peso mexicano es MXN y su símbolo habitual es $ (frecuentemente escrito como MX$ o $ MXN para distinguirlo del dólar).',
      },
      {
        question: '¿Al viajar al extranjero conviene pagar en moneda local o en pesos mexicanos?',
        answer: 'Por lo general conviene pagar en la moneda local del país (USD, EUR, GBP, etc.) y dejar que tu banco haga la conversión, evitando la conversión dinámica (DCC) del comercio.',
      },
      {
        question: '¿Puedo convertir montos grandes en pesos mexicanos?',
        answer: 'Sí. La herramienta admite desde centavos hasta millones de pesos mexicanos sin pérdida de precisión decimal.',
      },
    ],
  },
  {
    slug: 'currency-exchange-calculator',
    path: '/finance/currency-exchange-calculator',
    category: 'conversion',
    badgeEs: 'Personalizable',
    titleEs: 'Calculadora de Cambio de Divisas con Tasa y Comisión Personalizada',
    shortTitleEs: 'Cambio Personalizado',
    seoTitle: 'Calculadora de Cambio de Divisas con Tasa Personalizada y Comisiones | RajInvestBox',
    metaDescription:
      'Calcula conversiones entre divisas con tu propia tasa personalizada, comisión fija y porcentaje, mostrando monto bruto, comisiones, neto recibido y tasa efectiva.',
    shortIntro:
      'Personaliza moneda de origen, moneda de destino, tipo de cambio acordado y comisiones exactas para calcular cualquier operación de cambio con transparencia total.',
    thumbnailVariant: 'svg-custom-fx',
    thumbnailAlt: 'Calculadora de cambio de divisas personalizable con tasa propia y comisiones',
    formulaExpression: 'Neto Destino = (Monto Origen − Comisión Fija − Comisión %) × Tasa Personalizada',
    formulaVariables: [
      { symbol: 'Monto Origen', meaning: 'Cantidad en la divisa inicial que entregas para cambiar.' },
      { symbol: 'Tasa Personalizada', meaning: 'Tipo de cambio pactado por unidad de moneda origen a moneda destino.' },
      { symbol: 'Comisión Total', meaning: 'Suma de tarifa fija en divisa origen más porcentaje de comisión.' },
      { symbol: 'Tasa Efectiva', meaning: 'Neto Destino ÷ Monto Origen; muestra el rendimiento real tras comisiones.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de cambio personalizado',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Origen: $1,000 USD → Destino: MXN', 'Tasa personalizada: 17.80 MXN', 'Comisión fija: $10 USD', 'Comisión porcentual: 0.5%'],
      calculation: 'Comisiones: $10 + $5 = $15 USD; neto convertido: $985 × 17.80 = $17,533.00 MXN.',
      outcome: 'Monto neto recibido: $17,533.00 MXN con tasa efectiva de 17.5330 MXN por cada USD entregado.',
    },
    howToUse: {
      whatItDoes:
        'Combina un convertidor flexible entre divisas con la posibilidad de sobrescribir la tasa con tu propia cotización pactada y descontar comisiones fijas o porcentuales.',
      whoShouldUse:
        'Empresas que negocian tipos de cambio en mesa de dinero, casas de cambio, viajeros con cotizaciones específicas y freelancers que facturan en varias divisas.',
      requiredInfo: [
        'Divisa de origen y divisa de destino.',
        'Monto a cambiar.',
        'Tipo de cambio de referencia o tasa personalizada.',
        'Comisión fija y porcentaje cobrado (puede ser 0).',
      ],
      steps: [
        'Elige la moneda de origen y la moneda de destino.',
        'Usa el tipo de cambio en vivo precargado o edítalo directamente con la tasa que te cotizó tu proveedor.',
        'Introduce la comisión fija (en moneda origen) y el porcentaje de comisión si existen.',
        'Revisa el resultado bruto, las comisiones descontadas, el neto final recibido y la tasa efectiva.',
      ],
      howToUnderstand:
        'La diferencia entre el monto bruto y el monto neto refleja exactamente el impacto de las comisiones; la tasa efectiva te permite comparar fácilmente esta oferta contra otro proveedor.',
      commonMistakes: [
        'Introducir una tasa invertida (por ejemplo, poner 18.00 cuando conviertes de MXN a USD en lugar de 0.0556).',
        'Capturar comisiones en moneda destino dentro del campo de comisión fija en moneda origen.',
        'Olvidar restablecer la tasa personalizada al cambiar de par de divisas.',
      ],
      limitations: [
        'Si ingresas una comisión mayor o igual al monto de origen, el neto recibido se limita a cero.',
        'Verifica siempre si tu banco cobra impuestos (IVA) adicionales sobre comisiones financieras en México.',
      ],
    },
    relatedToolSlugs: ['dollar-exchange-fee-calculator', 'usd-to-mxn-converter', 'multi-currency-converter', 'money-transfer-calculator'],
    relatedArticleSlugs: ['como-calcular-comisiones-al-cambiar-dolares', 'como-convertir-dolares-a-pesos-mexicanos'],
    faqs: [
      {
        question: '¿Puedo usar la tasa de mercado en vivo y luego ajustarla?',
        answer: 'Sí. Al elegir cualquier par de monedas, puedes cargar con un clic la tasa en vivo y ajustarla a la cotización exacta que recibiste.',
      },
      {
        question: '¿Para qué sirve la tasa efectiva?',
        answer: 'Resume en un solo número cuántos pesos (o divisa destino) obtienes realmente por cada unidad entregada después de restar todas las comisiones.',
      },
      {
        question: '¿Funciona si mi proveedor no cobra comisión?',
        answer: 'Sí. Deja en 0 tanto la comisión fija como el porcentaje y el cálculo mostrará la conversión directa con tu tasa personalizada.',
      },
    ],
  },
  {
    slug: 'usd-mxn-conversion-table',
    path: '/finance/usd-mxn-conversion-table',
    category: 'planning-tables',
    badgeEs: 'Tabla + CSV',
    titleEs: 'Generador de Tabla de Conversión USD a MXN (Con Exportación CSV)',
    shortTitleEs: 'Tabla USD a MXN',
    seoTitle: 'Tabla de Conversión de Dólares a Pesos (USD a MXN) y CSV | RajInvestBox',
    metaDescription:
      'Genera una tabla personalizada de conversión de dólares a pesos mexicanos definiendo monto inicial, final e incremento. Copia la tabla o descárgala en formato CSV.',
    shortIntro:
      'Crea al instante una tabla de referencia USD a MXN con tu propio rango de montos e incrementos, lista para consultar en móvil, copiar o descargar en CSV.',
    thumbnailVariant: 'svg-table',
    thumbnailAlt: 'Tabla estructurada de conversión de dólares estadounidenses a pesos mexicanos descargable en CSV',
    formulaExpression: 'Fila i: MXNᵢ = (Inicio + i × Incremento) × Tipo de Cambio (USD/MXN)',
    formulaVariables: [
      { symbol: 'Inicio (USD)', meaning: 'Primer monto en dólares de la tabla.' },
      { symbol: 'Fin (USD)', meaning: 'Último monto en dólares incluido en el rango.' },
      { symbol: 'Incremento (USD)', meaning: 'Salto entre cada fila de la tabla (por ejemplo, cada $10 o $50 USD).' },
      { symbol: 'Tipo de Cambio', meaning: 'Tasa USD/MXN en vivo o manual aplicada a todas las filas.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de tabla USD a MXN',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Inicio: $10 USD', 'Fin: $100 USD', 'Incremento: $10 USD', 'Tasa ilustrativa: 18.00 MXN'],
      calculation: '$10 → $180 MXN, $20 → $360 MXN, ..., $100 → $1,800 MXN (10 filas).',
      outcome: 'Obtienes una hoja de referencia inmediata para listas de precios, viajes o presupuestos.',
    },
    howToUse: {
      whatItDoes:
        'Construye automáticamente una tabla ordenada de equivalencias entre dólares y pesos mexicanos según el rango y paso que elijas, con exportación directa a portapapeles y archivo CSV compatible con Excel y Google Sheets.',
      whoShouldUse:
        'Comerciantes en zonas turísticas o fronterizas, viajeros que desean llevar una guía rápida, equipos de ventas y departamentos administrativos.',
      requiredInfo: [
        'Monto inicial en USD.',
        'Monto final en USD.',
        'Incremento entre filas en USD.',
        'Tipo de cambio USD/MXN (en vivo o manual).',
      ],
      steps: [
        'Verifica el tipo de cambio actual o activa el modo manual si deseas usar una tasa fija empresarial.',
        'Define el monto inicial, el monto final y el incremento (o elige un preajuste rápido como $1–$100 o $100–$2,000 USD).',
        'Revisa la tabla generada al instante, optimizada para lectura clara en celular y computadora.',
        'Haz clic en “Copiar tabla” para pegarla en documentos o “Descargar CSV” para abrirla en Excel.',
      ],
      howToUnderstand:
        'Cada fila muestra exactamente cuántos pesos mexicanos equivalen al monto en dólares de la izquierda usando la misma tasa fija de referencia.',
      commonMistakes: [
        'Elegir un incremento muy pequeño para un rango enorme (por rendimiento y legibilidad, la tabla limita la salida a 200 filas).',
        'Poner un monto final menor al monto inicial.',
        'Usar una tabla impresa días después sin actualizar el tipo de cambio vigente.',
      ],
      limitations: [
        'El generador admite hasta 200 filas por tabla para mantener la página rápida y legible en dispositivos móviles.',
        'El archivo CSV usa formato decimal estándar con punto para máxima compatibilidad en hojas de cálculo.',
      ],
    },
    relatedToolSlugs: ['usd-to-mxn-converter', 'dollar-rate-difference-calculator', 'precio-del-dolar-hoy', 'mxn-to-usd-converter'],
    relatedArticleSlugs: ['como-convertir-dolares-a-pesos-mexicanos', 'precio-del-dolar-hoy-en-mexico-como-consultarlo'],
    faqs: [
      {
        question: '¿Puedo abrir el archivo CSV descargado en Excel o Google Sheets?',
        answer: 'Sí. El archivo CSV incluye encabezados claros (USD, MXN y Tipo de Cambio) y se abre directamente en Microsoft Excel, Google Sheets o Numbers.',
      },
      {
        question: '¿Cuál es el límite máximo de filas de la tabla?',
        answer: 'Se generan hasta 200 filas por consulta para garantizar fluidez en teléfonos y evitar descargas innecesariamente pesadas.',
      },
      {
        question: '¿Puedo generar una tabla con el tipo de cambio de mi negocio?',
        answer: 'Sí. Activa el modo de tipo de cambio manual en la parte superior, ingresa tu tasa y toda la tabla y el CSV se recalcularán con ese valor.',
      },
    ],
  },
  {
    slug: 'dollar-rate-difference-calculator',
    path: '/finance/dollar-rate-difference-calculator',
    category: 'planning-tables',
    badgeEs: 'Impacto en Pesos',
    titleEs: 'Calculadora de Diferencia entre Dos Tipos de Cambio del Dólar',
    shortTitleEs: 'Diferencia de Tasas',
    seoTitle: 'Calculadora de Diferencia de Tipo de Cambio USD/MXN (Impacto en MXN) | RajInvestBox',
    metaDescription:
      'Compara dos tipos de cambio del dólar (USD/MXN) y calcula al instante la diferencia, cambio porcentual e impacto exacto en 100, 500, 1,000 y 10,000 USD.',
    shortIntro:
      'Compara dos cotizaciones del dólar y descubre exactamente cuántos pesos mexicanos de diferencia representan en operaciones de $100, $500, $1,000 y $10,000 USD.',
    thumbnailVariant: 'svg-rate-diff',
    thumbnailAlt: 'Comparación visual de impacto en pesos mexicanos entre dos tipos de cambio USD/MXN',
    formulaExpression: 'Impacto (MXN) = Monto USD × (Tasa B − Tasa A)',
    formulaVariables: [
      { symbol: 'Tasa A', meaning: 'Primer tipo de cambio USD/MXN (por ejemplo, cotización de un banco o tasa anterior).' },
      { symbol: 'Tasa B', meaning: 'Segundo tipo de cambio USD/MXN (por ejemplo, oferta competidora o tasa actual).' },
      { symbol: 'Impacto (MXN)', meaning: 'Ahorro o costo adicional en pesos para $100, $500, $1,000 y $10,000 USD.' },
    ],
    example: {
      title: 'Ejemplo ilustrativo de diferencia entre dos tasas',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      inputs: ['Tasa A: 17.7500 MXN', 'Tasa B: 18.2500 MXN'],
      calculation: 'Diferencia = +$0.5000 MXN (+2.82%). En $1,000 USD = $500 MXN; en $10,000 USD = $5,000 MXN.',
      outcome: 'Una diferencia que parece pequeña de 50 centavos por dólar equivale a $5,000 MXN al operar $10,000 USD.',
    },
    howToUse: {
      whatItDoes:
        'Compara cualquier par de tasas USD/MXN, calcula su brecha absoluta y porcentual, y traduce de inmediato esa diferencia a pesos reales sobre cuatro montos estándar: $100, $500, $1,000 y $10,000 USD.',
      whoShouldUse:
        'Personas comparando dos bancos o casas de cambio, compradores de inmuebles o vehículos cotizados en dólares, remesadores e importadores.',
      requiredInfo: [
        'Tasa A (primera cotización USD/MXN).',
        'Tasa B (segunda cotización USD/MXN).',
      ],
      steps: [
        'Ingresa la primera cotización en “Tipo de cambio A” (o carga la tasa en vivo).',
        'Ingresa la segunda cotización en “Tipo de cambio B”.',
        'Revisa la diferencia por dólar, el porcentaje de variación y las cuatro tarjetas de impacto para $100, $500, $1,000 y $10,000 USD.',
        'Copia el resumen comparativo para negociar o decidir dónde realizar tu operación.',
      ],
      howToUnderstand:
        'Muchos usuarios subestiman 20 o 40 centavos de diferencia en el precio del dólar; esta calculadora vuelve tangible cuánto dinero en pesos mexicanos está en juego según el volumen de tu operación.',
      commonMistakes: [
        'Evaluar únicamente los centavos de diferencia sin multiplicarlos por el monto total a operar.',
        'Olvidar sumar comisiones fijas adicionales que puedan anular la ventaja de una mejor tasa.',
        'Comparar una tasa de compra contra una tasa de venta sin notar que son operaciones opuestas.',
      ],
      limitations: [
        'Compara únicamente el diferencial del tipo de cambio; si además existen comisiones fijas, complementa el análisis con la Calculadora de Comisiones.',
      ],
    },
    relatedToolSlugs: ['bank-exchange-rate-comparison', 'dollar-exchange-fee-calculator', 'usd-mxn-percentage-change', 'usd-mxn-conversion-table'],
    relatedArticleSlugs: ['diferencia-entre-tipo-de-cambio-de-compra-y-venta', 'como-calcular-comisiones-al-cambiar-dolares'],
    faqs: [
      {
        question: '¿Cuánto representan 50 centavos de diferencia en el dólar para $1,000 USD?',
        answer: 'Representan exactamente $500.00 MXN de diferencia. Para $10,000 USD, esos mismos 50 centavos equivalen a $5,000.00 MXN.',
      },
      {
        question: '¿Puedo usar esta herramienta para comparar dos bancos?',
        answer: 'Sí. Ingresa la cotización del primer banco en Tasa A y la del segundo en Tasa B para ver inmediatamente el ahorro o costo adicional en pesos.',
      },
      {
        question: '¿El orden entre Tasa A y Tasa B importa?',
        answer: 'El orden define el signo (+ o −) y la base del porcentaje de cambio (siempre medido respecto a Tasa A). Puedes intercambiarlas en un clic.',
      },
    ],
  },
];

export const FINANCE_TOOLS_BY_SLUG: Record<string, FinanceToolMeta> = Object.fromEntries(
  FINANCE_TOOLS.map((tool) => [tool.slug, tool])
);
