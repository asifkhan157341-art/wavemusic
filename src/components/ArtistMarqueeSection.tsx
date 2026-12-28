"use client";

import React from "react";
import { SHOWCASE_ARTISTS, type ShowcaseArtist } from "@/data/artistsShowcaseData";
import { WAVE_PLAYER_URL } from "@/lib/waveConfig";

function ArtistRowCard({ artist }: { artist: ShowcaseArtist }) {
  return (
    <a
      href={`${WAVE_PLAYER_URL}/artist/${artist.id}`}
      className="group relative flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#0d1118]/90 hover:bg-[#131924] hover:border-[#1ed760]/60 px-4 py-3 min-w-[250px] sm:min-w-[275px] shrink-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(30,215,96,0.16)]"
    >
      <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border-2 border-white/15 group-hover:border-[#1ed760] transition-colors">
        <img
          src={artist.image}
          alt={artist.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-[15px] font-extrabold text-white truncate group-hover:text-[#1ed760] transition-colors">
            {artist.name}
          </span>
        </div>
        <p className="text-[12px] text-[#9ca3af] truncate mt-0.5">
          {artist.tag}
        </p>
      </div>
    </a>
  );
}

export function ArtistMarqueeSection() {
  const rowOne = SHOWCASE_ARTISTS.slice(0, 6);
  const rowTwo = SHOWCASE_ARTISTS.slice(6, 12);

  return (
    <section
      id="artists-showcase"
      className="relative py-20 sm:py-24 overflow-hidden border-b border-white/10 bg-[#06080c] scroll-mt-8"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 mb-11 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#1ed760] mb-2.5">
            Global &amp; Indian Soundscapes
          </p>
          <h2 className="text-[32px] sm:text-[42px] font-black tracking-[-0.03em] leading-[1.1] text-white">
            Stream your favourite artists, zero ads.
          </h2>
        </div>
        <p className="text-[14.5px] text-[#9ca3af] max-w-[360px]">
          Hover to pause or click any artist to open their verified Wave Music
          station &amp; catalog.
        </p>
      </div>

      {/* Dual Infinite Animated Artist Rows */}
      <div className="relative space-y-5">
        {/* Soft Left & Right Edge Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#06080c] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#06080c] to-transparent z-10"
        />

        {/* Row 1 -> Leftwards */}
        <div className="wave-marquee-group overflow-hidden">
          <div className="wave-marquee-left flex items-center gap-4 w-max px-4">
            {[...rowOne, ...rowOne].map((artist, idx) => (
              <ArtistRowCard key={`r1-${artist.id}-${idx}`} artist={artist} />
            ))}
          </div>
        </div>

        {/* Row 2 -> Rightwards */}
        <div className="wave-marquee-group overflow-hidden">
          <div className="wave-marquee-right flex items-center gap-4 w-max px-4">
            {[...rowTwo, ...rowTwo].map((artist, idx) => (
              <ArtistRowCard key={`r2-${artist.id}-${idx}`} artist={artist} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
