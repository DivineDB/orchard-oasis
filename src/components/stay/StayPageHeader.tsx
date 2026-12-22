/**
 * STAY SECTION 1: Page Header
 * Title + brief property capacity/overview note.
 */
export function StayPageHeader() {
  return (
    <section className="border-b border-wire-border py-10 md:py-14">
      <div className="wire-container space-y-3 max-w-3xl">
        <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
          [Page: The Stay]
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-wire-ink">
          [The Stay — Rooms &amp; Spaces]
        </h1>
        <p className="text-base text-wire-muted">
          [Brief property capacity and overview note, e.g., total rooms, max
          group size, and layout summary.]
        </p>
      </div>
    </section>
  );
}

