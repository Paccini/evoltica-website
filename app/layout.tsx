import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://evoltica.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "EVOLTICA SOLUTIONS SAS — Transformación Digital Empresarial",
    template: "%s | EVOLTICA SOLUTIONS SAS",
  },
  description:
    "Desarrollamos software empresarial, ERP, CRM, automatizaciones y soluciones tecnológicas que optimizan procesos y aceleran el crecimiento de tu negocio. Expertos en Odoo, aplicaciones web y móviles, integración de sistemas y Business Intelligence.",
  keywords: [
    "transformación digital",
    "desarrollo software empresarial",
    "ERP empresarial",
    "CRM empresarial",
    "automatización de procesos",
    "Odoo Colombia",
    "aplicaciones web",
    "aplicaciones móviles",
    "integración de sistemas",
    "Business Intelligence",
    "desarrollo web Next.js",
    "consultoría tecnológica",
    "software a medida",
    "digitalización empresarial",
    "EVOLTICA SOLUTIONS",
  ],
  authors: [{ name: "EVOLTICA SOLUTIONS SAS" }],
  creator: "EVOLTICA SOLUTIONS SAS",
  publisher: "EVOLTICA SOLUTIONS SAS",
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
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: siteUrl,
    siteName: "EVOLTICA SOLUTIONS SAS",
    title: "EVOLTICA SOLUTIONS SAS — Transformación Digital Empresarial",
    description:
      "Desarrollamos software empresarial, ERP, CRM, automatizaciones y soluciones tecnológicas que optimizan procesos y aceleran el crecimiento de tu negocio.",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "EVOLTICA SOLUTIONS SAS — Transformación Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@evoltica",
    creator: "@evoltica",
    title: "EVOLTICA SOLUTIONS SAS — Transformación Digital Empresarial",
    description:
      "Desarrollamos software empresarial, ERP, CRM, automatizaciones y soluciones tecnológicas que optimizan procesos y aceleran el crecimiento de tu negocio.",
    images: [`${siteUrl}/og-image.png`],
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "Technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0B0F19",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EVOLTICA SOLUTIONS SAS",
  url: siteUrl,
  logo: `${siteUrl}/logo.svg`,
  description:
    "Empresa especializada en transformación digital, desarrollo de software empresarial, automatización de procesos, ERP, CRM, Odoo, aplicaciones web, aplicaciones móviles e integración de sistemas.",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+57-300-000-0000",
    contactType: "customer service",
    areaServed: "CO",
    availableLanguage: "Spanish",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "CO",
    addressRegion: "Colombia",
  },
  sameAs: [
    "https://www.linkedin.com/company/evoltica",
    "https://twitter.com/evoltica",
    "https://github.com/evoltica",
  ],
  foundingDate: "2020",
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    minValue: 10,
    maxValue: 50,
  },
  knowsAbout: [
    "Software Development",
    "Digital Transformation",
    "ERP Systems",
    "CRM Systems",
    "Business Process Automation",
    "Odoo",
    "Cloud Computing",
    "Business Intelligence",
    "Mobile App Development",
    "Web Development",
  ],
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "EVOLTICA SOLUTIONS SAS",
  url: siteUrl,
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="icon"
          href="/favicon.ico"
          sizes="any"
        />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteSchema),
          }}
        />
      </head>
      <body className="bg-background text-white antialiased">
        {children}
      </body>
    </html>
  );
}
