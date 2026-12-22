import Link from "next/link";

/**
 * Simple 3-column wireframe footer:
 * 1) Brand + short line
 * 2) Navigation links
 * 3) Contact & location
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-wire-border bg-wire-bg">
      <div className="wire-container py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: Brand + Short Line */}
        <div className="space-y-2">
          <p className="text-base font-semibold text-wire-ink">
            Orchard Oasis Mukteshwar
          </p>
          <p className="text-sm text-wire-muted max-w-xs">
            [Short 1-line description of the homestay and orchard setting.]
          </p>
        </div>

        {/* Column 2: Navigation Links */}
        <nav aria-label="Footer" className="space-y-2">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            Navigation
          </p>
          <ul className="space-y-1.5 text-sm">
            <li>
              <Link href="/" className="text-wire-ink hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link href="/stay" className="text-wire-ink hover:underline">
                The Stay
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-wire-ink hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link href="/explore" className="text-wire-ink hover:underline">
                Explore
              </Link>
            </li>
            <li>
              <Link href="/inquire" className="text-wire-ink hover:underline">
                Inquire
              </Link>
            </li>
          </ul>
        </nav>

        {/* Column 3: Contact & Location */}
        <div className="space-y-2 text-sm">
          <p className="text-xs uppercase tracking-wider text-wire-muted font-semibold">
            Contact &amp; Location
          </p>
          <p className="text-wire-ink">
            <a
              href="mailto:orchardoasismkt@gmail.com"
              className="hover:underline"
            >
              orchardoasismkt@gmail.com
            </a>
          </p>
          <p className="text-wire-muted">[Phone / WhatsApp number slot]</p>
          <p className="text-wire-muted">[Mukteshwar, Nainital, Uttarakhand]</p>
        </div>
      </div>

      <div className="border-t border-wire-border">
        <div className="wire-container py-4 text-xs text-wire-muted flex flex-col sm:flex-row justify-between gap-2">
          <span>© 2026 Orchard Oasis Mukteshwar</span>
          <span>[Wireframe Skeleton — Structural Template]</span>
        </div>
      </div>
    </footer>
  );
}

