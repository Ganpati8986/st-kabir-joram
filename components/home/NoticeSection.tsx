"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { categoryColors, noticeCategories, notices, type Notice } from "@/lib/data";
import { dayMonth, fmtDate } from "@/lib/utils";
import { ease } from "@/lib/motion";
import SectionTitle from "../SectionTitle";

function FeaturedNotice({ n }: { n: Notice }) {
  const d = dayMonth(n.date);
  const color = categoryColors[n.category] ?? "#F4B400";
  return (
    <motion.article
      key={n.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease }}
      className="relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-2xl bg-brand-deep p-8 text-white shadow-xl md:p-10"
    >
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl" style={{ background: color, opacity: 0.35 }} />
      <div className="relative flex items-start justify-between gap-4">
        <span className="rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white" style={{ background: color }}>
          {n.category}
        </span>
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-white/20 bg-white/10 text-center leading-none backdrop-blur-sm">
          <span>
            <span className="block font-display text-2xl font-bold">{d.day}</span>
            <span className="mt-1 block text-[10px] font-bold uppercase">{d.month}</span>
          </span>
        </div>
      </div>
      <div className="relative mt-10">
        <h3 className="font-display text-2xl font-bold leading-snug md:text-3xl">{n.title}</h3>
        <p className="mt-4 leading-relaxed text-white/80">{n.body}</p>
      </div>
      <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-sm">
        <time dateTime={n.date} className="text-white/65">{fmtDate(n.date)}</time>
        <div className="flex items-center gap-5">
          {n.file && <a href={n.file} download className="font-bold text-white/85 underline underline-offset-4 hover:text-accent">PDF</a>}
          <Link href="/notice-board" className="font-bold text-accent hover:text-white">Read more →</Link>
        </div>
      </div>
    </motion.article>
  );
}

export default function NoticeSection() {
  const [cat, setCat] = useState("All");
  const list = useMemo(
    () =>
      [...notices]
        .sort((a, b) => b.date.localeCompare(a.date))
        .filter((n) => cat === "All" || n.category === cat)
        .slice(0, 5),
    [cat],
  );
  const [featured, ...rest] = list;
  const cats = ["All", ...noticeCategories];

  return (
    <section className="relative overflow-hidden bg-sand py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle title="Notice Board" sub="Circulars, exam notices and events from the school office." />
          <Link href="/notice-board" className="group inline-flex items-center gap-2 font-bold text-brand hover:text-brand-dark">
            View all notices <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter notices by category">
          {cats.map((c) => {
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(c)}
                className={`relative rounded-full px-4 py-2 text-sm font-bold transition-colors duration-300 ${active ? "text-white" : "text-ink/70 hover:bg-white hover:text-ink"}`}
              >
                {active && <motion.span layoutId="notice-pill" className="absolute inset-0 rounded-full bg-brand-deep" transition={{ duration: 0.45, ease }} />}
                <span className="relative">{c}</span>
              </button>
            );
          })}
        </div>

        {featured ? (
          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <FeaturedNotice n={featured} />
              </AnimatePresence>
            </div>

            <ol className="relative space-y-4 lg:col-span-6">
              <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-0.5 bg-gradient-to-b from-brand/40 to-transparent" />
              <AnimatePresence initial={false}>
                {rest.map((n) => {
                  const color = categoryColors[n.category] ?? "#0B4DA2";
                  return (
                    <motion.li
                      key={n.id}
                      layout
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{ duration: 0.4, ease }}
                      className="group relative pl-10"
                    >
                      <span aria-hidden className="absolute left-0 top-6 h-4 w-4 rounded-full border-4 border-sand transition-transform duration-300 group-hover:scale-125" style={{ background: color }} />
                      <Link href="/notice-board" className="block rounded-xl border border-ink/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="font-bold" style={{ color }}>{n.category}</span>
                          <span aria-hidden className="text-ink/30">•</span>
                          <time dateTime={n.date} className="text-ink/55">{fmtDate(n.date)}</time>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-brand-deep group-hover:text-brand">{n.title}</h3>
                        <p className="mt-1.5 line-clamp-2 text-ink/70">{n.body}</p>
                      </Link>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ol>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border-2 border-dashed border-ink/20 p-10 text-center font-bold text-ink/60">No notices in this category yet.</div>
        )}
      </div>
    </section>
  );
}
