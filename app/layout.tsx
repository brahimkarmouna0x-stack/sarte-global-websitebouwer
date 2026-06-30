import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";

import { WhatsAppFloatingButton } from "@/components/contact/WhatsAppFloatingButton";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { CookieBar } from "@/components/ui/CookieBar";
import { Footer } from "@/components/layouts/Footer";
import { Navigation } from "@/components/layouts/Navigation";
import { ArticleDialogProvider } from "@/contexts/ArticleDialogContext";
import { ContactDialogProvider } from "@/contexts/ContactDialogContext";
import { SettingsProvider } from "@/contexts/SettingsContext";
import { SITE } from "@/constants";
import { getSiteSettings } from "@/lib/settings";
import { areaServedNL } from "@/lib/seo";
import { dmSans, playfair } from "@/lib/fonts";
import type { SiteSettings } from "@/types";

import "./globals.css";

const ContactDialog = dynamic(
  () => import("@/components/contact/ContactDialog").then((m) => m.ContactDialog),
);

const ArticleDialog = dynamic(
  () => import("@/components/journal/ArticleDialog").then((m) => m.ArticleDialog),
);

const SITE_URL = SITE.url;
const SITE_NAME = SITE.name;
const SERVICE_NAME = "Website Bouwer";
const CONTACT_EMAIL = SITE.email;
const CONTACT_PHONE = SITE.phone;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.title,
    template: "%s | WebsiteBouwer.Store",
  },
  description: SITE.description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Webdesign & Webdevelopment",
  keywords: [
    "website bouwer",
    "website bouwen",
    "website bouwer nederland",
    "professionele website laten maken",
    "website ontwikkeling",
    "website ontwerpen",
    "website bureau",
    "website specialist",
    "website ontwikkelaar",
    "responsive website",
    "seo website",
    "business website",
    "zakelijke website",
    "corporate website",
    "landing page",
    "website onderhoud",
    "website optimalisatie",
    "next.js website",
    "wordpress website",
    "website pakketten",
    "website abonnement",
    "digital agency",
    "custom website",
    "premium website",
    "WebsiteBouwer.Store",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE.title,
    description: SITE.description,
    locale: "nl_NL",
    images: [
      {
        url: "/images/company-img.png",
        width: 1200,
        height: 800,
        alt: "WebsiteBouwer.Store — Professionele Website Laten Bouwen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/images/company-img.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico?v=6", sizes: "any" },
      { url: "/favicon/favicon-16x16.png?v=6", type: "image/png", sizes: "16x16" },
      { url: "/favicon/favicon-32x32.png?v=6", type: "image/png", sizes: "32x32" },
      { url: "/favicon/favicon-48x48.png?v=6", type: "image/png", sizes: "48x48" },
      { url: "/favicon/android-chrome-192x192.png?v=6", type: "image/png", sizes: "192x192" },
      { url: "/favicon/android-chrome-512x512.png?v=6", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon/favicon.ico?v=6"],
    apple: [
      { url: "/favicon/apple-touch-icon-152x152.png?v=6", type: "image/png", sizes: "152x152" },
      { url: "/favicon/apple-touch-icon-167x167.png?v=6", type: "image/png", sizes: "167x167" },
      { url: "/favicon/apple-touch-icon.png?v=6", type: "image/png", sizes: "180x180" },
    ],
  },
  other: {
    "msapplication-TileColor": SITE.themeColor,
    "msapplication-TileImage": "/favicon/mstile-144x144.png?v=6",
    "msapplication-config": "/browserconfig.xml",
  },
  verification: {
    google: "5mnMbd6R_MRJ-JGPr5lxmx007QJRsLsPie1BaLu7L5o",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

const FALLBACK_SAME_AS = [
  "https://www.instagram.com/websitebouwer.store",
  "https://x.com/websitebouwer",
  "https://www.linkedin.com/company/websitebouwer-store",
];

/** Builds the Organization JSON-LD from dynamic settings (email, phone, socials). */
function buildOrganizationJsonLd(settings: SiteSettings) {
  const sameAs = settings.socialLinks
    .map((link) => link.href)
    .filter((href) => href.startsWith("http"));

  const phone = settings.phone || CONTACT_PHONE;
  const contactPoint = (contactType: string) => ({
    "@type": "ContactPoint",
    contactType,
    email: settings.email || CONTACT_EMAIL,
    ...(phone ? { telephone: phone } : {}),
    availableLanguage: ["Dutch", "English"],
    areaServed: "NL",
  });

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ["WebsiteBouwer", "Website Bouwer Nederland", "WebsiteBouwer.Store"],
    legalName: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/company-img.png`,
    description:
      "WebsiteBouwer.Store is het premium online platform voor professionele website ontwikkeling in Nederland. Modern design, SEO-first, snelle oplevering en focus op conversie.",
    slogan: "Professionele websites voor ondernemers en bedrijven in Nederland.",
    priceRange: "€€",
    sameAs: sameAs.length > 0 ? sameAs : FALLBACK_SAME_AS,
    knowsAbout: [
      "Website laten maken",
      "Website bouwen",
      "Website ontwikkeling",
      "Website ontwerp",
      "UX / UI Design",
      "Next.js website laten maken",
      "WordPress website laten maken",
      "Landingspagina laten maken",
      "Webshop laten maken",
      "SEO optimalisatie",
      "Website onderhoud",
      "Website performance",
      "Core Web Vitals",
      "Webdesign",
    ],
    areaServed: areaServedNL(),
    address: {
      "@type": "PostalAddress",
      addressCountry: "NL",
    },
    contactPoint: [contactPoint("customer support"), contactPoint("sales")],
  };
}

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/#service-website-bouwer`,
  name: SERVICE_NAME,
  serviceType: "Website Bouwer",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: areaServedNL(),
  description:
    "Professionele website laten bouwen voor ondernemers en bedrijven in Nederland. Modern design, SEO-first aanpak, snelle oplevering en focus op conversie en groei.",
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: "Website Bouwer Nederland",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "nl-NL",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default async function RootLayout({ children }: RootLayoutProps) {
  const settings = await getSiteSettings();
  const organizationJsonLd = buildOrganizationJsonLd(settings);

  return (
    <html lang="nl" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SERVICE_JSON_LD),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(WEBSITE_JSON_LD),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <a href="#top" className="sr-only focus:not-sr-only">
          Direct naar inhoud
        </a>
        <SettingsProvider settings={settings}>
          <ContactDialogProvider>
            <ArticleDialogProvider>
              <Navigation />
              {children}
              <Footer />
              <CookieBar />
              <WhatsAppFloatingButton />
              <BackToTopButton />
              <ContactDialog />
              <ArticleDialog />
            </ArticleDialogProvider>
          </ContactDialogProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
