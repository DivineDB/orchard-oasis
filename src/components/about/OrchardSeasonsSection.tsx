const SEASONS = [
  {
    name: "Spring",
    months: "[Mar – Apr]",
    note: "[Short seasonal note: blossoms, mild weather, orchard activity.]",
  },
  {
    name: "Summer",
    months: "[May – Jun]",
    note: "[Short seasonal note: fruit harvest, clear mornings, escape from heat.]",
  },
  {
    name: "Autumn",
    months: "[Sep – Nov]",
    note: "[Short seasonal note: crisp air, clear Himalayan views, golden foliage.]",
  },
  {
    name: "Winter",
    months: "[Dec – Feb]",
    note: "[Short seasonal note: frost/snowfall, bonfires, warm meals & heaters.]",
  },
] as const;

/**
 * ABOUT SECTION 3: The Orchard & Seasons
 * Simple 4-slot horizontal row (Spring, Summer, Autumn, Winter) for short seasonal notes.
 */
export function OrchardSeasonsSection() {
  return (
    <section className="border-b border-wire-border py-12 md:py-16">
      <div className="wire-container space-y-8">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Section Label: The Orchard &amp; Seasons]
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [Through the Year in Mukteshwar]
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SEASONS.map((season) => (
            <div
              key={season.name}
              className="border border-wire-border bg-wire-surface p-5 space-y-2"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-wire-ink">
                  {season.name}
                </h3>
                <span className="text-xs text-wire-muted">{season.months}</span>
              </div>
              <p className="text-sm text-wire-muted">{season.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

