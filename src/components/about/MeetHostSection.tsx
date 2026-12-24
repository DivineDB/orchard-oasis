"use client";

import Image from "next/image";
import { motion, MotionConfig, useInView } from "framer-motion";
import { useRef } from "react";
import {
  EDITORIAL_EASE,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

/**
 * Meet the Family Section
 * Centered editorial magazine layout on #FAF7F2 with delicate botanical accents,
 * smooth scroll choreography, and first-person copy from the Bhatt family.
 */
export function MeetHostSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, {
    once: true,
    margin: "0px 0px -10% 0px",
  });

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="meet-the-family"
        aria-labelledby="meet-family-heading"
        className="relative w-full bg-[#FAF7F2] pt-20 pb-14 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 px-6 overflow-x-clip"
      >
        {/* Subtle left botanical accent (desktop) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, x: -14 }}
          animate={inView ? { opacity: 0.85, x: 0 } : { opacity: 0, x: -14 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EDITORIAL_EASE }}
          className="hidden lg:flex flex-col items-center gap-5 pointer-events-none select-none absolute left-10 xl:left-16 top-1/2 -translate-y-1/2"
        >
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.0, delay: 0.35, ease: EDITORIAL_EASE }}
            className="h-14 w-px bg-[#d4d0c7] origin-bottom"
          />
          <motion.img
            src="/img/footer-sprites/flying-olive.png"
            alt=""
            className="w-9 h-auto opacity-75"
            draggable={false}
            animate={{ y: [0, -6, 0], rotate: [-12, -5, -12] }}
            transition={{
              duration: 7.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.0, delay: 0.45, ease: EDITORIAL_EASE }}
            className="h-14 w-px bg-[#d4d0c7] origin-top"
          />
        </motion.div>

        {/* Subtle right botanical accent (desktop) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, x: 14 }}
          animate={inView ? { opacity: 0.85, x: 0 } : { opacity: 0, x: 14 }}
          transition={{ duration: 1.2, delay: 0.35, ease: EDITORIAL_EASE }}
          className="hidden lg:flex flex-col items-center gap-5 pointer-events-none select-none absolute right-10 xl:right-16 top-1/2 -translate-y-1/2"
        >
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.0, delay: 0.4, ease: EDITORIAL_EASE }}
            className="h-14 w-px bg-[#d4d0c7] origin-bottom"
          />
          <motion.img
            src="/img/footer-sprites/flying-ivy.png"
            alt=""
            className="w-9 h-auto opacity-75"
            draggable={false}
            animate={{ y: [0, 6, 0], rotate: [12, 5, 12] }}
            transition={{
              duration: 8.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.0, delay: 0.5, ease: EDITORIAL_EASE }}
            className="h-14 w-px bg-[#d4d0c7] origin-top"
          />
        </motion.div>

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          {/* 1. Eyebrow & Headline */}
          <RevealFade delay={0.04} y={10}>
            <p className="text-[10.5px] uppercase tracking-[0.24em] text-[#8c8a84] mb-4">
              Our Hosts
            </p>
          </RevealFade>
          <h2
            id="meet-family-heading"
            className="font-cormorant font-normal text-[#2B2824] text-[38px] sm:text-[48px] md:text-[56px] leading-[1.02] tracking-[-0.015em]"
          >
            <RevealLine delay={0.1}>Meet the</RevealLine>
            <RevealLine delay={0.2} className="italic text-[#6d675d]">
              Bhatt family
            </RevealLine>
          </h2>

          {/* 2. Organic Pebble-Shaped Center Image (sharp subject, blurred & darkened background) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={
              inView
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.94, y: 18 }
            }
            transition={{ duration: 1.15, delay: 0.22, ease: EDITORIAL_EASE }}
            className="relative mx-auto mt-10 mb-9 sm:mt-12 sm:mb-10 w-60 h-52 sm:w-72 sm:h-56 md:w-80 md:h-64 overflow-hidden bg-[#2b2622] will-change-transform"
            style={{
              borderRadius: "52% 48% 46% 54% / 58% 55% 45% 42%",
            }}
          >
            {/* Blurred & darkened background layer */}
            <Image
              src="/img/family.jpeg"
              alt=""
              aria-hidden="true"
              fill
              quality={90}
              sizes="(max-width: 640px) 240px, (max-width: 768px) 288px, 320px"
              className="object-cover object-[50%_36%] scale-[1.30] [filter:blur(7px)_brightness(0.68)_contrast(1.06)_saturate(0.62)_sepia(0.14)]"
            />

            {/* Crisp foreground couple masked cleanly over the blurred backdrop */}
            <Image
              src="/img/family.jpeg"
              alt="The Bhatt family at Orchard Oasis Mukteshwar"
              fill
              quality={100}
              sizes="(max-width: 640px) 240px, (max-width: 768px) 288px, 320px"
              className="object-cover object-[50%_36%] scale-[1.24] [filter:contrast(1.03)_saturate(0.84)_sepia(0.08)_brightness(1.04)]"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 72% at 50% 56%, black 48%, transparent 94%)",
                maskImage:
                  "radial-gradient(ellipse 68% 72% at 50% 56%, black 48%, transparent 94%)",
              }}
            />

            {/* Subtle dark warm vignette for depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 48%, rgba(28,24,20,0) 48%, rgba(28,24,20,0.34) 100%)",
              }}
            />
          </motion.div>

          {/* 3. Centered Drawing Divider & First-Person Family Bio */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              inView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
            }
            transition={{ duration: 0.9, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mx-auto mb-7 h-px w-10 bg-[#d4d0c7] origin-center"
          />
          <RevealFade delay={0.48} y={14}>
            <p className="max-w-[44ch] mx-auto font-sans font-normal text-[13.5px] sm:text-[14.5px] text-[#4e4941] leading-[1.82] tracking-[0.012em] text-balance">
              Our family has cared for this house for generations. We keep the
              doors open with quiet hospitality, fresh Kumaoni meals from our
              kitchen, and the unhurried warmth of a true mountain home.
            </p>
          </RevealFade>
        </div>
      </section>
    </MotionConfig>
  );
}
