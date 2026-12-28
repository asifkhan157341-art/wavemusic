"use client";

import React, { useEffect } from "react";
import { COOKIE_PARTNERS } from "@/data/cookiesData";

interface CookiePartnersModalProps {
  open: boolean;
  onClose: () => void;
}

export function CookiePartnersModal({ open, onClose }: CookiePartnersModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-partners-title"
    >
      <div
        className="w-full max-w-[660px] bg-white text-[#181818] rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.35)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#e5e7eb] flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#117a37]">
              Wave Service Providers
            </p>
            <h2
              id="cookie-partners-title"
              className="text-[20px] font-extrabold tracking-[-0.02em] text-black mt-0.5"
            >
              Wave Music Cookie &amp; Storage Partners
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close partner list"
            className="w-9 h-9 rounded-full hover:bg-[#f2f2f2] flex items-center justify-center text-[#555] hover:text-black cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-x-auto">
          <table className="w-full border border-[#e5e7eb] border-collapse text-left">
            <thead>
              <tr className="bg-[#1ed760] text-black">
                <th className="px-4 py-3 text-[13.5px] font-bold border-r border-black/10">
                  Provider / Module
                </th>
                <th className="px-4 py-3 text-[13.5px] font-bold border-r border-black/10">
                  Category
                </th>
                <th className="px-4 py-3 text-[13.5px] font-bold">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb] text-[13.5px]">
              {COOKIE_PARTNERS.map((row) => (
                <tr key={row.partner}>
                  <td className="px-4 py-3 font-semibold text-black border-r border-[#ececec]">
                    {row.partner}
                  </td>
                  <td className="px-4 py-3 text-[#404040] border-r border-[#ececec] whitespace-nowrap">
                    {row.category}
                  </td>
                  <td className="px-4 py-3 text-[#333333]">{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
