"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { WAVE_PLAYER_URL } from "@/lib/waveConfig";
import "@/app/download/download.css";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function DownloadClient() {
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifyStatus, setNotifyStatus] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);
  const deferredPromptRef = useRef<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      deferredPromptRef.current = e as BeforeInstallPromptEvent;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInstallModalOpen(false);
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handlePwaDownload = () => {
    const promptEvent = deferredPromptRef.current;
    if (promptEvent) {
      promptEvent
        .prompt()
        .then(() => promptEvent.userChoice)
        .finally(() => {
          deferredPromptRef.current = null;
        });
    } else {
      setInstallModalOpen(true);
    }
  };

  const handleNotifyMe = () => {
    const val = notifyEmail.trim();
    if (!val || !val.includes("@")) {
      setNotifyStatus({
        text: "Please enter a valid email address.",
        isError: true,
      });
      return;
    }

    try {
      const existing = JSON.parse(
        localStorage.getItem("wave_early_access_subscribers") || "[]"
      );
      const list = Array.isArray(existing) ? existing : [];
      if (!list.includes(val)) list.push(val);
      localStorage.setItem(
        "wave_early_access_subscribers",
        JSON.stringify(list)
      );
    } catch {
      // Ignore storage restrictions
    }

    setNotifyEmail("");
    setNotifyStatus({
      text: "You are on the VIP Early Access list! We will notify you when the mobile app launches.",
      isError: false,
    });
  };

  return (
    <div className="dl-page">
      <Navbar theme="black" />

      {/* Hero Section — Exact Match to download.html */}
      <section className="dl-hero-section">
        <div className="dl-hero-overlay" />
        <div className="dl-hero-content">
          <h1 className="dl-hero-title">Download Wave Music</h1>
          <p className="dl-hero-sub">
            Play millions of songs and podcasts on your device.
          </p>

          <button
            type="button"
            className="dl-store-btn"
            onClick={handlePwaDownload}
          >
            <span className="dl-store-icon-wrap">
              <span className="dl-store-icon-grid">
                <span className="dl-store-sq dl-sq-1" />
                <span className="dl-store-sq dl-sq-2" />
                <span className="dl-store-sq dl-sq-3" />
                <span className="dl-store-sq dl-sq-4" />
              </span>
            </span>
            <span className="dl-store-text">
              <span className="dl-store-label">Download from the</span>
              <span className="dl-store-name">Microsoft Store / PC App</span>
            </span>
          </button>

          <button
            type="button"
            className="dl-direct-link"
            onClick={handlePwaDownload}
          >
            Download directly from Wave Music (Install Desktop Web App)
          </button>
        </div>
      </section>

      {/* Mobile App Preview Section — Exact Match to download.html */}
      <section className="dl-mobile-section">
        <div className="dl-mobile-container">
          <div className="dl-mobile-preview">
            <div className="dl-mobile-img-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.pexels.com/photos/6415563/pexels-photo-6415563.jpeg?auto=compress&w=1260&h=750&dpr=1"
                alt="Wave Music Mobile App Preview"
                loading="lazy"
              />
            </div>
            <div className="dl-mobile-floating-badge">
              <div className="dl-badge-icon">🎵</div>
              <div className="dl-badge-info">
                <h4>Wave Mobile v2.0</h4>
                <p>Native Android &amp; iOS Experience In Active Development</p>
              </div>
            </div>
          </div>

          <div className="dl-mobile-content">
            <div className="dl-pill-tag">
              <span className="pulse-dot" />
              <span>Mobile App — Coming Soon</span>
            </div>

            <h2 className="dl-mobile-title">
              Take your music wherever life takes you
            </h2>
            <p className="dl-mobile-desc">
              We are currently crafting the official native mobile app for
              Android and iOS. Built from the ground up for lightning-fast
              lossless audio streaming, synchronized lyrics, and personalized AI
              recommendations.
            </p>

            <div className="dl-features-grid">
              <div className="dl-feature-card">
                <div className="dl-feature-icon">🎧</div>
                <h4>320kbps Studio Sound</h4>
                <p>
                  Lossless audio streaming with zero buffer delays, tuned for
                  headphones and car audio.
                </p>
              </div>

              <div className="dl-feature-card">
                <div className="dl-feature-icon">🎙️</div>
                <h4>Live Synced Lyrics</h4>
                <p>
                  Sing along to every beat with real-time synchronized
                  karaoke-style lyrics.
                </p>
              </div>

              <div className="dl-feature-card">
                <div className="dl-feature-icon">🤖</div>
                <h4>AI DJ &amp; Emilia</h4>
                <p>
                  Next-generation music discovery that automatically matches
                  your current mood.
                </p>
              </div>

              <div className="dl-feature-card">
                <div className="dl-feature-icon">📦</div>
                <h4>Offline &amp; Data Saver</h4>
                <p>
                  Cache and stream seamlessly even on low-bandwidth and mobile
                  data networks.
                </p>
              </div>
            </div>

            <div className="dl-store-badges-row">
              <div className="dl-coming-badge">
                <svg viewBox="0 0 24 24">
                  <path d="M3.6 1.8L13.7 12 3.6 22.2c-.4-.3-.6-.8-.6-1.4V3.2c0-.6.2-1.1.6-1.4zm11.5 11.6L6.5 22l10.9-6.3-2.3-2.3zm0-2.8l2.3-2.3L6.5 2l8.6 8.6zm1.4 1.4l3.1 1.8c.9.5.9 1.4 0 1.9l-3.1 1.8-1.7-1.7 1.7-1.8z" />
                </svg>
                <div className="dl-badge-texts">
                  <span className="dl-badge-small">Coming soon on</span>
                  <span className="dl-badge-big">Google Play</span>
                </div>
                <span className="dl-tag-overlay">Soon</span>
              </div>

              <div className="dl-coming-badge">
                <svg viewBox="0 0 24 24">
                  <path d="M18.7 19.5c-.8 1.2-1.7 2.4-3 2.4-1.3 0-1.7-.8-3.2-.8-1.5 0-2 .8-3.2.8-1.3 0-2.3-1.2-3.1-2.4C4.6 17.2 3.4 13.5 4.7 11c.7-1.3 1.9-2.1 3.2-2.1 1.3 0 2.2.8 3.1.8.9 0 2-.9 3.4-.8 1.4.1 2.5.7 3.2 1.7-2.8 1.7-2.3 5.4.5 6.6-.7 1.6-1.5 3-2.4 4.3zM15.4 6.9c.6-.8 1-1.9.9-3-.9.1-2 .6-2.6 1.4-.6.7-1 1.8-.9 2.9 1.1.1 2-.5 2.6-1.3z" />
                </svg>
                <div className="dl-badge-texts">
                  <span className="dl-badge-small">Coming soon on</span>
                  <span className="dl-badge-big">App Store</span>
                </div>
                <span className="dl-tag-overlay">Soon</span>
              </div>
            </div>

            <div className="dl-notify-box">
              <input
                type="email"
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleNotifyMe();
                }}
                className="dl-notify-input"
                aria-label="Email address for mobile app early access"
                placeholder="Enter your email for mobile early access..."
              />
              <button
                type="button"
                className="dl-notify-btn"
                onClick={handleNotifyMe}
              >
                Notify Me
              </button>
            </div>
            {notifyStatus && (
              <p
                role="status"
                className={`dl-notify-status ${
                  notifyStatus.isError ? "is-error" : ""
                }`}
              >
                {notifyStatus.text}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Cherries Section — Exact Match to download.html */}
      <section className="dl-cherries-section">
        <div className="dl-cherries-content">
          <h2 className="dl-cherries-title">One account, listen everywhere</h2>
          <div className="dl-devices-row">
            <span>Mobile</span>
            <span className="sep">•</span>
            <span>Computer</span>
            <span className="sep">•</span>
            <span>Tablet</span>
            <span className="sep">•</span>
            <span>Car</span>
            <span className="sep">•</span>
            <span>PlayStation®</span>
            <span className="sep">•</span>
            <span>Xbox</span>
            <span className="sep">•</span>
            <span>TV</span>
            <span className="sep">•</span>
            <span>Speaker</span>
            <span className="sep">•</span>
            <span>Web Player</span>
          </div>
        </div>
      </section>

      {/* Exact Footer from download.html */}
      <footer className="dl-footer">
        <div className="dl-footer-container">
          <div className="dl-footer-grid">
            <div className="dl-footer-logo">
              <a href={WAVE_PLAYER_URL}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/wave-music-logo.png" alt="Wave Music" />
              </a>
            </div>

            <div className="dl-footer-col">
              <h5>Company</h5>
              <ul>
                <li>
                  <Link href="/about">About Wave</Link>
                </li>
                <li>
                  <Link href="/how-it-works">Wave Intelligence</Link>
                </li>
                <li>
                  <Link href="/docs/architecture">Infrastructure</Link>
                </li>
              </ul>
            </div>

            <div className="dl-footer-col">
              <h5>Communities</h5>
              <ul>
                <li>
                  <a
                    href={`${WAVE_PLAYER_URL}/upload-song`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    For Artists &amp; Creators
                  </a>
                </li>
                <li>
                  <Link href="/docs">Developers</Link>
                </li>
                <li>
                  <Link href="/about">Audio Engineers</Link>
                </li>
              </ul>
            </div>

            <div className="dl-footer-col">
              <h5>Useful Links</h5>
              <ul>
                <li>
                  <Link href="/faq">Support &amp; FAQs</Link>
                </li>
                <li>
                  <a href={WAVE_PLAYER_URL}>Web Player</a>
                </li>
                <li>
                  <Link href="/download">Desktop App</Link>
                </li>
              </ul>
            </div>

            <div className="dl-footer-col">
              <div className="dl-footer-socials">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dl-social-btn"
                  aria-label="Instagram"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="currentColor"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dl-social-btn"
                  aria-label="Twitter"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="currentColor"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="dl-footer-bottom">
            <div className="dl-footer-legal-links">
              <Link href="/legal/end-user-agreement">Legal</Link>
              <Link href="/legal/privacy-policy">
                Safety &amp; Privacy Center
              </Link>
              <Link href="/legal/privacy-policy">Privacy Policy</Link>
              <Link href="/legal/cookies-policy">Cookies</Link>
              <Link href="/about">About Wave</Link>
              <Link href="/accessibility">Accessibility</Link>
            </div>
            <div className="dl-footer-copy">&copy; 2026 Wave Music</div>
          </div>
        </div>
      </footer>

      {/* Install Instructions Modal — Exact Match */}
      {installModalOpen && (
        <div
          className="dl-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dl-install-modal-title"
          onClick={() => setInstallModalOpen(false)}
        >
          <div className="dl-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="dl-modal-close"
              aria-label="Close install modal"
              onClick={() => setInstallModalOpen(false)}
            >
              &times;
            </button>
            <div style={{ fontSize: "42px", marginBottom: "12px" }}>💻</div>
            <h3
              id="dl-install-modal-title"
              style={{
                fontSize: "22px",
                fontWeight: 800,
                color: "#fff",
                marginBottom: "10px",
              }}
            >
              Install Wave Music App
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "#b3b3b3",
                lineHeight: 1.5,
                marginBottom: "24px",
              }}
            >
              To install the instant PWA desktop app on Windows or Mac:
              <br />
              <br />
              <strong>
                1. Look at your browser address bar (top-right).
              </strong>
              <br />
              <strong>
                2. Click the{" "}
                <span style={{ color: "#1ed760" }}>
                  Install icon (⊕ or ⬇)
                </span>
                .
              </strong>
              <br />
              <strong>
                3. Click &ldquo;Install&rdquo; to add Wave Music to your desktop
                &amp; taskbar!
              </strong>
            </p>
            <a
              href={WAVE_PLAYER_URL}
              className="dl-notify-btn"
              style={{
                display: "inline-block",
                textDecoration: "none",
                width: "100%",
              }}
            >
              Open Web Player Now
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
