"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";
import {
  JIOSAAVN_HERO_SLIDES,
  JIOSAAVN_LEGAL_CARDS,
  MULTILINGUAL_HELLOS,
} from "@/data/jiosaavnAudioData";
import { WAVE_PLAYER_URL } from "@/lib/waveConfig";

const ROTATION_INTERVAL_MS = 3600;
const TYPE_CHAR_MS = 115;
const ERASE_CHAR_MS = 75;
const WORD_HOLD_MS = 750;
const NEXT_WORD_GAP_MS = 180;

function splitGraphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (item) => item.segment);
  }
  return Array.from(text);
}

export function JioSaavnHeroClient() {
  const heroRef = useRef<HTMLElement>(null);
  const welcomeRef = useRef<HTMLElement>(null);
  const helloTimerRef = useRef<number | null>(null);
  const hasPlayedHelloRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [helloIndex, setHelloIndex] = useState(0);
  const [typedText, setTypedText] = useState<string>(MULTILINGUAL_HELLOS[0].text);
  const [isTypingActive, setIsTypingActive] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);
  const [isScrolledInHero, setIsScrolledInHero] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);

  const clearHelloTimer = () => {
    if (helloTimerRef.current !== null) {
      window.clearTimeout(helloTimerRef.current);
      helloTimerRef.current = null;
    }
  };

  const startHelloSequence = useCallback(() => {
    clearHelloTimer();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const last = MULTILINGUAL_HELLOS[MULTILINGUAL_HELLOS.length - 1];
      setHelloIndex(MULTILINGUAL_HELLOS.length - 1);
      setTypedText(last.text);
      setIsTypingActive(false);
      return;
    }

    setIsTypingActive(true);

    const eraseCurrentThenAdvance = (wordIdx: number, charCount: number) => {
      const glyphs = splitGraphemes(MULTILINGUAL_HELLOS[wordIdx].text);
      if (charCount > 0) {
        const nextCount = charCount - 1;
        setTypedText(glyphs.slice(0, nextCount).join(""));
        helloTimerRef.current = window.setTimeout(() => {
          eraseCurrentThenAdvance(wordIdx, nextCount);
        }, ERASE_CHAR_MS);
        return;
      }

      // Pause briefly at empty before typing next language letter-by-letter
      helloTimerRef.current = window.setTimeout(() => {
        const nextWordIdx = wordIdx + 1;
        setHelloIndex(nextWordIdx);
        typeWord(nextWordIdx, 0);
      }, NEXT_WORD_GAP_MS);
    };

    const typeWord = (wordIdx: number, charCount: number) => {
      const glyphs = splitGraphemes(MULTILINGUAL_HELLOS[wordIdx].text);
      if (charCount < glyphs.length) {
        const nextCount = charCount + 1;
        setTypedText(glyphs.slice(0, nextCount).join(""));
        helloTimerRef.current = window.setTimeout(() => {
          typeWord(wordIdx, nextCount);
        }, TYPE_CHAR_MS);
        return;
      }

      // If final English "Hello." finished typing, stop cleanly
      if (wordIdx >= MULTILINGUAL_HELLOS.length - 1) {
        setIsTypingActive(false);
        return;
      }

      // Hold the completed word smoothly, then erase letter-by-letter
      helloTimerRef.current = window.setTimeout(() => {
        eraseCurrentThenAdvance(wordIdx, glyphs.length);
      }, WORD_HOLD_MS);
    };

    // Start gently by erasing initial "Hello." letter-by-letter, or typing from word 0 on replay
    setHelloIndex(0);
    const firstGlyphs = splitGraphemes(MULTILINGUAL_HELLOS[0].text);
    setTypedText(MULTILINGUAL_HELLOS[0].text);
    helloTimerRef.current = window.setTimeout(() => {
      eraseCurrentThenAdvance(0, firstGlyphs.length);
    }, 360);
  }, []);

  // Wait strictly until user scrolls down AND the Welcome section is visible in viewport
  useEffect(() => {
    const checkScrollAndStart = () => {
      if (hasPlayedHelloRef.current) return;
      if (window.scrollY <= 50) return;

      const el = welcomeRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.88 && rect.bottom > 90;
      if (inView) {
        hasPlayedHelloRef.current = true;
        startHelloSequence();
      }
    };

    window.addEventListener("scroll", checkScrollAndStart, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkScrollAndStart);
      clearHelloTimer();
    };
  }, [startHelloSequence]);

  // Continuous auto-play cycle (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % JIOSAAVN_HERO_SLIDES.length);
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  // Scroll listener transitions Navbar from Hero color theme -> crisp white theme once past hero
  useEffect(() => {
    const updateNavTheme = () => {
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      setIsScrolledInHero(window.scrollY > 18);
      setIsPastHero(rect.bottom <= 82);
    };

    updateNavTheme();
    window.addEventListener("scroll", updateNavTheme, { passive: true });
    window.addEventListener("resize", updateNavTheme);
    return () => {
      window.removeEventListener("scroll", updateNavTheme);
      window.removeEventListener("resize", updateNavTheme);
    };
  }, []);

  const activeSlide = JIOSAAVN_HERO_SLIDES[activeIndex];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181818]">
      {/* Fixed Smart Navbar: Hero-colored while in Hero, crisp white once scrolled past */}
      <Navbar
        fixedTop
        theme={isPastHero ? "white" : "transparent"}
        stickyBgHex={
          isScrolledInHero && !isPastHero ? activeSlide.bgHex : undefined
        }
        partnerLogo="jiosaavn"
        onOpenCookiePrefs={() => setPrefsOpen(true)}
      />

      {/* Full-Viewport Morphing Hero matching jiosaavn.com/corporate/ proportions */}
      <section
        ref={heroRef}
        style={{ backgroundColor: activeSlide.bgHex }}
        className="relative overflow-hidden transition-colors duration-700 ease-out text-white h-[620px] sm:h-[670px] lg:h-[690px]"
      >
        {/* Giant Right Visual Stage: Striped Block + Oversized Cutout Extending to Top Edge */}
        <div className="max-w-[1170px] mx-auto px-5 sm:px-8 h-full relative">
          {/* Right Diagonal Striped Pattern & Tall Cutout Portrait */}
          <div className="pointer-events-none absolute inset-y-0 right-0 sm:right-4 lg:right-6 w-[310px] sm:w-[480px] lg:w-[600px] flex items-end justify-end">
            {/* Diagonal Striped Square */}
            <div
              aria-hidden="true"
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, ${activeSlide.stripeHex} 0px, ${activeSlide.stripeHex} 5px, transparent 5px, transparent 12px)`,
              }}
              className="absolute top-[22%] right-[6%] sm:right-[10%] w-[240px] h-[250px] sm:w-[340px] sm:h-[350px] lg:w-[400px] lg:h-[410px] transition-all duration-700 z-[5]"
            />

            {/* Giant Stacked Cutouts rising cleanly up into Navbar zone */}
            <div className="relative w-full h-[92%] sm:h-[96%] z-[15]">
              {JIOSAAVN_HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <img
                    key={slide.id}
                    src={slide.imageUrl}
                    alt={slide.artistName}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className={`absolute bottom-0 right-0 h-full w-full object-contain object-bottom transition-all duration-700 ease-out drop-shadow-[0_18px_36px_rgba(0,0,0,0.22)] ${
                      isCurrent
                        ? "opacity-100 scale-100 translate-y-0"
                        : "opacity-0 scale-95 translate-y-3"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Left Static Editorial Headline ("Music" / "Your Way.") */}
          <div className="relative z-20 pt-[125px] sm:pt-[150px] lg:pt-[165px]">
            <h1 className="select-none">
              <span className="block text-[54px] sm:text-[78px] lg:text-[94px] font-black tracking-[-0.035em] leading-[0.96] text-white">
                Music
              </span>
              <span className="inline-block bg-white px-5 sm:px-7 py-2 sm:py-3 mt-2 sm:mt-3 shadow-[0_18px_44px_rgba(0,0,0,0.14)]">
                <span
                  style={{ color: activeSlide.bgHex }}
                  className="block text-[48px] sm:text-[72px] lg:text-[88px] font-black tracking-[-0.035em] leading-none transition-colors duration-700"
                >
                  Your Way.
                </span>
              </span>
            </h1>
          </div>

          {/* Center Bottom CTA + Tagline + Dots positioned cleanly above horizon */}
          <div className="relative z-30 mt-10 sm:mt-14 lg:mt-16 flex flex-col items-center text-center">
            <a
              href={WAVE_PLAYER_URL}
              style={{ color: activeSlide.bgHex }}
              className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#f7f7f7] px-8 sm:px-11 py-3.5 sm:py-4 text-[16px] sm:text-[18px] font-extrabold shadow-[0_14px_34px_rgba(0,0,0,0.18)] hover:scale-[1.03] transition-all duration-300"
            >
              Start Listening
            </a>

            <p className="mt-3.5 text-[14.5px] sm:text-[17px] font-bold tracking-[-0.01em] text-white">
              8+ crore songs. 320 kbps Audio. Zero Ads.
            </p>

            {/* Interactive Artist Slide Dots */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {JIOSAAVN_HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${slide.artistName}`}
                    title={slide.artistName}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? "w-7 bg-white"
                        : "w-2 bg-white/45 hover:bg-white/80"
                    }`}
                  />
                );
              })}
              <span className="ml-2 text-[11.5px] font-bold uppercase tracking-[0.07em] text-white/90">
                {activeSlide.artistName}
              </span>
            </div>
          </div>
        </div>

        {/* Slanted White Horizon Divider at Bottom of Hero */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-8 sm:h-11 bg-white z-20 pointer-events-none"
          style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
        />
      </section>

      {/* Clean Light Editorial Welcome & Audio Continuation */}
      <main className="flex-1 bg-white">
        {/* Welcome to Wave Music X JioSaavn — Multilingual Animated Hello Section */}
        <section
          ref={welcomeRef}
          className="w-full bg-[#f7f7f7] border-b border-[#ececec] py-20 sm:py-28 px-5 sm:px-8 text-center"
        >
          <div className="max-w-[740px] mx-auto">
            {(() => {
              const currentHello = MULTILINGUAL_HELLOS[helloIndex];
              const isFinishedOnEnglish =
                helloIndex === MULTILINGUAL_HELLOS.length - 1;
              const helloColor =
                helloIndex > 0 && !isFinishedOnEnglish
                  ? activeSlide.bgHex
                  : "#45494e";

              return (
                <>
                  <button
                    type="button"
                    onClick={startHelloSequence}
                    title="Replay multilingual greeting"
                    aria-label={`${currentHello.text} (${currentHello.lang}) — Click to replay`}
                    style={{ color: helloColor }}
                    className="inline-flex items-center justify-center min-h-[76px] sm:min-h-[90px] text-[52px] sm:text-[68px] font-normal tracking-[-0.025em] leading-[1.15] transition-colors duration-300 cursor-pointer focus:outline-none"
                  >
                    <span
                      dir={currentHello.dir || "ltr"}
                      lang={currentHello.lang}
                      className="inline-block whitespace-nowrap min-h-[1.15em]"
                    >
                      {typedText}
                    </span>
                    {isTypingActive && (
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: helloColor }}
                        className="inline-block w-[2.5px] h-[44px] sm:h-[58px] ml-1 rounded-full animate-pulse transition-colors duration-300"
                      />
                    )}
                  </button>

                  <div
                    aria-hidden="true"
                    style={{ backgroundColor: helloColor }}
                    className="w-7 h-[1.5px] mx-auto my-6 sm:my-7 transition-colors duration-300"
                  />
                </>
              );
            })()}

            <h2 className="text-[19px] sm:text-[21px] font-bold tracking-[-0.015em] text-[#52565a]">
              Welcome to Wave Music &times; JioSaavn
            </h2>

            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.72] text-[#5f6368] max-w-[680px] mx-auto font-normal">
              With 8+ crore tracks across 16 languages, JioSaavn brings you a
              personalised listening experience. From Bollywood blockbusters to
              indie discoveries, desi beats to global hits, podcasts and
              playlists to JioTunes, everything reflects how India listens today
            </p>
          </div>
        </section>

        <div className="max-w-[1170px] mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#117a37] mb-2">
                Wave Music &times; JioSaavn Audio Engine
              </p>
              <h2 className="text-[28px] sm:text-[36px] font-black tracking-[-0.025em] text-black">
                Direct 320 kbps CDN streaming with zero video bloat.
              </h2>
              <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#535353] max-w-[660px]">
                Every track streams directly through our encrypted server-side
                token pipeline — preserving studio fidelity while eliminating video
                extraction delays and ad interruptions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/how-it-works"
                className="rounded-full bg-[#1ed760] hover:bg-[#19c354] px-5 py-2.5 text-[14px] font-bold text-black transition-colors"
              >
                How Wave Works
              </Link>
              <Link
                href="/docs"
                className="rounded-full border border-[#d4d4d4] hover:border-black px-5 py-2.5 text-[14px] font-bold text-[#181818] transition-colors"
              >
                Read Docs
              </Link>
            </div>
          </div>

          {/* Crisp Green-Header Bitrate & Pipeline Overview Table */}
          <div className="overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <caption className="sr-only">
                JioSaavn Audio Streaming Tiers in Wave Music
              </caption>
              <thead>
                <tr className="bg-[#1ed760] text-black">
                  <th
                    scope="col"
                    className="w-[24%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                  >
                    Audio Tier
                  </th>
                  <th
                    scope="col"
                    className="w-[24%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                  >
                    Bitrate &amp; Format
                  </th>
                  <th
                    scope="col"
                    className="w-[52%] px-5 py-4 text-[15px] font-bold align-top"
                  >
                    How Adaptive Bitrate Handles It
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e7eb] bg-white">
                <tr className="hover:bg-[#fafafa] transition-colors">
                  <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] font-bold text-[#111111]">
                    Studio Master
                  </td>
                  <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] text-[#222222]">
                    320 kbps AAC / MP4
                  </td>
                  <td className="px-5 py-5 text-[14.5px] text-[#222222]">
                    Selected automatically on Wi-Fi or fast 4G/5G links for crisp
                    highs and full dynamic range.
                  </td>
                </tr>
                <tr className="hover:bg-[#fafafa] transition-colors">
                  <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] font-bold text-[#111111]">
                    Balanced High
                  </td>
                  <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] text-[#222222]">
                    160 kbps AAC / HLS
                  </td>
                  <td className="px-5 py-5 text-[14.5px] text-[#222222]">
                    Default mobile everyday clarity managed smoothly by{" "}
                    <code className="font-mono text-[13px]">abrPolicy</code> and{" "}
                    <code className="font-mono text-[13px]">dualAudioEngine</code>.
                  </td>
                </tr>
                <tr className="hover:bg-[#fafafa] transition-colors">
                  <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] font-bold text-[#111111]">
                    Data Saver
                  </td>
                  <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] text-[#222222]">
                    96 kbps Stream
                  </td>
                  <td className="px-5 py-5 text-[14.5px] text-[#222222]">
                    Keeps continuous music playback alive without buffering drops on
                    congested cellular networks.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Legal & Policy Showcase Cards (matching Reference Card Grid) + Project Notice */}
        <section
          aria-label="Legal policies and project notice"
          className="w-full bg-[#f4f4f4] border-t border-[#e8e8e8] py-16 sm:py-24 px-5 sm:px-8"
        >
          <div className="max-w-[1170px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {JIOSAAVN_LEGAL_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="bg-white p-8 sm:p-10 shadow-[0_12px_36px_rgba(0,0,0,0.06)] hover:shadow-[0_18px_46px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.02em] text-[#3a3d40] mb-4">
                      {card.title}
                    </h3>
                    <p className="text-[15px] leading-[1.68] text-[#55595c] mb-8">
                      {card.description}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-2 rounded-full border border-[#8e9297] hover:border-[#181818] hover:bg-[#181818] hover:text-white px-6 py-2.5 text-[14.5px] font-medium text-[#4a4e54] transition-all duration-200"
                    >
                      <span>{card.ctaLabel}</span>
                      <span aria-hidden="true" className="text-[16px] leading-none">
                        &rsaquo;
                      </span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* College & Academic Project Note */}
            <div className="max-w-[920px] mx-auto mt-12 rounded-lg border border-[#e0e3e7] bg-white px-6 sm:px-8 py-5 text-center shadow-[0_6px_20px_rgba(0,0,0,0.03)]">
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-[#117a37] mb-1.5">
                Note &bull; College &amp; Educational Project
              </p>
              <p className="text-[14px] sm:text-[14.5px] leading-[1.65] text-[#55595c]">
                Wave Music is created strictly for college academic and software
                engineering project purposes to demonstrate modern audio streaming,
                adaptive recommendations, and web interface design. It is 100%
                non-commercial, free, and ad-free, and is not officially affiliated
                with JioSaavn or any commercial streaming entity. All trademarks,
                artist names, and imagery belong to their respective owners.
              </p>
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
