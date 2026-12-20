"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { BOOKING_URL, HIGHLIGHTS, NAV_LINKS } from "@/data/homestay";
import { EASE_OUT_EXPO } from "./MotionPrimitives";

export function Hero() {
  const [isNight, setIsNight] = useState(true);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  return (
    <section id="top" className="h-screen min-h-[600px] w-full p-4 md:p-6">
      <div
        className="relative h-full w-full overflow-hidden rounded-2xl md:rounded-[2rem] bg-[#0b1426]"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const rect = e.currentTarget.getBoundingClientRect();
          setPointer({
            x: ((e.clientX - rect.left) / rect.width - 0.5) * -18,
            y: ((e.clientY - rect.top) / rect.height - 0.5) * -12,
          });
        }}
        onPointerLeave={() => setPointer({ x: 0, y: 0 })}
      >
        {/* Background day/night photography */}
        <div
          className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `translate3d(${pointer.x}px, ${pointer.y}px, 0) scale(1.06)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/hero-day.webp"
            alt="Orchard Oasis on its terraced hillside in morning light"
            className="absolute inset-0 h-full w-full object-cover object-[50%_38%]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/hero-night.webp"
            alt="The cottage verandah lit up at night"
            fetchPriority="high"
            className={`absolute inset-0 h-full w-full object-cover object-[50%_62%] transition-opacity duration-700 ${
              isNight ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* Atmospheric gradients & grain */}
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-[#120b07]/90" />
        <div className="pointer-events-none absolute inset-0 hidden lg:block bg-gradient-to-r from-black/35 via-transparent to-transparent" />

        {/* Floating top navigation pill */}
        <nav
          aria-label="Primary"
          className="absolute top-0 left-1/2 z-10 max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-b-2xl bg-[#1E1712]/95 px-5 py-3 backdrop-blur-md md:rounded-b-3xl md:px-10 md:py-4"
        >
          <ul className="flex items-center gap-3.5 whitespace-nowrap text-[11px] min-[420px]:text-xs sm:gap-7 sm:text-sm md:gap-10 md:text-[15px] lg:gap-12">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-primary/80 transition-colors duration-200 hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hero content */}
        <div className="absolute right-0 bottom-0 left-0 z-10 px-4 pb-5 sm:px-6 sm:pb-7 md:px-10 md:pb-10">
          <div className="grid grid-cols-12 items-end gap-4 md:gap-6">
            <div className="col-span-12 lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT_EXPO }}
                className="eyebrow mb-4 text-primary [text-shadow:0_1px_14px_rgba(0,0,0,0.7)] md:mb-6"
              >
                Cottage &amp; Orchard Retreat · Mukteshwar
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease: EASE_OUT_EXPO }}
                className="flex flex-col font-medium leading-[0.86] tracking-[-0.06em] text-primary text-[18vw] sm:text-[16vw] md:text-[13vw] lg:text-[11.5vw] xl:text-[10.5vw]"
              >
                <span>Orchard</span>
                <span>Oasis</span>
              </motion.h1>
            </div>

            <div className="col-span-12 flex flex-col items-start gap-4 md:gap-5 lg:col-span-4 lg:pb-[1vw] lg:pl-4">
              <motion.ul
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap gap-2"
              >
                {HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="inline-flex h-8 items-center rounded-full border border-primary/30 bg-black/35 px-4 text-xs font-medium text-primary backdrop-blur-sm"
                  >
                    {item}
                  </li>
                ))}
              </motion.ul>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: EASE_OUT_EXPO }}
                className="max-w-md text-sm leading-snug text-primary [text-shadow:0_1px_12px_rgba(0,0,0,0.65)] md:text-base"
              >
                A mountain home surrounded by apple, apricot, peach and walnut
                orchards with valley sunsets and warm hospitality.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.65, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center gap-3"
              >
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  Book now
                  <span className="btn-dot">
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </span>
                </a>

                <div
                  role="group"
                  aria-label="Time of day"
                  className="grid h-12 w-[210px] grid-cols-2 overflow-hidden rounded-full border border-white/20 bg-black/35 p-1 backdrop-blur-md"
                >
                  <button
                    type="button"
                    aria-pressed={isNight}
                    onClick={() => setIsNight(true)}
                    className={`flex items-center justify-center gap-1.5 rounded-full text-xs font-bold transition-all ${
                      isNight
                        ? "bg-primary text-cocoa shadow-sm"
                        : "text-primary/80 hover:text-primary"
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    Night
                  </button>
                  <button
                    type="button"
                    aria-pressed={!isNight}
                    onClick={() => setIsNight(false)}
                    className={`flex items-center justify-center gap-1.5 rounded-full text-xs font-bold transition-all ${
                      !isNight
                        ? "bg-primary text-cocoa shadow-sm"
                        : "text-primary/80 hover:text-primary"
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                    Morning
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

