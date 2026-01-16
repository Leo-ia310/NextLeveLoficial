import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Users, TrendingUp, DollarSign, BarChart3, Lightbulb, Settings } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Business Consulting Services | Professional Business Consultants',
  description: 'Expert business consulting services for small and medium businesses. Our business consultants provide strategic consulting in marketing, finance, accounting, operations, and business strategy. Get a free consultation today.',
  keywords: [
    'business consulting',
    'business consulting services',
    'business consultant',
    'business consultants',
    'small business consulting',
    'business consulting firm',
    'management consulting',
    'strategic consulting',
    'business advisory',
    'professional consulting services',
  ],
  openGraph: {
    title: 'Business Consulting Services | Expert Business Consultants',
    description: 'Professional business consulting services. Our expert consultants help businesses grow with strategic marketing, finance, and operations consulting.',
    url: 'https://www.nextlevelbusinessco.com/business-consulting',
    type: 'website',
  },
};

const services = [
  {
    icon: TrendingUp,
    title: 'Marketing Consulting',
    description: 'Strategic digital marketing, SEO, social media management, and lead generation to grow your business.',
    href: '/services/marketing',
  },
  {
    icon: DollarSign,
    title: 'Financial Consulting',
    description: 'Business financial planning, cash flow optimization, credit repair, and investment strategies.',
    href: '/services/finance',
  },
  {
    icon: BarChart3,
    title: 'Accounting Services',
    description: 'Complete bookkeeping, tax preparation, financial statements, and compliance management.',
    href: '/services/accounting',
  },
  {
    icon: Settings,
    title: 'Operations Consulting',
    description: 'Process optimization, efficiency improvement, and operational excellence for your business.',
    href: '/services/operations',
  },
  {
    icon: Lightbulb,
    title: 'Strategy Consulting',
    description: 'Business strategy development, market analysis, growth planning, and competitive positioning.',
    href: '/services/strategy',
  },
  {
    icon: Users,
    title: 'Technology Consulting',
    description: 'Digital transformation, CRM implementation, automation, and e-commerce solutions.',
    href: '/services/technology',
  },
];

const benefits = [
  'Free initial consultation',
  'Personalized business strategies',
  'Bilingual consultants (English & Spanish)',
  'Proven track record with 100+ clients',
  'Results-driven approach',
  'Affordable consulting packages',
];

export default function BusinessConsultingPage() {
  return (
    <div className="overflow-x-hidden w-full">
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-2 bg-[#d9a53f]/20 text-[#d9a53f] rounded-full text-sm font-medium mb-6">
                BUSINESS CONSULTING SERVICES
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Professional <span className="text-[#d9a53f]">Business Consulting</span> Services
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Expert business consultants helping small and medium businesses achieve sustainable growth. 
                Our business consulting services cover marketing, finance, accounting, operations, and strategic planning.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#d9a53f] text-[#041b45] font-bold rounded-lg hover:bg-[#c49535] transition-colors"
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  href="/#services"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors"
                >
                  View Our Services
                </Link>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-20">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-6">Why Choose Our Business Consulting?</h2>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <CheckCircle className="w-5 h-5 text-[#d9a53f] mr-3 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-6">What is Business Consulting?</h2>
                <p className="text-gray-300 mb-4">
                  Business consulting is a professional service that helps organizations improve their performance and efficiency. 
                  Our business consultants analyze your company&apos;s challenges and provide expert guidance to achieve your goals.
                </p>
                <p className="text-gray-300">
                  At Next Level Business Consulting, we specialize in helping small and medium businesses 
                  with comprehensive consulting services tailored to your unique needs and budget.
                </p>
              </div>
            </div>

            <div className="mb-20">
              <h2 className="text-3xl font-bold text-white text-center mb-12">
                Our Business Consulting <span className="text-[#d9a53f]">Services</span>
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                  <Link
                    key={index}
                    href={service.href}
                    className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-[#d9a53f]/50 transition-all hover:bg-white/10"
                  >
                    <service.icon className="w-10 h-10 text-[#d9a53f] mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#d9a53f] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm">{service.description}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-[#d9a53f]/20 to-[#d9a53f]/5 rounded-2xl p-8 md:p-12 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Transform Your Business?
              </h2>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                Schedule a free consultation with our business consultants today. 
                We&apos;ll analyze your needs and create a customized consulting plan for your success.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#d9a53f] text-[#041b45] font-bold rounded-lg hover:bg-[#c49535] transition-colors"
              >
                Start Your Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
