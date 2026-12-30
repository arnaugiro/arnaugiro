/** The companies in Work, newest first. Every logo is a square of 216 x 216 pixels. */
export interface Company {
  name: string;
  years: string;
  logo: string;
  facts: [type: string, model: string, where: string];
  products: string[];
}

export const COMPANIES: Company[] = [
  {
    name: "Dash.fi",
    years: "2026",
    logo: "/images/companies/dash-fi.webp",
    facts: ["Corporate cards", "B2B", "United States"],
    products: [
      "Corporate cards and rewards",
      "AI spend audit agents",
      "Underwriting and credit models",
      "Lending programs",
      "Treasury and fund flows",
      "Back-office platform",
    ],
  },
  {
    name: "Umba",
    years: "2026",
    logo: "/images/companies/umba.webp",
    facts: ["Digital bank", "B2B, B2C", "Kenya and Nigeria"],
    products: [
      "International payments",
      "Virtual accounts",
      "Trade finance",
      "Stablecoin fund flows",
      "Financial infrastructure partnerships",
    ],
  },
  {
    name: "AZA Finance",
    years: "2019–2025",
    logo: "/images/companies/aza-finance.webp",
    facts: ["Payments, FX and treasury", "B2B, B2B2C", "Africa"],
    products: [
      "Payments API",
      "Web platform to trade currencies",
      "Developer portal",
      "OTC desk",
      "Treasury tools",
    ],
  },
  {
    name: "BitPesa",
    years: "2017–2019",
    logo: "/images/companies/bitpesa.webp",
    facts: ["Cross-border payments", "B2B", "Africa"],
    products: [
      "Web platform to trade crypto",
      "Payments API",
      "Data and analytics",
      "Internal tools",
    ],
  },
  {
    name: "Bandit",
    years: "2016–2017",
    logo: "/images/companies/bandit.webp",
    facts: ["Talent marketplace", "B2B, B2C", "Spain and LatAm"],
    products: [
      "Web platform",
      "iOS and Android apps",
      "Matching algorithm",
      "Chrome extension for recruiters",
    ],
  },
  {
    name: "Nubelo",
    years: "2015–2016",
    logo: "/images/companies/nubelo.webp",
    facts: ["Freelance marketplace", "B2B, B2C", "Spain and LatAm"],
    products: [
      "Web platform",
      "iOS and Android app",
      "Company pages and reviews",
      "CRM",
      "Back office",
    ],
  },
];
