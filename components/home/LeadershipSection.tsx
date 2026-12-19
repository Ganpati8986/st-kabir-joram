"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { leaders } from "@/lib/data";
import { ease } from "@/lib/motion";
import Photo from "../Photo";

export default function LeadershipSection() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false); // mobile par message expand/collapse
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.2 });
  const l = leaders[active];

  const pick = (i: number) => {
    setActive(i);
    setOpen(false);
  };

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-sand pb-14 pt-8 md:pb-20 md:pt-10">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/4 h-80 w-80 rounded-full bg-brand/5 blur-3xl" />
      <div className="wrap relative">
        {/* Heading and tabs share one row on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold text-brand-deep md:text-3xl">Leadership</h2>
            <span aria-hidden className="mt-2 block h-1 w-10 bg-accent" />
            <p className="mt-2 hidden text-sm text-ink/65 sm:block md:text-base">A message from the people guiding our school.</p>
          </div>

          <motion.div
            role="tablist"
            aria-label="Leadership"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="inline-flex rounded-full bg-white p-1 shadow-md ring-1 ring-ink/10"
          >
            {leaders.map((x, i) => (
              <button
                key={x.key}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => pick(i)}
               className={`relative rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors duration-300 sm:px-5 sm:py-2 sm:text-sm ${i === active ? "text-white" : "text-ink/70 hover:text-brand-deep"}`}
              >
                {i === active && (
                  <motion.span layoutId="leader-pill" className="absolute inset-0 rounded-full bg-brand-deep shadow-md" transition={{ duration: 0.45, ease }} />
                )}
                <span className="relative">{x.tab}</span>
              </button>
            ))}
          </motion.div>
        </motion.div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Photo */}
          <motion.div
            className="w-full sm:max-w-[240px] lg:col-span-3 lg:max-w-none"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={l.key}
                initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.95, rotate: 2 }}
                transition={{ duration: 0.5, ease }}
                className="group overflow-hidden rounded-xl shadow-lg"
              >
                <Photo
                  src={l.photo}
                  alt={`${l.name}, ${l.role}`}
                  ratio="4/5"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Text */}
          <motion.div
            className="lg:col-span-9"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={l.key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease }}
              >
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand">{l.role}</p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-brand-deep sm:text-2xl md:text-3xl">{l.name}</h3>
                <span aria-hidden className="mt-3 block h-1 w-10 bg-accent" />
                <p className="mt-4 text-sm leading-[1.75] text-ink/80 md:text-base">{l.about}</p>

                <div className="relative mt-6 overflow-hidden rounded-xl border-l-4 border-accent bg-white p-5 shadow-md md:p-6">
                  <p className="mb-2.5 font-display text-base font-bold text-brand-deep">Message</p>
                  <div className={`space-y-3 text-sm leading-[1.75] text-ink/75 md:text-[15px] ${open ? "" : "line-clamp-4"} md:line-clamp-none`}>
                    {l.message.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-expanded={open}
                    className="mt-3 text-sm font-bold text-brand underline underline-offset-4 md:hidden"
                  >
                    {open ? "Show less" : "Read more"}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}