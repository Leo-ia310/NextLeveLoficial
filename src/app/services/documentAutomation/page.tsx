import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Document Automation with KDAN | Next Level Business Consulting',
  description: 'Document automation consulting with KDAN: PDF management, OCR, data extraction, e-signatures, workflow automation, and CRM, ERP, or accounting integrations.',
  keywords: ['document automation', 'KDAN', 'PDF automation', 'OCR', 'electronic signature', 'DottedSign', 'ComPDF', 'LynxPDF', 'invoice automation', 'contract automation'],
  openGraph: {
    title: 'Document Automation with KDAN | Next Level Business Consulting',
    description: 'PDF management, OCR, data extraction, e-signatures, and document integrations for business workflows.',
    url: 'https://www.nextlevelbusinessco.com/services/documentAutomation',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/documentAutomation',
  },
};

export default function DocumentAutomationPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <ServiceHero serviceType="documentAutomation" />
        <ServiceDetails serviceType="documentAutomation" />
        <ServiceFAQ serviceType="documentAutomation" />
        <ServiceTestimonials serviceType="documentAutomation" />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
