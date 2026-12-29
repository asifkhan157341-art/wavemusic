export const WAVE_PLAYER_URL =
  process.env.NEXT_PUBLIC_WAVE_APP_URL || "https://openwavemusic.vercel.app";

export const WAVE_API_URL =
  process.env.NEXT_PUBLIC_WAVE_API_URL || "https://wave-music-server-omega.vercel.app";

export const WAVE_ACCOUNT_URL = `${WAVE_PLAYER_URL}/account.html`;
export const WAVE_DOWNLOAD_URL = "/download";

export interface LegalNavItem {
  label: string;
  href: string;
  slug: string;
}

export const LEGAL_NAV_ITEMS: LegalNavItem[] = [
  {
    label: "Terms and Conditions of Use",
    href: "/legal/end-user-agreement",
    slug: "end-user-agreement",
  },
  {
    label: "Intellectual Property Policy",
    href: "/legal/intellectual-property-policy",
    slug: "intellectual-property-policy",
  },
  {
    label: "Privacy Policy",
    href: "/legal/privacy-policy",
    slug: "privacy-policy",
  },
  {
    label: "User Guidelines",
    href: "/legal/user-guidelines",
    slug: "user-guidelines",
  },
  {
    label: "Wave Cookie Policy",
    href: "/legal/cookies-policy",
    slug: "cookies-policy",
  },
];
