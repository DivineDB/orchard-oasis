"use client";

import { Star } from "lucide-react";
import { REVIEWS } from "@/data/homestay";
import { Reveal, TiltCard, WordReveal } from "./MotionPrimitives";

export function GuestNotesSection() {
  return (
    <section id="guest-notes" className="bg-paper pb-20 md:pb-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-terrad">Guest journal</p>
            <h2 className="h2 mt-4 text-bark">
              <WordReveal
                className="!justify-start"
                segments={[
                  { text: "Guest" },
                  { text: "notes", className: "font-serif italic" },
                ]}
              />
            </h2>
          </div>
          <p className="text-base text-ink">
            <span className="font-bold text-bark">4.6 ★</span> · 52 Google
            reviews
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
          {REVIEWS.map((review, idx) => (
            <Reveal key={review.name} delay={idx * 0.12} className="h-full">
              <TiltCard className="flex h-full flex-col justify-between rounded-3xl border border-bark/10 bg-card p-7 md:p-8">
                <div>
                  <div className="flex gap-1 text-terra">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 font-serif text-2xl italic leading-snug text-bark md:text-[28px]">
                    “{review.quote}”
                  </p>
                </div>
                <p className="mt-8 text-sm text-muted">
                  <span className="font-bold text-bark">{review.name}</span> ·
                  Google Maps
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

