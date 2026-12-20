import { school } from "@/lib/data";
import Photo from "./Photo";
import SectionTitle from "./SectionTitle";
import { Reveal } from "./fx";

export default function PrincipalDesk() {
  const p = school.principal;
  return (
    <section id="principals-desk" className="scroll-mt-20 bg-sand py-16 md:py-24">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-14">
        <Reveal className="md:col-span-4">
          <div className="relative">
            <div aria-hidden className="absolute -bottom-3 -right-3 h-full w-full rounded-md border-2 border-accent" />
            <Photo src={p.photo} alt={`${p.name}, ${p.role}`} ratio="4/5" className="relative" />
          </div>
          {/* <div className="mt-8 border-l-4 border-accent pl-4">
            <p className="font-display text-xl font-bold text-brand-deep">{p.name}</p>
            <p className="text-ink/70">{p.role}</p>
          </div> */}
           {/* <div className="mt-8 border-l-4 border-accent pl-4"> */}
        </Reveal>
        <div className="md:col-span-8">
          <SectionTitle title="Principal's Desk" />
          <div className="mt-8 space-y-5 text-lg leading-[1.8] text-ink/85">
            {p.message.map((t, i) => <Reveal key={i}><p>{t}</p></Reveal>)}
          </div>
          <p className="mt-8 font-display text-lg font-bold text-brand-deep">
            {p.name}
            <span className="block font-sans text-base font-normal text-ink/60">{p.role}, {school.name}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
