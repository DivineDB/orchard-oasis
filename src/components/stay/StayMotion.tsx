"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type MouseEvent, type TouchEvent } from "react";
import { EDITORIAL_EASE } from "@/components/explore/ExploreMotion";

export interface StayPhoto {
  src: string;
  alt: string;
  caption: string;
}

/**
 * Smooth Lenis-aware anchor navigation for Stay page sections.
 */
export function StaySectionNav() {
  const handleJump = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;

    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(target, {
        offset: -68,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Stay sections"
      className="flex items-center gap-x-3.5 sm:gap-x-5 text-[10.5px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.14em] text-[#6d6a63] overflow-x-auto max-w-full"
    >
      {[
        { id: "main-house", label: "Main House" },
        { id: "mud-house", label: "The Mud House" },
        { id: "essentials", label: "Essentials" },
      ].map((item, idx) => (
        <span key={item.id} className="inline-flex items-center gap-x-3.5 sm:gap-x-5">
          {idx > 0 && (
            <span className="text-wire-border shrink-0" aria-hidden="true">
              /
            </span>
          )}
          <a
            href={`#${item.id}`}
            onClick={(e) => handleJump(e, item.id)}
            className="group relative inline-flex items-center min-h-[44px] sm:min-h-0 whitespace-nowrap pb-0.5 hover:text-wire-ink active:scale-[0.97] transition-all duration-200 cursor-pointer"
          >
            <span>{item.label}</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-2 sm:bottom-0 h-px origin-left scale-x-0 bg-wire-ink transition-transform duration-300 ease-out group-hover:scale-x-100"
            />
          </a>
        </span>
      ))}
    </nav>
  );
}

const ROOM_JUMPS = [
  { id: "room-1", label: "01" },
  { id: "room-2", label: "02" },
  { id: "room-3", label: "03" },
  { id: "room-4", label: "04" },
  { id: "mud-house", label: "Mud House" },
] as const;

/**
 * Quiet minimal room index jump bar so visitors can leap straight to any room or The Mud House.
 */
export function RoomQuickJump() {
  const handleJump = (e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;

    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(target, {
        offset: -72,
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="border-b border-wire-border/60 bg-wire-bg/95 backdrop-blur-sm">
      <div className="wire-container flex items-center justify-between gap-4 py-3 overflow-x-auto">
        <span className="hidden sm:inline text-[10px] font-sans uppercase tracking-[0.2em] text-[#8c8a84] shrink-0">
          Jump to space
        </span>
        <nav
          aria-label="Jump to room"
          className="flex items-center gap-2 sm:gap-2.5"
        >
          {ROOM_JUMPS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleJump(e, item.id)}
              className="inline-flex items-center justify-center min-h-[34px] px-3 text-[10.5px] font-sans tabular-nums uppercase tracking-[0.16em] text-[#5e584e] border border-wire-border/80 bg-[#faf8f5] hover:border-wire-ink hover:text-wire-ink active:scale-[0.96] transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

interface StayLightboxProps {
  photos: StayPhoto[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
  title: string;
}

/**
 * Quiet editorial fullscreen photo viewer with keyboard navigation.
 */
export function StayLightbox({
  photos,
  index,
  onClose,
  onChangeIndex,
  title,
}: StayLightboxProps) {
  const isOpen = index !== null && photos[index] !== undefined;
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || index === null || photos.length <= 1) {
      touchStartX.current = null;
      return;
    }
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) {
      onChangeIndex((index + 1) % photos.length);
    } else {
      onChangeIndex((index - 1 + photos.length) % photos.length);
    }
  };

  useEffect(() => {
    if (!isOpen || index === null) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (photos.length > 1) {
        if (e.key === "ArrowRight") onChangeIndex((index + 1) % photos.length);
        if (e.key === "ArrowLeft")
          onChangeIndex((index - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, index, photos.length, onClose, onChangeIndex]);

  const currentPhoto = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141311]/94 backdrop-blur-sm overscroll-contain touch-none p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8"
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between text-[#f5f1ea]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-0.5">
              <p className="font-cormorant text-xl sm:text-2xl tracking-[-0.01em]">
                {title}
              </p>
              <p className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#b9b2a7]">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(photos.length).padStart(2, "0")}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo viewer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#f5f1ea]/25 text-[#f5f1ea] hover:bg-[#f5f1ea]/10 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main Image (supports horizontal touch swipe) */}
          <div
            className="relative flex-1 my-4 sm:my-6 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {photos.length > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  onChangeIndex((index - 1 + photos.length) % photos.length)
                }
                className="hidden sm:inline-flex absolute left-2 z-10 h-11 w-11 items-center justify-center rounded-full bg-[#141311]/60 border border-[#f5f1ea]/20 text-[#f5f1ea] hover:bg-[#141311]/85 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhoto.src}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="relative w-full h-full max-w-5xl max-h-[70vh] sm:max-h-[74vh]"
              >
                <Image
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  fill
                  quality={88}
                  sizes="95vw"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {photos.length > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onChangeIndex((index + 1) % photos.length)}
                className="hidden sm:inline-flex absolute right-2 z-10 h-11 w-11 items-center justify-center rounded-full bg-[#141311]/60 border border-[#f5f1ea]/20 text-[#f5f1ea] hover:bg-[#141311]/85 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Caption + Mobile Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="space-y-4 max-w-2xl w-full mx-auto"
          >
            <p className="text-center font-editorial text-[13.5px] sm:text-[14px] leading-relaxed text-[#e6dfd3]">
              {currentPhoto.caption}
            </p>
            {photos.length > 1 && (
              <div className="flex sm:hidden items-center justify-center gap-6">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    onChangeIndex((index - 1 + photos.length) % photos.length)
                  }
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#f5f1ea]/25 text-[#f5f1ea] active:bg-[#f5f1ea]/15"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-[11px] font-mono tracking-[0.16em] text-[#b9b2a7]">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => onChangeIndex((index + 1) % photos.length)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#f5f1ea]/25 text-[#f5f1ea] active:bg-[#f5f1ea]/15"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

