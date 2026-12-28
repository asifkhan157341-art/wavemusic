"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";
import {
  HOW_IT_WORKS_SECTIONS,
  HOW_IT_WORKS_TOC,
  HOW_IT_WORKS_UPDATED,
} from "@/data/howItWorksData";
import { WAVE_PLAYER_URL } from "@/lib/waveConfig";

export function HowItWorksClient() {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    HOW_IT_WORKS_TOC[0].id
  );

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

  useEffect(() => {
    const sectionElements = HOW_IT_WORKS_TOC.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (
      sectionElements.length === 0 ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0.01 }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const linkClass =
    "text-[#117a37] hover:text-[#0b5a27] hover:underline font-medium transition-colors";

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181818]">
      {/* Reading progress hairline */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#1ed760] z-[60] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar onOpenCookiePrefs={() => setPrefsOpen(true)} />

      {/* Top Subtle Editorial Bar matching Legal / Docs */}
      <div className="w-full bg-[#f8f8f8] border-b border-[#e6e6e6]">
        <div className="max-w-[1170px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.06em] text-[#5e5e5e]">
            <Link href="/about" className="hover:text-black transition-colors">
              Wave Music
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-black">How It Works</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/docs"
              className="text-[13px] font-bold text-[#117a37] hover:underline"
            >
              Developer Docs &rarr;
            </Link>
          </div>
        </div>
      </div>

      <main className="flex-1 bg-white">
        <div className="max-w-[1170px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
          <div className="xl:grid xl:grid-cols-[minmax(0,880px)_230px] xl:gap-10 xl:items-start">
            {/* Main Editorial Column matching Cookies Policy & Privacy Policy */}
            <article className="min-w-0">
              <h1 className="text-[36px] sm:text-[48px] font-black tracking-[-0.03em] leading-[1.08] text-black">
                How Wave Music Works
              </h1>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[15px] text-[#181818]">
                  Architecture &amp; Audio Pipeline Overview • Updated{" "}
                  {HOW_IT_WORKS_UPDATED}
                </p>

                <Link
                  href="/docs"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4d4d4] hover:border-black bg-[#fafafa] hover:bg-[#f2f2f2] px-4 py-1.5 text-[13px] font-bold text-[#181818] transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-[#1ed760]" />
                  <span>Open Full Wave Docs</span>
                </Link>
              </div>

              <p className="mt-6 text-[15.5px] leading-[1.68] text-[#222222]">
                An engineering-backed walkthrough of how Wave Music searches across
                languages, delivers encrypted adaptive audio streams, runs
                WaveMusicML recommendations, and syncs your playlists without
                third-party ad tracking. For exact source modules, database schemas,
                and dependency versions, click any{" "}
                <strong className="font-bold text-black">Read Docs</strong>{" "}
                button below.
              </p>

              {/* Inline Table of Contents */}
              <nav aria-label="How Wave Works sections" className="mt-7 mb-10">
                <ul className="space-y-2 text-[15.5px]">
                  {HOW_IT_WORKS_TOC.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className={linkClass}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Sections */}
              <div className="space-y-12">
                {HOW_IT_WORKS_SECTIONS.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-8"
                  >
                    <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                      {section.heading}
                    </h2>

                    <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}

                      {section.bullets && (
                        <ul className="list-disc pl-6 space-y-2">
                          {section.bullets.map((b, idx) => (
                            <li key={idx}>
                              {b.lead && (
                                <strong className="font-bold text-black">
                                  {b.lead}{" "}
                                </strong>
                              )}
                              {b.text}
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.table && (
                        <div className="my-7 overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                          <table className="w-full min-w-[620px] border-collapse text-left">
                            <caption className="sr-only">
                              {section.table.caption}
                            </caption>
                            <thead>
                              <tr className="bg-[#1ed760] text-black">
                                {section.table.headers.map((header, idx) => {
                                  const widthClass =
                                    section.table?.columnWidths?.[idx] || "";
                                  const borderRight =
                                    idx < section.table!.headers.length - 1
                                      ? "border-r border-black/15"
                                      : "";
                                  return (
                                    <th
                                      key={header}
                                      scope="col"
                                      className={`${widthClass} ${borderRight} px-5 py-4 text-[15px] font-bold align-top`}
                                    >
                                      {header}
                                    </th>
                                  );
                                })}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e5e7eb] bg-white">
                              {section.table.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="hover:bg-[#fafafa] transition-colors duration-150"
                                >
                                  {row.map((cell, cIdx) => {
                                    const borderRight =
                                      cIdx < row.length - 1
                                        ? "border-r border-[#ececec]"
                                        : "";
                                    return (
                                      <td
                                        key={cIdx}
                                        className={`px-5 py-5 text-[14.5px] leading-[1.6] align-top ${
                                          cIdx === 0
                                            ? "font-bold text-[#111111]"
                                            : "text-[#222222]"
                                        } ${borderRight}`}
                                      >
                                        {cell}
                                      </td>
                                    );
                                  })}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {section.callout && (
                        <div className="my-5 rounded-[4px] border border-[#e5e7eb] border-l-4 border-l-[#1ed760] bg-[#fafafa] p-5">
                          <p className="text-[15px] font-extrabold text-black mb-1.5">
                            {section.callout.title}
                          </p>
                          <p className="text-[14.5px] leading-[1.6] text-[#222222]">
                            {section.callout.body}
                          </p>
                        </div>
                      )}

                      {section.id === "security-and-privacy" && (
                        <p>
                          Review our full policies in the{" "}
                          <Link href="/legal/privacy-policy" className={linkClass}>
                            Privacy Policy
                          </Link>
                          ,{" "}
                          <Link href="/legal/cookies-policy" className={linkClass}>
                            Wave Cookie Policy
                          </Link>
                          , and{" "}
                          <Link href="/legal/end-user-agreement" className={linkClass}>
                            Terms of Use
                          </Link>
                          , or adjust{" "}
                          <button
                            type="button"
                            onClick={() => setPrefsOpen(true)}
                            className={`${linkClass} cursor-pointer`}
                          >
                            Cookie Preferences
                          </button>{" "}
                          at any time.
                        </p>
                      )}

                      {/* Deep-Dive "Read Docs" Button Bar */}
                      {section.docsCta && (
                        <div className="pt-2 flex flex-wrap items-center gap-3">
                          <Link
                            href={section.docsCta.href}
                            className="inline-flex items-center gap-2 rounded-full bg-[#1ed760] hover:bg-[#19c354] px-5 py-2 text-[13.5px] font-bold text-black transition-colors"
                          >
                            <span>{section.docsCta.label}</span>
                            <span aria-hidden="true">&rarr;</span>
                          </Link>

                          {section.docsCta.secondaryLabel &&
                            section.docsCta.secondaryHref && (
                              <Link
                                href={section.docsCta.secondaryHref}
                                className="inline-flex items-center gap-2 rounded-full border border-[#d4d4d4] hover:border-black bg-white hover:bg-[#f5f5f5] px-4 py-2 text-[13.5px] font-bold text-[#181818] transition-colors"
                              >
                                <span>{section.docsCta.secondaryLabel}</span>
                              </Link>
                            )}
                        </div>
                      )}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-14 pt-6 border-t border-[#e6e6e6] flex flex-wrap items-center justify-between gap-4">
                <a
                  href={WAVE_PLAYER_URL}
                  className="inline-flex items-center gap-2 rounded-full bg-black hover:bg-[#1ed760] hover:text-black text-white px-6 py-2.5 text-[14px] font-bold transition-colors"
                >
                  <span>Open Wave Web Player</span>
                </a>

                <Link
                  href="/docs"
                  className="text-[14px] font-bold text-[#117a37] hover:underline"
                >
                  Browse All Engineering Docs &rarr;
                </Link>
              </div>
            </article>

            {/* Desktop Quick Section Index */}
            <aside
              aria-label="Quick section navigation"
              className="hidden xl:block sticky top-8 border-l border-[#e6e6e6] pl-5 py-1"
            >
              <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#5e5e5e] mb-3">
                On this page
              </p>
              <ul className="space-y-2 text-[13px]">
                {HOW_IT_WORKS_TOC.map((item) => {
                  const isActive = activeSectionId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`block py-0.5 transition-colors ${
                          isActive
                            ? "text-[#117a37] font-bold"
                            : "text-[#535353] hover:text-black font-medium"
                        }`}
                      >
                        {item.shortLabel}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </div>
      </main>

      <LegalFooter />
      <ScrollToTopButton />

      {prefsOpen && (
        <CookiePreferencesModal onClose={() => setPrefsOpen(false)} />
      )}
    </div>
  );
}
