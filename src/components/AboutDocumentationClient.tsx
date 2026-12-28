"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";
import {
  ABOUT_PAGES_MAP,
  ABOUT_SIDEBAR_TOPICS,
  type AboutPageSpec,
} from "@/data/aboutData";

interface AboutDocumentationClientProps {
  page: AboutPageSpec;
}

const ORDERED_TOPIC_SLUGS = [
  "overview",
  "frontend",
  "backend",
  "technologies",
  "database",
  "architecture",
  "team",
] as const;

export function AboutDocumentationClient({
  page,
}: AboutDocumentationClientProps) {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const trackedSectionIds = useMemo(() => {
    const ids = page.sections.map((s) => s.id);
    if (page.isTeamPlaceholder && page.slug === "overview") {
      ids.push("team-preview");
    }
    return ids;
  }, [page]);

  const [activeSectionId, setActiveSectionId] = useState<string>(
    () => trackedSectionIds[0] || ""
  );

  // Auto-open the active topic unless the user explicitly toggles it; no effect needed
  const [openTopics, setOpenTopics] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const updateScrollAndActiveSection = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
        setScrollProgress(ratio * 100);
      }

      if (trackedSectionIds.length === 0) return;

      if (window.scrollY < 40) {
        setActiveSectionId(trackedSectionIds[0]);
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSectionId(trackedSectionIds[trackedSectionIds.length - 1]);
        return;
      }

      let currentId = trackedSectionIds[0];
      for (const id of trackedSectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 190) {
            currentId = id;
          }
        }
      }
      setActiveSectionId(currentId);
    };

    updateScrollAndActiveSection();
    window.addEventListener("scroll", updateScrollAndActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollAndActiveSection);
  }, [trackedSectionIds]);

  const toggleTopic = (topicId: string) => {
    setOpenTopics((prev) => {
      const current = prev[topicId] ?? topicId === page.navTopicId;
      return {
        ...prev,
        [topicId]: !current,
      };
    });
  };

  const currentIndex = ORDERED_TOPIC_SLUGS.indexOf(
    page.slug as (typeof ORDERED_TOPIC_SLUGS)[number]
  );
  const prevSlug = currentIndex > 0 ? ORDERED_TOPIC_SLUGS[currentIndex - 1] : null;
  const nextSlug =
    currentIndex >= 0 && currentIndex < ORDERED_TOPIC_SLUGS.length - 1
      ? ORDERED_TOPIC_SLUGS[currentIndex + 1]
      : null;

  const prevHref = prevSlug
    ? prevSlug === "overview"
      ? "/docs"
      : `/docs/${prevSlug}`
    : null;
  const nextHref = nextSlug ? `/docs/${nextSlug}` : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181818]">
      {/* Reading progress hairline */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#1ed760] z-[60] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar onOpenCookiePrefs={() => setPrefsOpen(true)} />

      {/* Top Subtle Breadcrumb Strip matching Legal subnav tone */}
      <div className="w-full bg-[#f8f8f8] border-b border-[#e6e6e6]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:pl-4 lg:pr-10 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.06em] text-[#5e5e5e]">
            <Link href="/docs" className="hover:text-black transition-colors">
              Wave Docs
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-black">{page.title}</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen((v) => !v)}
            aria-expanded={mobileSidebarOpen}
            className="lg:hidden inline-flex items-center gap-2 rounded-[4px] border border-[#d4d4d4] bg-white px-3 py-1.5 text-[13px] font-bold text-black cursor-pointer"
          >
            <span>Topics &amp; Modules</span>
            <svg
              viewBox="0 0 16 16"
              fill="currentColor"
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                mobileSidebarOpen ? "rotate-90" : ""
              }`}
              aria-hidden="true"
            >
              <path d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06z" />
            </svg>
          </button>
        </div>
      </div>

      <main className="flex-1 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:pl-4 lg:pr-10 py-7 sm:py-10">
          <div className="lg:grid lg:grid-cols-[285px_minmax(0,1fr)] lg:gap-10 xl:gap-14 items-start">
            {/* Image-2 Style Open Flush Left Sidebar (No Box Container, Larger Font, Live Scroll-Spy) */}
            <aside
              aria-label="Wave platform topics"
              className={`${
                mobileSidebarOpen ? "block mb-8 pb-4 border-b border-[#e6e6e6]" : "hidden"
              } lg:block lg:sticky lg:top-6 lg:border-r lg:border-[#e6e6e6] lg:pr-5 bg-white`}
            >
              <div className="px-2 pb-4 mb-2 border-b border-[#eaeaea]">
                <h2 className="text-[21px] font-black tracking-[-0.02em] text-black">
                  Wave Music Docs
                </h2>
                <p className="text-[13px] text-[#5e5e5e] mt-1">
                  Topics &amp; module components
                </p>
              </div>

              <nav className="space-y-0.5">
                {ABOUT_SIDEBAR_TOPICS.map((topic) => {
                  const isOpen =
                    openTopics[topic.id] ?? topic.id === page.navTopicId;
                  const isCurrentPageTopic = topic.id === page.navTopicId;

                  return (
                    <div key={topic.id}>
                      <button
                        type="button"
                        onClick={() => toggleTopic(topic.id)}
                        aria-expanded={isOpen}
                        className={`w-full flex items-center justify-between px-2.5 py-3 rounded-[4px] text-left text-[16px] transition-colors cursor-pointer ${
                          isCurrentPageTopic
                            ? "font-extrabold text-black bg-[#f2f4f3]"
                            : "font-medium text-[#222222] hover:bg-[#f4f4f5] hover:text-black"
                        }`}
                      >
                        <span>{topic.title}</span>
                        <svg
                          viewBox="0 0 16 16"
                          fill="currentColor"
                          className={`w-4 h-4 shrink-0 text-[#555555] transition-transform duration-150 ${
                            isOpen ? "rotate-90 text-black" : ""
                          }`}
                          aria-hidden="true"
                        >
                          <path d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06z" />
                        </svg>
                      </button>

                      {/* Collapsible Component Dropdown inside Topic */}
                      {isOpen && (
                        <ul className="pl-2 py-1.5 space-y-0.5">
                          {topic.items.map((sub) => {
                            const subHash = sub.href.includes("#")
                              ? sub.href.split("#")[1]
                              : "";
                            const isPointActive =
                              isCurrentPageTopic &&
                              Boolean(subHash) &&
                              activeSectionId === subHash;

                            return (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  onClick={() => setMobileSidebarOpen(false)}
                                  className={`block pl-3.5 pr-2.5 py-2 text-[14.5px] leading-[1.4] rounded-r-[4px] border-l-[3px] transition-colors ${
                                    isPointActive
                                      ? "border-l-[#1ed760] bg-[#eefcf2] text-[#117a37] font-bold"
                                      : "border-l-[#e5e7eb] text-[#3f3f46] hover:text-[#117a37] hover:border-l-[#1ed760]/60 hover:bg-[#fafafa] font-medium"
                                  }`}
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </nav>
            </aside>

            {/* Right Editorial Documentation Article (Matching Legal Pages Typography & Green Tables) */}
            <article className="min-w-0 max-w-[900px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#117a37] mb-2">
                {page.eyebrow}
              </p>

              <h1 className="text-[34px] sm:text-[46px] font-black tracking-[-0.03em] leading-[1.08] text-black">
                {page.title}
              </h1>

              <p className="mt-3 text-[14.5px] text-[#5e5e5e]">
                {page.updatedAt}
              </p>

              <p className="mt-6 text-[16px] leading-[1.68] text-[#222222]">
                {page.intro}
              </p>

              {/* In-page quick jump links */}
              <nav
                aria-label="In this topic"
                className="mt-6 mb-10 pb-6 border-b border-[#e6e6e6]"
              >
                <p className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#5e5e5e] mb-2.5">
                  On this page
                </p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14.5px]">
                  {page.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className={`hover:text-[#0b5a27] hover:underline transition-colors ${
                          activeSectionId === sec.id
                            ? "text-[#117a37] font-bold underline"
                            : "text-[#117a37] font-medium"
                        }`}
                      >
                        {sec.heading}
                      </a>
                    </li>
                  ))}
                  {page.isTeamPlaceholder && page.slug === "overview" && (
                    <li>
                      <a
                        href="#team-preview"
                        className={`hover:text-[#0b5a27] hover:underline transition-colors ${
                          activeSectionId === "team-preview"
                            ? "text-[#117a37] font-bold underline"
                            : "text-[#117a37] font-medium"
                        }`}
                      >
                        4. Team &amp; Team Members
                      </a>
                    </li>
                  )}
                </ul>
              </nav>

              {/* Sections */}
              <div className="space-y-12">
                {page.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-8"
                  >
                    <h2 className="text-[26px] sm:text-[30px] font-black tracking-[-0.025em] text-black mb-4">
                      {section.heading}
                    </h2>

                    <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}

                      {section.bullets && (
                        <ul className="list-disc pl-6 space-y-2.5">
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

                      {section.callout && (
                        <div className="my-5 rounded-[4px] border border-[#e5e7eb] border-l-4 border-l-[#1ed760] bg-[#fafafa] p-5">
                          <h3 className="text-[15px] font-extrabold text-black mb-1.5">
                            {section.callout.title}
                          </h3>
                          <p className="text-[14.5px] leading-[1.6] text-[#222222]">
                            {section.callout.body}
                          </p>
                        </div>
                      )}

                      {section.table && (
                        <div className="my-6 overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                          <table className="w-full min-w-[620px] border-collapse text-left">
                            <caption className="sr-only">
                              {section.table.title}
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
                                        className={`px-5 py-4 text-[14.5px] leading-[1.6] align-top ${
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

                      {section.codeBlock && (
                        <div className="my-6 rounded-[4px] border border-[#27272a] bg-[#111113] text-[#e4e4e7] overflow-hidden">
                          <div className="px-4 py-2.5 bg-[#18181b] border-b border-white/10 text-[12px] font-bold uppercase tracking-[0.06em] text-[#1ed760]">
                            {section.codeBlock.caption}
                          </div>
                          <pre className="p-4 sm:p-5 overflow-x-auto text-[13px] leading-[1.65] font-mono">
                            <code>{section.codeBlock.content}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  </section>
                ))}

                {/* Reserved Team & Team Members Placeholder Slots (awaiting real data from user) */}
                {page.isTeamPlaceholder && (
                  <section
                    id={page.slug === "overview" ? "team-preview" : undefined}
                    className="scroll-mt-8 pt-2"
                  >
                    {page.slug === "overview" && (
                      <h2 className="text-[26px] sm:text-[30px] font-black tracking-[-0.025em] text-black mb-5">
                        4. Team &amp; Team Members
                      </h2>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="rounded-[4px] border border-dashed border-[#c7c7c7] bg-[#fafafa] p-6">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#117a37] mb-2">
                          Section 1 • Reserved Slot
                        </p>
                        <h3 className="text-[20px] font-black text-black mb-2">
                          Our Team
                        </h3>
                        <p className="text-[14.5px] leading-[1.6] text-[#525252]">
                          Team overview, engineering vision, and story details will be added
                          here once team data is provided.
                        </p>
                      </div>

                      <div className="rounded-[4px] border border-dashed border-[#c7c7c7] bg-[#fafafa] p-6">
                        <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#117a37] mb-2">
                          Section 2 • Reserved Slot
                        </p>
                        <h3 className="text-[20px] font-black text-black mb-2">
                          Team Members
                        </h3>
                        <p className="text-[14.5px] leading-[1.6] text-[#525252]">
                          Individual member cards (Name, Role, Bio, Photo &amp; Links) will
                          be populated here when team member profiles are added.
                        </p>
                      </div>
                    </div>
                  </section>
                )}
              </div>

              {/* Prev / Next Topic Footer Navigation */}
              <div className="mt-14 pt-6 border-t border-[#e6e6e6] flex flex-wrap items-center justify-between gap-4">
                {prevHref && prevSlug ? (
                  <Link
                    href={prevHref}
                    className="inline-flex items-center gap-2 text-[14px] font-bold text-[#181818] hover:text-[#117a37] transition-colors"
                  >
                    <span aria-hidden="true">&larr;</span>
                    <span>Previous: {ABOUT_PAGES_MAP[prevSlug]?.title}</span>
                  </Link>
                ) : (
                  <span />
                )}

                {nextHref && nextSlug && (
                  <Link
                    href={nextHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1ed760] hover:bg-[#19c354] px-5 py-2 text-[14px] font-bold text-black transition-colors"
                  >
                    <span>Next: {ABOUT_PAGES_MAP[nextSlug]?.title}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                )}
              </div>
            </article>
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
