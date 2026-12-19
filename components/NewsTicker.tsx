import Link from "next/link";
import { notices } from "@/lib/data";

export default function NewsTicker() {
  const items = notices.slice(0, 5);
  const loop = [...items, ...items];
  return (
    <div className="flex border-b border-ink/10 bg-white">
      <div className="relative z-10 flex shrink-0 items-center bg-danger px-4 text-sm font-extrabold text-white md:px-6">Latest news</div>
      <div className="relative flex-1 overflow-hidden py-3">
        <ul className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap hover:[animation-play-state:paused]">
          {loop.map((n, i) => (
            <li key={i} aria-hidden={i >= items.length} className="flex items-center gap-10">
              <Link href="/notice-board" tabIndex={i >= items.length ? -1 : 0} className="text-sm font-semibold hover:text-brand">{n.title}</Link>
              <span aria-hidden className="h-2 w-2 rotate-45 bg-accent" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
