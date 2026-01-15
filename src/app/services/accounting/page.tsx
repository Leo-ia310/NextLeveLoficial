import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Accounting & Bookkeeping Services | Next Level Business Consulting',
  description: 'Professional accounting and bookkeeping services for small businesses. Tax preparation, payroll, financial reporting, and QuickBooks setup. Bilingual support.',
  keywords: ['accounting services', 'bookkeeping', 'tax preparation', 'payroll services', 'QuickBooks setup', 'small business accounting', 'financial reporting', 'tax consulting'],
  openGraph: {
    title: 'Accounting & Bookkeeping Services | Next Level Business Consulting',
    description: 'Professional accounting and bookkeeping services for small businesses. Tax preparation, payroll, and financial reporting.',
    url: 'https://www.nextlevelbusinessco.com/services/accounting',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/accounting',
  },
};

export default function AccountingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <ServiceHero serviceType="accounting" />
        <ServiceDetails serviceType="accounting" />
        <ServiceFAQ serviceType="accounting" />
        <ServiceTestimonials serviceType="accounting" />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
