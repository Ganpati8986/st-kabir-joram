"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { faqs, facilities, testimonials } from "@/lib/data";
import { ease } from "@/lib/motion";
import Photo from "../Photo";
import SectionTitle from "../SectionTitle";

export function Facilities() {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const paused = useRef(false);
  // true jab section screen par ho, false jab bahar ho. Har baar wapas aane par animation chalega.
  const inView = useInView(sectionRef, { amount: 0.25 });

  // Scroll by one card (card width + the 20px gap)
  const scroll = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (d > 0 && el.scrollLeft >= max - 4) {
      el.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: d * ((card?.offsetWidth ?? 300) + 20), behavior: "smooth" });
  };

  // Auto-move every 3 seconds; pauses while the mouse or finger is on the cards
  useEffect(() => {
    const t = setInterval(() => {
      if (!paused.current) scroll(1);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-brand/5 blur-3xl" />
      <div className="wrap relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <SectionTitle title="Our facilities" sub="Spaces designed so children can learn by doing." />
          <div className="flex gap-2 lg:hidden">
            {[-1, 1].map((d) => (
              <button key={d} type="button" onClick={() => scroll(d)} aria-label={d < 0 ? "Scroll facilities left" : "Scroll facilities right"}
                className="grid h-11 w-11 place-items-center rounded-md border-2 border-brand-deep text-brand-deep transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-deep hover:text-white">
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden><path d={d < 0 ? "M11 3L5 9l6 6" : "M7 3l6 6-6 6"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            ))}
          </div>
        </motion.div>

        <div
          ref={ref}
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
          onTouchStart={() => (paused.current = true)}
          onTouchEnd={() => (paused.current = false)}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 pt-2"
        >
          {facilities.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, x: -90 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -90 }}
              transition={{ duration: 0.8, ease, delay: inView ? i * 0.12 : 0 }}
              whileHover={{ y: -8 }}
              className="group w-[270px] shrink-0 snap-start sm:w-[320px] lg:w-[calc((100%-5rem)/5)]"
            >
              <div className="overflow-hidden rounded-md shadow-md transition-shadow duration-500 group-hover:shadow-2xl">
                <Photo
                  src={f.image}
                  alt={f.title}
                  ratio="4/3"
                  className="transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-brand-deep transition-colors duration-300 group-hover:text-brand">
                {f.title}
              </h3>
              <span aria-hidden className="mt-2 block h-1 w-12 origin-left scale-x-50 rounded bg-accent transition-transform duration-500 group-hover:scale-x-100" />
              <p className="mt-2 text-ink/70">{f.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  // Auto-move every 3 seconds; pauses while the mouse or focus is on the section
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % n), 3000);
    return () => clearInterval(t);
  }, [paused, n]);

  const go = (d: number) => setI((p) => (p + d + n) % n);
  const item = testimonials[i];

  return (
    <section
      className="bg-brand py-12 text-white md:py-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="wrap grid items-start gap-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-2xl font-bold md:text-3xl">What families say</h2>
          <span aria-hidden className="mt-3 block h-1 w-10 bg-accent" />
        </div>

        <div className="lg:col-span-8">
          <div className="min-h-[140px] md:min-h-[120px]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease }}
              >
                <blockquote className="font-display text-xl leading-snug md:text-2xl">“{item.quote}”</blockquote>
                <figcaption className="mt-4 border-l-4 border-accent pl-3 text-sm">
                  <strong className="font-bold">{item.name}</strong>
                  <span className="text-white/75">, {item.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center gap-3">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d)}
                aria-label={d < 0 ? "Previous testimonial" : "Next testimonial"}
                className="grid h-10 w-10 place-items-center rounded-md border-2 border-white/60 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <path d={d < 0 ? "M11 3L5 9l6 6" : "M7 3l6 6-6 6"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
            <span className="ml-2 text-xs font-bold tabular-nums text-white/70">
              {i + 1} of {n}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-16 md:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4"><SectionTitle title="Frequently asked questions" /></div>
        <div className="lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-ink/15">
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left">
                    <span className="font-display text-lg font-bold text-brand-deep">{f.q}</span>
                    <span aria-hidden className={`relative h-4 w-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                      <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-danger" />
                      <span className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 bg-danger" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden">
                      <p className="max-w-2xl pb-5 leading-relaxed text-ink/75">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
