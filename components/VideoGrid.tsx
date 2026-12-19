"use client";

import { useState } from "react";
import { videos } from "@/lib/data";

export default function VideoGrid() {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <ul className="grid gap-8 md:grid-cols-2">
      {videos.map((v, i) => (
        <li key={v.title} className={i % 2 ? "md:mt-12" : ""}>
          <div className="relative aspect-video overflow-hidden rounded-lg bg-ink">
            {v.youtubeId && playing === v.youtubeId ? (
              <iframe
                title={v.title}
                src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : v.youtubeId ? (
              <button type="button" onClick={() => setPlaying(v.youtubeId)} aria-label={`Play video: ${v.title}`} className="group absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
                <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-ink transition-transform duration-300 group-hover:scale-110">
                  <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden><path d="M7 4l12 7-12 7z" fill="currentColor" /></svg>
                </span>
              </button>
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-brand to-brand-deep p-6 text-center text-sm text-white/85">
                Add this video's YouTube ID in lib/data.ts
              </div>
            )}
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold">{v.title}</h3>
        </li>
      ))}
    </ul>
  );
}
