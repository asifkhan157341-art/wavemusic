"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const CONTACT_EMAIL = "wave.music.app@gmail.com";
const REPORTS_STORAGE_KEY = "wave_static_reports";

interface ReportCategory {
  id: string;
  title: string;
  description: string;
}

const REPORT_CATEGORIES: ReadonlyArray<ReportCategory> = [
  {
    id: "sexual-content",
    title: "Sexual content",
    description:
      "Content that contains sexually explicit material such as pornography or advocates for sexual themes related to rape, incest, or non-consensual nudity.",
  },
  {
    id: "violent-or-dangerous",
    title: "Violent or dangerous content",
    description:
      "Content that incites violence or promotes acts of terrorism, self-harm/suicide, animal cruelty, or graphic depictions of violence.",
  },
  {
    id: "hateful-or-abusive",
    title: "Hateful or abusive content",
    description:
      "Content targeting individuals or groups based on race, ethnicity, religion, gender, sexual orientation, or other protected characteristics, as well as cyberbullying and harassment.",
  },
  {
    id: "deceptive-content",
    title: "Deceptive content",
    description:
      "Content that intentionally deceives users, such as promoting financial scams.",
  },
  {
    id: "child-abuse",
    title: "Child abuse or exploitation",
    description:
      "Content that promotes, solicits, or facilitates child sexual abuse or exploitation.",
  },
  {
    id: "content-i-dont-like",
    title: "Content I don’t like",
    description:
      "If you choose this option, Wave Music may keep a record of your feedback, but the content will not be reviewed against Wave Music's Platform Rules",
  },
];

const INFRINGING_CATEGORY: ReportCategory = {
  id: "infringing-or-illegal",
  title: "Report infringing or illegal content",
  description:
    "Tell us why this content may be illegal or violate your intellectual property rights (such as copyright or trademark).",
};

interface SavedReport {
  categoryId: string;
  categoryTitle: string;
  email: string;
  details: string;
  targetType?: string;
  targetId?: string;
  targetName?: string;
  submittedAt: string;
}

