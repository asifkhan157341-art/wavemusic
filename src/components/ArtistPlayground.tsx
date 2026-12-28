"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  SHOWCASE_ARTISTS,
  type ShowcaseArtist,
} from "@/data/artistsShowcaseData";
import { WAVE_PLAYER_URL } from "@/lib/waveConfig";

type PhysicsMode = "zero" | "low-g" | "wind" | "orbit";

interface ArenaCardMeta {
  uid: string;
  kind: "artist" | "song";
  artistId: string;
  songId?: string;
  title: string;
  subtitle: string;
  image: string;
  accentHex: string;
  burstCount?: number;
}

interface PhysicsBody {
  uid: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  w: number;
  h: number;
  phase: number;
  isDragging: boolean;
}

const ARENA_ARTISTS = SHOWCASE_ARTISTS.slice(0, 8);
const MAX_SPAWNED_SONGS = 18;

const MODE_LABELS: Record<PhysicsMode, { label: string; hint: string }> = {
  zero: {
    label: "Zero Gravity",
    hint: "Cards float weightlessly. Tap an artist to burst 3 tracks or drag & throw.",
  },
  "low-g": {
    label: "Low Gravity",
    hint: "Downward gravity pulls every artist and track card down to stack on the floor.",
  },
  wind: {
    label: "Wind Storm",
    hint: "Turbulent gusts launch all cards swirling and tumbling across the arena.",
  },
  orbit: {
    label: "Orbit Vortex",
    hint: "Centripetal swirl pulls artists and track cards into a weightless galaxy loop.",
  },
};

function createInitialArtistCards(): ArenaCardMeta[] {
  return ARENA_ARTISTS.map((a) => ({
    uid: `artist-${a.id}`,
    kind: "artist",
    artistId: a.id,
    title: a.name,
    subtitle: a.tag,
    image: a.image,
    accentHex: a.accentHex,
    burstCount: 0,
  }));
}

