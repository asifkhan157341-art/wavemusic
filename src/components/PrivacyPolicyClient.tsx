"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { LegalSubNav } from "@/components/LegalSubNav";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import {
  CookiePreferencesModal,
  type CookiePreferencesState,
} from "@/components/CookiePreferencesModal";
import {
  ADDITIONAL_DATA_TABLE,
  PRIVACY_EFFECTIVE_DATE,
  PRIVACY_TOC,
  PURPOSE_TABLE,
  RIGHTS_TABLE,
  SERVICE_SHARED_DATA_TABLE,
  SIGNUP_DATA_TABLE,
  THIRD_PARTY_SOURCES_TABLE,
  USAGE_DATA_TABLE,
  USER_SHARED_DATA_TABLE,
  type PrivacyBulletItem,
  type PrivacyRichBlock,
  type PrivacyTableData,
} from "@/data/privacyData";
import { WAVE_ACCOUNT_URL, WAVE_PLAYER_URL } from "@/lib/waveConfig";

function resolveHref(rawHref?: string): string {
  if (!rawHref) return "#";
  if (rawHref === "__WAVE_ACCOUNT__") return WAVE_ACCOUNT_URL;
  if (rawHref === "__WAVE_PLAYER__") return WAVE_PLAYER_URL;
  return rawHref;
}

interface InlineActionTextProps {
  item: PrivacyBulletItem;
  onOpenCookiePrefs: () => void;
}

function InlineActionText({ item, onOpenCookiePrefs }: InlineActionTextProps) {
  const linkClass =
    "text-[#117a37] hover:text-[#0b5a27] hover:underline font-medium transition-colors";

  return (
    <>
      {item.lead && <strong className="font-bold text-black">{item.lead} </strong>}
      {item.text}
      {item.linkLabel &&
        (item.openCookieModal ? (
          <button
            type="button"
            onClick={onOpenCookiePrefs}
            className={`${linkClass} cursor-pointer`}
          >
            {item.linkLabel}
          </button>
        ) : item.external ? (
          <a
            href={resolveHref(item.linkHref)}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {item.linkLabel}
          </a>
        ) : item.linkHref?.startsWith("#") ? (
          <a href={item.linkHref} className={linkClass}>
            {item.linkLabel}
          </a>
        ) : (
          <Link href={resolveHref(item.linkHref)} className={linkClass}>
            {item.linkLabel}
          </Link>
        ))}
      {item.suffix}
    </>
  );
}

interface RichBlockRendererProps {
  blocks: PrivacyRichBlock[];
  onOpenCookiePrefs: () => void;
}

