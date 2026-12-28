"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { LegalSubNav } from "@/components/LegalSubNav";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";
import {
  GOVERNING_LAW_ROWS,
  SERVICE_LIMITATIONS_BULLETS,
  TERMS_CONTACT_EMAIL,
  TERMS_EFFECTIVE_DATE,
  TERMS_TOC,
} from "@/data/termsData";
import { WAVE_ACCOUNT_URL } from "@/lib/waveConfig";

export function TermsOfUseClient() {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>(TERMS_TOC[0].id);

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
    const sectionElements = TERMS_TOC.map((item) =>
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

  const linkClass =
    "text-[#117a37] hover:text-[#0b5a27] hover:underline font-medium transition-colors";

  const mailtoSupportHref = `mailto:${TERMS_CONTACT_EMAIL}?subject=${encodeURIComponent(
    "[Wave Terms Inquiry] Support & Legal Request"
  )}`;

  const mailtoGrievanceHref = `mailto:${TERMS_CONTACT_EMAIL}?subject=${encodeURIComponent(
    "[Wave India Grievance Notice] Attention: Grievance Officer"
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
                Wave Music Terms of Use
              </h1>

              <p className="mt-3 text-[15px] text-[#181818]">
                Effective as of {TERMS_EFFECTIVE_DATE}
              </p>

              {/* Inline Table of Contents */}
              <nav aria-label="Terms of use sections" className="mt-7 mb-10">
                <ul className="space-y-2 text-[15.5px]">
                  {TERMS_TOC.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className={linkClass}>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Section 1: Introduction */}
              <section id="1-introduction" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  1. Introduction
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    Please read these Terms of Use (these &ldquo;<strong>Terms</strong>&rdquo;)
                    carefully as they govern your access to Wave Music&apos;s personalized
                    services for streaming music and audio content, including our web player,
                    Creator Studio, desktop PWA, companion legal portals, and software
                    applications that incorporate or link to these Terms (collectively, the
                    &ldquo;Wave Music Service&rdquo;) and any tracks, synced lyrics, artwork,
                    playlists, podcasts, or other material made available through the Wave
                    Music Service (the &ldquo;Content&rdquo;).
                  </p>
                  <p>
                    Access to the Wave Music Service may be subject to additional terms and
                    conditions presented by Wave Music, which are hereby incorporated by this
                    reference into these Terms.
                  </p>
                  <p>
                    By signing up for, or otherwise accessing, the Wave Music Service, you
                    agree to these Terms. If you do not agree to these Terms, then you must
                    not access the Wave Music Service.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Wave Music Service Provider
                  </h3>
                  <p>
                    The Wave Music Service is operated and provided by Wave Music, reachable
                    for official and user notices via{" "}
                    <a href={mailtoSupportHref} className={linkClass}>
                      {TERMS_CONTACT_EMAIL}
                    </a>{" "}
                    and our{" "}
                    <a
                      href={WAVE_ACCOUNT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Wave Account &amp; Support Portal
                    </a>
                    .
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Age and eligibility requirements
                  </h3>
                  <p>
                    In order to access the Wave Music Service, you need to (1) be 13 years of
                    age (or the equivalent minimum age in your home country) or older, (2)
                    have parent or guardian consent if you are a minor in your home country,
                    (3) have the power to enter a binding contract with us and not be barred
                    from doing so under any applicable laws, and (4) reside in a country or
                    region where the Service is available. You also promise that any
                    registration information you submit to Wave Music (including via Google
                    OAuth or profile onboarding) is true, accurate, and complete, and you
                    agree to keep it that way at all times. If you are a minor in your home
                    country, your parent or guardian will need to accept these Terms on your
                    behalf. If you do not meet the minimum age requirements, Wave Music will
                    be unable to register or maintain your account.
                  </p>
                </div>
              </section>

              {/* Section 2: The Wave Music Service Provided by Us. */}
              <section
                id="2-the-wave-service-provided-by-us"
                className="scroll-mt-8 mb-12"
              >
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  2. The Wave Music Service Provided by Us.
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    Wave Music Service Options
                  </h3>
                  <p>
                    Wave Music currently provides its core streaming experience, Daily Mixes,
                    Heavy Rotation, synced lyrics, Emilia AI discovery, and Wave Creator
                    Studio completely free-of-charge (&ldquo;Free Service&rdquo;). Should
                    Wave Music introduce optional paid membership plans (&ldquo;Paid
                    Subscriptions&rdquo;), unlimited tiers, or special promotional offerings
                    in the future, payment terms will be clearly disclosed prior to signup.
                    Where any special plan or integration includes third-party products or
                    services, Wave Music is not responsible for the products and services
                    provided by such third parties.
                  </p>
                  <p>
                    Certain features, regional catalog items, or future plans may not be
                    available to all users, and specific service tiers may be modified or
                    discontinued over time; in the event an optional paid plan is discontinued,
                    you will no longer be billed for that service.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Trials
                  </h3>
                  <p>
                    From time to time, if Wave Music or partners on our behalf offer trials
                    of Paid Subscriptions for a specified period without payment or at a
                    reduced rate (a &ldquo;Trial&rdquo;), your access via a Trial will be
                    governed by these Terms and any supplemental promotional offer terms
                    disclosed at activation.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Third-Party Applications, Devices and Open Source Software
                  </h3>
                  <p>
                    The Wave Music Service may be integrated with, or interact with,
                    third-party applications, websites, and services (&ldquo;Third-Party
                    Applications&rdquo; — such as Google Sign-In, metadata/stream providers,
                    and cloud CDNs) as well as personal computers, mobile handsets, tablets,
                    wearables, speakers, and other hardware (&ldquo;Devices&rdquo;). Your use
                    of such Third-Party Applications and Devices may be subject to additional
                    terms, conditions, and privacy policies provided by the applicable third
                    party. Wave Music does not guarantee that Third-Party Applications and
                    Devices will always remain compatible with the Wave Music Service.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Service Limitations and Modifications
                  </h3>
                  <p>
                    We use reasonable care and skill to keep the Wave Music Service
                    operational and to provide you with a personalized, immersive audio
                    experience. However, our service offerings and their availability may
                    change from time to time and subject to applicable laws, without liability
                    to you; for example:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    {SERVICE_LIMITATIONS_BULLETS.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Section 3: Your Access to the Wave Music Service */}
              <section
                id="3-your-access-to-the-wave-service"
                className="scroll-mt-8 mb-12"
              >
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  3. Your Access to the Wave Music Service
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    Creating a Wave Music account
                  </h3>
                  <p>
                    You may browse parts of Wave Music as a guest or create a Wave Music
                    account (including via Google Sign-In) to unlock library sync, liked
                    tracks, followed artists, Creator Studio uploads, and personalized home
                    shelves. Your account credentials and session tokens are for your
                    personal access only and must be kept confidential. You understand that
                    you are responsible for all activity occurring under your account. Notify
                    us immediately at{" "}
                    <a href={mailtoSupportHref} className={linkClass}>
                      {TERMS_CONTACT_EMAIL}
                    </a>{" "}
                    if you believe there has been unauthorized access to your account.
                  </p>
                  <p>
                    Wave Music may reclaim, or require you to change, your username or public
                    handle for any reason, including trademark conflicts or guideline
                    violations.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Your rights to access the Wave Music Service
                  </h3>
                  <p className="font-bold text-black">
                    Access to the Wave Music Services
                  </p>
                  <p>
                    Subject to your compliance with these Terms (including any other
                    applicable policies incorporated herein), we grant to you limited,
                    non-exclusive, revocable permission to access the Wave Music Service for
                    your personal, non-commercial purpose (collectively, &ldquo;Access&rdquo;).
                    This Access remains in effect unless and until terminated by you or Wave
                    Music. While accessing the Wave Music Service, you may enjoy the Content
                    solely for your personal, non-commercial listening. Except for the Access,
                    Wave Music grants no right, title, or interest to you in the Content. You
                    agree that you will not redistribute, scrape, bulk-download, or transfer
                    the Wave Music Service or the Content.
                  </p>
                  <p>
                    Wave Music&apos;s web applications and the Content are licensed for
                    streaming access, not sold or transferred to you, and Wave Music and/or
                    its licensors retain ownership of all software applications and Content.
                  </p>

                  <p className="font-bold text-black pt-1">
                    Wave Music&apos;s Proprietary Rights
                  </p>
                  <p>
                    The Wave Music Service is the property of Wave Music. The Content is the
                    property of Wave Music or Wave Music&apos;s licensors and catalog
                    providers. All Wave Music trademarks, service marks, trade names, logos,
                    domain names, and other brand features (&ldquo;Wave Music Brand
                    Features&rdquo;) are the sole property of Wave Music or its licensors.
                    These Terms do not grant you any rights to use any Wave Music Brand
                    Features whether for commercial or non-commercial use.
                  </p>
                  <p>
                    You agree to abide by the{" "}
                    <Link href="/legal/user-guidelines" className={linkClass}>
                      Wave Music User Guidelines
                    </Link>{" "}
                    and not to access the Wave Music Service, or any part thereof, in any
                    manner not expressly permitted by these Terms.
                  </p>

                  {/* Sub-anchor: Payments and cancellation */}
                  <h3
                    id="payments-and-cancellation"
                    className="text-[21px] font-extrabold text-black pt-4 scroll-mt-8"
                  >
                    Payments and cancellation
                  </h3>

                  <p className="font-bold text-black">Billing</p>
                  <p>
                    Wave Music&apos;s core music streaming and personal library features are
                    offered free of charge with no subscription fees or hidden paywalls. If
                    Wave Music ever offers an optional Paid Subscription directly or through
                    a third-party payment provider, it may be offered either by:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      paying a recurring subscription fee in advance on a monthly or other
                      disclosed recurring interval; or
                    </li>
                    <li>
                      pre-payment giving you access for a specific time period
                      (&ldquo;Pre-Paid Period&rdquo;).
                    </li>
                  </ul>
                  <p>
                    Applicable tax rates would be calculated based on the billing information
                    you provide at the time of charge. If a Paid Subscription or voucher code
                    (&ldquo;Codes&rdquo;) is offered via a third party, separate third-party
                    payment terms may also apply in addition to these Terms.
                  </p>

                  <p className="font-bold text-black pt-1">Price and tax changes</p>
                  <p>
                    Should any Paid Subscription or Code be introduced and offered in the
                    future, Wave Music may adjust pricing or applicable taxes over time and
                    will communicate price changes in advance on reasonable notice. Changes
                    take effect at the start of the next billing period after notice, and you
                    may reject any price change by cancelling before it takes effect.
                  </p>

                  <p className="font-bold text-black pt-1">Renewal and Cancellation</p>
                  <p>
                    Except for fixed Pre-Paid Periods or Codes, recurring Paid Subscriptions
                    automatically renew at the end of each billing cycle unless cancelled
                    prior to renewal via your{" "}
                    <a
                      href={WAVE_ACCOUNT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Wave Account &amp; Support Portal
                    </a>{" "}
                    or by contacting{" "}
                    <a href={mailtoSupportHref} className={linkClass}>
                      {TERMS_CONTACT_EMAIL}
                    </a>
                    . Cancellation takes effect the day after the current period ends,
                    returning your account to the Free Service. Partial-period refunds are not
                    provided unless required by applicable law or expressly stated in these
                    Terms.
                  </p>

                  <p className="font-bold text-black pt-1">Withdrawal right</p>
                  <p>
                    Where mandatory consumer withdrawal laws apply to any future Trial or Paid
                    Subscription, you retain a fourteen (14) day statutory withdrawal window
                    unless you expressly consent to immediate digital performance upon start
                    of service. Because Wave Music currently provides access free of charge, no
                    payment or withdrawal fee applies to standard accounts.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    User Guidelines
                  </h3>
                  <p>
                    We&apos;ve established rules for accessing the Wave Music Service so the
                    platform remains safe and enjoyable for everyone. In accessing Wave Music,
                    you must comply with the{" "}
                    <Link href="/legal/user-guidelines" className={linkClass}>
                      Wave Music User Guidelines
                    </Link>{" "}
                    as well as all applicable laws, rules, and regulations, and respect the
                    intellectual property, privacy, and rights of third parties.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Brand Accounts
                  </h3>
                  <p>
                    If you establish a Wave Music account on behalf of a company, label,
                    organization, or brand (a &ldquo;Brand,&rdquo; and such account a
                    &ldquo;Brand Account&rdquo;), &ldquo;you&rdquo; and &ldquo;your&rdquo;
                    throughout these Terms apply to both you and the Brand. You warrant that
                    you are authorised to bind the Brand to these Terms. A Brand may follow
                    artists and curate playlists provided it does not imply unauthorised
                    endorsement or sponsorship and complies with all disclosure laws.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Export control and sanctions
                  </h3>
                  <p>
                    Wave Music&apos;s software and services may be subject to applicable
                    international export control and trade sanctions laws, including U.S. EAR
                    and OFAC regulations and equivalent restrictions in other jurisdictions. You
                    warrant that you are not located in an embargoed jurisdiction or listed on
                    any prohibited/restricted party list, and agree not to export or transfer
                    any Wave Music software or technology in violation of applicable export
                    laws.
                  </p>
                </div>
              </section>

              {/* Section 4: Content and Intellectual Property Rights */}
              <section
                id="4-content-and-intellectual-property-rights"
                className="scroll-mt-8 mb-12"
              >
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  4. Content and Intellectual Property Rights
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    User content
                  </h3>
                  <p className="font-bold text-black">
                    The content you post on the service
                  </p>
                  <p>
                    Wave Music users and creators may post, upload, or contribute content to
                    the Wave Music Service (&ldquo;User Content&rdquo;), including Creator
                    Studio audio uploads, track titles, playlist descriptions, custom playlist
                    or profile cover images stored via Cloudinary, and feedback submissions. You
                    are solely responsible for all User Content that you post.
                  </p>
                  <p>
                    You promise that, with respect to any User Content you post on Wave Music:
                    (1) you own or have all necessary rights and licences to post such User
                    Content; and (2) such User Content, and its use by Wave Music pursuant to
                    these Terms, does not (i) violate these Terms, applicable law, or the
                    intellectual property or other rights of any third party, or (ii) imply
                    any affiliation with or endorsement by Wave Music or any artist, band, or
                    record label without prior express written consent.
                  </p>
                  <p>
                    Please keep in mind that public profiles, Creator Studio tracks, and
                    shared playlists may be accessible and reshared by others across the
                    Service; use caution and review your account privacy settings before
                    sharing.
                  </p>

                  <p className="font-bold text-black pt-1">Monitoring user content</p>
                  <p>
                    Wave Music may, but has no general obligation to, monitor or review User
                    Content. Wave Music reserves the right to remove or disable access to any
                    User Content at any time without prior notice if it violates these Terms,
                    User Guidelines, or our{" "}
                    <Link
                      href="/legal/intellectual-property-policy"
                      className={linkClass}
                    >
                      Intellectual Property Policy
                    </Link>
                    .
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Permissions that you grant us
                  </h3>
                  <p className="font-bold text-black">User Content</p>
                  <p>
                    You retain ownership of your User Content when you upload or post it to
                    the Service. However, to host, transcode, and stream your User Content on
                    Wave Music, you grant Wave Music a non-exclusive, transferable,
                    sub-licensable, royalty-free, fully paid, irrevocable, worldwide license
                    to reproduce, make available, perform and display, adapt, format, and
                    distribute such User Content in connection with operating the Wave Music
                    Service. To the extent permitted under applicable law, you also agree not
                    to assert &ldquo;moral rights&rdquo; against routine technical delivery,
                    artwork resizing, or playback formatting on the platform.
                  </p>

                  <p className="font-bold text-black pt-1">Feedback</p>
                  <p>
                    If you provide ideas, feature suggestions, or bug reports regarding the
                    Wave Music Service (&ldquo;Feedback&rdquo;), such Feedback is non-confidential
                    and may be used by Wave Music without restriction or compensation.
                  </p>

                  <p className="font-bold text-black pt-1">Your Device</p>
                  <p>
                    You also grant us the right (1) to allow the Wave Music Service to use the
                    processor, bandwidth, and browser/local storage (such as IndexedDB and
                    localStorage audio/playback cache) on your Device to facilitate smooth
                    playback and library operation, and (2) to deliver service notices or
                    personalised content strictly in accordance with the{" "}
                    <Link href="/legal/privacy-policy" className={linkClass}>
                      Wave Music Privacy Policy
                    </Link>
                    .
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Content experience
                  </h3>
                  <p>
                    Across Home discovery shelves, Daily Mixes, Radio Stations, and Emilia AI
                    suggestions, placement and ordering of Content are driven by your active
                    listening language, taste profile, and catalog availability. Wave Music
                    maintains a clean, ad-free listening player without third-party display
                    advertisements.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Infringement claims
                  </h3>
                  <p>
                    Wave Music respects the rights of copyright and trademark owners. If you
                    believe any Content infringes your intellectual property rights, please see
                    the{" "}
                    <Link
                      href="/legal/intellectual-property-policy"
                      className={linkClass}
                    >
                      Wave Music Intellectual Property Policy
                    </Link>
                    .
                  </p>
                </div>
              </section>

              {/* Section 5: Customer Support, Information, Questions and Complaints */}
              <section
                id="5-customer-support-information-questions-and-complaints"
                className="scroll-mt-8 mb-12"
              >
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  5. Customer Support, Information, Questions and Complaints
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    Wave Music Support &amp; Community
                  </h3>
                  <p>
                    For account assistance, playlist/library troubleshooting, playback issues,
                    or general questions regarding these Terms, reach our Support team via the{" "}
                    <a
                      href={WAVE_ACCOUNT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Wave Account &amp; Support Portal
                    </a>{" "}
                    or email{" "}
                    <a href={mailtoSupportHref} className={linkClass}>
                      {TERMS_CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                  <p>
                    If you reside in the European Union, you may also consult the European
                    Commission online dispute resolution platform (ODR) at{" "}
                    <a
                      href="https://ec.europa.eu/consumers/odr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      https://ec.europa.eu/consumers/odr
                    </a>
                    .
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    India Grievance Mechanism
                  </h3>
                  <p>
                    We maintain dedicated grievance pathways for users and rights holders in
                    India so your request reaches the right review team quickly:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong className="font-bold text-black">Content support:</strong>{" "}
                      If you believe any content on Wave Music breaches our{" "}
                      <Link href="/legal/user-guidelines" className={linkClass}>
                        User Guidelines
                      </Link>{" "}
                      or infringes your rights, follow the reporting process in our{" "}
                      <Link
                        href="/legal/intellectual-property-policy"
                        className={linkClass}
                      >
                        Intellectual Property Policy
                      </Link>
                      .
                    </li>
                    <li>
                      <strong className="font-bold text-black">Account support:</strong>{" "}
                      For questions regarding your Wave Account, Google OAuth link, or
                      library sync, use the{" "}
                      <a
                        href={WAVE_ACCOUNT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        Wave Account &amp; Support Portal
                      </a>
                      .
                    </li>
                    <li>
                      <strong className="font-bold text-black">
                        Data protection support:
                      </strong>{" "}
                      For privacy or deletion inquiries, email{" "}
                      <a href={mailtoSupportHref} className={linkClass}>
                        {TERMS_CONTACT_EMAIL}
                      </a>{" "}
                      or review our{" "}
                      <Link href="/legal/privacy-policy" className={linkClass}>
                        Privacy Policy
                      </Link>
                      .
                    </li>
                    <li>
                      <strong className="font-bold text-black">
                        Service of legal process or regulatory notices:
                      </strong>{" "}
                      Address official notices to Attention: Grievance Officer via{" "}
                      <a href={mailtoGrievanceHref} className={linkClass}>
                        {TERMS_CONTACT_EMAIL}
                      </a>{" "}
                      with the subject line &ldquo;India Grievance Officer Notice&rdquo;.
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 6: Problems and Disputes */}
              <section id="6-problems-and-disputes" className="scroll-mt-8 mb-12">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  6. Problems and Disputes
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    Suspending and terminating the Wave Music Services
                  </h3>
                  <p>
                    These Terms continue to apply until terminated by either you or Wave
                    Music. Wave Music may suspend or terminate your access at any time if we
                    reasonably believe you have breached these Terms or our User Guidelines,
                    if we discontinue all or a material portion of the Service on reasonable
                    notice, or to comply with applicable law. You may stop using Wave Music
                    and delete your account at any time via your{" "}
                    <a
                      href={WAVE_ACCOUNT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Wave Account Portal
                    </a>{" "}
                    or by emailing{" "}
                    <a href={mailtoSupportHref} className={linkClass}>
                      {TERMS_CONTACT_EMAIL}
                    </a>
                    .
                  </p>
                  <p>
                    Sections 2, 3, 4, 6, and 7, along with any provisions that by their nature
                    should survive termination, remain in effect after termination.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Warranty disclaimers
                  </h3>
                  <p>
                    Wave Music endeavours to operate the Service with reasonable care and
                    skill; however, subject to applicable statutory consumer protections, the
                    Wave Music Service is provided &ldquo;as is&rdquo; and &ldquo;as
                    available,&rdquo; without warranties of any kind, whether express, implied,
                    or statutory, including implied warranties of merchantability, fitness for
                    a particular purpose, or non-infringement. Neither Wave Music nor any
                    content owner warrants that the Service or third-party streams will be
                    uninterrupted, error-free, or free of harmful components. Explicit-content
                    filters, where available, are assistive controls and may not catch all
                    sensitive material; you may skip or stop playback of any track at any time.
                  </p>
                  <p>
                    Some jurisdictions do not permit exclusion of implied warranties or
                    statutory consumer rights, so certain exclusions above may not apply to
                    you.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Limitation of Liability and Time for Filing a Claim
                  </h3>
                  <p>
                    Subject to applicable law, your sole and exclusive remedy for any
                    dissatisfaction with the Wave Music Service or any Third-Party Application
                    is to uninstall any Wave Music web app and discontinue using the Service.
                  </p>
                  <p className="font-bold text-black">
                    In no event will Wave Music, its contributors, affiliates, suppliers, or
                    licensors be liable for (1) any indirect, special, incidental, punitive,
                    exemplary, or consequential damages; (2) any loss of use, data, business,
                    or profits (whether direct or indirect) arising out of your use of or
                    inability to access the Wave Music Service, devices, or Third-Party
                    Applications; or (3) aggregate liability for all claims exceeding the
                    greater of (a) the amounts paid by you to Wave Music during the twelve (12)
                    months prior to the first claim, or (b) USD $30.00 (or equivalent local
                    currency). Any recoverable loss is strictly limited to losses reasonably
                    foreseeable.
                  </p>
                  <p>
                    Nothing in these Terms limits liability for fraud, fraudulent
                    misrepresentation, death or personal injury caused by negligence, or any
                    other liability that cannot lawfully be excluded under applicable law.
                  </p>
                  <p className="font-bold text-black">
                    Except where prohibited by applicable law, any claim arising under these
                    Terms must be commenced within one (1) year after the date the claiming
                    party first knows or reasonably should know of the event giving rise to
                    the claim; otherwise, the claim is permanently barred.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Third Party Rights
                  </h3>
                  <p>
                    Content owners and certain distributors (such as mobile/desktop platform
                    store operators) are intended third-party beneficiaries with the right to
                    enforce applicable provisions of these Terms directly against you. If you
                    access a Wave Music app packaged for Apple iOS via the Apple App Store,
                    Apple Inc. is not responsible for the Wave Music Service, its maintenance,
                    or any Content or IP claims, and Apple and its subsidiaries are
                    third-party beneficiaries of these Terms with respect to iOS access.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-2">
                    Indemnification
                  </h3>
                  <p>
                    You agree to indemnify and hold Wave Music harmless from reasonably
                    foreseeable direct losses, damages, and reasonable legal expenses arising
                    from: (1) your breach of these Terms; (2) any User Content you post or
                    upload via Creator Studio or playlists; (3) your activity on or through
                    the Wave Music Service; or (4) your violation of any law or third-party
                    right.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-3">
                    Governing Law, Mandatory Arbitration and Venue
                  </h3>
                  <p className="font-bold text-black">
                    6.1 Governing Law / Jurisdiction
                  </p>
                  <p>
                    Unless otherwise required by mandatory consumer protection laws in your
                    country of residence, these Terms and any dispute arising out of them are
                    governed by the laws and courts listed below without regard to conflict-of-law
                    principles:
                  </p>

                  {/* Green Header Table: Governing Law / Jurisdiction */}
                  <div className="my-7 overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                    <table className="w-full min-w-[640px] border-collapse text-left">
                      <caption className="sr-only">
                        Governing Law and Jurisdiction by Country or Region
                      </caption>
                      <thead>
                        <tr className="bg-[#1ed760] text-black">
                          <th
                            scope="col"
                            className="w-[34%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                          >
                            Country or region
                          </th>
                          <th
                            scope="col"
                            className="w-[33%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                          >
                            Choice of Law
                          </th>
                          <th
                            scope="col"
                            className="w-[33%] px-5 py-4 text-[15px] font-bold align-top"
                          >
                            Jurisdiction
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e5e7eb] bg-white">
                        {GOVERNING_LAW_ROWS.map((row) => (
                          <tr
                            key={row.region}
                            className="hover:bg-[#fafafa] transition-colors duration-150"
                          >
                            <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] font-bold leading-[1.58] text-[#111111] align-top">
                              {row.region}
                            </td>
                            <td className="border-r border-[#ececec] px-5 py-5 text-[14.5px] leading-[1.6] text-[#222222] align-top space-y-2">
                              {row.choiceOfLaw.map((line, i) => (
                                <p key={i}>{line}</p>
                              ))}
                            </td>
                            <td className="px-5 py-5 text-[14.5px] leading-[1.6] text-[#222222] align-top space-y-2">
                              {row.jurisdiction.map((line, i) => (
                                <p key={i}>{line}</p>
                              ))}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="font-bold text-black uppercase tracking-[0.01em]">
                    6.2 Class Action Waiver
                  </p>
                  <p>
                    WHERE PERMITTED UNDER APPLICABLE LAW, YOU AND WAVE MUSIC AGREE THAT EACH
                    MAY BRING CLAIMS AGAINST THE OTHER ONLY IN YOUR OR ITS INDIVIDUAL CAPACITY
                    AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY PURPORTED CLASS OR
                    REPRESENTATIVE ACTION. Unless both you and Wave Music agree, no arbitrator
                    or judge may consolidate more than one person&apos;s claims or preside over
                    any form of representative or class proceeding.
                  </p>

                  <p className="font-bold text-black uppercase tracking-[0.01em] pt-2">
                    6.3 Arbitration
                  </p>
                  <p>
                    Where this Section 6.3 is enforceable in your jurisdiction, the following
                    binding individual arbitration terms apply:
                  </p>
                  <ul className="space-y-3 pl-0 list-none">
                    <li>
                      <strong className="font-bold text-black">
                        6.3.1 Dispute resolution and arbitration:
                      </strong>{" "}
                      Except as provided in Section 6.3.2, disputes arising out of or
                      relating to these Terms or your use of the Wave Music Service will be
                      resolved through binding individual arbitration rather than jury or
                      class proceedings.
                    </li>
                    <li>
                      <strong className="font-bold text-black">6.3.2 Exceptions:</strong>{" "}
                      Nothing herein limits either party&apos;s right to (1) bring an
                      individual claim in small claims court, (2) pursue regulatory agency
                      enforcement, (3) seek injunctive relief in court, or (4) file suit in
                      court for intellectual property infringement.
                    </li>
                    <li>
                      <strong className="font-bold text-black">
                        6.3.3 Arbitration rules:
                      </strong>{" "}
                      Arbitration shall be conducted in English under the Rules of Arbitration
                      of the International Chamber of Commerce (&ldquo;ICC Rules&rdquo;) in
                      accordance with the governing law identified in Section 6.1, unless
                      mandatory local arbitration statutes require a different forum.
                    </li>
                    <li>
                      <strong className="font-bold text-black">
                        6.3.4 Time for filing:
                      </strong>{" "}
                      Any arbitration demand must be commenced within ONE (1) YEAR after the
                      claiming party knows or reasonably should know of the event giving rise
                      to the claim (or the shortest period permitted under mandatory local
                      law).
                    </li>
                    <li>
                      <strong className="font-bold text-black">
                        6.3.5 Notice; Process:
                      </strong>{" "}
                      Prior to initiating arbitration, the initiating party must send a
                      written Notice of Dispute describing the claim and relief sought to{" "}
                      <a href={mailtoSupportHref} className={linkClass}>
                        {TERMS_CONTACT_EMAIL}
                      </a>
                      . Both parties agree to negotiate in good faith for thirty (30) days
                      before commencing formal arbitration, and to preserve confidentiality of
                      arbitration disclosures except as required by law.
                    </li>
                    <li>
                      <strong className="font-bold text-black">
                        6.3.6 Modifications:
                      </strong>{" "}
                      If Wave Music materially amends this arbitration clause, you may reject
                      the update by notifying us within 30 days at {TERMS_CONTACT_EMAIL},
                      upon which your account will be closed and the prior arbitration wording
                      will survive.
                    </li>
                    <li>
                      <strong className="font-bold text-black">
                        6.3.7 Enforceability:
                      </strong>{" "}
                      If Section 6.2 or the entirety of Section 6.3 is found unenforceable,
                      Section 6.1 governs court jurisdiction and venue.
                    </li>
                  </ul>
                </div>
              </section>

              {/* Section 7: About these Terms */}
              <section id="7-about-these-terms" className="scroll-mt-8">
                <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                  7. About these Terms
                </h2>
                <div className="space-y-4 text-[15.5px] leading-[1.68] text-[#222222]">
                  <p>
                    Under applicable law, you may retain certain statutory consumer rights that
                    cannot be limited by contract; nothing in these Terms restricts those
                    non-waivable rights.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-1">Changes</h3>
                  <p>
                    We may update these Terms (and incorporated policies) from time to time by
                    posting a revised version on the Wave Music Service and, for material
                    updates, providing prominent in-app or email notice before changes take
                    effect. Your continued access after updated Terms take effect
                    constitutes acceptance; if you disagree, you may stop using the Service
                    and close your account.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    Entire Agreement
                  </h3>
                  <p>
                    These Terms, together with the policies incorporated herein by reference —
                    including the{" "}
                    <Link href="/legal/user-guidelines" className={linkClass}>
                      Wave Music User Guidelines
                    </Link>
                    , the{" "}
                    <Link
                      href="/legal/intellectual-property-policy"
                      className={linkClass}
                    >
                      Wave Music Intellectual Property Policy
                    </Link>
                    , the{" "}
                    <Link href="/legal/privacy-policy" className={linkClass}>
                      Wave Music Privacy Policy
                    </Link>
                    , and the{" "}
                    <Link href="/legal/cookies-policy" className={linkClass}>
                      Wave Cookie Policy
                    </Link>{" "}
                    — constitute the entire agreement between you and Wave Music regarding the
                    Wave Music Service.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    Severability and Waiver
                  </h3>
                  <p>
                    If any provision of these Terms is held invalid or unenforceable, the
                    remaining provisions remain in full force and effect. Any failure by Wave
                    Music or a third-party beneficiary to enforce a right does not constitute
                    a waiver of that right.
                  </p>

                  <h3 className="text-[19px] font-extrabold text-black pt-1">
                    Assignment
                  </h3>
                  <p>
                    Wave Music may assign these Terms or delegate its rights and obligations
                    under them in whole or in part. You may not assign or transfer your rights
                    or obligations under these Terms to any third party.
                  </p>

                  <p className="text-[15.5px] text-[#222222] pt-4">
                    We hope you enjoy listening on Wave Music!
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
                {TERMS_TOC.map((item) => {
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
