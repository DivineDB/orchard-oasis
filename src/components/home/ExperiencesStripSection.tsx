import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

const EXPERIENCES = [
  { id: "exp-1", label: "Orchard Walks" },
  { id: "exp-2", label: "Bonfires" },
  { id: "exp-3", label: "Home-Cooked Meals" },
  { id: "exp-4", label: "Views" },
] as const;

/**
 * HOME SECTION 4: Life at the Orchard (Experiences Strip)
 * 4-column horizontal grid (2x2 on mobile) for image + short label slots.
 */
export function ExperiencesStripSection() {
  return (
    <section className="border-b border-wire-border py-12 md:py-16">
      <div className="wire-container space-y-8">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Section Label: Life at the Orchard]
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [Experiences Strip Heading]
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {EXPERIENCES.map((item) => (
            <div key={item.id} className="space-y-2.5">
              <WireframeMediaSlot
                label={`[${item.label} Photo — 1:1]`}
                className="aspect-square"
              />
              <p className="text-sm font-medium text-wire-ink">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

