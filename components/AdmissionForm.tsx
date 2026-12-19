"use client";

import { useState } from "react";
import { validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/validate";

const classes = ["Nursery", "LKG", "UKG", "Class I", "Class II", "Class III", "Class IV", "Class V", "Class VI", "Class VII", "Class VIII", "Class IX"];
const empty: Enquiry = { studentName: "", classApplying: "", parentName: "", phone: "", email: "", message: "" };

export default function AdmissionForm() {
  const [v, setV] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [hp, setHp] = useState("");

  const set = (k: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV({ ...v, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };
  const blur = (k: keyof Enquiry) => () => setErrors({ ...errors, [k]: validateEnquiry(v)[k] });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateEnquiry(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, website: hp }) });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setV(empty);
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-lg bg-brand p-8 text-white md:p-10">
        <h2 className="font-display text-3xl font-bold">Enquiry received</h2>
        <p className="mt-3 text-lg text-white/90">Thank you. Our office will call you within two working days.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-bold underline underline-offset-4">Send another enquiry</button>
      </div>
    );
  }

  const Err = ({ k }: { k: keyof Enquiry }) => (errors[k] ? <p id={`e-${k}`} className="mt-1.5 text-sm font-semibold text-danger">{errors[k]}</p> : null);
  const a = (k: keyof Enquiry) => ({ id: `f-${k}`, value: v[k], onChange: set(k), onBlur: blur(k), "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-lg bg-white p-6 shadow-lg md:p-10">
      <h2 className="font-display text-3xl font-extrabold">Admission enquiry</h2>
      <div>
        <label htmlFor="f-studentName" className="mb-1.5 block text-sm font-bold">Student's full name</label>
        <input {...a("studentName")} autoComplete="off" className="field" />
        <Err k="studentName" />
      </div>
      <div>
        <label htmlFor="f-classApplying" className="mb-1.5 block text-sm font-bold">Class applying for</label>
        <select {...a("classApplying")} className="field">
          <option value="">Select a class</option>
          {classes.map((c) => <option key={c}>{c}</option>)}
        </select>
        <Err k="classApplying" />
      </div>
      <div>
        <label htmlFor="f-parentName" className="mb-1.5 block text-sm font-bold">Parent or guardian's name</label>
        <input {...a("parentName")} autoComplete="name" className="field" />
        <Err k="parentName" />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="f-phone" className="mb-1.5 block text-sm font-bold">Mobile number</label>
          <input {...a("phone")} type="tel" inputMode="tel" autoComplete="tel" className="field" />
          <Err k="phone" />
        </div>
        <div>
          <label htmlFor="f-email" className="mb-1.5 block text-sm font-bold">Email (optional)</label>
          <input {...a("email")} type="email" autoComplete="email" className="field" />
          <Err k="email" />
        </div>
      </div>
      <div>
        <label htmlFor="f-message" className="mb-1.5 block text-sm font-bold">Message (optional)</label>
        <textarea {...a("message")} rows={4} className="field" />
        <Err k="message" />
      </div>
      {/* honeypot: hidden from people, filled by bots */}
      <div aria-hidden className="absolute -left-[9999px]"><label>Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label></div>
      {status === "error" && <p role="alert" className="font-semibold text-danger">We couldn't send your enquiry. Check your connection and try again, or call the school office.</p>}
      <button type="submit" disabled={status === "sending"} className="w-full rounded-md bg-brand-deep py-4 text-sm font-extrabold tracking-wide text-white transition-colors hover:bg-brand disabled:opacity-60">
        {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>
    </form>
  );
}
