"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { LegalSubNav } from "@/components/LegalSubNav";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";
import {
  COPYRIGHT_NOTICE_REQUIREMENTS,
  IP_DESIGNATED_AGENT,
  IP_EFFECTIVE_DATE,
  IP_OVERVIEW_ROWS,
  IP_TOC,
} from "@/data/intellectualPropertyData";
import { WAVE_ACCOUNT_URL } from "@/lib/waveConfig";

const NOTICE_TEMPLATE = `To: ${IP_DESIGNATED_AGENT.entity} (${IP_DESIGNATED_AGENT.email})
Subject: ${IP_DESIGNATED_AGENT.subjectPrefix} Copyright / IP Infringement Claim

1. Copyrighted Work / IP Identification:
   [Describe the original track, album cover, lyrics, or trademark]

2. Location on Wave Music Services (Exact URL / ID):
   [Paste the full Wave track, playlist, Creator Studio, or profile URL]

3. Complaining Party Contact Details:
   Full Name:
   Organisation / Label (if applicable):
   Address:
   Phone:
   Email:

4. Good-Faith Statement:
   I have a good-faith belief that use of the material in the manner complained of is not authorised by the rights owner, its agent, or applicable law.

5. Accuracy & Authority Statement:
   Under penalty of perjury, the information in this notification is accurate, and I am the rights owner or authorised to act on behalf of the owner.

6. Notice Sharing Acknowledgement:
   I understand that my contact information and notice may be provided to the party whose content was reported and retained as required for legal compliance.

7. Electronic Signature:
   [Your Full Legal Name]`;

