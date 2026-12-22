import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

const CANDID_SLOTS = [
  "[Candid Photo 1 — 4:3]",
  "[Candid Photo 2 — 4:3]",
  "[Candid Photo 3 — 4:3]",
  "[Candid Photo 4 — 4:3]",
] as const;

/**
 * ABOUT SECTION 4: Photo Strip
 * 4-image candid row placeholder.
 */
export function PhotoStripSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="wire-container space-y-6">
        <h2 className="text-lg font-semibold text-wire-ink">
          [Around the Homestay — Photo Strip]
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CANDID_SLOTS.map((label, idx) => (
            <WireframeMediaSlot
              key={idx}
              label={label}
              className="aspect-[4/3]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

