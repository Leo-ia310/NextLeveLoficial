"use client";

import { Check, Target, TrendingUp, Users, Crown, Castle, Shield, Code, FileText, Languages } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

type ServiceType = 'marketing' | 'finance' | 'accounting' | 'operations' | 'technology' | 'strategy' | 'webDevelopment' | 'documentAutomation' | 'translation';

interface ServiceDetailsProps {
  serviceType: ServiceType;
}

const detailsData = {
  marketing: {
    es: {
      methodology: {
        title: 'Nuestra Metodología',
        steps: [
          'Análisis de marca, mercado, competencia y presencia digital',
          'Diseño de estrategia de marketing, web, SEO y conversión',
          'Implementación de campañas, contenidos y mejoras web',
          'Medición de resultados, tráfico, leads y conversiones',
          'Optimización continua basada en datos',
        ],
      },
      benefits: {
        title: 'Beneficios',
        items: [
          'Presencia digital más profesional y coherente',
          'Mayor visibilidad en buscadores y redes sociales',
          'Sitios web preparados para convertir visitas en contactos',
          'Resultados medibles en campañas, tráfico y leads',
        ],
      },
      whatWeOffer: {
        title: 'Qué Incluye',
        items: [
          'Marketing digital y redes sociales',
          'Campañas publicitarias en Google y Meta',
          'Diseño, mejora y mantenimiento de sitios web',
          'SEO técnico, contenido y posicionamiento web',
          'Content marketing y estrategia de contenidos',
          'Integración de formularios, analíticas y herramientas digitales',
          'Análisis y reportes mensuales',
        ],
      },
      packages: {
        title: 'Nuestros Paquetes',
        items: [
          {
            name: 'Reina',
            price: '$299',
            period: '/mes',
            description: 'Ideal para presencia digital básica y redes sociales',
            features: [
              'Gestión de 2 redes sociales',
              '8 publicaciones mensuales',
              'Revisión básica del sitio web',
              'Reporte mensual básico',
              'Asesoría por email',
            ],
            icon: Shield,
          },
          {
            name: 'Rey',
            price: '$599',
            period: '/mes',
            description: 'Perfecto para empresas que necesitan marketing, web y SEO',
            features: [
              'Gestión de 4 redes sociales',
              '16 publicaciones mensuales',
              'Campañas publicitarias (Google/Meta)',
              'SEO básico y optimización de páginas clave',
              'Mantenimiento web quincenal',
              'Reporte semanal detallado',
              'Asesoría telefónica',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Reina',
            price: '$1,299',
            period: '/mes',
            description: 'Solución completa para crecimiento digital integral',
            features: [
              'Gestión de todas las redes sociales',
              'Publicaciones ilimitadas',
              'Campañas publicitarias avanzadas',
              'SEO completo y posicionamiento',
              'Desarrollo de nuevas secciones o funcionalidades web',
              'Content marketing profesional',
              'Reportes personalizados',
              'Asesoría 24/7 dedicada',
            ],
            icon: Crown,
          },
        ],
      },
    },
    en: {
      methodology: {
        title: 'Our Methodology',
        steps: [
          'Brand, market, competition, and digital presence analysis',
          'Marketing, web, SEO, and conversion strategy design',
          'Campaign, content, and website improvement implementation',
          'Traffic, lead, conversion, and performance measurement',
          'Continuous data-based optimization',
        ],
      },
      benefits: {
        title: 'Benefits',
        items: [
          'More professional and consistent digital presence',
          'Greater visibility in search engines and social media',
          'Websites prepared to convert visits into contacts',
          'Measurable campaign, traffic, and lead performance',
        ],
      },
      whatWeOffer: {
        title: 'What\'s Included',
        items: [
          'Digital Marketing and Social Media',
          'Advertising campaigns on Google and Meta',
          'Website design, improvement, and maintenance',
          'Technical SEO, content, and web positioning',
          'Content Marketing and content strategy',
          'Form, analytics, and digital tool integrations',
          'Monthly analysis and reports',
        ],
      },
      packages: {
        title: 'Our Packages',
        items: [
          {
            name: 'Tower',
            price: '$299',
            period: '/month',
            description: 'Ideal for basic digital presence and social media',
            features: [
              'Management of 2 social networks',
              '8 monthly posts',
              'Basic website review',
              'Basic monthly report',
              'Email support',
            ],
            icon: Shield,
          },
          {
            name: 'King',
            price: '$599',
            period: '/month',
            description: 'Perfect for companies that need marketing, web, and SEO',
            features: [
              'Management of 4 social networks',
              '16 monthly posts',
              'Advertising campaigns (Google/Meta)',
              'Basic SEO and key page optimization',
              'Bi-weekly website maintenance',
              'Detailed weekly report',
              'Phone support',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Queen',
            price: '$1,299',
            period: '/month',
            description: 'Complete solution for integrated digital growth',
            features: [
              'Management of all social networks',
              'Unlimited posts',
              'Advanced advertising campaigns',
              'Complete SEO and positioning',
              'Development of new website sections or features',
              'Professional content marketing',
              'Custom reports',
              '24/7 dedicated support',
            ],
            icon: Crown,
          },
        ],
      },
    },
  },
  finance: {
    es: {
      methodology: {
        title: 'Nuestra Metodología',
        steps: [
          'Diagnóstico financiero completo',
          'Planificación estratégica de recursos',
          'Análisis de rentabilidad e inversiones',
          'Implementación de controles financieros',
          'Seguimiento mensual y reportes ejecutivos',
        ],
      },
      benefits: {
        title: 'Beneficios',
        items: [
          'Reducción de costos operativos',
          'Optimización de flujo de caja',
          'Visión clara de oportunidades de inversión',
          'Mayor control y previsibilidad financiera',
        ],
      },
      whatWeOffer: {
        title: 'Qué Incluye',
        items: [
          'Finanzas estratégicas',
          'Análisis de rentabilidad y costos',
          'Presupuestos y proyecciones',
          'Gestión de flujo de caja',
          'Planificación Fiscal',
          'Reportes financieros ejecutivos',
        ],
      },
      packages: {
        title: 'Nuestros Paquetes',
        items: [
          {
            name: 'Torre',
            price: '$499',
            period: '/mes',
            description: 'Ideal para startups y pequeñas empresas',
            features: [
              'Diagnóstico financiero inicial',
              'Presupuesto anual',
              'Control de flujo de caja básico',
              'Reporte mensual',
              'Consultas por email',
            ],
            icon: Shield,
          },
          {
            name: 'Rey',
            price: '$999',
            period: '/mes',
            description: 'Perfecto para empresas en expansión',
            features: [
              'Planificación financiera completa',
              'Análisis de rentabilidad detallado',
              'Proyecciones trimestrales',
              'Gestión avanzada de flujo de caja',
              'Asesoramiento en inversiones',
              'Reportes ejecutivos semanales',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Reina',
            price: '$2,499',
            period: '/mes',
            description: 'Solución integral para empresas consolidadas',
            features: [
              'CFO virtual dedicado',
              'Estrategia financiera completa',
              'Análisis avanzado de inversiones',
              'Modelado financiero y valoración',
              'Due diligence financiero',
              'Optimización fiscal',
              'Reportes personalizados diarios',
            ],
            icon: Crown,
          },
        ],
      },
    },
    en: {
      methodology: {
        title: 'Our Methodology',
        steps: [
          'Complete financial diagnosis',
          'Strategic resource planning',
          'Profitability and investment analysis',
          'Financial controls implementation',
          'Monthly monitoring and executive reports',
        ],
      },
      benefits: {
        title: 'Benefits',
        items: [
          'reduction in operating costs',
          'Cash flow optimization',
          'Clear vision of investment opportunities',
          'Greater control and financial predictability',
        ],
      },
      whatWeOffer: {
        title: 'What\'s Included',
        items: [
          'Strategic finance',
          'Profitability and cost analysis',
          'Budgets and projections',
          'Cash flow management',
          'Tax Planning',
          'Executive financial reports',
        ],
      },
      packages: {
        title: 'Our Packages',
        items: [
          {
            name: 'Tower',
            price: '$499',
            period: '/month',
            description: 'Ideal for startups and small businesses',
            features: [
              'Initial financial diagnosis',
              'Annual budget',
              'Basic cash flow control',
              'Monthly report',
              'Email consultations',
            ],
            icon: Shield,
          },
          {
            name: 'King',
            price: '$999',
            period: '/month',
            description: 'Perfect for expanding companies',
            features: [
              'Complete financial planning',
              'Detailed profitability analysis',
              'Quarterly projections',
              'Advanced cash flow management',
              'Investment advisory',
              'Weekly executive reports',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Queen',
            price: '$2,499',
            period: '/month',
            description: 'Comprehensive solution for established companies',
            features: [
              'Dedicated virtual CFO',
              'Complete financial strategy',
              'Advanced investment analysis',
              'Financial modeling and valuation',
              'Financial due diligence',
              'Tax optimization',
              'Daily custom reports',
            ],
            icon: Crown,
          },
        ],
      },
    },
  },
  accounting: {
    es: {
      methodology: {
        title: 'Nuestra Metodología',
        steps: [
          'Registro y clasificación contable',
          'Declaraciones fiscales y cumplimiento legal',
          'Reportes financieros mensuales',
          'Asesoramiento fiscal continuo',
          'Auditorías internas',
        ],
      },
      benefits: {
        title: 'Beneficios',
        items: [
          'Cumplimiento fiscal',
          'Reducción del tiempo administrativo',
          'Transparencia total en las finanzas',
          'Evitar multas y sanciones',
        ],
      },
      whatWeOffer: {
        title: 'Qué Incluye',
        items: [
          'Bookkeeping (registro diario de transacciones)',
          'Contabilidad general completa',
          'Liquidación de impuestos',
          'Facturación electrónica',
          'Libros contables y legales',
          'Conciliaciones bancarias',
          'Asesoramiento fiscal permanente',
        ],
      },
      packages: {
        title: 'Nuestros Paquetes',
        items: [
          {
            name: 'Torre',
            price: '$399',
            period: '/mes',
            description: 'Ideal para freelancers',
            features: [
              'Clasificación mensual de ingresos y gastos',
              'Conciliación bancaria mensual',
              'Estados mensuales de pérdidas y ganancias (P&L)',
              'Soporte por correo electrónico',
            ],
            icon: Shield,
          },
          {
            name: 'Rey',
            price: '$699',
            period: '/mes',
            description: 'Perfecto para compañias',
            features: [
              'Clasificación mensual de ingresos y gastos',
              'Conciliación bancaria mensual',
              'Estados mensuales de pérdidas y ganancias (P&L)',
              'Consultoría empresarial mensual basada en las necesidades de tu negocio para impulsar el crecimiento y la optimización',
              'Gestión de nómina para hasta 5 empleados ($5 por empleado adicional)',
              'Reporte mensual',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Reina',
            price: '$999',
            period: '/mes',
            description: 'Solución completa para empresas grandes',
            features: [
              'Clasificación mensual de ingresos y gastos',
              'Conciliación bancaria mensual',
              'Estados mensuales de pérdidas y ganancias (P&L)',
              'Consultoría empresarial mensual basada en las necesidades de tu negocio para impulsar el crecimiento y la optimización',
              'Gestión de nómina para hasta 10 empleados ($5 por empleado adicional)',
            ],
            icon: Crown,
          },
        ],
      },
    },
    en: {
      methodology: {
        title: 'Our Methodology',
        steps: [
          'Accounting registration and classification',
          'Tax returns and legal compliance',
          'Monthly financial reports',
          'Continuous tax advisory',
          'Internal audits',
        ],
      },
      benefits: {
        title: 'Benefits',
        items: [
          '100% tax compliance',
          '70% reduction in administrative time',
          'Total financial transparency',
          'Avoid fines and penalties',
        ],
      },
      whatWeOffer: {
        title: 'What\'s Included',
        items: [
          'Bookkeeping (daily transaction recording)',
          'Complete general accounting',
          'Tax settlement',
          'Electronic invoicing',
          'Accounting and legal books',
          'Bank reconciliations',
          'Permanent tax advisory',
        ],
      },
      packages: {
        title: 'Our Packages',
        items: [
          {
            name: 'Tower',
            price: '$399',
            period: '/month',
            description: 'Ideal for freelancers',
            features: [
              'Monthly income and expense categorization',
              'Monthly bank reconciliation',
              'Monthly P&L statements',
              'Email support',
            ],
            icon: Shield,
          },
          {
            name: 'King',
            price: '$699',
            period: '/month',
            description: 'Perfect for companies',
            features: [
              'Monthly income and expense categorization',
              'Monthly bank reconciliation',
              'Monthly P&L statements',
              'Monthly business consultation based on your business needs to enable growth and optimization',
              'Payroll management for up to 5 employees ($5 per employee thereafter)',
              'Monthly report',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Queen',
            price: '$999',
            period: '/month',
            description: 'Complete solution for large companies',
            features: [
              'Monthly income and expense categorization',
              'Monthly bank reconciliation',
              'Monthly P&L statements',
              'Monthly business consultation based on your business needs to enable growth and optimization',
              'Payroll management up to 10 employees ($5 per employee thereafter)',
            ],
            icon: Crown,
          },
        ],
      },
    },
  },
  operations: {
    es: {
      methodology: {
        title: 'Nuestra Metodología',
        steps: [
          'Diagnóstico de procesos actuales',
          'Identificación de oportunidades de mejoras',
          'Diseño de sistemas operativos eficientes',
          'Implementación de mejoras',
          'Monitoreo y optimización continua',
        ],
      },
      benefits: {
        title: 'Beneficios',
        items: [
          'Aumento de la productividad',
          'Reducción de costos operativos',
          'Mejora en calidad y consistencia',
          'Procesos escalables y documentados',
        ],
      },
      whatWeOffer: {
        title: 'Qué Incluye',
        items: [
          'Análisis y mapeo de procesos',
          'Optimización de flujos de trabajo',
          'Implementación de KPIs operativos',
          'Capacitación de equipos',
          'Documentación de procedimientos',
          'Seguimiento y mejora continua',
        ],
      },
      packages: {
        title: 'Nuestros Paquetes',
        items: [
          {
            name: 'Torre',
            price: '$599',
            period: '/mes',
            description: 'Ideal para pequeñas operaciones',
            features: [
              'Análisis de 1-2 procesos clave',
              'Optimización básica',
              'Manual de procedimientos',
              'Reporte mensual',
            ],
            icon: Shield,
          },
          {
            name: 'Rey',
            price: '$799',
            period: '/mes',
            description: 'Perfecto para operaciones en crecimiento',
            features: [
              'Análisis completo de operaciones',
              'Optimización de múltiples procesos',
              'Implementación de KPIs',
              'Capacitación de equipos',
              'Soporte semanal',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Reina',
            price: '$1,799',
            period: '/mes',
            description: 'Solución completa para operaciones complejas',
            features: [
              'Gestión operativa completa',
              'Automatización de procesos',
              'COO virtual dedicado',
              'Sistema de gestión integrado',
              'Optimización continua',
              'Análisis predictivo',
            ],
            icon: Crown,
          },
        ],
      },
    },
    en: {
      methodology: {
        title: 'Our Methodology',
        steps: [
          'Current process diagnosis',
          'Identification of improvement opportunities',
          'Efficient operational systems design',
          'Improvements implementation',
          'Continuous monitoring and optimization',
        ],
      },
      benefits: {
        title: 'Benefits',
        items: [
          '30-50% increase in productivity',
          'Reduction in operational costs',
          'Improvement in quality and consistency',
          'Scalable and documented processes',
        ],
      },
      whatWeOffer: {
        title: 'What\'s Included',
        items: [
          'Process analysis and mapping',
          'Workflow optimization',
          'Operational KPIs implementation',
          'Team training',
          'Procedures documentation',
          'Continuous monitoring and improvement',
        ],
      },
      packages: {
        title: 'Our Packages',
        items: [
          {
            name: 'Tower',
            price: '$399',
            period: '/month',
            description: 'Ideal for small operations',
            features: [
              'Analysis of 1-2 key processes',
              'Basic optimization',
              'Procedures manual',
              'Monthly report',
            ],
            icon: Shield,
          },
          {
            name: 'King',
            price: '$799',
            period: '/month',
            description: 'Perfect for growing operations',
            features: [
              'Complete operations analysis',
              'Multiple process optimization',
              'KPIs implementation',
              'Team training',
              'Operational dashboard',
              'Weekly support',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Queen',
            price: '$1,799',
            period: '/month',
            description: 'Complete solution for complex operations',
            features: [
              'Complete operational management',
              'Process automation',
              'Dedicated virtual COO',
              'Integrated management system',
              'Continuous optimization',
              'Predictive analysis',
              '24/7 support',
            ],
            icon: Crown,
          },
        ],
      },
    },
  },
  technology: {
    es: {
      methodology: {
        title: 'Nuestra Metodología',
        steps: [
          'Evaluación tecnológica actual',
          'Identificación de necesidades',
          'Diseño de solución tecnológica',
          'Implementación y migración',
          'Capacitación y soporte continuo',
        ],
      },
      benefits: {
        title: 'Beneficios',
        items: [
          'Automatización de tareas repetitivas',
          'Reducción de errores humanos',
          'Mayor velocidad en procesos',
          'Ventaja competitiva tecnológica',
        ],
      },
      whatWeOffer: {
        title: 'Qué Incluye',
        items: [
          'Auditoría tecnológica',
          'Diseño de arquitectura de sistemas',
          'Selección de herramientas',
          'Implementación de soluciones',
          'Integración de sistemas',
          'Capacitación técnica',
        ],
      },
      packages: {
        title: 'Nuestros Paquetes',
        items: [
          {
            name: 'Torre',
            price: '$599',
            period: '/mes',
            description: 'Ideal para digitalización básica',
            features: [
              'Auditoría tecnológica',
              'Implementación de 1-2 herramientas',
              'Capacitación básica',
              'Soporte por email',
            ],
            icon: Shield,
          },
          {
            name: 'Rey',
            price: '$1,199',
            period: '/mes',
            description: 'Perfecto para transformación digital',
            features: [
              'Consultoría tecnológica completa',
              'Múltiples implementaciones',
              'Integración de sistemas',
              'Automatización de procesos',
              'Capacitación avanzada',
              'Soporte prioritario',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Reina',
            price: '$2,999',
            period: '/mes',
            description: 'Solución para empresas tecnológicas',
            features: [
              'CTO virtual dedicado',
              'Arquitectura empresarial completa',
              'Desarrollo personalizado',
              'Cloud infrastructure',
              'Seguridad y compliance',
              'Innovación continua',
              'Soporte 24/7',
            ],
            icon: Crown,
          },
        ],
      },
    },
    en: {
      methodology: {
        title: 'Our Methodology',
        steps: [
          'Current technology assessment',
          'Needs identification',
          'Technology solution design',
          'Implementation and migration',
          'Training and continuous support',
        ],
      },
      benefits: {
        title: 'Benefits',
        items: [
          'Automation of repetitive tasks',
          'Reduction of human errors',
          'Faster processes',
          'Technological competitive advantage',
        ],
      },
      whatWeOffer: {
        title: 'What\'s Included',
        items: [
          'Technology audit',
          'Systems architecture design',
          'Tools selection',
          'Solutions implementation',
          'Systems integration',
          'Technical training',
        ],
      },
      packages: {
        title: 'Our Packages',
        items: [
          {
            name: 'Tower',
            price: '$599',
            period: '/month',
            description: 'Ideal for basic digitalization',
            features: [
              'Technology audit',
              'Implementation of 1-2 tools',
              'Basic training',
              'Email support',
            ],
            icon: Shield,
          },
          {
            name: 'King',
            price: '$1,199',
            period: '/month',
            description: 'Perfect for digital transformation',
            features: [
              'Complete technology consulting',
              'Multiple implementations',
              'Systems integration',
              'Process automation',
              'Advanced training',
              'Priority support',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Queen',
            price: '$2,999',
            period: '/month',
            description: 'Solution for tech companies',
            features: [
              'Dedicated virtual CTO',
              'Complete enterprise architecture',
              'Custom development',
              'Cloud infrastructure',
              'Security and compliance',
              'Continuous innovation',
              '24/7 support',
            ],
            icon: Crown,
          },
        ],
      },
    },
  },
  strategy: {
    es: {
      methodology: {
        title: 'Nuestra Metodología',
        steps: [
          'Análisis estratégico del negocio',
          'Definición de objetivos claros',
          'Desarrollo de plan de acción',
          'Implementación de iniciativas',
          'Seguimiento y ajustes estratégicos',
        ],
      },
      benefits: {
        title: 'Beneficios',
        items: [
          'Claridad en dirección empresarial',
          'Toma de decisiones basada en datos',
          'Alineación de equipos y recursos',
          'Resultados medibles y sostenibles',
        ],
      },
      whatWeOffer: {
        title: 'Qué Incluye',
        items: [
          'Análisis FODA completo',
          'Planificación estratégica',
          'Definición de KPIs estratégicos',
          'Roadmap de implementación',
          'Facilitación de sesiones estratégicas',
          'Seguimiento ejecutivo',
        ],
      },
      packages: {
        title: 'Nuestros Paquetes',
        items: [
          {
            name: 'Torre',
            price: '$699',
            period: '/mes',
            description: 'Ideal para startups y emprendimientos',
            features: [
              'Análisis estratégico inicial',
              'Plan estratégico anual',
              'Definición de objetivos',
              'Sesión mensual',
            ],
            icon: Shield,
          },
          {
            name: 'Rey',
            price: '$1,499',
            period: '/mes',
            description: 'Perfecto para empresas en expansión',
            features: [
              'Consultoría estratégica completa',
              'Plan de crecimiento detallado',
              'Análisis competitivo',
              'Sesiones estratégicas quincenales',
              'Facilitación de decisiones',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Reina',
            price: '$2,499',
            period: '/mes',
            description: 'Solución para líderes empresariales',
            features: [
              'CEO Advisory dedicado',
              'Estrategia empresarial integral',
              'Evaluación de inversiones',
              'Transformación organizacional',
              'Board advisory',
              'Planificación de sucesión',
              'Acceso ilimitado',
            ],
            icon: Crown,
          },
        ],
      },
    },
    en: {
      methodology: {
        title: 'Our Methodology',
        steps: [
          'Strategic business analysis',
          'Clear objectives definition',
          'Action plan development',
          'Initiatives implementation',
          'Strategic monitoring and adjustments',
        ],
      },
      benefits: {
        title: 'Benefits',
        items: [
          'Clarity in business direction',
          'Data-driven decision making',
          'Team and resource alignment',
          'Measurable and sustainable results',
        ],
      },
      whatWeOffer: {
        title: 'What\'s Included',
        items: [
          'Complete SWOT analysis',
          'Strategic planning',
          'Strategic KPIs definition',
          'Implementation roadmap',
          'Strategic sessions facilitation',
          'Executive follow-up',
        ],
      },
      packages: {
        title: 'Our Packages',
        items: [
          {
            name: 'Tower',
            price: '$699',
            period: '/month',
            description: 'Ideal for startups and ventures',
            features: [
              'Initial strategic analysis',
              'Annual strategic plan',
              'Objectives definition',
              'Monthly session',
            ],
            icon: Shield,
          },
          {
            name: 'King',
            price: '$1,499',
            period: '/month',
            description: 'Perfect for expanding companies',
            features: [
              'Complete strategic consulting',
              'Detailed growth plan',
              'Competitive analysis',
              'Bi-weekly strategic sessions',
              'Executive dashboard',
              'Decision facilitation',
            ],
            icon: Castle,
            popular: true,
          },
          {
            name: 'Queen',
            price: '$3,499',
            period: '/month',
            description: 'Solution for business leaders',
            features: [
              'Dedicated CEO Advisory',
              'Comprehensive business strategy',
              'M&A and investment evaluation',
              'Organizational transformation',
              'Board advisory',
              'Succession planning',
              'Unlimited access',
            ],
            icon: Crown,
          },
        ],
      },
    },
  },
  webDevelopment: {
    es: {
      methodology: {
        title: 'Nuestra Metodología',
        steps: [
          'Análisis del sitio web actual',
          'Identificación de necesidades de mantenimiento y SEO',
          'Diseño de mejoras y optimizaciones',
          'Implementación de cambios y actualizaciones',
          'Monitoreo continuo y soporte post-lanzamiento',
        ],
      },
      benefits: {
        title: 'Beneficios',
        items: [
          'Mejora en el posicionamiento en motores de búsqueda',
          'Sitio web más rápido y eficiente',
          'Mayor visibilidad y tráfico orgánico',
          'Reducción de costos de mantenimiento a largo plazo',
        ],
      },
      whatWeOffer: {
        title: 'Qué Incluye',
        items: [
          'Auditoría SEO completa',
          'Optimización de velocidad y rendimiento',
          'Mantenimiento y actualizaciones regulares',
          'Mejoras en UX/UI para mejor conversión',
          'Integración de herramientas de análisis',
          'Soporte técnico continuo',
        ],
      },
      packages: {
        title: 'Nuestros Paquetes',
        items: [
          {
            name: 'Torre',
            price: '$499',
            period: '/mes',
            description: 'Ideal para mantenimiento básico y SEO inicial',
            features: [
              'Auditoría SEO básica',
              'Optimización de 1-2 páginas clave',
              'Mantenimiento mensual',
              'Soporte por email',
            ],
            icon: Code,
          },
          {
            name: 'Rey',
            price: '$999',
            period: '/mes',
            description: 'Perfecto para mejoras SEO y mantenimiento avanzado',
            features: [
              'Auditoría SEO completa',
              'Optimización de múltiples páginas',
              'Mejoras en velocidad y UX',
              'Integración de herramientas de análisis',
              'Mantenimiento quincenal',
              'Soporte prioritario',
            ],
            icon: Code,
            popular: true,
          },
          {
            name: 'Reina',
            price: '$1,999',
            period: '/mes',
            description: 'Solución completa para desarrollo y SEO premium',
            features: [
              'Desarrollo personalizado de nuevas funcionalidades',
              'Optimización SEO avanzada y estrategia',
              'Mantenimiento semanal y monitoreo 24/7',
              'Integración con APIs y herramientas externas',
              'Capacitación en herramientas SEO',
              'Soporte dedicado y consultoría',
            ],
            icon: Code,
          },
        ],
      },
    },
    en: {
      methodology: {
        title: 'Our Methodology',
        steps: [
          'Current website analysis',
          'Identification of maintenance and SEO needs',
          'Design of improvements and optimizations',
          'Implementation of changes and updates',
          'Continuous monitoring and post-launch support',
        ],
      },
      benefits: {
        title: 'Benefits',
        items: [
          'Improved search engine ranking',
          'Faster and more efficient website',
          'Increased visibility and organic traffic',
          'Long-term maintenance cost reduction',
        ],
      },
      whatWeOffer: {
        title: 'What\'s Included',
        items: [
          'Complete SEO audit',
          'Speed and performance optimization',
          'Regular maintenance and updates',
          'UX/UI improvements for better conversion',
          'Integration of analytics tools',
          'Continuous technical support',
        ],
      },
      packages: {
        title: 'Our Packages',
        items: [
          {
            name: 'Tower',
            price: '$499',
            period: '/month',
            description: 'Ideal for basic maintenance and initial SEO',
            features: [
              'Basic SEO audit',
              'Optimization of 1-2 key pages',
              'Monthly maintenance',
              'Email support',
            ],
            icon: Code,
          },
          {
            name: 'King',
            price: '$999',
            period: '/month',
            description: 'Perfect for SEO improvements and advanced maintenance',
            features: [
              'Complete SEO audit',
              'Optimization of multiple pages',
              'Speed and UX improvements',
              'Integration of analytics tools',
              'Bi-weekly maintenance',
              'Priority support',
            ],
            icon: Code,
            popular: true,
          },
          {
            name: 'Queen',
            price: '$1,999',
            period: '/month',
            description: 'Complete solution for premium development and SEO',
            features: [
              'Custom development of new features',
              'Advanced SEO optimization and strategy',
              'Weekly maintenance and 24/7 monitoring',
              'Integration with APIs and external tools',
              'Training in SEO tools',
              'Dedicated support and consulting',
            ],
            icon: Code,
          },
        ],
      },
    },
  },
  documentAutomation: {
    es: {
      methodology: {
        title: 'Nuestro Proceso',
        steps: [
          'Analizamos los documentos, sistemas y tareas manuales actuales',
          'Diseñamos el flujo de digitalización, extracción, validación e integración',
          'Configuramos las herramientas KDAN necesarias para PDF, OCR y firma',
          'Probamos el proceso con documentos reales del negocio',
          'Capacitamos al equipo y damos soporte para optimizar el flujo',
        ],
      },
      benefits: {
        title: 'Beneficios',
        items: [
          'Reducción de trabajo manual y errores operativos',
          'Documentos más fáciles de buscar, procesar y proteger',
          'Facturas, contratos y formularios conectados con sistemas empresariales',
          'Aprobaciones y firmas más rápidas con trazabilidad documental',
        ],
      },
      whatWeOffer: {
        title: 'Soluciones que Implementamos',
        items: [
          'Gestión inteligente de documentos PDF',
          'OCR y digitalización de archivos físicos o escaneados',
          'Extracción automática de datos desde facturas y formularios',
          'Firma electrónica y flujos de aprobación con DottedSign',
          'Integración con CRM, ERP, sistemas contables y bases de datos',
          'Integraciones mediante API o SDK con ComPDF',
          'Automatización de contratos, facturas y expedientes',
          'Análisis de documentos con inteligencia artificial',
          'Implementación empresarial con LynxPDF cuando el flujo lo requiere',
        ],
      },
      packages: {
        title: 'Casos de Uso',
        items: [
          {
            name: 'Facturas',
            price: 'PDF',
            period: '+ OCR',
            description: 'Automatización para equipos contables y administrativos',
            features: [
              'Recepción y clasificación de facturas',
              'Extracción de proveedor, fecha, impuestos y total',
              'Validación de datos clave',
              'Registro en sistema contable o Excel',
            ],
            icon: FileText,
          },
          {
            name: 'Contratos',
            price: 'Firma',
            period: 'digital',
            description: 'Flujos para revisión, aprobación y firma electrónica',
            features: [
              'Generación o preparación de documentos',
              'Envío para revisión y aprobación',
              'Firma electrónica con registro',
              'Almacenamiento y notificaciones automáticas',
            ],
            icon: FileText,
            popular: true,
          },
          {
            name: 'Integración',
            price: 'API',
            period: '+ SDK',
            description: 'Funciones documentales dentro del software del cliente',
            features: [
              'Visualización y edición de PDF',
              'OCR y extracción de información',
              'Clasificación y procesamiento documental',
              'Conexión con portales, CRM, ERP o apps internas',
            ],
            icon: FileText,
          },
        ],
      },
    },
    en: {
      methodology: {
        title: 'Our Process',
        steps: [
          'We analyze current documents, systems, and manual tasks',
          'We design the digitization, extraction, validation, and integration workflow',
          'We configure the KDAN tools needed for PDF, OCR, and signatures',
          'We test the process with real business documents',
          'We train the team and provide support to optimize the workflow',
        ],
      },
      benefits: {
        title: 'Benefits',
        items: [
          'Reduced manual work and operational errors',
          'Documents that are easier to search, process, and protect',
          'Invoices, contracts, and forms connected with business systems',
          'Faster approvals and signatures with document traceability',
        ],
      },
      whatWeOffer: {
        title: 'Solutions We Implement',
        items: [
          'Intelligent PDF document management',
          'OCR and digitization of physical or scanned files',
          'Automatic data extraction from invoices and forms',
          'E-signatures and approval workflows with DottedSign',
          'Integration with CRM, ERP, accounting systems, and databases',
          'API or SDK integrations with ComPDF',
          'Contract, invoice, and case file automation',
          'AI-assisted document analysis',
          'Enterprise implementation with LynxPDF when the workflow requires it',
        ],
      },
      packages: {
        title: 'Use Cases',
        items: [
          {
            name: 'Invoices',
            price: 'PDF',
            period: '+ OCR',
            description: 'Automation for accounting and administrative teams',
            features: [
              'Invoice intake and classification',
              'Supplier, date, tax, and total extraction',
              'Key data validation',
              'Registration in accounting software or Excel',
            ],
            icon: FileText,
          },
          {
            name: 'Contracts',
            price: 'E-sign',
            period: 'flow',
            description: 'Workflows for review, approval, and electronic signature',
            features: [
              'Document generation or preparation',
              'Review and approval routing',
              'Electronic signature with record keeping',
              'Automatic storage and notifications',
            ],
            icon: FileText,
            popular: true,
          },
          {
            name: 'Integration',
            price: 'API',
            period: '+ SDK',
            description: 'Document features inside the client\'s own software',
            features: [
              'PDF viewing and editing',
              'OCR and information extraction',
              'Document classification and processing',
              'Connection with portals, CRM, ERP, or internal apps',
            ],
            icon: FileText,
          },
        ],
      },
    },
  },
  translation: {
    es: {
      methodology: {
        title: 'Nuestra Metodología',
        steps: [
          'Recepción y análisis profundo de documentos',
          'Cotización y asignación a traductor experto',
          'Proceso de traducción profesional',
          'Revisión minuciosa y edición técnica',
          'Entrega final en el formato requerido',
        ],
      },
      benefits: {
        title: 'Beneficios',
        items: [
          'Precisión terminológica absoluta',
          'Traductores bilingües altamente calificados',
          'Tiempos de entrega rápidos y puntuales',
          'Confidencialidad y seguridad de datos',
        ],
      },
      whatWeOffer: {
        title: 'Qué Incluye',
        items: [
          'Traducción legal y comercial',
          'Traducción técnica y manuales',
          'Traducciones certificadas y notarizadas',
          'Revisión y corrección de estilo',
          'Localización de contenidos para mercados',
          'Soporte lingüístico continuo',
        ],
      },
      packages: {
        title: '',
        items: [],
      },
    },
    en: {
      methodology: {
        title: 'Our Methodology',
        steps: [
          'Deep document reception and analysis',
          'Quoting and assignment to expert translator',
          'Professional translation process',
          'Thorough review and technical editing',
          'Final delivery in requested format',
        ],
      },
      benefits: {
        title: 'Benefits',
        items: [
          'Absolute terminological accuracy',
          'Highly qualified bilingual translators',
          'Fast and punctual delivery times',
          'Confidentiality and data security',
        ],
      },
      whatWeOffer: {
        title: 'What\'s Included',
        items: [
          'Legal and business translation',
          'Technical translation and manuals',
          'Certified and notarized translations',
          'Proofreading and style correction',
          'Content localization for markets',
          'Continuous linguistic support',
        ],
      },
      packages: {
        title: '',
        items: [],
      },
    },
  },
};


const ServiceDetails = ({ serviceType }: ServiceDetailsProps) => {
  const { language } = useLanguage();
  const details = detailsData[serviceType][language];

  return (
    <section className="bg-[#041b45] py-16 text-white sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Metodología */}
          <div className="rounded-2xl border border-[#009299]/30 bg-[#009299]/10 p-6 backdrop-blur lg:p-8">
            <div className="mb-6 flex items-center gap-3">
              <Target className="h-8 w-8 text-[#009299]" />
              <h2 className="text-2xl font-bold lg:text-3xl">{details.methodology.title}</h2>
            </div>
            <ol className="space-y-3">
              {details.methodology.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#009299] text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="text-[15px] leading-relaxed text-white/85">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Beneficios */}
          <div className="rounded-2xl border border-[#009299]/30 bg-[#009299]/10 p-6 backdrop-blur lg:p-8">
            <div className="mb-6 flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-[#009299]" />
              <h2 className="text-2xl font-bold lg:text-3xl">{details.benefits.title}</h2>
            </div>
            <ul className="space-y-3">
              {details.benefits.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="h-5 w-5 flex-shrink-0 text-[#009299]" />
                  <span className="text-[15px] leading-relaxed text-white/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Qué Incluye */}
        <div className="mt-12 rounded-2xl border border-[#009299]/30 bg-[#009299]/10 p-6 backdrop-blur lg:mt-16 lg:p-8">
          <div className="mb-6 flex items-center gap-3">
            <Users className="h-8 w-8 text-[#009299]" />
            <h2 className="text-2xl font-bold lg:text-3xl">{details.whatWeOffer.title}</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {details.whatWeOffer.items.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-lg border border-[#009299]/20 bg-[#041b45]/50 p-4"
              >
                <Check className="h-5 w-5 flex-shrink-0 text-[#009299]" />
                <span className="text-sm text-white/85">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {details.packages && details.packages.items && details.packages.items.length > 0 && (
          <div className="mt-12 lg:mt-16">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                {details.packages.title}
              </h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {details.packages.items.map((pkg, index) => {
                const IconComponent = pkg.icon;
                return (
                  <div
                    key={index}
                    className={`relative rounded-2xl border p-6 backdrop-blur transition-all hover:-translate-y-1 lg:p-8 ${pkg.popular
                        ? 'border-[#009299] bg-[#009299]/20 shadow-[0_0_24px_rgba(0,146,153,0.3)]'
                        : 'border-[#009299]/30 bg-[#009299]/10 hover:border-[#009299]/60 hover:bg-[#009299]/15'
                      }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <span className="rounded-full bg-[#009299] px-4 py-1 text-xs font-bold uppercase tracking-wider">
                          {language === 'es' ? 'Más Popular' : 'Most Popular'}
                        </span>
                      </div>
                    )}
                    <div className="mb-4 flex items-center justify-between">
                      <IconComponent className="h-10 w-10 text-[#009299]" />
                      <h3 className="text-2xl font-bold">{pkg.name}</h3>
                    </div>
                    <p className="mb-6 text-sm text-white/70">{pkg.description}</p>
                    <ul className="mb-6 space-y-3">
                      {pkg.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2">
                          <Check className="h-4 w-4 flex-shrink-0 text-[#009299] mt-0.5" />
                          <span className="text-sm text-white/85">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href="/#contacto"
                      className={`block w-full rounded-md py-3 text-center text-xs font-semibold uppercase tracking-[0.25em] transition ${pkg.popular
                          ? 'bg-[#009299] text-white hover:bg-[#009299]/90'
                          : 'border border-[#009299] bg-[#009299]/10 text-[#009299] hover:bg-[#009299] hover:text-white'
                        }`}
                    >
                      {language === 'es' ? 'Elegir Plan' : 'Choose Plan'}
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServiceDetails;
