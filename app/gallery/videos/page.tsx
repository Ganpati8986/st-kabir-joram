import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import VideoGrid from "@/components/VideoGrid";

export const metadata: Metadata = { title: "Video Gallery", description: "Watch school events, tours and student stories." };

export default function Page() {
  return (
    <>
      <PageBanner title="Video Gallery" crumb="Videos" />
      <section className="section"><div className="wrap"><VideoGrid /></div></section>
    </>
  );
}
