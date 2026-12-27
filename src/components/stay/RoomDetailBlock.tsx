"use client";

import { motion, useInView } from "framer-motion";
import { Maximize2 } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import {
  EDITORIAL_EASE,
  EditorialImageReveal,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";
import { RoomWhatsAppWidget } from "@/components/stay/RoomWhatsAppWidget";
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
  isLast?: boolean;
}

/**
 * STAY SECTION 2: Luxury Editorial Room Detail Block
 * Alternating layout with animated photo switcher, click-to-expand lightbox,
 * refined hairline specs, and pill inquiry CTA.
 */
export function RoomDetailBlock({
  room,
  reversed = false,
  isLast = false,
}: RoomDetailBlockProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const articleRef = useRef<HTMLElement>(null);
  const shouldPreload = useInView(articleRef, {
    once: true,
    margin: "350px 0px",
  });

  const activePhoto = room.photos[activeIndex] ?? room.photos[0];
  const hasMultiplePhotos = room.photos.length > 1;

  return (
    <article
      ref={articleRef}
      id={room.id}
      className={`scroll-mt-20 py-18 sm:py-24 lg:py-32 bg-wire-bg ${
        isLast ? "" : "border-b border-wire-border/70"
      }`}
    >
      <div className="wire-container grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-14 lg:gap-20 items-start">
        {/* Mobile-Only Room Intro Above Photo */}
        <div className="lg:hidden order-1 space-y-3 pb-1">
          <p className="text-[10.5px] font-sans font-medium uppercase tracking-[0.2em] text-[#7e776c]">
            Room {room.index} &middot; {room.wing}
          </p>
          <h2 className="font-cormorant font-medium text-[2.25rem] leading-[1.05] tracking-[-0.015em] text-wire-ink">
            {room.title}
          </h2>
          <p className="font-editorial italic text-[16.5px] leading-snug text-[#6d675d]">
            {room.subtitle}
          </p>
          <p className="font-sans text-[14.5px] leading-[1.72] text-[#4e4941] pt-1">
            {room.description}
          </p>
        </div>

        {/* Gallery Column */}
        <div
          className={`lg:col-span-7 space-y-4 order-2 ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <EditorialImageReveal
            delay={0.08}
            className="group relative aspect-[4/3] w-full skeleton-parchment border border-wire-border/60"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(activeIndex)}
              aria-label={`View ${room.title} photo ${activeIndex + 1} fullscreen`}
              className="relative block h-full w-full cursor-zoom-in text-left"
            >
              {/* Active photo always renders; sibling photos preload when scrolled near */}
              {room.photos.map((photo, idx) => {
                const isActive = idx === activeIndex;
                const shouldRender =
                  isActive || shouldPreload || (room.index === "01" && idx < 2);
                if (!shouldRender) return null;
                return (
                  <motion.div
                    key={photo.src}
                    aria-hidden={!isActive}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.025,
                    }}
                    transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
                    className={`absolute inset-0 will-change-transform ${
                      isActive ? "z-10" : "z-0 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading={
                        (room.index === "01" && idx === 0) || shouldPreload
                          ? "eager"
                          : "lazy"
                      }
                      priority={room.index === "01" && idx === 0}
                      quality={82}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </motion.div>
                );
              })}

              {/* Quiet caption scrim + refined architectural gallery counter */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 bg-gradient-to-t from-[#141311]/55 via-[#141311]/12 to-transparent px-3.5 sm:px-4 pb-3 sm:pb-3.5 pt-10 text-[#faf8f5]">
                <span className="font-editorial text-[12.5px] sm:text-[13.5px] leading-snug line-clamp-2">
                  {activePhoto.caption}
                </span>
                <span className="inline-flex items-center gap-2 shrink-0 bg-[#faf8f5]/88 backdrop-blur-md text-[#1c1b19] border border-[#1c1b19]/12 px-2.5 py-1 text-[10px] font-sans tabular-nums font-medium tracking-[0.14em] transition-colors duration-300 group-hover:bg-[#faf8f5]">
                  {hasMultiplePhotos && (
                    <span>
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(room.photos.length).padStart(2, "0")}
                    </span>
                  )}
                  <Maximize2
                    className="h-3 w-3 stroke-[1.5] text-[#4a453e]"
                    aria-hidden="true"
                  />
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
                  <motion.button
                    key={photo.src}
                    type="button"
                    role="tab"
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.14 }}
                    aria-selected={isActive}
                    aria-label={`Show photo ${idx + 1}: ${photo.caption}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative aspect-[4/3] min-h-[56px] overflow-hidden skeleton-parchment border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-wire-ink/90 opacity-100"
                        : "border-wire-border/60 opacity-60 hover:opacity-95"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading={shouldPreload ? "eager" : "lazy"}
                      quality={75}
                      sizes="160px"
                      className="object-cover"
                    />
                    {isActive && (
                      <motion.span
                        layoutId={`thumb-indicator-${room.id}`}
                        aria-hidden="true"
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-wire-ink"
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
          )}
        </div>

        {/* Details Column */}
        <div
          className={`lg:col-span-5 lg:pt-3 space-y-8 lg:space-y-9 order-3 ${
            reversed ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
          }`}
        >
          {/* Desktop-Only Room Header & Description */}
          <div className="hidden lg:block space-y-2.5">
            <RevealFade delay={0.04} y={8}>
              <div className="flex items-center justify-between gap-4">
                <p className="text-[10.5px] font-sans font-medium uppercase tracking-[0.2em] text-[#7e776c]">
                  Room {room.index} &middot; {room.wing}
                </p>
                {hasMultiplePhotos && (
                  <p className="text-[10.5px] font-sans font-medium tabular-nums tracking-[0.16em] text-[#7e776c] shrink-0">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(room.photos.length).padStart(2, "0")}
                  </p>
                )}
              </div>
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

          <RevealFade delay={0.2} y={12} className="hidden lg:block">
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
            <RoomWhatsAppWidget
              idPrefix={room.id}
              roomLabel={`${room.title} (Room ${room.index})`}
              detailsLine={`Occupancy: ${room.occupancy} | Bed setup: ${room.bedSetup}`}
              maxGuests={room.id === "room-4" ? 4 : 3}
              ctaLabel={`Book Room ${Number(room.index)}`}
            />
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
