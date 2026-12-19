import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import CalendarTable from "@/components/CalendarTable";
import { academicCalendar } from "@/lib/data";

export const metadata: Metadata = { title: "Academic Calendar", description: "Month-by-month events, holidays and examinations for the session." };

export default function Page() {
  return (
    <>
      <PageBanner title="Academic Calendar" />
      <section className="section bg-sand">
        <div className="wrap max-w-5xl">
          <CalendarTable columns={[{ key: "month", label: "Month" }, { key: "event", label: "Events" }]} rows={academicCalendar} />
          <p className="mt-6 text-sm text-ink/60">Dates may change. Check the Notice Board for the latest circulars.</p>
        </div>
      </section>
    </>
  );
}
