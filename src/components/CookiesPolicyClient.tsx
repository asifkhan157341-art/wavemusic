"use client";

import React, { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { LegalSubNav } from "@/components/LegalSubNav";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import {
  CookiePreferencesModal,
  type CookiePreferencesState,
} from "@/components/CookiePreferencesModal";
import { CookiePartnersModal } from "@/components/CookiePartnersModal";
import {
  COOKIE_EFFECTIVE_DATE,
  COOKIE_TABLE_ROWS,
  COOKIE_TOC,
} from "@/data/cookiesData";
import { WAVE_ACCOUNT_URL } from "@/lib/waveConfig";

export function CookiesPolicyClient() {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [partnersOpen, setPartnersOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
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

  const handleSavedPrefs = (prefs: CookiePreferencesState) => {
    const activeCount = [
      prefs.strictlyNecessary,
      prefs.performance,
      prefs.functional,
      prefs.tailored,
    ].filter(Boolean).length;
    setSavedSummary(`${activeCount} of 4 categories active`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181818]">
      {/* Subtle reading progress indicator */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-[#1ed760] z-[60] transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar onOpenCookiePrefs={() => setPrefsOpen(true)} />
      <LegalSubNav />

      <main className="flex-1 bg-white">
        <article className="max-w-[1170px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
          <div className="max-w-[920px]">
            {/* Title Block — Matches Spotify Cookie Policy Screenshot */}
            <h1 className="text-[36px] sm:text-[48px] font-black tracking-[-0.03em] leading-[1.1] text-black">
              Wave Cookie Policy
            </h1>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[15px] text-[#181818]">
                Effective as of {COOKIE_EFFECTIVE_DATE}
              </p>

              <button
                type="button"
                onClick={() => setPrefsOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#d4d4d4] hover:border-black bg-[#fafafa] hover:bg-[#f2f2f2] px-4 py-1.5 text-[13px] font-bold text-[#181818] transition-colors cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-[#1ed760]" />
                <span>Manage Cookie Settings</span>
                {savedSummary && (
                  <span className="text-[#117a37] font-semibold">
                    ({savedSummary})
                  </span>
                )}
              </button>
            </div>

            {/* Table of Contents — Accessible Spotify Green Links */}
            <nav aria-label="Cookie policy sections" className="mt-7 mb-8">
              <ul className="space-y-2.5 text-[15.5px]">
                {COOKIE_TOC.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-[#117a37] hover:text-[#0b5a27] hover:underline font-medium transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-9">
              This policy describes how Wave Music uses cookies and similar
              technologies (collectively, &ldquo;cookies&rdquo;). From now on,
              we&apos;ll call it the &apos;Policy&apos;. The purpose of this
              Policy is to provide you with clear information about Wave&apos;s
              use of cookies and similar technologies. It applies to anyone
              using Wave Music&apos;s services or websites (together called the
              &apos;Services&apos;). This policy also explains the choices you
              have for managing your cookie settings.
            </p>

            {/* Section 1 */}
            <section id="_j93k381jel3d" className="scroll-mt-8 mb-10">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                1. What are cookies?
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222]">
                Cookies and similar technologies, such as pixel tags and browser
                local storage, are small files that are downloaded to your device.
                In this policy, we&apos;ll refer to them collectively as
                &ldquo;cookies&rdquo;. These files are placed on your device
                when you interact with Wave Music&apos;s properties. For
                example, this can happen when you visit our website, use our
                app, or open a service update from us. Cookies are useful
                because they allow Wave Music and our service modules to
                uniquely recognise your device. They also help support the
                continuity of your experience. For example, cookies can help us
                to understand your preferences or remember your past actions.
                You can find more general information about cookies at:{" "}
                <a
                  href="https://www.allaboutcookies.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#117a37] hover:underline font-medium"
                >
                  www.allaboutcookies.org
                </a>
                .
              </p>
            </section>

            {/* Section 2 + Exact Image 2 Table */}
            <section id="_edgzkrt20tr6" className="scroll-mt-8 mb-10">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                2. How do we use cookies?
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-4">
                Cookies perform many different functions. They allow you to move
                between pages more efficiently. They also remember your
                preferences and audio settings to improve your listening
                experience.
              </p>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-5">
                Wave Music uses two main categories of cookie: (1) strictly
                necessary cookies, and (2) optional cookies:
              </p>

              <ul className="list-disc pl-6 space-y-5 text-[15.5px] leading-[1.68] text-[#222222] mb-8">
                <li>
                  <p className="font-bold text-black mb-2">
                    Strictly Necessary Cookies
                  </p>
                  <p>
                    These cookies are set by Wave Music or a technical service
                    provider on our behalf. They are essential to enable you to
                    use the features of our Services. They let you do things
                    like stream audio content, set your privacy choices, sign
                    in, save queues, or fill out forms. Without these cookies,
                    our Services cannot be provided, so you cannot decline them.
                  </p>
                </li>
                <li>
                  <p className="font-bold text-black mb-2">Optional Cookies</p>
                  <p>
                    Optional cookies may be &apos;first party cookies&apos; or
                    &apos;third party cookies&apos;. First party cookies are set
                    directly by Wave Music or at our request. Third party
                    cookies are set by technical or analytics providers
                    supporting playback reliability. You can see a list of
                    these modules at this{" "}
                    <button
                      type="button"
                      onClick={() => setPartnersOpen(true)}
                      className="text-[#117a37] hover:underline font-medium cursor-pointer"
                    >
                      link
                    </button>
                    . Wave Music uses optional cookies in the following ways:
                  </p>
                </li>
              </ul>

              {/* Image 2 Exact Green Header Table */}
              <div className="my-7 overflow-x-auto border border-[#e5e7eb] rounded-[2px]">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#1ed760] text-black">
                      <th
                        scope="col"
                        className="w-[210px] sm:w-[235px] px-5 py-4 text-[15px] font-bold border-r border-black/10 align-top"
                      >
                        Cookie Type
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-4 text-[15px] font-bold align-top"
                      >
                        Purpose
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e7eb] bg-white">
                    {COOKIE_TABLE_ROWS.map((row) => (
                      <tr
                        key={row.type}
                        className="hover:bg-[#fafafa] transition-colors"
                      >
                        <td className="px-5 py-5 text-[15px] leading-[1.55] text-[#181818] border-r border-[#ececec] align-top">
                          {row.type}
                        </td>
                        <td className="px-5 py-5 text-[15px] leading-[1.65] text-[#222222] align-top space-y-4">
                          {row.paragraphs.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 3 */}
            <section id="_31oav0935wnb" className="scroll-mt-8 mb-10">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-5">
                3. Options for managing cookies and interest-based preferences
              </h2>

              <h3 className="text-[19px] font-extrabold text-black mb-2.5">
                Web Browser Settings
              </h3>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-4">
                You can use your web browser settings to accept, refuse and
                delete cookies. To do this, follow the instructions provided by
                your browser (usually located within the &lsquo;Help&rsquo;,
                &lsquo;Tools&rsquo; or &lsquo;Edit&rsquo; settings).
              </p>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-6">
                Please note that if you set your browser to refuse cookies, you
                may not be able to use all the features of the Wave Music
                website. To find out more information, you can visit{" "}
                <a
                  href="https://www.allaboutcookies.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#117a37] hover:underline font-medium"
                >
                  www.allaboutcookies.org
                </a>
                .
              </p>

              <h3 className="text-[19px] font-extrabold text-black mb-2.5">
                Mobile Identifiers
              </h3>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-6">
                Your mobile device&apos;s operating system may let you opt out of
                personalisation signals or reset your &lsquo;mobile
                identifiers&rsquo;. For example, you may use the &lsquo;Allow
                Apps to Request to Track&rsquo; setting on iOS devices or the
                privacy controls in your Android settings. Wave Music respects
                device-level privacy controls and runs zero third-party ad
                networks.
              </p>

              <h3 className="text-[19px] font-extrabold text-black mb-2.5">
                Privacy &amp; Preference Controls
              </h3>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-4">
                In the Wave Music Service, you can review or turn off optional
                performance and tailored discovery storage at any time. Open{" "}
                <button
                  type="button"
                  onClick={() => setPrefsOpen(true)}
                  className="text-[#117a37] hover:underline font-medium cursor-pointer"
                >
                  Cookie Preferences
                </button>{" "}
                directly on this page or visit your{" "}
                <a
                  href={WAVE_ACCOUNT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#117a37] hover:underline font-medium"
                >
                  Account Privacy
                </a>{" "}
                page in your Wave Account. Because Wave Music is 100% free and
                ad-free, disabling optional categories never introduces banner
                ads.
              </p>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-3">
                For broader information about online privacy controls and
                industry opt-out standards, you may also visit{" "}
                <a
                  href="https://www.aboutads.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#117a37] hover:underline font-medium"
                >
                  www.aboutads.info
                </a>{" "}
                to:
              </p>
              <ul className="list-disc pl-6 space-y-1.5 text-[15.5px] leading-[1.68] text-[#222222]">
                <li>
                  learn more about browser storage and online privacy controls;
                  or
                </li>
                <li>
                  manage industry participation choices across Digital
                  Advertising Alliance (DAA) frameworks.
                </li>
              </ul>
            </section>

            {/* Section 4 */}
            <section id="_7lswhjqyujx" className="scroll-mt-8 mb-10">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                4. Updates to this Policy
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-4">
                We may occasionally make changes to this Policy.
              </p>
              <p className="text-[15.5px] leading-[1.68] text-[#222222]">
                When we make material changes to this Policy, we&apos;ll give
                you notice. The type of notice will depend on what is
                appropriate for the circumstances. For example, we may display a
                prominent notice within the Wave Music Service or send you an
                account or device notification.
              </p>
            </section>

            {/* Section 5 */}
            <section id="_7o54293vktg7" className="scroll-mt-8">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                5. How to contact us
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-4">
                Thank you for reading this Policy. For any questions or concerns
                about this Policy, contact our Privacy Team using any of these
                ways:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[15.5px] leading-[1.68] text-[#222222] mb-6">
                <li>
                  email{" "}
                  <a
                    href="mailto:wave.music.app@gmail.com"
                    className="text-[#117a37] hover:underline font-medium"
                  >
                    wave.music.app@gmail.com
                  </a>
                </li>
                <li>
                  write to us via the{" "}
                  <a
                    href={WAVE_ACCOUNT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#117a37] hover:underline font-medium"
                  >
                    Wave Account &amp; Support Portal
                  </a>
                </li>
              </ul>

              <p className="text-[15.5px] text-[#222222] mb-4">
                We hope you enjoy Wave Music!
              </p>
              <p className="text-[15.5px] text-[#222222] font-medium">
                &copy; Wave Music.
              </p>
            </section>
          </div>
        </article>
      </main>

      <LegalFooter />
      <ScrollToTopButton />

      {prefsOpen && (
        <CookiePreferencesModal
          onClose={() => setPrefsOpen(false)}
          onSaved={handleSavedPrefs}
        />
      )}
      <CookiePartnersModal
        open={partnersOpen}
        onClose={() => setPartnersOpen(false)}
      />
    </div>
  );
}
