import Image from "next/image";
import {
  EditorialImageReveal,
  RevealFade,
} from "@/components/explore/ExploreMotion";

/**
 * Hand-drawn curved arrow SVGs in warm charcoal ink matching the editorial collage.
 */
function ArrowDownRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 42 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 4 C16 3, 27 8, 33 22"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M27 19 L33.5 23 L35 15.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 27 C4 16, 8 8, 17 5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M11 3 L18 4.5 L14 11"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDownCurve({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 38"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 2 C22 10, 20 22, 12 33"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M8.5 26.5 L11.5 34 L18 30"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Editorial Photo Collage with handwritten annotations, curved arrows,
 * and smooth staggered image & label reveals across desktop and mobile.
 */
export function OrchardCollageSection() {
  return (
    <section
      aria-label="Life around Orchard Oasis collage"
      className="w-full bg-[#FAF7F2] pt-6 pb-20 md:pt-10 md:pb-28 border-b border-wire-border/70 overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Editorial Asymmetric Collage (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-5 items-start">
          {/* Column 1: Left vertical stack */}
          <div className="col-span-3 flex flex-col gap-5 pt-10">
            <RevealFade delay={0.05} y={8}>
              <div className="flex items-end gap-2 pl-4 -mb-2 text-[#4A443E]">
                <span className="font-hand text-[22px] leading-none -rotate-3">
                  stone cottage
                </span>
                <ArrowDownRight className="w-9 h-6 -mb-1 shrink-0" />
              </div>
            </RevealFade>

            <EditorialImageReveal delay={0.08} className="aspect-[4/5] w-full">
              <Image
                src="/img/hero-day.webp"
                alt="Heritage stone cottage at Orchard Oasis overlooking terraced hills"
                fill
                quality={82}
                sizes="24vw"
                className="object-cover [filter:contrast(0.96)_sepia(6%)]"
              />
            </EditorialImageReveal>

            <div className="space-y-2">
              <EditorialImageReveal delay={0.18} className="aspect-[4/3] w-full">
                <Image
                  src="/img/collage-apples.jpg"
                  alt="Red apples ripening on the branch in the Orchard Oasis garden"
                  fill
                  quality={82}
                  sizes="24vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </EditorialImageReveal>
              <RevealFade delay={0.26} y={6}>
                <span className="block font-hand text-[20px] leading-none text-[#4A443E] pl-1 -rotate-1">
                  orchard apples
                </span>
              </RevealFade>
            </div>
          </div>

          {/* Column 2: Center wide landscape + 2 staggered photos beneath */}
          <div className="col-span-5 flex flex-col gap-5">
            {/* Top Wide Landscape */}
            <div className="space-y-2">
              <EditorialImageReveal delay={0.1} className="aspect-[16/9] w-full">
                <Image
                  src="/img/valley.webp"
                  alt="Misty Kumaon valley view seen from Orchard Oasis"
                  fill
                  quality={82}
                  sizes="40vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </EditorialImageReveal>
              <RevealFade delay={0.2} y={6}>
                <span className="block font-hand text-[20px] leading-none text-[#4A443E] text-right pr-2 rotate-1">
                  misty valley morning
                </span>
              </RevealFade>
            </div>

            {/* Lower Split: Porch + Book */}
            <div className="grid grid-cols-12 gap-5 items-start">
              <div className="col-span-5 flex flex-col gap-3">
                <EditorialImageReveal delay={0.16} className="aspect-[4/5] w-full">
                  <Image
                    src="/img/porch.webp"
                    alt="Quiet pillared verandah for morning tea at Orchard Oasis"
                    fill
                    quality={82}
                    sizes="18vw"
                    className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                  />
                </EditorialImageReveal>
                <RevealFade delay={0.24} y={6}>
                  <div className="flex items-start gap-1.5 pl-1 text-[#4A443E]">
                    <ArrowUpRight className="w-7 h-7 -mt-2 shrink-0" />
                    <span className="font-hand text-[22px] leading-[1.05] -rotate-2">
                      morning tea
                      <br />
                      verandah
                    </span>
                  </div>
                </RevealFade>
              </div>

              <div className="col-span-7 flex flex-col gap-2">
                <RevealFade delay={0.14} y={8}>
                  <div className="flex items-end justify-end gap-2 pr-2 text-[#4A443E]">
                    <span className="font-hand text-[21px] leading-[1.05] text-right -rotate-2">
                      quiet reading
                      <br />
                      on the porch
                    </span>
                    <ArrowDownRight className="w-8 h-6 -mb-1 shrink-0" />
                  </div>
                </RevealFade>
                <EditorialImageReveal delay={0.22} className="aspect-[3/4] w-full">
                  <Image
                    src="/img/collage-book.jpg"
                    alt="Open book resting in warm morning light overlooking the hills"
                    fill
                    quality={82}
                    sizes="22vw"
                    className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                  />
                </EditorialImageReveal>
              </div>
            </div>
          </div>

          {/* Column 3: Right stack with inset monochrome snow photo */}
          <div className="col-span-4 flex flex-col gap-5">
            <RevealFade delay={0.08} y={8}>
              <div className="flex items-end justify-end gap-2 pr-4 -mb-1 text-[#4A443E]">
                <span className="font-hand text-[21px] leading-[1.05] text-right -rotate-2">
                  quiet dusk
                  <br />
                  over the hills
                </span>
                <ArrowDownCurve className="w-6 h-8 -mb-2 shrink-0" />
              </div>
            </RevealFade>

            <div className="grid grid-cols-12 gap-5 items-end">
              <EditorialImageReveal
                delay={0.14}
                className="col-span-8 aspect-[4/5] w-full"
              >
                <Image
                  src="/img/collage-dusk.jpg"
                  alt="Warm orange and indigo dusk sky behind a garden lamp in Mukteshwar"
                  fill
                  quality={82}
                  sizes="22vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </EditorialImageReveal>

              {/* Monochrome small inset photo */}
              <div className="col-span-4 space-y-2">
                <EditorialImageReveal delay={0.22} className="aspect-square w-full">
                  <Image
                    src="/img/snow.webp"
                    alt="Orchard Oasis stone house covered in winter snow"
                    fill
                    quality={82}
                    sizes="12vw"
                    className="object-cover grayscale contrast-95"
                  />
                </EditorialImageReveal>
                <RevealFade delay={0.3} y={6}>
                  <span className="block font-hand text-[19px] leading-none text-[#4A443E] text-right">
                    winter snow
                  </span>
                </RevealFade>
              </div>
            </div>

            <div className="grid grid-cols-12 gap-5 items-start">
              <div className="col-span-4 flex flex-col gap-2">
                <EditorialImageReveal delay={0.2} className="aspect-[3/4] w-full">
                  <Image
                    src="/img/lane.webp"
                    alt="Lantern lit stone garden walkway at blue hour"
                    fill
                    quality={82}
                    sizes="12vw"
                    className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                  />
                </EditorialImageReveal>
                <RevealFade delay={0.28} y={6}>
                  <span className="font-hand text-[20px] leading-none text-[#4A443E] rotate-1">
                    lantern walk
                  </span>
                </RevealFade>
              </div>

              <div className="col-span-8 flex flex-col gap-2">
                <EditorialImageReveal delay={0.26} className="aspect-[4/3] w-full">
                  <Image
                    src="/img/collage-fireplace.jpg"
                    alt="Stone walled living room and wooden fireplace mantel inside Orchard Oasis"
                    fill
                    quality={82}
                    sizes="22vw"
                    className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                  />
                </EditorialImageReveal>
                <RevealFade delay={0.34} y={6}>
                  <div className="flex items-start justify-between px-1 text-[#4A443E]">
                    <span className="font-hand text-[20px] leading-none -rotate-1">
                      fireside evenings
                    </span>
                    <ArrowUpRight className="w-6 h-6 -mt-3 -scale-x-100 shrink-0" />
                  </div>
                </RevealFade>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Clean 2-Column Collage (< lg) */}
        <div className="lg:hidden space-y-5">
          <div className="space-y-1.5">
            <EditorialImageReveal delay={0.06} className="aspect-[16/10] w-full">
              <Image
                src="/img/valley.webp"
                alt="Misty Kumaon valley view seen from Orchard Oasis"
                fill
                quality={82}
                sizes="100vw"
                className="object-cover [filter:contrast(0.96)_sepia(6%)]"
              />
            </EditorialImageReveal>
            <RevealFade delay={0.14} y={6}>
              <span className="block font-hand text-[19px] leading-none text-[#4A443E] text-right">
                misty valley morning
              </span>
            </RevealFade>
          </div>

          <div className="grid grid-cols-2 gap-4 items-start">
            <div className="space-y-2">
              <RevealFade delay={0.06} y={6}>
                <span className="block font-hand text-[19px] leading-none text-[#4A443E] -rotate-1">
                  stone cottage
                </span>
              </RevealFade>
              <EditorialImageReveal delay={0.1} className="aspect-[4/5] w-full">
                <Image
                  src="/img/hero-day.webp"
                  alt="Heritage stone cottage at Orchard Oasis"
                  fill
                  quality={82}
                  sizes="50vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </EditorialImageReveal>
            </div>

            <div className="space-y-2 pt-5">
              <EditorialImageReveal delay={0.16} className="aspect-[4/5] w-full">
                <Image
                  src="/img/porch.webp"
                  alt="Quiet verandah for morning tea"
                  fill
                  quality={82}
                  sizes="50vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </EditorialImageReveal>
              <RevealFade delay={0.22} y={6}>
                <span className="block font-hand text-[19px] leading-none text-[#4A443E] text-right rotate-1">
                  morning tea verandah
                </span>
              </RevealFade>
            </div>

            <div className="space-y-2">
              <EditorialImageReveal delay={0.1} className="aspect-[3/4] w-full">
                <Image
                  src="/img/collage-book.jpg"
                  alt="Open book resting in warm morning light"
                  fill
                  quality={82}
                  sizes="50vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </EditorialImageReveal>
              <RevealFade delay={0.18} y={6}>
                <span className="block font-hand text-[18px] leading-none text-[#4A443E]">
                  quiet reading
                </span>
              </RevealFade>
            </div>

            <div className="space-y-2">
              <RevealFade delay={0.12} y={6}>
                <span className="block font-hand text-[18px] leading-none text-[#4A443E] text-right">
                  winter snow
                </span>
              </RevealFade>
              <EditorialImageReveal delay={0.18} className="aspect-[3/4] w-full">
                <Image
                  src="/img/snow.webp"
                  alt="Winter snow at Orchard Oasis"
                  fill
                  quality={82}
                  sizes="50vw"
                  className="object-cover grayscale contrast-95"
                />
              </EditorialImageReveal>
            </div>

            <div className="space-y-2">
              <EditorialImageReveal delay={0.12} className="aspect-[4/3] w-full">
                <Image
                  src="/img/collage-apples.jpg"
                  alt="Red apples ripening on the branch"
                  fill
                  quality={82}
                  sizes="50vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </EditorialImageReveal>
              <RevealFade delay={0.2} y={6}>
                <span className="block font-hand text-[18px] leading-none text-[#4A443E]">
                  orchard apples
                </span>
              </RevealFade>
            </div>

            <div className="space-y-2">
              <EditorialImageReveal delay={0.18} className="aspect-[4/3] w-full">
                <Image
                  src="/img/collage-fireplace.jpg"
                  alt="Warm stone living room and fireplace"
                  fill
                  quality={82}
                  sizes="50vw"
                  className="object-cover [filter:contrast(0.96)_sepia(6%)]"
                />
              </EditorialImageReveal>
              <RevealFade delay={0.26} y={6}>
                <span className="block font-hand text-[18px] leading-none text-[#4A443E] text-right">
                  fireside evenings
                </span>
              </RevealFade>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
