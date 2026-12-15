"use client";

import React, { useId, useRef } from "react";
import Link from "next/link";
import { Smartphone, X, ArrowRight, Sparkles } from "lucide-react";
import { APP_LAUNCH_STATUS, SITE_NAME } from "@/config/site";

interface DownloadAppButtonProps {
  label?: string;
  variant?: "primary" | "secondary" | "header";
  className?: string;
}

export function DownloadAppButton({
  label = "Download App",
  variant = "primary",
  className = "",
}: DownloadAppButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const variantClasses =
    variant === "header"
      ? "inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-5 py-2 text-sm font-medium text-paper shadow-sm transition-colors hover:bg-accent-dark"
      : variant === "secondary"
        ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border-strong bg-card px-6 py-3 text-sm font-medium text-ink shadow-sm transition-colors hover:bg-cream"
        : "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-paper shadow-sm transition-colors hover:bg-accent-dark";

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={`${variantClasses} cursor-pointer ${className}`}
      >
        {label}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descId}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeModal();
          }
        }}
        className="m-auto w-[min(92vw,28rem)] rounded-3xl border border-border-paper bg-card p-0 text-ink shadow-2xl backdrop:bg-ink/35 backdrop:backdrop-blur-xs"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border-paper bg-cream text-accent">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </div>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close download notice"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-cream hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-tint px-3 py-1 text-xs font-medium text-accent-dark">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {APP_LAUNCH_STATUS}
            </span>
            <h2
              id={titleId}
              className="mt-3 font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl"
            >
              {SITE_NAME} for Mobile
            </h2>
            <p
              id={descId}
              className="mt-2.5 text-sm leading-relaxed text-ink-secondary"
            >
              We are putting the finishing touches on the {SITE_NAME} mobile
              application. App Store and Google Play download links will be
              published here at launch.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-border-paper bg-cream/70 p-4 text-xs leading-relaxed text-ink-secondary">
            Want to share feedback, ask about early access, or verify app
            details? Reach out to our team directly.
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={closeModal}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-cream"
            >
              Close
            </button>
            <Link
              href="/contact"
              onClick={closeModal}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent-dark"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
