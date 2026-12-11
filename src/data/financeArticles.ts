import { FinanceThumbnailVariant } from './financeTools';

export interface FinanceArticleSection {
  heading: string;
  paragraphs: string[];
  subheadings?: {
    title: string;
    paragraphs: string[];
  }[];
  bullets?: string[];
}

export interface FinanceArticleSource {
  name: string;
  note: string;
}

export interface FinanceArticleFaq {
  question: string;
  answer: string;
}

export interface FinanceArticleMeta {
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  categoryLabel: string;
  readTimeEs: string;
  publishedDate: string;
  updatedDate: string;
  author: string;
  thumbnailVariant: FinanceThumbnailVariant;
  thumbnailAlt: string;
  excerpt: string;
  sections: FinanceArticleSection[];
  practicalExample: {
    title: string;
    note: string;
    summary: string;
    steps: string[];
  };
  relatedToolSlugs: string[];
  sources: FinanceArticleSource[];
  faqs: FinanceArticleFaq[];
}

export const FINANCE_ARTICLES: FinanceArticleMeta[] = [
  {
    slug: 'precio-del-dolar-hoy-en-mexico-como-consultarlo',
    path: '/finance/guides/precio-del-dolar-hoy-en-mexico-como-consultarlo',
    title: 'Precio del Dólar Hoy en México: Cómo Consultarlo Correctamente',
    seoTitle: 'Precio del Dólar Hoy en México: Cómo Consultarlo | RajInvestBox',
    metaDescription:
      'Aprende cómo consultar el precio del dólar hoy en México, qué es el tipo de cambio FIX de Banxico, por qué difiere del precio bancario y cómo evitar errores comunes.',
    categoryLabel: 'Guía del Dólar en México',
    readTimeEs: '5 min de lectura',
    publishedDate: '2026-04-01',
    updatedDate: '2026-04-15',
    author: 'Raj Singh Sengar',
    thumbnailVariant: 'photo-precio-dolar',
    thumbnailAlt: 'Zona financiera de Ciudad de México para consultar el precio del dólar hoy',
    excerpt:
      'Entiende la diferencia entre el tipo de cambio interbancario, el FIX de Banco de México y las cotizaciones de ventanilla antes de cambiar o enviar dólares.',
    sections: [
      {
        heading: 'Por qué existen varios “precios del dólar” al mismo tiempo en México',
        paragraphs: [
          'Cuando buscas el precio del dólar hoy en México, es común notar que Google, el periódico financiero, tu aplicación bancaria y una casa de cambio muestran cifras distintas en el mismo minuto. Esto no significa que una fuente esté equivocada, sino que cada una refleja un nivel diferente del mercado cambiario.',
          'El tipo de cambio interbancario (o de mercado mayorista) refleja transacciones electrónicas de gran volumen entre bancos e instituciones financieras. Sobre ese valor base, los bancos comerciales, plataformas digitales y casas de cambio añaden su margen operativo para fijar precios de compra y venta al público.',
        ],
      },
      {
        heading: 'Fuentes confiables para consultar el tipo de cambio en México',
        paragraphs: [
          'Dependiendo de para qué necesites la cifra, conviene consultar la referencia adecuada y revisar siempre la fecha y hora de actualización:',
        ],
        subheadings: [
          {
            title: '1. Tipo de cambio FIX de Banco de México (Banxico)',
            paragraphs: [
              'Banxico determina cada día hábil bancario el tipo de cambio FIX con base en un promedio de cotizaciones del mercado mayorista. Al día hábil siguiente se publica en el Diario Oficial de la Federación (DOF) y se utiliza ampliamente como referencia oficial para contratos y obligaciones fiscales en México.',
            ],
          },
          {
            title: '2. Tasas de referencia de mercados internacionales',
            paragraphs: [
              'Servicios abiertos respaldados por bancos centrales (como el Banco Central Europeo vía Frankfurter) permiten consultar referencias transparentes para calcular presupuestos, comparar tendencias históricas y verificar cuánto margen te cobra un intermediario.',
            ],
          },
          {
            title: '3. Cotizaciones directas en tu banco o remesadora',
            paragraphs: [
              'Antes de comprar, vender o enviar dinero, confirma siempre el precio final directamente en la aplicación oficial de tu banco, sucursal o plataforma de transferencia, ya que ese será el monto real aplicado a tu transacción.',
            ],
          },
        ],
      },
      {
        heading: 'Qué revisar antes de cambiar tus dólares hoy',
        paragraphs: [
          'Más allá del titular del día, tres detalles protegen tu bolsillo al consultar el tipo de cambio:',
        ],
        bullets: [
          'Verifica si hoy es día hábil bancario: los fines de semana y días festivos las referencias oficiales muestran el último cierre.',
          'Revisa si necesitas el precio de compra (cuando vendes dólares) o de venta (cuando compras dólares).',
          'Compara la cotización que te ofrecen contra la tasa de referencia de mercado para medir el margen real.',
        ],
      },
    ],
    practicalExample: {
      title: 'Ejemplo ilustrativo de consulta y comparación',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      summary:
        'Supón que la referencia de mercado marca 18.00 MXN por dólar y necesitas cambiar $500 USD a pesos mexicanos.',
      steps: [
        'Valor teórico de referencia: 500 × 18.00 = $9,000.00 MXN.',
        'Si una ventanilla ofrece compra en 17.30 MXN, recibirías $8,650.00 MXN (diferencia de $350 MXN).',
        'Si otra opción ofrece compra en 17.75 MXN sin comisión fija, recibirías $8,875.00 MXN, ahorrando $225 MXN solo por comparar.',
      ],
    },
    relatedToolSlugs: ['precio-del-dolar-hoy', 'usd-to-mxn-converter', 'bank-exchange-rate-comparison'],
    sources: [
      { name: 'Banco de México (Banxico)', note: 'Información oficial sobre el tipo de cambio FIX y mercado cambiario mexicano.' },
      { name: 'Banco Central Europeo (ECB)', note: 'Tasas de referencia diarias utilizadas por APIs abiertas de consulta informativa.' },
    ],
    faqs: [
      {
        question: '¿A qué hora publica Banxico el tipo de cambio FIX?',
        answer: 'Banco de México determina el FIX cada día hábil bancario a las 12:00 horas (hora del centro de México) y lo difunde a partir de ese momento.',
      },
      {
        question: '¿Por qué el dólar en aeropuertos suele ser más caro?',
        answer: 'Por los costos operativos de ubicación y conveniencia inmediata, las casas de cambio en aeropuertos suelen aplicar spreads considerablemente más amplios que bancos o servicios digitales.',
      },
    ],
  },
  {
    slug: 'como-convertir-dolares-a-pesos-mexicanos',
    path: '/finance/guides/como-convertir-dolares-a-pesos-mexicanos',
    title: 'Cómo Convertir Dólares a Pesos Mexicanos Paso a Paso',
    seoTitle: 'Cómo Convertir Dólares a Pesos Mexicanos (Fórmula y Ejemplos) | RajInvestBox',
    metaDescription:
      'Guía práctica para convertir dólares (USD) a pesos mexicanos (MXN) y viceversa, con fórmula sencilla, ejemplos ilustrativos y consejos para evitar pérdidas por comisiones.',
    categoryLabel: 'Conversión de Divisas',
    readTimeEs: '4 min de lectura',
    publishedDate: '2026-04-02',
    updatedDate: '2026-04-15',
    author: 'Raj Singh Sengar',
    thumbnailVariant: 'photo-usd-mxn',
    thumbnailAlt: 'Conversión práctica de billetes de dólares estadounidenses a pesos mexicanos',
    excerpt:
      'Domina la fórmula exacta para pasar de USD a MXN y de MXN a USD, evita errores de redondeo y aprende cómo calcular el monto neto después de comisiones.',
    sections: [
      {
        heading: 'La regla matemática fundamental: multiplicar o dividir',
        paragraphs: [
          'Convertir divisas entre dólar estadounidense (USD) y peso mexicano (MXN) es muy sencillo una vez que identificas la dirección de tu operación y tienes el tipo de cambio expresado en pesos por cada dólar.',
        ],
        subheadings: [
          {
            title: 'De Dólares (USD) a Pesos Mexicanos (MXN)',
            paragraphs: [
              'Multiplica la cantidad de dólares por el tipo de cambio USD/MXN. Fórmula: Pesos (MXN) = Dólares (USD) × Tipo de Cambio.',
            ],
          },
          {
            title: 'De Pesos Mexicanos (MXN) a Dólares (USD)',
            paragraphs: [
              'Divide la cantidad de pesos mexicanos entre el tipo de cambio USD/MXN. Fórmula: Dólares (USD) = Pesos (MXN) ÷ Tipo de Cambio.',
            ],
          },
        ],
      },
      {
        heading: 'Pasos prácticos para obtener una cifra realista',
        paragraphs: [
          'Para que tu cálculo coincida con lo que realmente recibirás o pagarás en México, sigue estos pasos:',
        ],
        bullets: [
          'Confirma el tipo de cambio exacto que aplicará tu banco, tarjeta o casa de cambio (no solo la referencia interbancaria).',
          'Realiza la multiplicación o división utilizando al menos cuatro decimales en el tipo de cambio para evitar variaciones en montos grandes.',
          'Resta cualquier comisión fija o porcentual antes de considerar el monto como disponible.',
        ],
      },
      {
        heading: 'Cuándo conviene usar una tabla de conversión',
        paragraphs: [
          'Si viajas, vendes productos a turistas o manejas varios pagos en efectivo durante el día, generar una tabla personalizada USD a MXN (por ejemplo, de $10 en $10 hasta $500 USD) te permite verificar precios en segundos sin recalcular cada vez.',
        ],
      },
    ],
    practicalExample: {
      title: 'Ejemplo ilustrativo en ambas direcciones',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      summary: 'Usando un tipo de cambio ilustrativo de 18.0000 MXN por 1 USD:',
      steps: [
        'Convertir $100 USD a MXN: 100 × 18.0000 = $1,800.00 MXN.',
        'Convertir $1,800 MXN a USD: 1,800 ÷ 18.0000 = $100.00 USD.',
        'Convertir $275.50 USD a MXN: 275.50 × 18.0000 = $4,959.00 MXN.',
      ],
    },
    relatedToolSlugs: ['usd-to-mxn-converter', 'mxn-to-usd-converter', 'usd-mxn-conversion-table'],
    sources: [
      { name: 'Norma ISO 4217', note: 'Códigos estándar internacionales para dólar estadounidense (USD) y peso mexicano (MXN).' },
      { name: 'Banco de México', note: 'Convención de cotización del peso mexicano por unidad de dólar estadounidense.' },
    ],
    faqs: [
      {
        question: '¿Cuántos decimales se usan en el tipo de cambio USD/MXN?',
        answer: 'En el mercado financiero y en Banxico se utilizan habitualmente cuatro decimales (por ejemplo, 18.1250 MXN), mientras que en montos finales se redondea a dos decimales (centavos).',
      },
      {
        question: '¿Qué hago si mi banco me cobra una comisión fija aparte?',
        answer: 'Primero calcula la conversión con la tasa del banco y después resta la comisión convertida a pesos, o usa nuestra Calculadora de Comisiones USD/MXN para verlo automáticamente.',
      },
    ],
  },
  {
    slug: 'que-es-el-tipo-de-cambio-usd-mxn',
    path: '/finance/guides/que-es-el-tipo-de-cambio-usd-mxn',
    title: 'Qué es el Tipo de Cambio USD/MXN y Qué Factores lo Mueven',
    seoTitle: 'Qué es el Tipo de Cambio USD/MXN y Por Qué Cambia | RajInvestBox',
    metaDescription:
      'Descubre qué significa el par USD/MXN, cómo funciona el régimen de libre flotación en México y qué factores económicos mueven el precio del dólar frente al peso.',
    categoryLabel: 'Educación Financiera',
    readTimeEs: '5 min de lectura',
    publishedDate: '2026-04-03',
    updatedDate: '2026-04-15',
    author: 'Raj Singh Sengar',
    thumbnailVariant: 'photo-historical',
    thumbnailAlt: 'Tendencia histórica del tipo de cambio USD/MXN representando el mercado cambiario',
    excerpt:
      'Comprende cómo se lee el par USD/MXN, por qué el peso mexicano es una de las divisas emergentes más operadas del mundo y qué indicadores influyen en su precio.',
    sections: [
      {
        heading: 'Qué significa la notación USD/MXN',
        paragraphs: [
          'En los mercados financieros internacionales, los tipos de cambio se expresan siempre en pares. En el par USD/MXN, la primera divisa (USD) es la moneda base y la segunda (MXN) es la moneda cotizada.',
          'Esto significa que la cifra publicada responde a una pregunta directa: ¿cuántos pesos mexicanos se necesitan para comprar 1 dólar estadounidense? Si el par sube, el dólar se fortalece y el peso se deprecia; si baja, el peso mexicano se fortalece frente al dólar.',
        ],
      },
      {
        heading: 'El peso mexicano en régimen de libre flotación',
        paragraphs: [
          'Desde finales de 1994, México opera bajo un régimen de tipo de cambio flexible o de libre flotación. Esto significa que el precio del dólar no lo fija un decreto gubernamental, sino la oferta y la demanda en los mercados financieros globales las 24 horas durante los días hábiles.',
          'El peso mexicano destaca además por su alta liquidez internacional: se negocia activamente en Asia, Europa y América, lo que provoca que reaccione rápidamente ante noticias económicas globales.',
        ],
      },
      {
        heading: 'Factores principales que influyen en el USD/MXN',
        paragraphs: [
          'Aunque nadie puede predecir el tipo de cambio con certeza, existen variables económicas que suelen generar movimientos relevantes:',
        ],
        bullets: [
          'Tasas de interés: el diferencial entre la tasa objetivo de Banxico y la Reserva Federal de Estados Unidos (Fed) influye en los flujos de capital.',
          'Inflación y crecimiento económico: datos de precios, empleo y PIB en México y Estados Unidos modifican las expectativas de los inversionistas.',
          'Comercio exterior y remesas: las exportaciones mexicanas, la inversión extranjera directa y las remesas aumentan la entrada de dólares al país.',
          'Sentimiento global de riesgo: en episodios de incertidumbre internacional, muchos inversionistas buscan refugio en dólares, presionando al alza el par USD/MXN.',
        ],
      },
    ],
    practicalExample: {
      title: 'Ejemplo ilustrativo de apreciación y depreciación',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      summary: 'Compara dos escenarios para una empresa mexicana que importa un equipo de $10,000 USD:',
      steps: [
        'Escenario A (tasa ilustrativa 17.50 MXN): el equipo cuesta $175,000 MXN.',
        'Escenario B (tasa ilustrativa 18.55 MXN, subida de +6.00%): el mismo equipo cuesta $185,500 MXN.',
        'El movimiento cambiario generó $10,500 MXN de variación en el costo sin que cambiara el precio original en dólares.',
      ],
    },
    relatedToolSlugs: ['usd-mxn-rate-comparison', 'usd-mxn-historical-rate', 'usd-mxn-percentage-change'],
    sources: [
      { name: 'Banco de México (Banxico)', note: 'Documentación sobre el régimen cambiario de libre flotación y política monetaria.' },
      { name: 'Banco de Pagos Internacionales (BIS)', note: 'Encuestas trienales sobre liquidez global del peso mexicano en mercados FX.' },
    ],
    faqs: [
      {
        question: '¿Quién fija el precio del dólar en México?',
        answer: 'El mercado cambiario por oferta y demanda. Banxico calcula y publica referencias estadísticas como el FIX, pero no fija un precio único obligatorio para las operaciones privadas.',
      },
      {
        question: '¿Si el tipo de cambio USD/MXN baja, es bueno para todos?',
        answer: 'No necesariamente. Un peso fuerte abarata importaciones y viajes al extranjero, pero reduce los pesos que reciben exportadores, negocios turísticos que cobran en USD y familias que reciben remesas.',
      },
    ],
  },
  {
    slug: 'como-calcular-comisiones-al-cambiar-dolares',
    path: '/finance/guides/como-calcular-comisiones-al-cambiar-dolares',
    title: 'Cómo Calcular Comisiones al Cambiar Dólares y Detectar Costos Ocultos',
    seoTitle: 'Cómo Calcular Comisiones al Cambiar Dólares (Guía Práctica) | RajInvestBox',
    metaDescription:
      'Aprende a calcular comisiones fijas, porcentuales y el margen oculto (spread) al cambiar dólares a pesos mexicanos para saber cuánto pagas realmente.',
    categoryLabel: 'Comisiones y Ahorro',
    readTimeEs: '5 min de lectura',
    publishedDate: '2026-04-04',
    updatedDate: '2026-04-15',
    author: 'Raj Singh Sengar',
    thumbnailVariant: 'svg-fee',
    thumbnailAlt: 'Análisis de comisiones fijas, porcentuales y spread oculto en el cambio de dólares',
    excerpt:
      'Un anuncio de “0% comisión” casi nunca significa gratis. Aprende a calcular tu tipo de cambio efectivo y descubrir el verdadero costo total en pesos mexicanos.',
    sections: [
      {
        heading: 'Los tres componentes del costo al cambiar divisas',
        paragraphs: [
          'Cuando cambias dólares a pesos mexicanos (o viceversa), el costo real rara vez aparece en una sola línea del comprobante. En la práctica, debes sumar tres posibles cobros:',
        ],
        bullets: [
          'Comisión fija: una cantidad establecida por operación (por ejemplo, $5 USD o $100 MXN sin importar el monto).',
          'Comisión porcentual: un porcentaje aplicado sobre el volumen cambiado (por ejemplo, 1.5% o 2.5%).',
          'Margen cambiario o spread oculto: la diferencia entre el tipo de cambio de referencia del mercado y la tasa menos favorable que te ofrece el proveedor.',
        ],
      },
      {
        heading: 'Cómo detectar el costo oculto en el tipo de cambio',
        paragraphs: [
          'Para conocer cuánto te cuesta realmente el margen del tipo de cambio, compara siempre el resultado de la oferta contra el valor de mercado en ese mismo momento.',
          'La fórmula es directa: Costo del Spread (MXN) = (Tasa de Mercado − Tasa Ofrecida) × Dólares cambiados. Después suma cualquier comisión fija o porcentual para obtener el costo total real.',
        ],
      },
      {
        heading: 'La métrica definitiva: el tipo de cambio efectivo',
        paragraphs: [
          'En lugar de comparar promesas publicitarias, divide los pesos netos que realmente recibes entre los dólares totales que pagaste o entregaste. Ese número es tu tipo de cambio efectivo: el proveedor que te entregue la tasa efectiva más alta al vender dólares (o la más baja al comprarlos) es objetivamente el más conveniente.',
        ],
      },
    ],
    practicalExample: {
      title: 'Ejemplo ilustrativo: “Sin comisión” vs. comisión transparente',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo).',
      summary: 'Comparación al cambiar $1,000 USD con tasa de mercado ilustrativa de 18.00 MXN:',
      steps: [
        'Proveedor A (“$0 comisión”, tasa ofrecida 17.25 MXN): recibes $17,250 MXN. Costo real oculto: $750 MXN (4.17%).',
        'Proveedor B ($10 USD de comisión fija, tasa ofrecida 17.85 MXN): conviertes $990 × 17.85 = $17,671.50 MXN. Costo real total: $328.50 MXN (1.83%).',
        'Aunque el Proveedor B mostró una comisión visible, te dejó $421.50 MXN más en tu bolsillo.',
      ],
    },
    relatedToolSlugs: ['dollar-exchange-fee-calculator', 'currency-exchange-calculator', 'dollar-rate-difference-calculator'],
    sources: [
      { name: 'CONDUSEF (México)', note: 'Recomendaciones de educación financiera sobre transparencia de comisiones y servicios financieros.' },
      { name: 'Banco de México', note: 'Referencias de mercado cambiario para contrastar márgenes comerciales.' },
    ],
    faqs: [
      {
        question: '¿Las tarjetas de débito o crédito cobran comisión por compras en dólares?',
        answer: 'Algunas tarjetas aplican solo el tipo de cambio de la red (Visa/Mastercard) y otras añaden un porcentaje adicional por transacción internacional. Revisa la carátula de comisiones de tu banco.',
      },
      {
        question: '¿Qué es la Conversión Dinámica de Divisas (DCC) en terminales?',
        answer: 'Es cuando una terminal o cajero extranjero te ofrece cobrarte directamente en tu moneda local. Suele incluir un tipo de cambio desfavorable; normalmente conviene elegir el cobro en la moneda local del país donde compras.',
      },
    ],
  },
  {
    slug: 'diferencia-entre-tipo-de-cambio-de-compra-y-venta',
    path: '/finance/guides/diferencia-entre-tipo-de-cambio-de-compra-y-venta',
    title: 'Diferencia Entre Tipo de Cambio de Compra y Venta en México',
    seoTitle: 'Tipo de Cambio de Compra y Venta: Diferencia Explicada | RajInvestBox',
    metaDescription:
      'Aprende qué significa el tipo de cambio de compra y venta en bancos y casas de cambio de México, cuál te aplica en cada operación y cómo calcular el spread.',
    categoryLabel: 'Conceptos Bancarios',
    readTimeEs: '4 min de lectura',
    publishedDate: '2026-04-05',
    updatedDate: '2026-04-15',
    author: 'Raj Singh Sengar',
    thumbnailVariant: 'photo-bank',
    thumbnailAlt: 'Comparación de precios de compra y venta del dólar en pizarras bancarias de México',
    excerpt:
      'Nunca vuelvas a confundir las columnas de “Compra” y “Venta” en un banco o casa de cambio. Aprende la regla infalible para leerlas y medir el spread.',
    sections: [
      {
        heading: 'La regla de oro: siempre se lee desde el punto de vista del banco',
        paragraphs: [
          'La confusión más frecuente en ventanillas y pizarras cambiarias ocurre porque los clientes leen “Compra” y “Venta” pensando en su propia acción. Sin embargo, los carteles siempre describen lo que hace el banco o la casa de cambio:',
        ],
        subheadings: [
          {
            title: 'Tipo de cambio de COMPRA (siempre el número más bajo)',
            paragraphs: [
              'Es el precio al que el banco TE COMPRA dólares. Es decir, es la tasa que te aplica cuando tú entregas dólares y recibes pesos mexicanos.',
            ],
          },
          {
            title: 'Tipo de cambio de VENTA (siempre el número más alto)',
            paragraphs: [
              'Es el precio al que el banco TE VENDE dólares. Es la tasa que te aplica cuando tú pagas con pesos mexicanos para obtener dólares (o cuando pagas un cargo en dólares con tarjeta).',
            ],
          },
        ],
      },
      {
        heading: 'Qué es el spread cambiario y por qué importa',
        paragraphs: [
          'La diferencia entre el precio de venta y el precio de compra se conoce como spread cambiario. Representa el margen con el que la institución cubre su riesgo de volatilidad, costos de manejo de efectivo y ganancia comercial.',
          'En operaciones digitales o montos altos el spread suele ser más estrecho; en billetes físicos en ventanilla o aeropuertos suele ser significativamente más amplio.',
        ],
      },
      {
        heading: 'Cómo aprovechar esta información al comparar bancos',
        paragraphs: [
          'Un mismo banco puede tener una tasa competitiva para venta pero poco atractiva para compra (o al revés). Por eso conviene anotar ambas cifras en nuestro Comparador Bancario antes de operar:',
        ],
        bullets: [
          'Si vas a vender dólares para recibir pesos: prioriza el banco con el precio de COMPRA más alto.',
          'Si vas a comprar dólares pagando pesos: prioriza el banco con el precio de VENTA más bajo.',
          'Evita cambiar pesos a dólares y volver a cambiarlos a pesos en efectivo en pocos días, pues pagarías el spread completo.',
        ],
      },
    ],
    practicalExample: {
      title: 'Ejemplo ilustrativo de lectura de pizarra bancaria',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo ni cotización oficial).',
      summary: 'Supón una pizarra ilustrativa con Compra: 17.50 MXN y Venta: 18.40 MXN (spread de $0.90 MXN):',
      steps: [
        'Si llevas $500 USD para recibir pesos (el banco te compra USD): 500 × 17.50 = $8,750.00 MXN.',
        'Si quieres comprar $500 USD con pesos (el banco te vende USD): 500 × 18.40 = $9,200.00 MXN.',
        'La brecha entre ambas operaciones en $500 USD es de $450.00 MXN.',
      ],
    },
    relatedToolSlugs: ['bank-exchange-rate-comparison', 'dollar-rate-difference-calculator', 'precio-del-dolar-hoy'],
    sources: [
      { name: 'CONDUSEF (México)', note: 'Guías educativas sobre compra-venta de divisas y transparencia de precios al consumidor.' },
      { name: 'Banco de México', note: 'Glosario financiero sobre operaciones cambiarias y diferenciales de compra-venta.' },
    ],
    faqs: [
      {
        question: '¿Por qué el tipo de cambio de venta siempre es más alto que el de compra?',
        answer: 'Porque el intermediario compra dólares a un precio menor y los vende a un precio mayor para cubrir sus gastos operativos, riesgo de mercado y margen comercial.',
      },
      {
        question: '¿Qué tasa usan los bancos cuando compro en línea en dólares con tarjeta mexicana?',
        answer: 'Generalmente aplican un tipo de cambio cercano a su precio de venta o al tipo de cambio interbancario de la red de pagos, según el contrato de cada tarjeta.',
      },
    ],
  },
  {
    slug: 'como-enviar-dinero-de-estados-unidos-a-mexico',
    path: '/finance/guides/como-enviar-dinero-de-estados-unidos-a-mexico',
    title: 'Cómo Enviar Dinero de Estados Unidos a México Ahorrando en Tipo de Cambio',
    seoTitle: 'Cómo Enviar Dinero de Estados Unidos a México (Guía Práctica) | RajInvestBox',
    metaDescription:
      'Conoce los métodos principales para enviar dinero de Estados Unidos a México, cómo comparar remesadoras y bancos, y cómo maximizar los pesos que recibe tu familia.',
    categoryLabel: 'Remesas y Transferencias',
    readTimeEs: '5 min de lectura',
    publishedDate: '2026-04-06',
    updatedDate: '2026-04-15',
    author: 'Raj Singh Sengar',
    thumbnailVariant: 'photo-transfer',
    thumbnailAlt: 'Envío de dinero y remesas desde Estados Unidos a México mediante dispositivos móviles',
    excerpt:
      'Compara depósito bancario, cobro en efectivo y transferencias digitales de Estados Unidos a México para que lleguen más pesos por cada dólar enviado.',
    sections: [
      {
        heading: 'Métodos principales para enviar dinero a México',
        paragraphs: [
          'Hoy existen múltiples alternativas reguladas para transferir dinero desde Estados Unidos a México. La mejor opción depende de la rapidez que necesites, el monto y cómo prefiere recibirlo tu familiar:',
        ],
        subheadings: [
          {
            title: '1. Depósito directo a cuenta bancaria en México (CLABE)',
            paragraphs: [
              'Suele ofrecer mejores tipos de cambio y tarifas más bajas que el envío en efectivo. Solo necesitas el nombre completo del beneficiario y su cuenta CLABE de 18 dígitos en México.',
            ],
          },
          {
            title: '2. Cobro en efectivo en ventanilla o tienda corresponsal',
            paragraphs: [
              'Útil cuando el destinatario no cuenta con cuenta bancaria o necesita efectivo inmediato. Es importante comparar el tipo de cambio aplicado y confirmar los requisitos de identificación oficial.',
            ],
          },
          {
            title: '3. Transferencia bancaria internacional (Wire)',
            paragraphs: [
              'Habitual para montos altos o pagos empresariales, aunque las comisiones fijas y de bancos intermediarios suelen hacerla menos rentable para envíos pequeños.',
            ],
          },
        ],
      },
      {
        heading: 'Cómo comparar servicios antes de enviar tu remesa',
        paragraphs: [
          'Antes de confirmar cualquier transferencia, verifica cuatro factores clave en el resumen previo al pago:',
        ],
        bullets: [
          'Cuánto pagas en total en USD (monto enviado + comisión de envío).',
          'Qué tipo de cambio USD/MXN te garantizan al momento del envío.',
          'Cuántos pesos mexicanos exactos recibirá el destinatario en México.',
          'Tiempo estimado de entrega y forma de pago (cuenta bancaria/débito suele ser más barata que tarjeta de crédito).',
        ],
      },
      {
        heading: 'Herramientas oficiales de verificación',
        paragraphs: [
          'La Procuraduría Federal del Consumidor (Profeco) publica periódicamente el programa “Quién es Quién en el Envío de Dinero”, que permite consultar promedios de comisiones y tipos de cambio de remesadoras activas en el corredor Estados Unidos–México.',
        ],
      },
    ],
    practicalExample: {
      title: 'Ejemplo ilustrativo de comparación de envío de $350 USD',
      note: 'Ejemplo ilustrativo (no es tipo de cambio en vivo ni cotización de ninguna empresa).',
      summary: 'Envío mensual de $350 USD con tipo de cambio de mercado ilustrativo de 18.00 MXN:',
      steps: [
        'Opción 1 (tarifa $0 USD, tasa 17.35 MXN): el beneficiario recibe $6,072.50 MXN.',
        'Opción 2 (tarifa $3.99 USD incluida, tasa 17.80 MXN): se convierten $346.01 × 17.80 = $6,158.98 MXN.',
        'En 12 envíos al año, la diferencia ilustrativa de $86.48 MXN por envío suma más de $1,037 MXN adicionales para la familia.',
      ],
    },
    relatedToolSlugs: ['money-transfer-calculator', 'dollar-exchange-fee-calculator', 'usd-to-mxn-converter'],
    sources: [
      { name: 'Profeco – Quién es Quién en el Envío de Dinero', note: 'Referencia pública mexicana para comparar costos de envío de remesas.' },
      { name: 'CFPB (Consumer Financial Protection Bureau)', note: 'Normativa estadounidense de divulgación previa de tarifas y tipo de cambio en remesas.' },
    ],
    faqs: [
      {
        question: '¿Qué datos necesito para enviar dinero directo a un banco en México?',
        answer: 'Generalmente el nombre completo del titular tal como aparece en su cuenta, nombre del banco y su clave bancaria estandarizada (CLABE) de 18 dígitos.',
      },
      {
        question: '¿Por qué es más caro pagar un envío con tarjeta de crédito?',
        answer: 'Porque muchas plataformas aplican un cargo porcentual extra por procesamiento y algunos bancos emisores clasifican la operación como disposición de efectivo con intereses inmediatos.',
      },
    ],
  },
];

export const FINANCE_ARTICLES_BY_SLUG: Record<string, FinanceArticleMeta> = Object.fromEntries(
  FINANCE_ARTICLES.map((article) => [article.slug, article])
);
