import HeroCarousel from "@/components/HeroCarousel";
import NewsTicker from "@/components/NewsTicker";
import { Contact, GalleryPreview, Levels, Stats, Welcome } from "@/components/home/Sections";
import FeatureCarousel from "@/components/home/FeatureCarousel";
import LeadershipSection from "@/components/home/LeadershipSection";
import { Facilities, Testimonials } from "@/components/home/Interactive";
import { school } from "@/lib/data";

export default function Home() {
  return (
    <>
      <h1 className="sr-only">{school.name}, {school.city}</h1>
      <HeroCarousel />
      <NewsTicker />
      <Welcome />
      <Stats />
      <FeatureCarousel />
      <LeadershipSection />
      <Levels />
      <Facilities />
      <GalleryPreview />
      <Testimonials />
      <Contact />
    </>
  );
}