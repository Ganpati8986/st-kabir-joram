// // "use client";

// // import Link from "next/link";
// // import { AnimatePresence, motion } from "framer-motion";
// // import { useCallback, useEffect, useState } from "react";
// // import { slides } from "@/lib/data";
// // import { ease } from "@/lib/motion";
// // import Photo from "./Photo";

// // const DELAY = 6500;

// // export default function HeroCarousel() {
// //   const [i, setI] = useState(0);
// //   const [paused, setPaused] = useState(false);
// //   const [reduced, setReduced] = useState(false);
// //   const go = useCallback((d: number) => setI((p) => (p + d + slides.length) % slides.length), []);

// //   useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
// //   useEffect(() => {
// //     if (paused || reduced) return;
// //     const t = setTimeout(() => go(1), DELAY);
// //     return () => clearTimeout(t);
// //   }, [i, paused, reduced, go]);

// //   const s = slides[i];
// //   return (
// //     <section
// //       aria-roledescription="carousel" aria-label="School highlights"
// //       className="relative h-[66svh] min-h-[440px] overflow-hidden bg-brand-deep md:h-[600px]"
// //       onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
// //       onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
// //     >
// //       <AnimatePresence initial={false}>
// //         <motion.div
// //           key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}
// //           className="absolute inset-0"
// //           initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease }}
// //           drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.12}
// //           onDragEnd={(_, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}
// //         >
// //           <motion.div className="absolute inset-0" initial={{ scale: 1.07 }} animate={{ scale: 1 }} transition={{ duration: 8, ease }}>
// //             {s.image ? (
// //               // eslint-disable-next-line @next/next/no-img-element
// //               <img src={s.image} alt="" className="h-full w-full object-cover" />
// //             ) : (
// //               <Photo alt={s.title} rounded="rounded-none" className="h-full w-full" />
// //             )}
// //           </motion.div>
// //           <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand-deep/90 via-brand-deep/50 to-transparent" />
// //           <div className="wrap absolute inset-x-0 bottom-0 pb-24 md:pb-28">
// //             <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.3 }} className="max-w-xl">
// //               <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-5xl">{s.title}</h2>
// //               <p className="mt-4 text-lg text-white/90">{s.text}</p>
// //               <Link href={s.href} className="mt-7 inline-block rounded-md bg-accent px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-white">Read more</Link>
// //             </motion.div>
// //           </div>
// //         </motion.div>
// //       </AnimatePresence>

// //       {[-1, 1].map((d) => (
// //         <button key={d} type="button" onClick={() => go(d)} aria-label={d < 0 ? "Previous slide" : "Next slide"}
// //           className={`absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-md bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-accent hover:text-ink md:grid ${d < 0 ? "left-4 lg:left-6" : "right-4 lg:right-6"}`}>
// //           <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden><path d={d < 0 ? "M11 3L5 9l6 6" : "M7 3l6 6-6 6"} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
// //         </button>
// //       ))}
// //       <div className="wrap absolute inset-x-0 bottom-7 z-10 flex gap-2">
// //         {slides.map((sl, n) => (
// //           <button key={sl.title} type="button" onClick={() => setI(n)} aria-label={`Go to slide ${n + 1}`} aria-current={n === i}
// //             className={`h-1.5 rounded transition-all duration-500 ${n === i ? "w-12 bg-accent" : "w-6 bg-white/50 hover:bg-white"}`} />
// //         ))}
// //       </div>
// //     </section>
// //   );
// // }


// "use client";

// import Link from "next/link";
// import { AnimatePresence, motion } from "framer-motion";
// import { useEffect, useState } from "react";
// import { notices, slides } from "@/lib/data";
// import { dayMonth, fmtDate } from "@/lib/utils";
// import { ease } from "@/lib/motion";
// import Photo from "./Photo";

// /* ===== SETTINGS: yahan se change karein ===== */
// const DELAY = 2000; // slide kitne milliseconds mein badle (2000 = 2 second)
// // Height: mobile par pehla, desktop (md) par dusra. Jitni kam, utna neeche ka marquee upar dikhega.
// const HERO_HEIGHT = "h-[380px] md:h-[460px] lg:h-[520px]";
// const SHOW_NOTICE_CARD = true; // false karein to notice card band ho jayega
// /* ============================================ */

// /* Each slide gets a different entry animation (cycled by index). */
// const transitions = [
//   { initial: { clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)" }, animate: { clipPath: "polygon(50% -60%, 160% 50%, 50% 160%, -60% 50%)" } },
//   { initial: { x: "-100%" }, animate: { x: "0%" } },
//   { initial: { clipPath: "circle(0% at 50% 50%)" }, animate: { clipPath: "circle(150% at 50% 50%)" } },
//   { initial: { clipPath: "inset(0% 0% 100% 0%)" }, animate: { clipPath: "inset(0% 0% 0% 0%)" } },
//   { initial: { opacity: 0, scale: 1.25 }, animate: { opacity: 1, scale: 1 } },
// ];

// const latest = [...notices].sort((a, b) => b.date.localeCompare(a.date))[0];

// export default function HeroCarousel() {
//   const [i, setI] = useState(0);
//   const [step, setStep] = useState(0);
//   const [paused, setPaused] = useState(false);
//   const [reduced, setReduced] = useState(false);

//   useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
//   useEffect(() => {
//     if (paused || reduced) return;
//     const t = setTimeout(() => {
//       setI((p) => (p + 1) % slides.length);
//       setStep((s) => s + 1);
//     }, DELAY);
//     return () => clearTimeout(t);
//   }, [i, paused, reduced]);

