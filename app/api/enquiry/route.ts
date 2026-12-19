import { NextResponse } from "next/server";
import { validateEnquiry, type Enquiry } from "@/lib/validate";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as (Partial<Enquiry> & { website?: string }) | null;
  if (!body) return NextResponse.json({ ok: false }, { status: 400 });
  if (body.website) return NextResponse.json({ ok: true }); // honeypot hit: pretend success
  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 400 });

  // TODO: deliver the enquiry (email via Resend/Nodemailer, database, or a webhook to your ERP).
  console.log("New admission enquiry:", body);
  return NextResponse.json({ ok: true });
}
