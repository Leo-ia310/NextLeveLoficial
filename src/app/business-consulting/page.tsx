import { Metadata } from 'next';
import Header from '@/components/sections/header';
import Footer from '@/components/sections/footer';
import BusinessConsultingContent from '@/components/sections/business-consulting-content';

export const metadata: Metadata = {
  title: 'Business Consulting Services | Next Level Consulting - Professional Business Consultants',
  description: 'Expert business consulting services for small and medium businesses. Our business consultants provide strategic consulting in marketing, finance, accounting, operations, and business strategy. Get a free consultation today.',
  keywords: [
    'business consulting',
    'business consulting services',
    'business consultant',
    'business consultants',
    'small business consulting',
    'business consulting firm',
    'management consulting',
    'strategic consulting',
    'business advisory',
    'professional consulting services',
    'consultoría de negocios',
    'consultoría empresarial',
    'asesoría de negocios',
  ],
  openGraph: {
    title: 'Business Consulting Services | Expert Business Consultants',
    description: 'Professional business consulting services. Our expert consultants help businesses grow with strategic marketing, finance, and operations consulting.',
    url: 'https://www.nextlevelbusinessco.com/business-consulting',
    type: 'website',
    images: '/Logo.jpg',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/business-consulting',
  },
};

export default function BusinessConsultingPage() {
  return (
    <div className="overflow-x-hidden w-full">
      <Header />
      <BusinessConsultingContent />
      <Footer />
    </div>
  );
}
