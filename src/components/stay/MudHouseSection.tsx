"use client";

import {
  ArrowRight,
  Bath,
  Trees,
  UtensilsCrossed,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  EditorialImageReveal,
  HairlineRule,
  ParallaxImageFrame,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";
import { StayLightbox, type StayPhoto } from "@/components/stay/StayMotion";

const MUD_HOUSE_PHOTOS: StayPhoto[] = [
  {
    src: "/img/stay/mud-exterior.webp",
    alt: "The secluded red-roofed Mud House perched alone on a forested Mukteshwar hillside ridge",
    caption:
      "Set apart on its own forested ridge — far from the main house and passing voices.",
  },
  {
    src: "/img/stay/mud-bedroom.webp",
    alt: "Hand-plastered earthen mud house bedroom with arched white timber ceiling, wooden bed, desk, and sunlit window",
    caption:
      "Hand-plastered mud walls, arched timber ceiling, sunlit window, and a wooden writing desk.",
  },
  {
    src: "/img/stay/mud-kitchen.webp",
    alt: "Separate private kitchen inside the mud house with gas stove, mini fridge, shelves, and deep-set mountain window",
    caption:
      "A separate private kitchen inside the cottage — gas stove, mini fridge, and pantry shelf.",
  },
  {
    src: "/img/stay/mud-clouds.webp",
    alt: "Thick white sea of clouds drifting through the Kumaon valley right outside the mud house",
    caption:
      "Mornings that open straight onto a drifting sea of clouds across the valley.",
  },
  {
    src: "/img/stay/mud-sitout.webp",
    alt: "Private outdoor hilltop bench and seating overlooking mist-filled mountain ridges",
    caption:
      "Your own quiet outdoor perch overlooking the hills — just wind, birdsong, and valley mist.",
  },
];

const MUD_HIGHLIGHTS = [
  {
    icon: UtensilsCrossed,
    title: "Separate Private Kitchen",
    body: "Cook on your own clock with a dedicated gas stove, mini fridge, counter space, and basic essentials — completely separate from the main house.",
  },
  {
    icon: Bath,
    title: "Private Washroom",
    body: "A dedicated, unshared washroom exclusively for the Mud House, giving you complete autonomy from morning tea until nightfall.",
  },
  {
    icon: Trees,
    title: "True Peace, Far From People",
    body: "Tucked away down a quiet slope with its own outdoor sit-out and cloud-valley views — made for writers, solo retreats, and couples seeking real silence.",
  },
] as const;

/**
 * STAY SECTION 3: Dedicated Featured Mud House Sanctuary
 * Distinct warm recycled-paper texture, panoramic exterior hero,
 * 3-column architectural highlights (private kitchen, private washroom, true seclusion),
 * and curated editorial photo gallery with lightbox.
 */
export function MudHouseSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      id="mud-house"
      aria-labelledby="mud-house-heading"
      className="paper-texture-cream border-y border-wire-border/80 py-14 sm:py-20 lg:py-28"
    >
      <div className="wire-container space-y-10 sm:space-y-12 md:space-y-16">
        {/* Editorial Intro Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
            <RevealFade delay={0.04} y={10}>
              <p className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#6d675d]">
                Private Sanctuary &middot; Standalone Cottage
              </p>
            </RevealFade>
            <h2
              id="mud-house-heading"
              className="font-cormorant font-medium text-[2.45rem] sm:text-5xl lg:text-[3.75rem] leading-[1.04] tracking-[-0.02em] text-wire-ink"
            >
              <RevealLine delay={0.1}>The Mud House</RevealLine>
              <RevealLine
                delay={0.2}
                className="italic font-normal text-[#625b50]"
              >
                true peace, far from everyone else.
              </RevealLine>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4 lg:pb-1">
            <RevealFade delay={0.24} y={12}>
              <p className="font-editorial text-[15.5px] leading-[1.72] text-[#3f3a33]">
                Built with natural hand-plastered earth walls on its own quiet
                corner of the hillside, the Mud House is designed for someone
                who wants to disappear from the noise for a while. No shared
                corridors, no foot traffic — just your own kitchen, private
                washroom, and an uninterrupted ridge of trees and clouds.
              </p>
            </RevealFade>
          </div>
        </div>

        {/* Hero Panoramic Exterior */}
        <figure className="space-y-3">
          <ParallaxImageFrame
            delay={0.12}
            className="group relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/8.2] max-h-[560px] bg-[#dcd4c4] border border-wire-ink/15"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label="View The Mud House exterior fullscreen"
              className="relative block h-full w-full cursor-zoom-in text-left"
            >
              <Image
                src={MUD_HOUSE_PHOTOS[0].src}
                alt={MUD_HOUSE_PHOTOS[0].alt}
                fill
                quality={85}
                sizes="(max-width: 1440px) 100vw, 1360px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </button>
          </ParallaxImageFrame>
          <RevealFade delay={0.18} y={6}>
            <figcaption className="text-[11px] font-sans tracking-[0.08em] uppercase text-[#6d675d]">
              {MUD_HOUSE_PHOTOS[0].caption}
            </figcaption>
          </RevealFade>
        </figure>

        {/* 3-Column What It Provides Strip */}
        <div className="space-y-8">
          <HairlineRule className="bg-wire-ink/20" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {MUD_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealFade
                  key={item.title}
                  delay={0.08 + idx * 0.08}
                  y={16}
                  className="space-y-3 border-b border-wire-ink/15 pb-6 md:border-b-0 md:pb-0 last:border-b-0 last:pb-0"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-wire-ink/25 bg-[#faf8f5]/55 text-wire-ink">
                    <Icon className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                  </div>
                  <h3 className="font-cormorant font-medium text-[26px] leading-tight tracking-[-0.015em] text-wire-ink">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[14px] leading-[1.7] text-[#474139]">
                    {item.body}
                  </p>
                </RevealFade>
              );
            })}
          </div>
          <HairlineRule className="bg-wire-ink/20" />
        </div>

        {/* Curated Mud House Interior & View Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {/* Bedroom (wide) */}
          <figure className="md:col-span-7 space-y-2.5">
            <EditorialImageReveal
              delay={0.08}
              className="group relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#dcd4c4] border border-wire-ink/15"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(1)}
                aria-label="View Mud House bedroom fullscreen"
                className="relative block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={MUD_HOUSE_PHOTOS[1].src}
                  alt={MUD_HOUSE_PHOTOS[1].alt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>
            </EditorialImageReveal>
            <figcaption className="text-[12px] font-editorial text-[#4e473e]">
              Earthen bedroom with sunlit window &amp; writing desk
            </figcaption>
          </figure>

          {/* Private Kitchen */}
          <figure className="md:col-span-5 space-y-2.5">
            <EditorialImageReveal
              delay={0.16}
              className="group relative aspect-[4/3] md:aspect-[16/14] w-full bg-[#dcd4c4] border border-wire-ink/15"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(2)}
                aria-label="View Mud House private kitchen fullscreen"
                className="relative block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={MUD_HOUSE_PHOTOS[2].src}
                  alt={MUD_HOUSE_PHOTOS[2].alt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>
            </EditorialImageReveal>
            <figcaption className="text-[12px] font-editorial text-[#4e473e]">
              Separate private kitchen &mdash; stove, fridge &amp; pantry
            </figcaption>
          </figure>

          {/* Valley Clouds */}
          <figure className="md:col-span-6 space-y-2.5">
            <EditorialImageReveal
              delay={0.12}
              className="group relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#dcd4c4] border border-wire-ink/15"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(3)}
                aria-label="View cloud valley from the Mud House fullscreen"
                className="relative block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={MUD_HOUSE_PHOTOS[3].src}
                  alt={MUD_HOUSE_PHOTOS[3].alt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>
            </EditorialImageReveal>
            <figcaption className="text-[12px] font-editorial text-[#4e473e]">
              Morning cloud sea viewed straight from the roof edge
            </figcaption>
          </figure>

          {/* Outdoor Sit-out */}
          <figure className="md:col-span-6 space-y-2.5">
            <EditorialImageReveal
              delay={0.2}
              className="group relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#dcd4c4] border border-wire-ink/15"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(4)}
                aria-label="View private outdoor sit-out fullscreen"
                className="relative block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={MUD_HOUSE_PHOTOS[4].src}
                  alt={MUD_HOUSE_PHOTOS[4].alt}
                  fill
                  quality={85}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>
            </EditorialImageReveal>
            <figcaption className="text-[12px] font-editorial text-[#4e473e]">
              Private hillside bench above the valley mist
            </figcaption>
          </figure>
        </div>

        {/* Bottom Summary & CTA Bar */}
        <RevealFade delay={0.12} y={14}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-wire-ink/20 pt-8">
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#6d675d]">
                  Ideal For
                </p>
                <p className="font-editorial text-[15.5px] text-wire-ink">
                  Solo retreats, writers &amp; couples seeking solitude
                </p>
              </div>
              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#6d675d]">
                  Occupancy
                </p>
                <p className="font-editorial text-[15.5px] text-wire-ink">
                  Up to 2 Guests &middot; Self-contained cottage
                </p>
              </div>
            </div>

            <Link
              href="/inquire?room=mud-house"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 min-h-[48px] px-7 bg-wire-ink text-[#faf8f5] border border-wire-ink text-[10.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#312d28] hover:border-[#312d28] transition-colors duration-300 shrink-0"
            >
              <span>Inquire for The Mud House</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </RevealFade>
      </div>

      <StayLightbox
        photos={MUD_HOUSE_PHOTOS}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        title="The Mud House"
      />
    </section>
  );
}

