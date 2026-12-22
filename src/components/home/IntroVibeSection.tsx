import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

/**
 * HOME SECTION 2: Intro / The Vibe
 * 2-column split: 2–3 sentence text block + 1 image placeholder.
 */
export function IntroVibeSection() {
  return (
    <section className="border-b border-wire-border py-12 md:py-16">
      <div className="wire-container grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Section Label: The Vibe]
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [Short intro heading]
          </h2>
          <p className="text-base text-wire-muted leading-relaxed">
            [2–3 sentence text block placeholder describing the pace of the
            homestay, the orchard surroundings, and what guests can expect
            during their stay.]
          </p>
        </div>

        <WireframeMediaSlot
          label="[Intro / Property Photo — 4:3]"
          className="aspect-[4/3]"
        />
      </div>
    </section>
  );
}

