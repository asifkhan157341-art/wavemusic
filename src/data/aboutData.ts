export interface AboutSubLink {
  label: string;
  href: string;
  tag?: string;
}

export interface AboutSidebarTopic {
  id: string;
  title: string;
  href: string;
  items: AboutSubLink[];
}

export interface ExploreColumn {
  heading: string;
  items: { label: string; href: string; external?: boolean }[];
}

export interface AboutTableSpec {
  id?: string;
  title: string;
  subtitle?: string;
  headers: string[];
  columnWidths?: string[];
  rows: string[][];
}

export interface AboutSectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: { lead?: string; text: string }[];
  table?: AboutTableSpec;
  codeBlock?: {
    caption: string;
    content: string;
  };
  callout?: {
    title: string;
    body: string;
  };
}

export interface AboutPageSpec {
  slug: string;
  navTopicId: string;
  title: string;
  eyebrow: string;
  updatedAt: string;
  intro: string;
  sections: AboutSectionBlock[];
  isTeamPlaceholder?: boolean;
}

export const ABOUT_SIDEBAR_TOPICS: AboutSidebarTopic[] = [
  {
    id: "overview",
    title: "Wave Docs Overview",
    href: "/docs",
    items: [
      { label: "Wave Philosophy", href: "/docs#philosophy" },
      { label: "Ecosystem Overview", href: "/docs#ecosystem" },
      { label: "Core Capabilities", href: "/docs#capabilities" },
      { label: "Team & Members (Slot)", href: "/docs#team-preview" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Modules",
    href: "/docs/frontend",
    items: [
      { label: "Pages & App Views", href: "/docs/frontend#pages-routing" },
      { label: "Zustand State Stores", href: "/docs/frontend#zustand-stores" },
      { label: "Audio & ABR Engines", href: "/docs/frontend#audio-engines" },
      { label: "Taste, Lyrics & Color", href: "/docs/frontend#discovery-engines" },
      { label: "UI Component Groups", href: "/docs/frontend#ui-components" },
    ],
  },
  {
    id: "backend",
    title: "Backend & AI Services",
    href: "/docs/backend",
    items: [
      { label: "Express API Routes", href: "/docs/backend#api-routes" },
      { label: "Node.js Service Layer", href: "/docs/backend#backend-services" },
      { label: "FastAPI AI / ML Server", href: "/docs/backend#ai-server" },
    ],
  },
  {
    id: "technologies",
    title: "Technologies & Libraries",
    href: "/docs/technologies",
    items: [
      { label: "UI & Styling Stack", href: "/docs/technologies#ui-libraries" },
      { label: "Backend & Auth Stack", href: "/docs/technologies#backend-libraries" },
      { label: "Info & Legal Portal Stack", href: "/docs/technologies#info-stack" },
      { label: "Python AI Libraries", href: "/docs/technologies#python-libraries" },
    ],
  },
  {
    id: "database",
    title: "Database & Storage",
    href: "/docs/database",
    items: [
      { label: "MongoDB Mongoose Models", href: "/docs/database#mongodb-models" },
      { label: "Browser Local-First Storage", href: "/docs/database#local-storage" },
      { label: "Cloudinary & Media Tokens", href: "/docs/database#cloudinary-storage" },
    ],
  },
  {
    id: "architecture",
    title: "System Structure & Flow",
    href: "/docs/architecture",
    items: [
      { label: "Project Directory Structure", href: "/docs/architecture#folder-structure" },
      { label: "Streaming & Token Pipeline", href: "/docs/architecture#playback-flow" },
      { label: "Taste & Language Flow", href: "/docs/architecture#taste-flow" },
    ],
  },
  {
    id: "team",
    title: "Team & Team Members",
    href: "/docs/team",
    items: [
      { label: "Our Team (Coming Soon)", href: "/docs/team#our-team" },
      { label: "Team Members (Coming Soon)", href: "/docs/team#team-members" },
    ],
  },
  {
    id: "legal",
    title: "Legal & Support",
    href: "/legal/privacy-policy",
    items: [
      { label: "Terms of Use", href: "/legal/end-user-agreement" },
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Cookies Policy", href: "/legal/cookies-policy" },
      { label: "Intellectual Property Policy", href: "/legal/intellectual-property-policy" },
      { label: "User Guidelines", href: "/legal/user-guidelines" },
    ],
  },
];

export const NAVBAR_EXPLORE_QUICK_LINKS: { label: string; href: string }[] = [
  { label: "About Wave", href: "/about" },
  { label: "How Wave Works", href: "/how-it-works" },
  { label: "Wave Engineering Docs", href: "/docs" },
  { label: "Tech Stack & Libraries", href: "/docs/technologies" },
];

export const NAVBAR_EXPLORE_COLUMNS: ExploreColumn[] = [
  {
    heading: "ABOUT WAVE",
    items: [
      { label: "About Wave", href: "/about" },
      { label: "JioSaavn Audio Engine", href: "/jiosaavn-audio" },
      { label: "Artists Showcase Rows", href: "/about#artists-showcase" },
      { label: "Zero-G Floating Cards", href: "/about#zero-g-field" },
      { label: "Play with Artists Arena", href: "/about#artist-playground" },
      { label: "Our Team & Members", href: "/about#team" },
    ],
  },
  {
    heading: "WAVE DOCS",
    items: [
      { label: "How Wave Works", href: "/how-it-works" },
      { label: "Docs Overview", href: "/docs" },
      { label: "Frontend Web Player", href: "/docs/frontend" },
      { label: "Backend & AI Services", href: "/docs/backend" },
      { label: "Database & Storage", href: "/docs/database" },
    ],
  },
  {
    heading: "STACK & ARCHITECTURE",
    items: [
      { label: "UI & Client Libraries", href: "/docs/technologies#ui-libraries" },
      { label: "Node & Express Libraries", href: "/docs/technologies#backend-libraries" },
      { label: "Monorepo Structure", href: "/docs/architecture#folder-structure" },
      { label: "Playback & Taste Flow", href: "/docs/architecture#playback-flow" },
    ],
  },
  {
    heading: "LEGAL & SUPPORT",
    items: [
      { label: "Privacy Policy", href: "/legal/privacy-policy" },
      { label: "Terms of Use", href: "/legal/end-user-agreement" },
      { label: "IP & Copyright Policy", href: "/legal/intellectual-property-policy" },
      { label: "Wave Cookie Policy", href: "/legal/cookies-policy" },
    ],
  },
];

export const ABOUT_PAGES_MAP: Record<string, AboutPageSpec> = {
  overview: {
    slug: "overview",
    navTopicId: "overview",
    title: "About Wave Music",
    eyebrow: "WAVE DOCUMENTATION & PLATFORM OVERVIEW",
    updatedAt: "Updated 12 June 2026",
    intro:
      "Wave Music is an ad-free, high-fidelity music streaming ecosystem uniting a React 19 Web Player, a modular Node.js/Express streaming & account backend, MongoDB cloud sync, Python FastAPI AI intelligence, and this Next.js Information & Legal Portal.",
    isTeamPlaceholder: true,
    sections: [
      {
        id: "philosophy",
        heading: "1. The Wave Philosophy",
        paragraphs: [
          "Modern streaming apps often lock basic audio fidelity, playlists, and lyrics behind heavy subscriptions or interrupt listening with third-party ad networks. Wave Music is engineered around a single goal: zero ads, fast sub-second playback startup, privacy-first personalisation, and responsive desktop-grade design inside any browser.",
          "Instead of relying on external surveillance trackers, Wave Music learns your musical taste directly inside the Wave Taste Engine and 3-Layer Language Detection Engine — delivering adaptive Home shelves, Heavy Rotation mixes, synced karaoke lyrics, and Creator Studio uploads.",
        ],
        callout: {
          title: "100% Free & Ad-Free Architecture",
          body: "No Google AdSense, Meta Pixel, or third-party behavioural ad networks run inside Wave Music. Guest listeners can explore curated shelves immediately, while signed-in Google OAuth users sync playlists, liked songs, followed artists, and taste weights across devices via MongoDB.",
        },
      },
      {
        id: "ecosystem",
        heading: "2. Four-Service Ecosystem Architecture",
        paragraphs: [
          "Wave Music runs as four decoupled services working together across streaming, discovery, authentication, AI intelligence, and documentation:",
        ],
        table: {
          id: "ecosystem-table",
          title: "Wave Music Multi-App Ecosystem",
          headers: ["Service / Workspace", "Primary Framework", "Core Responsibility"],
          columnWidths: ["w-[24%]", "w-[26%]", "w-[50%]"],
          rows: [
            [
              "wave-music-web",
              "React 19 + TypeScript + Vite 8",
              "Primary streaming web player, Home discovery shelves, Daily Mixes, Dynamic Island HUD, synced LRC lyrics, Creator Studio, keyboard shortcuts, and Zustand state management.",
            ],
            [
              "server-wave-node",
              "Node.js + Express 4 + Mongoose 8",
              "REST API gateway for Google OAuth verification, JWT sessions, JioSaavn & metadata pipelines, encrypted stream token generation, MongoDB library/queue/taste persistence, and Cloudinary uploads.",
            ],
            [
              "AI-wave-server",
              "Python + FastAPI + Uvicorn",
              "AI search & recommendation bridge, hybrid ML track prediction, smart cross-language metadata enrichment, and async MongoDB (Motor) integration.",
            ],
            [
              "wave-info (This Portal)",
              "Next.js 16 (App Router) + Tailwind v4",
              "Dedicated Information, Architecture Docs, Privacy Policy, Terms of Use, Intellectual Property Policy, User Guidelines, and Cookie Controls synced with Web Player auth.",
            ],
          ],
        },
      },
      {
        id: "capabilities",
        heading: "3. Core Platform Capabilities",
        paragraphs: [
          "Every component in Wave Music is built to balance audio fidelity with responsiveness and user control:",
        ],
        bullets: [
          {
            lead: "Adaptive Streaming & Dual Audio Engine:",
            text: "Supports HLS (hls.js) and direct high-bitrate streams with adaptive bitrate switching (abrPolicy), network health monitoring, and crossfade/gapless dual audio playback.",
          },
          {
            lead: "3-Layer Smart Language & Taste Engine:",
            text: "Separates long-term Primary Language from recent Active Language with hysteresis switching so Home shelves adapt smoothly without flickering after a single song.",
          },
          {
            lead: "Synced LRC Karaoke Lyrics & Color Engine:",
            text: "Real-time timestamped lyrics viewer paired with album artwork colour extraction (waveColorEngine) for immersive Now Playing & Full Lyrics views.",
          },
          {
            lead: "Cloud Sync & Creator Studio:",
            text: "Google OAuth login merges guest state with MongoDB playlists, cloud playback queues, followed artists, and Cloudinary-hosted avatars or Creator uploads.",
          },
        ],
      },
    ],
  },

  frontend: {
    slug: "frontend",
    navTopicId: "frontend",
    title: "Frontend Modules (Web Player)",
    eyebrow: "WAVE-MUSIC-WEB • REACT 19 + VITE 8",
    updatedAt: "Updated 12 June 2026",
    intro:
      "The Wave Music Web Player (`wave-music-web`) uses React 19, TypeScript, Zustand 5, Tailwind CSS v4, and Framer Motion to deliver a low-latency single-page audio experience across 20 dedicated routes.",
    sections: [
      {
        id: "pages-routing",
        heading: "1. Pages & Route Modules",
        paragraphs: [
          "Pages are lazy-loaded cleanly via React Router v7 and grouped by listening surface, discovery, personal library, and configuration:",
        ],
        table: {
          title: "Web Player Route Modules",
          headers: ["Module Group", "Included Pages", "Purpose"],
          columnWidths: ["w-[24%]", "w-[36%]", "w-[40%]"],
          rows: [
            [
              "Discovery & Home",
              "HomePage, SearchPage, DailyMixPage, TasteSetupPage, WhatsNewPage",
              "Language-aware curated shelves, Heavy Rotation, Daily Mixes, cross-language search, onboarding taste selection, and release updates.",
            ],
            [
              "Catalog & Entities",
              "SongPage, AlbumPage, ArtistPage, PlaylistPage, JioSaavnPlaylistPage, UserPlaylistPage",
              "Deep detail views for tracks, albums, artist top songs/albums, curated collections, and user-created playlists.",
            ],
            [
              "Playback & Lyrics",
              "NowPlayingPage, LyricsPage, FullLyricsPage, KeyboardShortcutsPage",
              "Immersive now-playing canvas, line-synced karaoke lyrics views, and desktop shortcut reference.",
            ],
            [
              "Library & Account",
              "LibraryPage, LikedSongsPage, RecentsPage, ProfilePage, SettingsPage",
              "Saved artists, playlists, liked tracks, listening history, profile customisation, and audio/quality preferences.",
            ],
          ],
        },
      },
      {
        id: "zustand-stores",
        heading: "2. Zustand State Stores",
        paragraphs: [
          "Application state is split into 6 focused Zustand stores under `wave-music-web/src/store/` so audio updates never force unnecessary tree re-renders:",
        ],
        table: {
          title: "Zustand Stores Breakdown",
          headers: ["Store File", "Managed State", "Key Integrations"],
          columnWidths: ["w-[26%]", "w-[38%]", "w-[36%]"],
          rows: [
            [
              "useAuthStore.ts",
              "Authenticated user profile, JWT session cookie/storage, guest-vs-signed-in state, info portal session sync.",
              "Google OAuth + /api/auth + VITE_INFO_SITE_URL",
            ],
            [
              "usePlayerStore.ts",
              "Current track, play/pause, progress, volume, repeat/shuffle modes, active bitrate quality.",
              "dualAudioEngine, adaptiveAudioEngine, hlsAttachHelper",
            ],
            [
              "useQueueStore.ts",
              "Active play queue, up-next history, smart auto-queue continuation, cloud queue snapshot.",
              "MongoDB queue sync (/api/queue)",
            ],
            [
              "useLibraryStore.ts",
              "Liked songs, followed artists, custom user playlists, optimistic mutations + rollback.",
              "userMergeService + /api/account",
            ],
            [
              "useSettingsStore.ts",
              "Streaming quality tier, language preferences, explicit filter, UI/motion preferences.",
              "localStorage persistence + MongoDB profile settings",
            ],
            [
              "useNotificationStore.ts",
              "Real-time toast alerts, offline/network status notices, creator upload status.",
              "networkMonitor + global HUD",
            ],
          ],
        },
      },
      {
        id: "audio-engines",
        heading: "3. Audio, Quality & Streaming Engines",
        paragraphs: [
          "Playback reliability is handled by dedicated TypeScript audio utilities under `wave-music-web/src/utils/`:",
        ],
        table: {
          title: "Audio & Streaming Utility Engines",
          headers: ["Engine / Utility", "Role in Playback Pipeline"],
          columnWidths: ["w-[32%]", "w-[68%]"],
          rows: [
            [
              "dualAudioEngine.ts",
              "Dual HTMLAudio / Web Audio instance manager enabling seamless track transitions, preloading, and gapless playback.",
            ],
            [
              "adaptiveAudioEngine.ts & abrPolicy.ts",
              "Monitors network throughput and selects optimal bitrate tiers (320/160/96 kbps) dynamically without stalling.",
            ],
            [
              "hlsAttachHelper.ts",
              "Attaches HLS media manifests via hls.js for adaptive streaming chunks with fallback to direct progressive streams.",
            ],
            [
              "qualityController.ts & networkMonitor.ts",
              "Tracks online/offline connectivity transitions and enforces user-configured playback quality caps.",
            ],
          ],
        },
      },
      {
        id: "discovery-engines",
        heading: "4. Recommendation, Lyrics & UI Engines",
        paragraphs: [
          "Alongside audio engines, Wave runs local client intelligence modules for instant personalisation and responsive UX:",
        ],
        bullets: [
          {
            lead: "waveTasteEngine.ts:",
            text: "Scores listening events (completion rate, skips, likes, repeat plays) and updates Primary vs Active Language signals with stability hysteresis.",
          },
          {
            lead: "lyricsEngine.ts:",
            text: "Parses time-synced LRC and plain lyrics lines with sub-second highlight tracking.",
          },
          {
            lead: "waveColorEngine.ts:",
            text: "Samples dominant artwork palettes to tint backgrounds, headers, and glow layers dynamically.",
          },
          {
            lead: "searchSanitizer.ts, priorityEngine.ts & routePreloader.ts:",
            text: "Sanitises search queries, prioritises critical network fetches, and prefetches likely route chunks ahead of navigation.",
          },
          {
            lead: "telemetryCollector.ts & keyboardShortcuts.ts:",
            text: "Collects playback quality diagnostics and powers global media hotkeys.",
          },
        ],
      },
      {
        id: "ui-components",
        heading: "5. Component Groups & Modals",
        paragraphs: [
          "UI primitives live inside modular component directories under `wave-music-web/src/components/`: `common`, `layout` (sidebar, header, player bar), `mobile` (responsive bottom nav & drawers), `modals` (create playlist, auth, creator upload, cookie/onboarding modals), `notifications`, `player` (Dynamic Island HUD & controls), `queue`, and `shortcuts`.",
        ],
      },
    ],
  },

  backend: {
    slug: "backend",
    navTopicId: "backend",
    title: "Backend & AI Services",
    eyebrow: "SERVER-WAVE-NODE & AI-WAVE-SERVER",
    updatedAt: "Updated 12 June 2026",
    intro:
      "Wave Music separates stateless API routing, media/token pipelines, MongoDB persistence, and Python FastAPI ML workloads across `server-wave-node` (Node.js/Express) and `AI-wave-server` (Python/FastAPI).",
    sections: [
      {
        id: "api-routes",
        heading: "1. Express REST API Route Modules",
        paragraphs: [
          "All REST endpoints in `server-wave-node/src/routes/` are mounted modularly through `index.js`:",
        ],
        table: {
          title: "Backend API Route Modules",
          headers: ["Route Module", "Primary Endpoints & Responsibility"],
          columnWidths: ["w-[28%]", "w-[72%]"],
          rows: [
            [
              "authRoutes.js & accountRoutes.js",
              "Google ID token verification, JWT issuance, guest-to-account merge, profile edits, avatar updates, library playlists, liked tracks, and followed artists.",
            ],
            [
              "jiosaavnRoutes.js & catalogRoutes.js",
              "Live catalog resolution for songs, albums, artists, curated playlists, artist radio stations, and home discovery rows.",
            ],
            [
              "searchRoutes.js & aiRoutes.js",
              "Cross-language search normalisation, fuzzy/transliterated query handling, and Emilia AI discovery endpoints bridged to Python FastAPI.",
            ],
            [
              "streamRoutes.js",
              "Decodes/validates signed stream requests and delivers secure audio stream URLs without exposing internal decryption keys to browsers.",
            ],
            [
              "creatorRoutes.js",
              "Multipart audio & cover-art uploads (via Multer) validated and stored on Cloudinary for Wave Creator Studio releases.",
            ],
            [
              "tasteRoutes.js, recentsRoutes.js, queueRoutes.js",
              "Reads and persists long-term UserTasteProfile weights, recent listening history, Heavy Rotation inputs, and cloud playback queues.",
            ],
            [
              "networkRoutes.js & telemetryRoutes.js",
              "IP-region fallback hints for initial language defaults and playback buffering/error telemetry logging.",
            ],
          ],
        },
      },
      {
        id: "backend-services",
        heading: "2. Core Node.js Service Layer",
        paragraphs: [
          "Business logic is encapsulated inside `server-wave-node/src/services/` so route handlers stay lean and testable:",
        ],
        table: {
          title: "Node.js Service Modules & Purpose",
          headers: ["Service File", "Core Engineering Responsibility"],
          columnWidths: ["w-[32%]", "w-[68%]"],
          rows: [
            [
              "jiosaavnService.js & jioArtistService.js",
              "Fetches and normalises track, album, chart, station, and artist top-tracks payloads into Wave's unified song schema.",
            ],
            [
              "homeFeedService.js & tasteLanguageService.js",
              "Computes Primary/Active language rankings and assembles language-aware Home shelves (Heavy Rotation, Made For You, Top Charts, Fresh Hits, 90s, Stations).",
            ],
            [
              "crossLanguageSearchService.js",
              "Expands bilingual/Hinglish and transliterated music queries for higher search recall across Hindi, English, Punjabi, and regional catalogs.",
            ],
            [
              "lyricsService.js",
              "Retrieves and formats LRC synced and plain lyrics cleanly for Web Player display.",
            ],
            [
              "tokenService.js",
              "Generates and verifies HMAC/encrypted short-lived stream tokens and DES media URL decryption via `des.js`.",
            ],
            [
              "cloudinaryService.js & creatorCloudinaryService.js",
              "Handles signed uploads and CDN URL management for user avatars, playlist covers, and Creator Studio audio files.",
            ],
            [
              "cloudQueueService.js, recentPlaysService.js, catalogSyncService.js, userMergeService.js",
              "Manages MongoDB queue snapshots, play history aggregation, background catalog caching, and conflict-free guest-to-account library merges.",
            ],
            [
              "mlBridgeService.js",
              "Resilient HTTP bridge communicating with the Python FastAPI AI server with circuit-breaker/fallback behavior.",
            ],
          ],
        },
      },
      {
        id: "ai-server",
        heading: "3. FastAPI AI & ML Server (`AI-wave-server`)",
        paragraphs: [
          "The dedicated Python backend runs alongside Node.js using FastAPI and Uvicorn, hosting `ai_search`, `ML_Model`, `spotDL`, and async MongoDB (`motor`) drivers. It enriches discovery queries, powers ML-based next-track recommendations, and safely feeds predictions back to `mlBridgeService.js`.",
        ],
      },
    ],
  },

  technologies: {
    slug: "technologies",
    navTopicId: "technologies",
    title: "Technologies & Libraries",
    eyebrow: "COMPLETE PACKAGE & DEPENDENCY INVENTORY",
    updatedAt: "Updated 12 June 2026",
    intro:
      "Every library in Wave Music is chosen for speed, small bundle footprint, strict type safety, or streaming reliability. Below is the verified inventory across all four workspaces.",
    sections: [
      {
        id: "ui-libraries",
        heading: "1. Web Player UI, Audio & Client Libraries (`wave-music-web`)",
        paragraphs: [
          "Verified packages powering the main React streaming interface, animations, audio buffering, and build pipeline:",
        ],
        table: {
          title: "wave-music-web Libraries & Purpose",
          headers: ["Library / Tool", "Version", "Layer", "Exact Purpose in Wave Music"],
          columnWidths: ["w-[22%]", "w-[14%]", "w-[18%]", "w-[46%]"],
          rows: [
            [
              "react & react-dom",
              "19.3.1",
              "UI Core",
              "Component rendering engine with concurrent transitions and strict hooks architecture.",
            ],
            [
              "typescript & vite",
              "~7.0.2 / 8.3.6",
              "Language & Bundler",
              "End-to-end static type checking (`tsc -b`) and sub-second HMR/production chunk splitting.",
            ],
            [
              "tailwindcss & @tailwindcss/vite",
              "4.3.5",
              "Styling",
              "Zero-runtime utility CSS v4 engine for responsive desktop, tablet, and mobile layouts.",
            ],
            [
              "tailwind-merge & clsx",
              "3.7.0 / 2.1.1",
              "UI Utilities",
              "Conflict-free conditional Tailwind class composition inside reusable UI primitives.",
            ],
            [
              "framer-motion",
              "14.14.0",
              "Motion & HUD",
              "Hardware-accelerated micro-interactions, Dynamic Island transitions, modal springs, and layout animations.",
            ],
            [
              "lucide-react",
              "1.73.0",
              "Iconography",
              "Tree-shakable vector icon set across player bar, sidebar, album action bars, and settings.",
            ],
            [
              "zustand",
              "5.1.0",
              "State Management",
              "Lightweight selector-based global stores (`usePlayerStore`, `useQueueStore`, `useAuthStore`, `useLibraryStore`).",
            ],
            [
              "react-router-dom",
              "7.18.5",
              "Routing",
              "Declarative SPA routing across 20 lazy-loaded pages (`/album`, `/artist`, `/lyrics`, `/mix`, etc.).",
            ],
            [
              "hls.js",
              "1.7.4",
              "Audio Streaming",
              "Adaptive HTTP Live Streaming (HLS) MSE player for buffered chunk delivery and bitrate switching.",
            ],
            [
              "axios",
              "1.21.1",
              "HTTP Client",
              "Typed API client with auth interceptors, retry policies, and timeout handling for `server-wave-node`.",
            ],
            [
              "oxlint",
              "1.90.0",
              "Code Quality",
              "Ultra-fast Rust-based static linter catching unused variables, React hook mistakes, and dead code.",
            ],
          ],
        },
      },
      {
        id: "backend-libraries",
        heading: "2. Backend, Security & Media Libraries (`server-wave-node`)",
        paragraphs: [
          "Verified Node.js packages running the production Express API server:",
        ],
        table: {
          title: "server-wave-node Libraries & Purpose",
          headers: ["Library / Package", "Version", "Category", "Exact Purpose in Wave Music"],
          columnWidths: ["w-[22%]", "w-[14%]", "w-[18%]", "w-[46%]"],
          rows: [
            [
              "express",
              "4.21.2",
              "Web Server",
              "Modular REST router, JSON middleware, CORS handling, and `/api/*` endpoint dispatching.",
            ],
            [
              "mongoose & mongodb",
              "8.9.3 / 6.12.0",
              "Database ODM / Driver",
              "Schema validation, indexing, and connection pooling for MongoDB collections (`User`, `Song`, `Playlist`, `RecentPlay`, `UserTasteProfile`, `PlaybackSession`).",
            ],
            [
              "google-auth-library",
              "9.15.0",
              "Authentication",
              "Cryptographically verifies Google Sign-In OAuth ID tokens server-side before creating Wave accounts.",
            ],
            [
              "jsonwebtoken",
              "9.0.2",
              "Session & Security",
              "Signs and verifies stateless Wave session JWTs and scoped stream authorisation tokens.",
            ],
            [
              "des.js",
              "1.1.0",
              "Media Decryption",
              "Decodes encrypted upstream catalog media URLs cleanly on the server before tokenised delivery.",
            ],
            [
              "cloudinary & multer",
              "2.5.1 / 2.5.0",
              "Media Pipeline",
              "Parses multipart Creator Studio audio/image uploads in memory (`multer`) and stores assets on Cloudinary CDN.",
            ],
            [
              "axios & dotenv",
              "1.7.9 / 16.4.7",
              "HTTP & Config",
              "Handles upstream catalog/ML HTTP calls and loads environment secrets securely from `.env`.",
            ],
            [
              "cors & nodemailer",
              "2.8.5 / 10.3.1",
              "Cross-Origin & Mail",
              "Enforces strict origin allowlists across `5173`/`3001` portals and enables transactional email notifications.",
            ],
          ],
        },
      },
      {
        id: "info-stack",
        heading: "3. Info & Legal Portal Stack (`wave-info`)",
        paragraphs: [
          "This documentation and legal web portal runs as a standalone Next.js App Router application sharing session context with the Web Player:",
        ],
        table: {
          title: "wave-info Packages & Purpose",
          headers: ["Package / Tool", "Version", "Exact Purpose in Info Portal"],
          columnWidths: ["w-[28%]", "w-[18%]", "w-[54%]"],
          rows: [
            [
              "next (Turbopack)",
              "16.5.1",
              "Static + App Router rendering (`generateStaticParams`), SEO metadata, fast navigation across `/legal/*` and `/about/*`.",
            ],
            [
              "react & react-dom",
              "19.3.1",
              "Interactive drawers, Crunch-style Navbar Mega-Menu, collapsible sidebar accordions, and Cookie Preferences Modal.",
            ],
            [
              "tailwindcss & @tailwindcss/turbopack",
              "4.3.3",
              "Clean Spotify-grade typography tokens, responsive editorial tables, and print/accessibility styling.",
            ],
            [
              "Plus Jakarta Sans (`next/font/google`)",
              "Built-in",
              "Self-hosted variable font rendering sharp display headings and readable long-form legal/doc tables.",
            ],
            [
              "eslint & eslint-config-next",
              "10 / 16.5.1",
              "Strict Core Web Vitals, accessibility, and Next.js App Router lint checks.",
            ],
          ],
        },
      },
      {
        id: "python-libraries",
        heading: "4. Python AI / ML Server Stack (`AI-wave-server`)",
        paragraphs: [
          "Verified dependencies from `AI-wave-server/requirements.txt`:",
        ],
        table: {
          title: "AI-wave-server Python Libraries",
          headers: ["Python Package", "Minimum Version", "Purpose"],
          columnWidths: ["w-[28%]", "w-[20%]", "w-[52%]"],
          rows: [
            [
              "fastapi & uvicorn",
              "0.110.0 / 0.28.0",
              "High-throughput async Python API server powering ML track predictions and AI search endpoints.",
            ],
            [
              "httpx",
              "0.27.0",
              "Async non-blocking HTTP client for upstream music search/metadata enrichment.",
            ],
            [
              "ytmusicapi",
              "1.12.0",
              "Supplemental metadata and discovery search resolution for AI-assisted song lookups.",
            ],
            [
              "motor & pymongo & dnspython",
              "3.7.0 / 4.10.0 / 2.6.0",
              "Asynchronous MongoDB Atlas connectivity shared between AI models and user catalog collections.",
            ],
            [
              "google-auth, pyjwt, cryptography",
              "2.28 / 2.8 / 42.0",
              "Token validation, payload encryption, and zero-trust verification on protected AI endpoints.",
            ],
          ],
        },
      },
    ],
  },

  database: {
    slug: "database",
    navTopicId: "database",
    title: "Database, Caching & Storage",
    eyebrow: "MONGODB ATLAS • INDEXEDDB • CLOUDINARY",
    updatedAt: "Updated 12 June 2026",
    intro:
      "Wave Music uses a hybrid storage model: MongoDB Atlas stores durable account, library, and taste profiles, browser IndexedDB/localStorage provides instant offline-ready responsiveness, and Cloudinary serves user-uploaded media.",
    sections: [
      {
        id: "mongodb-models",
        heading: "1. MongoDB Mongoose Models (`server-wave-node/src/models/`)",
        paragraphs: [
          "Six Mongoose collections anchor all authenticated user data, personalised taste scores, and Creator uploads:",
        ],
        table: {
          title: "MongoDB Collections & Purpose",
          headers: ["Mongoose Model", "Collection Purpose & Stored Fields"],
          columnWidths: ["w-[30%]", "w-[70%]"],
          rows: [
            [
              "User.js",
              "Stores Google OAuth identity (`googleId`, `email`, `name`, `picture`), liked track IDs, followed artists, preferred languages, and onboarding completion flags.",
            ],
            [
              "Playlist.js",
              "User-created playlists with track lists, ordered positions, custom cover URLs, descriptions, and ownership references.",
            ],
            [
              "UserTasteProfile.js",
              "Long-term Primary Language vs Active Language scores, artist affinity weights, genre affinity signals, and skip/completion counters powering Wave Taste Engine.",
            ],
            [
              "RecentPlay.js",
              "Timestamped listening history per user feeding Heavy Rotation eligibility, RecentsPage, and repeat-listen scoring.",
            ],
            [
              "PlaybackSession.js",
              "Cloud playback queue snapshots (`cloudQueueService`) allowing seamless queue continuation across browser tabs or devices.",
            ],
            [
              "Song.js",
              "Cached catalog tracks and Wave Creator Studio uploaded track metadata (audio URL, duration, cover image, uploader attribution).",
            ],
          ],
        },
      },
      {
        id: "local-storage",
        heading: "2. Browser Local-First Storage (`localStorage` & `IndexedDB`)",
        paragraphs: [
          "Even before logging in, guests get sub-millisecond UI speed because non-sensitive playback state lives locally:",
        ],
        bullets: [
          {
            lead: "wave_auth_user & wave_logged_in:",
            text: "Restores active session display immediately on refresh across the Web Player and `wave-info` portal.",
          },
          {
            lead: "wave_taste_profile & wave_recent_songs:",
            text: "Local listening signals synced cleanly with `UserTasteProfile` when authenticated.",
          },
          {
            lead: "Player Preferences & Cookie Controls:",
            text: "Volume, repeat/shuffle flags, streaming quality settings, and `wave_cookie_prefs` consent state.",
          },
        ],
      },
      {
        id: "cloudinary-storage",
        heading: "3. Cloudinary Media & Encrypted Stream Tokens",
        paragraphs: [
          "Profile avatars, custom playlist covers, and Creator Studio audio/artwork files are uploaded via Multer and stored on Cloudinary CDN for global edge caching. Catalog streaming URLs are encrypted/signed server-side via `tokenService.js` so raw upstream URLs stay protected.",
        ],
      },
    ],
  },

  architecture: {
    slug: "architecture",
    navTopicId: "architecture",
    title: "System Structure & Request Flow",
    eyebrow: "MONOREPO LAYOUT & RUNTIME DATA FLOWS",
    updatedAt: "Updated 12 June 2026",
    intro:
      "Here is how the repositories are structured on disk and how an audio playback request or taste recommendation flows end-to-end across services.",
    sections: [
      {
        id: "folder-structure",
        heading: "1. Project Folder Blueprint",
        paragraphs: [
          "Each service stays isolated with clear boundaries between UI, API, AI, and Info portals:",
        ],
        codeBlock: {
          caption: "Verified Wave Music Workspace Topology",
          content: `wave music/
├── wave-music-web/              # React 19 + Vite 8 + TypeScript Web Player (:5173)
│   └── src/
│       ├── api/                 # musicApi.ts typed backend client
│       ├── components/          # player/, layout/, modals/, queue/, mobile/, common/
│       ├── pages/               # 20 route pages (Home, Album, Artist, Lyrics, Mix...)
│       ├── store/               # 6 Zustand stores (Player, Queue, Library, Auth, Settings...)
│       └── utils/               # dualAudioEngine, hlsAttachHelper, waveTasteEngine, lyricsEngine
├── server-wave-node/            # Node.js + Express 4 + Mongoose 8 API (:3000)
│   └── src/
│       ├── models/              # User, Playlist, Song, RecentPlay, PlaybackSession, UserTasteProfile
│       ├── routes/              # 14 modular REST route files
│       └── services/            # 13 domain services (homeFeed, token, crossLanguageSearch, cloudinary...)
├── AI-wave-server/              # Python + FastAPI + Uvicorn ML & AI Search Service
│   ├── ai_search/               # Semantic & cross-language query enrichment
│   └── ML_Model/                # Song similarity & prediction models
└── D:\\wave-info/                # Next.js 16 App Router Legal & About Portal (:3001)
    └── src/app/
        ├── about/               # Overview, Frontend, Backend, Technologies, Database, Architecture, Team
        └── legal/               # Terms, Privacy, Intellectual Property, Cookies, User Guidelines`,
        },
      },
      {
        id: "playback-flow",
        heading: "2. Audio Playback & Token Flow",
        paragraphs: [
          "When a listener clicks Play on a track, Wave executes a fast, tokenised pipeline:",
        ],
        table: {
          title: "Step-by-Step Stream Resolution Flow",
          headers: ["Step", "Component Involved", "Action Executed"],
          columnWidths: ["w-[12%]", "w-[30%]", "w-[58%]"],
          rows: [
            [
              "Step 1",
              "usePlayerStore + priorityEngine",
              "Sets active track optimistically and schedules stream + lyrics fetches ahead of secondary art requests.",
            ],
            [
              "Step 2",
              "server-wave-node (/api/stream)",
              "Verifies short-lived stream request, resolves/decrypts media URLs via `des.js` & `tokenService.js`, and picks adaptive bitrate.",
            ],
            [
              "Step 3",
              "dualAudioEngine + hlsAttachHelper",
              "Attaches HLS manifest (`hls.js`) or progressive audio source while `abrPolicy` monitors bandwidth.",
            ],
            [
              "Step 4",
              "recentPlaysService + waveTasteEngine",
              "Records completion/skip signals to MongoDB (`RecentPlay`, `UserTasteProfile`) to refine Heavy Rotation and Daily Mixes.",
            ],
          ],
        },
      },
      {
        id: "taste-flow",
        heading: "3. 3-Layer Language & Home Shelf Adaptation",
        paragraphs: [
          "Home shelves (`Top Charts`, `Fresh Hits`, `Best of 90s`, `Top Genres & Moods`, `Albums for You`, `Recommended Artist Stations`) adapt without UI flickering using three fallback layers: (1) Live `waveTasteEngine` recent listening signals (`activeLanguage` with hysteresis threshold), (2) Onboarding profile languages (`UserTasteProfile.preferredLanguages`), and (3) IP region + default bilingual Hindi/English mix.",
        ],
      },
    ],
  },

  team: {
    slug: "team",
    navTopicId: "team",
    title: "Team & Team Members",
    eyebrow: "PEOPLE BEHIND WAVE MUSIC",
    updatedAt: "Profile Data Pending",
    intro:
      "Our Team and Team Members sections are structured and ready here. Once real team bios, roles, and member profiles are provided, they will populate cleanly in this editorial showcase.",
    isTeamPlaceholder: true,
    sections: [
      {
        id: "our-team",
        heading: "1. Our Team",
        paragraphs: [
          "Section reserved for Wave Music's team mission, collaboration story, engineering culture, and product roadmap notes.",
        ],
      },
      {
        id: "team-members",
        heading: "2. Team Members",
        paragraphs: [
          "Section reserved for individual Wave Music creator & contributor cards (Name, Role, Bio, Tech Focus, Photo, and Social Links).",
        ],
      },
    ],
  },
};

export const ABOUT_DYNAMIC_SLUGS = [
  "frontend",
  "backend",
  "technologies",
  "database",
  "architecture",
  "team",
] as const;
