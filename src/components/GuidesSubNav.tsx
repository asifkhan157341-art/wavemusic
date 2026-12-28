"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const GUIDE_NAV_ITEMS = [
  { label: "Tips & Tricks", href: "/tips-and-tricks" },
  { label: "FAQ & Support", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Wave Docs", href: "/docs" },
  { label: "About Wave", href: "/about" },
  { label: "JioSaavn Audio", href: "/jiosaavn-audio" },
] as const;

export function GuidesSubNav() {
  const pathname = usePathname();

  return (
    <div className="w-full bg-[#f8f8f8] border-b border-[#e6e6e6]">
      <div className="max-w-[1170px] mx-auto px-5 sm:px-8 pt-6 pb-0">
        <div className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#5e5e5e] mb-3">
          Guides &amp; Support
        </div>
        <nav
          aria-label="Wave guides and support navigation"
          className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar"
        >
          {GUIDE_NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href === "/docs" && pathname.startsWith("/docs/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative pb-3.5 text-[14px] whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? "font-bold text-black"
                    : "font-medium text-[#535353] hover:text-[#117a37]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#1ed760] rounded-t-sm"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
