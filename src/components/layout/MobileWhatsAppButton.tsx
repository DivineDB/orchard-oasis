import Link from "next/link";

/**
 * Simple floating WhatsApp button placeholder visible only on mobile viewports.
 * Uses safe-area insets so it stays clear of device system bars.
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
      <Link
        href="/inquire"
        aria-label="WhatsApp Inquiry"
        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 bg-wire-surface border border-wire-ink text-sm font-medium text-wire-ink shadow-sm"
      >
        [WhatsApp]
      </Link>
    </div>
  );
}

