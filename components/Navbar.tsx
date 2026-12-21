"use client";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { menu, school, type MenuItem } from "@/lib/data";
import { ease } from "@/lib/motion";
import NameTiles from "./NameTiles";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
      <path d="M2 4.5l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const svgProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/* Icon for each top-level menu item, matched by label */
const menuIcons: Record<string, ReactNode> = {
  Home: (
    <svg {...svgProps}>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
    </svg>
  ),
  "About Us": (
    <svg {...svgProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  ),
  "The School": (
    <svg {...svgProps}>
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-6h6v6" />
    </svg>
  ),
  "Notice Board": (
    <svg {...svgProps}>
      <path d="M18 8a6 6 0 10-12 0c0 7-3 8-3 8h18s-3-1-3-8" />
      <path d="M13.7 21a2 2 0 01-3.4 0" />
    </svg>
  ),
  Achievements: (
    <svg {...svgProps}>
      <path d="M8 21h8M12 17v4" />
      <path d="M7 4h10v5a5 5 0 01-10 0V4z" />
      <path d="M7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3" />
    </svg>
  ),
  Gallery: (
    <svg {...svgProps}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  ),
};

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);

  useEffect(() => { setOpen(null); setDrawer(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setDrawer(false); } };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [drawer]);

  const isActive = (m: MenuItem) =>
    m.href === "/" ? pathname === "/" : m.children ? m.children.some((c) => pathname === c.href.split("#")[0] && !c.href.includes("#")) : pathname === m.href;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>

      {/* Brand header: logo, name board, contact details */}
      <div className="z-50 border-b border-ink/10 bg-white max-lg:sticky max-lg:top-0 max-lg:shadow-sm">
        <div className="wrap flex items-center justify-between gap-6 py-3">
          <Link href="/" className="flex items-center gap-4" aria-label={`${school.name} home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={school.logo} alt="" className="h-12 w-12 object-contain lg:h-16 lg:w-16" />
            <span className="hidden lg:block"><NameTiles size="md" layout="inline" delay={0.2} repeatEvery={5000} /></span>
            <span className="lg:hidden"><NameTiles size="xs" layout="stack" delay={0.5} repeatEvery={5000} /></span>
          </Link>
          {/* <address className="hidden text-right text-sm not-italic leading-relaxed text-ink/80 xl:block">
            <p>{school.address}</p>
            <p className="mt-1 flex items-center justify-end gap-3 font-semibold">
              <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="hover:text-brand">{school.phone}</a>
              <span aria-hidden className="h-4 w-px bg-ink/30" />
              <a href={`mailto:${school.email}`} className="hover:text-brand">{school.email}</a>
            </p>
          </address> */}

          <address className="hidden text-right text-sm not-italic leading-relaxed text-ink/80 xl:block">
            <p className="flex items-center justify-end gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-accent">
                <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="2" />
              </svg>
              {school.address}
            </p>
            <p className="mt-1 flex items-center justify-end gap-3 font-semibold">
              <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-brand">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-accent">
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
                {school.phone}
              </a>
              <span aria-hidden className="h-4 w-px bg-ink/30" />
              <a href={`mailto:${school.email}`} className="flex items-center gap-1.5 hover:text-brand">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-accent">
                  <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                  <path d="M2 6l10 7 10-7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
                {school.email}
              </a>
            </p>
          </address>
          <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" className="grid h-11 w-11 place-items-center text-brand-deep lg:hidden">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden><path d="M3 7h20M3 13h20M3 19h20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>

      {/* Desktop menu bar: centred, sticks to top on scroll */}
      <nav aria-label="Main" className="sticky top-0 z-50 hidden border-b-[3px] border-accent bg-brand/95 shadow-lg backdrop-blur-md lg:block">
        <ul className="flex items-stretch justify-center">
          {menu.map((m) => {
            const active = isActive(m);
            const isOpen = open === m.label;
            const highlighted = active || isOpen;
            const base = "group relative flex h-12 items-center gap-1 rounded-md px-4 text-xs font-bold uppercase tracking-[0.08em] transition-all duration-300";
            const color = highlighted ? "text-accent" : "text-white/90 hover:text-white";
            const bg = highlighted ? "bg-white/10" : "hover:bg-white/5";
            const bar = (
              <span
                aria-hidden
                className={`absolute inset-x-3 -bottom-[3px] h-[3px] rounded-full bg-danger transition-transform duration-300 ${highlighted ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
              />
            );
            return (
              <li key={m.label} className="relative" onMouseEnter={() => m.children && setOpen(m.label)} onMouseLeave={() => setOpen(null)}>
                {m.children ? (
                  <button type="button" aria-expanded={isOpen} aria-haspopup="true" onClick={() => setOpen(isOpen ? null : m.label)} className={`${base} ${color} ${bg}`}>
                    {m.label}<Chevron open={isOpen} />{bar}
                  </button>
                ) : (
                  <Link href={m.href} aria-current={active ? "page" : undefined} className={`${base} ${color} ${bg}`}>
                    {m.label}{bar}
                  </Link>
                )}
                <AnimatePresence>
                  {m.children && isOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.25, ease }}
                      className="absolute left-0 top-full min-w-[220px] overflow-hidden rounded-b-md border-t-2 border-danger bg-brand shadow-2xl"
                    >
                      {m.children.map((c) => (
                        <li key={c.href} className="border-b border-white/10 last:border-b-0">
                          <Link href={c.href} className="block px-5 py-3 text-xs font-bold uppercase tracking-wide text-white/90 transition-colors hover:bg-white/10 hover:text-accent">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile drawer */}
         <AnimatePresence>
        {drawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-[60] bg-black/60 lg:hidden" />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.4, ease }}
              data-lenis-prevent
              className="fixed right-0 top-0 z-[70] flex h-dvh w-[86%] max-w-sm flex-col overflow-y-auto bg-brand text-white lg:hidden"
            >
              <div className="flex h-16 items-center justify-between px-5">
                <span className="font-display text-lg font-bold">{school.name}</span>
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden><path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                </button>
              </div>

              <ul className="border-t border-white/15">
                {menu.map((m) => (
                  <li key={m.label} className="border-b border-white/15">
                    {m.children ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={mobileOpen === m.label}
                          onClick={() => setMobileOpen(mobileOpen === m.label ? null : m.label)}
                          className={`flex w-full items-center justify-between px-5 py-4 text-sm font-extrabold uppercase tracking-[0.1em] ${isActive(m) ? "text-accent" : ""}`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="grid h-7 w-7 place-items-center rounded-md bg-white/10 text-accent">{menuIcons[m.label]}</span>
                            {m.label}
                          </span>
                          <Chevron open={mobileOpen === m.label} />
                        </button>
                        <AnimatePresence initial={false}>
                          {mobileOpen === m.label && (
                            <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.35, ease }} className="overflow-hidden bg-black/15">
                              {m.children.map((c) => (
                                <li key={c.href}>
                                  <Link href={c.href} className="block px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white/90">{c.label}</Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link href={m.href} className={`flex items-center gap-3 px-5 py-4 text-sm font-extrabold uppercase tracking-[0.1em] ${isActive(m) ? "text-accent" : ""}`}>
                        <span className="grid h-7 w-7 place-items-center rounded-md bg-white/10 text-accent">{menuIcons[m.label]}</span>
                        {m.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-auto space-y-3 border-t border-white/15 p-5 text-sm text-white/85">
                <div className="flex items-start gap-3 leading-relaxed">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white/10">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F4B400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                      <circle cx="12" cy="9.5" r="2.5" />
                    </svg>
                  </span>
                  <span className="pt-1">{school.address}</span>
                </div>

                <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="flex items-center gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white/10">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F4B400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                    </svg>
                  </span>
                  <span>{school.phone}</span>
                </a>

                <a href={`mailto:${school.email}`} className="flex items-center gap-3 break-all">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white/10">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F4B400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M2 6l10 7 10-7" />
                    </svg>
                  </span>
                  <span>{school.email}</span>
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}