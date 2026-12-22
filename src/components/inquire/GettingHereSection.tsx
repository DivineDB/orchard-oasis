import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

/**
 * INQUIRE SECTION 2: Getting Here
 * Map embed placeholder + short route/directions text block.
 */
export function GettingHereSection() {
  return (
    <section
      id="getting-here"
      className="border-b border-wire-border py-12 md:py-16"
    >
      <div className="wire-container grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
        <WireframeMediaSlot
          label="[Map Embed Placeholder — 16:10]"
          className="aspect-[16/10]"
        />

        <div className="space-y-4">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Section Label: Getting Here]
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [Route &amp; Directions]
          </h2>
          <div className="space-y-2 text-sm sm:text-base text-wire-muted">
            <p>[By Road: route summary from Delhi / Haldwani / Bhimtal.]</p>
            <p>[By Train: nearest railway station — Kathgodam + drive time.]</p>
            <p>[By Air: nearest airport — Pantnagar + drive time.]</p>
          </div>
        </div>
      </div>
    </section>
  );
}