export function ArtistPlayground() {
  const arenaRef = useRef<HTMLDivElement>(null);
  const cardElMap = useRef<Map<string, HTMLDivElement>>(new Map());
  const bodiesRef = useRef<Map<string, PhysicsBody>>(new Map());
  const modeRef = useRef<PhysicsMode>("zero");
  const dragStateRef = useRef<{
    uid: string | null;
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    movedDist: number;
    releaseVx: number;
    releaseVy: number;
  }>({
    uid: null,
    offsetX: 0,
    offsetY: 0,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    movedDist: 0,
    releaseVx: 0,
    releaseVy: 0,
  });

  const [mode, setMode] = useState<PhysicsMode>("zero");
  const [cards, setCards] = useState<ArenaCardMeta[]>(() =>
    createInitialArtistCards()
  );
  const batchCounterRef = useRef(0);

  // Keep synchronous modeRef for physics loop without tearing down RAF
  const handleModeChange = (nextMode: PhysicsMode) => {
    modeRef.current = nextMode;
    setMode(nextMode);

    // Give cards a subtle initial impulse when entering wind or zero-g from floor
    bodiesRef.current.forEach((b) => {
      if (nextMode === "wind") {
        b.vx += (Math.random() - 0.35) * 9;
        b.vy -= 4 + Math.random() * 6;
        b.vAngle += (Math.random() - 0.5) * 5;
      } else if (nextMode === "zero" || nextMode === "orbit") {
        b.vy -= 2.5 + Math.random() * 3.5;
        b.vx += (Math.random() - 0.5) * 3;
      }
    });
  };

  const handleShockwave = () => {
    const arena = arenaRef.current;
    const width = arena?.clientWidth || 960;
    const height = arena?.clientHeight || 580;
    const cx = width / 2;
    const cy = height / 2;

    bodiesRef.current.forEach((b) => {
      const dx = b.x + b.w / 2 - cx;
      const dy = b.y + b.h / 2 - cy;
      const dist = Math.max(24, Math.hypot(dx, dy));
      b.vx += (dx / dist) * 14 + (Math.random() - 0.5) * 5;
      b.vy += (dy / dist) * 12 - 9;
      b.vAngle += (Math.random() - 0.5) * 8;
    });
  };

  const handleReset = () => {
    const arena = arenaRef.current;
    const width = arena?.clientWidth || 960;
    const height = arena?.clientHeight || 580;

    bodiesRef.current.clear();
    const fresh = createInitialArtistCards();
    fresh.forEach((card, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      bodiesRef.current.set(card.uid, {
        uid: card.uid,
        x: Math.max(16, (width / 4) * col + width * 0.05),
        y: Math.max(24, (height * 0.24) + row * 175),
        vx: (Math.random() - 0.5) * 2.2,
        vy: (Math.random() - 0.5) * 2.2,
        angle: (Math.random() - 0.5) * 6,
        vAngle: 0,
        w: 176,
        h: 112,
        phase: idx * 0.9,
        isDragging: false,
      });
    });
    setCards(fresh);
  };

  const spawnThreeSongsForArtist = useCallback((artistCard: ArenaCardMeta) => {
    const artist: ShowcaseArtist | undefined = ARENA_ARTISTS.find(
      (a) => a.id === artistCard.artistId
    );
    if (!artist || artist.songs.length === 0) return;

    const parentBody = bodiesRef.current.get(artistCard.uid);
    const originX = parentBody ? parentBody.x + parentBody.w / 2 : 300;
    const originY = parentBody ? parentBody.y + parentBody.h / 2 : 240;

    // Gentle pop feedback on parent artist card
    if (parentBody) {
      parentBody.vy -= 4.5;
      parentBody.vAngle += (batchCounterRef.current % 2 === 0 ? 1 : -1) * 2.2;
    }

    batchCounterRef.current += 1;
    const batchId = batchCounterRef.current;
    const newSongCards: ArenaCardMeta[] = artist.songs
      .slice(0, 3)
      .map((song, idx) => {
        const uid = `song-${artist.id}-${song.id}-${batchId}-${idx}`;
        const spreadAngle = -Math.PI * 0.8 + idx * (Math.PI * 0.55);
        const speed = 7.5 + idx * 1.4;

        bodiesRef.current.set(uid, {
          uid,
          x: originX - 80,
          y: originY - 36,
          vx: Math.cos(spreadAngle) * speed,
          vy: Math.sin(spreadAngle) * speed - 3,
          angle: (idx - 1) * 7,
          vAngle: (idx - 1) * 1.6,
          w: 168,
          h: 72,
          phase: idx * 1.4,
          isDragging: false,
        });

        return {
          uid,
          kind: "song",
          artistId: artist.id,
          songId: song.id,
          title: song.title,
          subtitle: `${artist.name} • ${song.album}`,
          image: song.image,
          accentHex: artist.accentHex,
        };
      });

    setCards((prev) => {
      const existingArtists = prev.filter((c) => c.kind === "artist");
      const existingSongs = prev.filter((c) => c.kind === "song");
      const combinedSongs = [...existingSongs, ...newSongCards];
      const trimmedSongs =
        combinedSongs.length > MAX_SPAWNED_SONGS
          ? combinedSongs.slice(combinedSongs.length - MAX_SPAWNED_SONGS)
          : combinedSongs;

      // Clean up evicted physics bodies
      if (combinedSongs.length > MAX_SPAWNED_SONGS) {
        const dropped = combinedSongs.slice(
          0,
          combinedSongs.length - MAX_SPAWNED_SONGS
        );
        dropped.forEach((d) => bodiesRef.current.delete(d.uid));
      }

      return [
        ...existingArtists.map((a) =>
          a.uid === artistCard.uid
            ? { ...a, burstCount: (a.burstCount || 0) + 1 }
            : a
        ),
        ...trimmedSongs,
      ];
    });
  }, []);

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = arena.clientWidth || 960;
    let height = arena.clientHeight || 580;

    // Seed initial artist bodies once
    if (bodiesRef.current.size === 0) {
      createInitialArtistCards().forEach((card, idx) => {
        const cols = width < 640 ? 2 : 4;
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const cellW = width / cols;
        bodiesRef.current.set(card.uid, {
          uid: card.uid,
          x: Math.max(14, Math.min(width - 190, col * cellW + cellW * 0.14)),
          y: Math.max(24, 65 + row * 155),
          vx: (Math.random() - 0.5) * 1.8,
          vy: (Math.random() - 0.5) * 1.8,
          angle: (Math.random() - 0.5) * 5,
          vAngle: 0,
          w: card.kind === "artist" ? 176 : 168,
          h: card.kind === "artist" ? 112 : 72,
          phase: idx * 0.85,
          isDragging: false,
        });
      });
    }

    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;

    const onResize = () => {
      width = arena.clientWidth || 960;
      height = arena.clientHeight || 580;
    };

    const onArenaPointerMove = (e: PointerEvent) => {
      const rect = arena.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onArenaPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const applyDOMPositions = () => {
      bodiesRef.current.forEach((b) => {
        const el = cardElMap.current.get(b.uid);
        if (!el) return;
        el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(
          1
        )}px, 0px) rotate(${b.angle.toFixed(1)}deg)`;
      });
    };

    const tick = (timeMs: number) => {
      const t = timeMs * 0.001;
      const activeMode = modeRef.current;
      const list = Array.from(bodiesRef.current.values());

      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        if (b.isDragging) continue;

        if (activeMode === "zero") {
          // Weightless gentle wave + slight cursor push
          b.vx += Math.cos(t * 0.7 + b.phase) * 0.045;
          b.vy += Math.sin(t * 0.85 + b.phase) * 0.045;
          b.vx *= 0.985;
          b.vy *= 0.985;
          b.vAngle = (b.vAngle + Math.sin(t + b.phase) * 0.03) * 0.94;
          b.angle += b.vAngle;

          if (pointer.active) {
            const cx = b.x + b.w / 2;
            const cy = b.y + b.h / 2;
            const dx = cx - pointer.x;
            const dy = cy - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 145 * 145 && d2 > 4) {
              const d = Math.sqrt(d2);
              const f = ((145 - d) / 145) * 0.7;
              b.vx += (dx / d) * f;
              b.vy += (dy / d) * f;
            }
          }
        } else if (activeMode === "low-g") {
          // Low gravity falls & stacks cards onto the bottom floor
          b.vy += 0.25;
          b.vx *= 0.988;
          b.vy *= 0.994;
          b.vAngle = (b.vAngle - b.angle * 0.02 + b.vx * 0.04) * 0.9;
          b.angle += b.vAngle;
        } else if (activeMode === "wind") {
          // Swirling turbulent wind storm blows all cards across the sky
          const gustX = Math.sin(t * 1.7 + b.y * 0.015) * 0.48 + 0.14;
          const gustY = Math.cos(t * 2.1 + b.x * 0.015) * 0.42 - 0.08;
          b.vx += gustX;
          b.vy += gustY;
          b.vx *= 0.978;
          b.vy *= 0.978;
          b.vAngle = (b.vAngle + gustX * 0.9) * 0.95;
          b.angle += b.vAngle;
        } else if (activeMode === "orbit") {
          // Cosmic orbit vortex around arena center
          const acx = width * 0.5;
          const acy = height * 0.5;
          const bx = b.x + b.w / 2;
          const by = b.y + b.h / 2;
          const dx = acx - bx;
          const dy = acy - by;
          const dist = Math.max(40, Math.hypot(dx, dy));
          // Tangential + centripetal pull
          b.vx += (dx / dist) * 0.22 + (-dy / dist) * 0.34;
          b.vy += (dy / dist) * 0.22 + (dx / dist) * 0.34;
          b.vx *= 0.955;
          b.vy *= 0.955;
          b.angle = Math.max(-18, Math.min(18, b.vx * 1.4));
        }

        b.x += b.vx;
        b.y += b.vy;

        // Soft card-to-card collision separation
        for (let j = i + 1; j < list.length; j++) {
          const o = list[j];
          if (o.isDragging) continue;
          const dx = b.x + b.w / 2 - (o.x + o.w / 2);
          const dy = b.y + b.h / 2 - (o.y + o.h / 2);
          const minDx = (b.w + o.w) * 0.44;
          const minDy = (b.h + o.h) * 0.44;

          if (Math.abs(dx) < minDx && Math.abs(dy) < minDy) {
            const ox = minDx - Math.abs(dx);
            const oy = minDy - Math.abs(dy);
            if (ox < oy) {
              const sign = dx >= 0 ? 1 : -1;
              b.x += sign * ox * 0.25;
              o.x -= sign * ox * 0.25;
              b.vx += sign * 0.18;
              o.vx -= sign * 0.18;
            } else {
              const sign = dy >= 0 ? 1 : -1;
              b.y += sign * oy * 0.25;
              o.y -= sign * oy * 0.25;
              b.vy += sign * 0.18;
              o.vy -= sign * 0.18;
            }
          }
        }

        // Wall & floor boundaries
        const maxX = Math.max(20, width - b.w - 10);
        const maxY = Math.max(20, height - b.h - 10);
        const bounce = activeMode === "low-g" ? 0.45 : 0.72;

        if (b.x < 10) {
          b.x = 10;
          b.vx = Math.abs(b.vx) * bounce;
        } else if (b.x > maxX) {
          b.x = maxX;
          b.vx = -Math.abs(b.vx) * bounce;
        }

        if (b.y < 10) {
          b.y = 10;
          b.vy = Math.abs(b.vy) * bounce;
        } else if (b.y > maxY) {
          b.y = maxY;
          b.vy = -Math.abs(b.vy) * bounce;
          if (activeMode === "low-g") {
            b.vx *= 0.9;
            if (Math.abs(b.vy) < 0.6) b.vy = 0;
          }
        }
      }

      applyDOMPositions();
      rafId = window.requestAnimationFrame(tick);
    };

    onResize();
    window.addEventListener("resize", onResize);
    arena.addEventListener("pointermove", onArenaPointerMove);
    arena.addEventListener("pointerleave", onArenaPointerLeave);

    if (prefersReducedMotion) {
      applyDOMPositions();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      arena.removeEventListener("pointermove", onArenaPointerMove);
      arena.removeEventListener("pointerleave", onArenaPointerLeave);
    };
  }, []);

  const handleCardPointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    card: ArenaCardMeta
  ) => {
    // Allow direct click on play link inside song cards without initiating drag
    if ((e.target as HTMLElement).closest("a")) return;

    const body = bodiesRef.current.get(card.uid);
    const arena = arenaRef.current;
    if (!body || !arena) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    body.isDragging = true;
    body.vx = 0;
    body.vy = 0;

    dragStateRef.current = {
      uid: card.uid,
      offsetX: px - body.x,
      offsetY: py - body.y,
      startX: px,
      startY: py,
      lastX: px,
      lastY: py,
      movedDist: 0,
      releaseVx: 0,
      releaseVy: 0,
    };
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ds = dragStateRef.current;
    const arena = arenaRef.current;
    if (!ds.uid || !arena) return;

    const body = bodiesRef.current.get(ds.uid);
    if (!body) return;

    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    ds.movedDist = Math.hypot(px - ds.startX, py - ds.startY);
    ds.releaseVx = Math.max(-18, Math.min(18, (px - ds.lastX) * 0.85));
    ds.releaseVy = Math.max(-18, Math.min(18, (py - ds.lastY) * 0.85));
    ds.lastX = px;
    ds.lastY = py;

    const maxX = Math.max(20, (arena.clientWidth || 960) - body.w - 10);
    const maxY = Math.max(20, (arena.clientHeight || 580) - body.h - 10);

    body.x = Math.max(10, Math.min(maxX, px - ds.offsetX));
    body.y = Math.max(10, Math.min(maxY, py - ds.offsetY));

    const el = cardElMap.current.get(body.uid);
    if (el) {
      el.style.transform = `translate3d(${body.x.toFixed(1)}px, ${body.y.toFixed(
        1
      )}px, 0px) scale(1.04)`;
    }
  };

  const handleCardPointerUp = (
    e: React.PointerEvent<HTMLDivElement>,
    card: ArenaCardMeta
  ) => {
    const ds = dragStateRef.current;
    if (ds.uid !== card.uid) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const body = bodiesRef.current.get(card.uid);
    if (body) {
      body.isDragging = false;
      body.vx = ds.releaseVx;
      body.vy = ds.releaseVy;
    }

    const wasTap = ds.movedDist < 8;
    dragStateRef.current.uid = null;

    if (wasTap && card.kind === "artist") {
      spawnThreeSongsForArtist(card);
    }
  };

  return (
    <section
      id="artist-playground"
      className="max-w-[1220px] mx-auto px-5 sm:px-8 py-16 sm:py-24 scroll-mt-8"
    >
      {/* Header + Live Physics Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#1ed760] mb-2">
            Interactive Physics Sandbox
          </p>
          <h2 className="text-[32px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.1] text-white">
            Play with Artists.
          </h2>
          <p className="mt-2.5 text-[15px] text-[#a1a1aa] max-w-[600px]">
            {MODE_LABELS[mode].hint}
          </p>
        </div>

        {/* Mode Selector Pills + Fun Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          {(
            [
              { id: "zero", label: "Zero-G" },
              { id: "low-g", label: "Low Gravity" },
              { id: "wind", label: "Wind Storm" },
              { id: "orbit", label: "Orbit Vortex" },
            ] as const
          ).map((btn) => {
            const active = mode === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleModeChange(btn.id)}
                className={`rounded-full px-4 py-2 text-[13px] font-bold transition-all cursor-pointer ${
                  active
                    ? "bg-[#1ed760] text-black shadow-[0_8px_24px_rgba(30,215,96,0.3)]"
                    : "border border-white/15 bg-white/[0.04] hover:border-white/40 text-white"
                }`}
              >
                {btn.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={handleShockwave}
            className="rounded-full border border-[#60a5fa]/40 bg-[#60a5fa]/15 hover:bg-[#60a5fa]/25 text-[#93c5fd] font-bold text-[13px] px-4 py-2 transition-colors cursor-pointer"
          >
            Shockwave
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.1] text-[#d4d4d8] font-semibold text-[13px] px-4 py-2 transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Physics Arena Stage */}
      <div
        ref={arenaRef}
        className="relative h-[560px] sm:h-[620px] w-full rounded-3xl border border-white/15 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12)_0%,rgba(10,13,20,0.98)_58%,#06080d_100%)] overflow-hidden select-none shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
      >
        {/* Top HUD Status Bar */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/55 backdrop-blur-md px-3.5 py-1.5 font-bold text-white">
            <span
              className={`w-2 h-2 rounded-full ${
                mode === "low-g"
                  ? "bg-amber-400"
                  : mode === "wind"
                  ? "bg-sky-400"
                  : "bg-[#1ed760]"
              }`}
            />
            <span>Mode: {MODE_LABELS[mode].label}</span>
          </div>

          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/55 backdrop-blur-md px-3.5 py-1.5 font-semibold text-[#cbd5e1]">
            <span>Active Cards: {cards.length}</span>
            <span className="text-[#1ed760]">Tap artist = +3 songs</span>
          </div>
        </div>

        {/* Gravity Floor Line Indicator (Highlights during Low Gravity) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] transition-opacity duration-300 ${
            mode === "low-g"
              ? "opacity-100 bg-gradient-to-r from-transparent via-[#1ed760] to-transparent"
              : "opacity-25 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          }`}
        />

        {/* Render Physics Bodies */}
        {cards.map((card) => (
          <div
            key={card.uid}
            ref={(el) => {
              if (el) cardElMap.current.set(card.uid, el);
              else cardElMap.current.delete(card.uid);
            }}
            onPointerDown={(e) => handleCardPointerDown(e, card)}
            onPointerMove={handleCardPointerMove}
            onPointerUp={(e) => handleCardPointerUp(e, card)}
            onPointerCancel={(e) => handleCardPointerUp(e, card)}
            style={{
              willChange: "transform",
              touchAction: "none",
            }}
            className={`absolute top-0 left-0 cursor-grab active:cursor-grabbing transition-shadow ${
              card.kind === "artist"
                ? "w-[176px] rounded-2xl border border-white/20 bg-[#121622]/92 hover:border-[#1ed760] p-3 shadow-[0_14px_34px_rgba(0,0,0,0.6)]"
                : "w-[168px] rounded-xl border border-[#1ed760]/35 bg-[#0e1915]/92 hover:border-[#1ed760] p-2.5 shadow-[0_12px_28px_rgba(30,215,96,0.16)]"
            }`}
          >
            {card.kind === "artist" ? (
              <div>
                <div className="flex items-center gap-2.5">
                  <img
                    src={card.image}
                    alt={card.title}
                    draggable={false}
                    className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-white/20"
                  />
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-extrabold text-white truncate">
                      {card.title}
                    </p>
                    <p className="text-[11px] text-[#9ca3af] truncate">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[10.5px] font-bold">
                  <span className="rounded-full bg-[#1ed760]/15 text-[#1ed760] px-2 py-0.5">
                    Tap to burst +3
                  </span>
                  <span className="text-[#9ca3af]">Drag</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <img
                  src={card.image}
                  alt={card.title}
                  draggable={false}
                  className="w-11 h-11 rounded-lg object-cover shrink-0 border border-white/15"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-extrabold text-white truncate">
                    {card.title}
                  </p>
                  <p className="text-[10.5px] text-[#9ca3af] truncate">
                    {card.subtitle}
                  </p>
                  {card.songId && (
                    <a
                      href={`${WAVE_PLAYER_URL}/song/${card.songId}`}
                      className="inline-block text-[10.5px] font-bold text-[#1ed760] hover:underline mt-0.5"
                    >
                      Play track &rarr;
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
