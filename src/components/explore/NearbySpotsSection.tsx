const NEARBY_SPOTS = [
  {
    id: "spot-1",
    name: "[Nearby Spot 1 — e.g., Chauli Ki Jali]",
    note: "[Short 1-line note on what it is.]",
    driveTime: "[Drive time: e.g., 15 mins]",
  },
  {
    id: "spot-2",
    name: "[Nearby Spot 2 — e.g., Mukteshwar Temple]",
    note: "[Short 1-line note on what it is.]",
    driveTime: "[Drive time: e.g., 15 mins]",
  },
  {
    id: "spot-3",
    name: "[Nearby Spot 3 — e.g., Bhalu Gaad Waterfall]",
    note: "[Short 1-line note on what it is.]",
    driveTime: "[Drive time: e.g., 25 mins]",
  },
  {
    id: "spot-4",
    name: "[Nearby Spot 4 — e.g., Local Village Walk / Cafe]",
    note: "[Short 1-line note on what it is.]",
    driveTime: "[Drive time: e.g., 10 mins]",
  },
] as const;

/**
 * EXPLORE SECTION 2: Nearby Spots
 * Clean list/grid with spot name, short line, and drive-time slot.
 */
export function NearbySpotsSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="wire-container space-y-8">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Section Label: Around Mukteshwar]
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [Nearby Spots]
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {NEARBY_SPOTS.map((spot) => (
            <div
              key={spot.id}
              className="border border-wire-border bg-wire-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-wire-ink">
                  {spot.name}
                </h3>
                <p className="text-sm text-wire-muted">{spot.note}</p>
              </div>
              <span className="text-xs font-mono text-wire-muted border border-wire-border px-2.5 py-1 self-start sm:self-center shrink-0">
                {spot.driveTime}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

