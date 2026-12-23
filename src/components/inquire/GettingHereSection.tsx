import Image from "next/image";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Orchard+Oasis,+144+Bhatt+Estate,+Darima,+Mukteshwar,+Uttarakhand";

/**
 * INQUIRE SECTION 2: Getting Here
 * Minimal hairline-separated editorial directions block.
 */
export function GettingHereSection() {
  return (
    <section
      id="getting-here"
      className="border-t border-wire-border/70 py-14 sm:py-16 lg:py-20"
    >
      <div className="wire-container">
        <div className="mx-auto max-w-[960px] grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="md:col-span-5 space-y-5">
            <h2 className="font-editorial font-normal text-2xl sm:text-3xl tracking-[-0.015em] text-wire-ink">
              Getting <em className="italic">here</em>
            </h2>

            <dl className="space-y-4 font-editorial text-[14.5px] leading-[1.6] text-[#45433e]">
              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#8c8a84] mb-0.5">
                  By Road
                </dt>
                <dd>
                  Approx. 7–8 hours from Delhi via Haldwani and Bhowali along
                  mountain highways.
                </dd>
              </div>

              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#8c8a84] mb-0.5">
                  By Train
                </dt>
                <dd>
                  Kathgodam station is the nearest railhead, roughly a 2.5 hour
                  scenic drive uphill.
                </dd>
              </div>

              <div>
                <dt className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#8c8a84] mb-0.5">
                  By Air
                </dt>
                <dd>
                  Pantnagar Airport is around 3.5 hours away by road. Local cabs
                  can be arranged on request.
                </dd>
              </div>
            </dl>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block pt-1 text-[11px] uppercase tracking-[0.16em] text-wire-ink underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              Open in Google Maps →
            </a>
          </div>

          <div className="md:col-span-7 relative aspect-[16/10] bg-wire-slot/40 overflow-hidden">
            <Image
              src="/img/drive-photos/Misc/Screenshot (135).png"
              alt="Orchard Oasis Mukteshwar route and location map"
              fill
              quality={90}
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
