"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { GuidesSubNav } from "@/components/GuidesSubNav";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";
import { WAVE_PLAYER_URL } from "@/lib/waveConfig";

const ACCESSIBILITY_UPDATED = "19 December 2026";
const CONTACT_EMAIL = "wave.music.app@gmail.com";

const FEATURES_ROWS: string[][] = [
  [
    "Keyboard Navigation",
    "Core player controls, search, library jumps, queue focus, shuffle/repeat, and modal dismissal work without a mouse (Space, Ctrl/Cmd + K, Alt + Shift + 0–4, Alt + R/S, Esc, Ctrl + /).",
    "Implemented",
  ],
  [
    "Semantic HTML & ARIA",
    "Pages use semantic landmarks (<header>, <nav>, <main>, <article>, <footer>), descriptive labels, aria-expanded, aria-controls, and dialog/region roles for assistive tools.",
    "Implemented",
  ],
  [
    "Synced Lyrics (Text Alternative)",
    "Timestamped LRC lyrics (/lyrics and /full-lyrics) provide a readable text companion alongside music playback whenever lyrics are available from the catalog.",
    "Catalog Dependent",
  ],
  [
    "Reduced Motion Support",
    "Key interactive transitions (including FAQ accordions) respect the OS/browser prefers-reduced-motion setting via motion-reduce CSS rules.",
    "Partial / Growing",
  ],
  [
    "Visual Contrast & Typography",
    "High-contrast dark surfaces in the Web Player (#121212 / #181818 with white and #1ed760) and crisp light editorial pages (#ffffff with #181818 and #117a37 green links).",
    "Implemented",
  ],
  [
    "Responsive Zoom & Layouts",
    "Layouts adapt across desktop, tablet, and mobile viewports with scrollable tables and accessible text scaling.",
    "Implemented",
  ],
];

const BROWSER_ROWS: string[][] = [
  [
    "Google Chrome / Microsoft Edge",
    "Recommended for desktop/mobile listening, full shortcut support, and PWA installation.",
  ],
  [
    "Apple Safari (macOS / iOS)",
    "Supported with VoiceOver screen reader compatibility and Add to Home Screen support.",
  ],
  [
    "Mozilla Firefox",
    "Supported for playback, synced lyrics, library management, and browser zoom.",
  ],
  [
    "Assistive Tools",
    "Designed to work alongside OS zoom, high-contrast modes, keyboard navigation, NVDA, and VoiceOver.",
  ],
];

