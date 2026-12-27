/**
 * Small, minimal floating dark WhatsApp logo button visible only on mobile viewports.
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
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-wire-bg/94 backdrop-blur-sm border border-wire-ink/25 text-[#1c1b19] shadow-sm hover:bg-[#1c1b19] hover:text-[#faf8f5] hover:border-[#1c1b19] active:scale-95 transition-all duration-200"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-[19px] w-[19px] fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.82 14.01c-.24.68-1.42 1.31-1.96 1.39-.51.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.62-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.34.07.12.07.72-.17 1.4Z" />
        </svg>
      </a>
    </div>
  );
}
