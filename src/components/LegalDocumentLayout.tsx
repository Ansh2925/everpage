import React from "react";
import { AlertCircle } from "lucide-react";

export interface TocItem {
  id: string;
  title: string;
}

interface LegalDocumentLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  prePublicationNotice: string;
  toc: TocItem[];
  children: React.ReactNode;
}

export function LegalDocumentLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  prePublicationNotice,
  toc,
  children,
}: LegalDocumentLayoutProps) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
      {/* Page header */}
      <header className="max-w-3xl border-b border-border-paper pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          {badge}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
          {subtitle}
        </p>
        <p className="mt-4 text-sm font-medium text-ink-muted">
          Last Updated: <time dateTime="2026-12-15">{lastUpdated}</time>
        </p>

        {/* Pre-publication review notice */}
        <aside
          aria-label="Pre-publication review notice"
          className="mt-6 flex gap-3.5 rounded-2xl border border-border-strong bg-cream/85 p-4 text-sm leading-relaxed text-ink-secondary sm:p-5"
        >
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-ink">
              Pre-Publication Notice &amp; Placeholders
            </p>
            <p className="mt-1">{prePublicationNotice}</p>
          </div>
        </aside>
      </header>

      {/* Content + Sticky Table of Contents */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-4">
          <nav
            aria-label="Table of contents"
            className="rounded-3xl border border-border-paper bg-card p-5 shadow-xs lg:sticky lg:top-24 lg:p-6"
          >
            <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-muted">
              On this page
            </h2>
            <ol className="mt-4 space-y-1.5 text-sm">
              {toc.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex min-h-9 items-baseline gap-2.5 rounded-xl px-2.5 py-1.5 text-ink-secondary transition-colors hover:bg-cream hover:text-ink"
                  >
                    <span className="w-5 shrink-0 text-xs font-medium text-ink-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{item.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="prose-editorial space-y-10 lg:col-span-8">
          {children}
        </article>
      </div>
    </div>
  );
}
