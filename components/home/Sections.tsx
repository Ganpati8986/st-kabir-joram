"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import Photo from "../Photo";
import SectionTitle from "../SectionTitle";
import { Reveal } from "../fx";
import { academics, categoryColors, notices, photos, school, stats } from "@/lib/data";
import { dayMonth } from "@/lib/utils";
import { ease } from "@/lib/motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const slideIn = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};
const fromRight = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease } },
};
const row = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
};

export function Welcome() {
  const latest = [...notices].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const points = ["Caring, experienced teachers", "Safe and disciplined campus", "Sports, music and art every week", "Regular updates for parents"];

  return (
    <section className="overflow-hidden py-16 md:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          className="lg:col-span-7"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.3 }}
        >
          <motion.div variants={rise}>
            <SectionTitle title={`Welcome to ${school.name}`} />
          </motion.div>

          <motion.div variants={container} className="mt-8 space-y-4 text-lg leading-[1.8] text-ink/80">
            <motion.p variants={rise}>
              {school.name} in {school.city}, {school.state} is a school where children are known by name and every family has a voice. We combine strong teaching with discipline, kindness and plenty of room to explore.
            </motion.p>
            <motion.p variants={rise}>
              From the first day in class to the last day of school, our aim is simple: help each child learn well, think clearly and act with honesty.
            </motion.p>
          </motion.div>

          <motion.ul variants={container} className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {points.map((t) => (
              <motion.li
                key={t}
                variants={slideIn}
                whileHover={{ x: 6 }}
                className="border-l-4 border-accent pl-4 font-bold text-brand-deep"
              >
                {t}
              </motion.li>
            ))}
          </motion.ul>

          <motion.div variants={rise}>
            <Link href="/about-us" className="group mt-9 inline-flex items-center gap-2 font-bold text-brand underline underline-offset-4 hover:text-brand-dark">
              Read more about us
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.aside
          className="lg:col-span-5"
          variants={fromRight}
          initial="hidden"
          whileInView="show"
          viewport={{ amount: 0.2 }}
        >
          <div className="overflow-hidden rounded-md border border-ink/10 bg-white shadow-xl">
            <div className="flex items-center justify-between border-b-4 border-accent bg-brand-deep px-6 py-3.5">
              <p className="font-display text-lg font-bold text-white">Notice Board</p>
              <Link href="/notice-board" className="text-sm font-bold text-accent transition-colors hover:text-white">View all</Link>
            </div>
            <motion.ul variants={container} initial="hidden" whileInView="show" viewport={{ amount: 0.2 }} className="divide-y divide-ink/10">
              {latest.map((n, i) => {
                const d = dayMonth(n.date);
                const color = categoryColors[n.category] ?? "#0B4DA2";
                return (
                  <motion.li key={n.id} variants={row}>
                    <Link href="/notice-board" className="group flex items-start gap-4 p-5 transition-colors duration-300 hover:bg-sand">
                      <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-md bg-brand-deep text-center leading-none text-white transition-all duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:text-ink">
                        <span>
                          <span className="block font-display text-xl font-bold">{d.day}</span>
                          <span className="mt-0.5 block text-[10px] font-bold uppercase">{d.month}</span>
                        </span>
                      </div>
                      <div className="min-w-0">
                        <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider" style={{ color }}>
                          {n.category}
                          {i === 0 && (
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-danger opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-danger" />
                            </span>
                          )}
                        </span>
                        <h3 className="mt-1 font-display text-base font-bold leading-snug text-brand-deep transition-colors duration-300 group-hover:text-brand">{n.title}</h3>
                      </div>
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
function CountUp({ to, suffix = "", duration = 2 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) {
      setN(0); // section se bahar jane par reset
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - p, 3); // dheere se ruk-ne wala effect
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref}>
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-brand-deep py-10 md:py-12">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
      <div className="wrap relative grid grid-cols-2 gap-y-8 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.5 }}
            transition={{ duration: 0.6, ease, delay: i * 0.1 }}
            className={`text-center ${i > 0 ? "md:border-l md:border-white/10" : ""}`}
          >
            <p className="font-display text-3xl font-bold leading-none text-accent md:text-4xl">
              <CountUp to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70 md:text-xs">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function Levels() {
  const colors = ["#8E44AD", "#16A085", "#E67E22", "#0D47A1"];
  return (
    <section className="py-16 md:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionTitle title="Classes we offer" sub="A clear path from the first classroom to the board examination." />
          <Reveal className="mt-8"><Photo src="/images/kabir2.png" alt="Students in a classroom at St. Kabir Seminary" ratio="4/3" /></Reveal>
        </div>
        <ul className="space-y-4 lg:col-span-7">
          {academics.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.06}>
              <li style={{ borderLeftColor: colors[i % colors.length] }} className="rounded-md border border-ink/10 border-l-[6px] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-brand-deep">{a.title}</h3>
                  <span className="text-sm font-bold" style={{ color: colors[i % colors.length] }}>{a.range}</span>
                </div>
                <p className="mt-2 text-ink/75">{a.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
export function GalleryPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });
  const items = photos.slice(0, 5);

  // Har photo alag direction se aayegi (chhoti doori, taaki kuch bahar na nikle)
  const dirs = [
    { x: -40, y: 0 },
    { x: 0, y: 30 },
    { x: 40, y: 0 },
    { x: -40, y: 0 },
    { x: 0, y: 30 },
    { x: 40, y: 0 },
  ];

  return (
    <section className="overflow-hidden py-12 md:py-16">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <SectionTitle title="Life on campus" sub="A glimpse of everyday moments and special days." />
          <Link href="/gallery/photos" className="group inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark">
            View gallery <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </motion.div>

        {/* One row: swipeable on mobile, 6 columns on desktop */}
        <div
          ref={ref}
          //  className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-6 md:gap-3 md:overflow-visible"  
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible"
        >
          {items.map((p, i) => {
            const d = dirs[i % dirs.length];
            return (
              <div key={p.alt + i} className="w-[60vw] shrink-0 snap-start overflow-hidden rounded-xl sm:w-[42vw] md:w-auto">
                <motion.div
                  initial={false}
                  animate={
                    inView
                      ? { opacity: 1, x: 0, y: 0, scale: 1 }
                      : { opacity: 0, x: d.x, y: d.y, scale: 0.94 }
                  }
                  transition={{ duration: 0.8, ease, delay: inView ? i * 0.15 : 0 }}
                  className="group relative overflow-hidden rounded-xl shadow-md"
                >
                  <Photo
                    src={p.src}
                    alt={p.alt}
                    ratio="3/4"
                    className="transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <p className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-2 font-display text-xs font-bold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:text-sm">
                    {p.alt}
                  </p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const rows = [
    { label: "Address", value: school.address },
    { label: "Phone", value: school.phone },
    { label: "Email", value: school.email },
    { label: "Office hours", value: school.hours },
  ];
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(school.mapQuery)}&output=embed`;

  return (
    <section className="w-full bg-white py-12 md:py-16">
      <div className="wrap grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="block w-full min-w-0 lg:col-span-5">
          <h2 className="font-display text-2xl font-bold text-brand-deep md:text-3xl">Visit us</h2>
          <span aria-hidden className="mt-3 block h-1 w-10 bg-accent" />

          <dl className="mt-6 space-y-4">
            {rows.map((row) => (
              <div key={row.label} className="border-l-4 border-accent pl-4">
                <dt className="text-xs font-bold uppercase tracking-wider text-ink/55">{row.label}</dt>
                <dd className="mt-1 break-words text-sm font-semibold leading-relaxed text-brand-deep md:text-base">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="block w-full min-w-0 lg:col-span-7">
          <div className="relative block w-full overflow-hidden rounded-xl border border-ink/10 shadow-md" style={{ height: 260 }}>
            <iframe
              title={`Map of ${school.name}`}
              src={mapSrc}
              width="100%"
              height="260"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ display: "block", width: "100%", height: "100%", border: 0 }}
            />
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand underline underline-offset-4 hover:text-brand-dark"
          >
            Open in Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
}
