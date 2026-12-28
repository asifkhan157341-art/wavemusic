"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { GuidesSubNav } from "@/components/GuidesSubNav";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";
import {
  TIPS_SECTIONS,
  TIPS_TOC,
  TIPS_UPDATED,
} from "@/data/tipsAndTricksData";
import { WAVE_PLAYER_URL } from "@/lib/waveConfig";

export function TipsAndTricksClient() {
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

  const resolvePlayerHref = (href: string): string => {
    if (href.startsWith("http://localhost:5173")) {
      return `${WAVE_PLAYER_URL}${href.slice("http://localhost:5173".length)}`;
    }
    return href;
  };

  const linkClass =
    "text-[#117a37] hover:text-[#0b5a27] hover:underline font-medium transition-colors";

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181818]">
      {/* Subtle reading progress indicator — matches Cookies Policy */}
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
              Wave Music Tips &amp; Tricks
            </h1>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[15px] text-[#181818]">
                Effective as of {TIPS_UPDATED}
              </p>

              <a
                href={`${WAVE_PLAYER_URL}/keyboard-shortcuts`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4d4d4] hover:border-black bg-[#fafafa] hover:bg-[#f2f2f2] px-4 py-1.5 text-[13px] font-bold text-[#181818] transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#1ed760]" />
                <span>Open Shortcuts in Player</span>
              </a>
            </div>

            {/* Table of Contents — Green Links */}
            <nav aria-label="Tips and Tricks sections" className="mt-7 mb-8">
              <ul className="space-y-2.5 text-[15.5px]">
                {TIPS_TOC.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-9">
              This guide explains how to get the most out of every page in Wave
              Music — including search tips, creating playlists, adding songs,
              understanding your personalized Home feed, synced lyrics,
              uploading songs through Wave Creator Studio, and verified keyboard
              shortcuts. It applies to both the Web Player and standalone
              Creator Studio.
            </p>

            {/* Sections */}
            {TIPS_SECTIONS.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-8 mb-10"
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
                    <p className="text-[15.5px] leading-[1.68] text-[#222222]">
                      <strong className="font-bold text-black">
                        {section.callout.title}:{" "}
                      </strong>
                      {section.callout.body}
                    </p>
                  )}

                  {section.cta && (
                    <p className="text-[15.5px] leading-[1.68] text-[#222222]">
                      Learn more:{" "}
                      {section.cta.external ? (
                        <a
                          href={resolvePlayerHref(section.cta.href)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {section.cta.label}
                        </a>
                      ) : (
                        <Link href={section.cta.href} className={linkClass}>
                          {section.cta.label}
                        </Link>
                      )}
                      {section.cta.secondaryLabel &&
                        section.cta.secondaryHref && (
                          <>
                            {" "}
                            or{" "}
                            {section.cta.secondaryExternal ? (
                              <a
                                href={resolvePlayerHref(
                                  section.cta.secondaryHref
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={linkClass}
                              >
                                {section.cta.secondaryLabel}
                              </a>
                            ) : (
                              <Link
                                href={section.cta.secondaryHref}
                                className={linkClass}
                              >
                                {section.cta.secondaryLabel}
                              </Link>
                            )}
                            .
                          </>
                        )}
                    </p>
                  )}
                </div>
              </section>
            ))}

            {/* Closing Sign-off — matches LegalDocumentClient */}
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
