// import Link from "next/link";
// import NameTiles from "./NameTiles";
// import { school } from "@/lib/data";

// /* Social links: apne asli page ke URL yahan daalein */
// const socials = [
//   {
//     name: "Instagram",
//     href: "https://www.instagram.com/YOUR_PAGE",
//     icon: (
//       <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
//         <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2.4" />
//         <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.4" />
//         <circle cx="17.5" cy="6.5" r="1.4" fill="currentColor" />
//       </svg>
//     ),
//   },
//   {
//     name: "Facebook",
//     href: "https://www.facebook.com/YOUR_PAGE",
//     icon: (
//       <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
//         <path d="M14 8h2.5V4.5H14c-2.5 0-4.5 2-4.5 4.5V11H7v3.5h2.5V21H13v-6.5h2.6l.4-3.5H13V9.2c0-.7.5-1.2 1-1.2z" />
//       </svg>
//     ),
//   },
//   {
//     name: "YouTube",
//     href: "https://www.youtube.com/YOUR_CHANNEL",
//     icon: (
//       <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
//         <rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" />
//         <path d="M10 9.5v5l4.5-2.5L10 9.5z" fill="#0B2A5B" />
//       </svg>
//     ),
//   },
// ];

// const quickLinks = [
//   { label: "About Us", href: "/about-us" },
//   { label: "The School", href: "/the-school" },
//   { label: "Notice Board", href: "/notice-board" },
// ];

// const headingClass = "mb-2 font-display text-sm font-bold uppercase tracking-wider text-white";

// export default function Footer() {
//   const year = new Date().getFullYear();

//   return (
//     <footer className="bg-brand-deep text-[13px] text-white/80">
//       <div aria-hidden className="h-0.5 w-full bg-gradient-to-r from-accent via-danger to-brand" />

//       <div className="wrap grid items-start gap-6 py-6 md:grid-cols-12 md:gap-6">
//         {/* Brand */}
//         <div className="md:col-span-4">
//           <div className="flex items-center gap-3">
//             <Link href="/" aria-label={school.name} className="shrink-0">
//               {/* eslint-disable-next-line @next/next/no-img-element */}
//               <img src={school.logo} alt="" className="h-9 w-9 rounded-full bg-white object-contain p-0.5" />
//             </Link>
//             <NameTiles size="xs" layout="stack" />
//           </div>
//           <p className="mt-3 text-xs leading-snug text-white/60">{school.address}</p>
//         </div>

//         {/* Quick links */}
//         <nav aria-label="Quick links" className="md:col-span-2">
//           <h3 className={headingClass}>Quick links</h3>
//           <ul className="space-y-1.5">
//             {quickLinks.map((l) => (
//               <li key={l.href}>
//                 <Link href={l.href} className="transition-colors hover:text-accent">
//                   {l.label}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </nav>

//         {/* Follow us */}
//         <div className="md:col-span-3">
//           <h3 className={headingClass}>Follow us</h3>
//           <ul className="space-y-1.5">
//             {socials.map((s) => (
//               <li key={s.name}>
//                 <a
//                   href={s.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
//                 >
//                   <span className="grid h-6 w-6 place-items-center rounded-full border border-white/15 text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
//                     {s.icon}
//                   </span>
//                   {s.name}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Contact */}
//         <div className="md:col-span-3">
//           <h3 className={headingClass}>Contact</h3>
//           <ul className="space-y-1.5">
//             <li>
//               <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-accent">
//                 {school.phone}
//               </a>
//             </li>
//             <li>
//               <a href={`mailto:${school.email}`} className="break-all transition-colors hover:text-accent">
//                 {school.email}
//               </a>
//             </li>
//             <li className="text-white/60">{school.hours}</li>
//           </ul>
//         </div>
//       </div>

//       {/* Bottom bar */}
//       <div className="border-t border-white/10">
//         <div className="wrap flex flex-col items-center justify-between gap-1 py-2.5 text-[11px] md:flex-row">
//           <p className="text-white/50">© {year} {school.name}. All rights reserved.</p>
//           <a
//             href="https://www.krinexiya.com"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-white/60 transition-colors hover:text-white"
//           >
//             Designed by <span className="font-extrabold text-accent hover:underline">Krinexiya</span> →
//           </a>
//         </div>
//       </div>
//     </footer>
//   );
// }


import Link from "next/link";
import NameTiles from "./NameTiles";
import { school } from "@/lib/data";

/* Social links: apne asli page ke URL yahan daalein */
const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/YOUR_PAGE",
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="17.5" cy="6.5" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/YOUR_PAGE",
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M14 8h2.5V4.5H14c-2.5 0-4.5 2-4.5 4.5V11H7v3.5h2.5V21H13v-6.5h2.6l.4-3.5H13V9.2c0-.7.5-1.2 1-1.2z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/YOUR_CHANNEL",
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" />
        <path d="M10 9.5v5l4.5-2.5L10 9.5z" fill="#0B2A5B" />
      </svg>
    ),
  },
];

/* Small line icons for the footer */
const icons = {
  chevron: (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  phone: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  ),
  mail: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M2 6l10 7 10-7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  ),
  clock: (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
};

const quickLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "The School", href: "/the-school" },
  { label: "Notice Board", href: "/notice-board" },
];

const headingClass = "mb-2 font-display text-sm font-bold uppercase tracking-wider text-white";
const iconBox = "grid h-5 w-5 shrink-0 place-items-center rounded bg-white/5 text-accent";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-deep text-[13px] text-white/80">
      <div aria-hidden className="h-0.5 w-full bg-gradient-to-r from-accent via-danger to-brand" />

      <div className="wrap grid items-start gap-6 py-6 md:grid-cols-12 md:gap-6">
        {/* Brand */}
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <Link href="/" aria-label={school.name} className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={school.logo} alt="" className="h-9 w-9 rounded-full bg-white object-contain p-0.5" />
            </Link>
            <NameTiles size="xs" layout="stack" />
          </div>
          <p className="mt-3 text-xs leading-snug text-white/60">{school.address}</p>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links" className="md:col-span-2">
          <h3 className={headingClass}>Quick links</h3>
          <ul className="space-y-1.5">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-2 transition-colors hover:text-accent">
                  <span className="text-accent transition-transform duration-300 group-hover:translate-x-0.5">{icons.chevron}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Follow us */}
        <div className="md:col-span-3">
          <h3 className={headingClass}>Follow us</h3>
          <ul className="space-y-1.5">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-white/15 text-white transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    {s.icon}
                  </span>
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h3 className={headingClass}>Contact</h3>
          <ul className="space-y-1.5">
            <li className="flex items-center gap-2">
              <span className={iconBox}>{icons.phone}</span>
              <a href={`tel:${school.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-accent">
                {school.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span className={iconBox}>{icons.mail}</span>
              <a href={`mailto:${school.email}`} className="break-all transition-colors hover:text-accent">
                {school.email}
              </a>
            </li>
            <li className="flex items-center gap-2 text-white/60">
              <span className={iconBox}>{icons.clock}</span>
              <span>{school.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col items-center justify-between gap-1 py-2.5 text-[11px] md:flex-row">
          <p className="text-white/50">© {year} {school.name}. All rights reserved.</p>
          <a
            href="https://www.krinexiya.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 transition-colors hover:text-white"
          >
            Designed by <span className="font-extrabold text-accent hover:underline">Krinexiya</span> →
          </a>
        </div>
      </div>
    </footer>
  );
}