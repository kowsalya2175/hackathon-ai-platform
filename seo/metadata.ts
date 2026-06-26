import type { Metadata } from "next";

export const SITE_URL = "https://data-automation.platform.ai";

export const defaultMetadata: Metadata = {
  title: {
    default: "Axiom | AI-Powered Data Automation Platform",
    template: "%s | Axiom AI",
  },
  description: "Automate complex data workflows, pipelines, and integrations with our premium AI-driven automation engine. Built for high-performance engineering teams.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Axiom | AI-Powered Data Automation Platform",
    description: "Automate complex data workflows, pipelines, and integrations with our premium AI-driven automation engine.",
    url: SITE_URL,
    siteName: "Axiom AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Axiom AI Data Automation Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Axiom | AI-Powered Data Automation Platform",
    description: "Automate complex data workflows, pipelines, and integrations with our premium AI-driven automation engine.",
    images: ["/og-image.png"],
    creator: "@axiom_ai",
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

export const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Axiom AI",
  "operatingSystem": "All",
  "applicationCategory": "BusinessApplication",
  "offers": {
    "@type": "Offer",
    "price": "0.00",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "ratingCount": "1024"
  }
};
