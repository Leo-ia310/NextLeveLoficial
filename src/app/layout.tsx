import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { LanguageProvider } from "@/contexts/language-context";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "Next Level Consulting | Business Consulting Services for Small Businesses",
  description: "Professional business consulting services for small businesses and entrepreneurs. Expert business consultants specializing in marketing, finance, accounting, and strategy. Free consultation available.",
  keywords: [
    "business consulting",
    "business consulting services",
    "business consultant",
    "business consultants",
    "small business consulting",
    "business consulting firm",
    "business consulting company",
    "professional business consulting",
    "business advisory services",
    "management consulting",
    "strategic business consulting",
    "business consulting near me",
    "best business consulting",
    "top business consultants", 
    "affordable business consulting", 
    "business growth consulting",
    "startup business consulting",
    "entrepreneur consulting",
    "SMB consulting",
    "business consulting USA",
    "latino business consulting",
    "bilingual business consultants",
    "Next Level Consulting",
    "Next Level Business Consulting",
    "consultoría de negocios",
    "consultoría empresarial",
  ],
  authors: [{ name: "Next Level Consulting" }],
  creator: "Next Level Consulting",
  publisher: "Next Level Consulting",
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
    locale: "en_US",
    url: "https://www.nextlevelbusinessco.com",
    title: "Business Consulting Services | Expert Business Consultants",
    description: "Professional business consulting services. Expert business consultants helping small businesses grow with marketing, finance, and strategy consulting.",
    siteName: "Next Level Business Consulting",
    images: "/Logo.jpg",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Consulting Services | Next Level Consulting",
    description: "Expert business consulting services for small businesses. Marketing, finance, accounting and strategy consulting.",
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
  "alternateName": ["Next Level Consulting", "Business Consulting Services", "NLBC"],
  "description": "Professional business consulting services for small businesses and entrepreneurs. We provide expert business consulting in marketing, finance, accounting, operations, and strategy. Our business consultants help companies grow with personalized consulting services.",
  "url": "https://www.nextlevelbusinessco.com",
  "logo": "https://www.nextlevelbusinessco.com/Logo.jpg",
  "image": "https://www.nextlevelbusinessco.com/Logo.jpg",
  "telephone": "+1-000-000-0000",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "US"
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
      "name": "Argentina"
    },
    {
      "@type": "Country",
      "name": "Peru"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Business Consulting Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Marketing & Web Services",
          "description": "Strategic marketing, SEO, social media management, web development, website maintenance, and lead generation for growing businesses."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Document Automation with KDAN",
          "description": "PDF management, OCR, data extraction, e-signatures, and document workflow integrations for businesses."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Financial Advisory",
          "description": "Business financial planning, credit repair, cash flow management, and accounting."
        }
      }
    ]
  },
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
