"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { GuidesSubNav } from "@/components/GuidesSubNav";
import { LegalFooter } from "@/components/LegalFooter";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { CookiePreferencesModal } from "@/components/CookiePreferencesModal";

const CONTACT_UPDATED = "19 December 2026";
const CONTACT_EMAIL = "wave.music.app@gmail.com";

const TOPICS = [
  { value: "feature", label: "Feature Request / Suggestion" },
  { value: "bug", label: "Bug Report / Broken Song" },
  { value: "audio", label: "Audio Quality & Streaming" },
  { value: "creator", label: "Creator Studio / Upload Issue" },
  { value: "pwa", label: "App Install / PWA Issue" },
  { value: "legal", label: "Copyright / Legal Inquiry" },
  { value: "other", label: "General Question / Praise" },
] as const;

interface ContactChannel {
  channel: string;
  details: string;
  actionLabel: string;
  href: string;
  external?: boolean;
  internal?: boolean;
}

const CONTACT_CHANNELS: ReadonlyArray<ContactChannel> = [
  {
    channel: "Direct Email",
    details: "General inquiries, bug reports, developer notes, and feedback.",
    actionLabel: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    external: false,
  },
  {
    channel: "Instagram Community",
    details: "Updates, release highlights, playlist picks, and audio reels.",
    actionLabel: "@wavemusic.app",
    href: "https://instagram.com",
    external: true,
  },
  {
    channel: "Twitter / X",
    details: "Quick feedback, track requests, and project announcements.",
    actionLabel: "@WaveMusicApp",
    href: "https://x.com",
    external: true,
  },
  {
    channel: "Copyright & IP Reports",
    details: "Takedown notices or trademark inquiries regarding catalog content.",
    actionLabel: "View IP Policy",
    href: "/legal/intellectual-property-policy",
    internal: true,
  },
];

interface PreparedSubmission {
  id: string;
  name: string;
  email: string;
  topicLabel: string;
  message: string;
  createdAt: string;
  mailtoHref: string;
}

