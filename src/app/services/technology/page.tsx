import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Technology Consulting Services | Next Level Business Consulting',
  description: 'Technology consulting for small businesses. IT strategy, software solutions, automation, cloud migration, and digital transformation. Bilingual support.',
  keywords: ['technology consulting', 'IT strategy', 'software solutions', 'business automation', 'cloud migration', 'digital transformation', 'small business IT', 'tech consulting'],
  openGraph: {
    title: 'Technology Consulting Services | Next Level Business Consulting',
    description: 'Technology consulting for small businesses. IT strategy, software solutions, and digital transformation.',
    url: 'https://www.nextlevelbusinessco.com/services/technology',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/technology',
  },
};

export default function TechnologyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <ServiceHero serviceType="technology" />
        <ServiceDetails serviceType="technology" />
        <ServiceFAQ serviceType="technology" />
        <ServiceTestimonials serviceType="technology" />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
