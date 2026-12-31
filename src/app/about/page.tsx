import type { Metadata } from "next";
import { StorySplitSection } from "@/components/about/StorySplitSection";
import { MeetHostSection } from "@/components/about/MeetHostSection";
import { OrchardCollageSection } from "@/components/home/OrchardCollageSection";
import { PhotoStripSection } from "@/components/about/PhotoStripSection";
import { FinalInquiryBanner } from "@/components/home/FinalInquiryBanner";
import { ExplorePageShell } from "@/components/explore/ExploreMotion";

export const metadata: Metadata = {
  title: "About — Our Story & Hosts | Orchard Oasis Mukteshwar",
  description:
    "Meet the Bhatt family and discover the century-old stone house, orchards, and seasons of Orchard Oasis in Darima, Mukteshwar.",
};

export default function AboutPage() {
  return (
    <ExplorePageShell>
      <div className="bg-[#FAF7F2]">
        <StorySplitSection />
        <MeetHostSection />
        <OrchardCollageSection />
        <PhotoStripSection />
        <FinalInquiryBanner
          variant="wall"
          backgroundImage="/img/cta-brick-wall.webp"
          objectPositionClass="object-[78%_50%]"
          whatsAppMessage="Hi Orchard Oasis, I read about your home and family story and would love to plan a stay."
        />
      </div>
    </ExplorePageShell>
  );
}
