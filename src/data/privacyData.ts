export interface PrivacyTocItem {
  id: string;
  label: string;
  shortLabel: string;
}

export interface PrivacyRichBlock {
  type: "paragraph" | "heading" | "bullets" | "callout";
  title?: string;
  text?: string;
  linkLabel?: string;
  linkHref?: string;
  external?: boolean;
  openCookieModal?: boolean;
  suffix?: string;
  items?: PrivacyBulletItem[];
}

export interface PrivacyBulletItem {
  lead?: string;
  text: string;
  linkLabel?: string;
  linkHref?: string;
  external?: boolean;
  openCookieModal?: boolean;
  suffix?: string;
  subItems?: string[];
}

export interface PrivacyTableCell {
  blocks: PrivacyRichBlock[];
}

export interface PrivacyTableData {
  caption?: string;
  headers: string[];
  columnWidths?: string[];
  rows: PrivacyTableCell[][];
}

export const PRIVACY_EFFECTIVE_DATE = "12 June 2026";

export const PRIVACY_TOC: PrivacyTocItem[] = [
  { id: "about-this-policy", label: "1. About this Policy", shortLabel: "1. About" },
  {
    id: "personal-data-rights",
    label: "2. Your personal data rights and controls",
    shortLabel: "2. Rights & Controls",
  },
  {
    id: "personal-data-collected",
    label: "3. Personal data we collect about you",
    shortLabel: "3. Data Collected",
  },
  {
    id: "purpose-for-using-data",
    label: "4. Our purpose for using your personal data",
    shortLabel: "4. Purposes",
  },
  {
    id: "sharing-personal-data",
    label: "5. Sharing your personal data",
    shortLabel: "5. Sharing Data",
  },
  { id: "data-retention", label: "6. Data retention", shortLabel: "6. Retention" },
  {
    id: "transfer-to-other-countries",
    label: "7. Transfer to other countries",
    shortLabel: "7. Transfers",
  },
  {
    id: "keeping-data-safe",
    label: "8. Keeping your personal data safe",
    shortLabel: "8. Security",
  },
  { id: "children", label: "9. Children", shortLabel: "9. Children" },
  { id: "third-party-links", label: "10. Third-Party Links", shortLabel: "10. Links" },
  {
    id: "changes-to-policy",
    label: "11. Changes to this Policy",
    shortLabel: "11. Changes",
  },
  { id: "how-to-contact-us", label: "12. How to contact us", shortLabel: "12. Contact" },
];

