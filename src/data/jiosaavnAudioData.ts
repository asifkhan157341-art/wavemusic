export interface JioSaavnHeroSlide {
  id: string;
  artistName: string;
  imageUrl: string;
  bgHex: string;
  stripeHex: string;
}

export const JIOSAAVN_HERO_SLIDES: JioSaavnHeroSlide[] = [
  {
    id: "ar-rahman",
    artistName: "A.R. Rahman",
    imageUrl: "https://www.jiosaavn.com/corporate/_i/artists/A.R.Rahman.png",
    bgHex: "#62A8F4",
    stripeHex: "#EB8C88",
  },
  {
    id: "shreya-ghoshal",
    artistName: "Shreya Ghoshal",
    imageUrl: "https://www.jiosaavn.com/corporate/_i/artists/ShreyaGhoshal.png",
    bgHex: "#F0645A",
    stripeHex: "#FFD166",
  },
  {
    id: "justin-bieber",
    artistName: "Justin Bieber",
    imageUrl: "https://www.jiosaavn.com/corporate/_i/artists/JustinBieber.png",
    bgHex: "#18B898",
    stripeHex: "#A7F3D0",
  },
  {
    id: "sid-sriram",
    artistName: "Sid Sriram",
    imageUrl: "https://www.jiosaavn.com/corporate/_i/artists/SidSriram.png",
    bgHex: "#7A64EB",
    stripeHex: "#F9A8D4",
  },
  {
    id: "jay-z",
    artistName: "Jay-Z",
    imageUrl: "https://www.jiosaavn.com/corporate/_i/artists/Jay-Z.png",
    bgHex: "#E39224",
    stripeHex: "#FDA4AF",
  },
  {
    id: "chhavi-sodhani",
    artistName: "Chhavi Sodhani",
    imageUrl: "https://www.jiosaavn.com/corporate/_i/artists/ChhaviSodhani.png",
    bgHex: "#2F7EE6",
    stripeHex: "#6EE7B7",
  },
];

export interface GreetingStep {
  text: string;
  lang: string;
  dir?: "rtl" | "ltr";
}

export const MULTILINGUAL_HELLOS: GreetingStep[] = [
  { text: "Hello.", lang: "English" },
  { text: "हॅलो.", lang: "Hindi" },
  { text: "ہیلو.", lang: "Urdu", dir: "rtl" },
  { text: "안녕하세요.", lang: "Korean" },
  { text: "こんにちは.", lang: "Japanese" },
  { text: "你好.", lang: "Chinese" },
  { text: "नमस्ते.", lang: "Hindi" },
  { text: "ਹੈਲੋ.", lang: "Punjabi" },
  { text: "Hello.", lang: "English" },
];

export interface LegalShowcaseCard {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export const JIOSAAVN_LEGAL_CARDS: LegalShowcaseCard[] = [
  {
    title: "Privacy Policy",
    description:
      "Learn how Wave Music handles listening preferences, protects streaming privacy, avoids third-party ad trackers, and gives you full control over your synced account data.",
    ctaLabel: "Read Privacy Policy",
    href: "/legal/privacy-policy",
  },
  {
    title: "Cookies Policy",
    description:
      "Inspect every browser storage key and essential cookie Wave Music uses for queue continuity, taste detection, and playback settings — and update consent anytime.",
    ctaLabel: "View Cookies Policy",
    href: "/legal/cookies-policy",
  },
  {
    title: "Terms of Use",
    description:
      "Review our clear terms governing free non-commercial audio streaming, guest access, Creator Studio content standards, support channels, and platform responsibilities.",
    ctaLabel: "Read Terms of Use",
    href: "/legal/end-user-agreement",
  },
  {
    title: "Intellectual Property",
    description:
      "See how Wave Music respects artist copyrights, album artwork rights, and trademarks — including our reporting procedure, appeals, and compliance framework.",
    ctaLabel: "View IP Policy",
    href: "/legal/intellectual-property-policy",
  },
  {
    title: "User Guidelines",
    description:
      "Read our community principles ensuring Wave Music stays respectful, lawful, spam-free, and welcoming for listeners and independent creators alike.",
    ctaLabel: "Read User Guidelines",
    href: "/legal/user-guidelines",
  },
  {
    title: "Engineering Docs",
    description:
      "Dive deep into Wave Music's full technical stack across React 19, Next.js 16, Node.js, FastAPI ML services, MongoDB schemas, and stream token architecture.",
    ctaLabel: "Explore Wave Docs",
    href: "/docs",
  },
];
