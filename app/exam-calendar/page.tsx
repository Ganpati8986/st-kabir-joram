import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import CalendarTable from "@/components/CalendarTable";
import { examCalendar } from "@/lib/data";

export const metadata: Metadata = { title: "Exam Calendar", description: "Examination schedule for the academic session." };

export default function Page() {
  return (
    <>
      <PageBanner title="Exam Calendar" />
      <section className="section bg-sand">
        <div className="wrap max-w-5xl">
          <CalendarTable
            columns={[{ key: "exam", label: "Examination" }, { key: "classes", label: "Classes" }, { key: "dates", label: "When" }, { key: "notes", label: "Notes" }]}
            rows={examCalendar}
          />
          <p className="mt-6 text-sm text-ink/60">Detailed date sheets are posted on the Notice Board before each examination.</p>
        </div>
      </section>
    </>
  );
}