export const RIGHTS_TABLE: PrivacyTableData = {
  caption: "Your data protection rights and how to use them on Wave Music",
  headers: ["It's your right to...", "How?"],
  columnWidths: ["w-[200px] sm:w-[235px]", ""],
  rows: [
    [
      {
        blocks: [
          { type: "heading", text: "Be informed" },
          {
            type: "paragraph",
            text: "Be informed of the personal data we process about you and how we process it.",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "We inform you:" },
          {
            type: "bullets",
            items: [
              { text: "through this Policy" },
              {
                text: "through clear notices provided as you use the Wave Service (such as cookie and language-detection indicators)",
              },
              {
                text: "by answering your specific questions and requests when you ",
                linkLabel: "contact us",
                linkHref: "#how-to-contact-us",
                suffix: ".",
              },
            ],
          },
        ],
      },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Access" },
          {
            type: "paragraph",
            text: "Request access to the personal data we process about you.",
          },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "To request a copy of your personal data from Wave Music, either:",
          },
          {
            type: "bullets",
            items: [
              {
                text: "review your synced playlists, liked tracks, followed artists, and taste profile inside your ",
                linkLabel: "Wave Account",
                linkHref: "__WAVE_ACCOUNT__",
                external: true,
                suffix: " portal, or",
              },
              {
                text: "request a full export by ",
                linkLabel: "contacting us",
                linkHref: "#how-to-contact-us",
                suffix: ".",
              },
            ],
          },
          {
            type: "paragraph",
            text: "When you request an export, you will receive the structured personal data Wave Music holds for your account under applicable privacy laws such as Article 15 of the GDPR.",
          },
        ],
      },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Rectification" },
          {
            type: "paragraph",
            text: "Request that we amend or update your personal data where it is inaccurate or incomplete.",
          },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "You can edit your display name, avatar, language preferences, and followed artists directly under 'Profile' or 'Music Taste & Languages' in Wave Music, or by contacting our Privacy Team.",
          },
        ],
      },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Erasure" },
          {
            type: "paragraph",
            text: "Request that we erase certain of your personal data.",
          },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "For example, you can ask us to erase personal data:",
          },
          {
            type: "bullets",
            items: [
              { text: "that we no longer need for the purpose it was collected for" },
              {
                text: "that we process based on consent, once you withdraw your consent",
              },
              {
                text: "when you make a justified objection (see 'Object' below).",
              },
            ],
          },
          {
            type: "paragraph",
            text: "There are situations where Wave Music may be unable to immediately delete specific records, for example when:",
          },
          {
            type: "bullets",
            items: [
              { text: "it is still necessary to process the data for core service delivery or security" },
              {
                text: "Wave Music's interest in protecting streams against abuse or fraud overrides deletion",
              },
              { text: "we have a legal obligation to retain certain logs, or" },
              { text: "we need the data to establish, exercise, or defend legal claims." },
            ],
          },
          {
            type: "paragraph",
            text: "Ways you can erase data right away on Wave Music:",
          },
          {
            type: "bullets",
            items: [
              {
                text: "remove tracks from playlists, unlike songs, or unfollow artists directly from your Library",
              },
              {
                text: "clear browser-local playback and taste caches using your browser settings or ",
                openCookieModal: true,
                linkLabel: "Privacy & Cookie Controls",
                suffix: ", or",
              },
              {
                text: "request full account erasure by ",
                linkLabel: "contacting us",
                linkHref: "#how-to-contact-us",
                suffix: ".",
              },
            ],
          },
        ],
      },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Restriction" },
          {
            type: "paragraph",
            text: "Request that we stop processing all or some of your personal data.",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "You can request temporary or permanent restriction if:" },
          {
            type: "bullets",
            items: [
              { text: "your personal data is inaccurate" },
              { text: "our processing is unlawful" },
              { text: "we no longer need your information for a specific purpose, or" },
              { text: "you object to our processing while we assess your request." },
            ],
          },
        ],
      },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Object" },
          {
            type: "paragraph",
            text: "Object to us processing your personal data.",
          },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "You can object where Wave Music processes your personal data on the legal basis of legitimate interests or for optional recommendation profiling. Use ",
            openCookieModal: true,
            linkLabel: "Privacy & Cookie Controls",
            suffix: " or email wave.music.app@gmail.com.",
          },
        ],
      },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Data portability" },
          {
            type: "paragraph",
            text: "Request a copy of your personal data in electronic format and transmit it for use in another service.",
          },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "You can request a machine-readable JSON copy of your playlists, liked tracks, and profile data where we process data based on consent or performance of a contract.",
          },
        ],
      },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Not be subject to automated decision making" },
          {
            type: "paragraph",
            text: "Not be subject to a decision based solely on automated processing with legal or similarly significant effects.",
          },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Wave Music's recommendation engines (Wave Taste Engine, Daily Mixes, and Emilia AI) only curate music suggestions and never make legal or similarly significant decisions about you.",
          },
        ],
      },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Withdrawal of consent" },
          {
            type: "paragraph",
            text: "Withdraw your consent to us collecting or using your personal data where consent is our legal basis.",
          },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Adjust optional telemetry and tailored discovery preferences anytime in ",
            openCookieModal: true,
            linkLabel: "Privacy & Cookie Controls",
            suffix: " or contact our Privacy Team.",
          },
        ],
      },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Lodge a complaint" },
          {
            type: "paragraph",
            text: "Contact your local data protection authority about any privacy questions or concerns.",
          },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "You may contact your national or regional data protection supervisory authority (such as the Swedish Authority for Privacy Protection — IMY, EU supervisory authorities, or applicable Indian/local authorities) at any time.",
          },
        ],
      },
    ],
  ],
};

