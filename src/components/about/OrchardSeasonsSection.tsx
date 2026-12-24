import {
  HairlineRule,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

const SEASONS = [
  {
    index: "01",
    name: "Spring",
    months: "Mar to Apr",
    note: "Soft peach and plum blossoms open across the terraces as mild mountain mornings return.",
  },
  {
    index: "02",
    name: "Summer",
    months: "May to Jun",
    note: "Fruit ripens on the branches under clear skies, offering a cool escape from the plains below.",
  },
  {
    index: "03",
    name: "Autumn",
    months: "Sep to Nov",
    note: "Crisp air settles over Mukteshwar with sharp Himalayan views and warm golden afternoons.",
  },
  {
    index: "04",
    name: "Winter",
    months: "Dec to Feb",
    note: "Quiet frosty mornings, occasional snowfall, warm Kumaoni meals, and glowing evenings indoors.",
  },
] as const;

/**
 * ABOUT SECTION 3: The Orchard & Seasons
 * Minimal hairline-separated 4-column seasonal overview with smooth scroll reveals.
 */
export function OrchardSeasonsSection() {
  return (
    <section
      aria-labelledby="seasons-heading"
      className="bg-[#FAF7F2] border-b border-wire-border/70 py-16 md:py-24"
    >
      <div className="wire-container space-y-10 md:space-y-14">
        <div className="space-y-5">
          <div className="space-y-2">
            <RevealFade delay={0.04} y={10}>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8c8a84]">
                The Orchard &amp; Seasons
              </p>
            </RevealFade>
            <h2
              id="seasons-heading"
              className="font-cormorant font-medium text-3xl sm:text-4xl lg:text-[3.1rem] leading-[1.05] tracking-[-0.015em] text-[#2B2824]"
            >
              <RevealLine delay={0.1}>Through the year</RevealLine>
              <RevealLine delay={0.18} className="italic font-normal text-[#6d675d]">
                in Mukteshwar
              </RevealLine>
            </h2>
          </div>
          <HairlineRule delay={0.16} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {SEASONS.map((season, idx) => (
            <RevealFade
              key={season.name}
              delay={0.08 + idx * 0.1}
              y={14}
              className="space-y-3 border-t border-wire-border/70 pt-5"
            >
              <p className="text-[10.5px] font-sans tabular-nums uppercase tracking-[0.12em] text-[#8c8a84]">
                {season.index} &middot; {season.months}
              </p>
              <h3 className="font-cormorant font-medium text-[28px] leading-none text-[#2B2824]">
                {season.name}
              </h3>
              <p className="font-sans text-[14px] leading-[1.72] text-[#4e4941]">
                {season.note}
              </p>
            </RevealFade>
          ))}
        </div>
      </div>
    </section>
  );
}
