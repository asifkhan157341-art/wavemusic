export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export interface FaqCategory {
  id: string;
  heading: string;
  intro: string;
  items: FaqItem[];
}

export const FAQ_UPDATED = "19 December 2026";

export const FAQ_QUICK_FIX_ROWS: string[][] = [
  [
    "Song stuck loading / no audio",
    "Click once inside the player to satisfy browser autoplay rules, then press Ctrl + Shift + R (Cmd + Shift + R on Mac) if needed.",
    "Playback",
  ],
  [
    "Buffering on slow network",
    "Wave streams via adaptive HLS — wait a few seconds or switch quality in Settings (/settings).",
    "Ctrl + ,",
  ],
  [
    "Ctrl + N or Ctrl + R triggers browser",
    "Use Wave's browser-safe fallbacks: Alt + Shift + N (new playlist) and Alt + R (repeat mode).",
    "Alt + R / Alt + Shift + N",
  ],
  [
    "Cover image failed to load",
    "Wave auto-steps down JioSaavn CDN thumbnails and applies fallback artwork; refresh if offline.",
    "Auto Fallback",
  ],
  [
    "Missing playlists or artists after login",
    "Wait a moment for MongoDB cloud hydration to finish after Google sign-in, then check Your Library.",
    "Alt + Shift + 0",
  ],
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "getting-started",
    heading: "1. Getting Started & Account",
    intro:
      "Basics about Wave Music, guest vs signed-in listening, Google login, and profile management.",
    items: [
      {
        id: "what-is-wave",
        question: "What is Wave Music, and is it free and ad-free?",
        answer:
          "Wave Music is an ad-free music streaming web platform built as a college and educational project. There are zero commercial audio ads, banner popups, or paid subscription gates.",
      },
      {
        id: "guest-vs-account",
        question: "What is the difference between Guest mode and logging in?",
        answer:
          "Guest users can browse, search, and listen immediately with real-time catalog data saved locally in the browser. Logging in unlocks MongoDB cloud sync across sessions, Taste Setup personalization, followed artist persistence, and Wave Creator Studio uploads.",
      },
      {
        id: "logout-login-sync",
        question:
          "If I log out and log back in, will my playlists and followed artists stay safe?",
        answer:
          "Yes. When signed in, your playlists, Liked Songs, followed artists, and taste profile sync to MongoDB. Logging back in with the same account restores them into Your Library automatically.",
      },
      {
        id: "edit-profile",
        question: "How do I change my display name or profile picture?",
        answer:
          "Click your avatar in the top bar and open Profile (/profile) or Manage Account to update your display name or profile photo. Changes sync cleanly across both the Web Player and Creator Studio.",
      },
    ],
  },
  {
    id: "playback-troubleshooting",
    heading: "2. Playback, Audio & HLS Troubleshooting",
    intro:
      "Common fixes if a track refuses to start, buffers on mobile data, or artwork looks blank.",
    items: [
      {
        id: "audio-not-playing",
        question: "The song is loading or shows playing, but there is no sound?",
        answer:
          "First check if Wave is muted (press M to unmute) or your system volume is down. Modern browsers also block autoplay before your first click — click anywhere on the page or hit Spacebar. If a stream stalls, press Ctrl + Shift + R (Cmd + Shift + R) to refresh the audio cache.",
      },
      {
        id: "buffering-hls",
        question: "Why does music buffer on slow Wi-Fi or mobile data?",
        answer:
          "Wave uses adaptive streaming and automatically adjusts quality based on network conditions. On fluctuating connections, open Settings (/settings) and keep quality on Auto so playback switches smoothly instead of stalling.",
      },
      {
        id: "missing-cover-images",
        question: "Why do some songs show a gradient placeholder instead of artwork?",
        answer:
          "If an upstream CDN thumbnail times out or blocks hotlinking, Wave automatically steps down thumbnail resolution (500px → 150px) and falls back to a clean generated cover so rows never look broken.",
      },
      {
        id: "mini-player",
        question: "How do I control music cleanly while multitasking?",
        answer:
          "Press Ctrl + M (Cmd + M on Mac) to toggle the compact floating Mini Player, or use global shortcuts like Spacebar (Play/Pause), Shift + →/← (seek ±10s), and Ctrl + ↑/↓ (volume).",
      },
    ],
  },
  {
    id: "recommendations-language",
    heading: "3. Home Feed, Taste Setup & Language Detection",
    intro:
      "How Wave Music adapts Home rows, detects your listening language, and ranks Heavy Rotation.",
    items: [
      {
        id: "how-language-detection-works",
        question: "How does Wave know which language to show on the Home page?",
        answer:
          "Wave uses a 3-layer language system: your long-term Primary Language, your Active Language (derived from recent listening with stability protection so rows do not flicker after one track), and your Preferred Languages selected during onboarding.",
        link: {
          label: "Read how Wave's recommendation engine works",
          href: "/how-it-works#language-and-heavy-rotation",
        },
      },
      {
        id: "reopen-taste-setup",
        question: "I skipped or want to change Taste Setup — how do I reopen it?",
        answer:
          "Taste Setup opens automatically only once for brand-new signed-in accounts (never again after logout/re-login for existing users). You can reopen it anytime manually at /taste-setup to pick new languages or favorite artists.",
      },
      {
        id: "heavy-rotation",
        question: "Which songs appear inside Your Heavy Rotation?",
        answer:
          "Heavy Rotation combines multiple engagement signals — play count, repeat listens, completion rate, likes, recency, and skip behavior — so accidentally clicked songs do not crowd out your real favorites.",
      },
    ],
  },
  {
    id: "playlists-library",
    heading: "4. Playlists, Library & Liked Songs",
    intro:
      "Creating, organizing, and saving music inside Your Library without losing your place.",
    items: [
      {
        id: "create-playlist",
        question: "How do I create a new playlist?",
        answer:
          "Click the + button in Your Library sidebar, or press Ctrl + N (fallback: Alt + Shift + N if your browser blocks Ctrl + N). To skip the modal and create a blank playlist immediately, press Ctrl + Shift + N.",
      },
      {
        id: "add-to-multiple-playlists",
        question: "Can I add a song to multiple playlists at once?",
        answer:
          "Yes! Click the add / '+' menu on any song row, Song page, or Now Playing bar to open the Multi-Playlist Picker and check one or more playlists in a single step.",
      },
      {
        id: "where-are-liked-recents",
        question: "Where can I find my Liked Songs and recently played tracks?",
        answer:
          "Open Liked Songs from Your Library or press Alt + Shift + 2. For your playback history, open Recents (/recents) from the library or sidebar navigation.",
      },
      {
        id: "filter-library-fast",
        question: "How do I quickly search only inside my saved library?",
        answer:
          "Press Ctrl + F (Cmd + F on Mac) to focus Your Library's filter bar instead of global search. Use Alt + Shift + 0/1/2/3/4 to jump between All, Playlists, Liked Songs, Artists, and Albums.",
      },
    ],
  },
  {
    id: "lyrics-queue-shortcuts",
    heading: "5. Lyrics, Queue & Keyboard Shortcuts",
    intro:
      "Sing along with synced LRC lyrics, manage your live queue, and navigate hands-free.",
    items: [
      {
        id: "synced-lyrics",
        question: "How do synchronized lyrics work?",
        answer:
          "Click the Lyrics icon in the player bar (/lyrics) or switch to Full-Screen Lyrics (/full-lyrics). Wave fetches timestamped LRC lyrics when available and highlights lines live — click any line to jump straight to that timestamp.",
      },
      {
        id: "open-queue",
        question: "How do I view or jump to the active Queue panel?",
        answer:
          "Press Alt + Shift + J (Opt + Shift + J on Mac) to open the Right Sidebar Now Playing & Queue view. Press Esc to close overlays or blur active inputs.",
      },
      {
        id: "safe-shuffle-repeat",
        question: "Why didn't Ctrl + R or Ctrl + S work in my browser?",
        answer:
          "Browsers sometimes intercept Ctrl + R (reload page) or Ctrl + S (save page). Wave provides safe alternatives: Alt + R for Repeat and Alt + S for Shuffle.",
        link: {
          label: "See all verified shortcuts in Tips & Tricks",
          href: "/tips-and-tricks#keyboard-shortcuts",
        },
      },
    ],
  },
  {
    id: "creator-studio",
    heading: "6. Creator Studio (Upload Songs)",
    intro:
      "Publishing original music, covers, or Naats through the standalone Wave Creator Studio.",
    items: [
      {
        id: "how-to-upload",
        question: "How do I upload my own song to Wave Music?",
        answer:
          "Click the green Upload Song link in the Web Player footer to launch Wave Creator Studio in a new standalone tab (/upload-song). Sign in, pick attribution ('My Own Music' or 'Existing Artist Track'), add metadata and an HTTPS cover URL, attach your audio master, accept the upload policy, and publish.",
        link: {
          label: "Open Wave Creator Studio",
          href: "https://openwavemusic.vercel.app/upload-song",
          external: true,
        },
      },
      {
        id: "supported-formats",
        question: "Which audio formats and file sizes are supported?",
        answer:
          "Supported formats are MP3, WAV, M4A, AAC, FLAC, and OGG up to 40 MB per track. Uploaded audio is transcoded into adaptive HLS (.m3u8) streams via Cloudinary.",
      },
      {
        id: "daily-upload-limit",
        question: "Is there a daily limit on uploads?",
        answer:
          "Yes. Uploads are capped at 5 tracks per creator in a rolling 24-hour window. Your live remaining quota is displayed right inside the Creator Studio header.",
      },
      {
        id: "cover-url-policy",
        question: "Why do I need to paste an HTTPS cover artwork link instead of uploading an image?",
        answer:
          "Wave uses a zero-storage image policy so cloud storage stays dedicated to high-quality audio streams. You can paste any valid public HTTPS square image URL or use the built-in quick sample presets.",
      },
    ],
  },
  {
    id: "install-and-browsers",
    heading: "7. App Setup & Browser Support",
    intro:
      "Installing Wave Music like an app on desktop or mobile and choosing the best browser.",
    items: [
      {
        id: "install-pwa",
        question: "Can I install Wave Music on Windows, Mac, Android, or iPhone?",
        answer:
          "Yes. Wave Music supports Progressive Web App (PWA) installation. On desktop Chrome or Edge, click the Install icon in the address bar. On mobile Safari or Chrome, tap Share / Menu and choose 'Add to Home Screen'.",
      },
      {
        id: "best-browsers",
        question: "Which browsers work best with Wave Music?",
        answer:
          "Wave Music works best on modern versions of Google Chrome, Microsoft Edge, Safari, and Firefox with JavaScript and browser storage enabled for smooth HLS playback and local caching.",
      },
    ],
  },
  {
    id: "privacy-legal-project",
    heading: "8. Privacy, Cookies, Copyright & Project Info",
    intro:
      "How Wave handles user data, cookie preferences, IP takedowns, and educational disclosure.",
    items: [
      {
        id: "data-and-ads",
        question: "Does Wave Music sell personal data or use third-party ad trackers?",
        answer:
          "No. Wave Music contains zero third-party advertising trackers. Essential browser storage and optional preferences keep playback, theme state, and authentication working smoothly.",
        link: {
          label: "Read the Wave Privacy Policy",
          href: "/legal/privacy-policy",
        },
      },
      {
        id: "manage-cookies",
        question: "How can I manage my cookie and storage preferences?",
        answer:
          "Click the Cookie Settings button on any Wave legal or info page, or clear site data directly inside your browser settings at any time.",
        link: {
          label: "Read the Wave Cookie Policy",
          href: "/legal/cookies-policy",
        },
      },
      {
        id: "copyright-takedown",
        question: "How do I report copyright or intellectual property infringement?",
        answer:
          "Rights holders may submit an infringement or takedown request using the instructions documented in our Intellectual Property Policy.",
        link: {
          label: "View Intellectual Property Policy",
          href: "/legal/intellectual-property-policy",
        },
      },
      {
        id: "college-project",
        question: "Is Wave Music a commercial streaming service?",
        answer:
          "No. Wave Music is built purely for college, academic, and educational demonstration purposes — showcasing full-stack architecture, adaptive HLS streaming, ML recommendations, and modern web UI design.",
      },
    ],
  },
];
