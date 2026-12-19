import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import PhotoGallery from "@/components/PhotoGallery";
import { photos } from "@/lib/data";

export const metadata: Metadata = { title: "Images", description: "Pictures from our campus, classrooms and events." };

export default function Page() {
  return (
    <>
      <PageBanner title="Images" />
      <section className="section"><div className="wrap"><PhotoGallery items={photos} filters={false} /></div></section>
    </>
  );
}
