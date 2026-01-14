import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { LanguageProvider } from "@/contexts/language-context";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "Next Level Business Consulting | Consultoría de Negocios para Latinos",
  description: "Consultoría integral para latinos en EE.UU. y Latinoamérica. Expertos en Marketing, Desarrollo Web, Finanzas y Estrategia. Potenciamos tu crecimiento empresarial en español e inglés.",
  keywords: [
    "business consulting for latinos",
    "consultoría de negocios para latinos",
    "digital marketing for entrepreneurs",
    "marketing digital para emprendedores",
    "financial advisory for latinos",
    "asesoría financiera para latinos",
    "web development and SEO",
    "desarrollo web y SEO",
    "business growth consulting",
    "consultoría de crecimiento empresarial",
    "Latino business consultants USA",
    "consultores de negocios latinos",
    "Next Level Consulting",
    "Next Level Business Consulting"
  ],
  authors: [{ name: "Next Level Business Consulting" }],
  creator: "Next Level Business Consulting",
  publisher: "Next Level Business Consulting",
  metadataBase: new URL("https://www.nextlevelbusinessco.com"),
  alternates: {
    canonical: "https://www.nextlevelbusinessco.com",
    languages: {
      "en-US": "https://www.nextlevelbusinessco.com",
      "es-ES": "https://www.nextlevelbusinessco.com"
    }
  },
  openGraph: {
    type: "website",
    locale: "es_US",
    url: "https://www.nextlevelbusinessco.com",
    title: "Next Level Business Consulting | Digital Solutions & Growth",
    description: "Expert consulting for Latino entrepreneurs in the USA and Latin America. Strategic marketing, web development, and financial advisory.",
    siteName: "Next Level Business Consulting",
    images: "/Logo.jpg",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next Level Business Consulting | Bilingual Consulting Experts",
    description: "Empowering Latino businesses through technology, strategy, and finance.",
    images: "/Logo.jpg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.nextlevelbusinessco.com",
  "name": "Next Level Business Consulting",
  "description": "Integral business consulting for Latinos in the USA and Latin America. Specializing in Marketing, Web Development, Finance, and Strategy. Services available in English and Spanish.",
  "url": "https://www.nextlevelbusinessco.com",
  "logo": "/logo.jpg",
  "image": "/Logo.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "US",
    "addressLocality": "United States",
    "description": "Serving clients nationwide and across Latin America."
  },
  "areaServed": [
    {
      "@type": "Country",
      "name": "United States"
    },
    {
      "@type": "Country",
      "name": "Mexico"
    },
    {
      "@type": "Country",
      "name": "Colombia"
    },
    {
      "@type": "Country",
      "name": "Latin America"
    }
  ],
  "knowsLanguage": ["en", "es"],
  "sameAs": [
    "https://www.instagram.com/nextlevelbusinessco/",
    "https://www.linkedin.com/company/next-level-business-consulting-llc/"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "100"
  },
  "priceRange": "$$"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://slelguoygbfzlpylpxfs.supabase.co" />
        <link rel="dns-prefetch" href="https://slelguoygbfzlpylpxfs.supabase.co" />
        <meta name="theme-color" content="#041b45" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased overflow-x-hidden">
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        <LanguageProvider>
          <div className="overflow-x-hidden w-full">
            {children}
          </div>
        </LanguageProvider>
        <VisualEditsMessenger />
        <Analytics/>
      </body>
    </html>
  );
}
