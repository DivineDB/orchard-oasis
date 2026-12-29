import { HeroSection } from "@/components/home/HeroSection";
import { OrchardStorySequence } from "@/components/home/OrchardStorySequence";
import { StayPreviewSection } from "@/components/home/StayPreviewSection";
import { ExperiencesStripSection } from "@/components/home/ExperiencesStripSection";
import { GuestReviewsSection } from "@/components/home/GuestReviewsSection";
import { LocationTeaserSection } from "@/components/home/LocationTeaserSection";
import { FinalInquiryBanner } from "@/components/home/FinalInquiryBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OrchardStorySequence />
      <ExperiencesStripSection />
      <StayPreviewSection />
      <GuestReviewsSection />
      <LocationTeaserSection />
      <FinalInquiryBanner
        variant="wall"
        backgroundImage="/img/inquiry-cta-wall.webp"
        objectPositionClass="object-[72%_50%]"
        whatsAppMessage="Hi Orchard Oasis, I'd love to inquire about availability and rates for a stay in Mukteshwar."
      />
    </>
  );
}
