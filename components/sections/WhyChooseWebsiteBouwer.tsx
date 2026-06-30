import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { ServiceIcon } from "../ui/ServiceIcon";
import type { ServiceIconName } from "@/types";

interface Pillar {
  readonly icon: ServiceIconName;
  readonly title: string;
  readonly description: string;
}

const PILLARS: readonly Pillar[] = [
  {
    icon: "palette",
    title: "Premium Design",
    description:
      "Apple-geïnspireerde UI met grote typografie, ruime witruimte en micro-interacties die indruk maken en vertrouwen wekken.",
  },
  {
    icon: "search",
    title: "SEO First",
    description:
      "Elke website wordt gebouwd met perfecte semantische HTML5, gestructureerde data, canonical URLs en een Lighthouse SEO-score van 100.",
  },
  {
    icon: "mobile",
    title: "Mobile First",
    description:
      "Volledig responsief ontwerp dat perfect werkt op elk scherm — van smartphone tot ultrawide monitor.",
  },
  {
    icon: "lightning",
    title: "Snelle Performance",
    description:
      "LCP < 1,8s, CLS < 0,05 en INP < 150ms. Core Web Vitals-optimalisatie als standaard, niet als optie.",
  },
  {
    icon: "cursor",
    title: "Toegankelijkheid",
    description:
      "WCAG 2.1 AA-compliant, volledig toetsenbord-navigeerbaar en screenreader-compatibel voor maximaal bereik.",
  },
  {
    icon: "shield",
    title: "Veilige Ontwikkeling",
    description:
      "SSL, beveiligde API's, OWASP best practices en doorlopende updates — jouw website is veilig bij ons.",
  },
  {
    icon: "layers",
    title: "Schaalbare Architectuur",
    description:
      "Enterprise-grade code met TypeScript, component-gedreven architectuur en clean separation of concerns.",
  },
  {
    icon: "rocket",
    title: "Langdurige Ondersteuning",
    description:
      "Na livegang beschikbaar voor onderhoud, updates, SEO-optimalisatie en doorontwikkeling. Eén partner, alles geregeld.",
  },
];

export function WhyChooseWebsiteBouwer() {
  return (
    <section className="nws" id="waarom-ons" aria-labelledby="why-wbs-h">
      <Container>
        <Reveal as="div" className="nws__block" ariaLabelledby="why-wbs-h">
          <header className="nws__head">
            <span className="eyebrow">Waarom WebsiteBouwer.Store</span>
            <h2 className="h2 nws__title" id="why-wbs-h">
              Acht redenen om ons te kiezen. <em>Nul compromissen.</em>
            </h2>
            <p className="sub nws__intro">
              Van premium design tot enterprise-grade architectuur — elke website die we bouwen voldoet
              aan de hoogste standaarden voor kwaliteit, performance en vindbaarheid.
            </p>
          </header>

          <ul className="nws__advantages" role="list">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="nws__advantage">
                <div
                  style={{ marginBottom: "1rem", color: "var(--color-accent)", width: "32px", height: "32px" }}
                  aria-hidden="true"
                >
                  <ServiceIcon name={pillar.icon} />
                </div>
                <h3 className="nws__advantage-title">{pillar.title}</h3>
                <p className="nws__advantage-desc">{pillar.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
