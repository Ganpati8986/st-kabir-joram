"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { photoCategories, type PhotoItem } from "@/lib/data";
import { ease } from "@/lib/motion";
import Photo from "./Photo";

const slide = {
  enter: (d: number) => ({ x: d * 90, opacity: 0, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (d: number) => ({ x: d * -90, opacity: 0, scale: 0.96 }),
};

export default function PhotoGallery({ items, filters = true }: { items: PhotoItem[]; filters?: boolean }) {
  const [cat, setCat] = useState("All");
  const [idx, setIdx] = useState<number | null>(null);
  const [dir, setDir] = useState(1);

  const list = useMemo(() => (cat === "All" ? items : items.filter((p) => p.category === cat)), [cat, items]);
  const current = idx !== null ? list[idx] : undefined;
  const open = current !== undefined;

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIdx((i) => (i === null ? i : (i + d + list.length) % list.length));
    },
    [list.length],
  );

  const jump = (n: number) => {
    setDir(idx !== null && n < idx ? -1 : 1);
    setIdx(n);
  };

  // Keyboard controls and scroll lock while the viewer is open
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  return (
    <>
      {/* Gallery content: overflow hidden so zoom and animation never spill over the footer */}
      <div className="relative isolate overflow-hidden pb-16">
        {filters && (
          <div className="mb-12 mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
            {["All", ...photoCategories].map((c) => {
              const active = cat === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCat(c);
                    setIdx(null);
                  }}
                  className={`relative rounded-full px-5 py-2 text-sm font-bold transition-colors duration-300 ${active ? "text-white" : "text-ink/70 hover:bg-white hover:text-ink"}`}
                >
                  {active && (
                    <motion.span layoutId="gallery-pill" className="absolute inset-0 rounded-full bg-brand-deep" transition={{ duration: 0.45, ease }} />
                  )}
                  <span className="relative">{c}</span>
                </button>
              );
            })}
          </div>
        )}

        <motion.ul layout className="relative z-0 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p, i) => (
            <motion.li
              layout
              key={p.alt + i}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease, delay: (i % 4) * 0.08 }}
              className="min-w-0"
            >
              <button
                type="button"
                onClick={() => jump(i)}
                aria-label={`Open photo: ${p.alt}`}
                className="group relative block w-full overflow-hidden rounded-xl bg-ink/5 shadow-md transition-shadow duration-500 hover:shadow-2xl"
              >
                <Photo src={p.src} alt={p.alt} ratio="4/3" className="transition-transform duration-700 ease-out group-hover:scale-110" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 p-4 text-left opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-accent">{p.category}</span>
                  <p className="mt-1 font-display text-base font-bold leading-snug text-white">{p.alt}</p>
                </div>
                <span className="pointer-events-none absolute right-3 top-3 grid h-10 w-10 scale-75 place-items-center rounded-full bg-white/90 text-brand-deep opacity-0 shadow-lg transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M6 1h9v9M15 1L8 8M7 15H1V9M1 15l7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* Lightbox: outside the wrapper so it covers the whole screen */}
      <AnimatePresence>
        {open && current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[150] flex flex-col bg-black/95 backdrop-blur-sm"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-5 py-4 md:px-8">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent">{current.category}</p>
                <p className="mt-0.5 text-sm tabular-nums text-white/60">
                  {(idx ?? 0) + 1} / {list.length}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setIdx(null)}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent hover:text-ink"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                  <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Stage: clicking the empty area closes the viewer */}
            <div
              className="relative flex flex-1 items-center justify-center px-4 md:px-24"
              onClick={(e) => {
                if (e.target === e.currentTarget) setIdx(null);
              }}
            >
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={idx}
                  custom={dir}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) go(1);
                    else if (info.offset.x > 80) go(-1);
                  }}
                  className="w-full max-w-5xl cursor-grab active:cursor-grabbing"
                >
                  <Photo src={current.src} alt={current.alt} ratio="4/3" className="max-h-[68vh] w-full shadow-2xl" />
                  <p className="mt-5 text-center font-display text-lg text-white/90">{current.alt}</p>
                </motion.div>
              </AnimatePresence>

              {[-1, 1].map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-label={d < 0 ? "Previous photo" : "Next photo"}
                  onClick={() => go(d)}
                  className={`absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-accent hover:text-ink md:h-14 md:w-14 ${d < 0 ? "left-2 md:left-6" : "right-2 md:right-6"}`}
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                    <path d={d < 0 ? "M11 3L5 9l6 6" : "M7 3l6 6-6 6"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ))}
            </div>

            {/* Thumbnails */}
            <div className="no-scrollbar flex justify-start gap-2 overflow-x-auto px-4 pb-6 pt-4 md:justify-center">
              {list.map((p, n) => (
                <button
                  key={p.alt + n}
                  type="button"
                  aria-label={`Show photo ${n + 1}`}
                  aria-current={n === idx}
                  onClick={() => jump(n)}
                  className={`w-16 shrink-0 overflow-hidden rounded-md transition-all duration-300 md:w-20 ${n === idx ? "scale-105 opacity-100 ring-2 ring-accent" : "opacity-45 hover:opacity-100"}`}
                >
                  <Photo src={p.src} alt="" ratio="1/1" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}