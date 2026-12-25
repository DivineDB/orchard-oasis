"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, type MouseEvent } from "react";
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
      className="flex items-center gap-x-3.5 sm:gap-x-5 text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.11em] sm:tracking-[0.12em] text-[#6d6a63] overflow-x-auto max-w-full"
    >
      <a
        href="#main-house"
        onClick={(e) => handleJump(e, "main-house")}
        className="inline-flex items-center min-h-[44px] sm:min-h-0 whitespace-nowrap border-b border-transparent hover:border-wire-ink hover:text-wire-ink transition-colors pb-0.5 cursor-pointer"
      >
        Main House
      </a>
      <span className="text-wire-border shrink-0" aria-hidden="true">
        /
      </span>
      <a
        href="#mud-house"
        onClick={(e) => handleJump(e, "mud-house")}
        className="inline-flex items-center min-h-[44px] sm:min-h-0 whitespace-nowrap border-b border-transparent hover:border-wire-ink hover:text-wire-ink transition-colors pb-0.5 cursor-pointer"
      >
        The Mud House
      </a>
      <span className="text-wire-border shrink-0" aria-hidden="true">
        /
      </span>
      <a
        href="#essentials"
        onClick={(e) => handleJump(e, "essentials")}
        className="inline-flex items-center min-h-[44px] sm:min-h-0 whitespace-nowrap border-b border-transparent hover:border-wire-ink hover:text-wire-ink transition-colors pb-0.5 cursor-pointer"
      >
        Essentials
      </a>
    </nav>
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

          {/* Main Image */}
          <div
            className="relative flex-1 my-4 sm:my-6 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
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

