import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Business Operations Consulting | Next Level Business Consulting',
  description: 'Operations consulting for small businesses. Process optimization, inventory management, supply chain, and workflow automation. Bilingual services.',
  keywords: ['operations consulting', 'process optimization', 'inventory management', 'supply chain consulting', 'workflow automation', 'business efficiency', 'operations management', 'small business operations'],
  openGraph: {
    title: 'Business Operations Consulting | Next Level Business Consulting',
    description: 'Operations consulting for small businesses. Process optimization, inventory management, and workflow automation.',
    url: 'https://www.nextlevelbusinessco.com/services/operations',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/operations',
  },
};

export default function OperationsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <ServiceHero serviceType="operations" />
        <ServiceDetails serviceType="operations" />
        <ServiceFAQ serviceType="operations" />
        <ServiceTestimonials serviceType="operations" />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
