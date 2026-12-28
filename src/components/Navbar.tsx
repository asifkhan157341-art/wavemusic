"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useWaveAuth } from "@/hooks/useWaveAuth";
import {
  NAVBAR_EXPLORE_COLUMNS,
  NAVBAR_EXPLORE_QUICK_LINKS,
} from "@/data/aboutData";
import {
  WAVE_ACCOUNT_URL,
  WAVE_DOWNLOAD_URL,
  WAVE_PLAYER_URL,
} from "@/lib/waveConfig";

interface NavbarProps {
  onOpenCookiePrefs?: () => void;
  theme?: "black" | "transparent" | "white";
  partnerLogo?: "jiosaavn";
  fixedTop?: boolean;
  stickyBgHex?: string;
}

function JioSaavnPartnerSvg({ darkText = false }: { darkText?: boolean }) {
  const wordFill = darkText ? "#23262B" : "#FFFFFF";
  return (
    <svg
      aria-label="JioSaavn logo"
      role="img"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 111 32"
      className="h-7 sm:h-8 w-auto shrink-0"
    >
      <path
        fill="#1ECCB0"
        d="M0,16c0,8.8,7.2,16,16,16c8.8,0,16-7.2,16-16c0-8.8-7.2-16-16-16C7.2,0,0,7.2,0,16z"
      />
      <path
        fill="#FFFFFF"
        d="M13.8,25.1c-0.6-1-1.4-1.9-2.4-2.5s-2-1.1-3.2-1.4H8.2c-0.1,0-0.2,0-0.3,0.1c-0.1,0.1-0.1,0.2-0.1,0.3c0,0.1,0,0.2,0.1,0.2c1.3,1.9,3.3,3.3,5.5,3.9h0.1c0.1,0,0.1,0,0.2,0c0,0,0.1,0,0.1-0.1c0,0,0.1-0.1,0.1-0.1c0,0,0-0.1,0-0.2C13.9,25.2,13.9,25.1,13.8,25.1L13.8,25.1z"
      />
      <path
        fill="#FFFFFF"
        d="M25.6,13.3c0,0,0-0.1,0-0.1c-0.5-1.8-1.5-3.4-2.9-4.6c-1.4-1.2-3-2.1-4.8-2.4h-0.1c-0.1,0-0.2,0-0.3,0.1c-0.1,0.1-0.1,0.2-0.1,0.3v0.1c0.9,5.5,0.3,11.1-1.7,16.3c0,0.1-0.1,0.1-0.1,0.2s-0.1,0.1-0.2,0.1c-0.1,0-0.1,0-0.2,0c0,0-0.1,0-0.1-0.1c0,0-0.1-0.1-0.1-0.1c0,0,0-0.1,0-0.2c0,0-0.1-0.7-0.1-1c-0.6-4.8-2-9.4-4.3-13.7c0-0.1-0.1-0.1-0.1-0.1c0,0-0.1-0.1-0.1-0.1s-0.1,0-0.2,0C10.1,8,10.1,8,10,8l0,0c-1.4,1.1-2.5,2.5-3.2,4.2c0,0.1,0,0.2,0,0.3c0,0.1,0.1,0.2,0.2,0.2c2.2,1.4,4,3.2,5.3,5.5c1.3,2.2,2,4.8,2.1,7.3c0,0.1,0,0.2,0.1,0.3c0.1,0.1,0.2,0.1,0.2,0.1c0.2,0,0.5,0.1,0.7,0.1c0.1,0,0.2,0,0.3-0.1c0.1-0.1,0.1-0.1,0.1-0.2c0.5-2.6,1.6-5.1,3.3-7.2c1.7-2.1,3.8-3.7,6.3-4.8c0.1,0,0.1-0.1,0.2-0.1C25.6,13.4,25.6,13.4,25.6,13.3z"
      />
      <path
        fill="#FFFFFF"
        d="M24.7,20.9c0-0.1,0-0.2-0.1-0.3c-0.1-0.1-0.2-0.1-0.3-0.1h-0.1c-3.1,0.7-5.9,2.4-7.9,4.8c-0.1,0.1-0.1,0.2-0.1,0.3c0,0.1,0,0.2,0.1,0.3c0.1,0.1,0.2,0.1,0.3,0.1l0,0c1.6-0.1,3.2-0.6,4.6-1.4s2.6-2,3.4-3.4C24.7,21.1,24.7,21,24.7,20.9L24.7,20.9z"
      />
      <path
        fill={wordFill}
        d="M40.3,22c-0.8,0-1.6-0.1-2.3-0.5c-0.6-0.3-1.1-0.8-1.5-1.4C36.2,19.4,36,18.7,36,18v-0.3h2.8c0,0.5,0.1,0.9,0.3,1.3c0.2,0.2,0.6,0.4,0.9,0.4s0.7,0,1-0.2c0.2-0.1,0.3-0.4,0.4-0.6c0.1-0.3,0.1-0.6,0.1-0.9V9.2h3.1v8.4c0.1,1.2-0.3,2.4-1.1,3.3c-0.4,0.4-1,0.7-1.5,0.9C41.4,21.9,40.9,22,40.3,22L40.3,22z"
      />
      <path
        fill={wordFill}
        d="M47.7,11.1c-0.3,0-0.6-0.1-0.8-0.2c-0.2-0.1-0.4-0.3-0.6-0.5c-0.1-0.2-0.2-0.5-0.2-0.8c0-0.3,0.1-0.6,0.2-0.8c0.1-0.2,0.3-0.4,0.6-0.5c0.3-0.1,0.5-0.2,0.8-0.2c0.3,0,0.6,0.1,0.8,0.2c0.2,0.1,0.4,0.3,0.6,0.5c0.1,0.2,0.2,0.5,0.2,0.8c0,0.3-0.1,0.5-0.2,0.8c-0.1,0.2-0.3,0.4-0.6,0.5C48.3,11,48,11.1,47.7,11.1L47.7,11.1z M46.3,21.7v-9.3h2.8v9.3H46.3z"
      />
      <path
        fill={wordFill}
        d="M55.3,22c-0.9,0-1.8-0.2-2.5-0.6c-0.7-0.4-1.3-1-1.7-1.7c-0.4-0.8-0.6-1.7-0.6-2.6c0-0.9,0.2-1.8,0.6-2.6c0.4-0.7,0.9-1.3,1.7-1.7c0.8-0.4,1.7-0.6,2.5-0.6c0.9,0,1.7,0.2,2.5,0.6c0.7,0.4,1.3,1,1.6,1.7c0.4,0.8,0.6,1.7,0.6,2.6c0,0.9-0.2,1.8-0.6,2.6c-0.4,0.7-1,1.3-1.7,1.7C57,21.8,56.1,22,55.3,22z M55.3,19.9c0.4,0,0.8-0.1,1.1-0.3c0.3-0.3,0.6-0.6,0.7-1c0.2-0.5,0.2-1,0.2-1.5c0-0.5-0.1-1-0.2-1.4c-0.1-0.4-0.3-0.7-0.6-1c-0.3-0.3-0.7-0.4-1.1-0.4c-0.4,0-0.7,0.1-1,0.3c-0.3,0.2-0.5,0.6-0.7,0.9c-0.2,0.5-0.2,1-0.2,1.5c0,0.5,0.1,1,0.2,1.5c0.1,0.4,0.3,0.7,0.7,1C54.5,19.7,54.9,19.8,55.3,19.9L55.3,19.9z"
      />
      <path
        fill={wordFill}
        d="M66.3,22c-0.9,0-1.8-0.1-2.6-0.4c-0.8-0.3-1.5-0.7-2-1.3c-0.5-0.6-0.8-1.4-0.8-2.1V18H64c0,0.3,0.1,0.7,0.3,0.9c0.2,0.3,0.5,0.4,0.9,0.5c0.4,0.1,0.8,0.2,1.2,0.2c0.5,0,1.1-0.1,1.5-0.3c0.2-0.1,0.3-0.2,0.5-0.4c0.1-0.2,0.2-0.4,0.1-0.6c0-0.2-0.1-0.5-0.2-0.6c-0.2-0.2-0.4-0.4-0.6-0.5c-0.4-0.2-0.8-0.3-1.2-0.4l-2.3-0.6c-0.6-0.1-1.1-0.4-1.6-0.8c-0.4-0.3-0.8-0.7-1-1.1c-0.2-0.5-0.3-1-0.3-1.5c0-0.8,0.2-1.5,0.7-2.1c0.5-0.6,1.1-1,1.8-1.3C64.5,9,65.4,8.9,66.2,9c0.9,0,1.7,0.1,2.5,0.4c0.7,0.2,1.3,0.7,1.7,1.2c0.4,0.6,0.7,1.3,0.7,2h-3c0-0.2-0.1-0.4-0.2-0.6c-0.1-0.2-0.2-0.3-0.4-0.4c-0.5-0.2-1-0.4-1.5-0.3c-0.4,0-0.9,0.1-1.3,0.3c-0.2,0.1-0.3,0.2-0.4,0.3c-0.1,0.1-0.1,0.3-0.1,0.5c0,0.2,0,0.4,0.1,0.6c0.1,0.2,0.3,0.3,0.5,0.4c0.3,0.1,0.7,0.3,1,0.3l1.5,0.4c0.8,0.2,1.5,0.5,2.2,0.8c0.6,0.3,1,0.6,1.4,1.1c0.4,0.5,0.6,1.2,0.5,1.8c0,0.8-0.2,1.5-0.6,2.2c-0.5,0.6-1.1,1.1-1.8,1.4C68.2,21.8,67.2,22,66.3,22L66.3,22z"
      />
      <path
        fill={wordFill}
        d="M75.6,22c-0.6,0-1.2-0.1-1.7-0.3c-0.5-0.2-0.9-0.6-1.1-1c-0.3-0.5-0.4-1-0.4-1.6c0-0.5,0.1-0.9,0.3-1.3c0.2-0.4,0.5-0.7,0.9-1c1.1-0.6,2.3-0.8,3.4-0.7h1.4v-0.3c0-0.3,0-0.7-0.1-1c-0.1-0.2-0.3-0.4-0.5-0.6c-0.3-0.1-0.6-0.2-0.8-0.2c-0.4,0-0.8,0.1-1.1,0.3c-0.1,0.1-0.2,0.2-0.3,0.3c-0.1,0.1-0.1,0.3-0.1,0.4h-2.7c0-0.6,0.2-1.1,0.6-1.5c0.4-0.5,0.9-0.8,1.5-1c0.7-0.2,1.5-0.3,2.3-0.3c0.8,0,1.6,0.1,2.3,0.4c0.6,0.2,1,0.7,1.3,1.2c0.3,0.7,0.5,1.4,0.4,2.1v5.8h-2.5l-0.1-1.1c-0.3,0.4-0.6,0.8-1.1,1C76.9,21.8,76.2,22,75.6,22L75.6,22z M76.6,20c0.3,0,0.7-0.1,1-0.2c0.3-0.1,0.5-0.4,0.6-0.6c0.2-0.3,0.2-0.7,0.2-1v-0.6h-1c-0.4,0-0.8,0-1.2,0.1c-0.3,0.1-0.5,0.2-0.7,0.4c-0.1,0.1-0.2,0.2-0.2,0.3c0,0.1-0.1,0.3-0.1,0.4c0,0.2,0,0.3,0.1,0.5c0.1,0.2,0.2,0.3,0.3,0.4C75.9,19.9,76.2,20,76.6,20L76.6,20z"
      />
      <path
        fill={wordFill}
        d="M85.5,22c-0.6,0-1.2-0.1-1.7-0.3c-0.5-0.2-0.9-0.6-1.1-1c-0.3-0.5-0.4-1-0.4-1.6c0-0.5,0.1-0.9,0.3-1.3c0.2-0.4,0.5-0.7,0.9-1c1.1-0.6,2.3-0.8,3.5-0.8h1.4v-0.3c0-0.3,0-0.7-0.1-1c-0.1-0.2-0.3-0.4-0.5-0.5c-0.3-0.1-0.6-0.2-0.8-0.2c-0.4,0-0.8,0.1-1.1,0.3c-0.1,0.1-0.2,0.2-0.3,0.3c-0.1,0.1-0.1,0.3-0.1,0.4h-2.7c0-0.6,0.2-1.1,0.6-1.5c0.4-0.5,0.9-0.8,1.5-1c0.7-0.2,1.5-0.3,2.3-0.3c0.8,0,1.6,0.1,2.3,0.4c0.6,0.2,1,0.7,1.3,1.2c0.3,0.7,0.5,1.4,0.4,2.1v5.8h-2.6l-0.1-1.1c-0.3,0.4-0.6,0.8-1.1,1C86.8,21.8,86.1,22,85.5,22L85.5,22z M86.5,20c0.3,0,0.7-0.1,1-0.2c0.3-0.1,0.5-0.4,0.6-0.6c0.2-0.3,0.2-0.7,0.2-1v-0.6h-1c-0.4,0-0.8,0-1.2,0.1c-0.3,0.1-0.5,0.2-0.7,0.4c-0.1,0.1-0.2,0.2-0.2,0.3s-0.1,0.3-0.1,0.4c0,0.2,0,0.3,0.1,0.5c0.1,0.2,0.2,0.3,0.3,0.4C85.8,19.9,86.1,20,86.5,20L86.5,20z"
      />
      <path
        fill={wordFill}
        d="M94.7,21.7l-3-9.3h3l1.7,6.2l1.7-6.2h2.7l-3,9.3H94.7z"
      />
      <path
        fill={wordFill}
        d="M101.8,21.7v-9.3h2.7v1.3c0.3-0.5,0.7-0.9,1.2-1.1c0.5-0.3,1-0.4,1.6-0.4c0.6,0,1.2,0.1,1.8,0.4c0.5,0.3,0.9,0.7,1.1,1.2c0.3,0.6,0.4,1.3,0.4,2v6h-2.8v-5.2c0-0.6-0.1-1.2-0.4-1.7c-0.1-0.2-0.3-0.3-0.5-0.4c-0.2-0.1-0.4-0.1-0.6-0.1c-0.2,0-0.5,0-0.7,0.1c-0.2,0.1-0.4,0.2-0.6,0.4c-0.3,0.5-0.5,1.1-0.4,1.7v5.1H101.8z"
      />
    </svg>
  );
}