export const SIGNUP_DATA_TABLE: PrivacyTableData = {
  caption: "Collected when you sign up for the Wave Service or update your account",
  headers: ["Category", "Description"],
  columnWidths: ["w-[200px] sm:w-[235px]", ""],
  rows: [
    [
      { blocks: [{ type: "heading", text: "User Data" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Personal data that we need to create your Wave Music account and enable you to sync your library across devices. Depending on how you sign in (such as Google OAuth) and your preferences, this may include:",
          },
          {
            type: "bullets",
            items: [
              { text: "display name and Wave user identifier" },
              { text: "email address" },
              { text: "profile photo (including Cloudinary-hosted custom avatars)" },
              { text: "preferred music languages, moods, and onboarding artist selections" },
              { text: "general country or region (for regional music discovery defaults)" },
              { text: "date of birth / age confirmation or street address (only where needed for legal eligibility or notices)" },
            ],
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "heading", text: "Street Address Data" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Wave Music is 100% free and does not collect billing addresses for standard listening. Where requested for Creator verification, legal notices, or optional support requests, address details are used strictly for eligibility, legal compliance, or correspondence.",
          },
        ],
      },
    ],
  ],
};

export const USAGE_DATA_TABLE: PrivacyTableData = {
  caption: "Collected through your use of the Wave Service",
  headers: ["Categories", "Description"],
  columnWidths: ["w-[200px] sm:w-[235px]", ""],
  rows: [
    [
      { blocks: [{ type: "heading", text: "Usage Data" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Personal data collected and processed about you when accessing or using Wave Music:",
          },
          {
            type: "heading",
            text: "Information about how you use Wave Music",
          },
          {
            type: "bullets",
            items: [
              {
                text: "actions on Wave Music (with timestamps), including search queries, streaming history, Heavy Rotation tallies, custom playlists, liked songs, followed artists, and browsing history",
              },
              { text: "prompts and queries submitted to AI-powered discovery features (such as Emilia AI) and synced lyrics requests" },
              { text: "language-detection signals (recent track languages and artist affinities) used to build Daily Mixes and home shelves" },
              { text: "content you upload or publish to Wave Creator Studio (track titles, artwork, audio files, and descriptions)" },
            ],
          },
          {
            type: "heading",
            text: "Your technical data",
          },
          {
            type: "bullets",
            items: [
              {
                text: "URL information, browser localStorage / IndexedDB state, cookie preferences, and IP addresses",
              },
              {
                text: "device and network information: browser type, operating system, audio quality tier, language setting, connection health, and stream startup latency",
              },
              {
                text: "encrypted JWT and stream-token metadata required for range 206 audio delivery and anti-scraping protection",
              },
            ],
          },
          {
            type: "heading",
            text: "Your general (non-precise) location",
          },
          {
            type: "paragraph",
            text: "Your general location (country or region) derived from your IP address or browser locale. We use this to set initial regional music charts and default languages (for example, Hindi/English/Urdu mixes vs. global English charts).",
          },
          {
            type: "heading",
            text: "Your device sensor data",
          },
          {
            type: "paragraph",
            text: "Orientation or viewport metrics only where required to adapt desktop, tablet, or mobile player controls.",
          },
        ],
      },
    ],
  ],
};

export const ADDITIONAL_DATA_TABLE: PrivacyTableData = {
  caption: "Additional data you may choose to give us",
  headers: ["Categories", "Description"],
  columnWidths: ["w-[200px] sm:w-[235px]", ""],
  rows: [
    [
      { blocks: [{ type: "heading", text: "Voice & AI Prompt Data" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "If voice search or AI music assistant features are used on Wave Music, we process the audio or text prompts you submit strictly to return relevant tracks and playlists.",
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "heading", text: "Creator Studio & Message Data" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "If you publish music through Wave Creator Studio or use community/messaging features where available, we process the track files, artwork, titles, or messages you choose to submit.",
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "heading", text: "Age Check Data" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "If a feature requires age assurance or parental consent, any verification signal is used solely to confirm eligibility and deleted promptly after verification.",
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "heading", text: "Payment and Purchase Data" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Wave Music is 100% free and does not require credit card or subscription payments. If optional paid Creator or partner offerings are ever introduced, only minimal payment-provider transaction references (never your full card number) would be processed.",
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "heading", text: "Precise Location Data" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Wave Music only accesses precise location if you explicitly grant browser/device permission for location-specific features.",
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "heading", text: "Survey, Research & Support Data" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Feedback, bug reports, email correspondence (such as to wave.music.app@gmail.com), and survey responses you voluntarily share with our support team.",
          },
        ],
      },
    ],
  ],
};

