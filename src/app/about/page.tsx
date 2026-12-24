import { StorySplitSection } from "@/components/about/StorySplitSection";
import { MeetHostSection } from "@/components/about/MeetHostSection";
import { OrchardCollageSection } from "@/components/home/OrchardCollageSection";
import { OrchardSeasonsSection } from "@/components/about/OrchardSeasonsSection";
import { PhotoStripSection } from "@/components/about/PhotoStripSection";
import { ExplorePageShell } from "@/components/explore/ExploreMotion";

export default function AboutPage() {
  return (
    <ExplorePageShell>
      <div className="bg-[#FAF7F2]">
        <StorySplitSection />
        <MeetHostSection />
        <OrchardCollageSection />
        <OrchardSeasonsSection />
        <PhotoStripSection />
      </div>
    </ExplorePageShell>
  );
}
