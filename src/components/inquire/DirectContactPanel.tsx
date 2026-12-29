import { MapPin, MessageCircle } from "lucide-react";
import {
  RevealFade,
  RevealLine,
} from "@/components/explore/ExploreMotion";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Orchard+Oasis,+144+Bhatt+Estate,+Darima,+Mukteshwar,+Uttarakhand";

/**
 * INQUIRE SECTION 1 (Left): Editorial Contact Info
 * Mirrors the calm, airy typography and bottom contact + social icon stack.
 */
export function DirectContactPanel() {
  return (
    <aside className="flex flex-col justify-between space-y-8 md:space-y-16">
      <div className="space-y-5">
        <RevealFade immediate delay={0.14} y={10}>
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8c8a84]">
            Direct Inquiries
          </p>
        </RevealFade>
        <h1 className="font-sans font-semibold text-[28px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-wire-ink">
          <RevealLine immediate delay={0.2}>
            Contact{" "}
            <em className="font-cormorant italic font-normal text-[1.22em] tracking-[-0.01em] text-[#6d675d]">
              info
            </em>
          </RevealLine>
        </h1>

        <RevealFade immediate delay={0.28} y={12}>
          <p className="font-editorial text-[14.5px] leading-[1.7] text-[#45433e] max-w-[34ch]">
            Use the form to share your dates or ask anything about the stay. We
            usually reply within a few hours—whether you&apos;re planning a
            quiet weekend, a longer retreat, or a family gathering in the hills.
          </p>
        </RevealFade>
      </div>

      <RevealFade immediate delay={0.36} y={12} className="space-y-8">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8c8a84]">
            Email &amp; Phone
          </p>
          <div className="flex flex-col items-start gap-1.5">
            <a
              href="mailto:orchardoasismkt@gmail.com"
              className="font-editorial text-[15px] text-wire-ink hover:underline underline-offset-4 break-all sm:break-normal"
            >
              orchardoasismkt@gmail.com
            </a>
            <a
              href="tel:+917454806930"
              className="font-editorial text-[15px] tabular-nums text-[#45433e] hover:text-wire-ink hover:underline underline-offset-4 transition-colors"
            >
              +91 7454 806 930
            </a>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8c8a84]">
            Location
          </p>
          <p className="font-editorial text-[14.5px] leading-[1.6] text-[#45433e]">
            144 Bhatt Estate, Darima,
            <br />
            Mukteshwar, Uttarakhand
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8c8a84]">
            Connect
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/orchard.oasis_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Orchard Oasis on Instagram"
              className="w-11 h-11 rounded-full border border-wire-ink/50 inline-flex items-center justify-center text-wire-ink hover:bg-wire-ink hover:text-[#f8f6f2] transition-colors"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </a>
            <a
              href="https://wa.me/917454806930"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Orchard Oasis on WhatsApp"
              className="w-11 h-11 rounded-full border border-wire-ink/50 inline-flex items-center justify-center text-wire-ink hover:bg-wire-ink hover:text-[#f8f6f2] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Orchard Oasis on Google Maps"
              className="w-11 h-11 rounded-full border border-wire-ink/50 inline-flex items-center justify-center text-wire-ink hover:bg-wire-ink hover:text-[#f8f6f2] transition-colors"
            >
              <MapPin className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </RevealFade>
    </aside>
  );
}
