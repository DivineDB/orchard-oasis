import { MapPin } from "lucide-react";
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
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-[17px] h-[17px]"
              >
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.66-.23-.38a9.86 9.86 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.89-9.89 9.89Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
              </svg>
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
