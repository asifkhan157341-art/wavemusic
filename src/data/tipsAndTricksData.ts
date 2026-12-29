export interface TipsTocItem {
  id: string;
  label: string;
  shortLabel: string;
}

export interface TipsTable {
  caption: string;
  headers: string[];
  columnWidths?: string[];
  rows: string[][];
}

export interface TipsSectionSpec {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: { lead?: string; text: string }[];
  callout?: {
    title: string;
    body: string;
  };
  table?: TipsTable;
  cta?: {
    label: string;
    href: string;
    external?: boolean;
    secondaryLabel?: string;
    secondaryHref?: string;
    secondaryExternal?: boolean;
  };
}

export const TIPS_UPDATED = "19 December 2026";

export const TIPS_TOC: TipsTocItem[] = [
  {
    id: "search-tips",
    label: "1. Search Tips & Fast Discovery",
    shortLabel: "1. Search Tips",
  },
  {
    id: "playlists",
    label: "2. Create Playlists & Add Songs",
    shortLabel: "2. Playlists",
  },
  {
    id: "home-and-recommendations",
    label: "3. Home Feed, Taste Setup & What's New",
    shortLabel: "3. Home & Taste",
  },
  {
    id: "library-and-liked",
    label: "4. Your Library, Liked Songs & Recents",
    shortLabel: "4. Library & Recents",
  },
  {
    id: "now-playing-and-queue",
    label: "5. Now Playing, Queue & Audio Controls",
    shortLabel: "5. Player & Queue",
  },
  {
    id: "lyrics",
    label: "6. Synced Lyrics & Full-Screen Mode",
    shortLabel: "6. Lyrics",
  },
  {
    id: "artists-albums-songs",
    label: "7. Artist, Album, Song & Daily Mix Pages",
    shortLabel: "7. Artists & Albums",
  },
  {
    id: "settings-and-quality",
    label: "8. Settings, Audio Quality & Performance",
    shortLabel: "8. Settings & Audio",
  },
  {
    id: "creator-studio",
    label: "9. Creator Studio (Upload Songs)",
    shortLabel: "9. Upload Songs",
  },
  {
    id: "keyboard-shortcuts",
    label: "10. Essential Keyboard Shortcuts",
    shortLabel: "10. Shortcuts",
  },
];

