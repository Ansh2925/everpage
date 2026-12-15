"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Lock, Feather, Bookmark } from "lucide-react";
import { FloatingElement } from "./MotionPrimitives";

/**
 * Editorial 3D-layered open journal spread and mobile companion card.
 */
export function HeroJournalMockup() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-lg select-none lg:max-w-none">
      {/* Soft warm shadow halo behind the book */}
      <div
        aria-hidden="true"
        className="absolute -inset-x-6 -inset-y-4 rounded-[2.5rem] bg-gradient-to-br from-beige/70 via-cream/40 to-transparent blur-2xl"
      />

      <FloatingElement amplitude={6} duration={6.5}>
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Outer bound cover edge */}
          <div className="relative rounded-[1.75rem] border border-border-strong/90 bg-[#dfd3c0] p-2.5 shadow-[0_26px_60px_-20px_rgba(62,43,28,0.22)] sm:p-3.5">
            {/* Inner open journal spread */}
            <div className="relative grid overflow-hidden rounded-[1.25rem] border border-border-paper bg-card sm:grid-cols-12">
              {/* Bookmark ribbon */}
              <div
                aria-hidden="true"
                className="absolute right-7 top-0 z-10 h-11 w-4 rounded-b-sm bg-accent shadow-xs"
              >
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-card [clip-path:polygon(0_100%,50%_0,100%_100%)]" />
              </div>

              {/* Left page: Index & quiet metadata */}
              <div className="relative border-b border-border-paper bg-cream/55 p-5 sm:col-span-5 sm:border-b-0 sm:border-r sm:p-6">
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-widest text-ink-muted">
                  <span>Volume 04</span>
                  <span className="inline-flex items-center gap-1 text-accent-dark">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Private
                  </span>
                </div>

                <div className="mt-5">
                  <p className="font-serif text-lg font-medium leading-snug text-ink">
                    Quiet Mornings &amp; Field Notes
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    18 entries · Updated today
                  </p>
                </div>

                <div className="mt-6 space-y-2.5">
                  <div className="rounded-xl border border-border-paper bg-card p-3 shadow-2xs">
                    <p className="text-[11px] font-medium text-accent">
                      Dec 15
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-ink">
                      First light from the studio window
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-paper/70 bg-paper/80 p-3">
                    <p className="text-[11px] font-medium text-ink-muted">
                      Dec 12
                    </p>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      Books to revisit this winter
                    </p>
                  </div>
                  <div className="rounded-xl border border-border-paper/70 bg-paper/80 p-3">
                    <p className="text-[11px] font-medium text-ink-muted">
                      Dec 08
                    </p>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      Sunday walk along the river
                    </p>
                  </div>
                </div>
              </div>

              {/* Center spine shadow on tablet/desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-[41.666%] hidden w-6 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#cabba4]/25 to-transparent sm:block"
              />

              {/* Right page: Active journal canvas */}
              <div className="paper-ruled relative p-5 sm:col-span-7 sm:p-7">
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <Feather className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Tuesday · 7:40 AM</span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-medium tracking-tight text-ink sm:text-2xl">
                  Slowing down before the week begins
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Made coffee while the street was still quiet. Putting a few
                  half-formed ideas onto paper makes the whole day feel less
                  rushed.
                </p>

                {/* Embedded canvas element */}
                <div className="mt-5 rounded-2xl border border-border-paper bg-paper/95 p-3.5 shadow-xs">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent-tint text-accent-dark">
                        <Bookmark className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-ink">
                          Weekly intention note
                        </p>
                        <p className="text-[11px] text-ink-muted">
                          Canvas card · Text &amp; sketch block
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                      Pinned
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border-paper/80 pt-3 text-[11px] text-ink-muted">
                  <span>Personal Journal</span>
                  <span>Synced to your account</span>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle floating companion tag */}
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-border-paper bg-card/95 px-4 py-3 shadow-sm sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0 sm:w-72">
            <div>
              <p className="text-xs font-semibold text-ink">
                Flexible Page Canvas
              </p>
              <p className="text-[11px] text-ink-muted">
                Combine writing, notes, and visual blocks
              </p>
            </div>
            <span className="rounded-full bg-accent-tint px-2.5 py-1 text-[11px] font-medium text-accent-dark">
              Mobile App
            </span>
          </div>
        </motion.div>
      </FloatingElement>
    </div>
  );
}
