"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  EDITORIAL_EASE,
  EditorialImageReveal,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";
import { StayLightbox, type StayPhoto } from "@/components/stay/StayMotion";

export interface RoomSpec {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  occupancy: string;
  bedSetup: string;
  wing: string;
  amenities: string[];
  photos: StayPhoto[];
}

interface RoomDetailBlockProps {
  room: RoomSpec;
  reversed?: boolean;
}

/**
 * STAY SECTION 2: Luxury Editorial Room Detail Block
 * Alternating layout with animated photo switcher, click-to-expand lightbox,
 * refined hairline specs, and pill inquiry CTA.
 */
export function RoomDetailBlock({
  room,
  reversed = false,
}: RoomDetailBlockProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activePhoto = room.photos[activeIndex] ?? room.photos[0];
  const hasMultiplePhotos = room.photos.length > 1;

  return (
    <article
      id={room.id}
      className="border-b border-wire-border/70 py-12 sm:py-16 lg:py-24 bg-wire-bg"
    >
      <div className="wire-container grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-start">
        {/* Gallery Column */}
        <div
          className={`lg:col-span-7 space-y-3.5 ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <EditorialImageReveal
            delay={0.08}
            className="group relative aspect-[4/3] w-full bg-wire-slot border border-wire-border/60"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(activeIndex)}
              aria-label={`View ${room.title} photo ${activeIndex + 1} fullscreen`}
              className="relative block h-full w-full cursor-zoom-in text-left"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.src}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle counter & expand cue */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#141311]/60 via-[#141311]/18 to-transparent p-3 sm:p-4 text-[#faf8f5]">
                <span className="font-editorial text-[12.5px] sm:text-[13.5px] leading-snug line-clamp-2">
                  {activePhoto.caption}
                </span>
                <span className="inline-flex items-center gap-1.5 shrink-0 text-[10px] font-mono uppercase tracking-[0.14em] bg-[#141311]/55 backdrop-blur-sm border border-[#faf8f5]/20 px-2.5 py-1 rounded-full">
                  {hasMultiplePhotos && (
                    <span>
                      {String(activeIndex + 1).padStart(2, "0")}/
                      {String(room.photos.length).padStart(2, "0")}
                    </span>
                  )}
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </button>
          </EditorialImageReveal>

          {hasMultiplePhotos && (
            <div
              className={`grid gap-2 sm:gap-3 ${
                room.photos.length === 2
                  ? "grid-cols-2"
                  : room.photos.length === 3
                    ? "grid-cols-3"
                    : "grid-cols-4"
              }`}
              role="tablist"
              aria-label={`${room.title} thumbnails`}
            >
              {room.photos.map((photo, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show photo ${idx + 1}: ${photo.caption}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative aspect-[4/3] min-h-[56px] overflow-hidden border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-wire-ink ring-1 ring-wire-ink ring-offset-1 ring-offset-wire-bg opacity-100"
                        : "border-wire-border/60 opacity-65 hover:opacity-95"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      quality={75}
                      sizes="180px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Details Column */}
        <div
          className={`lg:col-span-5 lg:pt-2 space-y-7 ${
            reversed ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
          }`}
        >
          <div className="space-y-2.5">
            <RevealFade delay={0.04} y={8}>
              <p className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#8c8a84]">
                Room {room.index} &middot; {room.wing}
              </p>
            </RevealFade>
            <h2 className="font-cormorant font-medium text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.015em] text-wire-ink">
              <RevealLine delay={0.1}>{room.title}</RevealLine>
            </h2>
            <RevealFade delay={0.16} y={8}>
              <p className="font-editorial italic text-[17px] text-[#6d675d]">
                {room.subtitle}
              </p>
            </RevealFade>
          </div>

          <RevealFade delay={0.2} y={12}>
            <p className="font-sans text-[14.5px] leading-[1.72] text-[#4e4941]">
              {room.description}
            </p>
          </RevealFade>

          <RevealFade delay={0.24} y={12}>
            <dl className="grid grid-cols-2 gap-4 sm:gap-6 border-y border-wire-border/80 py-4 sm:py-5">
              <div className="space-y-1">
                <dt className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#8c8a84]">
                  Occupancy
                </dt>
                <dd className="font-editorial text-[14.5px] sm:text-[15px] leading-snug text-wire-ink">
                  {room.occupancy}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#8c8a84]">
                  Bed Setup
                </dt>
                <dd className="font-editorial text-[14.5px] sm:text-[15px] leading-snug text-wire-ink">
                  {room.bedSetup}
                </dd>
              </div>
            </dl>
          </RevealFade>

          <RevealFade delay={0.28} y={12}>
            <div className="space-y-3">
              <p className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#8c8a84]">
                Key Comforts
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[13.5px] font-sans text-[#4a4843]">
                {room.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 rounded-full bg-[#8c8a84] shrink-0"
                    />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealFade>

          <RevealFade delay={0.34} y={10}>
            <div className="pt-2">
              <Link
                href={`/inquire?room=${encodeURIComponent(room.id)}`}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 min-h-[48px] px-7 bg-wire-ink text-[#faf8f5] border border-wire-ink text-[10.5px] uppercase tracking-[0.2em] font-medium hover:bg-[#312d28] hover:border-[#312d28] transition-colors duration-300"
              >
                <span>Inquire for this room</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </RevealFade>
        </div>
      </div>

      <StayLightbox
        photos={room.photos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        title={room.title}
      />
    </article>
  );
}
