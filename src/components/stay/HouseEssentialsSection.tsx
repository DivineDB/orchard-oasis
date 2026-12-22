const HOUSE_ESSENTIALS = [
  {
    label: "Meals",
    value: "[Meal timings, home-cooked dining note, dietary requests]",
  },
  {
    label: "Parking",
    value: "[On-site / nearby parking availability and capacity]",
  },
  {
    label: "Pet Policy",
    value: "[Pet-friendly status, conditions, or restrictions]",
  },
  {
    label: "Check-in / Check-out",
    value: "[Check-in time — Check-out time]",
  },
  {
    label: "Road Access",
    value: "[Last-mile road condition, walk from parking if any]",
  },
] as const;

/**
 * STAY SECTION 3: House Essentials Grid
 * Clean 2-column list for meals, parking, pet policy, check-in/out times, and road access.
 */
export function HouseEssentialsSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="wire-container space-y-8">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Section Label: House Essentials]
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-wire-ink">
            [Practical Stay Details]
          </h2>
        </div>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {HOUSE_ESSENTIALS.map((item) => (
            <div
              key={item.label}
              className="border border-wire-border bg-wire-surface p-5 space-y-1.5"
            >
              <dt className="text-sm font-semibold text-wire-ink">
                {item.label}
              </dt>
              <dd className="text-sm text-wire-muted">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

