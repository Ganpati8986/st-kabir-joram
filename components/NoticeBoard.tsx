"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { noticeCategories, notices } from "@/lib/data";
import { dayMonth, fmtDate } from "@/lib/utils";
import { ease } from "@/lib/motion";

export default function NoticeBoard() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return notices
      .filter((n) => (cat === "All" || n.category === cat) && (!s || (n.title + n.body).toLowerCase().includes(s)))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [q, cat]);

  return (
    <div>
      <div className="mb-10 grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <label htmlFor="notice-search" className="sr-only">Search notices</label>
          <input id="notice-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notices" className="field" />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {["All", ...noticeCategories].map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
              className={`rounded-md border-2 px-4 py-2 text-sm font-bold transition-colors ${cat === c ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="mb-4 text-sm font-semibold text-ink/60" aria-live="polite">{list.length} notice{list.length === 1 ? "" : "s"}</p>
      <ul className="space-y-4">
        <AnimatePresence mode="popLayout">
          {list.map((n) => {
            const d = dayMonth(n.date);
            return (
              <motion.li layout key={n.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}
                className="flex gap-5 rounded-lg bg-white p-5 shadow-sm md:gap-8 md:p-7">
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-md bg-brand-deep text-center leading-none text-white">
                  <span><span className="block font-display text-3xl font-extrabold">{d.day}</span><span className="mt-1 block text-xs font-bold uppercase">{d.month}</span></span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded bg-accent px-3 py-0.5 text-xs font-bold">{n.category}</span>
                    <time dateTime={n.date} className="text-sm text-ink/60">{fmtDate(n.date)}</time>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold md:text-2xl">{n.title}</h2>
                  <p className="mt-1.5 text-ink/75">{n.body}</p>
                  {n.file && <a href={n.file} download className="mt-3 inline-block font-bold text-brand underline underline-offset-4 hover:text-brand-dark">Download notice (PDF)</a>}
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {list.length === 0 && (
        <div className="rounded-lg border-2 border-dashed border-ink/20 p-10 text-center">
          <p className="font-bold">No notices match your search.</p>
          <button type="button" onClick={() => { setQ(""); setCat("All"); }} className="mt-3 font-bold text-brand underline underline-offset-4">Clear search and filters</button>
        </div>
      )}
    </div>
  );
}
