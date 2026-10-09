import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Marketing & Web Services | Next Level Business Consulting',
  description: 'Marketing, web development, SEO, social media, lead generation, brand strategy, website maintenance, and bilingual digital consulting for growing businesses.',
  keywords: ['marketing and web services', 'digital marketing', 'web development', 'SEO services', 'social media marketing', 'lead generation', 'brand strategy', 'website maintenance'],
  openGraph: {
    title: 'Marketing & Web Services | Next Level Business Consulting',
    description: 'Digital marketing, web development, SEO, social media, lead generation, and website maintenance for growing businesses.',
    url: 'https://www.nextlevelbusinessco.com/services/marketing',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/marketing',
  },
};

export default function MarketingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <ServiceHero serviceType="marketing" />
        <ServiceDetails serviceType="marketing" />
        <ServiceFAQ serviceType="marketing" />
        <ServiceTestimonials serviceType="marketing" />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
