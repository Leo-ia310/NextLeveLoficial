
export type Category = 'todos' | 'finanzas' | 'consultoria' | 'tendencias';

export type Post = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  youtubeId: string | null;
  category: Category;
  tags: string[];
  date: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
  isVideoOnly?: boolean;
  videoTitle?: string;
  seoTitle: string;
  seoDescription: string;
};

export const blogPosts: Record<string, Record<string, Post[]>> = {
  es: {
    posts: [
      {
        id: 1,
        title: 'Proyecciones Económicas Globales para 2025',
        slug: 'proyecciones-economicas-2025',
        excerpt: 'Un análisis respaldado por datos del FMI y el Banco Mundial sobre el crecimiento económico esperado para 2025.',
        content: `
          <p>El panorama económico global para 2025 presenta desafíos y oportunidades únicas. Según los últimos informes del Fondo Monetario Internacional (FMI) y el Banco Mundial, se espera una estabilización en los mercados emergentes, aunque la volatilidad en las tasas de interés seguirá siendo un factor crítico.</p>
          <h3>Puntos Clave:</h3>
          <ul>
            <li>Crecimiento moderado en economías avanzadas.</li>
            <li>Resiliencia de los mercados emergentes frente a la inflación.</li>
            <li>Impacto de la tecnología verde en el PIB global.</li>
          </ul>
          <p>Las empresas deben prepararse para un entorno de crédito más restrictivo pero con una demanda de consumo sostenida en sectores tecnológicos.</p>
        `,
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80',
        youtubeId: null,
        category: 'finanzas',
        tags: ['economía', 'macroeconomía', 'global'],
        date: '2024-12-01',
        readTime: '6 min',
        author: {
          name: 'María Fernández',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
        seoTitle: 'Proyecciones Económicas Globales 2025 | Next Level',
        seoDescription: 'Análisis profundo sobre el crecimiento económico global en 2025 basado en datos del FMI y Banco Mundial.'
      },
      {
        id: 2,
        title: 'IA en Consultoría: Transformando la Estrategia',
        slug: 'ia-consultoria-transformacion',
        excerpt: 'Cómo la inteligencia artificial está redefiniendo la eficiencia y el análisis en el sector de la consultoría.',
        content: `
          <p>La inteligencia artificial no es solo una herramienta, es un cambio de paradigma. En la consultoría moderna, la IA permite procesar volúmenes de datos que antes eran inabarcables, permitiendo predicciones más precisas y recomendaciones personalizadas.</p>
          <h3>¿Cómo lo estamos aplicando?</h3>
          <p>Desde la automatización de procesos repetitivos hasta el análisis de sentimientos en grandes corporaciones, la IA está en el centro de nuestra estrategia.</p>
        `,
        image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/financial-advisory-concept-illustration--17047cd6-20251029233035.jpg',
        youtubeId: 'dQw4w9WgXcQ',
        category: 'consultoria',
        tags: ['IA', 'consultoría', 'negocios'],
        date: '2024-11-20',
        readTime: '8 min',
        author: {
          name: 'Carlos López',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        },
        seoTitle: 'IA en Consultoría y Estrategia Empresarial | Next Level',
        seoDescription: 'Descubre cómo la IA está transformando la consultoría de negocios y mejorando la toma de decisiones estratégicas.'
      },
      {
        id: 3,
        title: 'Tendencias Empresariales que Dominarán 2025',
        slug: 'tendencias-empresariales-2025',
        excerpt: 'Automatización, análisis predictivo y sostenibilidad serán los pilares claves del crecimiento.',
        content: `
          <p>El 2025 se perfila como el año de la consolidación tecnológica. Las empresas que no adopten modelos sostenibles y automatizados se quedarán atrás.</p>
          <p>La sostenibilidad ya no es opcional; es una demanda del mercado y una necesidad operativa para la eficiencia de costos a largo plazo.</p>
        `,
        image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/accounting-and-business-management-conce-8c2a96f2-20251029233035.jpg',
        youtubeId: null,
        category: 'tendencias',
        tags: ['tendencias', 'negocios', 'innovación'],
        date: '2024-10-15',
        readTime: '5 min',
        author: {
          name: 'Laura Gómez',
          avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        },
        seoTitle: 'Tendencias Empresariales 2025 | Next Level Business',
        seoDescription: 'Explora las tendencias clave para el 2025: automatización, sostenibilidad y análisis de datos.'
      },
      {
        id: 4,
        title: '¿Qué es el Bookkeeping? La Guía Completa para tu Negocio',
        slug: 'que-es-el-bookkeeping',
        excerpt: 'Aprende qué es el bookkeeping, por qué es vital para tu empresa y cómo se diferencia de la contabilidad.',
        content: `
          <p>El <strong>bookkeeping</strong> o teneduría de libros es el proceso de registrar las transacciones financieras diarias y mantener registros financieros precisos. Es el corazón de cualquier sistema contable saludable.</p>
          
          <h3>¿Por qué es importante?</h3>
          <p>Sin un registro preciso de las ventas, compras, pagos y recibos, es imposible saber si tu negocio es realmente rentable. El bookkeeping te permite:</p>
          <ul>
            <li>Mantener registros precisos para el cumplimiento fiscal.</li>
            <li>Gestionar el flujo de caja de manera efectiva.</li>
            <li>Tomar decisiones informadas basadas en datos reales.</li>
            <li>Facilitar el trabajo de tu contador al final del año.</li>
          </ul>

          <h3>Métodos de Bookkeeping</h3>
          <p>Existen tres enfoques principales que las empresas suelen utilizar:</p>
          <ol>
            <li><strong>Entrada Simple:</strong> Se registra cada transacción una sola vez. Es ideal para negocios muy pequeños con poco volumen de transacciones.</li>
            <li><strong>Doble Entrada:</strong> Cada transacción se registra dos veces (un débito y un crédito). Es más preciso y ayuda a detectar errores fácilmente.</li>
            <li><strong>Contabilidad de Devengo (Accrual):</strong> Registra las transacciones cuando se incurren, no necesariamente cuando el dinero cambia de manos. Ofrece una visión financiera más completa.</li>
          </ol>

          <h3>Diferencia entre Bookkeeping y Contabilidad</h3>
          <p>Mientras que el bookkeeping se centra en el registro diario de transacciones, la contabilidad implica el análisis, la interpretación y el resumen de esos datos para la toma de decisiones estratégicas.</p>
        `,
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&q=80',
        youtubeId: null,
        category: 'finanzas',
        tags: ['bookkeeping', 'contabilidad', 'finanzas'],
        date: '2025-01-10',
        readTime: '7 min',
        author: {
          name: 'María Fernández',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
        seoTitle: '¿Qué es el Bookkeeping? Guía Completa 2026 | Next Level',
        seoDescription: 'Aprende la importancia del bookkeeping para tu empresa, métodos principales y diferencias con la contabilidad.'
      },
      {
        id: 5,
        title: 'Estrategias de Planificación Fiscal 2026',
        slug: 'planificacion-fiscal-2026',
        excerpt: 'Optimiza tu carga tributaria y cumple con las normativas vigentes mediante una planificación proactiva.',
        content: `
          <p>La planificación fiscal no se trata de evadir impuestos, sino de utilizar las leyes a tu favor para optimizar la carga tributaria de tu empresa.</p>
          <p>Para el 2026, anticipamos cambios significativos en las deducciones por inversión tecnológica y créditos fiscales por sostenibilidad.</p>
        `,
        image: 'https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?w=1920&q=80',
        youtubeId: null,
        category: 'finanzas',
        tags: ['impuestos', 'finanzas', 'estrategia'],
        date: '2025-01-12',
        readTime: '5 min',
        author: {
          name: 'Carlos López',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        },
        seoTitle: 'Planificación Fiscal 2026 | Estrategias para Empresas',
        seoDescription: 'Guía sobre planificación fiscal proactiva para optimizar impuestos en 2026.'
      }
    ]
  },
  en: {
    posts: [
      {
        id: 1,
        title: 'Global Economic Outlook for 2025',
        slug: 'global-economic-outlook-2025',
        excerpt: 'A data-based analysis from IMF and World Bank forecasts for 2025 global growth.',
        content: `
          <p>The global economic landscape for 2025 presents unique challenges and opportunities. According to the latest reports from the IMF and the World Bank, stabilization in emerging markets is expected, though interest rate volatility will remain a critical factor.</p>
          <h3>Key Points:</h3>
          <ul>
            <li>Moderate growth in advanced economies.</li>
            <li>Resilience of emerging markets against inflation.</li>
            <li>Impact of green technology on global GDP.</li>
          </ul>
        `,
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80',
        youtubeId: null,
        category: 'finanzas',
        tags: ['economy', 'macroeconomics', 'global'],
        date: '2024-12-01',
        readTime: '6 min',
        author: {
          name: 'Maria Fernandez',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
        seoTitle: 'Global Economic Outlook 2025 | Next Level Business',
        seoDescription: 'In-depth analysis of global economic growth in 2025 based on IMF and World Bank data.'
      },
      {
        id: 2,
        title: 'AI in Consulting: Transforming Strategy',
        slug: 'ai-consulting-strategy',
        excerpt: 'How artificial intelligence is redefining efficiency and analysis in the consulting sector.',
        content: `
          <p>Artificial intelligence is not just a tool; it's a paradigm shift. In modern consulting, AI allows for processing volumes of data that were previously unmanageable, enabling more precise predictions and personalized recommendations.</p>
        `,
        image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/financial-advisory-concept-illustration--17047cd6-20251029233035.jpg',
        youtubeId: 'dQw4w9WgXcQ',
        category: 'consultoria',
        tags: ['AI', 'consulting', 'business'],
        date: '2024-11-20',
        readTime: '8 min',
        author: {
          name: 'Carlos Lopez',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        },
        seoTitle: 'AI in Consulting and Business Strategy | Next Level',
        seoDescription: 'Discover how AI is transforming business consulting and improving strategic decision-making.'
      },
      {
        id: 3,
        title: 'Business Trends That Will Dominate 2025',
        slug: 'business-trends-2025',
        excerpt: 'Automation, predictive analytics, and sustainability will drive the next wave of growth.',
        content: `
          <p>2025 is shaping up to be the year of technological consolidation. Companies that do not adopt sustainable and automated models will be left behind.</p>
        `,
        image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/accounting-and-business-management-conce-8c2a96f2-20251029233035.jpg',
        youtubeId: null,
        category: 'tendencias',
        tags: ['trends', 'innovation', 'business'],
        date: '2024-10-15',
        readTime: '5 min',
        author: {
          name: 'Laura Gomez',
          avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        },
        seoTitle: 'Business Trends 2025 | Next Level Business Consulting',
        seoDescription: 'Explore key trends for 2025: automation, sustainability, and data analytics.'
      },
      {
        id: 4,
        title: 'What is Bookkeeping? The Complete Guide for Your Business',
        slug: 'what-is-bookkeeping',
        excerpt: 'Learn what bookkeeping is, why it is vital for your company, and how it differs from accounting.',
        content: `
          <p><strong>Bookkeeping</strong> is the process of recording daily financial transactions and maintaining accurate financial records. It is the heart of any healthy accounting system.</p>
          
          <h3>Why is it important?</h3>
          <p>Without an accurate record of sales, purchases, payments, and receipts, it is impossible to know if your business is truly profitable. Bookkeeping allows you to:</p>
          <ul>
            <li>Maintain accurate records for tax compliance.</li>
            <li>Manage cash flow effectively.</li>
            <li>Make informed decisions based on real data.</li>
            <li>Facilitate your accountant's work at the end of the year.</li>
          </ul>

          <h3>Bookkeeping Methods</h3>
          <ol>
            <li><strong>Single-entry:</strong> Each transaction is recorded only once. Ideal for very small businesses.</li>
            <li><strong>Double-entry:</strong> Each transaction is recorded twice (a debit and a credit). More accurate and helps detect errors.</li>
            <li><strong>Accrual Accounting:</strong> Records transactions when they are incurred, offering a more complete financial view.</li>
          </ol>
        `,
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&q=80',
        youtubeId: null,
        category: 'finanzas',
        tags: ['bookkeeping', 'accounting', 'finance'],
        date: '2025-01-10',
        readTime: '7 min',
        author: {
          name: 'Maria Fernandez',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
        seoTitle: 'What is Bookkeeping? Complete Guide 2026 | Next Level',
        seoDescription: 'Learn the importance of bookkeeping for your business, main methods, and differences with accounting.'
      },
      {
        id: 5,
        title: '2026 Tax Planning Strategies',
        slug: 'tax-planning-2026',
        excerpt: 'Optimize your tax burden and comply with current regulations through proactive planning.',
        content: `
          <p>Tax planning is not about tax evasion, but about using laws to your advantage to optimize your company's tax burden.</p>
          <p>For 2026, we anticipate significant changes in deductions for technological investment and sustainability tax credits.</p>
        `,
        image: 'https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?w=1920&q=80',
        youtubeId: null,
        category: 'finanzas',
        tags: ['tax', 'finance', 'strategy'],
        date: '2025-01-12',
        readTime: '5 min',
        author: {
          name: 'Carlos Lopez',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        },
        seoTitle: 'Tax Planning 2026 | Business Strategies',
        seoDescription: 'Guide on proactive tax planning to optimize taxes in 2026.'
      }
    ]
  }
};
