"use client";

import React, { useEffect, useState } from "react";
import { COOKIE_PREFERENCE_SETTINGS } from "@/data/cookiesData";

export interface CookiePreferencesState {
  strictlyNecessary: true;
  performance: boolean;
  functional: boolean;
  tailored: boolean;
}

const COOKIE_PREFS_KEY = "wave_cookie_prefs";

const DEFAULT_PREFS: CookiePreferencesState = {
  strictlyNecessary: true,
  performance: true,
  functional: true,
  tailored: true,
};

function readStoredCookiePrefs(): CookiePreferencesState {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = localStorage.getItem(COOKIE_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        strictlyNecessary: true,
        performance: Boolean(parsed.performance ?? true),
        functional: Boolean(parsed.functional ?? true),
        tailored: Boolean(parsed.tailored ?? true),
      };
    }
  } catch {
    // Fallback cleanly to defaults.
  }
  return DEFAULT_PREFS;
}

interface CookiePreferencesModalProps {
  onClose: () => void;
  onSaved?: (prefs: CookiePreferencesState) => void;
}

export function CookiePreferencesModal({
  onClose,
  onSaved,
}: CookiePreferencesModalProps) {
  const [prefs, setPrefs] = useState<CookiePreferencesState>(() =>
    readStoredCookiePrefs()
  );
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const persistPrefs = (next: CookiePreferencesState) => {
    try {
      localStorage.setItem(COOKIE_PREFS_KEY, JSON.stringify(next));
    } catch {}
    setPrefs(next);
    setSavedNotice(true);
    onSaved?.(next);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-prefs-title"
    >
      <div
        className="w-full max-w-[640px] max-h-[88vh] bg-white text-[#181818] rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.35)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#e5e7eb] flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#117a37]">
              Wave Privacy Center
            </p>
            <h2
              id="cookie-prefs-title"
              className="text-[22px] font-extrabold tracking-[-0.02em] text-black mt-0.5"
            >
              Manage Cookie Preferences
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cookie preferences"
            className="w-9 h-9 rounded-full hover:bg-[#f2f2f2] flex items-center justify-center text-[#555] hover:text-black cursor-pointer transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto space-y-4">
          <p className="text-[14px] leading-[1.6] text-[#404040]">
            Wave Music does not run third-party advertising networks. Control optional local storage and preference categories below. Strictly necessary session and queue controls remain active so audio playback continues reliably.
          </p>

          <div className="divide-y divide-[#ececec] border border-[#e5e7eb] rounded-lg overflow-hidden">
            {COOKIE_PREFERENCE_SETTINGS.map((item) => {
              const checked = item.locked ? true : prefs[item.key];
              return (
                <div
                  key={item.key}
                  className="p-4 bg-white flex items-start justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-[15px] font-bold text-black">
                        {item.title}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          item.locked
                            ? "bg-[#e7f8ed] text-[#0e6b2f]"
                            : "bg-[#f2f2f2] text-[#555555]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-[13.5px] leading-[1.55] text-[#4b4b4b] mt-1.5">
                      {item.description}
                    </p>
                    <p className="text-[11.5px] font-mono text-[#737373] mt-2">
                      Keys: {item.storageKeys.join(", ")}
                    </p>
                  </div>

                  {item.locked ? (
                    <span className="text-[12px] font-bold text-[#117a37] shrink-0 pt-1">
                      Always Active
                    </span>
                  ) : (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      aria-label={`Toggle ${item.title}`}
                      onClick={() =>
                        setPrefs((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key],
                        }))
                      }
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760] mt-0.5 ${
                        checked ? "bg-[#1ed760]" : "bg-[#cfcfcf]"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-150 ${
                          checked ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {savedNotice && (
            <div className="rounded-lg bg-[#e7f8ed] border border-[#1ed760]/40 px-4 py-2.5 text-[13.5px] font-semibold text-[#0b5c27]">
              Cookie preferences updated and saved locally.
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-[#f9f9f9] border-t border-[#e5e7eb] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() =>
              persistPrefs({
                strictlyNecessary: true,
                performance: false,
                functional: false,
                tailored: false,
              })
            }
            className="px-4 py-2 rounded-full border border-[#c7c7c7] text-[13.5px] font-bold text-[#181818] hover:border-black transition-colors cursor-pointer"
          >
            Reject Optional
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                persistPrefs({
                  strictlyNecessary: true,
                  performance: true,
                  functional: true,
                  tailored: true,
                })
              }
              className="px-4 py-2 rounded-full border border-[#c7c7c7] text-[13.5px] font-bold text-[#181818] hover:border-black transition-colors cursor-pointer"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => {
                persistPrefs(prefs);
                setTimeout(onClose, 450);
              }}
              className="px-5 py-2 rounded-full bg-[#1ed760] hover:bg-[#1fdf64] text-[13.5px] font-extrabold text-black transition-colors cursor-pointer"
            >
              Confirm Choices
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
