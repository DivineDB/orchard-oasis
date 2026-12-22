import { StorySplitSection } from "@/components/about/StorySplitSection";
import { MeetHostSection } from "@/components/about/MeetHostSection";
import { OrchardSeasonsSection } from "@/components/about/OrchardSeasonsSection";
import { PhotoStripSection } from "@/components/about/PhotoStripSection";

export default function AboutPage() {
  return (
    <>
      <StorySplitSection />
      <MeetHostSection />
      <OrchardSeasonsSection />
      <PhotoStripSection />
    </>
  );
}

