"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ease } from "@/lib/motion";

export default function PageBanner({ title, crumb }: { title: string; crumb?: string }) {
  return (
    <section className="relative bg-brand-deep py-14 text-white md:py-20">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm font-semibold text-white/70">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-accent">{crumb ?? title}</span>
        </nav>
        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.1 }} className="border-l-4 border-accent pl-5 font-display text-3xl font-bold leading-tight md:text-5xl">
          {title}
        </motion.h1>
      </div>
      <div aria-hidden className="absolute bottom-0 left-0 flex h-1.5 w-full">
        {["#D32F2F", "#0D47A1", "#27AE60", "#8E44AD", "#16A085", "#E67E22", "#2980B9"].map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}
      </div>
    </section>
  );
}
