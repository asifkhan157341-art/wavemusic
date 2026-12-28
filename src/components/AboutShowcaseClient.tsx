"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";
import { AntigravityParticleCanvas } from "@/components/AntigravityParticleCanvas";
import { ArtistMarqueeSection } from "@/components/ArtistMarqueeSection";
import { FloatingZeroGCardsField } from "@/components/FloatingZeroGCardsField";
import { ArtistPlayground } from "@/components/ArtistPlayground";
import { WAVE_PLAYER_URL } from "@/lib/waveConfig";

interface PerspectiveCard3DProps {
  children: React.ReactNode;
  className?: string;
}

function PerspectiveCard3D({ children, className = "" }: PerspectiveCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      !cardRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / Math.max(rect.width, 1)) * 100;
    const py = (y / Math.max(rect.height, 1)) * 100;

    // Gentle 3D tilt clamped within +-6.5deg
    const rotateY = ((x / Math.max(rect.width, 1)) - 0.5) * 13;
    const rotateX = (0.5 - (y / Math.max(rect.height, 1))) * 13;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlowPos({ x: px, y: py, active: true });
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: glowPos.active
          ? "transform 120ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
      }}
      className={`relative rounded-2xl border border-white/10 bg-[#0d1016]/85 backdrop-blur-xl overflow-hidden ${className}`}
    >
      {/* Cursor-tracked 3D Specular Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glowPos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${glowPos.x}% ${glowPos.y}%, rgba(30, 215, 96, 0.14), rgba(96, 165, 250, 0.06) 40%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

const EXPERIENCE_PILLARS = [
  {
    badge: "STREAMING CORE",
    title: "Zero-Latency Audio Engine",
    body: "Dual Audio preloading paired with HLS adaptive bitrate switching keeps playback smooth across Wi-Fi and mobile connections.",
    accent: "from-[#1ed760]/25 to-transparent",
    dot: "bg-[#1ed760]",
  },
  {
    badge: "PERSONALISATION",
    title: "3-Layer Smart Taste Engine",
    body: "Distinguishes long-term Primary Language from active listening sessions so Home shelves evolve smoothly without jarring switches.",
    accent: "from-[#60a5fa]/25 to-transparent",
    dot: "bg-[#60a5fa]",
  },
  {
    badge: "LYRICS & VISUALS",
    title: "Karaoke LRC & Ambient Color",
    body: "Timestamped lyrics synchronise word-by-word alongside artwork-sampled dynamic gradients on desktop and mobile views.",
    accent: "from-[#a78bfa]/25 to-transparent",
    dot: "bg-[#a78bfa]",
  },
  {
    badge: "AI DISCOVERY",
    title: "Emilia AI & Bilingual Search",
    body: "Python FastAPI recommendation models and cross-language query matching surface tracks across Hindi, English, Punjabi, and more.",
    accent: "from-[#34d399]/25 to-transparent",
    dot: "bg-[#34d399]",
  },
  {
    badge: "SYNC & CONTINUITY",
    title: "Cloud Queue & MongoDB Sync",
    body: "Start listening instantly as a guest, then sign in with Google to sync liked songs, custom playlists, and queues across devices.",
    accent: "from-[#38bdf8]/25 to-transparent",
    dot: "bg-[#38bdf8]",
  },
  {
    badge: "PRIVACY FIRST",
    title: "100% Free & Zero Ad Trackers",
    body: "Built without third-party ad surveillance or paywalls — putting sound quality, speed, and listener privacy at the centre.",
    accent: "from-[#f472b6]/25 to-transparent",
    dot: "bg-[#f472b6]",
  },
];

const STAGE_TABS = [
  {
    id: "player",
    label: "Listening Experience",
    headline: "Studio Clarity, Zero Friction",
    description:
      "Every control responds instantaneously — from Dynamic Island media pills and keyboard shortcuts to seamless queue continuation and offline-capable browser storage.",
    metrics: [
      { label: "Peak Bitrate", value: "320 kbps AAC / HLS" },
      { label: "Ad Interruptions", value: "0 Ads" },
      { label: "Audio Engines", value: "Dual + ABR Policy" },
    ],
  },
  {
    id: "taste",
    label: "Smart Taste Engine",
    headline: "Adaptive Recommendations Without Noise",
    description:
      "Your Heavy Rotation, Daily Mixes, and Artist Stations rank tracks using completion rate, repeat plays, likes, and hysteresis language scoring rather than random guesses.",
    metrics: [
      { label: "Language Layers", value: "Live + Profile + Region" },
      { label: "AI Bridge", value: "FastAPI + ML Models" },
      { label: "Search Scope", value: "Cross-Language" },
    ],
  },
  {
    id: "privacy",
    label: "Zero-Ad Privacy",
    headline: "Local-First Control, Optional Cloud Sync",
    description:
      "No third-party ad networks, no Meta Pixel, and no selling listening history. Manage consent anytime or explore every data table transparently.",
    metrics: [
      { label: "Ad Networks", value: "None" },
      { label: "Auth Standard", value: "Google OAuth + JWT" },
      { label: "Creator Media", value: "Cloudinary CDN" },
    ],
  },
] as const;

export function AboutShowcaseClient() {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [activeStageTab, setActiveStageTab] = useState<
    (typeof STAGE_TABS)[number]["id"]
  >("player");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(
        Math.min(1, Math.max(0, window.scrollY / docHeight)) * 100
      );
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const currentStage =
    STAGE_TABS.find((t) => t.id === activeStageTab) || STAGE_TABS[0];

  return (
    <div className="min-h-screen flex flex-col bg-[#050608] text-white selection:bg-[#1ed760] selection:text-black">
      {/* Top Emerald Reading Hairline */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#1ed760] z-[60] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar onOpenCookiePrefs={() => setPrefsOpen(true)} />

      <main className="flex-1 overflow-x-hidden">
        {/* HERO — Antigravity-inspired 3D Interactive Particle Field */}
        <section className="relative min-h-[84vh] flex flex-col items-center justify-center px-5 sm:px-8 py-20 overflow-hidden border-b border-white/10">
          {/* Ambient Depth Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(30,215,96,0.16)_0%,rgba(59,130,246,0.08)_45%,transparent_72%)] blur-2xl"
          />

          {/* Live 3D Particle Repulsion Canvas */}
          <AntigravityParticleCanvas />

          <div className="relative z-10 max-w-[920px] mx-auto text-center">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-4 py-1.5 text-[12.5px] font-semibold tracking-[0.03em] text-[#e4e4e7] mb-7">
              <span className="w-2 h-2 rounded-full bg-[#1ed760] shadow-[0_0_10px_#1ed760]" />
              <span>Wave Music Platform • Weightless Audio Streaming</span>
            </div>

            <h1 className="text-[42px] sm:text-[62px] lg:text-[74px] font-black tracking-[-0.04em] leading-[1.03] text-white">
              Experience Music
              <span className="block bg-gradient-to-r from-[#1ed760] via-[#6ee7b7] to-[#60a5fa] bg-clip-text text-transparent pb-1">
                With Zero Friction.
              </span>
            </h1>

            <p className="mt-6 max-w-[660px] mx-auto text-[17px] sm:text-[19px] leading-[1.65] text-[#a1a1aa]">
              Wave Music combines studio-grade adaptive streaming, real-time synced
              lyrics, and intelligent taste discovery in a 100% free, ad-free web
              player engineered for speed and listener privacy.
            </p>

            {/* Google Antigravity Clean Pill CTAs */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={WAVE_PLAYER_URL}
                className="inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-[#1ed760] text-black font-bold text-[15px] px-7 py-3.5 transition-all duration-200 shadow-[0_10px_32px_rgba(255,255,255,0.12)] hover:shadow-[0_12px_36px_rgba(30,215,96,0.3)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span>Open Web Player</span>
              </a>

              <Link
                href="/about#artist-playground"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#1ed760] bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-md text-white font-bold text-[15px] px-7 py-3.5 transition-all duration-200"
              >
                <span>Play with Artists</span>
                <span aria-hidden="true">&darr;</span>
              </Link>

              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 hover:border-white/50 bg-transparent text-[#d4d4d8] hover:text-white font-semibold text-[15px] px-6 py-3.5 transition-all duration-200"
              >
                <span>Wave Docs</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Subtle Floating Highlights Strip */}
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-[780px] mx-auto">
              {[
                { val: "320 kbps", label: "Adaptive Bitrate" },
                { val: "100%", label: "Free & Ad-Free" },
                { val: "3-Layer", label: "Language Taste" },
                { val: "Local + Cloud", label: "Instant Sync" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md px-4 py-3.5 text-center"
                >
                  <div className="text-[18px] sm:text-[20px] font-black text-white">
                    {stat.val}
                  </div>
                  <div className="text-[12px] font-medium text-[#9ca3af] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2 — Animated Dual Artist Portrait Rows */}
        <ArtistMarqueeSection />

        {/* SECTION 3 — 3D Weightless Cursor-Reactive Micro-Cards */}
        <FloatingZeroGCardsField />

        {/* SECTION 4 — Interactive Play with Artists Physics Sandbox */}
        <ArtistPlayground />

        {/* SECTION 5 — 3D Tilt Interactive Feature Cards */}
        <section
          id="features"
          className="relative max-w-[1220px] mx-auto px-5 sm:px-8 py-20 sm:py-24 scroll-mt-8"
        >
          <div className="max-w-[680px] mb-12">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#1ed760] mb-3">
              Engineered for Listeners &amp; Creators
            </p>
            <h2 className="text-[32px] sm:text-[44px] font-black tracking-[-0.03em] leading-[1.1] text-white">
              Built like a desktop instrument inside the open web.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#a1a1aa]">
              Move your cursor over any pillar below — Wave pairs clean minimalist
              ergonomics with resilient streaming engines under the hood.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERIENCE_PILLARS.map((card) => (
              <PerspectiveCard3D key={card.title} className="p-7">
                <div
                  aria-hidden="true"
                  className={`h-1 w-14 rounded-full bg-gradient-to-r ${card.accent} mb-5`}
                />
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#9ca3af] mb-2.5">
                  <span className={`w-2 h-2 rounded-full ${card.dot}`} />
                  <span>{card.badge}</span>
                </div>
                <h3 className="text-[20px] font-extrabold tracking-[-0.02em] text-white mb-2.5">
                  {card.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-[#a1a1aa]">
                  {card.body}
                </p>
              </PerspectiveCard3D>
            ))}
          </div>
        </section>

        {/* SECTION 3 — 3D Depth Stage ("Wave Mission Control") */}
        <section
          id="platform"
          className="relative border-y border-white/10 bg-[#080a0f] py-20 sm:py-24 px-5 sm:px-8 scroll-mt-8"
        >
          <div className="max-w-[1220px] mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-[640px]">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#60a5fa] mb-3">
                  Interactive Platform Stage
                </p>
                <h2 className="text-[30px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.1] text-white">
                  One fluid flow from search to lossless audio.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Wave platform highlights"
                className="inline-flex flex-wrap gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1.5"
              >
                {STAGE_TABS.map((tab) => {
                  const selected = tab.id === activeStageTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveStageTab(tab.id)}
                      className={`rounded-full px-4 py-2 text-[13px] font-bold transition-all cursor-pointer ${
                        selected
                          ? "bg-[#1ed760] text-black shadow-sm"
                          : "text-[#b3b3b3] hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <PerspectiveCard3D className="p-6 sm:p-10 bg-gradient-to-br from-[#0e121a] via-[#0b0e14] to-[#08090d]">
              <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.95fr] gap-8 items-center">
                <div>
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#1ed760] mb-3">
                    {currentStage.label}
                  </span>
                  <h3 className="text-[26px] sm:text-[34px] font-black tracking-[-0.025em] text-white mb-4">
                    {currentStage.headline}
                  </h3>
                  <p className="text-[15.5px] leading-[1.7] text-[#b4b7c0] mb-7">
                    {currentStage.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href="/docs/architecture"
                      className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-[#1ed760] hover:text-black px-5 py-2.5 text-[13.5px] font-bold text-white transition-colors"
                    >
                      <span>View Architecture in Wave Docs</span>
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                    <Link
                      href="/docs/technologies"
                      className="text-[13.5px] font-bold text-[#1ed760] hover:underline"
                    >
                      Inspect Full Stack &amp; Libraries
                    </Link>
                  </div>
                </div>

                {/* Elevated 3D Inner Visual Stack */}
                <div className="space-y-3.5">
                  {currentStage.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4"
                    >
                      <span className="text-[13.5px] font-medium text-[#9ca3af]">
                        {metric.label}
                      </span>
                      <span className="text-[15px] font-extrabold text-white">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </PerspectiveCard3D>
          </div>
        </section>

        {/* SECTION 4 — Reserved Team & Team Members Slots (Awaiting Real User Data) */}
        <section
          id="team"
          className="max-w-[1220px] mx-auto px-5 sm:px-8 py-20 sm:py-24 scroll-mt-8"
        >
          <div className="max-w-[660px] mb-10">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#1ed760] mb-3">
              People Behind Wave Music
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-black tracking-[-0.03em] text-white">
              Team &amp; Team Members
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#a1a1aa]">
              Dedicated slots reserved below for our team story and individual creator
              profiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PerspectiveCard3D className="p-7 border-dashed border-white/20">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#1ed760] mb-2">
                Section 1 • Reserved Slot
              </p>
              <h3 className="text-[22px] font-black text-white mb-2.5">
                Our Team
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[#9ca3af]">
                Team introduction, engineering mission, and collaboration story will be
                populated here once team details are added.
              </p>
            </PerspectiveCard3D>

            <PerspectiveCard3D className="p-7 border-dashed border-white/20">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#60a5fa] mb-2">
                Section 2 • Reserved Slot
              </p>
              <h3 className="text-[22px] font-black text-white mb-2.5">
                Team Members
              </h3>
              <p className="text-[14.5px] leading-[1.65] text-[#9ca3af]">
                Individual contributor cards (Photo, Name, Role, Bio, and Links) will
                render here once member profiles are provided.
              </p>
            </PerspectiveCard3D>
          </div>
        </section>

        {/* SECTION 5 — Closing Antigravity CTA */}
        <section className="border-t border-white/10 bg-[#07090d] py-16 sm:py-20 px-5 sm:px-8">
          <div className="max-w-[900px] mx-auto text-center">
            <h2 className="text-[28px] sm:text-[38px] font-black tracking-[-0.03em] text-white">
              Explore the sound, or inspect every line under the hood.
            </h2>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href={WAVE_PLAYER_URL}
                className="rounded-full bg-[#1ed760] hover:bg-[#19c354] text-black font-bold text-[14.5px] px-6 py-3 transition-colors"
              >
                Launch Wave Player
              </a>
              <Link
                href="/docs"
                className="rounded-full border border-white/20 hover:border-white text-white font-bold text-[14.5px] px-6 py-3 transition-colors"
              >
                Read Wave Docs
              </Link>
              <Link
                href="/legal/privacy-policy"
                className="rounded-full border border-white/15 hover:border-[#1ed760] text-[#d4d4d8] hover:text-white font-semibold text-[14.5px] px-6 py-3 transition-colors"
              >
                Privacy &amp; Legal Center
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LegalFooter />
      <ScrollToTopButton />

      {prefsOpen && (
        <CookiePreferencesModal onClose={() => setPrefsOpen(false)} />
      )}
    </div>
  );
}
