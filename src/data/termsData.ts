export interface TermsTocItem {
  id: string;
  label: string;
  shortLabel: string;
}

export interface GoverningLawRow {
  region: string;
  choiceOfLaw: string[];
  jurisdiction: string[];
}

export const TERMS_EFFECTIVE_DATE = "12 June 2026";

export const TERMS_CONTACT_EMAIL = "wave.music.app@gmail.com";

export const TERMS_TOC: TermsTocItem[] = [
  {
    id: "1-introduction",
    label: "1. Introduction",
    shortLabel: "1. Introduction",
  },
  {
    id: "2-the-wave-service-provided-by-us",
    label: "2. The Wave Music Service Provided by Us.",
    shortLabel: "2. Service Provided",
  },
  {
    id: "3-your-access-to-the-wave-service",
    label: "3. Your Access to the Wave Music Service",
    shortLabel: "3. Your Access",
  },
  {
    id: "4-content-and-intellectual-property-rights",
    label: "4. Content and Intellectual Property Rights",
    shortLabel: "4. Content & IP Rights",
  },
  {
    id: "5-customer-support-information-questions-and-complaints",
    label: "5. Customer Support, Information, Questions and Complaints",
    shortLabel: "5. Support & Grievances",
  },
  {
    id: "6-problems-and-disputes",
    label: "6. Problems and Disputes",
    shortLabel: "6. Problems & Disputes",
  },
  {
    id: "7-about-these-terms",
    label: "7. About these Terms",
    shortLabel: "7. About these Terms",
  },
];

export const SERVICE_LIMITATIONS_BULLETS: string[] = [
  "The Wave Music Services may experience temporary interruptions due to technical difficulties, maintenance or testing, or updates, including those required to reflect changes in relevant laws and regulatory requirements.",
  "We aim to evolve and improve our Services constantly, and we may modify, suspend, or stop (permanently or temporarily) providing all or part of the Wave Music Service (including particular functions, features, recommendation models, and promotional offerings).",
  "Wave Music has no obligation to provide any specific content through the Wave Music Service, and Wave Music or the applicable rights owners may remove particular songs, playlists, artwork, synced lyrics, and other Content without notice.",
  "If you ever purchase and prepay fees directly to Wave Music for an optional Paid Subscription that Wave Music discontinues prior to the end of your Pre-Paid Period (as defined in the Payments and cancellation section below), Wave Music will refund you the prepaid fees for any unused part of your then-current Paid Subscription after such discontinuation, provided your account and contact details are up to date.",
  "Wave Music has no liability to you, nor any obligation to provide a refund, in connection with internet or third-party catalog/CDN service outages or failures caused by government authorities, external providers, or events beyond our reasonable control.",
];

export const GOVERNING_LAW_ROWS: GoverningLawRow[] = [
  {
    region: "India",
    choiceOfLaw: ["Laws of India"],
    jurisdiction: [
      "Subject to applicable consumer protection laws in India, competent courts in India.",
    ],
  },
  {
    region: "All other countries and regions in which Wave Music is available.",
    choiceOfLaw: ["Applicable governing law of the operator's principal jurisdiction"],
    jurisdiction: ["Exclusive jurisdiction of competent courts, unless mandatory local consumer law provides otherwise"],
  },
  {
    region:
      "Bulgaria, Cyprus, Estonia, France, Hong Kong, Latvia, Lithuania, Luxembourg, Malta, Monaco, Norway, Philippines, Portugal, Slovakia, Spain, Turkey",
    choiceOfLaw: ["Laws of Sweden"],
    jurisdiction: ["Non-exclusive; Courts of Sweden"],
  },
  {
    region: "Brazil",
    choiceOfLaw: ["Laws of Brazil"],
    jurisdiction: ["Exclusive; State and Federal Courts of São Paulo, State of São Paulo, Brazil"],
  },
  {
    region: "Canada",
    choiceOfLaw: [
      "Not applicable to residents of Quebec: Laws of the Province of Ontario",
      "Residents of Quebec: Laws of the Province of Quebec, Canada",
    ],
    jurisdiction: [
      "Not applicable to residents of Quebec: Exclusive other than for the purpose of enforcing judgements; Courts of Ontario, Canada",
      "Residents of Quebec: Courts of Quebec, Canada",
    ],
  },
  {
    region:
      "Argentina, Bolivia, Chile, Colombia, Costa Rica, Dominican Republic, Ecuador, El Salvador, Guatemala, Honduras, Nicaragua, Panama, Paraguay, Peru, Uruguay",
    choiceOfLaw: ["State of California, United States"],
    jurisdiction: ["Exclusive; State and Federal Courts of San Francisco County, CA or New York, NY"],
  },
  {
    region: "United Kingdom",
    choiceOfLaw: ["Laws of England and Wales"],
    jurisdiction: ["Exclusive; Courts of England and Wales"],
  },
];
