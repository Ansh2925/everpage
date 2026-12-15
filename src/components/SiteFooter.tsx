import React from "react";
import Link from "next/link";
import {
  FOOTER_COLUMNS,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/config/site";
import { BrandMark } from "./BrandMark";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-paper bg-cream/65">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & description */}
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
            >
              <BrandMark className="h-8 w-8 shrink-0" />
              <span className="font-serif text-2xl font-medium tracking-tight">
                {SITE_NAME}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-secondary">
              {SITE_DESCRIPTION}
            </p>
          </div>

          {/* Column 2: Product */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COLUMNS.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-8 items-center text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COLUMNS.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-8 items-center text-sm text-ink-secondary transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
              Support
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_COLUMNS.support.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("mailto:") ? (
                    <a
                      href={link.href}
                      className="inline-flex min-h-8 items-center break-all text-sm text-ink-secondary transition-colors hover:text-ink"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="inline-flex min-h-8 items-center text-sm text-ink-secondary transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-paper pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>&copy; 2026 {SITE_NAME}. All rights reserved.</p>
          <p>
            Public product &amp; policy pages for {SITE_NAME} mobile app.
          </p>
        </div>
      </div>
    </footer>
  );
}
