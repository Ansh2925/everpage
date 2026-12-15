"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PRIMARY_NAV_ITEMS, SITE_NAME } from "@/config/site";
import { BrandMark } from "./BrandMark";
import { DownloadAppButton } from "./DownloadAppButton";

export function SiteHeader() {
  const pathname = usePathname();
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const mobileMenuOpen = openOnPath === pathname;
  const mobileMenuId = useId();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenOnPath(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border-paper/80 bg-paper/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-full pr-2 text-ink transition-opacity hover:opacity-85"
        >
          <BrandMark className="h-9 w-9 shrink-0" />
          <span className="font-serif text-2xl font-medium tracking-tight">
            {SITE_NAME}
          </span>
        </Link>

        {/* Desktop & tablet inline navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isCurrent =
                item.href !== "/" &&
                !item.href.startsWith("/#") &&
                pathname === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm transition-colors ${
                      isCurrent
                        ? "bg-cream font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4"
                        : "font-medium text-ink-secondary hover:bg-cream/70 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-3">
            <DownloadAppButton variant="header" />
          </div>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuId}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() =>
              setOpenOnPath((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-border-paper bg-card px-3.5 text-sm font-medium text-ink shadow-xs transition-colors hover:bg-cream"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.nav
            id={mobileMenuId}
            aria-label="Mobile"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border-paper bg-card md:hidden"
          >
            <div className="mx-auto max-w-6xl space-y-2 px-5 py-4">
              <ul className="space-y-1">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isCurrent =
                    item.href !== "/" &&
                    !item.href.startsWith("/#") &&
                    pathname === item.href;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isCurrent ? "page" : undefined}
                        onClick={() => setOpenOnPath(null)}
                        className={`flex min-h-12 items-center justify-between rounded-2xl px-4 py-3 text-base transition-colors ${
                          isCurrent
                            ? "bg-cream font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4"
                            : "font-medium text-ink-secondary hover:bg-cream/60 hover:text-ink"
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="pt-2">
                <DownloadAppButton
                  variant="primary"
                  className="w-full"
                />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
