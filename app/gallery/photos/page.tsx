import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import PhotoGallery from "@/components/PhotoGallery";
import { photos } from "@/lib/data";

export const metadata: Metadata = { title: "Photo Gallery", description: "Photos from campus life, events, sports and classrooms." };

export default function Page() {
  return (
    <>
      <PageBanner title="Photo Gallery" crumb="Photos" />
      <section className="section"><div className="wrap"><PhotoGallery items={photos} /></div></section>
    </>
  );
}
