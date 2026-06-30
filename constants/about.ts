import type { AboutCompanyContent } from "@/types";

export const ABOUT_COMPANY = {
  eyebrow: "Over Sarte Global",
  brand: "Sarte Global",
  titleLead: "is het premium platform voor",
  titleEm: "professionele websites",
  titleTail: "die écht resultaat opleveren.",
  mediaImage: "/images/company-img.webp",
  mediaAlt:
    "Binnen bij Sarte Global — onze werkplek waar premium, moderne websites worden gebouwd voor ondernemers en bedrijven in Nederland.",
  mediaCaption: "Sarte Global · Nederland",
  lead: "Sarte Global is het premium online platform voor professionele website ontwikkeling in Nederland. We bouwen moderne, snelle en SEO-geoptimaliseerde websites voor ondernemers en bedrijven, met een focus op premium design, snelle oplevering en meetbare resultaten.",
  paragraphs: [
    "Sarte Global is opgericht met één duidelijk doel: elke Nederlandse ondernemer een nieuwe, professionele website geven die past bij de ambities van vandaag. Onze ervaren designers en developers werken vanaf dag één samen — geen overdrachten, geen verborgen kosten, alleen werk dat live gaat.",
    "Naast zakelijke websites bouwt WebsiteBouwer.Store webshops, landingspagina's en complete digitale groeitrajecten — denk aan SEO, website onderhoud, next.js en WordPress. Eén partner voor jouw volledige digitale aanwezigheid.",
  ],
  pillars: [
    {
      title: "Alleen senior specialisten",
      description:
        "Elk project bij WebsiteBouwer.Store wordt geleid door ervaren designers, developers en strategen — niet door juniors die op jouw kosten leren.",
    },
    {
      title: "Eén team voor alles",
      description:
        "Bij WebsiteBouwer.Store zitten strategie, design en development in hetzelfde team. Sneller schakelen, minder verlies tussen disciplines.",
    },
    {
      title: "Resultaat boven uren",
      description:
        "We sturen op conversie, organisch verkeer en groei — niet op opgeleverde uren of bestanden.",
    },
    {
      title: "Modern, snel & vindbaar",
      description:
        "Elke website wordt gebouwd op een snelle, moderne basis met sterke technische SEO en Lighthouse 100/100 scores — klaar om gevonden te worden in Google.",
    },
  ],
  metrics: [
    { value: "150+", label: "Projecten opgeleverd" },
    { value: "98%", label: "Tevreden klanten" },
    { value: "2 wk", label: "Gemiddelde oplevertijd" },
    { value: "NL", label: "Werkzaam in heel Nederland" },
  ],
  badge: "WEBSITE BOUWER · WEBSITEBOUWER.STORE · NEDERLAND",
  ctaLabel: "Plan kennismaking",
  ctaHref: "#cta",
  secondaryLabel: "Lees ons verhaal",
  secondaryHref: "/over-ons",
} as const satisfies AboutCompanyContent;
