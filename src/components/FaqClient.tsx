"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { GuidesSubNav } from "@/components/GuidesSubNav";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";
import {
  FAQ_CATEGORIES,
  FAQ_QUICK_FIX_ROWS,
  FAQ_UPDATED,
} from "@/data/faqData";
import { WAVE_PLAYER_URL } from "@/lib/waveConfig";

export function FaqClient() {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [query, setQuery] = useState("");
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(["audio-not-playing", "what-is-wave"])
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

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return FAQ_CATEGORIES;
    return FAQ_CATEGORIES.map((category) => ({
      ...category,
      items: category.items.filter(
        (item) =>
          item.question.toLowerCase().includes(normalizedQuery) ||
          item.answer.toLowerCase().includes(normalizedQuery) ||
          category.heading.toLowerCase().includes(normalizedQuery)
      ),
    })).filter((category) => category.items.length > 0);
  }, [normalizedQuery]);

  const totalMatches = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    const allIds = filteredCategories.flatMap((cat) =>
      cat.items.map((item) => item.id)
    );
    setOpenIds(new Set(allIds));
  };

  const collapseAll = () => {
    setOpenIds(new Set());
  };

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
      {/* Reading progress hairline — matches Cookies & Legal */}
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
              FAQ &amp; Support
            </h1>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[15px] text-[#181818]">
                Effective as of {FAQ_UPDATED}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={expandAll}
                  className="rounded-full border border-[#d4d4d4] hover:border-black bg-[#fafafa] hover:bg-[#f2f2f2] px-3.5 py-1.5 text-[12.5px] font-bold text-[#181818] transition-colors cursor-pointer"
                >
                  Expand All
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="rounded-full border border-[#d4d4d4] hover:border-black bg-[#fafafa] hover:bg-[#f2f2f2] px-3.5 py-1.5 text-[12.5px] font-bold text-[#181818] transition-colors cursor-pointer"
                >
                  Collapse All
                </button>
              </div>
            </div>

            {/* Live FAQ Search Bar */}
            <div className="mt-7 mb-7">
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <div className="flex items-center gap-2 border border-[#d4d4d4] focus-within:border-black rounded-full px-4 py-2.5 bg-[#fafafa] transition-colors">
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="#535353"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search FAQs (e.g. upload, sync, lyrics, shortcuts, cookies)..."
                  className="w-full bg-transparent text-[15px] text-black placeholder-[#6b7280] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-[12.5px] font-bold text-[#535353] hover:text-black px-2 cursor-pointer shrink-0"
                  >
                    Clear
                  </button>
                )}
              </div>
              {normalizedQuery && (
                <p className="mt-2 text-[13.5px] text-[#535353]">
                  Showing <strong className="text-black">{totalMatches}</strong>{" "}
                  matching {totalMatches === 1 ? "answer" : "answers"} for{" "}
                  &ldquo;{query.trim()}&rdquo;.
                </p>
              )}
            </div>

            {/* Inline Table of Contents */}
            {!normalizedQuery && (
              <nav aria-label="FAQ categories" className="mb-8">
                <ul className="space-y-2.5 text-[15.5px]">
                  <li>
                    <a href="#quick-fixes" className={linkClass}>
                      Quick Troubleshooting Summary
                    </a>
                  </li>
                  {FAQ_CATEGORIES.map((category) => (
                    <li key={category.id}>
                      <a href={`#${category.id}`} className={linkClass}>
                        {category.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-9">
              Find clear answers for everyday listening, account sync,
              playlists, lyrics, Wave Creator Studio uploads, browser shortcuts,
              and privacy controls across Wave Music. If you need deeper
              walkthroughs, visit{" "}
              <Link href="/tips-and-tricks" className={linkClass}>
                Tips &amp; Tricks
              </Link>{" "}
              or{" "}
              <Link href="/how-it-works" className={linkClass}>
                How It Works
              </Link>
              .
            </p>

            {/* Quick Troubleshooting Table — Matches Cookies Policy Green Table */}
            {!normalizedQuery && (
              <section id="quick-fixes" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  Quick Troubleshooting Summary
                </h2>
                <div className="my-5 overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                  <table className="w-full min-w-[620px] border-collapse text-left">
                    <caption className="sr-only">
                      Common Wave Music issues and instant fixes
                    </caption>
                    <thead>
                      <tr className="bg-[#1ed760] text-black">
                        <th
                          scope="col"
                          className="w-[28%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                        >
                          Issue
                        </th>
                        <th
                          scope="col"
                          className="w-[50%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                        >
                          Instant Fix
                        </th>
                        <th
                          scope="col"
                          className="w-[22%] px-5 py-4 text-[15px] font-bold align-top"
                        >
                          Shortcut / Area
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e5e7eb] bg-white">
                      {FAQ_QUICK_FIX_ROWS.map((row, idx) => (
                        <tr
                          key={idx}
                          className="hover:bg-[#fafafa] transition-colors duration-150"
                        >
                          <td className="px-5 py-4 text-[14.5px] font-bold text-[#111111] border-r border-[#ececec] align-top">
                            {row[0]}
                          </td>
                          <td className="px-5 py-4 text-[14.5px] leading-[1.6] text-[#222222] border-r border-[#ececec] align-top">
                            {row[1]}
                          </td>
                          <td className="px-5 py-4 text-[14.5px] text-[#222222] align-top">
                            {row[2]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Empty Search State */}
            {filteredCategories.length === 0 && (
              <div className="my-10 rounded-[4px] border border-[#e5e7eb] bg-[#fafafa] p-8 text-center">
                <p className="text-[16px] font-bold text-black mb-1">
                  No matching answers found
                </p>
                <p className="text-[14.5px] text-[#535353] mb-4">
                  Try another keyword like &ldquo;playlist&rdquo;,
                  &ldquo;upload&rdquo;, &ldquo;lyrics&rdquo;, or
                  &ldquo;cookies&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded-full bg-[#1ed760] hover:bg-[#19c354] px-5 py-2 text-[13.5px] font-bold text-black transition-colors cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            )}

            {/* Categorized Accordion FAQ Sections */}
            {filteredCategories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-8 mb-11"
              >
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-2">
                  {category.heading}
                </h2>
                <p className="text-[15px] leading-[1.6] text-[#535353] mb-5">
                  {category.intro}
                </p>

                <div className="border-t border-[#e5e7eb] divide-y divide-[#e5e7eb]">
                  {category.items.map((item) => {
                    const isOpen =
                      Boolean(normalizedQuery) || openIds.has(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`bg-white transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? "bg-[#fcfcfc]" : ""
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${item.id}`}
                          className="group w-full py-4.5 flex items-center justify-between gap-4 text-left hover:bg-[#fafafa] px-2 transition-colors duration-200 cursor-pointer"
                        >
                          <span
                            className={`text-[15.5px] font-bold leading-[1.45] transition-colors duration-200 ${
                              isOpen
                                ? "text-black"
                                : "text-[#111111] group-hover:text-[#117a37]"
                            }`}
                          >
                            {item.question}
                          </span>
                          <span
                            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                              isOpen
                                ? "bg-[#1ed760]/18"
                                : "bg-transparent group-hover:bg-[#1ed760]/12"
                            }`}
                            aria-hidden="true"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              width="18"
                              height="18"
                              fill="none"
                              stroke="#117a37"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className={`transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                                isOpen ? "rotate-180" : "rotate-0"
                              }`}
                            >
                              <polyline points="6 9 12 15 18 9" />
                            </svg>
                          </span>
                        </button>

                        <div
                          id={`faq-panel-${item.id}`}
                          role="region"
                          aria-hidden={!isOpen}
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0 pointer-events-none"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div
                              className={`pb-5 pl-4 pr-8 ml-2 mb-1 border-l-[3px] border-l-[#1ed760] text-[15px] leading-[1.68] text-[#222222] space-y-2 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:transform-none ${
                                isOpen
                                  ? "translate-y-0 opacity-100 delay-75"
                                  : "-translate-y-2 opacity-0"
                              }`}
                            >
                              <p>{item.answer}</p>
                              {item.link && (
                                <p>
                                  {item.link.external ? (
                                    <a
                                      href={resolvePlayerHref(item.link.href)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      tabIndex={isOpen ? 0 : -1}
                                      className={linkClass}
                                    >
                                      {item.link.label} &rarr;
                                    </a>
                                  ) : (
                                    <Link
                                      href={item.link.href}
                                      tabIndex={isOpen ? 0 : -1}
                                      className={linkClass}
                                    >
                                      {item.link.label} &rarr;
                                    </Link>
                                  )}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            {/* Still Need Help Section */}
            <section className="mt-10 pt-6 border-t border-[#e6e6e6]">
              <h2 className="text-[24px] font-black tracking-[-0.02em] text-black mb-3">
                Still need help?
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222]">
                Reach out through{" "}
                <Link
                  href="/contact"
                  className={linkClass}
                >
                  Contact &amp; Feedback
                </Link>
                , browse{" "}
                <Link href="/tips-and-tricks" className={linkClass}>
                  Tips &amp; Tricks
                </Link>
                , explore{" "}
                <Link href="/docs" className={linkClass}>
                  Wave Docs
                </Link>
                , or manage{" "}
                <button
                  type="button"
                  onClick={() => setPrefsOpen(true)}
                  className={`${linkClass} cursor-pointer`}
                >
                  Cookie Preferences
                </button>{" "}
                anytime.
              </p>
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
