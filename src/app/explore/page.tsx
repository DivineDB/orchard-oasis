import { OnPropertyHighlightsSection } from "@/components/explore/OnPropertyHighlightsSection";
import { NearbySpotsSection } from "@/components/explore/NearbySpotsSection";

export default function ExplorePage() {
  return (
    <>
      <section className="border-b border-wire-border py-10 md:py-14">
        <div className="wire-container space-y-3 max-w-3xl">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            [Page: Explore Mukteshwar]
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-wire-ink">
            [Explore Mukteshwar]
          </h1>
          <p className="text-base text-wire-muted">
            [1-line overview of things to do on the property and nearby.]
          </p>
        </div>
      </section>

      <OnPropertyHighlightsSection />
      <NearbySpotsSection />
    </>
  );
}