export function ContactClient() {
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0].value);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState<PreparedSubmission | null>(null);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedMsg = message.trim();
    const cleanedEmail = email.trim();
    const cleanedName = name.trim();

    if (cleanedMsg.length < 5) {
      setError("Please enter a short message (at least 5 characters).");
      return;
    }
    if (cleanedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setError("Please enter a valid email address or leave it blank.");
      return;
    }

    setError("");
    const topicLabel =
      TOPICS.find((t) => t.value === topic)?.label || "General Feedback";
    const subject = `[Wave Music] ${topicLabel}${cleanedName ? ` — ${cleanedName}` : ""}`;
    const bodyLines = [
      `Topic: ${topicLabel}`,
      cleanedName ? `Name: ${cleanedName}` : "Name: Anonymous",
      cleanedEmail ? `Reply Email: ${cleanedEmail}` : null,
      "",
      cleanedMsg,
    ].filter((line): line is string => line !== null);

    const record: PreparedSubmission = {
      id: `WM-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      name: cleanedName || "Anonymous",
      email: cleanedEmail,
      topicLabel,
      message: cleanedMsg,
      createdAt: new Date().toLocaleString(),
      mailtoHref: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`,
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("wave_contact_notes") || "[]"
      );
      const next = Array.isArray(existing)
        ? [record, ...existing].slice(0, 10)
        : [record];
      localStorage.setItem("wave_contact_notes", JSON.stringify(next));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }

    setCopied(false);
    setSubmitted(record);
  };

  const handleCopyMessage = async () => {
    if (!submitted) return;
    const text = [
      `Ref: ${submitted.id}`,
      `Topic: ${submitted.topicLabel}`,
      `Name: ${submitted.name}`,
      submitted.email ? `Email: ${submitted.email}` : null,
      "",
      submitted.message,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setName("");
    setEmail("");
    setTopic(TOPICS[0].value);
    setMessage("");
    setError("");
    setCopied(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181818]">
      {/* Reading progress hairline — matches Cookies, Legal & FAQ */}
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
              Contact Us &amp; Feedback
            </h1>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[15px] text-[#181818]">
                Effective as of {CONTACT_UPDATED}
              </p>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#d4d4d4] hover:border-black bg-[#fafafa] hover:bg-[#f2f2f2] px-4 py-1.5 text-[13px] font-bold text-[#181818] transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#1ed760]" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>

            {/* Inline TOC */}
            <nav aria-label="Contact sections" className="mt-7 mb-8">
              <ul className="space-y-2.5 text-[15.5px]">
                <li>
                  <a href="#channels" className={linkClass}>
                    1. Contact Channels
                  </a>
                </li>
                <li>
                  <a href="#feedback" className={linkClass}>
                    2. Send Feedback or Report an Issue
                  </a>
                </li>
                <li>
                  <a href="#before-reaching-out" className={linkClass}>
                    3. Helpful Resources Before You Write
                  </a>
                </li>
                <li>
                  <a href="#project-note" className={linkClass}>
                    4. Educational Project Notice
                  </a>
                </li>
              </ul>
            </nav>

            <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-9">
              Have a suggestion for Wave Music, found a broken stream, or want
              to ask about Creator Studio uploads? Reach out through any of the
              channels below or compose a structured message using the feedback
              form.
            </p>

            {/* Section 1: Contact Channels Table */}
            <section id="channels" className="scroll-mt-8 mb-12">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                1. Contact Channels
              </h2>

              <div className="my-5 overflow-x-auto border border-[#e5e7eb] rounded-[3px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                <table className="w-full min-w-[620px] border-collapse text-left">
                  <caption className="sr-only">
                    Wave Music official contact and support channels
                  </caption>
                  <thead>
                    <tr className="bg-[#1ed760] text-black">
                      <th
                        scope="col"
                        className="w-[26%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                      >
                        Channel
                      </th>
                      <th
                        scope="col"
                        className="w-[46%] border-r border-black/15 px-5 py-4 text-[15px] font-bold align-top"
                      >
                        Best For
                      </th>
                      <th
                        scope="col"
                        className="w-[28%] px-5 py-4 text-[15px] font-bold align-top"
                      >
                        Link / Address
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5e7eb] bg-white">
                    {CONTACT_CHANNELS.map((row) => (
                      <tr
                        key={row.channel}
                        className="hover:bg-[#fafafa] transition-colors duration-150"
                      >
                        <td className="px-5 py-5 text-[14.5px] font-bold text-[#111111] border-r border-[#ececec] align-top">
                          {row.channel}
                        </td>
                        <td className="px-5 py-5 text-[14.5px] leading-[1.6] text-[#222222] border-r border-[#ececec] align-top">
                          {row.details}
                        </td>
                        <td className="px-5 py-5 text-[14.5px] align-top">
                          {row.internal ? (
                            <Link href={row.href} className={linkClass}>
                              {row.actionLabel} &rarr;
                            </Link>
                          ) : (
                            <a
                              href={row.href}
                              target={row.external ? "_blank" : undefined}
                              rel={
                                row.external ? "noopener noreferrer" : undefined
                              }
                              className={linkClass}
                            >
                              {row.actionLabel} &rarr;
                            </a>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 2: Interactive Feedback & Issue Composer */}
            <section id="feedback" className="scroll-mt-8 mb-12">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-3">
                2. Send Feedback or Report an Issue
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-6">
                Fill in the details below to draft a clean support message.
                After submitting, you can open it directly in your email client
                or copy it with a reference ID.
              </p>

              <div className="rounded-[4px] border border-[#e5e7eb] bg-[#fafafa] p-6 sm:p-7">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[14px] font-bold text-[#111111] mb-1.5"
                        >
                          Your Name{" "}
                          <span className="font-normal text-[#6b7280]">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Asif Khan"
                          className="w-full rounded-[4px] border border-[#d4d4d4] focus:border-black bg-white px-3.5 py-2.5 text-[15px] text-black placeholder-[#9ca3af] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[14px] font-bold text-[#111111] mb-1.5"
                        >
                          Reply Email{" "}
                          <span className="font-normal text-[#6b7280]">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-[4px] border border-[#d4d4d4] focus:border-black bg-white px-3.5 py-2.5 text-[15px] text-black placeholder-[#9ca3af] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-[14px] font-bold text-[#111111] mb-1.5"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-[4px] border border-[#d4d4d4] focus:border-black bg-white px-3.5 py-2.5 text-[15px] text-black focus:outline-none transition-colors"
                      >
                        {TOPICS.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[14px] font-bold text-[#111111] mb-1.5"
                      >
                        Message <span className="text-[#117a37]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe your feedback, broken track title, feature idea, or technical issue..."
                        className="w-full rounded-[4px] border border-[#d4d4d4] focus:border-black bg-white px-3.5 py-2.5 text-[15px] text-black placeholder-[#9ca3af] focus:outline-none transition-colors resize-y"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-[14px] font-medium text-red-700"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1ed760] hover:bg-[#19c354] px-6 py-2.5 text-[14.5px] font-bold text-black transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0 cursor-pointer"
                      >
                        <span>Prepare &amp; Send Feedback</span>
                        <span aria-hidden="true">&rarr;</span>
                      </button>

                      <span className="text-[13px] text-[#5e5e5e]">
                        Saved locally in your browser until sent via email.
                      </span>
                    </div>
                  </form>
                ) : (
                  <div className="border-l-[3px] border-l-[#1ed760] pl-5 py-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#117a37] mb-1">
                      Message Draft Saved • Ref {submitted.id}
                    </p>
                    <h3 className="text-[22px] font-black tracking-[-0.02em] text-black mb-2">
                      Ready to Send!
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#222222] mb-4">
                      Because Wave Music runs without a hosted mail server, your
                      note has been saved locally in this browser. Click{" "}
                      <strong className="text-black">Open in Email App</strong>{" "}
                      to deliver it straight to{" "}
                      <strong className="text-black">{CONTACT_EMAIL}</strong>,
                      or copy it below.
                    </p>

                    <div className="rounded-[4px] border border-[#e5e7eb] bg-white p-4 text-[14px] leading-[1.6] text-[#222222] mb-5 space-y-1">
                      <div>
                        <strong className="text-black">Topic:</strong>{" "}
                        {submitted.topicLabel}
                      </div>
                      <div>
                        <strong className="text-black">From:</strong>{" "}
                        {submitted.name}
                        {submitted.email ? ` (${submitted.email})` : ""}
                      </div>
                      <div className="text-[13px] text-[#5e5e5e]">
                        {submitted.createdAt}
                      </div>
                      <p className="pt-2 border-t border-[#ececec] whitespace-pre-wrap">
                        {submitted.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={submitted.mailtoHref}
                        className="inline-flex items-center gap-2 rounded-full bg-[#1ed760] hover:bg-[#19c354] px-5 py-2.5 text-[14px] font-bold text-black transition-colors"
                      >
                        Open in Email App &rarr;
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="rounded-full border border-[#d4d4d4] hover:border-black bg-white px-5 py-2.5 text-[14px] font-bold text-[#181818] transition-colors cursor-pointer"
                      >
                        {copied ? "Copied!" : "Copy Message"}
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-[14px] font-bold text-[#117a37] hover:underline px-2 cursor-pointer"
                      >
                        Write Another
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Section 3: Helpful Resources */}
            <section id="before-reaching-out" className="scroll-mt-8 mb-10">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                3. Helpful Resources Before You Write
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222] mb-4">
                Many common playback, playlist, login sync, and upload questions
                are already answered with step-by-step instructions:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[15.5px] leading-[1.68] text-[#222222]">
                <li>
                  <Link href="/faq" className={linkClass}>
                    FAQ &amp; Support
                  </Link>{" "}
                  — instant troubleshooting for audio, sync, lyrics, and Creator
                  Studio uploads.
                </li>
                <li>
                  <Link href="/tips-and-tricks" className={linkClass}>
                    Tips &amp; Tricks
                  </Link>{" "}
                  — search tips, playlist shortcuts, and verified Windows/Mac
                  hotkeys.
                </li>
                <li>
                  <Link href="/how-it-works" className={linkClass}>
                    How It Works
                  </Link>{" "}
                  — streaming pipeline, ML recommendations, and language
                  detection.
                </li>
                <li>
                  <Link href="/legal/privacy-policy" className={linkClass}>
                    Privacy Policy
                  </Link>{" "}
                  &amp;{" "}
                  <Link href="/legal/cookies-policy" className={linkClass}>
                    Wave Cookie Policy
                  </Link>{" "}
                  — how Wave handles storage, privacy, and preferences.
                </li>
              </ul>
            </section>

            {/* Section 4: Educational Project Note */}
            <section id="project-note" className="scroll-mt-8 mb-10">
              <h2 className="text-[28px] sm:text-[32px] font-black tracking-[-0.025em] text-black mb-4">
                4. Educational Project Notice
              </h2>
              <p className="text-[15.5px] leading-[1.68] text-[#222222]">
                Wave Music is a non-commercial platform built purely for college
                and educational demonstration purposes. Response times on
                community handles may vary depending on project development
                cycles.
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
