// import type { Metadata } from "next";
// import { notFound } from "next/navigation";
// import PageBanner from "@/components/PageBanner";
// import PrincipalDesk from "@/components/PrincipalDesk";
// import SectionTitle from "@/components/SectionTitle";
// import { Reveal } from "@/components/fx";
// import { contentPages } from "@/lib/data";

// export const dynamicParams = false;
// export function generateStaticParams() {
//   return Object.keys(contentPages).map((slug) => ({ slug }));
// }
// export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
//   const p = contentPages[params.slug];
//   return p ? { title: p.title, description: p.description } : {};
// }

// const colors = ["#0B4DA2", "#16A085", "#8E44AD", "#E67E22", "#27AE60", "#C62828"];

// export default function ContentPage({ params }: { params: { slug: string } }) {
//   const p = contentPages[params.slug];
//   if (!p) notFound();
//   return (
//     <>
//       <PageBanner title={p.title} />
//       <section className="py-14 md:py-20">
//         <div className="wrap">
//           <Reveal className="max-w-3xl border-l-4 border-accent pl-6 font-display text-xl font-bold leading-relaxed text-brand-deep md:text-2xl">{p.intro}</Reveal>
//         </div>
//       </section>

//       {params.slug === "about-us" && <PrincipalDesk />}

//       <section className="py-4 md:py-8">
//         <div className="wrap">
//           {p.sections.map((s) => (
//             <div key={s.heading} className="grid gap-6 border-t border-ink/15 py-10 md:grid-cols-12">
//               <h2 className="font-display text-2xl font-bold text-brand-deep md:col-span-4 md:text-3xl">{s.heading}</h2>
//               <div className="space-y-4 text-lg leading-[1.8] text-ink/80 md:col-span-7 md:col-start-6">
//                 {s.body.map((t, i) => <p key={i}>{t}</p>)}
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {p.items && (
//         <section className="mt-8 bg-sand py-16 md:py-24">
//           <div className="wrap">
//             <SectionTitle title={p.itemsHeading ?? "Highlights"} />
//             {p.itemsStyle === "grid" ? (
//               <div className="mt-10 grid gap-5 md:grid-cols-2">
//                 {p.items.map((it, i) => (
//                   <Reveal key={it.title} delay={(i % 2) * 0.08}>
//                     <div style={{ borderTopColor: colors[i % colors.length] }} className="h-full rounded-md border border-ink/10 border-t-4 bg-white p-7 shadow-sm">
//                       <h3 className="font-display text-xl font-bold text-brand-deep">{it.title}</h3>
//                       <p className="mt-2 text-ink/75">{it.text}</p>
//                     </div>
//                   </Reveal>
//                 ))}
//               </div>
//             ) : (
//               <ul className="mt-10 space-y-4">
//                 {it(p.items, colors)}
//               </ul>
//             )}
//           </div>
//         </section>
//       )}
//     </>
//   );
// }

// function it(items: { title: string; text: string }[], colors: string[]) {
//   return items.map((x, i) => (
//     <Reveal key={x.title}>
//       <li style={{ borderLeftColor: colors[i % colors.length] }} className="grid gap-2 rounded-md border border-ink/10 border-l-[6px] bg-white p-6 shadow-sm md:grid-cols-[1fr_1.6fr] md:gap-10">
//         <h3 className="font-display text-xl font-bold text-brand-deep">{x.title}</h3>
//         <p className="text-ink/75">{x.text}</p>
//       </li>
//     </Reveal>
//   ));
// }



import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import PrincipalDesk from "@/components/PrincipalDesk";
import SectionTitle from "@/components/SectionTitle";
import { Reveal } from "@/components/fx";
import { contentPages } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(contentPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = contentPages[slug];
  return p ? { title: p.title, description: p.description } : {};
}

const colors = ["#0B4DA2", "#16A085", "#8E44AD", "#E67E22", "#27AE60", "#C62828"];

export default async function ContentPage({ params }: Props) {
  const { slug } = await params;
  const p = contentPages[slug];
  if (!p) notFound();

  return (
    <>
      <PageBanner title={p.title} />
      <section className="py-14 md:py-20">
        <div className="wrap">
          <Reveal className="max-w-3xl border-l-4 border-accent pl-6 font-display text-xl font-bold leading-relaxed text-brand-deep md:text-2xl">
            {p.intro}
          </Reveal>
        </div>
      </section>

      {slug === "about-us" && <PrincipalDesk />}

      <section className="py-4 md:py-8">
        <div className="wrap">
          {p.sections.map((s) => (
            <div key={s.heading} className="grid gap-6 border-t border-ink/15 py-10 md:grid-cols-12">
              <h2 className="font-display text-2xl font-bold text-brand-deep md:col-span-4 md:text-3xl">{s.heading}</h2>
              <div className="space-y-4 text-lg leading-[1.8] text-ink/80 md:col-span-7 md:col-start-6">
                {s.body.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {p.items && (
        <section className="mt-8 bg-sand py-16 md:py-24">
          <div className="wrap">
            <SectionTitle title={p.itemsHeading ?? "Highlights"} />
            {p.itemsStyle === "grid" ? (
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {p.items.map((item, i) => (
                  <Reveal key={item.title} delay={(i % 2) * 0.08}>
                    <div
                      style={{ borderTopColor: colors[i % colors.length] }}
                      className="h-full rounded-md border border-ink/10 border-t-4 bg-white p-7 shadow-sm"
                    >
                      <h3 className="font-display text-xl font-bold text-brand-deep">{item.title}</h3>
                      <p className="mt-2 text-ink/75">{item.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : (
              <ul className="mt-10 space-y-4">
                {p.items.map((item, i) => (
                  <Reveal key={item.title}>
                    <li
                      style={{ borderLeftColor: colors[i % colors.length] }}
                      className="grid gap-2 rounded-md border border-ink/10 border-l-[6px] bg-white p-6 shadow-sm md:grid-cols-[1fr_1.6fr] md:gap-10"
                    >
                      <h3 className="font-display text-xl font-bold text-brand-deep">{item.title}</h3>
                      <p className="text-ink/75">{item.text}</p>
                    </li>
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}
    </>
  );
}