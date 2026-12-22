import { StorySplitSection } from "@/components/about/StorySplitSection";
import { MeetHostSection } from "@/components/about/MeetHostSection";
import { OrchardCollageSection } from "@/components/home/OrchardCollageSection";
import { OrchardSeasonsSection } from "@/components/about/OrchardSeasonsSection";
import { PhotoStripSection } from "@/components/about/PhotoStripSection";

export default function AboutPage() {
  return (
    <>
      <StorySplitSection />
      <MeetHostSection />
      <OrchardCollageSection />
      <OrchardSeasonsSection />
      <PhotoStripSection />
    </>
  );
}

