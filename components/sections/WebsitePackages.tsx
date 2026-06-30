import Link from "next/link";

import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

interface Package {
  readonly name: string;
  readonly tagline: string;
  readonly href: string;
  readonly badge?: string;
  readonly features: readonly string[];
  readonly cta: string;
}

const PACKAGES: readonly Package[] = [
  {
    name: "Business Website",
    tagline: "Professionele zakelijke website voor ondernemers en MKB.",
    href: "/website-laten-maken",
    features: [
      "Responsief & mobile-first design",
      "Snelle laadtijden & Core Web Vitals",
      "SEO-geoptimaliseerd",
      "Contact- & leadformulier",
      "CMS voor zelfbeheer",
      "SSL & beveiliging",
    ],
    cta: "Meer informatie",
  },
  {
    name: "Corporate Website",
    tagline: "Enterprise-grade website voor grotere organisaties.",
    href: "/website-laten-maken",
    badge: "Populair",
    features: [
      "Alles van Business",
      "Meerdere pagina's & secties",
      "Diensten- & portfoliopagina's",
      "Meertalig (NL + EN)",
      "Integraties & API-koppelingen",
      "Dedicated ondersteuning",
    ],
    cta: "Meer informatie",
  },
  {
    name: "Landing Page",
    tagline: "Conversiegerichte landingspagina voor campagnes en leads.",
    href: "/landing-page-laten-maken",
    features: [
      "Één helder doel & CTA",
      "A/B-test klaar",
      "Google Ads & Meta Ads compatible",
      "Snelste oplevering",
      "Analytics & tracking",
      "Mobile-first",
    ],
    cta: "Meer informatie",
  },
  {
    name: "Portfolio Website",
    tagline: "Showcase je werk en trek de juiste klanten aan.",
    href: "/website-laten-maken",
    features: [
      "Moderne galerie-indeling",
      "Case study pagina's",
      "Over mij / team sectie",
      "Contactmogelijkheden",
      "Blog of journal",
      "SEO voor creatieve zoekopdrachten",
    ],
    cta: "Meer informatie",
  },
  {
    name: "Startup Website",
    tagline: "Ga snel live met een premium website die investeerders overtuigt.",
    href: "/website-laten-maken",
    features: [
      "Investor-ready design",
      "Product- & feature secties",
      "Waitlist & early-access formulier",
      "Snelste time-to-market",
      "Schaalbaar fundament",
      "Pitch-deck integratie",
    ],
    cta: "Meer informatie",
  },
  {
    name: "Next.js Website",
    tagline: "Bliksemsnelle React-website voor maximale performance.",
    href: "/nextjs-website-laten-maken",
    features: [
      "Next.js App Router",
      "Lighthouse 100/100",
      "Server Components & Streaming",
      "ISR & Static Rendering",
      "TypeScript strict mode",
      "Enterprise-grade architectuur",
    ],
    cta: "Meer informatie",
  },
  {
    name: "WordPress Website",
    tagline: "Flexibel, beheervriendelijk en worldwide beproefd.",
    href: "/wordpress-website-laten-maken",
    features: [
      "Op maat ontworpen thema",
      "Gutenberg blokeditor",
      "WooCommerce-gereed",
      "SEO plugin-integratie",
      "Automatische back-ups",
      "Eenvoudig zelfbeheer",
    ],
    cta: "Meer informatie",
  },
  {
    name: "Website Onderhoud",
    tagline: "Zorgeloos onderhoud & doorlopende ondersteuning.",
    href: "/website-onderhoud",
    features: [
      "Maandelijkse updates",
      "Veiligheidspatches",
      "Performance monitoring",
      "Back-ups & herstel",
      "Content updates",
      "Prioriteit support",
    ],
    cta: "Meer informatie",
  },
];

export function WebsitePackages() {
  return (
    <section className="nws" id="website-pakketten" aria-labelledby="pkgs-h">
      <Container>
        <Reveal as="header" className="section-head">
          <div>
            <span className="eyebrow">Website Pakketten</span>
            <h2 className="h2" id="pkgs-h">
              Vaste prijzen. <em>Premium resultaat.</em>
            </h2>
          </div>
          <p className="sub">
            Kies het websitepakket dat past bij jouw bedrijf en doelen. Transparante scope,
            snelle oplevering en een eerlijk voorstel op maat.
          </p>
        </Reveal>

        <ul className="nws__advantages" role="list">
          {PACKAGES.map((pkg, index) => (
            <Reveal
              key={pkg.name}
              as="li"
              index={index}
              className="nws__advantage"
              style={{ position: "relative" }}
            >
              {pkg.badge ? (
                <span
                  style={{
                    position: "absolute",
                    top: "1rem",
                    right: "1rem",
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--color-bg)",
                    background: "var(--color-accent)",
                    padding: "0.25rem 0.625rem",
                    borderRadius: "999px",
                  }}
                >
                  {pkg.badge}
                </span>
              ) : null}
              <h3 className="nws__advantage-title">{pkg.name}</h3>
              <p className="nws__advantage-desc">{pkg.tagline}</p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "1rem 0 1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
                aria-label={`Kenmerken van ${pkg.name}`}
              >
                {pkg.features.map((feat) => (
                  <li
                    key={feat}
                    style={{
                      fontSize: "0.8125rem",
                      color: "var(--color-text-secondary)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                      style={{ flexShrink: 0, color: "var(--color-accent)" }}
                    >
                      <path
                        d="M2 7l3.5 3.5L12 3"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>
              <Link
                href={pkg.href}
                className="btn btn-ghost"
                style={{ fontSize: "0.8125rem", width: "100%", justifyContent: "center" }}
                aria-label={`${pkg.cta} over ${pkg.name}`}
              >
                {pkg.cta} →
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="section-foot" style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link href="/services" className="btn btn-outline btn-large">
            Bekijk alle diensten
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
