export interface HowItWorksTocItem {
  id: string;
  label: string;
  shortLabel: string;
}

export interface HowItWorksTable {
  caption: string;
  headers: string[];
  columnWidths?: string[];
  rows: string[][];
}

export interface HowItWorksSectionSpec {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: { lead?: string; text: string }[];
  callout?: {
    title: string;
    body: string;
  };
  table?: HowItWorksTable;
  docsCta?: {
    label: string;
    href: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
}

export const HOW_IT_WORKS_UPDATED = "12 June 2026";

export const HOW_IT_WORKS_TOC: HowItWorksTocItem[] = [
  {
    id: "platform-overview",
    label: "1. End-to-End Platform Overview",
    shortLabel: "1. Platform Overview",
  },
  {
    id: "streaming-pipeline",
    label: "2. 4-Step Audio Streaming Pipeline",
    shortLabel: "2. Streaming Pipeline",
  },
  {
    id: "ml-recommendation-engine",
    label: "3. WaveMusicML Recommendation Engine",
    shortLabel: "3. ML Engine",
  },
  {
    id: "language-and-heavy-rotation",
    label: "4. 3-Layer Language Detection & Heavy Rotation",
    shortLabel: "4. Language & Taste",
  },
  {
    id: "sync-and-storage",
    label: "5. Local-First Speed, Cloud Sync & Creator Studio",
    shortLabel: "5. Sync & Storage",
  },
  {
    id: "security-and-privacy",
    label: "6. Security, Ad-Free Promise & Controls",
    shortLabel: "6. Security & Privacy",
  },
];

export const HOW_IT_WORKS_SECTIONS: HowItWorksSectionSpec[] = [
  {
    id: "platform-overview",
    heading: "1. End-to-End Platform Overview",
    paragraphs: [
      "Wave Music runs as four specialised services working together so playback stays fast, recommendations feel personal, and no third-party ad trackers interfere with your music.",
      "When you open the Web Player, lightweight browser state renders your interface immediately while background services resolve streams, calculate taste signals, and sync playlists only when signed in.",
    ],
    table: {
      caption: "Wave Music four-service architecture summary",
      headers: ["Service", "Technology", "Primary Role for Listeners"],
      columnWidths: ["w-[24%]", "w-[26%]", "w-[50%]"],
      rows: [
        [
          "Web Player",
          "React 19 + Vite + Zustand",
          "Instant UI rendering, audio playback, Dynamic Island controls, synced LRC lyrics, and offline-capable browser library.",
        ],
        [
          "API & Stream Gateway",
          "Node.js + Express",
          "Resolves search queries, decrypts upstream media links safely, issues signed stream tokens, and manages Google OAuth + cloud sync.",
        ],
        [
          "AI & ML Microservice",
          "Python + FastAPI + FAISS",
          "Generates semantic song recommendations, user preference scores (SVD), and cross-language discovery rankings.",
        ],
        [
          "Info & Legal Portal",
          "Next.js 16 (App Router)",
          "Hosts About Wave, How It Works, Engineering Docs, Privacy Policy, Terms of Use, IP Policy, and Cookie Controls.",
        ],
      ],
    },
    docsCta: {
      label: "Read Docs: System Architecture",
      href: "/docs/architecture",
      secondaryLabel: "View Full Workspace Docs",
      secondaryHref: "/docs",
    },
  },
  {
    id: "streaming-pipeline",
    heading: "2. 4-Step Audio Streaming Pipeline",
    paragraphs: [
      "Every time you search for a song or press Play, Wave Music runs a coordinated four-stage pipeline engineered to start playback cleanly without buffering stalls or raw third-party ad breaks:",
    ],
    table: {
      caption: "Four-step streaming pipeline from query to playback",
      headers: ["Stage", "What Happens", "Key Wave Modules"],
      columnWidths: ["w-[18%]", "w-[50%]", "w-[32%]"],
      rows: [
        [
          "Step 1: Search & Priority",
          "Your search input is cleaned, expanded across Hinglish/English/regional spellings, and prioritised ahead of low-priority UI artwork requests.",
          "searchSanitizer, crossLanguageSearchService, priorityEngine",
        ],
        [
          "Step 2: Secure Stream Token",
          "The Node.js gateway resolves available audio URLs server-side, decodes encrypted catalog payloads, and returns a scoped streaming reference.",
          "jiosaavnService, des.js, tokenService, streamRoutes",
        ],
        [
          "Step 3: Dual Audio & ABR",
          "Audio attaches via HLS or progressive playback. Network speed checks automatically adjust between 320 / 160 / 96 kbps while preloading the next track.",
          "dualAudioEngine, adaptiveAudioEngine, hls.js, abrPolicy",
        ],
        [
          "Step 4: Lyrics, Color & Sync",
          "Timestamped LRC lyrics align to audio timestamps, dominant cover colours tint the player canvas, and completion signals update your taste profile.",
          "lyricsEngine, waveColorEngine, recentPlaysService",
        ],
      ],
    },
    callout: {
      title: "Why Dual Audio Matters",
      body: "Running two alternating audio nodes lets Wave prepare the upcoming queue track before the current track finishes, enabling smoother transitions and resilient playback across mobile networks.",
    },
    docsCta: {
      label: "Read Docs: Audio & Frontend Engines",
      href: "/docs/frontend#audio-engines",
      secondaryLabel: "Inspect Playback Request Flow",
      secondaryHref: "/docs/architecture#playback-flow",
    },
  },
  {
    id: "ml-recommendation-engine",
    heading: "3. WaveMusicML Recommendation Engine",
    paragraphs: [
      "Unlike static playlists that never adapt, Wave Music connects its Node.js backend (`mlBridgeService`) to a multi-model Python FastAPI engine (`AI-wave-server`) coordinated by a Parent Orchestrator.",
      "Whenever a listener builds a queue, opens Home recommendations, or refreshes a Radio station, three distinct candidate models run together and pass through deterministic safety & language filters before reaching your screen.",
    ],
    table: {
      caption: "WaveMusicML multi-model recommendation components",
      headers: ["ML Component", "Method / Model", "How It Helps Recommendations"],
      columnWidths: ["w-[26%]", "w-[30%]", "w-[44%]"],
      rows: [
        [
          "Parent Orchestrator",
          "Intent Router + Score Blender",
          "Balances freshness vs familiarity based on whether you are exploring, repeating favourites, or building a continuous queue.",
        ],
        [
          "Similarity Model",
          "SentenceTransformer + FAISS Index",
          "Embeds song metadata into 384-dimensional vectors to find semantically similar tracks in milliseconds, even for newly added songs.",
        ],
        [
          "User Preference Model",
          "Truncated SVD Collaborative Filtering",
          "Learns latent taste affinities from repeat plays, completions, likes, and artist follows to surface tailored Daily Mixes.",
        ],
        [
          "Hard Filter Layer",
          "ContentType & CulturalDomain Rules",
          "Deterministically prevents mismatched content types (such as keeping devotional/Naat, Hindi, English, and Punjabi queues cleanly separated).",
        ],
      ],
    },
    docsCta: {
      label: "Read Docs: Backend & AI Services",
      href: "/docs/backend",
      secondaryLabel: "See Python AI Stack",
      secondaryHref: "/docs/technologies#python-libraries",
    },
  },
  {
    id: "language-and-heavy-rotation",
    heading: "4. 3-Layer Language Detection & Heavy Rotation",
    paragraphs: [
      "Listeners often switch moods — playing English pop in the morning and Hindi or Punjabi tracks at night — without wanting their entire library overwritten after a single song.",
      "Wave Music solves this with a 3-Layer Language Detection system separated into Active Language (what you are listening to right now) and Primary Language (your long-term preference), guarded by stability hysteresis so Home shelves transition smoothly instead of flickering.",
    ],
    table: {
      caption: "Three-layer language detection priority",
      headers: ["Detection Layer", "Signal Source", "Effect on Home Page Rows"],
      columnWidths: ["w-[24%]", "w-[34%]", "w-[42%]"],
      rows: [
        [
          "Layer 1: Live Listening",
          "Recent songs played + hysteresis score inside waveTasteEngine",
          "Updates Active Language for Top Charts, Fresh Hits, Top Genres & Moods, Best of 90s, Albums, and Artist Stations.",
        ],
        [
          "Layer 2: Profile Selection",
          "Preferred languages chosen during onboarding (TasteSetupPage)",
          "Provides immediate personalisation when a new user first signs in before play history builds up.",
        ],
        [
          "Layer 3: Region & Default",
          "IP region hint + bilingual Hindi/English baseline",
          "Ensures guest visitors get rich, relevant shelves immediately without needing an account first.",
        ],
      ],
    },
    bullets: [
      {
        lead: "Smart Heavy Rotation Scoring:",
        text: "Your Heavy Rotation row does not blindly count clicks. It weighs full track completions, repeat listens, liked tracks, and recency while down-ranking quick skips so accidental taps never clutter your top favourites.",
      },
    ],
    docsCta: {
      label: "Read Docs: Taste & Language Flow",
      href: "/docs/architecture#taste-flow",
    },
  },
  {
    id: "sync-and-storage",
    heading: "5. Local-First Speed, Cloud Sync & Creator Studio",
    paragraphs: [
      "Wave Music works right away for guests and scales smoothly into cross-device cloud sync when you choose to sign in with Google.",
    ],
    table: {
      caption: "Comparison of Guest local storage, Cloud Sync, and Creator Studio",
      headers: ["Mode / Feature", "Where Data Lives", "Behaviour"],
      columnWidths: ["w-[24%]", "w-[30%]", "w-[46%]"],
      rows: [
        [
          "Guest Mode (Instant)",
          "Browser localStorage & IndexedDB",
          "Saves player volume, queue, recents, and taste weights locally with zero login barrier.",
        ],
        [
          "Signed-In Sync",
          "MongoDB Atlas (User, Playlist, PlaybackSession, UserTasteProfile)",
          "userMergeService merges guest likes, followed artists, and taste history cleanly into your account so any device resumes where you left off.",
        ],
        [
          "Creator Studio",
          "Multer + Cloudinary CDN + wave_songs_catalog",
          "Creators upload original audio tracks and artwork cleanly, mirrored into cloud catalog sync for instant streaming.",
        ],
      ],
    },
    docsCta: {
      label: "Read Docs: Database & Storage Models",
      href: "/docs/database",
      secondaryLabel: "Explore Zustand State Stores",
      secondaryHref: "/docs/frontend#zustand-stores",
    },
  },
  {
    id: "security-and-privacy",
    heading: "6. Security, Ad-Free Promise & Controls",
    paragraphs: [
      "Wave Music keeps audio streaming 100% free and ad-free without embedding third-party behavioural advertising networks such as Google AdSense or Meta Pixel.",
      "Session identities use verified Google OAuth tokens paired with signed JWTs, upstream catalog URLs stay masked behind server stream tokens, and you remain in control of your local preferences and Privacy Controls at all times.",
    ],
    docsCta: {
      label: "Read Docs: Full Tech Stack & Security Libraries",
      href: "/docs/technologies",
    },
  },
];
