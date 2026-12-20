"use client";

import { ArrowRight } from "lucide-react";
import {
  ADDRESS,
  ARRIVAL_STEPS,
  BOOKING_URL,
  MAPS_URL,
} from "@/data/homestay";
import { Reveal, TiltCard, WordReveal } from "./MotionPrimitives";

const EXPLORE_LINKS = [
  { label: "Our story", href: "#our-story" },
  { label: "Rooms & cottages", href: "#rooms" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#estimator" },
];

const HELP_LINKS = [
  { label: "Guest notes", href: "#guest-notes" },
  { label: "How to reach", href: "#how-to-reach" },
  { label: "Arrival guide", href: "#how-to-reach" },
];

export function ArrivalSection() {
  return (
    <section id="how-to-reach" className="bg-paper pb-20 md:pb-28">
      <div
        id="contact"
        className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20"
      >
        <div>
          <p className="eyebrow text-terrad">Arrival guide</p>
          <h2 className="h2 mt-4 text-bark">
            <WordReveal
              className="!justify-start"
              segments={[
                { text: "Finding your way" },
                { text: "to the orchard", className: "font-serif italic" },
              ]}
            />
          </h2>
          <ol className="mt-8 space-y-5">
            {ARRIVAL_STEPS.map((step, idx) => (
              <li
                key={step}
                className="flex items-start gap-4 text-base text-ink md:text-lg"
              >
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-terra text-sm font-bold text-[#FBF3E6]">
                  {idx + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <Reveal>
          <TiltCard
            max={4}
            className="rounded-3xl border border-bark/10 bg-card p-8 shadow-[0_30px_60px_-34px_rgba(60,30,10,0.45)] md:p-10"
          >
            <h3 className="text-2xl text-bark md:text-3xl">Orchard Oasis</h3>
            <p className="mt-4 text-base leading-relaxed text-ink">
              {ADDRESS}
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="btn mt-8"
            >
              Plan your arrival
              <span className="btn-dot">
                <ArrowRight className="h-4 w-4 -rotate-45 text-primary" />
              </span>
            </a>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="bg-paper px-4 pb-20 md:px-6 md:pb-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl px-6 py-20 md:px-14 md:py-28">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/porch.webp"
          alt="Orchard Oasis cottage verandah"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[45%_40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120b07]/90 via-[#120b07]/65 to-[#120b07]/25" />
        <div className="relative max-w-3xl text-primary">
          <p className="eyebrow">Stay with us</p>
          <h2 className="mt-4 text-4xl font-normal leading-[1.02] tracking-[-0.02em] sm:text-5xl md:text-6xl lg:text-7xl">
            <WordReveal
              className="!justify-start"
              segments={[
                { text: "Ready for the" },
                { text: "mountains?", className: "font-serif italic" },
              ]}
            />
          </h2>
          <p className="lead mt-5 text-primary/85">
            A new mountain stay — built to grow with Orchard Oasis.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              Request a stay
              <span className="btn-dot">
                <ArrowRight className="h-4 w-4 text-primary" />
              </span>
            </a>
            <a href="#rooms" className="btn-ghost text-primary">
              Browse rooms
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="bg-cocoa px-4 pt-16 pb-8 md:px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div className="col-span-2 md:col-span-1">
          <p className="text-2xl text-primary">Orchard Oasis</p>
          <p className="mt-3 max-w-[18rem] text-base text-primary/70">
            A new mountain stay — built to grow with Orchard Oasis.
          </p>
        </div>

        <div>
          <p className="eyebrow text-primary/55">Explore</p>
          <ul className="mt-5 space-y-3">
            {EXPLORE_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-base text-primary/80 transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-primary/55">Help</p>
          <ul className="mt-5 space-y-3">
            {HELP_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-base text-primary/80 transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <p className="eyebrow text-primary/55">Visit</p>
          <p className="mt-5 text-base leading-relaxed text-primary/80">
            {ADDRESS}
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-wrap justify-between gap-2 border-t border-primary/10 pt-6 text-sm text-primary/55">
        <p>© 2026 Orchard Oasis</p>
        <p>Darima, Mukteshwar, Uttarakhand</p>
      </div>
    </footer>
  );
}

