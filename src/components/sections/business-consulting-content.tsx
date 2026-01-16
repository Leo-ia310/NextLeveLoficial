"use client";

import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, TrendingUp, DollarSign, BarChart3, Lightbulb, Settings } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { translations } from '@/lib/translations';

export default function BusinessConsultingContent() {
  const { language } = useLanguage();
  const t = translations[language];
  const bc = t.businessConsulting;

  const services = [
    {
      icon: TrendingUp,
      title: language === 'es' ? 'Consultoría de Marketing' : 'Marketing Consulting',
      description: language === 'es' ? 'Marketing digital estratégico, SEO, gestión de redes sociales y generación de leads para hacer crecer su negocio.' : 'Strategic digital marketing, SEO, social media management, and lead generation to grow your business.',
      href: '/services/marketing', 
    },
    {
      icon: DollarSign,
      title: language === 'es' ? 'Consultoría Financiera' : 'Financial Consulting',
      description: language === 'es' ? 'Planificación financiera empresarial, optimización del flujo de caja, reparación de crédito y estrategias de inversión.' : 'Business financial planning, cash flow optimization, credit repair, and investment strategies.',
      href: '/services/finance',
    },
    {
      icon: BarChart3,
      title: language === 'es' ? 'Servicios Contables' : 'Accounting Services',
      description: language === 'es' ? 'Contabilidad completa, preparación de impuestos, estados financieros y gestión de cumplimiento.' : 'Complete bookkeeping, tax preparation, financial statements, and compliance management.',
      href: '/services/accounting',
    },
    {
      icon: Settings,
      title: language === 'es' ? 'Consultoría de Operaciones' : 'Operations Consulting',
      description: language === 'es' ? 'Optimización de procesos, mejora de la eficiencia y excelencia operativa para su negocio.' : 'Process optimization, efficiency improvement, and operational excellence for your business.',
      href: '/services/operations',
    },
    {
      icon: Lightbulb,
      title: language === 'es' ? 'Consultoría Estratégica' : 'Strategy Consulting',
      description: language === 'es' ? 'Desarrollo de estrategia empresarial, análisis de mercado, planificación de crecimiento y posicionamiento competitivo.' : 'Business strategy development, market analysis, growth planning, and competitive positioning.',
      href: '/services/strategy',
    },
    {
      icon: Users,
      title: language === 'es' ? 'Consultoría Tecnológica' : 'Technology Consulting',
      description: language === 'es' ? 'Transformación digital, implementación de CRM, automatización y soluciones de comercio electrónico.' : 'Digital transformation, CRM implementation, automation, and e-commerce solutions.',
      href: '/services/technology',
    },
  ];

  return (
    <main className="min-h-screen bg-[#041b45]">
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-[#009299]/20 text-[#009299] rounded-full text-sm font-medium mb-6 uppercase">
                {bc.badge}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                {bc.title}<span className="text-[#009299]">{bc.titleAccent}</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                {bc.description}
              </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/#contacto"
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.href = '/#contacto';
                      setTimeout(() => {
                        const element = document.getElementById('contact');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="inline-flex items-center justify-center px-8 py-4 bg-[#009299] text-[#041b45] font-bold rounded-lg hover:bg-[#009299]/90 transition-colors cursor-pointer"
                  >
                  {bc.getFreeConsultation}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              <Link
                href="/#servicios"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors"
              >
                {bc.viewOurServices}
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-6">{bc.whyChooseTitle}</h2>
                <ul className="space-y-4">
                  {bc.benefits.map((benefit: string, index: number) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <CheckCircle className="w-5 h-5 text-[#009299] mr-3 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-6">{bc.whatIsTitle}</h2>
                <p className="text-gray-300 mb-4">
                  {bc.whatIsDescription1}
                </p>
                <p className="text-gray-300">
                  {bc.whatIsDescription2}
                </p>
              </div>
            </div>
  
            <div className="mb-20">
              <h2 className="text-3xl font-bold text-white text-center mb-12">
                {bc.ourServicesTitle}<span className="text-[#009299]">{bc.ourServicesAccent}</span>
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                  <Link
                    key={index}
                    href={service.href}
                    className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#009299]/50 transition-all hover:bg-white/10"
                  >
                    <service.icon className="w-10 h-10 text-[#009299] mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#009299] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm">{service.description}</p>
                  </Link>
                ))}
              </div>
            </div>
  
            <div className="bg-gradient-to-r from-[#009299]/20 to-[#009299]/5 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                {bc.readyTitle}
              </h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                {bc.readyDescription}
              </p>
                <a
                  href="/#contacto"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = '/#contacto';
                    setTimeout(() => {
                      const element = document.getElementById('contact');
                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#009299] text-[#041b45] font-bold rounded-lg hover:bg-[#009299]/90 transition-colors cursor-pointer"
                >
                  {bc.startFreeConsultation}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
            </div>
        </div>
      </section>
    </main>
  );
}
