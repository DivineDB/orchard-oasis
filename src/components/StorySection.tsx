"use client";

import { ArrowUpRight } from "lucide-react";
import { BOOKING_URL } from "@/data/homestay";
import { Reveal, TiltCard, WordReveal } from "./MotionPrimitives";

export function StorySection() {
  return (
    <section id="our-story" className="sec bg-paper">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <Reveal>
          <TiltCard className="overflow-hidden rounded-3xl shadow-[0_30px_60px_-28px_rgba(60,30,10,0.5)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/lane.webp"
              alt="The lamp-lit garden lane at Orchard Oasis at dusk"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </TiltCard>
        </Reveal>

        <div>
          <p className="eyebrow text-terrad">Farm stay</p>
          <h2 className="mt-5 text-left text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-bark sm:text-4xl xl:text-5xl">
            <WordReveal
              className="!justify-start text-left"
              segments={[
                { text: "Orchard Oasis is being reimagined" },
                { text: "as a fresh mountain stay", className: "font-serif italic" },
                {
                  text: "— quiet rooms, open views, and hospitality shaped around nature.",
                },
              ]}
            />
          </h2>

          <p className="lead mt-8 max-w-xl text-lg text-bark/85 md:text-xl">
            A mountain home surrounded by apple, apricot, peach and walnut
            orchards with valley sunsets and warm hospitality. Simple mountain
            moments — walks, firelight, and slow days.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <Reveal className="h-full">
              <TiltCard className="h-full">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group block h-full rounded-2xl border border-bark/10 bg-card p-6 transition-colors hover:border-terra/50 hover:bg-white"
                >
                  <span className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-bark">
                      Book directly
                    </h3>
                    <ArrowUpRight className="h-5 w-5 flex-none text-terra transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    Best available rates · Direct host support · Flexible stay
                    planning
                  </p>
                </a>
              </TiltCard>
            </Reveal>

            <Reveal delay={0.12} className="h-full">
              <TiltCard className="h-full rounded-2xl bg-terra p-6">
                <h3 className="text-base font-bold text-[#FBF3E6]">
                  Guest favourite
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FBF3E6]/90">
                  4.6 ★ on Google Maps · 52 reviews
                </p>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

