import Link from "next/link";
import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

/**
 * HOME SECTION 1: Hero Section
 * Full-width image placeholder, short headline slot, 1-line subhead slot,
 * and 2 CTA buttons (Primary: "Inquire Now", Secondary: "Explore Rooms").
 */
export function HeroSection() {
  return (
    <section className="border-b border-wire-border py-8 md:py-12">
      <div className="wire-container space-y-6">
        <WireframeMediaSlot
          label="[Hero Photo — Full-width 16:9 / Banner]"
          className="aspect-[4/3] sm:aspect-[16/9] max-h-[520px]"
        />

        <div className="max-w-2xl space-y-4 pt-2">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-wire-ink">
            [Short 1-sentence headline — Orchard Oasis Mukteshwar]
          </h1>
          <p className="text-base sm:text-lg text-wire-muted">
            [1-line subhead slot: brief property overview and setting.]
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/inquire"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-wire-ink text-wire-surface border border-wire-ink text-sm font-medium"
            >
              Inquire Now
            </Link>
            <Link
              href="/stay"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-wire-surface text-wire-ink border border-wire-border text-sm font-medium hover:border-wire-ink"
            >
              Explore Rooms
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

