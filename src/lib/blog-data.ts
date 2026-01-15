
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
        id: 2,
        title: '¿Qué es Bookkeeping?',
        slug: 'what-is-bookkeeping',
        excerpt: 'Conoce más sobre lo que hacen los bookkeepers (tenedores de libros) y cómo empezar en esta carrera.',
        content: `
          <p>Los <strong>bookkeepers</strong> (o tenedores de libros) gestionan las cuentas financieras de una empresa, asegurándose de que sean precisas y fáciles de revisar. Su trabajo desempeña un papel importante en el funcionamiento de una empresa exitosa.</p>

          <h3>¿Qué es Bookkeeping?</h3>
          <p><strong>Bookkeeping</strong>, o teneduría de libros, es el proceso de seguimiento de las transacciones financieras de una empresa. Estos servicios incluyen el registro del dinero que entra y sale de una empresa, como los pagos de los clientes y los pagos realizados a los proveedores. Aunque los contables solían llevar esta información en libros físicos, gran parte del proceso se realiza ahora en programas computarizados.</p>
          <p>Es una habilidad que se utiliza tanto en las grandes como en las pequeñas empresas, y necesaria en casi todos los negocios e industrias.</p>

          <blockquote>
            <p><strong>¿Sabías que…?</strong> La teneduría de libros como profesión se remonta al siglo XV, cuando el matemático italiano Frater Luca Pacioli—el padre de la contabilidad moderna—detalló muchos sistemas y herramientas de contabilidad que aún se utilizan hoy en día, incluida la contabilidad por partida doble.</p>
          </blockquote>

          <h3>¿Qué hace un Bookkeeper?</h3>
          <p>El trabajo de un bookkeeper puede variar en función de las necesidades de las empresas. Puede trabajar en una gran empresa, en una pequeña o como autónomo. Estas son algunas de las tareas que puedes realizar como parte de este trabajo:</p>
          <ul>
            <li>Registrar las transacciones utilizando programas de contabilidad, hojas de cálculo y bases de datos</li>
            <li>Recopilar y organizar los registros financieros, los estados de tesorería, los documentos bancarios y los estados de pérdidas</li>
            <li>Generar facturas y recibir pagos de los clientes</li>
            <li>Dar seguimiento de los débitos y créditos de varias cuentas</li>
            <li>Conciliar los estados financieros</li>
            <li>Crear balances y cuentas de resultados</li>
            <li>Revisar la exactitud de los informes</li>
            <li>Completar las nóminas</li>
            <li>Presentar las declaraciones de impuestos de la empresa</li>
          </ul>

          <h3>Sueldos de los Bookkeepers: ¿Cuánto puedes ganar?</h3>
          <p>El salario anual medio de los bookkeepers en México es de aproximadamente <strong>169,223 MXN</strong> según datos de Salary Expert. Puedes elegir entre puestos a tiempo completo o parcial y hasta trabajar en una oficina o desde tu casa, lo que ofrece gran flexibilidad.</p>

          <h3>Bookkeeper vs. Contable: ¿Cuál es la diferencia?</h3>
          <p>Tanto los contables como los bookkeepers trabajan para mantener registros precisos de las finanzas, y a veces los términos se utilizan indistintamente. Sin embargo, hay diferencias importantes:</p>
          <ul>
            <li><strong>Bookkeepers:</strong> Se centran en tareas administrativas, como completar las nóminas y registrar las entradas y salidas de dinero.</li>
            <li><strong>Contables:</strong> Ayudan a las empresas a comprender el panorama general de su situación financiera. Pueden interpretar los registros financieros elaborados por un bookkeeper para evaluar la salud financiera de una empresa. También pueden realizar auditorías y preparar declaraciones de impuestos.</li>
          </ul>
          <p>Convertirse en contable suele requerir más formación, pero ser bookkeeper puede ser un excelente primer paso en tu carrera financiera.</p>

          <h3>Métodos de Bookkeeping</h3>
          <p>Existen tres enfoques principales que las empresas suelen utilizar:</p>
          <ol>
            <li><strong>Entrada Simple:</strong> Se registra cada transacción una sola vez. Es ideal para negocios muy pequeños con poco volumen de transacciones.</li>
            <li><strong>Partida Doble:</strong> Cada transacción se registra dos veces (un débito y un crédito). Es más preciso y ayuda a detectar errores fácilmente. Este método fue desarrollado por Luca Pacioli en el siglo XV.</li>
            <li><strong>Contabilidad de Devengo (Accrual):</strong> Registra las transacciones cuando se incurren, no necesariamente cuando el dinero cambia de manos. Ofrece una visión financiera más completa.</li>
          </ol>
        `,
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&q=80',
        youtubeId: null,
        category: 'finanzas',
        tags: ['bookkeeping', 'que es bookkeeping', 'teneduría de libros', 'contabilidad', 'finanzas', 'carrera', 'bookkeeper', 'contador', 'registro contable'],
        date: '2025-01-10',
        readTime: '8 min',
        author: {
          name: 'María Fernández',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
        seoTitle: '¿Qué es Bookkeeping? Guía Completa 2026 | Teneduría de Libros',
        seoDescription: 'Descubre qué es el bookkeeping (teneduría de libros), qué hace un bookkeeper, cuánto ganan y la diferencia con contabilidad. Guía completa para empezar en esta carrera.'
      },
      {
        id: 1,
        title: '¿Qué es Bookkeeping?',
        slug: 'que-es-el-bookkeeping',
        excerpt: 'Conoce más sobre lo que hacen los bookkeepers (tenedores de libros) y cómo empezar en esta carrera.',
        content: `
          <p>Los <strong>bookkeepers</strong> (o tenedores de libros) gestionan las cuentas financieras de una empresa, asegurándose de que sean precisas y fáciles de revisar. Su trabajo desempeña un papel importante en el funcionamiento de una empresa exitosa.</p>

          <h3>¿Qué es Bookkeeping?</h3>
          <p><strong>Bookkeeping</strong>, o teneduría de libros, es el proceso de seguimiento de las transacciones financieras de una empresa. Estos servicios incluyen el registro del dinero que entra y sale de una empresa, como los pagos de los clientes y los pagos realizados a los proveedores. Aunque los contables solían llevar esta información en libros físicos, gran parte del proceso se realiza ahora en programas computarizados.</p>
          <p>Es una habilidad que se utiliza tanto en las grandes como en las pequeñas empresas, y necesaria en casi todos los negocios e industrias.</p>

          <blockquote>
            <p><strong>¿Sabías que…?</strong> La teneduría de libros como profesión se remonta al siglo XV, cuando el matemático italiano Frater Luca Pacioli—el padre de la contabilidad moderna—detalló muchos sistemas y herramientas de contabilidad que aún se utilizan hoy en día, incluida la contabilidad por partida doble.</p>
          </blockquote>

          <h3>¿Qué hace un Bookkeeper?</h3>
          <p>El trabajo de un bookkeeper puede variar en función de las necesidades de las empresas. Puede trabajar en una gran empresa, en una pequeña o como autónomo. Estas son algunas de las tareas que puedes realizar como parte de este trabajo:</p>
          <ul>
            <li>Registrar las transacciones utilizando programas de contabilidad, hojas de cálculo y bases de datos</li>
            <li>Recopilar y organizar los registros financieros, los estados de tesorería, los documentos bancarios y los estados de pérdidas</li>
            <li>Generar facturas y recibir pagos de los clientes</li>
            <li>Dar seguimiento de los débitos y créditos de varias cuentas</li>
            <li>Conciliar los estados financieros</li>
            <li>Crear balances y cuentas de resultados</li>
            <li>Revisar la exactitud de los informes</li>
            <li>Completar las nóminas</li>
            <li>Presentar las declaraciones de impuestos de la empresa</li>
          </ul>

          <h3>Sueldos de los Bookkeepers: ¿Cuánto puedes ganar?</h3>
          <p>El salario anual medio de los bookkeepers en México es de aproximadamente <strong>169,223 MXN</strong> según datos de Salary Expert. Puedes elegir entre puestos a tiempo completo o parcial y hasta trabajar en una oficina o desde tu casa, lo que ofrece gran flexibilidad.</p>

          <h3>Bookkeeper vs. Contable: ¿Cuál es la diferencia?</h3>
          <p>Tanto los contables como los bookkeepers trabajan para mantener registros precisos de las finanzas, y a veces los términos se utilizan indistintamente. Sin embargo, hay diferencias importantes:</p>
          <ul>
            <li><strong>Bookkeepers:</strong> Se centran en tareas administrativas, como completar las nóminas y registrar las entradas y salidas de dinero.</li>
            <li><strong>Contables:</strong> Ayudan a las empresas a comprender el panorama general de su situación financiera. Pueden interpretar los registros financieros elaborados por un bookkeeper para evaluar la salud financiera de una empresa. También pueden realizar auditorías y preparar declaraciones de impuestos.</li>
          </ul>
          <p>Convertirse en contable suele requerir más formación, pero ser bookkeeper puede ser un excelente primer paso en tu carrera financiera.</p>

          <h3>Métodos de Bookkeeping</h3>
          <p>Existen tres enfoques principales que las empresas suelen utilizar:</p>
          <ol>
            <li><strong>Entrada Simple:</strong> Se registra cada transacción una sola vez. Es ideal para negocios muy pequeños con poco volumen de transacciones.</li>
            <li><strong>Partida Doble:</strong> Cada transacción se registra dos veces (un débito y un crédito). Es más preciso y ayuda a detectar errores fácilmente. Este método fue desarrollado por Luca Pacioli en el siglo XV.</li>
            <li><strong>Contabilidad de Devengo (Accrual):</strong> Registra las transacciones cuando se incurren, no necesariamente cuando el dinero cambia de manos. Ofrece una visión financiera más completa.</li>
          </ol>
        `,
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&q=80',
        youtubeId: null,
        category: 'finanzas',
        tags: ['bookkeeping', 'que es bookkeeping', 'teneduría de libros', 'contabilidad', 'finanzas', 'carrera', 'bookkeeper', 'contador', 'registro contable'],
        date: '2025-01-10',
        readTime: '8 min',
        author: {
          name: 'María Fernández',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
        seoTitle: '¿Qué es Bookkeeping? Guía Completa 2026 | Teneduría de Libros',
        seoDescription: 'Descubre qué es el bookkeeping (teneduría de libros), qué hace un bookkeeper, cuánto ganan y la diferencia con contabilidad. Guía completa para empezar en esta carrera.'
      }
    ]
  },
  en: {
    posts: [
      {
        id: 1,
        title: 'What is Bookkeeping?',
        slug: 'what-is-bookkeeping',
        excerpt: 'Learn more about what bookkeepers do and how to start in this career.',
        content: `
          <p><strong>Bookkeepers</strong> manage a company's financial accounts, ensuring they are accurate and easy to review. Their work plays an important role in the operation of a successful business.</p>

          <h3>What is Bookkeeping?</h3>
          <p><strong>Bookkeeping</strong> is the process of tracking a company's financial transactions. These services include recording the money coming in and out of a business, such as customer payments and payments made to suppliers. Although accountants used to keep this information in physical books, much of the process is now done in computer programs.</p>
          <p>It is a skill used in both large and small businesses, and necessary in almost all businesses and industries.</p>

          <blockquote>
            <p><strong>Did you know...?</strong> Bookkeeping as a profession dates back to the 15th century, when Italian mathematician Frater Luca Pacioli—the father of modern accounting—detailed many accounting systems and tools that are still used today, including double-entry accounting.</p>
          </blockquote>

          <h3>What Does a Bookkeeper Do?</h3>
          <p>A bookkeeper's job can vary depending on the needs of businesses. They can work in a large company, a small one, or as a freelancer. Here are some of the tasks you can perform as part of this job:</p>
          <ul>
            <li>Record transactions using accounting programs, spreadsheets, and databases</li>
            <li>Collect and organize financial records, cash flow statements, bank documents, and loss statements</li>
            <li>Generate invoices and receive payments from customers</li>
            <li>Track debits and credits from various accounts</li>
            <li>Reconcile financial statements</li>
            <li>Create balance sheets and income statements</li>
            <li>Review the accuracy of reports</li>
            <li>Complete payroll</li>
            <li>File the company's tax returns</li>
          </ul>

          <h3>Bookkeeper Salaries: How Much Can You Earn?</h3>
          <p>The average annual salary for bookkeepers in Mexico is approximately <strong>169,223 MXN</strong> according to Salary Expert data. You can choose between full-time or part-time positions and even work in an office or from home, which offers great flexibility.</p>

          <h3>Bookkeeper vs. Accountant: What's the Difference?</h3>
          <p>Both accountants and bookkeepers work to maintain accurate financial records, and sometimes the terms are used interchangeably. However, there are important differences:</p>
          <ul>
            <li><strong>Bookkeepers:</strong> Focus on administrative tasks, such as completing payroll and recording money in and out.</li>
            <li><strong>Accountants:</strong> Help businesses understand the big picture of their financial situation. They can interpret financial records prepared by a bookkeeper to assess a company's financial health. They can also perform audits and prepare tax returns.</li>
          </ul>
          <p>Becoming an accountant usually requires more training, but being a bookkeeper can be an excellent first step in your financial career.</p>

          <h3>Bookkeeping Methods</h3>
          <p>There are three main approaches that businesses commonly use:</p>
          <ol>
            <li><strong>Single-Entry:</strong> Each transaction is recorded only once. Ideal for very small businesses with low transaction volume.</li>
            <li><strong>Double-Entry:</strong> Each transaction is recorded twice (a debit and a credit). It is more accurate and helps detect errors easily. This method was developed by Luca Pacioli in the 15th century.</li>
            <li><strong>Accrual Accounting:</strong> Records transactions when they are incurred, not necessarily when money changes hands. It offers a more complete financial view.</li>
          </ol>
        `,
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920&q=80',
        youtubeId: null,
        category: 'finanzas',
        tags: ['bookkeeping', 'what is bookkeeping', 'accounting', 'finance', 'bookkeeper', 'financial records', 'small business accounting', 'career'],
        date: '2025-01-10',
        readTime: '8 min',
        author: {
          name: 'Maria Fernandez',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
        seoTitle: 'What is Bookkeeping? Complete Guide 2026 | Financial Records',
        seoDescription: 'Learn what bookkeeping is, what bookkeepers do, how much they earn, and the difference with accounting. Complete guide to start this career.'
      }
    ]
  }
};
