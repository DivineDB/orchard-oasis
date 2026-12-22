import { HeroSection } from "@/components/home/HeroSection";
import { IntroVibeSection } from "@/components/home/IntroVibeSection";
import { StayPreviewSection } from "@/components/home/StayPreviewSection";
import { ExperiencesStripSection } from "@/components/home/ExperiencesStripSection";
import { GuestReviewsSection } from "@/components/home/GuestReviewsSection";
import { LocationTeaserSection } from "@/components/home/LocationTeaserSection";
import { FinalInquiryBanner } from "@/components/home/FinalInquiryBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroVibeSection />
      <StayPreviewSection />
      <ExperiencesStripSection />
      <GuestReviewsSection />
      <LocationTeaserSection />
      <FinalInquiryBanner />
    </>
  );
}
