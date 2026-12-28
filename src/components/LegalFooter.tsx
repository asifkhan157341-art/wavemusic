import React from "react";
import Link from "next/link";
import {
  WAVE_ACCOUNT_URL,
  WAVE_DOWNLOAD_URL,
  WAVE_PLAYER_URL,
} from "@/lib/waveConfig";

export function LegalFooter() {
  return (
    <footer className="bg-black text-white pt-14 pb-12 px-5 sm:px-8">
      <div className="max-w-[1170px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1fr_auto] gap-10 mb-14">
          <div>
            <Link
              href="/legal/cookies-policy"
              className="inline-flex items-center"
            >
              <img
                src="/assets/wave-music-logo.png"
                alt="Wave Music"
                className="h-11 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#919496] mb-1">
              Wave Music
            </h3>
            <Link
              href="/about"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              About Wave
            </Link>
            <Link
              href="/docs"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Wave Docs
            </Link>
            <Link
              href="/docs/technologies"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Tech Stack
            </Link>
            <Link
              href="/how-it-works"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/about#team"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Team
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#919496] mb-1">
              Legal
            </h3>
            <Link
              href="/legal/end-user-agreement"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Terms of Use
            </Link>
            <Link
              href="/legal/privacy-policy"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/cookies-policy"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Cookies
            </Link>
            <Link
              href="/legal/user-guidelines"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              User Guidelines
            </Link>
            <Link
              href="/legal/intellectual-property-policy"
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Intellectual Property
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#919496] mb-1">
              Useful Links
            </h3>
            <a
              href={WAVE_PLAYER_URL}
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Web Player
            </a>
            <a
              href={WAVE_DOWNLOAD_URL}
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Free Mobile App
            </a>
            <a
              href={WAVE_ACCOUNT_URL}
              className="text-[15px] text-white hover:text-[#1ed760] transition-colors"
            >
              Wave Account
            </a>
          </div>

          <div className="flex items-start gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 rounded-full bg-[#222326] hover:text-[#1ed760] flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="w-11 h-11 rounded-full bg-[#222326] hover:text-[#1ed760] flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-11 h-11 rounded-full bg-[#222326] hover:text-[#1ed760] flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#919496]">
            <Link
              href="/legal/end-user-agreement"
              className="hover:text-[#1ed760] transition-colors"
            >
              Legal
            </Link>
            <Link
              href="/legal/privacy-policy"
              className="hover:text-[#1ed760] transition-colors"
            >
              Safety &amp; Privacy Center
            </Link>
            <Link
              href="/legal/privacy-policy"
              className="hover:text-[#1ed760] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/cookies-policy"
              className="hover:text-[#1ed760] transition-colors"
            >
              Cookies
            </Link>
            <Link
              href="/about"
              className="hover:text-[#1ed760] transition-colors"
            >
              About Wave
            </Link>
            <Link
              href="/legal/user-guidelines"
              className="hover:text-[#1ed760] transition-colors"
            >
              User Guidelines
            </Link>
          </div>

          <div className="text-[12px] text-[#919496] whitespace-nowrap">
            &copy; 2026 Wave Music
          </div>
        </div>
      </div>
    </footer>
  );
}