export const THIRD_PARTY_SOURCES_TABLE: PrivacyTableData = {
  caption: "Third party sources that we receive your data from",
  headers: ["Categories of third parties", "Description", "Data categories"],
  columnWidths: ["w-[180px] sm:w-[210px]", "", "w-[130px] sm:w-[160px]"],
  rows: [
    [
      { blocks: [{ type: "heading", text: "Authentication partners" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "When you sign in to Wave Music using Google Sign-In, Google sends your name, email address, Google ID, and profile picture so we can create and sync your Wave Account.",
          },
        ],
      },
      { blocks: [{ type: "paragraph", text: "User Data" }] },
    ],
    [
      {
        blocks: [
          { type: "heading", text: "Third-party applications, services and devices" },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "If you connect Wave Music to external devices or services (audio speakers, Bluetooth devices, car audio, or linked accounts), we process technical integration metadata required for playback.",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
        ],
      },
    ],
    [
      { blocks: [{ type: "heading", text: "Technical & IP geolocation partners" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Technical partners map IP addresses to non-precise country/region signals (for regional language defaults) and help protect Wave Music against automated abuse.",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
        ],
      },
    ],
    [
      { blocks: [{ type: "heading", text: "Catalog, CDN & cloud storage partners" }] },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Public music metadata bridges, Cloudinary media storage, and MongoDB Atlas cloud infrastructure enable track resolution, lyrics loading, avatar hosting, and cross-device library sync.",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
        ],
      },
    ],
  ],
};

export const PURPOSE_TABLE: PrivacyTableData = {
  caption: "Purposes and legal bases for processing personal data",
  headers: [
    "Purpose for processing your data",
    "Legal basis that permits the purpose",
    "Categories of personal data used for the purpose",
  ],
  columnWidths: ["", "w-[175px] sm:w-[210px]", "w-[155px] sm:w-[190px]"],
  rows: [
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "To provide the Wave Music Service in accordance with our Terms of Use — setting up your account, syncing playlists/liked songs/followed artists, delivering streams, and building personalized Daily Mixes.",
          },
        ],
      },
      { blocks: [{ type: "paragraph", text: "Performance of a Contract" }] },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
        ],
      },
    ],
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "To provide additional features such as sharing song/playlist links, Creator Studio publishing, and responsive customer support.",
          },
        ],
      },
      {
        blocks: [
          { type: "heading", text: "Legitimate Interest" },
          {
            type: "paragraph",
            text: "Keeping Wave Music functional, seamless, and responsive for listeners and creators.",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
          { type: "paragraph", text: "Customer Service Data" },
        ],
      },
    ],
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "To provide optional voluntary features and personalized taste discovery where consent is requested (for example, tailored Daily Mixes, language switching, or telemetry).",
          },
        ],
      },
      { blocks: [{ type: "paragraph", text: "Consent" }] },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
          { type: "paragraph", text: "Survey & Research Data" },
        ],
      },
    ],
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "To diagnose, troubleshoot, and fix audio playback errors, buffering issues, or UI bugs across browsers and devices.",
          },
        ],
      },
      { blocks: [{ type: "paragraph", text: "Performance of a Contract" }] },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
          { type: "paragraph", text: "Customer Service Data" },
        ],
      },
    ],
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "To evaluate and develop new features and machine-learning recommendation models (such as Wave Taste Engine, Heavy Rotation ranking, and Emilia AI discovery) and enforce our User Guidelines.",
          },
        ],
      },
      {
        blocks: [
          { type: "heading", text: "Legitimate Interest" },
          {
            type: "paragraph",
            text: "Developing and improving audio discovery quality and platform safety for all users.",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
          { type: "paragraph", text: "Voice & AI Prompt Data" },
          { type: "paragraph", text: "Customer Service Data" },
        ],
      },
    ],
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "For service updates or promotional communications where you have given consent. Note: Wave Music does not run third-party behavioral ad networks.",
          },
        ],
      },
      { blocks: [{ type: "paragraph", text: "Consent" }] },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
        ],
      },
    ],
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "To comply with applicable legal obligations (regional laws, age assurance rules, or valid copyright/regulatory notices).",
          },
        ],
      },
      { blocks: [{ type: "paragraph", text: "Compliance with legal obligations" }] },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
          { type: "paragraph", text: "Customer Service Data" },
        ],
      },
    ],
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "To detect and act on copyright notices, inappropriate uploads, scraping bots, or violations of our Terms of Use and User Guidelines.",
          },
        ],
      },
      {
        blocks: [
          { type: "heading", text: "Legitimate Interest" },
          {
            type: "paragraph",
            text: "Protecting intellectual property, platform integrity, and user safety.",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
          { type: "paragraph", text: "Customer Service Data" },
        ],
      },
    ],
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "To establish, exercise, or defend legal claims.",
          },
        ],
      },
      { blocks: [{ type: "paragraph", text: "Legitimate Interest" }] },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
          { type: "paragraph", text: "Customer Service Data" },
        ],
      },
    ],
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "To keep Wave Music secure and prevent fraud, unauthorized stream scraping, and automated bot abuse.",
          },
        ],
      },
      {
        blocks: [
          { type: "heading", text: "Legitimate Interest" },
          {
            type: "paragraph",
            text: "Protecting Wave Music infrastructure, AES stream-token security, and user accounts.",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
          { type: "paragraph", text: "Customer Service Data" },
        ],
      },
    ],
  ],
};

