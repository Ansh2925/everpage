import type { Metadata } from "next";
import { Mail, LifeBuoy, ShieldCheck, MessageSquareHeart } from "lucide-react";
import {
  HELLO_EMAIL,
  PRIVACY_EMAIL,
  SITE_NAME,
  SITE_URL,
  SUPPORT_EMAIL,
} from "@/config/site";
import { ContactForm } from "@/components/ContactForm";
import { PageTransition, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Support",
  description: `Contact ${SITE_NAME} for general inquiries, technical support, privacy requests, or product feedback.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact & Support | ${SITE_NAME}`,
    description: `Reach the ${SITE_NAME} team for support, privacy requests, and feedback.`,
    url: `${SITE_URL}/contact`,
  },
};

const CONTACT_CHANNELS = [
  {
    title: "General Inquiries",
    description:
      "Questions about the app, press mentions, or upcoming release plans.",
    email: HELLO_EMAIL,
    icon: Mail,
  },
  {
    title: "Technical Support",
    description:
      "Help with your account, journal sync, invitations, or permissions.",
    email: SUPPORT_EMAIL,
    icon: LifeBuoy,
  },
  {
    title: "Privacy Requests",
    description:
      "Questions about our Privacy Policy, Google Sign-In data, or account deletion.",
    email: PRIVACY_EMAIL,
    icon: ShieldCheck,
  },
  {
    title: "Feedback & Suggestions",
    description:
      "Ideas for journal page blocks, collaboration workflows, or accessibility.",
    email: HELLO_EMAIL,
    icon: MessageSquareHeart,
  },
] as const;

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <header className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Contact &amp; Support
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            We&apos;d love to hear from you.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
            Whether you need technical support, have a privacy question, or want
            to share feedback on {SITE_NAME}, reach out to the right team below.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Contact Channels */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {CONTACT_CHANNELS.map((channel, index) => {
              const Icon = channel.icon;
              return (
                <Reveal key={channel.title} delay={index * 0.05}>
                  <section className="rounded-3xl border border-border-paper bg-card p-6 shadow-xs">
                    <div className="flex items-start gap-4">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border-paper bg-cream text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-serif text-xl font-medium text-ink">
                          {channel.title}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          {channel.description}
                        </p>
                        <a
                          href={`mailto:${channel.email}`}
                          className="mt-3 inline-flex min-h-9 items-center break-all text-sm font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
                        >
                          {channel.email}
                        </a>
                      </div>
                    </div>
                  </section>
                </Reveal>
              );
            })}
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
