"use client";

import Image from "next/image";
import { useState } from "react";
import {
  HairlineRule,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";
import { StayLightbox, type StayPhoto } from "@/components/stay/StayMotion";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Orchard+Oasis,+144+Bhatt+Estate,+Darima,+Mukteshwar,+Uttarakhand";

const ROUTE_MAP_PHOTOS: StayPhoto[] = [
  {
    src: "/img/route-map.webp",
    alt: "Orchard Oasis Mukteshwar route and location map",
    caption:
      "Route to The Orchard Oasis, 144 Bhatt Estate, Darima, Mukteshwar.",
  },
];

/**
 * INQUIRE SECTION 2: Getting Here
 * Minimal hairline-separated editorial directions block with click-to-zoom map.
 */
export function GettingHereSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section id="getting-here" className="scroll-mt-20 py-12 sm:py-16 lg:py-20">
      <div className="wire-container">
        <div className="mx-auto max-w-[960px] space-y-12 sm:space-y-14">
          <HairlineRule />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="md:col-span-5 space-y-5">
              <h2 className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-wire-ink">
                <RevealLine delay={0.08}>
                  Getting{" "}
                  <em className="font-cormorant italic font-normal text-[1.22em] tracking-[-0.01em] text-[#6d675d]">
                    here
                  </em>
                </RevealLine>
              </h2>

              <dl className="space-y-4 font-editorial text-[14.5px] leading-[1.6] text-[#45433e]">
                <RevealFade delay={0.14} y={10}>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#8c8a84] mb-0.5">
                    By Road
                  </dt>
                  <dd>
                    Approx. 7–8 hours from Delhi via Haldwani and Bhowali along
                    mountain highways.
                  </dd>
                </RevealFade>

                <RevealFade delay={0.2} y={10}>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#8c8a84] mb-0.5">
                    By Train
                  </dt>
                  <dd>
                    Kathgodam station is the nearest railhead, roughly a 2.5
                    hour scenic drive uphill.
                  </dd>
                </RevealFade>

                <RevealFade delay={0.26} y={10}>
                  <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#8c8a84] mb-0.5">
                    By Air
                  </dt>
                  <dd>
                    Pantnagar Airport is around 3.5 hours away by road. Local
                    cabs can be arranged on request.
                  </dd>
                </RevealFade>
              </dl>

              <RevealFade delay={0.32} y={8}>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] pt-1 text-[11px] uppercase tracking-[0.16em] text-wire-ink underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  Open in Google Maps &rarr;
                </a>
              </RevealFade>
            </div>

            <div className="md:col-span-7 space-y-2.5">
              <div className="group relative aspect-[16/10] w-full bg-white border border-wire-border/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label="Zoom route and location map"
                  className="relative block h-full w-full cursor-zoom-in"
                >
                  <Image
                    src={ROUTE_MAP_PHOTOS[0].src}
                    alt={ROUTE_MAP_PHOTOS[0].alt}
                    fill
                    quality={85}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-contain p-1 transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                  />
                </button>
              </div>
              <p className="text-[11px] font-sans uppercase tracking-[0.12em] text-[#8c8a84]">
                Tap map to zoom fullscreen
              </p>
            </div>
          </div>
        </div>
      </div>

      <StayLightbox
        photos={ROUTE_MAP_PHOTOS}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        title="Getting Here"
      />
    </section>
  );
}