export const TIPS_SECTIONS: TipsSectionSpec[] = [
  {
    id: "search-tips",
    heading: "1. Search Tips & Fast Discovery",
    paragraphs: [
      "The Search page lets you look up songs, albums, artists, playlists, podcasts, and Naats from one unified search bar without switching tabs or reloading the player.",
      "Use short keywords or combine an artist name with a language or mood word to surface cleaner results faster.",
    ],
    table: {
      caption: "Wave Music search tips and shortcuts",
      headers: ["Goal", "Best Way to Do It", "Pro Tip"],
      columnWidths: ["w-[24%]", "w-[36%]", "w-[40%]"],
      rows: [
        [
          "Jump straight to Search",
          "Press Ctrl + K (Cmd + K on Mac) from any page, or Ctrl + L to focus the top search bar.",
          "Press Esc anytime to blur the search input and return to keyboard playback controls.",
        ],
        [
          "Search by language or mood",
          "Combine a style with language — for example: '90s Hindi romantic', 'Punjabi chill', or 'Urdu Naat'.",
          "Wave checks both JioSaavn catalog entries and uploaded Creator Studio tracks.",
        ],
        [
          "Find podcasts & shows",
          "Search 'podcast' or open Podcasts from the footer to jump directly to spoken-word results.",
          "Add favourite episodes to your queue so they play smoothly after your current track.",
        ],
        [
          "Filter within Your Library",
          "Press Ctrl + F (Cmd + F on Mac) to filter saved playlists, liked tracks, and followed artists in the left sidebar.",
          "Use this instead of global search when you already know you saved an item.",
        ],
      ],
    },
    callout: {
      title: "Quick Search Shortcut Tip",
      body: "You never need to click the search bar with your mouse. Pressing Ctrl + K from Home, Lyrics, or an Album page immediately jumps focus straight to search.",
    },
  },
  {
    id: "playlists",
    heading: "2. Create Playlists & Add Songs",
    paragraphs: [
      "Wave Music gives you two ways to create playlists — a guided modal with custom name/details, or one-tap instant creation directly in Your Library.",
      "You can add any song to one or multiple playlists in a single click using the Multi-Playlist Picker modal without interrupting playback.",
    ],
    table: {
      caption: "How to create playlists and add or manage songs",
      headers: ["Action", "Steps in Wave Music", "Keyboard Shortcut"],
      columnWidths: ["w-[26%]", "w-[50%]", "w-[24%]"],
      rows: [
        [
          "Create a new playlist",
          "Click the + button in Your Library sidebar, enter a title and description, then confirm.",
          "Ctrl + N (Fallback: Alt + Shift + N)",
        ],
        [
          "Create an instant playlist",
          "Skip the form and immediately generate a new blank playlist and open it for editing.",
          "Ctrl + Shift + N (Cmd + Shift + N)",
        ],
        [
          "Add a song to playlist(s)",
          "Click the '+' or three-dot menu on any track row, Song page, or Now Playing bar and tick one or more playlists.",
          "Works inside multi-playlist picker",
        ],
        [
          "Edit cover, title & notes",
          "Open your playlist in Your Library (/playlist/user/:id), click the title or edit control to update metadata.",
          "Changes sync automatically when signed in",
        ],
        [
          "Quick-save to Liked Songs",
          "Tap the heart/plus icon on the active track to save it into your Liked Songs collection instantly.",
          "Alt + Shift + B (Opt + Shift + B)",
        ],
        [
          "Select multiple tracks",
          "Inside a playlist or album list, highlight visible track rows together before batch actions.",
          "Ctrl + A (Cmd + A)",
        ],
      ],
    },
    callout: {
      title: "Browser Blocking Ctrl + N?",
      body: "Chrome and Edge sometimes reserve Ctrl + N for opening a new browser window. Use Alt + Shift + N inside Wave Music to open the Create Playlist dialog reliably.",
    },
  },
  {
    id: "home-and-recommendations",
    heading: "3. Home Feed, Taste Setup & What's New",
    paragraphs: [
      "Your Home page is adaptive — it reshapes rows based on what you actually listen to rather than showing the same static dashboard to everyone.",
      "Wave tracks three language layers: your long-term Primary Language, your current Active Language (updated by recent listens without flickering), and your Preferred Languages from onboarding.",
    ],
    bullets: [
      {
        lead: "Taste Setup (/taste-setup):",
        text: "First-time signed-in users pick preferred languages and artists here. You can reopen it anytime to refresh recommendations stored in MongoDB.",
      },
      {
        lead: "Your Heavy Rotation:",
        text: "Ranks your most-engaged songs using play counts, repeat listens, completion rate, likes, and skip behaviour so accidental clicks never crowd the top.",
      },
      {
        lead: "Language-Aware Curated Shelves:",
        text: "Top Charts, Fresh Hits, Top Genres & Moods, Best of 90s, and Albums for You automatically switch between Hindi, English, Punjabi, and other languages as your listening shifts.",
      },
      {
        lead: "What's New (/whats-new):",
        text: "Check fresh releases filtered to your followed artists and listening profile — accessible from the top bar bell icon or the footer's New Releases Hub.",
      },
    ],
    cta: {
      label: "Read How Recommendations Work",
      href: "/how-it-works#ml-recommendation-engine",
    },
  },
  {
    id: "library-and-liked",
    heading: "4. Your Library, Liked Songs & Recents",
    paragraphs: [
      "Your Library (/library) keeps every playlist, Liked Song, followed artist, and saved album in one sidebar-synced hub.",
      "Signed-in accounts sync library items to MongoDB automatically — including followed artists — so signing out and logging back in restores your collection.",
    ],
    table: {
      caption: "Quick Library navigation jumps",
      headers: ["View", "What You Will Find", "Shortcut"],
      columnWidths: ["w-[24%]", "w-[48%]", "w-[28%]"],
      rows: [
        [
          "Home Feed",
          "Personalized shelves, Heavy Rotation, Daily Mixes, and Stations.",
          "Alt + Shift + H",
        ],
        [
          "Full Library",
          "Reset sidebar filters and view all saved items together.",
          "Alt + Shift + 0",
        ],
        [
          "Playlists Filter",
          "Show only your created and saved playlists.",
          "Alt + Shift + 1",
        ],
        [
          "Liked Songs",
          "Instant access to every track you favourited (/liked-songs).",
          "Alt + Shift + 2",
        ],
        [
          "Followed Artists",
          "Jump directly to artists whose releases you follow.",
          "Alt + Shift + 3",
        ],
        [
          "Saved Albums",
          "Browse albums saved to your library.",
          "Alt + Shift + 4",
        ],
      ],
    },
    bullets: [
      {
        lead: "Recents (/recents):",
        text: "Lost track of a song you played earlier today? Open Recents to jump back into your listening history quickly.",
      },
      {
        lead: "Local-First Speed:",
        text: "Wave caches your library locally in the browser for instant startup, then merges updates cleanly when your account connects.",
      },
    ],
  },
  {
    id: "now-playing-and-queue",
    heading: "5. Now Playing, Queue & Audio Controls",
    paragraphs: [
      "Keep music uninterrupted while browsing by using the bottom player bar, the collapsible Right Sidebar queue, the compact Mini Player, or the expanded Now Playing view (/now-playing).",
    ],
    bullets: [
      {
        lead: "Toggle Queue & Current Track:",
        text: "Press Alt + Shift + J (Opt + Shift + J on Mac) to open or focus the Now Playing & Queue panel on the right.",
      },
      {
        lead: "Shuffle & Repeat Safely:",
        text: "Use Alt + S to toggle shuffle and Alt + R to cycle repeat (Off → Repeat All → Repeat One). Using Alt + R avoids accidentally triggering a browser reload from Ctrl + R.",
      },
      {
        lead: "Precision Scrubbing:",
        text: "Press Shift + → to jump forward 10 seconds or Shift + ← to rewind 10 seconds — ideal for podcasts or catching your favourite chorus.",
      },
      {
        lead: "Volume & Instant Mute:",
        text: "Adjust volume in 5% steps with Ctrl + ↑ / ↓, jump straight to 100% with Ctrl + Shift + ↑, or silence/unmute instantly with M.",
      },
      {
        lead: "Mini Player Overlay:",
        text: "Press Ctrl + M (Cmd + M on Mac) to toggle the compact floating Mini Player when multitasking.",
      },
    ],
  },
  {
    id: "lyrics",
    heading: "6. Synced Lyrics & Full-Screen Mode",
    paragraphs: [
      "Wave Music fetches time-synced LRC lyrics whenever available so you can follow along line by line or jump directly to any verse.",
    ],
    bullets: [
      {
        lead: "Lyrics View (/lyrics):",
        text: "Click the microphone / lyrics icon in the player bar to view live synced lyrics inside the main workspace while keeping sidebars visible.",
      },
      {
        lead: "Full-Screen Lyrics (/full-lyrics):",
        text: "Switch to distraction-free full-screen lyrics for sing-along sessions or ambient desktop displays. Press Esc to close overlays and return quickly.",
      },
      {
        lead: "Tap-to-Seek Lines:",
        text: "On synced tracks, click any lyric line to seek audio straight to that exact moment in the song.",
      },
    ],
  },
  {
    id: "artists-albums-songs",
    heading: "7. Artist, Album, Song & Daily Mix Pages",
    paragraphs: [
      "Every artwork card and credit name in Wave Music is interactive so you can move seamlessly from a single track to the full creative world behind it.",
    ],
    bullets: [
      {
        lead: "Artist Pages (/artist/:id):",
        text: "Click any artist name on Home rows, Search cards, or the Player bar to open their discography, top tracks, and similar artists. Follow them to keep their latest drops in your Library and feed.",
      },
      {
        lead: "Album Pages (/album/:id):",
        text: "View full tracklists, release years, and save complete movie soundtracks, dramas, or studio albums directly into Your Library.",
      },
      {
        lead: "Song Details (/song/:id):",
        text: "Shareable standalone URL for every track — including songs uploaded through Wave Creator Studio — with credits, lyrics preview, and instant play.",
      },
      {
        lead: "Daily Mixes (/mix/:id):",
        text: "Fresh auto-curated playlists blending your frequent artists with adjacent tracks discovered by WaveMusicML.",
      },
    ],
  },
  {
    id: "settings-and-quality",
    heading: "8. Settings, Audio Quality & Performance",
    paragraphs: [
      "Open Settings (/settings) with Ctrl + , (or Ctrl + P) to fine-tune streaming quality, network behaviour, and browser storage.",
    ],
    table: {
      caption: "Settings tips for smoother streaming",
      headers: ["Setting Area", "Recommendation", "Why It Helps"],
      columnWidths: ["w-[26%]", "w-[36%]", "w-[38%]"],
      rows: [
        [
          "Streaming Quality",
          "Use Auto / Adaptive HLS on mobile data, or higher bitrate on Wi-Fi.",
          "Prevents rebuffering during weak network switches while keeping high fidelity when bandwidth is strong.",
        ],
        [
          "Keyboard Shortcuts",
          "Open /keyboard-shortcuts or press Ctrl + / anytime inside the player.",
          "Interactive searchable reference tailored for both Windows and macOS.",
        ],
        [
          "Browser History Nav",
          "Use Alt + ← and Alt + → (Cmd + [ / ] on Mac) to move between pages.",
          "Feels snappy like a native desktop music app.",
        ],
        [
          "Account & Profile",
          "Click your avatar for /profile or Manage Account to update display name and photo.",
          "Keeps your synced playlists and Creator Studio profile linked cleanly.",
        ],
      ],
    },
  },
  {
    id: "creator-studio",
    heading: "9. Creator Studio (Upload Songs)",
    paragraphs: [
      "Want to publish your own original song, cover, Naat, or lo-fi beat? Wave Creator Studio runs in a dedicated standalone tab (/upload-song) so you can upload without interrupting your listening tab.",
    ],
    bullets: [
      {
        lead: "Open in a New Tab:",
        text: "Click Upload Song in the Web Player footer (green link) or Account page footer to launch Creator Studio in its own distraction-free window.",
      },
      {
        lead: "Set Your Artist Profile First:",
        text: "Add your public stage name and short bio via the Artist Profile button — selecting 'My Own Music' then auto-fills attribution automatically.",
      },
      {
        lead: "Supported Master Audio Formats:",
        text: "Upload MP3, WAV, M4A, AAC, FLAC, or OGG files up to 40 MB. Tracks are transcoded automatically to adaptive HLS (.m3u8) and published live to the Wave catalog.",
      },
      {
        lead: "Zero-Storage Cover Art:",
        text: "Paste a direct, publicly accessible HTTPS square image link (500×500 or larger recommended) or pick one of the quick presets.",
      },
      {
        lead: "Daily Upload Quota:",
        text: "Up to 5 tracks per creator in a rolling 24-hour window. Once published, play it right inside Creator Studio or copy the shareable /song/:id link.",
      },
    ],
    cta: {
      label: "Open Wave Creator Studio",
      href: "https://openwavemusic.vercel.app/upload-song",
      external: true,
      secondaryLabel: "Read IP Policy",
      secondaryHref: "/legal/intellectual-property-policy",
    },
  },
  {
    id: "keyboard-shortcuts",
    heading: "10. Essential Keyboard Shortcuts",
    paragraphs: [
      "These shortcuts are verified directly against the active Wave Web Player keyboard engine. Press Ctrl + / (Cmd + / on Mac) inside the player to open the interactive modal anytime.",
    ],
    table: {
      caption: "Verified Wave Music keyboard shortcuts",
      headers: ["Action", "Windows / Linux", "macOS"],
      columnWidths: ["w-[42%]", "w-[29%]", "w-[29%]"],
      rows: [
        ["Play / Pause", "Spacebar", "Spacebar"],
        ["Next / Previous Track", "Ctrl + → / ←", "Cmd + → / ←"],
        ["Seek Forward / Backward (10s)", "Shift + → / ←", "Shift + → / ←"],
        ["Toggle Shuffle", "Ctrl + S (or Alt + S)", "Cmd + S (or Alt + S)"],
        ["Cycle Repeat Mode", "Alt + R (or Ctrl + R)", "Cmd + R (or Alt + R)"],
        ["Volume Up / Down (5%)", "Ctrl + ↑ / ↓", "Cmd + ↑ / ↓"],
        ["Mute / Unmute", "M (or Ctrl + Shift + ↓)", "M (or Cmd + Shift + ↓)"],
        ["Focus Quick Search", "Ctrl + K or Ctrl + L", "Cmd + K or Cmd + L"],
        ["Filter Your Library", "Ctrl + F", "Cmd + F"],
        ["Create New Playlist", "Ctrl + N (or Alt + Shift + N)", "Cmd + N (or Alt + Shift + N)"],
        ["Like / Unlike Active Track", "Alt + Shift + B", "Opt + Shift + B"],
        ["Open Queue & Current Track", "Alt + Shift + J", "Opt + Shift + J"],
        ["Toggle Mini Player", "Ctrl + M", "Cmd + M"],
        ["Open App Settings", "Ctrl + , (or Ctrl + P)", "Cmd + ,"],
        ["Close Modal / Blur Input", "Esc", "Esc"],
        ["Show Shortcuts Help Modal", "Ctrl + /", "Cmd + /"],
      ],
    },
    cta: {
      label: "Open Web Player Shortcuts",
      href: "https://openwavemusic.vercel.app/keyboard-shortcuts",
      external: true,
      secondaryLabel: "Explore How Wave Works",
      secondaryHref: "/how-it-works",
    },
  },
];
