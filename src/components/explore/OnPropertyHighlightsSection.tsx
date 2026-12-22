import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

const PROPERTY_HIGHLIGHTS = [
  {
    id: "prop-1",
    title: "[Highlight 1 — e.g., Orchard Trails]",
    note: "[Short 1–2 line description of on-property activity.]",
  },
  {
    id: "prop-2",
    title: "[Highlight 2 — e.g., Evening Bonfire]",
    note: "[Short 1–2 line description of on-property activity.]",
  },
  {
    id: "prop-3",
    title: "[Highlight 3 — e.g., Reading Nook / Sit-out]",
    note: "[Short 1–2 line description of on-property activity.]",
  },
] as const;

/**
 * EXPLORE SECTION 1: On-Property Highlights
 * 3-column simple card slots.
 */
export function OnPropertyHighlightsSection() {
  return (
    <section className="border-b border-wire-border py-12 md:py-16">
      <div className="wire-container space-y-8">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Section Label: On-Property]
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [On-Property Highlights]
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROPERTY_HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="border border-wire-border bg-wire-surface"
            >
              <WireframeMediaSlot
                label="[Highlight Photo — 4:3]"
                className="aspect-[4/3] border-0 border-b border-wire-border"
              />
              <div className="p-5 space-y-2">
                <h3 className="text-base font-semibold text-wire-ink">
                  {item.title}
                </h3>
                <p className="text-sm text-wire-muted">{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

