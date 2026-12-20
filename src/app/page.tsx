import {
  ArrivalSection,
  CtaBanner,
  Footer,
} from "@/components/ArrivalAndFooter";
import { ExperiencesSection } from "@/components/ExperiencesSection";
import { GallerySection } from "@/components/GallerySection";
import { GuestNotesSection } from "@/components/GuestNotesSection";
import { Hero } from "@/components/Hero";
import { RoomsSection } from "@/components/RoomsSection";
import { StayEstimator } from "@/components/StayEstimator";
import { StorySection } from "@/components/StorySection";
import { WorkRetreatSection } from "@/components/WorkRetreatSection";

export default function Home() {
  return (
    <main className="bg-cocoa">
      <Hero />
      <StorySection />
      <RoomsSection />
      <ExperiencesSection />
      <WorkRetreatSection />
      <GallerySection />
      <StayEstimator />
      <GuestNotesSection />
      <ArrivalSection />
      <CtaBanner />
      <Footer />
    </main>
  );
}