function RichBlockRenderer({ blocks, onOpenCookiePrefs }: RichBlockRendererProps) {
  return (
    <div className="space-y-3">
      {blocks.map((block, bIdx) => {
        if (block.type === "heading") {
          return (
            <p key={bIdx} className="font-bold text-[#111111] text-[15px] pt-1">
              {block.text}
            </p>
          );
        }

        if (block.type === "bullets" && Array.isArray(block.items)) {
          return (
            <ul
              key={bIdx}
              className="list-disc pl-5 space-y-1.5 text-[14.5px] leading-[1.6] text-[#222222]"
            >
              {block.items.map((item, iIdx) => (
                <li key={iIdx}>
                  <InlineActionText item={item} onOpenCookiePrefs={onOpenCookiePrefs} />
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx} className="text-[14.5px] leading-[1.62] text-[#222222]">
            {block.linkLabel ? (
              <InlineActionText
                item={{
                  text: block.text || "",
                  linkLabel: block.linkLabel,
                  linkHref: block.linkHref,
                  external: block.external,
                  openCookieModal: block.openCookieModal,
                  suffix: block.suffix,
                }}
                onOpenCookiePrefs={onOpenCookiePrefs}
              />
            ) : (
              block.text
            )}
          </p>
        );
      })}
    </div>
  );
}

interface PolicyTableProps {
  data: PrivacyTableData;
  onOpenCookiePrefs: () => void;
}

function PolicyTable({ data, onOpenCookiePrefs }: PolicyTableProps) {
  return (
    <div className="my-7 overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <table className="w-full min-w-[620px] border-collapse text-left">
        {data.caption && (
          <caption className="sr-only">{data.caption}</caption>
        )}
        <thead>
          <tr className="bg-[#1ed760] text-black">
            {data.headers.map((header, idx) => {
              const widthClass = data.columnWidths?.[idx] || "";
              const borderRight =
                idx < data.headers.length - 1 ? "border-r border-black/15" : "";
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
          {data.rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className="hover:bg-[#fafafa] transition-colors duration-150"
            >
              {row.map((cell, cIdx) => {
                const borderRight =
                  cIdx < row.length - 1 ? "border-r border-[#ececec]" : "";
                return (
                  <td
                    key={cIdx}
                    className={`px-5 py-5 text-[14.5px] leading-[1.6] text-[#222222] align-top ${borderRight}`}
                  >
                    <RichBlockRenderer
                      blocks={cell.blocks}
                      onOpenCookiePrefs={onOpenCookiePrefs}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PrivacyPolicyClient() {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(PRIVACY_TOC[0].id);
  const [savedSummary, setSavedSummary] = useState<string | null>(null);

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
    const sectionElements = PRIVACY_TOC.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0 || typeof IntersectionObserver === "undefined") {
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

  const handleSavedPrefs = (prefs: CookiePreferencesState) => {
    const activeCount = [
      prefs.strictlyNecessary,
      prefs.performance,
      prefs.functional,
      prefs.tailored,
    ].filter(Boolean).length;
    setSavedSummary(`${activeCount} of 4 controls active`);
  };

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
      <LegalSubNav />

      <main className="flex-1 bg-white">
        <div className="max-w-[1170px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
          <div className="xl:grid xl:grid-cols-[minmax(0,880px)_230px] xl:gap-10 xl:items-start">
            {/* Main Legal Editorial Column */}
            <article className="min-w-0">
              <h1 className="text-[36px] sm:text-[48px] font-black tracking-[-0.03em] leading-[1.08] text-black">
                Wave Privacy Policy
              </h1>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[15px] text-[#181818]">
                  Effective as of {PRIVACY_EFFECTIVE_DATE}
                </p>

                <button
                  type="button"
                  onClick={() => setPrefsOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4d4d4] hover:border-black bg-[#fafafa] hover:bg-[#f2f2f2] px-4 py-1.5 text-[13px] font-bold text-[#181818] transition-colors cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-[#1ed760]" />
                  <span>Manage Privacy Controls</span>
                  {savedSummary && (
                    <span className="text-[#117a37] font-semibold">
                      ({savedSummary})
                    </span>
                  )}
                </button>
              </div>

              {/* Inline Table of Contents */}
              <nav aria-label="Privacy policy sections" className="mt-7 mb-10">
                <ul className="space-y-2 text-[15.5px]">
                  {PRIVACY_TOC.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className={linkClass}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Section 1 */}
              <section id="about-this-policy" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  1. About this Policy
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    This Privacy Policy describes how we process your personal data
                    at Wave Music. From now on, we&apos;ll call it the &lsquo;Policy&rsquo;.
                  </p>
                  <p>It applies to your use of:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      all Wave Music streaming services as a user. For example, this
                      includes:
                      <ul className="list-disc pl-6 mt-2 space-y-1.5">
                        <li>
                          your use of Wave Music on any device (Web Player, desktop
                          PWA, or mobile view)
                        </li>
                        <li>
                          personalisation of your user experience — including Daily
                          Mixes, Heavy Rotation, language-aware discovery, and Emilia
                          AI recommendations
                        </li>
                        <li>
                          the cloud infrastructure required to provide our services
                          (encrypted stream delivery, MongoDB library sync, and
                          Cloudinary avatar/media storage)
                        </li>
                        <li>
                          connection of your Wave Account with third-party sign-in or
                          playback devices
                        </li>
                        <li>
                          our 100% free, ad-free streaming experience and Wave
                          Creator Studio tools
                        </li>
                      </ul>
                    </li>
                    <li>
                      other Wave Music websites and portals which include a link to
                      this Policy, including the Wave Legal Center, Account Portal,
                      and Support channels.
                    </li>
                  </ul>
                  <p>
                    From now on, we&apos;ll collectively call these the &lsquo;Wave
                    Service&rsquo;. From time to time, we may develop new features
                    or offer additional services; they will also be subject to this
                    Policy unless stated otherwise when introduced.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    This Policy is not...
                  </h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      the Wave Music{" "}
                      <Link href="/legal/end-user-agreement" className={linkClass}>
                        Terms and Conditions of Use
                      </Link>
                      , which is a separate document outlining the agreement
                      between you and Wave Music for using the Wave Service.
                    </li>
                    <li>
                      a replacement for independent third-party policies (such as
                      Google OAuth or external metadata/CDN providers) where those
                      providers operate under their own privacy notices.
                    </li>
                  </ul>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Other resources and settings
                  </h3>
                  <p>
                    Key information about your personal data is right here in this
                    Policy. You may also inspect or manage controls using:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <button
                        type="button"
                        onClick={() => setPrefsOpen(true)}
                        className={`${linkClass} cursor-pointer`}
                      >
                        Privacy &amp; Cookie Controls
                      </button>
                      : Review or toggle optional performance, functional, and
                      tailored discovery storage directly on Wave Music. See{" "}
                      <a href="#personal-data-rights" className={linkClass}>
                        Section 2
                      </a>{" "}
                      for your rights.
                    </li>
                    <li>
                      <a
                        href={WAVE_ACCOUNT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        Wave Account &amp; Profile
                      </a>
                      : Update your display name, upload or remove your profile
                      avatar, or sign out across sessions.
                    </li>
                    <li>
                      <strong>App Settings &amp; Taste Setup:</strong> Inside the{" "}
                      <a
                        href={WAVE_PLAYER_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        Wave Web Player
                      </a>
                      , you can customise your preferred music languages, followed
                      artists, audio quality tier, and playback history.
                    </li>
                    <li>
                      <Link href="/legal/cookies-policy" className={linkClass}>
                        Wave Cookie Policy
                      </Link>
                      : Detailed information on cookies, localStorage, and browser
                      storage technologies used across Wave Music.
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 2 */}
              <section id="personal-data-rights" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  2. Your personal data rights and controls
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    Many privacy laws give individuals rights over their personal
                    data, including the General Data Protection Regulation
                    (&lsquo;GDPR&rsquo;) and applicable regional data protection
                    frameworks. Some rights apply depending on the specific{" "}
                    <a href="#purpose-for-using-data" className={linkClass}>
                      legal basis
                    </a>{" "}
                    we rely on in Section 4.
                  </p>
                  <p>
                    The table below explains your rights, the circumstances when
                    they apply, and how to use them on Wave Music:
                  </p>
                </div>

                <PolicyTable
                  data={RIGHTS_TABLE}
                  onOpenCookiePrefs={() => setPrefsOpen(true)}
                />

                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222] mt-6">
                  <h3 className="text-[19px] font-extrabold text-black">
                    Tailored recommendation &amp; zero-ad controls
                  </h3>
                  <p>
                    Wave Music is <strong>100% free and ad-free</strong> — we never
                    sell your data or run third-party targeted advertising networks
                    (such as Google AdSense or Meta Pixel). Instead, Wave Music uses
                    optional on-device and account-synced taste signals (Wave Taste
                    Engine) solely to tailor Daily Mixes and home music rows to your
                    favorite languages and artists.
                  </p>
                  <p>
                    You can opt out of optional tailored discovery storage at any time
                    via{" "}
                    <button
                      type="button"
                      onClick={() => setPrefsOpen(true)}
                      className={`${linkClass} cursor-pointer`}
                    >
                      Privacy &amp; Cookie Controls
                    </button>
                    . If you opt out, your Home feed will show general language
                    charts rather than personalised taste mixes, and Wave Music will
                    still remain completely ad-free.
                  </p>
                </div>
              </section>

              {/* Section 3 */}
              <section id="personal-data-collected" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  3. Personal data we collect about you
                </h2>
                <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-6">
                  These tables set out the categories of personal data Wave Music
                  collects and processes when you sign up, listen as a guest, or use
                  account-synced features.
                </p>

                <h3 className="text-[19px] font-extrabold text-black mb-2">
                  Collected when you sign up or update your Wave Account
                </h3>
                <PolicyTable
                  data={SIGNUP_DATA_TABLE}
                  onOpenCookiePrefs={() => setPrefsOpen(true)}
                />

                <h3 className="text-[19px] font-extrabold text-black mt-8 mb-2">
                  Collected through your use of the Wave Service
                </h3>
                <PolicyTable
                  data={USAGE_DATA_TABLE}
                  onOpenCookiePrefs={() => setPrefsOpen(true)}
                />

                <h3 className="text-[19px] font-extrabold text-black mt-8 mb-2">
                  Additional data you may choose to give us
                </h3>
                <PolicyTable
                  data={ADDITIONAL_DATA_TABLE}
                  onOpenCookiePrefs={() => setPrefsOpen(true)}
                />

                <h3 className="text-[19px] font-extrabold text-black mt-8 mb-2">
                  Third-party sources that we receive your data from
                </h3>
                <PolicyTable
                  data={THIRD_PARTY_SOURCES_TABLE}
                  onOpenCookiePrefs={() => setPrefsOpen(true)}
                />

                <p className="text-[15.5px] leading-[1.68] text-[#222222] mt-4">
                  If you browse Wave Music as a{" "}
                  <strong>logged-out guest user</strong>, we process limited
                  browser-local session data (such as active preview state and
                  regional language defaults) without storing a personal account in
                  MongoDB. If you later choose to sign in with Google, your liked
                  songs and playlists can be synced to your Wave Account.
                </p>
              </section>

              {/* Section 4 */}
              <section id="purpose-for-using-data" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  4. Our purpose for using your personal data
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    The table below sets out our purposes for processing personal
                    data, our legal justifications (&lsquo;legal basis&rsquo;), and
                    the data categories used for each purpose:
                  </p>
                  <ul className="list-disc pl-6 space-y-2.5">
                    <li>
                      <strong>Performance of a Contract:</strong> Necessary to
                      provide the Wave Service under our Terms of Use (audio
                      streaming, playlists, and account sync).
                    </li>
                    <li>
                      <strong>Legitimate Interest:</strong> Necessary and balanced
                      interests such as preventing stream-proxy abuse, maintaining
                      uptime, and improving recommendations.{" "}
                      <a href="#how-to-contact-us" className={linkClass}>
                        Contact us
                      </a>{" "}
                      if you want details about any specific assessment.
                    </li>
                    <li>
                      <strong>Consent:</strong> When Wave Music asks you to
                      actively opt in for optional storage or features.
                    </li>
                    <li>
                      <strong>Compliance with Legal Obligations:</strong> When we
                      must process data to comply with applicable law.
                    </li>
                  </ul>
                </div>

                <PolicyTable
                  data={PURPOSE_TABLE}
                  onOpenCookiePrefs={() => setPrefsOpen(true)}
                />
              </section>

              {/* Section 5 */}
              <section id="sharing-personal-data" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  5. Sharing your personal data
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    This section explains who may receive personal data generated
                    through your use of the Wave Service.
                  </p>
                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    Information available to other Wave Music users
                  </h3>
                  <ul className="list-disc pl-6 space-y-1.5">
                    <li>your display name and profile photo (if uploaded)</li>
                    <li>
                      playlists you explicitly mark as <strong>Public</strong>, along
                      with their titles, descriptions, and cover artwork
                    </li>
                    <li>
                      tracks, titles, and cover art you publish via Wave Creator
                      Studio
                    </li>
                  </ul>
                  <p>
                    When you or another user share a playlist or track link on
                    external messaging or social platforms, that external platform
                    may cache preview metadata.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Personal data you may choose to share
                  </h3>
                  <p>
                    We only share the following when you enable a feature or grant
                    permission:
                  </p>
                </div>

                <PolicyTable
                  data={USER_SHARED_DATA_TABLE}
                  onOpenCookiePrefs={() => setPrefsOpen(true)}
                />

                <h3 className="text-[19px] font-extrabold text-black mt-8 mb-2">
                  Information we may share
                </h3>
                <PolicyTable
                  data={SERVICE_SHARED_DATA_TABLE}
                  onOpenCookiePrefs={() => setPrefsOpen(true)}
                />
              </section>

              {/* Section 6 */}
              <section id="data-retention" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  6. Data retention
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    We keep your personal data only as long as necessary to provide
                    you with the Wave Service and for essential technical, legal,
                    and dispute-resolution purposes:
                  </p>
                  <ul className="list-disc pl-6 space-y-3">
                    <li>
                      <strong>Data retained until you remove it:</strong> You can
                      directly edit or delete profile photos, custom playlists, liked
                      songs, or followed artists anytime inside Wave Music, and
                      exercise your Erasure rights under{" "}
                      <a href="#personal-data-rights" className={linkClass}>
                        Section 2
                      </a>
                      .
                    </li>
                    <li>
                      <strong>
                        Data that expires after a specific period of time:
                      </strong>{" "}
                      Short-lived server recommendation caches, stream JWT tokens,
                      and temporary query caches automatically expire on fixed TTL
                      windows.
                    </li>
                    <li>
                      <strong>
                        Data retained until your Wave account is deleted:
                      </strong>{" "}
                      Account details, playlists, Heavy Rotation tallies, and taste
                      profiles remain active while your Wave Account exists so your
                      music library persists across logins and devices. When your
                      account is deleted, this data is erased or de-identified.
                    </li>
                    <li>
                      <strong>
                        Data retained for extended periods for limited purposes:
                      </strong>{" "}
                      Where required by law, copyright takedown records, security
                      incident logs, or fraud prevention, minimal records may be
                      retained strictly for compliance or safety.
                    </li>
                    <li>
                      <strong>Age Check Data:</strong> Any age-check verification
                      signal is deleted immediately after verification completes.
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 7 */}
              <section id="transfer-to-other-countries" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  7. Transfer to other countries
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    Because Wave Music relies on global cloud database and media CDN
                    infrastructure (such as MongoDB Atlas clusters and Cloudinary
                    edge servers), your data may be processed in regions outside your
                    home country.
                  </p>
                  <p>
                    Where cross-border transfers occur from protected jurisdictions
                    (such as the EU/EEA or UK), Wave Music relies on recognised
                    safeguards including European Commission{" "}
                    <a
                      href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Adequacy Decisions
                    </a>{" "}
                    and{" "}
                    <a
                      href="https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX:32021D0914&from=EN"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Standard Contractual Clauses (SCCs)
                    </a>
                    , supplemented by technical safeguards such as TLS encryption,
                    AES-256-GCM stream-token shielding, and access controls.
                  </p>
                </div>
              </section>

              {/* Section 8 */}
              <section id="keeping-data-safe" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  8. Keeping your personal data safe
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    We put appropriate technical and organisational security measures
                    in place to protect your personal data, including Transport Layer
                    Security (TLS), AES-256-GCM encrypted audio stream tokens, JWT
                    HTTP-only session shields, and strict database access policies.
                    However, no online system is 100% immune to risk.
                  </p>
                  <p>To help protect your Wave Account, we encourage you to:</p>
                  <ul className="list-disc pl-6 space-y-1.5">
                    <li>protect your Google Sign-In credentials with 2FA</li>
                    <li>limit browser access on shared or public computers</li>
                    <li>
                      always sign out after using Wave Music on a shared device via{" "}
                      <a
                        href={WAVE_ACCOUNT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        your Wave Account page
                      </a>
                    </li>
                  </ul>
                  <p>
                    Anyone else with access to your signed-in browser session can
                    view your library and influence your personalised Heavy Rotation
                    and Daily Mix recommendations.
                  </p>
                </div>
              </section>

              {/* Section 9 */}
              <section id="children" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  9. Children
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    The Wave Service is subject to the minimum age limit applicable
                    in your country or region (&ldquo;Age Limit&rdquo;). If you are
                    under the Age Limit, please do not create a Wave Account. If you
                    are above the Age Limit but under the legal age of majority in
                    your jurisdiction, you may use Wave Music only with parent or
                    legal guardian consent.
                  </p>
                  <p>
                    We do not knowingly collect personal data from children under the
                    applicable Age Limit. If you are a parent or guardian and
                    believe your child has provided personal data to Wave Music,{" "}
                    <a href="#how-to-contact-us" className={linkClass}>
                      contact us
                    </a>{" "}
                    so we can promptly review and delete the associated account data.
                  </p>
                </div>
              </section>

              {/* Section 10 */}
              <section id="third-party-links" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  10. Third-Party Links
                </h2>
                <p className="text-[15.5px] leading-[1.68] text-[#222222]">
                  Wave Music may display links or metadata references to third-party
                  websites, social profiles, or external services. Clicking such
                  links may allow third parties to collect data under their own
                  privacy policies. Wave Music does not control external websites
                  and is not responsible for their privacy practices.
                </p>
              </section>

              {/* Section 11 */}
              <section id="changes-to-policy" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  11. Changes to this Policy
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>We may occasionally update this Privacy Policy.</p>
                  <p>
                    When we make material changes, we will provide prominent notice
                    appropriate to the circumstances — for example, inside the Wave
                    Music Legal Portal, Web Player notice banner, or via account
                    notification.
                  </p>
                </div>
              </section>

              {/* Section 12 */}
              <section id="how-to-contact-us" className="scroll-mt-8">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  12. How to contact us
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    For any questions, access/deletion requests, or privacy concerns
                    regarding this Policy, contact our Privacy &amp; Grievance Team
                    using either method below:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mb-6">
                    <li>
                      Email us at:{" "}
                      <a
                        href="mailto:wave.music.app@gmail.com"
                        className={linkClass}
                      >
                        wave.music.app@gmail.com
                      </a>
                    </li>
                    <li>
                      Visit our{" "}
                      <a
                        href={WAVE_ACCOUNT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        Wave Account &amp; Support Portal
                      </a>
                    </li>
                  </ul>
                  <p className="text-[15.5px] text-[#222222] pt-2">
                    We hope you enjoy listening on Wave Music!
                  </p>
                  <p className="text-[15.5px] text-[#222222] font-semibold">
                    &copy; Wave Music.
                  </p>
                </div>
              </section>
            </article>

            {/* Desktop Quick Section Index (Sticky, Clean, Uncluttered) */}
            <aside
              aria-label="Quick section navigation"
              className="hidden xl:block sticky top-8 border-l border-[#e6e6e6] pl-5 py-1"
            >
              <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#5e5e5e] mb-3">
                On this page
              </p>
              <ul className="space-y-2 text-[13px]">
                {PRIVACY_TOC.map((item) => {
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
        <CookiePreferencesModal
          onClose={() => setPrefsOpen(false)}
          onSaved={handleSavedPrefs}
        />
      )}
    </div>
  );
}