export function Navbar({
  onOpenCookiePrefs,
  theme = "black",
  partnerLogo,
  fixedTop = false,
  stickyBgHex,
}: NavbarProps) {
  const isTransparent = theme === "transparent";
  const isWhite = theme === "white";
  const pathname = usePathname();
  const { user, isAuthenticated, ready, logout } = useWaveAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setExploreOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setExploreOpen(false);
        setMobileNavOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
      if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    };
  }, []);

  const openExploreMenu = () => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    setExploreOpen(true);
  };

  const scheduleCloseExploreMenu = () => {
    if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = setTimeout(() => setExploreOpen(false), 140);
  };

  const userInitial = (user?.name?.trim()?.charAt(0) || "W").toUpperCase();
  const userFirstName = (user?.name?.trim()?.split(/\s+/)[0] || "Account");

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleCloseExploreMenu}
      style={stickyBgHex && !isWhite ? { backgroundColor: stickyBgHex } : undefined}
      className={`w-full z-50 transition-colors duration-300 ${
        fixedTop ? "fixed top-0 left-0 right-0" : "relative"
      } ${
        isWhite
          ? "bg-white/95 backdrop-blur-md text-[#181818] border-b border-[#e5e7eb] shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
          : isTransparent
          ? "bg-transparent text-white"
          : "bg-black text-white"
      }`}
    >
      <div
        className={`max-w-[1170px] mx-auto px-5 sm:px-8 h-[70px] md:h-[78px] flex items-center justify-between gap-4 ${
          isTransparent ? "border-b border-white/25" : ""
        }`}
      >
        {/* Left Brand Mark — Wave Music (with optional partner x JioSaavn lockup) */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          <Link
            href="/legal/cookies-policy"
            className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760] rounded-md py-1 shrink-0"
            aria-label="Wave Music Home"
          >
            {isWhite ? (
              <>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-7 w-7 shrink-0"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="waveNavGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1ed760" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                    stroke="url(#waveNavGrad)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[19px] sm:text-[21px] font-black tracking-[-0.03em] text-[#181818]">
                  Wave Music
                </span>
              </>
            ) : (
              <img
                src="/assets/wave-music-logo.png"
                alt="Wave Music"
                className="h-9 sm:h-11 w-auto object-contain transition-transform duration-150 group-hover:scale-[1.02]"
              />
            )}
          </Link>

          {partnerLogo === "jiosaavn" && (
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <span
                className={`text-[16px] sm:text-[18px] font-bold select-none ${
                  isWhite ? "text-[#535353]" : "text-white/80"
                }`}
                aria-hidden="true"
              >
                &times;
              </span>
              <JioSaavnPartnerSvg darkText={isWhite} />
            </div>
          )}
        </div>

        {/* Desktop Nav Links + Auto-Synced Profile Trigger */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          <a
            href={WAVE_PLAYER_URL}
            className={`text-[15px] font-bold transition-colors duration-150 ${
              isWhite
                ? "text-[#181818] hover:text-[#117a37]"
                : isTransparent
                ? "text-white hover:text-white/80"
                : "text-white hover:text-[#1ed760]"
            }`}
          >
            Web Player
          </a>

          {/* Crunchyroll-style Mega Dropdown Trigger */}
          <button
            type="button"
            onMouseEnter={openExploreMenu}
            onClick={() => setExploreOpen((v) => !v)}
            aria-expanded={exploreOpen}
            aria-haspopup="true"
            className={`inline-flex items-center gap-1.5 px-3 py-2 -mx-2 rounded-[4px] text-[15px] font-bold transition-colors duration-150 cursor-pointer ${
              isWhite
                ? exploreOpen
                  ? "bg-[#eefcf2] text-[#117a37]"
                  : "text-[#181818] hover:bg-[#f4f4f5] hover:text-[#117a37]"
                : isTransparent
                ? exploreOpen
                  ? "bg-white/20 text-white"
                  : "text-white hover:bg-white/15"
                : exploreOpen ||
                    pathname?.startsWith("/about") ||
                    pathname?.startsWith("/docs") ||
                    pathname?.startsWith("/how-it-works") ||
                    pathname?.startsWith("/jiosaavn-audio")
                  ? "bg-[#23252b] text-[#1ed760]"
                  : "text-white hover:text-[#1ed760] hover:bg-[#191a1f]"
            }`}
          >
            <span>Explore</span>
            <svg
              viewBox="0 0 16 16"
              fill="currentColor"
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                exploreOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >
              <path d="M3.22 5.72a.75.75 0 0 1 1.06 0L8 9.44l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L3.22 6.78a.75.75 0 0 1 0-1.06z" />
            </svg>
          </button>

          <a
            href={WAVE_DOWNLOAD_URL}
            className={`text-[15px] font-bold transition-colors duration-150 ${
              isWhite
                ? "text-[#181818] hover:text-[#117a37]"
                : isTransparent
                ? "text-white hover:text-white/80"
                : "text-white hover:text-[#1ed760]"
            }`}
          >
            Download
          </a>

          <span
            className={`h-4 w-[1px] mx-0.5 ${
              isWhite ? "bg-[#d4d4d4]" : "bg-white/80"
            }`}
            aria-hidden="true"
          />

          {!ready ? (
            <div className="w-[116px] h-9 rounded-full bg-white/10 animate-pulse" />
          ) : isAuthenticated && user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                className={`flex items-center gap-2.5 text-[15px] font-bold transition-colors duration-150 cursor-pointer py-1.5 px-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760] rounded-full ${
                  isWhite
                    ? menuOpen
                      ? "text-[#117a37]"
                      : "text-[#181818] hover:text-[#117a37]"
                    : menuOpen
                    ? "text-[#1ed760]"
                    : "text-white hover:text-[#1ed760]"
                }`}
              >
                {user.picture ? (
                  <Image
                    src={user.picture}
                    alt={user.name}
                    width={34}
                    height={34}
                    unoptimized
                    className="w-[34px] h-[34px] rounded-full object-cover border border-white/20 shrink-0"
                  />
                ) : (
                  <span className="w-[34px] h-[34px] rounded-full bg-[#3b82f6] text-white font-bold text-[14px] flex items-center justify-center border border-white/20 shrink-0">
                    {userInitial}
                  </span>
                )}
                <span className="max-w-[140px] truncate">{userFirstName}</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                >
                  <path d="M3.22 5.72a.75.75 0 0 1 1.06 0L8 9.44l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L3.22 6.78a.75.75 0 0 1 0-1.06z" />
                </svg>
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+16px)] min-w-[170px] rounded-[8px] bg-white py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.6)] flex flex-col z-50"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-2 right-7 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[8px] border-b-white"
                  />

                  <a
                    role="menuitem"
                    href={WAVE_ACCOUNT_URL}
                    target="_blank"
                    onClick={() => setMenuOpen(false)}
                    className="block w-full text-left px-5 py-2.5 text-[14px] font-bold text-black hover:bg-[#f4f4f5] transition-colors"
                  >
                    Account
                  </a>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      logout();
                    }}
                    className="block w-full text-left px-5 py-2.5 text-[14px] font-semibold text-[#737373] hover:text-black hover:bg-[#f4f4f5] transition-colors cursor-pointer"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-5">
              <a
                href={WAVE_ACCOUNT_URL}
                className={`text-[15px] font-bold transition-colors ${
                  isWhite
                    ? "text-[#181818] hover:text-[#117a37]"
                    : isTransparent
                    ? "text-white hover:text-white/80"
                    : "text-[#d9dadc] hover:text-[#1ed760]"
                }`}
              >
                Sign up
              </a>
              <a
                href={WAVE_ACCOUNT_URL}
                className={`text-[15px] font-bold transition-all ${
                  isWhite
                    ? "rounded-full border border-[#181818]/30 px-4 py-1.5 text-[#181818] hover:bg-[#181818] hover:text-white"
                    : isTransparent
                    ? "rounded-full border border-white/75 px-4 py-1.5 text-white hover:bg-white hover:text-black"
                    : "text-[#d9dadc] hover:text-[#1ed760]"
                }`}
              >
                Log in
              </a>
            </div>
          )}
        </nav>

        {/* Mobile Profile Avatar + Hamburger */}
        <div className="flex md:hidden items-center gap-3">
          {isAuthenticated && user && (
            <a
              href={WAVE_ACCOUNT_URL}
              title={user.name}
              className={`flex items-center gap-2 text-[13px] font-bold ${
                isWhite ? "text-[#181818]" : "text-white"
              }`}
            >
              {user.picture ? (
                <Image
                  src={user.picture}
                  alt={user.name}
                  width={32}
                  height={32}
                  unoptimized
                  className="w-8 h-8 rounded-full object-cover border border-white/25"
                />
              ) : (
                <span className="w-8 h-8 rounded-full bg-[#1ed760] text-black font-extrabold text-[13px] flex items-center justify-center">
                  {userInitial}
                </span>
              )}
            </a>
          )}
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileNavOpen}
            className={`p-2 transition-colors cursor-pointer ${
              isWhite
                ? "text-[#181818] hover:text-[#117a37]"
                : "text-white hover:text-[#1ed760]"
            }`}
          >
            {mobileNavOpen ? (
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Crunchyroll-style Full-Width Desktop Mega Dropdown */}
      {exploreOpen && (
        <div
          onMouseEnter={openExploreMenu}
          onMouseLeave={scheduleCloseExploreMenu}
          className="hidden md:block absolute left-0 right-0 top-full bg-[#141414] border-t border-white/10 border-b border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.85)] z-50"
        >
          <div className="max-w-[1170px] mx-auto px-5 sm:px-8 py-7 flex gap-6">
            {/* Left Primary Quick Column */}
            <div className="w-[220px] shrink-0 border-r border-white/10 pr-4 space-y-1">
              {NAVBAR_EXPLORE_QUICK_LINKS.map((qLink) => {
                const isActive = pathname === qLink.href;
                return (
                  <Link
                    key={qLink.href}
                    href={qLink.href}
                    onClick={() => setExploreOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-[4px] text-[14px] font-semibold transition-colors ${
                      isActive
                        ? "bg-[#23252b] text-[#1ed760]"
                        : "text-[#e5e5e5] hover:bg-[#23252b] hover:text-white"
                    }`}
                  >
                    {qLink.label}
                  </Link>
                );
              })}

              {onOpenCookiePrefs && (
                <button
                  type="button"
                  onClick={() => {
                    setExploreOpen(false);
                    onOpenCookiePrefs();
                  }}
                  className="block w-full text-left px-3.5 py-2.5 rounded-[4px] text-[13.5px] font-semibold text-[#a0a3a8] hover:bg-[#23252b] hover:text-[#1ed760] transition-colors cursor-pointer"
                >
                  Cookie Preferences
                </button>
              )}
            </div>

            {/* Right Multi-Column Modules & Legal Grid */}
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6 pl-2">
              {NAVBAR_EXPLORE_COLUMNS.map((col) => (
                <div key={col.heading}>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.09em] text-[#8a8d91] mb-3">
                    {col.heading}
                  </p>
                  <ul className="space-y-1.5">
                    {col.items.map((item) => (
                      <li key={item.href + item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setExploreOpen(false)}
                          className="block px-2.5 py-1.5 -mx-2.5 rounded-[4px] text-[13.5px] font-medium text-[#d4d4d8] hover:bg-[#23252b] hover:text-[#1ed760] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="md:hidden bg-[#0e0e0e] border-t border-white/10 px-6 py-5 space-y-4">
          <div className="flex flex-col gap-3.5">
            <a
              href={WAVE_PLAYER_URL}
              className="text-[18px] font-bold text-white hover:text-[#1ed760]"
            >
              Web Player
            </a>

            <div>
              <button
                type="button"
                onClick={() => setMobileExploreOpen((v) => !v)}
                aria-expanded={mobileExploreOpen}
                className="w-full flex items-center justify-between text-[18px] font-bold text-white hover:text-[#1ed760] cursor-pointer"
              >
                <span>Explore</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className={`w-4 h-4 transition-transform duration-150 ${
                    mobileExploreOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="M3.22 5.72a.75.75 0 0 1 1.06 0L8 9.44l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L3.22 6.78a.75.75 0 0 1 0-1.06z" />
                </svg>
              </button>

              {mobileExploreOpen && (
                <div className="mt-2.5 pl-3 border-l border-white/15 space-y-2.5">
                  <Link
                    href="/about"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] font-semibold text-[#1ed760]"
                  >
                    About Wave
                  </Link>
                  <Link
                    href="/how-it-works"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-white font-semibold hover:text-[#1ed760]"
                  >
                    How It Works
                  </Link>
                  <Link
                    href="/jiosaavn-audio"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-white font-semibold hover:text-[#1ed760]"
                  >
                    JioSaavn Audio
                  </Link>
                  <Link
                    href="/docs"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-white font-semibold hover:text-[#1ed760]"
                  >
                    Wave Docs Overview
                  </Link>
                  <Link
                    href="/docs/frontend"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-[#d4d4d8] hover:text-white"
                  >
                    Frontend Modules
                  </Link>
                  <Link
                    href="/docs/backend"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-[#d4d4d8] hover:text-white"
                  >
                    Backend &amp; AI Services
                  </Link>
                  <Link
                    href="/docs/technologies"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-[#d4d4d8] hover:text-white"
                  >
                    Technologies &amp; Libraries
                  </Link>
                  <Link
                    href="/docs/database"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-[#d4d4d8] hover:text-white"
                  >
                    Database &amp; Storage
                  </Link>
                  <Link
                    href="/docs/architecture"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-[#d4d4d8] hover:text-white"
                  >
                    Structure &amp; Flow
                  </Link>
                  <Link
                    href="/about#team"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-[#d4d4d8] hover:text-white"
                  >
                    Team &amp; Members
                  </Link>
                  <Link
                    href="/legal/privacy-policy"
                    onClick={() => setMobileNavOpen(false)}
                    className="block text-[14.5px] text-[#a1a1aa] hover:text-white"
                  >
                    Privacy &amp; Legal Center
                  </Link>
                </div>
              )}
            </div>

            <a
              href={WAVE_DOWNLOAD_URL}
              className="text-[18px] font-bold text-white hover:text-[#1ed760]"
            >
              Download
            </a>
          </div>

          <div className="h-[1px] w-6 bg-white/60 my-2" />

          {isAuthenticated && user ? (
            <div className="flex flex-col gap-3 pt-1">
              <div className="flex items-center gap-3">
                {user.picture ? (
                  <Image
                    src={user.picture}
                    alt={user.name}
                    width={32}
                    height={32}
                    unoptimized
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <span className="w-8 h-8 rounded-full bg-[#1ed760] text-black font-extrabold text-[13px] flex items-center justify-center">
                    {userInitial}
                  </span>
                )}
                <span className="text-[15px] font-bold text-white">
                  {user.name}
                </span>
              </div>
              <a
                href={WAVE_ACCOUNT_URL}
                className="text-[15px] text-[#d9dadc] hover:text-white"
              >
                Account Overview
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  logout();
                }}
                className="text-left text-[15px] text-[#b3b3b3] hover:text-white cursor-pointer"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 pt-1">
              <a
                href={WAVE_ACCOUNT_URL}
                className="text-[16px] font-bold text-[#d9dadc] hover:text-[#1ed760]"
              >
                Sign up
              </a>
              <a
                href={WAVE_ACCOUNT_URL}
                className="text-[16px] font-bold text-[#d9dadc] hover:text-[#1ed760]"
              >
                Log in
              </a>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
