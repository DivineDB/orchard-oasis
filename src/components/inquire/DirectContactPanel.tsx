import { MapPin, MessageCircle } from "lucide-react";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Orchard+Oasis,+144+Bhatt+Estate,+Darima,+Mukteshwar,+Uttarakhand";

/**
 * INQUIRE SECTION 1 (Left): Editorial Contact Info
 * Mirrors the calm, airy typography and bottom email + social icon stack.
 */
export function DirectContactPanel() {
  return (
    <aside className="flex flex-col justify-between space-y-12 md:space-y-20">
      <div className="space-y-6">
        <h1 className="font-editorial font-normal text-[30px] sm:text-[34px] leading-[1.15] tracking-[-0.015em] text-wire-ink">
          Contact <em className="italic">info</em>
        </h1>

        <p className="font-editorial text-[14.5px] leading-[1.7] text-[#45433e] max-w-[34ch]">
          Use the form to share your dates or ask anything about the stay. We
          usually reply within a few hours—whether you&apos;re planning a quiet
          weekend, a longer retreat, or a family gathering in the hills.
        </p>
      </div>

      <div className="space-y-9">
        <div className="space-y-2">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8c8a84]">
            Email
          </p>
          <a
            href="mailto:orchardoasismkt@gmail.com"
            className="font-editorial text-[15px] text-wire-ink hover:underline underline-offset-4"
          >
            orchardoasismkt@gmail.com
          </a>
        </div>

        <div className="space-y-3">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#8c8a84]">
            Connect
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Orchard Oasis on Instagram"
              className="w-8 h-8 rounded-full border border-wire-ink/55 inline-flex items-center justify-center text-wire-ink hover:bg-wire-ink hover:text-[#f8f6f2] transition-colors"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </a>
            <a
              href="#whatsapp"
              aria-label="Message Orchard Oasis on WhatsApp"
              className="w-8 h-8 rounded-full border border-wire-ink/55 inline-flex items-center justify-center text-wire-ink hover:bg-wire-ink hover:text-[#f8f6f2] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Orchard Oasis on Google Maps"
              className="w-8 h-8 rounded-full border border-wire-ink/55 inline-flex items-center justify-center text-wire-ink hover:bg-wire-ink hover:text-[#f8f6f2] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
