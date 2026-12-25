"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/stay", label: "The Stay" },
  { href: "/about", label: "About" },
  { href: "/explore", label: "Explore" },
  { href: "/inquire", label: "Inquire" },
] as const;

/**
 * Minimal sticky site header with desktop inline nav and mobile hamburger menu.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-wire-bg border-b border-wire-border">
      <div className="wire-container h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="text-[15px] min-[400px]:text-base sm:text-lg font-semibold tracking-tight text-wire-ink whitespace-nowrap py-2"
          onClick={() => setMobileMenuOpen(false)}
        >
          Orchard Oasis
          <span className="hidden min-[400px]:inline"> Mukteshwar</span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex items-center min-h-[44px] text-sm transition-colors ${
                      isCurrent
                        ? "font-semibold text-wire-ink underline underline-offset-4"
                        : "text-wire-muted hover:text-wire-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3 border border-wire-border bg-wire-surface text-sm text-wire-ink"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-primary-nav"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Menu className="w-4 h-4" aria-hidden="true" />
          )}
          <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {/* Mobile Navigation Drawer/Panel */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile Primary"
          className="md:hidden border-t border-wire-border bg-wire-bg"
        >
          <ul className="wire-container py-3 flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center min-h-[44px] px-2 text-base border-b border-wire-border/50 last:border-b-0 ${
                      isCurrent
                        ? "font-semibold text-wire-ink underline underline-offset-4"
                        : "text-wire-muted hover:text-wire-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

