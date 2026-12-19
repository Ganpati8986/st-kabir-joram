"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { why } from "@/lib/data";
import { ease } from "@/lib/motion";
import SectionTitle from "../SectionTitle";

const AUTOPLAY = 5000;
const accents = ["#0B4DA2", "#16A085", "#8E44AD", "#E67E22", "#C62828"];

export default function FeatureCarousel() {
  const [perView, setPerView] = useState(1);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const max = Math.max(0, why.length - perView);

  const go = useCallback(
    (d: number) => setI((p) => (p + d > max ? 0 : p + d < 0 ? max : p + d)),
    [max],
  );

  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const md = window.matchMedia("(min-width: 640px)");
    const sync = () => setPerView(lg.matches ? 3 : md.matches ? 2 : 1);
    sync();
    lg.addEventListener("change", sync);
    md.addEventListener("change", sync);
    return () => {
      lg.removeEventListener("change", sync);
      md.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => setI((p) => Math.min(p, max)), [max]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), AUTOPLAY);
    return () => clearInterval(t);
  }, [paused, go]);

  return (
    <section className="bg-white py-16 md:py-24" aria-roledescription="carousel" aria-label="Why families choose us">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle title="Why families choose us" sub="The things we get right every single day." />
          <div className="flex items-center gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d)}
                aria-label={d < 0 ? "Previous" : "Next"}
                className="grid h-11 w-11 place-items-center rounded-full border-2 border-brand-deep text-brand-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-deep hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <path d={d < 0 ? "M11 3L5 9l6 6" : "M7 3l6 6-6 6"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        <div
          className="mt-12 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <motion.ul
            className="flex"
            animate={{ x: `-${i * (100 / perView)}%` }}
            transition={{ duration: 0.9, ease }}
          >
            {why.map((w, n) => (
              <li
                key={w.title}
                aria-roledescription="slide"
                aria-label={`${n + 1} of ${why.length}`}
                style={{ flex: `0 0 ${100 / perView}%` }}
                className="px-3 py-2"
              >
                <article className="group relative h-full overflow-hidden rounded-2xl border border-ink/10 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1.5 origin-left scale-x-50 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ background: accents[n % accents.length] }}
                  />
                  <span
                    aria-hidden
                    className="font-display text-6xl font-bold leading-none opacity-15 transition-opacity duration-500 group-hover:opacity-30"
                    style={{ color: accents[n % accents.length] }}
                  >
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold leading-snug text-brand-deep">{w.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{w.text}</p>
                </article>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: max + 1 }).map((_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show slide ${n + 1}`}
              aria-current={n === i}
              className="relative h-1.5 w-10 overflow-hidden rounded bg-ink/15"
            >
              {n === i && (
                <motion.span
                  key={`${i}-${paused}`}
                  className="absolute inset-0 origin-left bg-brand"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0 : 1 }}
                  transition={{ duration: paused ? 0 : AUTOPLAY / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
