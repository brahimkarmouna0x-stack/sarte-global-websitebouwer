import type { Metadata } from "next";

import { AboutCompany } from "@/components/sections/AboutCompany";
import { CallToAction } from "@/components/sections/CallToAction";
import { Hero } from "@/components/sections/Hero";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { Journal } from "@/components/sections/Journal";
import { LocalBusinesses } from "@/components/sections/LocalBusinesses";
import { NewWebsiteSeo } from "@/components/sections/NewWebsiteSeo";
import { PricingSchema } from "@/components/pricing/PricingSchema";
import { PricingSection } from "@/components/pricing/PricingSection";
import { ProjectsSection } from "@/components/projects/projects-section";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TeamShowcase } from "@/components/sections/TeamShowcase";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedMarquee } from "@/components/sections/TrustedMarquee";
import { TrustedByBusinesses } from "@/components/sections/TrustedByBusinesses";
import { WhyChooseWebsiteBouwer } from "@/components/sections/WhyChooseWebsiteBouwer";
import { HashScrollOnLoad } from "@/components/ui/HashScrollOnLoad";
import { SITE } from "@/constants";
import { areaServedNL } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SITE_URL = SITE.url;

const HOMEPAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#service`,
  name: "WebsiteBouwer.Store — Website Bouwer",
  url: SITE_URL,
  description:
    "WebsiteBouwer.Store bouwt professionele, moderne en snelle websites voor ondernemers en bedrijven in Nederland. Premium design, SEO-first en focus op conversie.",
  areaServed: areaServedNL(),
  serviceType: [
    "Website laten maken",
    "Website bouwen",
    "Next.js website laten maken",
    "WordPress website laten maken",
    "Landing page laten maken",
    "Webshop laten maken",
    "UX / UI design",
    "SEO optimalisatie",
    "Website onderhoud",
  ],
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
};

export default function HomePage() {
  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOMEPAGE_JSON_LD) }}
      />
      <HashScrollOnLoad />
      <PricingSchema serviceSlug="web-development" />

      {/* 01 — Hero */}
      <Hero />

      {/* 02 — Social proof */}
      <Testimonials />
      <TrustedMarquee />

      {/* 03 — Over WebsiteBouwer.Store */}
      <AboutCompany />
      <NewWebsiteSeo />

      {/* 04 — Waarom WebsiteBouwer.Store (nieuwe sectie) */}
      <WhyChooseWebsiteBouwer />

      {/* 05 — Diensten */}
      <Services />

      {/* 07 — Tarieven */}
      <PricingSection />

      {/* 08 — Lokale SEO */}
      <LocalBusinesses />

      {/* 09 — Tech stack */}
      <TechStack />

      {/* 10 — Portfolio */}
      <ProjectsSection />

      {/* 11 — Ons ontwikkelproces */}
      <Process />

      {/* 12 — Statistieken */}
      <ImpactStats />

      {/* 13 — Vertrouwd door bedrijven (nieuwe sectie) */}
      <TrustedByBusinesses />

      {/* 14 — Team */}
      <TeamShowcase />

      {/* 15 — Journal */}
      <Journal limit={3} />

      {/* 16 — CTA */}
      <CallToAction />
    </main>
  );
}
