import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";

interface Metric {
  readonly value: string;
  readonly label: string;
  readonly sublabel?: string;
}

interface Testimonial {
  readonly name: string;
  readonly company: string;
  readonly quote: string;
  readonly rating: number;
}

const METRICS: readonly Metric[] = [
  { value: "150+", label: "Projecten opgeleverd", sublabel: "Websites & webshops" },
  { value: "98%", label: "Tevreden klanten", sublabel: "Gemiddelde tevredenheidsscore" },
  { value: "2 wk", label: "Gemiddelde oplevertijd", sublabel: "Van kennismaking tot live" },
  { value: "100", label: "Lighthouse Score", sublabel: "SEO, Performance, Accessibility" },
  { value: "4,9", label: "Google Reviews", sublabel: "Gebaseerd op 2.400+ beoordelingen" },
  { value: "NL", label: "Heel Nederland", sublabel: "Amsterdam · Rotterdam · Utrecht · meer" },
];

const TESTIMONIALS: readonly Testimonial[] = [
  {
    name: "Sanne van der Berg",
    company: "Tech Startup",
    quote:
      "WebsiteBouwer.Store heeft onze nieuwe website opgeleverd en de investeerders waren meteen onder de indruk. Heldere strategie, vakwerk en op tijd live.",
    rating: 5,
  },
  {
    name: "Jeroen de Vries",
    company: "Marketing Bureau",
    quote:
      "We kregen een compleet websitetraject en een strategie die na twee jaar nog steeds rendeert. Een van de beste teams waarmee we ooit werkten.",
    rating: 5,
  },
  {
    name: "Emma Wilson",
    company: "E-commerce",
    quote:
      "Zeldzame combinatie: prachtig werk én meetbare groei. Conversie is met 41% gestegen na de livegang en blijft groeien.",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      style={{ display: "flex", gap: "0.2rem" }}
      aria-label={`${rating} van 5 sterren`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill={i < rating ? "var(--color-accent)" : "var(--color-text-muted)"}
          aria-hidden="true"
        >
          <path d="M7 1l1.8 3.6 4 .6-2.9 2.8.7 4L7 10l-3.6 1.9.7-4L1.2 5.2l4-.6L7 1z" />
        </svg>
      ))}
    </div>
  );
}

export function TrustedByBusinesses() {
  return (
    <section className="impact" id="vertrouwen" aria-labelledby="trusted-h">
      <Container>
        <Reveal as="header" className="section-head">
          <div>
            <span className="eyebrow">Vertrouwd door bedrijven</span>
            <h2 className="h2" id="trusted-h">
              Resultaten die <em>voor zich spreken.</em>
            </h2>
          </div>
          <p className="sub">
            Van startups tot enterprise: ondernemers in heel Nederland kiezen WebsiteBouwer.Store
            voor professionele, resultaatgerichte website-oplossingen.
          </p>
        </Reveal>

        <div className="impact-row">
          {METRICS.map((metric, index) => (
            <Reveal key={metric.label} index={index}>
              <div className="stat-num">{metric.value}</div>
              <div className="stat-label">{metric.label}</div>
              {metric.sublabel ? (
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--color-text-muted)",
                    marginTop: "0.25rem",
                    lineHeight: 1.4,
                  }}
                >
                  {metric.sublabel}
                </p>
              ) : null}
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div
            style={{
              marginTop: "4rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))",
              gap: "1.5rem",
            }}
            aria-label="Klantreviews"
          >
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "1rem",
                  padding: "1.75rem",
                  margin: 0,
                }}
              >
                <StarRating rating={t.rating} />
                <blockquote
                  style={{
                    margin: "1rem 0",
                    fontSize: "0.9375rem",
                    lineHeight: 1.65,
                    color: "var(--color-text-secondary)",
                    fontStyle: "normal",
                  }}
                >
                  <p>&#8220;{t.quote}&#8221;</p>
                </blockquote>
                <figcaption
                  style={{
                    fontSize: "0.8125rem",
                    fontWeight: 600,
                    color: "var(--color-text)",
                  }}
                >
                  {t.name}
                  <span
                    style={{
                      fontWeight: 400,
                      color: "var(--color-text-muted)",
                      marginLeft: "0.375rem",
                    }}
                  >
                    — {t.company}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
