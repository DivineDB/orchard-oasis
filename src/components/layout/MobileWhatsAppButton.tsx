import { MessageCircle } from "lucide-react";

/**
 * Minimal floating WhatsApp pill visible only on mobile viewports.
 * Opens WhatsApp directly at Orchard Oasis's contact number.
 */
export function MobileWhatsAppButton() {
  return (
    <div
      className="md:hidden fixed z-40"
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
        right: "max(1rem, env(safe-area-inset-right, 0px))",
      }}
    >
      <a
        href="https://wa.me/917454806930"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Orchard Oasis on WhatsApp"
        className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-wire-bg/95 backdrop-blur-sm border border-wire-ink/40 text-[11px] uppercase tracking-[0.14em] font-medium text-wire-ink shadow-sm hover:bg-wire-ink hover:text-wire-surface transition-colors"
      >
        <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
