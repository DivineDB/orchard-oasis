"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  ADDRESS,
  BOOKING_URL,
  EXPERIENCES,
  MAPS_URL,
  REVIEWS,
} from "@/data/homestay";
import { Reveal } from "./MotionPrimitives";

function BentoEyebrow({
  children,
  start = false,
}: {
  children: string;
  start?: boolean;
}) {
  return (
    <p
      className={`eyebrow relative flex items-center gap-2 text-primary/80 ${
        start ? "justify-start" : "justify-center"
      }`}
    >
      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
      {children}
      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
    </p>
  );
}

const cardBase =
  "relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-3xl p-6 md:p-7";

export function ExperiencesSection() {
  const featuredReview = REVIEWS[2];

  return (
    <section id="experiences" className="sec bg-cocoa text-primary">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary/80">On the land</p>
            <h2 className="h2 mt-4">
              Simple mountain{" "}
              <span className="font-serif italic">moments.</span>
            </h2>
            <p className="lead mt-5 text-primary/75">
              Walks, firelight, and slow days — a mountain home surrounded by
              apple, apricot, peach and walnut orchards with valley sunsets and
              warm hospitality.
            </p>
          </div>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost text-primary"
          >
            Book your stay
          </a>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5 lg:h-[640px] lg:grid-cols-3 lg:grid-rows-2">
          {/* Card 1: The experiences */}
          <Reveal className="h-full md:col-span-2 lg:col-span-1 lg:row-span-2">
            <div className={`${cardBase} min-h-[420px] justify-between bg-[#142230]`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/hero-night.webp"
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120b07]/95 via-[#120b07]/55 to-[#120b07]/30" />
              <BentoEyebrow>The experiences</BentoEyebrow>
              <div className="relative grid grid-cols-[auto_1fr] gap-x-5 gap-y-5 text-primary">
                {EXPERIENCES.map((item) => (
                  <div key={item.title} className="contents">
                    <span className="pt-1 text-xs font-bold uppercase tracking-[0.18em] text-primary/65">
                      {item.label}
                    </span>
                    <span className="text-base">
                      {item.title}
                      <span className="mt-0.5 block text-sm text-primary/75">
                        {item.text}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 2: Guest voice */}
          <Reveal delay={0.1} className="h-full">
            <div className={`${cardBase} justify-between bg-forest`}>
              <BentoEyebrow start>Guest voice</BentoEyebrow>
              <p className="mt-6 text-lg leading-relaxed text-primary">
                “{featuredReview.quote}”
              </p>
              <p className="mt-6 text-sm text-primary/75">
                <b className="font-bold text-primary">{featuredReview.name}</b>{" "}
                · Google Maps
              </p>
            </div>
          </Reveal>

          {/* Card 3: Find us */}
          <Reveal
            delay={0.15}
            className="h-full md:row-span-1 lg:col-start-3 lg:row-span-2"
          >
            <div className={`${cardBase} min-h-[340px] justify-between bg-cocoa2`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/valley.webp"
                alt="Valley view from Orchard Oasis"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[68%_50%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120b07]/90 via-[#120b07]/35 to-[#120b07]/25" />
              <BentoEyebrow>Find us</BentoEyebrow>
              <div className="relative">
                <p className="max-w-[90%] text-base leading-relaxed text-primary">
                  {ADDRESS}
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost mt-5 !h-11 text-primary"
                >
                  Open in Maps
                  <ArrowUpRight className="ml-2 h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Card 4: Rating */}
          <Reveal delay={0.2} className="h-full lg:col-start-2">
            <div
              className={`${cardBase} items-center justify-center bg-[#0f1c2b] text-center`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/snow.webp"
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-black/30" />
              <p className="relative text-6xl font-light tracking-tight drop-shadow-lg md:text-7xl">
                4.6
              </p>
              <div className="relative mt-3 flex gap-1 text-primary">
                {[0, 1, 2, 3, 4].map((star) => (
                  <svg
                    key={star}
                    viewBox="0 0 20 20"
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="m10 1.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" />
                  </svg>
                ))}
              </div>
              <p className="relative mt-4 text-sm text-primary/90">
                on Google Maps · 52 reviews
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

