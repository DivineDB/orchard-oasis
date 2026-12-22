import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

/**
 * ABOUT SECTION 1: Story Split
 * Headline + short narrative placeholder + vertical image slot.
 */
export function StorySplitSection() {
  return (
    <section className="border-b border-wire-border py-10 md:py-16">
      <div className="wire-container grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="md:col-span-7 space-y-5">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Page: About / Our Story]
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-wire-ink">
            [Our Story Headline]
          </h1>
          <div className="space-y-4 text-base text-wire-muted leading-relaxed">
            <p>
              [Paragraph 1: How Orchard Oasis started, why Mukteshwar, and the
              land/orchard history.]
            </p>
            <p>
              [Paragraph 2: How the home was built or restored and the intention
              behind hosting guests.]
            </p>
          </div>
        </div>

        <div className="md:col-span-5">
          <WireframeMediaSlot
            label="[Vertical Story Photo — 3:4]"
            className="aspect-[3/4]"
          />
        </div>
      </div>
    </section>
  );
}

