import { marquee } from "@/lib/data";

/* Scrolling announcement strip used at the top of the footer. Pauses on hover. */
export default function AnnouncementBar() {
  const items = [...marquee, ...marquee];
  return (
    <div role="region" aria-label="Announcements" className="group overflow-hidden border-b border-white/10 bg-accent text-ink">
      <div className="flex items-stretch">
        <div className="relative z-10 flex shrink-0 items-center gap-2.5 bg-ink px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-accent md:px-8">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Announcements
        </div>
        <div className="flex-1 overflow-hidden py-3.5">
          <ul className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap group-hover:[animation-play-state:paused]">
            {items.map((t, i) => (
              <li key={i} aria-hidden={i >= marquee.length} className="flex items-center gap-12 text-sm font-bold">
                {t}
                <span aria-hidden className="h-2 w-2 rotate-45 bg-danger" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