export function IntellectualPropertyClient() {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(IP_TOC[0].id);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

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
    const sectionElements = IP_TOC.map((item) =>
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

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(NOTICE_TEMPLATE);
      setCopiedTemplate(true);
      window.setTimeout(() => setCopiedTemplate(false), 2400);
    } catch {
      setCopiedTemplate(false);
    }
  };

  const linkClass =
    "text-[#117a37] hover:text-[#0b5a27] hover:underline font-medium transition-colors";

  const mailtoReportHref = `mailto:${IP_DESIGNATED_AGENT.email}?subject=${encodeURIComponent(
    `${IP_DESIGNATED_AGENT.subjectPrefix} Rights Infringement Notice`
  )}`;

  const mailtoAppealHref = `mailto:${IP_DESIGNATED_AGENT.email}?subject=${encodeURIComponent(
    "[Wave IP Appeal] Request for Claim Review"
  )}`;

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
                Wave Music Intellectual Property Policy
              </h1>

              <p className="mt-3 text-[15px] text-[#181818]">
                Effective as of {IP_EFFECTIVE_DATE}
              </p>

              {/* Inline Table of Contents */}
              <nav aria-label="Intellectual property policy sections" className="mt-7 mb-10">
                <ul className="space-y-2 text-[15.5px]">
                  {IP_TOC.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className={linkClass}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Section 1: About This Policy */}
              <section id="1-about-this-policy" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  1. About This Policy
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    This Intellectual Property Policy describes how we handle claims of
                    intellectual property infringement on Wave Music&apos;s websites, web
                    player, Creator Studio, applications, and streaming services (collectively,
                    the &ldquo;Wave Services&rdquo;).
                  </p>
                  <p>
                    Wave Music respects the intellectual property rights of artists,
                    songwriters, producers, record labels, and brand owners, and expects our
                    users and creators to do the same. In using the Wave Services, users must
                    comply with the{" "}
                    <Link href="/legal/user-guidelines" className={linkClass}>
                      Wave Music User Guidelines
                    </Link>{" "}
                    and{" "}
                    <Link href="/legal/end-user-agreement" className={linkClass}>
                      Terms and Conditions of Use
                    </Link>
                    , as well as all applicable laws, rules, and regulations, and respect the
                    intellectual property, privacy, and other rights of third parties.
                  </p>
                </div>

                {/* Summary Green Table */}
                <div className="my-7 overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                  <table className="w-full min-w-[620px] border-collapse text-left">
                    <caption className="sr-only">
                      Summary of Wave Music intellectual property claim pathways
                    </caption>
                    <thead>
                      <tr className="bg-[#1ed760] text-black">
                        <th
                          scope="col"
                          className="w-[30%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                        >
                          Claim Category
                        </th>
                        <th
                          scope="col"
                          className="w-[40%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                        >
                          Protected Material on Wave Services
                        </th>
                        <th
                          scope="col"
                          className="w-[30%] px-5 py-4 text-[15px] font-bold align-top"
                        >
                          Reporting &amp; Review Channel
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e5e7eb] bg-white">
                      {IP_OVERVIEW_ROWS.map((row) => (
                        <tr
                          key={row.area}
                          className="hover:bg-[#fafafa] transition-colors duration-150"
                        >
                          <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] font-bold leading-[1.55] text-[#111111] align-top">
                            {row.area}
                          </td>
                          <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] leading-[1.6] text-[#222222] align-top">
                            {row.scope}
                          </td>
                          <td className="px-5 py-5 text-[14.5px] leading-[1.6] text-[#222222] align-top">
                            {row.submissionChannel}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Section 2: Copyright */}
              <section id="2-copyright" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  2. Copyright
                </h2>

                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    What is copyright
                  </h3>
                  <p>
                    Copyright is a legal right that seeks to protect original works of
                    authorship (for example, musical compositions, sound recordings, album
                    cover artwork, synced lyrics, liner notes, and software). The owner of a
                    copyright has the exclusive right to make certain uses of a creative work
                    including copying, distributing, streaming, and publicly displaying that
                    work.
                  </p>
                  <p>
                    Generally, copyright protects original expression; it does not protect
                    facts and ideas. Copyright also generally doesn&apos;t protect things such
                    as short names, track titles, and slogans; however, another legal right
                    called a trademark may apply (see Section 3 below).
                  </p>
                  <p>
                    There are some exceptions to copyright. For example, in certain
                    countries, a non-rights holder may be allowed to use another&apos;s
                    copyright if that use constitutes fair use or fair dealing, such as for
                    the purposes of review, critique, news reporting, or parody.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-3">
                    How to report copyright infringement
                  </h3>
                  <p>
                    If you are a copyright holder, or their authorised agent, and you believe
                    that any material available via the Wave Services (including audio tracks,
                    Creator Studio uploads, playlist covers, synced lyrics, or metadata links)
                    infringes your copyrighted work, please submit a notice of alleged
                    copyright infringement through our{" "}
                    <a
                      href={WAVE_ACCOUNT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Wave Account &amp; Support Portal
                    </a>{" "}
                    or send your notice directly to Wave Music&apos;s Designated Copyright
                    Agent with all of the following information:
                  </p>

                  <ul className="list-disc pl-6 space-y-2.5">
                    {COPYRIGHT_NOTICE_REQUIREMENTS.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>

                  <p>
                    Without the information listed above, we may not have sufficient details
                    to locate the reported item or process your claim.
                  </p>

                  {/* Designated Agent Callout Card */}
                  <div className="my-6 rounded-[4px] border border-[#e5e7eb] border-l-4 border-l-[#1ed760] bg-[#fafafa] p-5 sm:p-6">
                    <p className="text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#117a37] mb-2">
                      Designated Copyright &amp; IP Agent
                    </p>
                    <address className="not-italic text-[15px] leading-[1.7] text-[#181818]">
                      <strong className="font-bold text-black block">
                        {IP_DESIGNATED_AGENT.entity}
                      </strong>
                      <span className="block">{IP_DESIGNATED_AGENT.attention}</span>
                      <span className="block">{IP_DESIGNATED_AGENT.serviceName}</span>
                      <span className="block mt-1">
                        Email:{" "}
                        <a href={mailtoReportHref} className={linkClass}>
                          {IP_DESIGNATED_AGENT.email}
                        </a>
                      </span>
                    </address>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoReportHref}
                        className="inline-flex items-center gap-2 rounded-full bg-[#1ed760] hover:bg-[#19c354] px-4 py-2 text-[13px] font-bold text-black transition-colors"
                      >
                        <svg
                          className="w-4 h-4 shrink-0"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <span>Email Copyright Agent</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyTemplate}
                        className="inline-flex items-center gap-2 rounded-full border border-[#d4d4d4] hover:border-black bg-white hover:bg-[#f3f3f3] px-4 py-2 text-[13px] font-bold text-[#181818] transition-colors cursor-pointer"
                      >
                        {copiedTemplate ? (
                          <>
                            <svg
                              className="w-4 h-4 shrink-0 text-[#117a37]"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span className="text-[#117a37]">Notice Template Copied</span>
                          </>
                        ) : (
                          <>
                            <svg
                              className="w-4 h-4 shrink-0"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <rect x="9" y="9" width="13" height="13" rx="2" />
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                            <span>Copy Notice Template</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <p>
                    When you submit a copyright claim, Wave Music may pass your name and
                    email address to the allegedly infringing uploader or creator, and retain
                    your information as long as required for legal and compliance purposes.
                    Please note that fraudulent reports, false statements, or other misuse of
                    this takedown process may result in the termination of your Wave Account
                    and/or legal consequences. You may wish to consult an attorney before
                    submitting a claim.
                  </p>
                  <p>
                    Wave Music also maintains a policy to terminate, in appropriate
                    circumstances, the accounts of repeat infringers.
                  </p>
                </div>
              </section>

              {/* Section 3: Trademark */}
              <section id="3-trademark" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  3. Trademark
                </h2>

                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    What is trademark
                  </h3>
                  <p>
                    A trademark is a word, slogan, symbol, or design (for example, a brand
                    name, record label imprint, or logo) that distinguishes the products or
                    services offered by one person, group, or company from another. Generally,
                    trademark law seeks to prevent confusion among listeners and consumers
                    about who provides, sponsors, or is affiliated with a product or service.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-3">
                    How to report trademark infringement
                  </h3>
                  <p>
                    If you are a trademark holder, or their authorised agent, and you believe
                    content available on the Wave Services (including artist profiles,
                    custom playlist titles or cover art, or Creator Studio releases) infringes
                    your trademark rights, please submit a notice of alleged trademark
                    infringement to{" "}
                    <a href={mailtoReportHref} className={linkClass}>
                      {IP_DESIGNATED_AGENT.email}
                    </a>{" "}
                    or via the{" "}
                    <a
                      href={WAVE_ACCOUNT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Wave Account &amp; Support Portal
                    </a>
                    , including proof of trademark ownership/registration and the exact URL
                    or identifier on Wave Music.
                  </p>
                  <p>
                    Wave Music may pass your name and email address to the allegedly
                    infringing party, and retain your information as long as required for
                    legal purposes. Wave Music also has a policy to terminate, in appropriate
                    circumstances, the accounts of repeat infringers.
                  </p>
                </div>
              </section>

              {/* Section 4: How We Handle Claims */}
              <section id="4-how-we-handle-claims" className="scroll-mt-8">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  4. How We Handle Claims
                </h2>

                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    Wave Music reviews intellectual property claims received through the
                    channels identified above. When we receive a valid claim, we evaluate it
                    promptly and take appropriate action, which may include removing or
                    hiding the reported track, playlist artwork, or metadata record, revoking
                    associated encrypted stream tokens, or disabling access in specific
                    countries or regions. We may communicate with the claimant and the user or
                    creator who provided the content regarding the action(s) we take, if we
                    choose not to take action, or if we need additional documentation to
                    assess the claim.
                  </p>
                  <p>
                    Any content that infringes on another&apos;s copyright or trademark may be
                    removed from Wave Services. Under Wave Music&apos;s repeat infringer
                    policy, a user or Creator Studio contributor responsible for multiple
                    verified violations may have their publishing access or account
                    permanently terminated. If removed content is reinstated following a valid
                    appeal or because a rights holder formally retracts a claim, our repeat
                    infringer record is updated accordingly.
                  </p>
                  <p>
                    If you believe your Creator Studio upload, playlist, or Wave Account was
                    mistakenly actioned, or if you would like to request another review of a
                    claim decision, you may submit an appeal by replying to our claim
                    notification email or writing directly to{" "}
                    <a href={mailtoAppealHref} className={linkClass}>
                      {IP_DESIGNATED_AGENT.email}
                    </a>{" "}
                    with supporting licensing or ownership evidence.
                  </p>
                  <p>
                    In addition to reports from users and rights holders, we leverage a
                    combination of automated metadata checks and manual moderation signals to
                    detect and remove content that may infringe on another&apos;s intellectual
                    property. We are continuously evolving our tools and review workflows to
                    protect the intellectual property of creators across Wave Music.
                  </p>

                  <p className="text-[15.5px] text-[#222222] pt-4">
                    We hope you enjoy listening and creating responsibly on Wave Music!
                  </p>
                  <p className="text-[15.5px] text-[#222222] font-semibold">
                    &copy; Wave Music.
                  </p>
                </div>
              </section>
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
                {IP_TOC.map((item) => {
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
