import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { LanguageProvider } from "@/contexts/language-context";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "Next Level Consulting | Business Consulting for Latino Entrepreneurs",
  description: "Next Level Consulting offers expert business advisory for Latino entrepreneurs in the USA and Latin America. Specialized in Digital Marketing, Web Development, Finance, and Strategy. Bilingual experts.",
  keywords: [
    "Next Level Consulting",
    "Next Level Business Consulting",
    "Next Level Consulting Services",
    "business consulting",
    "business consulting for latinos",
    "latino business consultants",
    "small business consulting",
    "digital marketing consulting",
    "web development services",
    "financial consulting",
    "business strategy consulting",
    "marketing agency for small business",
    "SEO services",
    "business growth strategy",
    "entrepreneur consulting",
    "startup consulting",
    "bilingual business consulting",
    "consultoría de negocios",
    "marketing digital",
    "desarrollo web",
    "asesoría financiera",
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
    title: "Next Level Consulting | Digital Marketing, Web Development & Finance",
    description: "Personalized business consulting at Next Level Consulting. Expert guidance in marketing, web development, and financial planning for Latino entrepreneurs.",
    siteName: "Next Level Consulting",
    images: "/Logo.jpg",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next Level Consulting | Bilingual Business Experts",
    description: "Empowering Latino entrepreneurs with personalized consulting in marketing, web development, and finance.",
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
  "alternateName": "Next Level Consulting",
  "description": "Next Level Consulting offers expert business advisory for Latino entrepreneurs in the USA and Latin America. Specializing in Digital Marketing, Web Development, Financial Advisory, and Business Strategy. Bilingual services in English and Spanish.",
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
          "name": "Digital Marketing Consulting",
          "description": "Strategic marketing, SEO, social media management, and lead generation for small businesses."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Web Development Services",
          "description": "Custom website design, development, SEO optimization, and maintenance."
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
