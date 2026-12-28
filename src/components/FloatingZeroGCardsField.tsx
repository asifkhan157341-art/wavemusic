"use client";

import React, { useEffect, useRef } from "react";
import { SHOWCASE_ARTISTS } from "@/data/artistsShowcaseData";

interface MicroCardItem {
  id: string;
  label: string;
  sub: string;
  image: string;
  accent: string;
  bxRatio: number;
  byRatio: number;
  phase: number;
}

const MICRO_CARDS: MicroCardItem[] = SHOWCASE_ARTISTS.slice(0, 10).map(
  (artist, idx) => {
    const song = artist.songs[0];
    const cols = 5;
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    return {
      id: `micro-${artist.id}`,
      label: song ? song.title : artist.name,
      sub: artist.name,
      image: song ? song.image : artist.image,
      accent: artist.accentHex,
      bxRatio: 0.12 + col * 0.19 + (row % 2 === 1 ? 0.04 : 0),
      byRatio: row === 0 ? 0.28 : 0.68,
      phase: idx * 0.72,
    };
  }
);

export function FloatingZeroGCardsField() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.clientWidth || 900;
    let height = container.clientHeight || 460;

    const bodies = MICRO_CARDS.map((item) => ({
      bx: item.bxRatio * width,
      by: item.byRatio * height,
      x: item.bxRatio * width,
      y: item.byRatio * height,
      vx: 0,
      vy: 0,
      rotX: 0,
      rotY: 0,
      rotZ: (item.phase % 2 === 0 ? 1 : -1) * 3,
      phase: item.phase,
    }));

    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;

    const handleResize = () => {
      width = container.clientWidth || 900;
      height = container.clientHeight || 460;
      bodies.forEach((b, i) => {
        b.bx = MICRO_CARDS[i].bxRatio * width;
        b.by = MICRO_CARDS[i].byRatio * height;
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const applyStaticTransforms = () => {
      bodies.forEach((b, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;
        const tx = Math.max(12, Math.min(width - 172, b.bx - 80));
        const ty = Math.max(12, Math.min(height - 76, b.by - 32));
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(
          1
        )}px, 0px)`;
      });
    };

    const step = (timeMs: number) => {
      const t = timeMs * 0.001;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const targetX = b.bx + Math.sin(t * 0.9 + b.phase) * 18;
        const targetY = b.by + Math.cos(t * 0.8 + b.phase * 1.15) * 14;

        // Spring pull back toward orbital home
        b.vx += (targetX - b.x) * 0.045;
        b.vy += (targetY - b.y) * 0.045;

        // Cursor repulsion so micro-cards dynamically scatter away
        if (pointer.active) {
          const dx = b.x - pointer.x;
          const dy = b.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const radius = 195;

          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 9.5;
            b.vx += (dx / dist) * force;
            b.vy += (dy / dist) * force;
          }
        }

        b.vx *= 0.86;
        b.vy *= 0.86;
        b.x += b.vx;
        b.y += b.vy;

        // Keep inside soft arena bounds
        const minX = 86;
        const maxX = Math.max(120, width - 86);
        const minY = 44;
        const maxY = Math.max(80, height - 44);
        if (b.x < minX) {
          b.x = minX;
          b.vx = Math.abs(b.vx) * 0.6;
        } else if (b.x > maxX) {
          b.x = maxX;
          b.vx = -Math.abs(b.vx) * 0.6;
        }
        if (b.y < minY) {
          b.y = minY;
          b.vy = Math.abs(b.vy) * 0.6;
        } else if (b.y > maxY) {
          b.y = maxY;
          b.vy = -Math.abs(b.vy) * 0.6;
        }

        // Dynamic 3D tilt driven by velocity
        const targetRotY = Math.max(-22, Math.min(22, b.vx * 1.6));
        const targetRotX = Math.max(-22, Math.min(22, -b.vy * 1.6));
        const targetRotZ = Math.max(-14, Math.min(14, b.vx * 0.9));

        b.rotX += (targetRotX - b.rotX) * 0.16;
        b.rotY += (targetRotY - b.rotY) * 0.16;
        b.rotZ += (targetRotZ - b.rotZ) * 0.14;

        const el = cardRefs.current[i];
        if (el) {
          el.style.transform = `perspective(900px) translate3d(${(
            b.x - 82
          ).toFixed(1)}px, ${(b.y - 30).toFixed(
            1
          )}px, 0px) rotateX(${b.rotX.toFixed(1)}deg) rotateY(${b.rotY.toFixed(
            1
          )}deg) rotateZ(${b.rotZ.toFixed(1)}deg)`;
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    if (prefersReducedMotion) {
      applyStaticTransforms();
    } else {
      rafId = window.requestAnimationFrame(step);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <section
      id="zero-g-field"
      className="max-w-[1220px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-8 scroll-mt-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#60a5fa] mb-2">
            3D Weightless Repulsion Field
          </p>
          <h2 className="text-[30px] sm:text-[40px] font-black tracking-[-0.03em] leading-[1.1] text-white">
            Sweep your cursor across the floating soundstage.
          </h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-semibold text-[#d4d4d8] self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-[#1ed760]" />
          <span>Move cursor to scatter cards in 3D</span>
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative h-[430px] sm:h-[470px] w-full rounded-3xl border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(30,215,96,0.09)_0%,rgba(12,16,24,0.96)_60%,#07090e_100%)] overflow-hidden select-none shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
      >
        {/* Subtle 3D Grid Floor Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {MICRO_CARDS.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            style={{ willChange: "transform" }}
            className="absolute top-0 left-0 w-[164px] rounded-xl border border-white/15 bg-[#10141d]/90 backdrop-blur-md p-2.5 shadow-[0_12px_30px_rgba(0,0,0,0.55)] pointer-events-none flex items-center gap-2.5"
          >
            <img
              src={item.image}
              alt={item.label}
              className="w-10 h-10 rounded-lg object-cover shrink-0 border border-white/15"
            />
            <div className="min-w-0">
              <p className="text-[12px] font-extrabold text-white truncate">
                {item.label}
              </p>
              <p className="text-[11px] text-[#9ca3af] truncate">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
