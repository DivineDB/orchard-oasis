"use client";

import { ArrowRight } from "lucide-react";
import { BOOKING_URL } from "@/data/homestay";
import { Reveal } from "./MotionPrimitives";

export function WorkRetreatSection() {
  return (
    <section
      id="retreat"
      className="relative overflow-hidden bg-gradient-to-b from-cocoa to-[#2a1c12] pb-44 pt-4 md:pb-56"
    >
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow text-primary/80">Work retreat</p>
          <h2 className="h2 mt-4 text-primary">
            Trade the office{" "}
            <span className="font-serif italic">for the orchard.</span>
          </h2>
          <p className="lead mt-6 max-w-md text-primary/75">
            Free Wi-Fi, mountain views and slow days. Bring the laptop and work
            from the cottage, peacefully.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="btn mt-9"
          >
            Plan a work retreat
            <span className="btn-dot">
              <ArrowRight className="h-4 w-4 text-primary" />
            </span>
          </a>
        </div>

        <Reveal>
          <div className="liquid-glass rounded-3xl p-2 md:p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#1a130f]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/porch.webp"
                alt="Sunny cottage porch overlooking the valley"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <p className="absolute right-5 bottom-4 text-[11px] uppercase tracking-[0.2em] text-white/75">
                Cottage verandah
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Grass hillside silhouette transitioning to paper section */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/grass.svg"
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full select-none object-cover object-top sm:h-32 lg:h-40"
      />
    </section>
  );
}

