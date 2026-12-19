// "use client";

// import { motion } from "framer-motion";
// import { ease } from "@/lib/motion";

// /* Letter tiles in the colours of the school's printed name board. */
// const colors = ["#D32F2F", "#0D47A1", "#27AE60", "#8E44AD", "#16A085", "#C0392B", "#2980B9", "#D32F2F", "#27AE60", "#E67E22", "#8E44AD", "#16A085", "#C0392B", "#2980B9", "#D32F2F", "#0D47A1"];
// const sizes = {
//   xs: "h-[22px] w-[22px] rounded-[3px] text-[12px]",
//   sm: "h-7 w-7 rounded text-sm",
//   md: "h-8 w-8 rounded text-base",
// };

// export default function NameTiles({ size = "md", layout = "inline", animate = true, delay = 0 }: { size?: keyof typeof sizes; layout?: "inline" | "stack"; animate?: boolean; delay?: number }) {
//   const groups = layout === "inline" ? [["ST.", "KABIR", "SEMINARY"]] : [["ST.", "KABIR"], ["SEMINARY"]];
//   let n = 0;
//   return (
//     <div role="img" aria-label="St. Kabir Seminary" className="flex flex-col gap-[3px]">
//       {groups.map((words, li) => (
//         <span key={li} aria-hidden className="flex gap-3">
//           {words.map((w) => (
//             <span key={w} className="flex gap-[3px]">
//               {w.split("").map((ch) => {
//                 const i = n++;
//                 return (
//                   <motion.span
//                     key={i}
//                     initial={animate ? { opacity: 0, y: -10 } : false}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5, ease, delay: delay + i * 0.04 }}
//                     style={{ backgroundColor: colors[i % colors.length] }}
//                     className={`inline-flex items-center justify-center font-sans font-extrabold text-white ${sizes[size]}`}
//                   >
//                     {ch}
//                   </motion.span>
//                 );
//               })}
//             </span>
//           ))}
//         </span>
//       ))}
//     </div>
//   );
// }



"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ease } from "@/lib/motion";

/* Letter tiles in the colours of the school's printed name board. */
const colors = ["#D32F2F", "#0D47A1", "#27AE60", "#8E44AD", "#16A085", "#C0392B", "#2980B9", "#D32F2F", "#27AE60", "#E67E22", "#8E44AD", "#16A085", "#C0392B", "#2980B9", "#D32F2F", "#0D47A1"];
const sizes = {
  xs: "h-[22px] w-[22px] rounded-[3px] text-[12px]",
  sm: "h-7 w-7 rounded text-sm",
  md: "h-8 w-8 rounded text-base",
};

export default function NameTiles({
  size = "md",
  layout = "inline",
  animate = true,
  delay = 0,
  repeatEvery,
}: {
  size?: keyof typeof sizes;
  layout?: "inline" | "stack";
  animate?: boolean;
  delay?: number;
  /** Milliseconds after which the tiles play their entry animation again. */
  repeatEvery?: number;
}) {
  // Changing this number re-mounts the tiles, which replays the entry animation.
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!repeatEvery) return;
    const t = setInterval(() => setCycle((c) => c + 1), repeatEvery);
    return () => clearInterval(t);
  }, [repeatEvery]);

  const groups = layout === "inline" ? [["ST.", "KABIR", "SEMINARY"]] : [["ST.", "KABIR"], ["SEMINARY"]];
  let n = 0;
  return (
    <div key={cycle} role="img" aria-label="St. Kabir Seminary" className="flex flex-col gap-[3px]">
      {groups.map((words, li) => (
        <span key={li} aria-hidden className="flex gap-3">
          {words.map((w) => (
            <span key={w} className="flex gap-[3px]">
              {w.split("").map((ch) => {
                const i = n++;
                return (
                  <motion.span
                    key={i}
                    initial={animate ? { opacity: 0, y: -10 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease, delay: delay + i * 0.04 }}
                    style={{ backgroundColor: colors[i % colors.length] }}
                    className={`inline-flex items-center justify-center font-sans font-extrabold text-white ${sizes[size]}`}
                  >
                    {ch}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}