export interface CookieTocItem {
  id: string;
  label: string;
}

export interface CookieTableRow {
  type: string;
  paragraphs: string[];
}

export interface CookieCategorySetting {
  key: "strictlyNecessary" | "performance" | "functional" | "tailored";
  title: string;
  badge: string;
  locked?: boolean;
  description: string;
  storageKeys: string[];
}

export const COOKIE_EFFECTIVE_DATE = "25 February 2026";

export const COOKIE_TOC: CookieTocItem[] = [
  { id: "_j93k381jel3d", label: "1. What are cookies?" },
  { id: "_edgzkrt20tr6", label: "2. How do we use cookies?" },
  {
    id: "_31oav0935wnb",
    label: "3. Options for managing cookies and interest-based preferences",
  },
  { id: "_7lswhjqyujx", label: "4. Updates to this Policy" },
  { id: "_7o54293vktg7", label: "5. How to contact us" },
];

export const COOKIE_TABLE_ROWS: CookieTableRow[] = [
  {
    type: "Strictly Necessary Cookies",
    paragraphs: [
      "These cookies are essential in order to enable you to use the features of our Services, such as technically delivering content, setting your privacy preferences, logging in, or filling in forms. Without these cookies, our Services cannot be provided so you cannot decline them.",
    ],
  },
  {
    type: "Performance Cookies",
    paragraphs: [
      "These cookies collect information about how visitors use our Services. For example, these cookies allow us to count visits to our website and to understand how visitors found the website.",
      "Web analytics that use cookies to gather data to enhance the performance of a website fall into this category. For example, they may be used for testing designs and ensuring a consistent look and feel is maintained for the user. We may also obtain information from our release notices or other communications we send to you, including whether you opened or interacted with an update. This information tells us about our updates' effectiveness and helps us ensure that we're delivering information that you find interesting.",
      "This category does not include cookies used for behavioural/interest-based targeted advertising networks.",
    ],
  },
  {
    type: "Functional",
    paragraphs: [
      "These cookies allow our Services to remember choices you make such as your user name, language or audio quality preferences and provide enhanced, more personal features and content. For example, these cookies can be used to remember changes you have made to parts of web pages that you can customise.",
      "These cookies remember choices you make to improve your experience. If you do not allow these cookies then some of the choices you have made on previous visits to our Services will not be saved.",
    ],
  },
  {
    type: "Tailored & Recommendation Storage",
    paragraphs: [
      "These storage preferences help understand your listening habits in order to make song mixes, language feeds, and discovery shelves more relevant to your tastes. These preferences may log which artists or genres you listen to on Wave Music so we can shape better personalised mixes and new release highlights. If you do not allow these optional preferences, your home discovery rows will remain generic rather than tailored to your listening taste.",
    ],
  },
];

export const COOKIE_PREFERENCE_SETTINGS: CookieCategorySetting[] = [
  {
    key: "strictlyNecessary",
    title: "Strictly Necessary Cookies",
    badge: "Always Active",
    locked: true,
    description:
      "Required for core audio stream delivery, login session continuity, queue persistence, and saving your privacy preferences.",
    storageKeys: ["wave_auth_user", "wave_logged_in", "wave_cookie_prefs"],
  },
  {
    key: "performance",
    title: "Performance Cookies",
    badge: "Optional",
    description:
      "Helps measure stream startup reliability, buffer recovery health, and page rendering performance across desktop and mobile.",
    storageKeys: ["wave_perf_telemetry", "wave_sw_cache_ver"],
  },
  {
    key: "functional",
    title: "Functional Preferences",
    badge: "Optional",
    description:
      "Remembers your volume level, audio quality tier, language preferences, and sidebar layout between visits.",
    storageKeys: ["wave_user_name", "wave_volume", "wave_audio_quality"],
  },
  {
    key: "tailored",
    title: "Tailored Listening & Discovery",
    badge: "Optional",
    description:
      "Shapes your Daily Mixes, Korean/regional language balance, and Up Next suggestions based on tracks you enjoy.",
    storageKeys: ["wave_taste_profile", "wave_recent_songs"],
  },
];

export const COOKIE_PARTNERS = [
  {
    partner: "Wave Core Audio CDN",
    category: "Strictly Necessary",
    purpose: "Encrypted range-streaming tokens and uninterrupted HLS/MP3 delivery.",
  },
  {
    partner: "JioSaavn Metadata & Stream Bridge",
    category: "Strictly Necessary",
    purpose: "Track resolution, album art loading, and synced lyrics retrieval.",
  },
  {
    partner: "Wave Browser Cache / IndexedDB",
    category: "Functional",
    purpose: "Offline asset caching, local playlists, volume, and queue resume state.",
  },
  {
    partner: "Wave Taste Engine",
    category: "Tailored Discovery",
    purpose: "On-device and account-synced language & genre personalisation.",
  },
];
