import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { LanguageProvider } from "@/contexts/language-context";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "Next Level Business Co – Digital Solutions for Scalable Growth",
  description: "Professional digital services that help businesses grow, automate, and expand strategically.",
  keywords: [
    "business consulting",
    "digital marketing",
    "financial advisory",
    "accounting services",
    "corporate finance",
    "marketing strategy",
    "business growth consulting",
    "professional accounting",
    "integrated business solutions",
    "US consulting firm"
  ],
  authors: [{ name: "Next Level Business Consulting" }],
  creator: "Next Level Business Consulting",
  publisher: "Next Level Business Consulting",
  metadataBase: new URL("https://www.nextlevelbusinessco.com"),
  alternates: {
    canonical: "https://www.nextlevelbusinessco.com",
    languages: {
      "x-default": "https://www.nextlevelbusinessco.com"
    }
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.nextlevelbusinessco.com",
    title: "Digital Growth & Automation Services – Next Level Business Co",
    description: "Scalable digital solutions designed to enhance growth, branding, and performance for modern businesses.",
    siteName: "Next Level Business Consulting",
    images: "/Logo.jpg",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next Level Business Co – Digital Solutions",
    description: "Smart, effective tools for business growth and optimization.",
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
  verification: {
    // Add your verification codes here when available:
    // google: "your-google-code",
    // yandex: "your-yandex-code",
    // bing: "your-bing-code",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.nextlevelbusinessco.com",
  "name": "Next Level Business Consulting",
  "description": "Professional digital services for business growth, automation, and online expansion.",
  "url": "https://www.nextlevelbusinessco.com",
  "logo": "/logo.jpg",
  "image": "/Logo.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "US",
    "addressLocality": "United States"
  },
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