export function AccessibilityClient() {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setScrollProgress(ratio * 100);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  const linkClass =
    "text-[#117a37] hover:text-[#0b5a27] hover:underline font-medium transition-colors";

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181818]">
      {/* Reading progress hairline — matches Cookies, Legal & Guides */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#1ed760] z-[60] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar onOpenCookiePrefs={() => setPrefsOpen(true)} />
      <GuidesSubNav />

      {/* Single-Column Editorial Body — matches Cookies & Legal pages */}
      <main className="flex-1 bg-white">
        <article className="max-w-[1170px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
          <div className="max-w-[920px]">
            {/* Title Block */}
            <h1 className="text-[36px] sm:text-[48px] font-black tracking-[-0.03em] leading-[1.1] text-black">
              Accessibility Statement
            </h1>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[15px] text-[#181818]">
                Effective as of {ACCESSIBILITY_UPDATED}
              </p>

              <a
                href={`${WAVE_PLAYER_URL}/keyboard-shortcuts`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4d4d4] hover:border-black bg-[#fafafa] hover:bg-[#f2f2f2] px-4 py-1.5 text-[13px] font-bold text-[#181818] transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#1ed760]" />
                <span>View Keyboard Shortcuts</span>
              </a>
            </div>

            {/* Inline Table of Contents */}
            <nav aria-label="Accessibility sections" className="mt-7 mb-8">
              <ul className="space-y-2.5 text-[15.5px]">
                <li>
                  <a href="#commitment" className={linkClass}>
                    1. Our Commitment to Accessibility
                  </a>
                </li>
                <li>
                  <a href="#features" className={linkClass}>
                    2. Accessibility Features in Wave Music
                  </a>
                </li>
                <li>
                  <a href="#limitations" className={linkClass}>
                    3. Known Limitations
                  </a>
                </li>
                <li>
                  <a href="#compatibility" className={linkClass}>
                    4. Browsers &amp; Assistive Technologies
                  </a>
                </li>
                <li>
                  <a href="#feedback" className={linkClass}>
                    5. Feedback &amp; Reporting Barriers
                  </a>
                </li>
              </ul>
            </nav>

            <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-9">
              Wave Music aims to provide a clean, usable music experience for
              all listeners — including people navigating by keyboard, screen
              reader, browser zoom, or reduced-motion preferences. This
              statement honestly summarizes what is currently supported, known
              limitations, and how to report any accessibility barriers.
            </p>

            {/* Section 1 */}
            <section id="commitment" className="scroll-mt-8 mb-10">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                1. Our Commitment to Accessibility
              </h2>
              <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                <p>
                  Music discovery and playback controls should remain clear,
                  predictable, and operable across devices and input methods.
                  As we improve the Wave Web Player, standalone Creator Studio,
                  and documentation portal, we prioritize semantic markup,
                  keyboard-first workflows, and readable visual contrast.
                </p>
                <p>
                  Wave Music is built as an educational and college project.
                  While we follow core web accessibility best practices, this
                  platform has not undergone a formal third-party WCAG
                  certification audit.
                </p>
              </div>
            </section>

            {/* Section 2: Features Table */}
            <section id="features" className="scroll-mt-8 mb-11">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                2. Accessibility Features in Wave Music
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-5">
                The table below lists accessibility capabilities currently built
                into the Wave Music Web Player and Info Portal.
              </p>

              <div className="my-5 overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <table className="w-full min-w-[620px] border-collapse text-left">
                  <caption className="sr-only">
                    Accessibility features available in Wave Music
                  </caption>
                  <thead>
                    <tr className="bg-[#1ed760] text-black">
                      <th
                        scope="col"
                        className="w-[26%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                      >
                        Feature Area
                      </th>
                      <th
                        scope="col"
                        className="w-[54%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                      >
                        How It Helps
                      </th>
                      <th
                        scope="col"
                        className="w-[20%] px-5 py-4 text-[15px] font-bold align-top"
                      >
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e7eb] bg-white">
                    {FEATURES_ROWS.map((row) => (
                      <tr
                        key={row[0]}
                        className="hover:bg-[#fafafa] transition-colors duration-150"
                      >
                        <td className="px-5 py-5 text-[14.5px] font-bold text-[#111111] border-r border-[#ececec] align-top">
                          {row[0]}
                        </td>
                        <td className="px-5 py-5 text-[14.5px] leading-[1.6] text-[#222222] border-r border-[#ececec] align-top">
                          {row[1]}
                        </td>
                        <td className="px-5 py-5 text-[14.5px] font-medium text-[#117a37] align-top">
                          {row[2]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-[15.5px] leading-[1.68] text-[#222222]">
                For the complete list of verified Windows and macOS keyboard
                shortcuts, see{" "}
                <Link
                  href="/tips-and-tricks#keyboard-shortcuts"
                  className={linkClass}
                >
                  Tips &amp; Tricks — Essential Keyboard Shortcuts
                </Link>
                .
              </p>
            </section>

            {/* Section 3: Known Limitations */}
            <section id="limitations" className="scroll-mt-8 mb-10">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                3. Known Limitations
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-4">
                We prefer to be transparent about areas that still need
                improvement:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[15.5px] leading-[1.68] text-[#222222]">
                <li>
                  <strong className="font-bold text-black">
                    Third-party lyrics availability:{" "}
                  </strong>
                  Synchronized LRC lyrics are fetched dynamically and are not
                  available for every song, podcast, or user-uploaded track.
                </li>
                <li>
                  <strong className="font-bold text-black">
                    Interactive physics showcase:{" "}
                  </strong>
                  The Artist Playground on{" "}
                  <Link href="/about" className={linkClass}>
                    About Wave
                  </Link>{" "}
                  is primarily designed for mouse and pointer interaction.
                </li>
                <li>
                  <strong className="font-bold text-black">
                    Upstream media artwork:{" "}
                  </strong>
                  Album and artist images come from external CDNs and fallback
                  SVGs, so descriptive metadata relies on track/artist titles.
                </li>
                <li>
                  <strong className="font-bold text-black">
                    Reduced motion coverage:{" "}
                  </strong>
                  While newer accordions and components honor{" "}
                  <code className="text-[14px] bg-[#f3f4f6] px-1.5 py-0.5 rounded">
                    prefers-reduced-motion
                  </code>
                  , some ambient animations inside the showcase page are still
                  being refined.
                </li>
              </ul>
            </section>

            {/* Section 4: Browsers & Assistive Technologies */}
            <section id="compatibility" className="scroll-mt-8 mb-11">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                4. Browsers &amp; Assistive Technologies
              </h2>
              <div className="my-5 overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <caption className="sr-only">
                    Supported browsers and assistive tools for Wave Music
                  </caption>
                  <thead>
                    <tr className="bg-[#1ed760] text-black">
                      <th
                        scope="col"
                        className="w-[34%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                      >
                        Browser / Tool
                      </th>
                      <th
                        scope="col"
                        className="w-[66%] px-5 py-4 text-[15px] font-bold align-top"
                      >
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e7eb] bg-white">
                    {BROWSER_ROWS.map((row) => (
                      <tr
                        key={row[0]}
                        className="hover:bg-[#fafafa] transition-colors duration-150"
                      >
                        <td className="px-5 py-4 text-[14.5px] font-bold text-[#111111] border-r border-[#ececec] align-top">
                          {row[0]}
                        </td>
                        <td className="px-5 py-4 text-[14.5px] leading-[1.6] text-[#222222] align-top">
                          {row[1]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 5: Feedback & Reporting Barriers */}
            <section id="feedback" className="scroll-mt-8 mb-10">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                5. Feedback &amp; Reporting Barriers
              </h2>
              <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                <p>
                  If you run into a keyboard trap, missing label, unreadable
                  contrast, or any barrier while using Wave Music, please tell
                  us which page and browser you were using so we can improve it:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong className="font-bold text-black">
                      Feedback Composer:{" "}
                    </strong>
                    <Link href="/contact#feedback" className={linkClass}>
                      Contact Us &amp; Feedback
                    </Link>
                  </li>
                  <li>
                    <strong className="font-bold text-black">
                      Direct Email:{" "}
                    </strong>
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[Wave Music] Accessibility Feedback")}`}
                      className={linkClass}
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </li>
                  <li>
                    <strong className="font-bold text-black">
                      Troubleshooting:{" "}
                    </strong>
                    <Link href="/faq" className={linkClass}>
                      FAQ &amp; Support
                    </Link>{" "}
                    or{" "}
                    <Link href="/legal/cookies-policy" className={linkClass}>
                      Wave Cookie Policy
                    </Link>
                    .
                  </li>
                </ul>
              </div>
            </section>

            {/* Closing Sign-off — matches Cookies & Legal */}
            <p className="text-[15.5px] text-[#222222] mt-10 mb-3">
              We hope you enjoy Wave Music!
            </p>
            <p className="text-[15.5px] text-[#222222] font-medium">
              &copy; Wave Music.
            </p>
          </div>
        </article>
      </main>

      <LegalFooter />
      <ScrollToTopButton />

      {prefsOpen && (
        <CookiePreferencesModal onClose={() => setPrefsOpen(false)} />
      )}
    </div>
  );
}
