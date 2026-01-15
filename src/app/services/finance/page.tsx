import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Financial Advisory Services | Next Level Business Consulting',
  description: 'Expert financial consulting for small businesses. Business financial planning, credit repair, cash flow management, and investment guidance. Bilingual services.',
  keywords: ['financial advisory', 'business financial planning', 'credit repair', 'cash flow management', 'small business finance', 'financial consulting', 'business loans', 'investment guidance'],
  openGraph: {
    title: 'Financial Advisory Services | Next Level Business Consulting',
    description: 'Expert financial consulting for small businesses. Business planning, credit repair, and cash flow management.',
    url: 'https://www.nextlevelbusinessco.com/services/finance',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/finance',
  },
};

export default function FinancePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <ServiceHero serviceType="finance" />
        <ServiceDetails serviceType="finance" />
        <ServiceFAQ serviceType="finance" />
        <ServiceTestimonials serviceType="finance" />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
