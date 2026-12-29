import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  EditorialImageReveal,
  HairlineRule,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

const CANDID_PHOTOS = [
  {
    src: "/img/about-peaches.webp",
    alt: "Fresh peaches ripening on orchard branches surrounded by green ferns",
    caption: "Summer harvest",
  },
  {
    src: "/img/about-herbs.webp",
    alt: "Hand holding a white ceramic bowl with fresh sage, mint, and rosemary picked from the Orchard Oasis garden",
    caption: "Garden herbs",
  },
  {
    src: "/img/about-kitchen.jpg",
    alt: "Home cooked Kumaoni thali prepared fresh in the Orchard Oasis kitchen",
    caption: "From our kitchen",
  },
  {
    src: "/img/about-clouds.jpg",
    alt: "Golden dusk light drifting across a sea of clouds over the pine hills",
    caption: "Evening clouds",
  },
] as const;

/**
 * ABOUT SECTION 4: Photo Strip
 * Minimal 4-image candid gallery closing the About page with a quiet inquiry link.
 */
export function PhotoStripSection() {
  return (
    <section
      aria-labelledby="photo-strip-heading"
      className="bg-[#FAF7F2] py-12 sm:py-16 md:py-24"
    >
      <div className="wire-container space-y-10 md:space-y-12">
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              id="photo-strip-heading"
              className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-[#2B2824]"
            >
              <RevealLine delay={0.08}>
                Around{" "}
                <em className="font-cormorant italic font-normal text-[1.22em] tracking-[-0.01em] text-[#6d675d]">
                  Orchard Oasis
                </em>
              </RevealLine>
            </h2>

            <RevealFade delay={0.18} y={10}>
              <Link
                href="/inquire"
                className="group inline-flex items-center gap-2.5 min-h-[44px] border-b border-wire-ink/70 pb-0.5 text-[11px] uppercase tracking-[0.16em] text-wire-ink hover:opacity-70 transition-opacity"
              >
                <span>Plan your stay</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </RevealFade>
          </div>
          <HairlineRule delay={0.14} />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CANDID_PHOTOS.map((photo, idx) => (
            <figure key={photo.src} className="space-y-2.5">
              <EditorialImageReveal
                delay={idx * 0.1}
                className="aspect-[4/3] w-full bg-[#efeae1] border border-wire-border/60"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  quality={82}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </EditorialImageReveal>
              <RevealFade delay={0.12 + idx * 0.1} y={8}>
                <figcaption className="text-[10.5px] font-sans tracking-[0.12em] uppercase text-[#8c8a84]">
                  {photo.caption}
                </figcaption>
              </RevealFade>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
