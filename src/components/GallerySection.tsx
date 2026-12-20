"use client";

import { GALLERY_ITEMS } from "@/data/homestay";
import { Reveal, TiltCard, WordReveal } from "./MotionPrimitives";

export function GallerySection() {
  return (
    <section id="gallery" className="sec overflow-hidden bg-paper">
      <div className="wrap">
        <div className="text-center">
          <p className="eyebrow text-terrad">Gallery</p>
          <h2 className="h2 mt-4 text-bark">
            <WordReveal
              segments={[
                { text: "The orchard," },
                { text: "in every season.", className: "font-serif italic" },
              ]}
            />
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:mt-16 md:gap-5 lg:grid-cols-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <li key={item.src}>
              <Reveal delay={idx * 0.08}>
                <TiltCard
                  max={8}
                  className="overflow-hidden rounded-3xl shadow-[0_24px_48px_-26px_rgba(60,30,10,0.55)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    style={{ objectPosition: item.pos }}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </TiltCard>
                <p className="mt-3 text-sm text-ink">{item.cap}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

