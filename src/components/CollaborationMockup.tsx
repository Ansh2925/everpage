"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Users, ShieldCheck, Check } from "lucide-react";

/**
 * Product mockup illustrating real-time collaborative journaling and permissions.
 */
export function CollaborationMockup() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-beige/60 via-cream/30 to-transparent blur-xl"
      />

      <div className="relative overflow-hidden rounded-3xl border border-border-strong/80 bg-card shadow-[0_22px_50px_-18px_rgba(62,43,28,0.16)]">
        {/* Top bar of shared journal */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-paper bg-cream/70 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-paper bg-card text-accent">
              <Users className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-serif text-base font-medium text-ink">
                Autumn Trip — Shared Journal
              </p>
              <p className="text-xs text-ink-muted">
                3 collaborators · Real-time sync
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-border-paper bg-card px-3 py-1 text-xs font-medium text-ink-secondary">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Invite-only</span>
          </div>
        </div>

        {/* Page canvas */}
        <div className="paper-dots space-y-4 p-5 sm:p-6">
          {/* Entry block 1 */}
          <div className="rounded-2xl border border-border-paper bg-card p-4 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-paper">
                  M
                </span>
                <span className="text-xs font-medium text-ink">Maya</span>
              </div>
              <span className="text-[11px] text-ink-muted">Owner · Can edit</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Found the tiny bookshop off the main square before the rain
              started. Adding the afternoon notes below for everyone.
            </p>
          </div>

          {/* Entry block 2 — live editing indicator */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0.92 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl border border-accent/45 bg-[#fcf9f3] p-4 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#5b3e28] text-[11px] font-semibold text-paper">
                  L
                </span>
                <span className="text-xs font-medium text-ink">Liam</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-tint px-2 py-0.5 text-[10px] font-medium text-accent-dark">
                  Editing now
                </span>
              </div>
              <span className="text-[11px] text-ink-muted">Editor</span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-ink">
              &ldquo;Saved the bakery address and our train tickets for tomorrow
              morning&rdquo;
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-4 w-0.5 align-middle bg-accent"
              />
            </p>
          </motion.div>

          {/* Collaborator permissions bar */}
          <div className="rounded-2xl border border-border-paper bg-cream/65 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Journal Access Permissions
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-ink-secondary">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-beige text-[10px] font-semibold text-ink">
                  S
                </span>
                <span>Sofia</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-border-paper bg-card px-2.5 py-1 text-[11px] font-medium text-ink">
                  <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                  Can view
                </span>
                <span className="rounded-full px-2.5 py-1 text-[11px] text-ink-muted">
                  Can edit
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
