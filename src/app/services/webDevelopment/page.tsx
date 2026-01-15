import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import ServiceHero from '@/components/services/service-hero';
import ServiceDetails from '@/components/services/service-details';
import ServiceFAQ from '@/components/services/service-faq';
import ServiceTestimonials from '@/components/services/service-testimonials';
import ContactForm from '@/components/sections/contact-form';

export const metadata: Metadata = {
  title: 'Web Development Services | Next Level Business Consulting',
  description: 'Professional web development and design services for small businesses. Custom websites, e-commerce, SEO optimization, and maintenance. Bilingual support.',
  keywords: ['web development', 'website design', 'e-commerce development', 'small business website', 'web design services', 'WordPress development', 'responsive web design', 'website maintenance'],
  openGraph: {
    title: 'Web Development Services | Next Level Business Consulting',
    description: 'Professional web development and design services for small businesses. Custom websites, e-commerce, and SEO optimization.',
    url: 'https://www.nextlevelbusinessco.com/services/webDevelopment',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/webDevelopment',
  },
};

export default function WebDevelopmentPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#041b45]">
        <ServiceHero serviceType="webDevelopment" />
        <ServiceDetails serviceType="webDevelopment" />
        <ServiceFAQ serviceType="webDevelopment" />
        <ServiceTestimonials serviceType="webDevelopment" />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
