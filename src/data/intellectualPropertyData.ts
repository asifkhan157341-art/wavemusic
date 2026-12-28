export interface IpTocItem {
  id: string;
  label: string;
  shortLabel: string;
}

export const IP_EFFECTIVE_DATE = "12 June 2026";

export const IP_DESIGNATED_AGENT = {
  entity: "Wave Music Legal & Rights Compliance",
  attention: "Attn: Legal Department, Designated Copyright & IP Agent",
  serviceName: "Wave Music Digital Streaming & Creator Services",
  email: "wave.music.app@gmail.com",
  subjectPrefix: "[Wave IP Infringement Notice]",
} as const;

export const IP_TOC: IpTocItem[] = [
  {
    id: "1-about-this-policy",
    label: "1. About This Policy",
    shortLabel: "1. About This Policy",
  },
  {
    id: "2-copyright",
    label: "2. Copyright",
    shortLabel: "2. Copyright",
  },
  {
    id: "3-trademark",
    label: "3. Trademark",
    shortLabel: "3. Trademark",
  },
  {
    id: "4-how-we-handle-claims",
    label: "4. How We Handle Claims",
    shortLabel: "4. How We Handle Claims",
  },
];

export const COPYRIGHT_NOTICE_REQUIREMENTS: string[] = [
  "Specific identification of each copyrighted work claimed to have been infringed (such as track title, ISRC/recording details, artist name, or artwork title).",
  "A clear description of where the material believed to be infringing is located on the Wave Services or Wave Websites — please be as detailed as possible and provide the exact Wave track, album, artist, playlist, or Creator Studio URL to help us locate the material you are reporting.",
  "Complete contact information for the complaining party, including full legal name, organisation or rights-holder entity (if applicable), mailing address, telephone number, and email address.",
  "A statement that the complaining party has a good-faith belief that use of the work(s) in the manner complained of is not authorised by the copyright owner, its agent, or the law (such as fair use or fair dealing).",
  "A statement that the information in the notification is accurate, and under penalty of perjury, that the complaining party is the owner of the exclusive right allegedly infringed or an authorised agent acting on behalf of the owner.",
  "A physical or electronic signature (e.g., typed full legal name) of the copyright owner or person authorised to act on behalf of the owner.",
  "A statement acknowledging that your contact information and/or notice details may be provided to the party whose content or upload was reported, and retained as long as required for legal, compliance, and audit purposes.",
];

export interface IpComparisonRow {
  area: string;
  scope: string;
  submissionChannel: string;
}

export const IP_OVERVIEW_ROWS: IpComparisonRow[] = [
  {
    area: "Copyright Claims (Audio, Covers, Lyrics & Creator Uploads)",
    scope:
      "Protects original works of authorship including sound recordings, compositions, album cover artwork, synced lyrics, and original Wave Creator Studio tracks.",
    submissionChannel:
      "Submit all 7 required notice elements to wave.music.app@gmail.com or via Wave Account Support.",
  },
  {
    area: "Trademark Claims (Names, Logos & Impersonation)",
    scope:
      "Protects brand names, artist wordmarks, slogans, symbols, and logos (including Wave Music trademarks) against consumer confusion.",
    submissionChannel:
      "Provide trademark registration/ownership details and exact Wave URLs to wave.music.app@gmail.com.",
  },
  {
    area: "Appeals & Retractions",
    scope:
      "Allows uploaders or creators whose Creator Studio tracks, playlists, or profile assets were removed to submit a counter-notice or review request.",
    submissionChannel:
      "Reply directly to the claim correspondence email with ownership/licensing proof or rightsholder retraction.",
  },
];
