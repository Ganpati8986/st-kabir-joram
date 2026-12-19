import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import AdmissionForm from "@/components/AdmissionForm";
import { Reveal } from "@/components/fx";
import { FAQ } from "@/components/home/Interactive";
import { admissionDocs, admissionSteps } from "@/lib/data";

export const metadata: Metadata = { title: "Apply for Admission", description: "How to apply, documents required and the admission enquiry form." };

export default function Page() {
  return (
    <>
      <PageBanner title="Apply for Admission" />
      <section className="section bg-sand">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-brand-deep md:text-3xl">How it works</h2>
            <ol className="mt-8 space-y-6">
              {admissionSteps.map((s, i) => (
                <Reveal key={s.title}>
                  <li className="flex gap-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-accent font-extrabold">{i + 1}</span>
                    <div><h3 className="font-display text-lg font-bold text-brand-deep">{s.title}</h3><p className="text-ink/75">{s.text}</p></div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <h2 className="mt-14 font-display text-2xl font-bold text-brand-deep md:text-3xl">Documents required</h2>
            <ul className="mt-6 space-y-3">
              {admissionDocs.map((d) => (
                <li key={d} className="flex gap-3 border-l-4 border-danger pl-4 text-lg">{d}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6"><div className="lg:sticky lg:top-24"><AdmissionForm /></div></div>
        </div>
      </section>
      <FAQ />
    </>
  );
}