export function ReportContentClient() {
  const searchParams = useSearchParams();
  const targetType = searchParams.get("type") || "";
  const targetId = searchParams.get("id") || "";
  const targetName = searchParams.get("name") || "";

  const [selectedCategory, setSelectedCategory] = useState<ReportCategory | null>(null);
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!selectedCategory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCategory(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCategory]);

  const handleOpenCategory = (cat: ReportCategory) => {
    setSelectedCategory(cat);
    setSubmittedAt(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory) return;

    const cleanEmail = email.trim();
    const cleanDetails = details.trim();
    if (!cleanEmail || !cleanDetails) return;

    const timestamp = new Date().toISOString();
    const entry: SavedReport = {
      categoryId: selectedCategory.id,
      categoryTitle: selectedCategory.title,
      email: cleanEmail,
      details: cleanDetails,
      ...(targetType ? { targetType } : {}),
      ...(targetId ? { targetId } : {}),
      ...(targetName ? { targetName } : {}),
      submittedAt: timestamp,
    };

    try {
      const raw = window.localStorage.getItem(REPORTS_STORAGE_KEY);
      const existing: SavedReport[] = raw ? JSON.parse(raw) : [];
      window.localStorage.setItem(
        REPORTS_STORAGE_KEY,
        JSON.stringify([...(Array.isArray(existing) ? existing : []), entry])
      );
    } catch {
    }

    setSubmittedAt(timestamp);
    setToastMessage("Your report submitted");
  };

  const canSubmit = email.trim().length > 0 && details.trim().length > 0;

  return (
    <main className="min-h-screen bg-[#121212] text-white selection:bg-[#1ed760] selection:text-black">
      <div className="mx-auto w-full max-w-[780px] px-6 py-16 sm:py-20">
        <h1 className="text-[36px] sm:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.12] text-white">
          Report content on Wave Music
        </h1>

        <p className="mt-7 text-[15px] leading-[1.6] text-[#f0f0f0]">
          Seen or heard something on Wave Music that you want to report? Choose
          from the options below to report content that violates our Platform
          Rules, violates your intellectual property rights, or is otherwise
          illegal. Any questions?{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-[#1ed760] font-semibold hover:underline"
          >
            Contact us.
          </a>
        </p>

        {targetName && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#242424] border border-white/10 px-4 py-1.5 text-[13px] text-[#e5e5e5]">
            <span className="text-[#a7a7a7] capitalize">
              {targetType || "Content"}:
            </span>
            <span className="font-semibold text-white">{targetName}</span>
          </div>
        )}

        <h2 className="mt-8 text-[15px] font-bold text-white">
          Report content that violates Wave Music&rsquo;s Platform Rules
        </h2>

        <div className="mt-4 space-y-1.5 text-[15px] leading-[1.6] text-[#f0f0f0]">
          <p>
            If you think a{" "}
            <strong className="font-bold text-white">
              music track, podcast or audiobook
            </strong>{" "}
            should be labelled as &lsquo;Explicit&rsquo;, contact us{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[#1ed760] font-semibold hover:underline"
            >
              here
            </a>
            .
          </p>
          <p>
            To report{" "}
            <strong className="font-bold text-white">music tracks</strong> that
            may violate our{" "}
            <Link
              href="/legal/user-guidelines"
              className="text-[#1ed760] font-semibold hover:underline"
            >
              Platform Rules
            </Link>
            , contact us{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[#1ed760] font-semibold hover:underline"
            >
              here
            </a>
            .
          </p>
          <p>
            If you&rsquo;ve noticed something else on Wave Music that you think
            might violate our{" "}
            <Link
              href="/legal/user-guidelines"
              className="text-[#1ed760] font-semibold hover:underline"
            >
              Platform Rules
            </Link>
            , let us know using the form below.
          </p>
        </div>

        <h2 className="mt-8 mb-6 text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-white">
          Choose the best description of the content you&rsquo;re reporting.
        </h2>

        <div className="space-y-1">
          {REPORT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleOpenCategory(category)}
              className="w-full text-left px-6 sm:px-8 py-6 rounded-[4px] flex items-center justify-between gap-6 bg-transparent hover:bg-[#2a2a2a] active:bg-[#222222] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <div className="min-w-0 max-w-[600px]">
                <div className="text-[16px] font-bold text-white leading-snug">
                  {category.title}
                </div>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#e5e5e5]">
                  {category.description}
                </p>
              </div>
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6 text-[#e5e5e5] flex-shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="text-[15px] font-bold text-white">
            Report infringing or illegal content
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#f0f0f0]">
            To report content that you think might be illegal or violate your
            intellectual property rights,{" "}
            <button
              type="button"
              onClick={() => handleOpenCategory(INFRINGING_CATEGORY)}
              className="text-[#1ed760] font-semibold hover:underline cursor-pointer"
            >
              fill out this form
            </button>
            . Unless the content is being reported for intellectual property
            reasons such as copyright or trademark, content reported through
            this form will also be reviewed for violations of our{" "}
            <Link
              href="/legal/user-guidelines"
              className="text-[#1ed760] font-semibold hover:underline"
            >
              Platform Rules
            </Link>
            .
          </p>
        </section>
      </div>

      {selectedCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
          onClick={() => setSelectedCategory(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[600px] rounded-[12px] bg-[#181818] border border-white/[0.08] p-7 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.85)]"
          >
            <h2
              id="report-modal-title"
              className="text-[22px] font-extrabold tracking-[-0.02em] text-white"
            >
              {selectedCategory.title}
            </h2>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#e5e5e5]">
              {selectedCategory.description}
            </p>

            {targetName && (
              <p className="mt-3 text-[13px] text-[#b3b3b3]">
                Reporting{" "}
                <span className="capitalize">{targetType || "content"}</span>:{" "}
                <span className="text-white font-semibold">{targetName}</span>
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="report-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="report-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-[6px] border border-[#727272] bg-[#121212] px-4 py-3 text-[15px] text-white placeholder:text-[#a7a7a7] outline-none transition-colors focus:border-white"
                />
              </div>

              <div>
                <label htmlFor="report-details" className="sr-only">
                  Report details
                </label>
                <textarea
                  id="report-details"
                  required
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe the content you are reporting..."
                  className="w-full resize-y rounded-[6px] border border-[#727272] bg-[#121212] px-4 py-3 text-[15px] text-white placeholder:text-[#a7a7a7] outline-none transition-colors focus:border-white"
                />
              </div>

              {submittedAt && (
                <p className="text-[13px] font-medium text-[#1ed760]">
                  Your report submitted. Your entry has been kept right here on
                  this page.
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  className="px-5 py-2.5 text-[14px] font-bold text-[#e5e5e5] hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="rounded-full bg-[#1ed760] hover:bg-[#1fdf64] disabled:bg-[#1ed760]/40 disabled:text-black/60 disabled:cursor-not-allowed px-6 py-2.5 text-[14px] font-bold text-black transition-colors cursor-pointer"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2.5 rounded-md bg-[#282828] border border-white/10 px-5 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.7)] text-[14px] font-semibold text-white"
        >
          <span className="w-5 h-5 rounded-full bg-[#1ed760] text-black flex items-center justify-center flex-shrink-0">
            <svg
              viewBox="0 0 16 16"
              className="w-3.5 h-3.5 fill-current"
              aria-hidden="true"
            >
              <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
            </svg>
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </main>
  );
}
