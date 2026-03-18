import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Document Translation Services | Next Level Business Consulting',
  description: 'Professional document translation services between English and Spanish. Legal, commercial, and technical translations with accuracy and confidentiality.',
  keywords: ['document translation', 'English Spanish translation', 'legal translation', 'business translation', 'certified translation', 'bilingual services', 'technical translation'],
  openGraph: {
    title: 'Document Translation Services | Next Level Business Consulting',
    description: 'Professional document translation services between English and Spanish. Legal, commercial, and technical translations.',
    url: 'https://www.nextlevelbusinessco.com/services/translation',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/translation',
  },
};

export default function TranslationPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <ServiceHero serviceType="translation" />
        <ServiceDetails serviceType="translation" />
        <ServiceFAQ serviceType="translation" />
        <ServiceTestimonials serviceType="marketing" />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
