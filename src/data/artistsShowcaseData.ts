export interface ShowcaseArtistSong {
  id: string;
  title: string;
  image: string;
  album: string;
}

export interface ShowcaseArtist {
  id: string;
  name: string;
  tag: string;
  image: string;
  accentHex: string;
  songs: ShowcaseArtistSong[];
}

export const SHOWCASE_ARTISTS: ShowcaseArtist[] = [
  {
    id: "459320",
    name: "Arijit Singh",
    tag: "Hindi • Soul & Romance",
    image: "https://c.saavncdn.com/artists/Arijit_Singh_004_20241118063717_250x250.jpg",
    accentHex: "#1ed760",
    songs: [
      {
        id: "QcfFd62t",
        title: 'Tu Mil Jaaye (From "KING")',
        image: "https://c.saavncdn.com/320/Tu-Mil-Jaaye-From-KING-Hindi-2026-20261031131042-500x500.jpg",
        album: 'Tu Mil Jaaye (From "KING")',
      },
      {
        id: "YiVML4Zo",
        title: 'Gehra Hua (From "Dhurandhar")',
        image: "https://c.saavncdn.com/450/Gehra-Hua-From-Dhurandhar-Hindi-2025-20251205154217-500x500.jpg",
        album: 'Gehra Hua (From "Dhurandhar")',
      },
      {
        id: "DHA4PFZA",
        title: 'Mangal Rang (From "Ramayana")',
        image: "https://c.saavncdn.com/316/Mangal-Rang-From-Ramayana-Hindi-2026-20261024141033-500x500.jpg",
        album: 'Mangal Rang (From "Ramayana")',
      },
    ],
  },
  {
    id: "615155",
    name: "The Weeknd",
    tag: "English • Synthpop & R&B",
    image: "https://c.saavncdn.com/artists/The_Weeknd_002_20241003071400_250x250.jpg",
    accentHex: "#ef4444",
    songs: [
      {
        id: "Paem2Kf1",
        title: "Starboy",
        image: "https://c.saavncdn.com/372/Starboy-English-2016-20261007033842-500x500.jpg",
        album: "Starboy",
      },
      {
        id: "_USBFrLJ",
        title: "São Paulo",
        image: "https://c.saavncdn.com/681/S-o-Paulo-English-2025-20250919103533-500x500.jpg",
        album: "São Paulo",
      },
      {
        id: "TcDP-KUl",
        title: "The Highlights",
        image: "https://c.saavncdn.com/396/The-Highlights-English-2021-20240207045714-500x500.jpg",
        album: "The Highlights",
      },
    ],
  },
  {
    id: "468245",
    name: "Diljit Dosanjh",
    tag: "Punjabi • Global Pop",
    image: "https://c.saavncdn.com/artists/Diljit_Dosanjh_005_20231025073054_250x250.jpg",
    accentHex: "#f59e0b",
    songs: [
      {
        id: "dmP9KfvQ",
        title: "Hass Hass",
        image: "https://c.saavncdn.com/245/Hass-Hass-English-2023-20231026170517-500x500.jpg",
        album: "Hass Hass",
      },
      {
        id: "prDUIXd_",
        title: "POKITO",
        image: "https://c.saavncdn.com/153/LA-POSTAL-Spanish-2026-20261105073450-500x500.jpg",
        album: "LA POSTAL",
      },
      {
        id: "T3JBuGjG",
        title: "Born to Shine",
        image: "https://c.saavncdn.com/945/Route-66-Punjabi-2021-20240708055109-500x500.jpg",
        album: "Route 66",
      },
    ],
  },
  {
    id: "565990",
    name: "Taylor Swift",
    tag: "English • Pop Anthems",
    image: "https://c.saavncdn.com/artists/Taylor_Swift_003_20200226074119_250x250.jpg",
    accentHex: "#ec4899",
    songs: [
      {
        id: "ZdcslMe3",
        title: "The Fate of Ophelia",
        image: "https://c.saavncdn.com/126/The-Life-of-a-Showgirl-English-2025-20251003103620-500x500.jpg",
        album: "The Life of a Showgirl",
      },
      {
        id: "0jW_UFcm",
        title: "Lover (Remix)",
        image: "https://c.saavncdn.com/219/Lover-Remix--English-2019-20191113031000-500x500.jpg",
        album: "Lover (Remix)",
      },
      {
        id: "BrBSl4PF",
        title: "Lover",
        image: "https://c.saavncdn.com/228/Lover-English-2019-20250731010741-500x500.jpg",
        album: "Lover",
      },
    ],
  },
  {
    id: "455130",
    name: "Shreya Ghoshal",
    tag: "Hindi • Melodic Classic",
    image: "https://c.saavncdn.com/artists/Shreya_Ghoshal_007_20241101074144_250x250.jpg",
    accentHex: "#a78bfa",
    songs: [
      {
        id: "28jj34zj",
        title: 'Ji Ji Re Ji (From "Eetha")',
        image: "https://c.saavncdn.com/881/Ji-Ji-Re-Ji-From-Eetha-Hindi-2026-20261117110734-500x500.jpg",
        album: 'Ji Ji Re Ji (From "Eetha")',
      },
      {
        id: "DHA4PFZA",
        title: 'Mangal Rang (From "Ramayana")',
        image: "https://c.saavncdn.com/316/Mangal-Rang-From-Ramayana-Hindi-2026-20261024141033-500x500.jpg",
        album: 'Mangal Rang (From "Ramayana")',
      },
      {
        id: "-RVaIJdW",
        title: "KALYANI (Remix)",
        image: "https://c.saavncdn.com/050/Hit-Songs-Malayalam-Malayalam-2026-20260724210707-500x500.jpg",
        album: "Hit Songs Malayalam",
      },
    ],
  },
  {
    id: "697691",
    name: "Karan Aujla",
    tag: "Punjabi • Hip-Hop",
    image: "https://c.saavncdn.com/artists/Karan_Aujla_005_20260925061936_250x250.jpg",
    accentHex: "#38bdf8",
    songs: [
      {
        id: "AhkSYQEF",
        title: "Ashke",
        image: "https://c.saavncdn.com/918/AUJLA-SZN-1-Punjabi-2026-20261113120109-500x500.jpg",
        album: "AUJLA SZN 1",
      },
      {
        id: "VD-330VU",
        title: "Straight Up",
        image: "https://c.saavncdn.com/918/AUJLA-SZN-1-Punjabi-2026-20261113120109-500x500.jpg",
        album: "AUJLA SZN 1",
      },
      {
        id: "X1qxz-Cc",
        title: "Boyfriend",
        image: "https://c.saavncdn.com/621/P-POP-CULTURE-Punjabi-2025-20250820043757-500x500.jpg",
        album: "P-POP CULTURE",
      },
    ],
  },
  {
    id: "1918741",
    name: "Billie Eilish",
    tag: "English • Alt & Indie",
    image: "https://c.saavncdn.com/artists/Billie_Eilish_20190211151539_250x250.jpg",
    accentHex: "#22d3ee",
    songs: [
      {
        id: "JR8ew5Yw",
        title: "BIRDS OF A FEATHER",
        image: "https://c.saavncdn.com/707/HIT-ME-HARD-AND-SOFT-English-2024-20240517063536-500x500.jpg",
        album: "HIT ME HARD AND SOFT",
      },
      {
        id: "foTfmfuC",
        title: "WILDFLOWER",
        image: "https://c.saavncdn.com/707/HIT-ME-HARD-AND-SOFT-English-2024-20240517063536-500x500.jpg",
        album: "HIT ME HARD AND SOFT",
      },
      {
        id: "vXGLrsk-",
        title: "lovely",
        image: "https://c.saavncdn.com/947/lovely-English-2018-20180418150240-500x500.jpg",
        album: "lovely",
      },
    ],
  },
  {
    id: "1274170",
    name: "Dua Lipa",
    tag: "English • Dance Pop",
    image: "https://c.saavncdn.com/artists/Dua_Lipa_004_20231120090922_250x250.jpg",
    accentHex: "#fb7185",
    songs: [
      {
        id: "3IoDK8qI",
        title: "Levitating",
        image: "https://c.saavncdn.com/665/Future-Nostalgia-English-2020-20260306223201-500x500.jpg",
        album: "Future Nostalgia",
      },
      {
        id: "FH9dQInl",
        title: "One Kiss",
        image: "https://c.saavncdn.com/360/One-Kiss-English-2018-20180406033301-500x500.jpg",
        album: "One Kiss",
      },
      {
        id: "eDfxPtuK",
        title: "Training Season",
        image: "https://c.saavncdn.com/062/Training-Season-English-2024-20240220134756-500x500.jpg",
        album: "Training Season",
      },
    ],
  },
  {
    id: "681966",
    name: "AP Dhillon",
    tag: "Punjabi • Synth & Trap",
    image: "https://c.saavncdn.com/artists/AP_Dhillon_004_20251023102150_250x250.jpg",
    accentHex: "#10b981",
    songs: [
      {
        id: "PfcG4gJU",
        title: "Excuses",
        image: "https://c.saavncdn.com/890/Excuses-English-2021-20210930112054-500x500.jpg",
        album: "Excuses",
      },
      {
        id: "pAWzfxqU",
        title: "Thodi Si Daaru",
        image: "https://c.saavncdn.com/587/Thodi-Si-Daaru-Punjabi-2025-20250717063530-500x500.jpg",
        album: "Thodi Si Daaru",
      },
      {
        id: "fHcI5Kka",
        title: "With You",
        image: "https://c.saavncdn.com/671/First-of-a-Kind-From-the-Amazon-Original-Series-Punjabi-2023-20230904091351-500x500.jpg",
        album: "First of a Kind",
      },
    ],
  },
  {
    id: "456323",
    name: "Pritam",
    tag: "Hindi • Soundtracks",
    image: "https://c.saavncdn.com/artists/Pritam_Chakraborty-20170711073326_250x250.jpg",
    accentHex: "#60a5fa",
    songs: [
      {
        id: "VQp1eXug",
        title: "Zara Sa",
        image: "https://c.saavncdn.com/801/Jannat-Hindi-2008-20190629135803-500x500.jpg",
        album: "Jannat",
      },
      {
        id: "LYBC0vEH",
        title: "Tera Mera Rishta",
        image: "https://c.saavncdn.com/114/Tera-Mera-Rishta-New-Version-From-Awarapan-2-Hindi-2026-20260929184241-500x500.jpg",
        album: "Awarapan 2",
      },
      {
        id: "zekEI3N6",
        title: "Ae Dil Hai Mushkil",
        image: "https://c.saavncdn.com/257/Ae-Dil-Hai-Mushkil-Hindi-2016-500x500.jpg",
        album: "Ae Dil Hai Mushkil",
      },
    ],
  },
  {
    id: "575153",
    name: "Coldplay",
    tag: "English • Alternative Rock",
    image: "https://c.saavncdn.com/artists/Coldplay_002_20241003070447_250x250.jpg",
    accentHex: "#3b82f6",
    songs: [
      {
        id: "rcfx8i4G",
        title: "Something Just Like This",
        image: "https://c.saavncdn.com/211/Memories-Do-Not-Open-English-2017-500x500.jpg",
        album: "Memories...Do Not Open",
      },
      {
        id: "j5-V3BSp",
        title: "Hymn for the Weekend",
        image: "https://c.saavncdn.com/141/A-Head-Full-of-Dreams-English-2015-20201104170723-500x500.jpg",
        album: "A Head Full of Dreams",
      },
      {
        id: "CI0JYs8W",
        title: "A Sky Full of Stars",
        image: "https://c.saavncdn.com/977/A-Sky-Full-of-Stars-English-2014-20201104171018-500x500.jpg",
        album: "A Sky Full of Stars",
      },
    ],
  },
  {
    id: "456863",
    name: "Badshah",
    tag: "Hindi • Club & Hip-Hop",
    image: "https://c.saavncdn.com/artists/Badshah_006_20241118064015_250x250.jpg",
    accentHex: "#f97316",
    songs: [
      {
        id: "Eea4UQ3g",
        title: "Mahiya",
        image: "https://c.saavncdn.com/958/Mahiya-Hindi-2026-20261102232738-500x500.jpg",
        album: "Mahiya",
      },
      {
        id: "9xnr1G5u",
        title: "Kala Chashma",
        image: "https://c.saavncdn.com/279/Baar-Baar-Dekho-Hindi-2016-20181205114400-500x500.jpg",
        album: "Baar Baar Dekho",
      },
      {
        id: "lrS3vdPs",
        title: "Banger",
        image: "https://c.saavncdn.com/984/Banger-Hindi-2026-20260808053559-500x500.jpg",
        album: "Banger",
      },
    ],
  },
];
