import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Users,
  LayoutTemplate,
  ShieldCheck,
  FolderHeart,
  Sparkles,
  ArrowRight,
  Lock,
  SlidersHorizontal,
  FileText,
} from "lucide-react";
import { APP_LAUNCH_STATUS, SITE_DESCRIPTION, SITE_NAME } from "@/config/site";
import { HeroJournalMockup } from "@/components/HeroJournalMockup";
import { CollaborationMockup } from "@/components/CollaborationMockup";
import { DownloadAppButton } from "@/components/DownloadAppButton";
import { PageTransition, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Your thoughts deserve a place of their own`,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_NAME} — Your thoughts deserve a place of their own`,
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

const FEATURES = [
  {
    title: "Personal Journaling",
    description: "Write your thoughts and preserve your memories.",
    detail:
      "Create private digital notebooks tailored to daily reflections, travel logs, or quiet creative notes.",
    icon: BookOpen,
  },
  {
    title: "Collaborative Journals",
    description:
      "Create journals with friends and collaborate in real time.",
    detail:
      "Invite partners, family, or close friends into shared journals where everyone can contribute.",
    icon: Users,
  },
  {
    title: "Beautiful Pages",
    description: "Organize your memories with a flexible digital canvas.",
    detail:
      "Arrange text and visual elements freely on calm, distraction-free journal pages built for mobile.",
    icon: LayoutTemplate,
  },
  {
    title: "Privacy & Control",
    description: "Manage who can access and edit your journals.",
    detail:
      "Keep personal journals strictly private, or grant tailored viewing and editing permissions on shared ones.",
    icon: ShieldCheck,
  },
  {
    title: "Organized Memories",
    description: "Keep your journal entries accessible and organized.",
    detail:
      "Structure entries across dedicated journals and pages so meaningful moments remain easy to revisit.",
    icon: FolderHeart,
  },
  {
    title: "Seamless Experience",
    description: "Enjoy a smooth and intuitive journaling experience.",
    detail:
      "Thoughtful typography, responsive pages, and effortless synchronization keep your focus on writing.",
    icon: Sparkles,
  },
] as const;

export default function HomePage() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border-paper/80 bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-border-paper bg-cream/85 px-3.5 py-1.5 text-xs font-medium text-accent-dark">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              {APP_LAUNCH_STATUS}
            </p>

            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Your thoughts deserve a place of their own.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              A personal space to capture your thoughts, preserve memories, and
              create meaningful experiences together.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <DownloadAppButton label="Get Started" variant="primary" />
              <a
                href="#features"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border-strong bg-card px-6 py-3 text-sm font-medium text-ink shadow-xs transition-colors hover:bg-cream"
              >
                Explore Features
                <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border-paper pt-6">
              <div>
                <dt className="text-xs text-ink-muted">Personal</dt>
                <dd className="mt-1 font-serif text-lg font-medium text-ink">
                  Private by default
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Shared</dt>
                <dd className="mt-1 font-serif text-lg font-medium text-ink">
                  Real-time edits
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Pages</dt>
                <dd className="mt-1 font-serif text-lg font-medium text-ink">
                  Flexible canvas
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <HeroJournalMockup />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="scroll-mt-20 border-b border-border-paper/80 bg-cream/45 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Designed for Thoughtful Writing
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                Everything you need to keep your pages meaningful.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                From quiet daily reflection to shared notebooks with people you
                trust, every detail is crafted to stay calm, clear, and yours.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.title} delay={idx * 0.05}>
                  <article className="group flex h-full flex-col rounded-3xl border border-border-paper bg-card p-7 shadow-xs transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border-paper bg-cream text-accent transition-colors group-hover:bg-accent-tint group-hover:text-accent-dark">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-medium text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-ink-secondary">
                      {feature.description}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {feature.detail}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collaboration Section */}
      <section
        id="collaboration"
        className="scroll-mt-20 border-b border-border-paper/80 bg-paper py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <Reveal>
              <CollaborationMockup />
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <Reveal delay={0.08}>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Collaborative Journaling
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                Some memories are better when shared.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                Create a shared journal for a trip, a family milestone, or an
                ongoing creative project. Invite the people you want to write
                with and watch pages come together as updates appear in real
                time.
              </p>

              <ul className="mt-7 space-y-4">
                <li className="flex gap-3.5">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-accent-dark">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Invite collaborators to specific journals
                    </p>
                    <p className="mt-0.5 text-sm text-ink-secondary">
                      Keep most journals personal while choosing exactly which
                      notebooks to share.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3.5">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-accent-dark">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Real-time page updates
                    </p>
                    <p className="mt-0.5 text-sm text-ink-secondary">
                      Multiple contributors can add entries and organize elements
                      on the same journal pages seamlessly.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3.5">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-accent-dark">
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Clear roles and permissions
                    </p>
                    <p className="mt-0.5 text-sm text-ink-secondary">
                      Decide who can view, contribute, or manage collaborators
                      at any time.
                    </p>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section
        id="privacy"
        className="scroll-mt-20 border-b border-border-paper/80 bg-cream/55 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-border-paper bg-card p-8 shadow-sm sm:p-12 lg:p-14">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Privacy &amp; Stewardship
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                    Your memories. Your control.
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                    A journal is personal by nature. {SITE_NAME} is built around
                    clear access controls and transparent data practices so you
                    always know who can see your pages and how your account data
                    is handled.
                  </p>

                  <div className="mt-7">
                    <Link
                      href="/privacy"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong bg-paper px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-cream"
                    >
                      <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                      Read our Privacy Policy
                    </Link>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-2xl border border-border-paper bg-paper p-5">
                    <div className="flex items-center gap-3">
                      <Lock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <h3 className="text-sm font-semibold text-ink">
                        Access belongs to you
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      Personal journals are accessible only to your account
                      unless you explicitly invite collaborators.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border-paper bg-paper p-5">
                    <div className="flex items-center gap-3">
                      <SlidersHorizontal
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <h3 className="text-sm font-semibold text-ink">
                        Configurable shared permissions
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      Journal owners can adjust collaborator permissions or
                      revoke access to shared journals whenever needed.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-border-paper bg-paper p-5">
                    <div className="flex items-center gap-3">
                      <ShieldCheck
                        className="h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <h3 className="text-sm font-semibold text-ink">
                        Transparent data practices
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      Personal data and synced journal content are handled
                      strictly according to our published{" "}
                      <Link
                        href="/privacy"
                        className="font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="scroll-mt-20 border-b border-border-paper/80 bg-paper py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              About {SITE_NAME}
            </p>
            <blockquote className="mt-5 font-serif text-2xl font-normal leading-relaxed tracking-tight text-ink sm:text-3xl lg:text-[2.15rem]">
              &ldquo;{SITE_NAME} is designed to make digital journaling simple,
              beautiful, and meaningful. Whether you are documenting everyday
              moments or creating memories with others, {SITE_NAME} gives your
              thoughts a place to live.&rdquo;
            </blockquote>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-ink-muted">
              <span>Built for calm daily reflection</span>
              <span aria-hidden="true">&middot;</span>
              <span>Crafted for shared storytelling</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA Section */}
      <section
        id="download"
        className="scroll-mt-20 bg-cream/75 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <div className="rounded-[2rem] border border-border-strong/70 bg-card px-6 py-12 shadow-sm sm:px-12 sm:py-16">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                {APP_LAUNCH_STATUS}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-5xl">
                Start preserving what matters.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-secondary">
                {SITE_NAME} is preparing for mobile release. Stay tuned for
                download links, or reach out if you have questions ahead of
                launch.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <DownloadAppButton
                  label="Download App (Coming Soon)"
                  variant="primary"
                />
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-border-strong bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-cream"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