export const USER_SHARED_DATA_TABLE: PrivacyTableData = {
  caption: "Personal data you may choose to share",
  headers: ["Categories of recipients", "Categories of data you can choose to share", "Reason for sharing"],
  columnWidths: ["w-[180px] sm:w-[205px]", "w-[155px] sm:w-[180px]", ""],
  rows: [
    [
      {
        blocks: [
          {
            type: "paragraph",
            text: "Third party applications, services and devices you connect to Wave Music",
          },
        ],
      },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "To enable audio playback on speakers, mobile browsers, desktop PWAs, Bluetooth devices, or linked external platforms.",
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "paragraph", text: "Other Wave Music users & Public Listeners" }] },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Public Playlists & Creator Uploads" },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "When you mark a playlist as Public or release a track via Creator Studio, your display name, avatar, and playlist/track metadata are visible to listeners.",
          },
        ],
      },
    ],
  ],
};

export const SERVICE_SHARED_DATA_TABLE: PrivacyTableData = {
  caption: "Information Wave Music may share with infrastructure and legal recipients",
  headers: ["Categories of recipients", "Categories of data", "Reason for sharing"],
  columnWidths: ["w-[180px] sm:w-[205px]", "w-[155px] sm:w-[180px]", ""],
  rows: [
    [
      { blocks: [{ type: "paragraph", text: "Cloud, Hosting & Media Service Providers" }] },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
          { type: "paragraph", text: "Creator Studio Uploads" },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Technical infrastructure partners (including MongoDB Atlas for cloud profile sync, Cloudinary for avatar/media CDN, and audio metadata bridges) process only what is needed to operate Wave Music securely.",
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "paragraph", text: "Academic & Product Research (Pseudonymised)" }] },
      {
        blocks: [
          { type: "paragraph", text: "Usage Data (Pseudonymised)" },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "Aggregate or coded statistical analysis to evaluate audio streaming quality and recommendation accuracy without exposing your identity.",
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "paragraph", text: "Acquirers or Successors of our Service" }] },
      {
        blocks: [
          { type: "paragraph", text: "User Data" },
          { type: "paragraph", text: "Usage Data" },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "If Wave Music is ever merged, reorganized, or transferred, relevant user data may transfer under strict continuity protections.",
          },
        ],
      },
    ],
    [
      { blocks: [{ type: "paragraph", text: "Courts, Law Enforcement & Authorities" }] },
      {
        blocks: [
          { type: "paragraph", text: "Relevant Account or Technical Logs" },
        ],
      },
      {
        blocks: [
          {
            type: "paragraph",
            text: "When required in good faith to comply with applicable law, valid legal process (court order/subpoena), or protect safety.",
          },
        ],
      },
    ],
  ],
};
