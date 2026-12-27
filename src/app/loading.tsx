/**
 * Global route-transition skeleton styled in the site's warm parchment palette.
 */
export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="bg-wire-bg min-h-[75dvh] py-12 sm:py-16 md:py-20"
    >
      <div className="wire-container space-y-10 md:space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4 w-full max-w-2xl">
            <div className="h-3 w-40 skeleton-parchment" />
            <div className="h-11 sm:h-14 w-3/4 skeleton-parchment" />
            <div className="h-10 sm:h-12 w-2/3 skeleton-parchment" />
          </div>
          <div className="space-y-2.5 w-full max-w-sm">
            <div className="h-3.5 w-full skeleton-parchment" />
            <div className="h-3.5 w-4/5 skeleton-parchment" />
          </div>
        </div>

        <div className="aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] max-h-[540px] w-full skeleton-parchment border border-wire-border/50" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[4/3] w-full skeleton-parchment border border-wire-border/40" />
              <div className="h-3 w-20 skeleton-parchment" />
              <div className="h-6 w-2/3 skeleton-parchment" />
              <div className="h-3.5 w-full skeleton-parchment" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

