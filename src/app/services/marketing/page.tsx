import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Digital Marketing Services | Next Level Business Consulting',
  description: 'Expert digital marketing consulting for small businesses. SEO, social media marketing, lead generation, and brand strategy. Bilingual services for Latino entrepreneurs.',
  keywords: ['digital marketing', 'SEO services', 'social media marketing', 'marketing for small business', 'lead generation', 'brand strategy', 'marketing consulting', 'Latino business marketing'],
  openGraph: {
    title: 'Digital Marketing Services | Next Level Business Consulting',
    description: 'Expert digital marketing consulting for small businesses. SEO, social media, lead generation, and brand strategy.',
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
