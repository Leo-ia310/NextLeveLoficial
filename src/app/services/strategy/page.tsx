import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Business Strategy Consulting | Next Level Business Consulting',
  description: 'Expert business strategy consulting for entrepreneurs. Business planning, market analysis, growth strategy, and competitive positioning. Bilingual services.',
  keywords: ['business strategy', 'business planning', 'market analysis', 'growth strategy', 'competitive analysis', 'business consulting', 'strategic planning', 'startup strategy'],
  openGraph: {
    title: 'Business Strategy Consulting | Next Level Business Consulting',
    description: 'Expert business strategy consulting for entrepreneurs. Business planning, market analysis, and growth strategy.',
    url: 'https://www.nextlevelbusinessco.com/services/strategy',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/strategy',
  },
};

export default function StrategyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <ServiceHero serviceType="strategy" />
        <ServiceDetails serviceType="strategy" />
        <ServiceFAQ serviceType="strategy" />
        <ServiceTestimonials serviceType="strategy" />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
