import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Business Consulting Blog | Next Level Business Consulting',
  description: 'Expert insights on business strategy, finance, marketing, and entrepreneurship. Tips and trends for Latino business owners. Bilingual content in English and Spanish.',
  keywords: ['business blog', 'consulting insights', 'entrepreneurship tips', 'business strategy articles', 'finance blog', 'marketing trends', 'small business tips', 'Latino entrepreneur blog'],
  openGraph: {
    title: 'Business Consulting Blog | Next Level Business Consulting',
    description: 'Expert insights on business strategy, finance, marketing, and entrepreneurship for Latino business owners.',
    url: 'https://www.nextlevelbusinessco.com/services/blog',
    type: 'website',
  },
  alternates: {
    canonical: 'https://www.nextlevelbusinessco.com/services/blog',
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
