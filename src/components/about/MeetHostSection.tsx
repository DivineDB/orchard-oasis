import { WireframeMediaSlot } from "@/components/ui/WireframeMediaSlot";

/**
 * ABOUT SECTION 2: Meet the Host
 * 2-column block: portrait placeholder + short human note.
 */
export function MeetHostSection() {
  return (
    <section className="border-b border-wire-border py-12 md:py-16">
      <div className="wire-container grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="md:col-span-4">
          <WireframeMediaSlot
            label="[Host Portrait — 1:1]"
            className="aspect-square"
          />
        </div>

        <div className="md:col-span-8 space-y-4">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Section Label: Meet the Host]
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [Host Name(s)]
          </h2>
          <p className="text-base text-wire-muted leading-relaxed max-w-2xl">
            [Short human note from the host — background, what they enjoy
            sharing with guests, and day-to-day life on the property.]
          </p>
        </div>
      </div>
    </section>
  );
}

