import { ArrowUpRight } from "lucide-react";
import {
  HairlineRule,
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

const HOUSE_ESSENTIALS = [
  {
    index: "01",
    label: "Home-Cooked Meals",
    value:
      "Fresh Kumaoni and North Indian meals are prepared daily by our resident cooks, Pawan and Rakesh. Share dietary preferences ahead of arrival.",
    link: {
      href: "/Our%20Kitchen%20Menu.pdf",
      text: "View Kitchen Menu",
    },
  },
  {
    index: "02",
    label: "Check-in & Check-out",
    value:
      "Standard check-in is from 1:00 PM and check-out is by 11:00 AM. Early arrivals or late departures can usually be arranged with prior notice.",
  },
  {
    index: "03",
    label: "Warmth & Winter Comfort",
    value:
      "Thick stone walls, layered blankets, and room heaters keep the rooms cozy through crisp autumn evenings and cold Mukteshwar winters.",
  },
  {
    index: "04",
    label: "Wi-Fi & Quiet Work",
    value:
      "Reliable Wi-Fi across the property along with sunlit writing desks and quiet veranda corners suited for slow remote workdays.",
  },
  {
    index: "05",
    label: "Parking & Local Cabs",
    value:
      "Trusted local taxis can be arranged for pickups from Kathgodam or Pantnagar, and for unhurried day drives around Mukteshwar.",
  },
  {
    index: "06",
    label: "Atmosphere & Privacy",
    value:
      "A peaceful hillside estate where the orchard stays quiet after dusk — and the Mud House sits even further apart for uninterrupted solitude.",
  },
];

/**
 * STAY SECTION 4: House Essentials Grid
 * Clean hairline-divided practical stay details matching the site's editorial cadence.
 */
export function HouseEssentialsSection() {
  return (
    <section
      id="essentials"
      aria-labelledby="essentials-heading"
      className="scroll-mt-20 bg-wire-surface border-t border-wire-border/70 py-14 md:py-24"
    >
      <div className="wire-container space-y-9 md:space-y-14">
        <div className="space-y-3 max-w-2xl">
          <RevealFade delay={0.04} y={10}>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8c8a84]">
              House Essentials
            </p>
          </RevealFade>
          <h2
            id="essentials-heading"
            className="font-cormorant font-medium text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.08] tracking-[-0.015em] text-wire-ink"
          >
            <RevealLine delay={0.1}>
              Practical details for an{" "}
              <em className="italic font-normal text-[#6d675d]">easy stay.</em>
            </RevealLine>
          </h2>
        </div>

        <HairlineRule />

        <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-7 md:gap-y-10">
          {HOUSE_ESSENTIALS.map((item, idx) => (
            <RevealFade
              key={item.label}
              delay={0.06 + idx * 0.05}
              y={14}
              className="border-b border-wire-border/70 pb-6 md:pb-7 space-y-2.5"
            >
              <p className="text-[10.5px] font-mono tracking-[0.14em] text-[#8c8a84]">
                {item.index}
              </p>
              <dt className="font-cormorant font-medium text-[24px] leading-tight tracking-[-0.01em] text-wire-ink">
                {item.label}
              </dt>
              <dd className="font-editorial text-[14.5px] leading-[1.68] text-[#4e4941]">
                {item.value}
              </dd>
              {item.link && (
                <a
                  href={item.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 pt-1 border-b border-wire-ink/40 pb-0.5 text-[10.5px] font-sans uppercase tracking-[0.16em] text-wire-ink hover:border-wire-ink transition-colors"
                >
                  <span>{item.link.text}</span>
                  <ArrowUpRight
                    className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
            </RevealFade>
          ))}
        </dl>
      </div>
    </section>
  );
}