//   const s = slides[i];
//   const tr = transitions[i % transitions.length];
//   const d = dayMonth(latest.date);

//   return (
//     <section
//       aria-roledescription="carousel" aria-label="School highlights"
//       className={`relative w-full overflow-hidden bg-black ${HERO_HEIGHT}`}
//       onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
//       onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
//     >
//       <AnimatePresence initial={false}>
//         <motion.div
//           key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}
//           className="absolute inset-0 overflow-hidden"
//           style={{ zIndex: step }}
//           initial={tr.initial}
//           animate={tr.animate}
//           exit={{ opacity: 1, transition: { duration: 1.2 } }}
//           transition={{ duration: 1.4, ease }}
//         >
//           {s.image ? (
//             // eslint-disable-next-line @next/next/no-img-element
//             <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
//           ) : (
//             <Photo alt={s.title} rounded="rounded-none" className="absolute inset-0 h-full w-full" />
//           )}

//           <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

//           <div className="wrap absolute inset-x-0 bottom-0 pb-12 md:pb-16">
//             <motion.div key={`t-${i}`} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.6 }} className="max-w-xl">
//               <h2 className="font-display text-2xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">{s.title}</h2>
//               <p className="mt-3 text-base text-white/90 md:text-lg">{s.text}</p>
//               <Link href={s.href} className="mt-5 inline-block rounded-md bg-accent px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-white">Read more</Link>
//             </motion.div>
//           </div>
//         </motion.div>
//       </AnimatePresence>

//       {SHOW_NOTICE_CARD && latest && (
//         <Link
//           href="/notice-board"
//           className="absolute bottom-6 right-6 z-30 hidden w-80 rounded-xl bg-white/95 p-5 text-ink shadow-2xl backdrop-blur transition-transform duration-300 hover:-translate-y-1 md:block"
//         >
//           <div className="flex items-center gap-3">
//             <div className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-brand-deep text-center leading-none text-white">
//               <span>
//                 <span className="block font-display text-xl font-bold">{d.day}</span>
//                 <span className="mt-0.5 block text-[10px] font-bold uppercase">{d.month}</span>
//               </span>
//             </div>
//             <div className="min-w-0">
//               <p className="text-xs font-extrabold uppercase tracking-wider text-danger">Latest notice</p>
//               <time dateTime={latest.date} className="text-xs text-ink/55">{fmtDate(latest.date)}</time>
//             </div>
//           </div>
//           <p className="mt-3 line-clamp-2 font-display text-base font-bold leading-snug text-brand-deep">{latest.title}</p>
//           <span className="mt-2 inline-block text-sm font-bold text-brand">Read more →</span>
//         </Link>
//       )}
//     </section>
//   );
// }


"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { slides } from "@/lib/data";
import Photo from "./Photo";

/* ===== SETTINGS ===== */
const DELAY = 2000;      // slide kitne milliseconds par badle (2000 = 2 second)
const TRANSITION = 1.8;  // animation kitne second mein chale (bada = dheema)
const EASE = "easeInOut" as const;
/* ==================== */

/* Each slide gets a different entry animation (cycled by index). */
const transitions = [
  { initial: { clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)" }, animate: { clipPath: "polygon(50% -60%, 160% 50%, 50% 160%, -60% 50%)" } },
  { initial: { x: "-100%" }, animate: { x: "0%" } },
  { initial: { clipPath: "circle(0% at 50% 50%)" }, animate: { clipPath: "circle(150% at 50% 50%)" } },
  { initial: { clipPath: "inset(0% 0% 100% 0%)" }, animate: { clipPath: "inset(0% 0% 0% 0%)" } },
  { initial: { opacity: 0, scale: 1.25 }, animate: { opacity: 1, scale: 1 } },
];

function SlideImage({ index }: { index: number }) {
  const s = slides[index];
  return s.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={s.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
  ) : (
    <Photo alt={s.title} rounded="rounded-none" className="absolute inset-0 h-full w-full" />
  );
}

export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  const goTo = useCallback(
    (next: number) => {
      if (next === i) return;
      setPrev(i);
      setI(next);
      setStep((s) => s + 1);
    },
    [i],
  );

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => goTo((i + 1) % slides.length), DELAY);
    return () => clearTimeout(t);
  }, [i, paused, reduced, goTo]);

  const s = slides[i];
  const tr = transitions[i % transitions.length];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="School highlights"
      className="relative h-[380px] w-full overflow-hidden bg-black md:h-[460px] lg:h-[520px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Background: previous slide stays visible underneath the animation */}
      {prev !== null && (
        <div className="absolute inset-0">
          <SlideImage index={prev} />
        </div>
      )}

      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${slides.length}`}
          className="absolute inset-0 overflow-hidden"
          style={{ zIndex: step }}
          initial={tr.initial}
          animate={tr.animate}
          exit={{ opacity: 1, transition: { duration: 0 } }}
          transition={{ duration: TRANSITION, ease: EASE }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 4, ease: EASE }}
          >
            <SlideImage index={i} />
          </motion.div>

          <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

          <div className="wrap absolute inset-x-0 bottom-0 pb-12 md:pb-16">
            <motion.div
              key={`t-${i}`}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
              className="max-w-xl"
            >
              <h2 className="font-display text-2xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">{s.title}</h2>
              <p className="mt-3 text-base text-white/90 md:text-lg">{s.text}</p>
              <Link href={s.href} className="mt-5 inline-block rounded-md bg-accent px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-white">
                Read more
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
