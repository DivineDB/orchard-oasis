import Image from "next/image";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Orchard+Oasis,+144+Bhatt+Estate,+Darima,+Mukteshwar,+Uttarakhand";

/**
 * HOME SECTION 6: Location Teaser
 * Full-width editorial spread on #FAF7F2:
 * - Minimal "Reaching us" section heading + coordinates
 * - Left (~72%): Clear daytime landscape photo touching the left-most edge
 * - Right (~28%): Clean topographic Mukteshwar map (no overlap) + editorial text block
 */
export function LocationTeaserSection() {
  return (
    <section className="bg-[#FAF7F2] border-b border-wire-border pt-14 pb-12 md:pt-18 md:pb-16 overflow-x-clip">
      <div className="w-full px-6 sm:px-8 lg:pl-0 lg:pr-10 space-y-5">
        {/* Minimal "Reaching us" heading + top-right coordinates aligned over the image */}
        <div className="grid grid-cols-1 lg:grid-cols-[72fr_28fr] gap-8 lg:gap-10">
          <div className="lg:pl-10 flex items-baseline justify-between gap-4">
            <h2 className="font-sans font-semibold text-2xl sm:text-3xl tracking-[-0.03em] text-wire-ink">
              Reaching{" "}
              <em className="font-cormorant italic font-normal text-[1.22em] tracking-[-0.01em] text-[#6d675d]">
                us
              </em>
            </h2>
            <p className="text-[10.5px] font-sans tabular-nums tracking-[0.08em] text-wire-muted">
              29.47° N, 79.65° E
            </p>
          </div>
          <div className="hidden lg:block" />
        </div>

        {/* Asymmetric Editorial Spread — photo fills exact column height with zero blank gap */}
        <div className="grid grid-cols-1 lg:grid-cols-[72fr_28fr] gap-10 lg:gap-10 items-stretch">
          {/* 1. Left Column (~72%): Full-bleed Left Photo matching right column height */}
          <div className="order-1 relative aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[540px] w-full rounded-none overflow-hidden">
            <Image
              src="/img/hero-day.webp"
              alt="Orchard Oasis Mukteshwar daytime view"
              fill
              quality={85}
              sizes="(max-width: 1024px) 100vw, 72vw"
              className="object-cover rounded-none"
            />
          </div>

          {/* 2. Right Column (~28%): Overlapping Topo Map + Editorial Text */}
          <div className="order-2 flex flex-col justify-between gap-6 lg:gap-8">
            {/* Floating Transparent Topo Map (Map 2 only, subtly overlapping photo edge) */}
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open The Orchard Oasis Mukteshwar in Google Maps"
              className="order-3 lg:order-1 block w-full max-w-[340px] mx-auto lg:mx-0 lg:w-[130%] lg:max-w-[400px] lg:-ml-28 lg:-mt-20 relative z-10 hover:opacity-85 transition-opacity"
            >
              <Image
                src="/img/map-mukteshwar-topo.webp"
                alt="Topographic map showing Nainital, Bhimtal, and Mukteshwar"
                width={1698}
                height={1535}
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 340px, 34vw"
                className="w-full h-auto"
              />
            </a>

            {/* Editorial Copy Stack */}
            <div className="order-2 lg:order-2 space-y-6">
              <div className="space-y-2.5">
                <h3 className="font-sans font-semibold text-[24px] sm:text-[28px] text-wire-ink leading-[1.12] tracking-[-0.025em]">
                  Orchard Oasis,
                  <br />
                  <span className="font-cormorant italic font-normal text-[1.18em] tracking-[-0.01em] text-[#6d675d]">
                    a quiet orchard stay
                    <br />
                    in Mukteshwar.
                  </span>
                </h3>
                <p className="text-[14.5px] sm:text-[15px] font-normal text-[#4e4941] leading-[1.68]">
                  144, Bhatt Estate, Darima
                  <br />
                  1.5 km to Chauli Ki Jali
                  <br />
                  Mukteshwar, Uttarakhand
                </p>
              </div>

              <div className="space-y-3.5 text-[14px] text-[#4e4941] leading-[1.74]">
                <p>
                  Reached by a gentle 700 m walk down from the main road, the
                  homestay sits on a quiet orchard slope in the Kumaon
                  hills&mdash;an easy 1.5 km walk from Chauli Ki Jali and
                  Mukteshwar Mahadev Temple.
                </p>
                <p>
                  Reachable via a 2 hour drive from Kathgodam Railway Station,
                  2.5 hours from Pantnagar Airport, or 7 to 8 hours by road from
                  Delhi NCR through Bhimtal and Bhowali.
                </p>
              </div>

              {/* Desktop Google Maps Link */}
              <div className="hidden lg:block">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] text-xs font-medium text-wire-ink underline underline-offset-4"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>

            {/* Mobile Google Maps Link (after map) */}
            <div className="order-4 lg:hidden text-center">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[44px] text-sm font-medium text-wire-ink underline underline-offset-4"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
