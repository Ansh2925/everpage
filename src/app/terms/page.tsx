import type { Metadata } from "next";
import Link from "next/link";
import {
  LEGAL_BUSINESS_ADDRESS,
  LEGAL_ENTITY_NAME,
  LEGAL_JURISDICTION,
  LEGAL_MINIMUM_AGE,
  POLICY_LAST_UPDATED,
  SITE_NAME,
  SITE_URL,
  SUPPORT_EMAIL,
} from "@/config/site";
import { LegalDocumentLayout, type TocItem } from "@/components/LegalDocumentLayout";
import { PageTransition } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_NAME}, covering user accounts, ownership of journal content, collaborative permissions, and acceptable use.`,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: `Terms of Service | ${SITE_NAME}`,
    description: `Terms of Service for ${SITE_NAME} mobile application.`,
    url: `${SITE_URL}/terms`,
  },
};

const TOC: TocItem[] = [
  { id: "acceptance-of-terms", title: "Acceptance of Terms" },
  { id: "eligibility", title: "Eligibility" },
  { id: "user-accounts", title: "User Accounts" },
  { id: "account-security", title: "Account Security" },
  { id: "acceptable-use", title: "Acceptable Use" },
  { id: "user-generated-content", title: "User-Generated Content" },
  { id: "ownership-of-content", title: "Ownership of Journal Content" },
  { id: "collaborative-journals", title: "Collaborative Journals" },
  { id: "user-permissions", title: "User Permissions" },
  { id: "third-party-services", title: "Third-Party Services" },
  { id: "service-availability", title: "Service Availability" },
  { id: "suspension-termination", title: "Account Suspension and Termination" },
  { id: "limitation-of-liability", title: "Limitation of Liability" },
  { id: "changes-to-terms", title: "Changes to Terms" },
  { id: "contact-information", title: "Contact Information" },
];

export default function TermsOfServicePage() {
  return (
    <PageTransition>
      <LegalDocumentLayout
        badge="Legal Terms"
        title="Terms of Service"
        subtitle={`These Terms of Service govern your access to and use of the ${SITE_NAME} mobile application and website.`}
        lastUpdated={POLICY_LAST_UPDATED}
        prePublicationNotice={`This Terms of Service document is a structured draft containing placeholders (${LEGAL_ENTITY_NAME}, ${LEGAL_JURISDICTION}, ${LEGAL_MINIMUM_AGE}, ${SUPPORT_EMAIL}) that require confirmation before launch. It has NOT been reviewed or approved by a lawyer; please consult qualified legal counsel before relying on these terms in production.`}
        toc={TOC}
      >
        <section id="acceptance-of-terms" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            1. Acceptance of Terms
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            By accessing or using {SITE_NAME}, operated by{" "}
            <strong className="font-semibold text-ink">
              {LEGAL_ENTITY_NAME}
            </strong>{" "}
            (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), you
            agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;)
            and our{" "}
            <Link
              href="/privacy"
              className="font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
            >
              Privacy Policy
            </Link>
            . If you do not agree to these Terms, do not use {SITE_NAME}.
          </p>
        </section>

        <section id="eligibility" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            2. Eligibility
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            You must be at least{" "}
            <strong className="font-semibold text-ink">
              {LEGAL_MINIMUM_AGE}
            </strong>{" "}
            and capable of forming a binding agreement under applicable law to
            use {SITE_NAME}. If you use {SITE_NAME} on behalf of another person
            or organization, you confirm that you have authority to accept these
            Terms on their behalf.
          </p>
        </section>

        <section id="user-accounts" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            3. User Accounts
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            To create journals, synchronize entries, and collaborate with other
            users, you must create an account (for example, via Google Sign-In
            or another supported authentication method). You agree to provide
            accurate account information and keep it up to date.
          </p>
        </section>

        <section id="account-security" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            4. Account Security
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            You are responsible for maintaining the confidentiality of your
            sign-in credentials and for activity that occurs under your account.
            Notify us promptly at{" "}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
            >
              {SUPPORT_EMAIL}
            </a>{" "}
            if you suspect unauthorized access to your account.
          </p>
        </section>

        <section id="acceptable-use" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            5. Acceptable Use
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            You agree to use {SITE_NAME} responsibly and lawfully. You must not:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary">
            <li>
              Use the service to store, share, or distribute unlawful, abusive,
              harassing, defamatory, or infringing content.
            </li>
            <li>
              Attempt to bypass access controls, permission checks, or
              authentication mechanisms on private or collaborative journals.
            </li>
            <li>
              Interfere with, disrupt, or overload the service&apos;s servers,
              real-time synchronization, or network infrastructure.
            </li>
            <li>
              Use automated scraping, reverse engineering, or unauthorized API
              access unless expressly permitted.
            </li>
          </ul>
        </section>

        <section id="user-generated-content" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            6. User-Generated Content
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            You are solely responsible for the text, notes, media, and other
            elements you add to your journals (&ldquo;User Content&rdquo;). You
            represent that you have all necessary rights to submit and share
            your User Content within {SITE_NAME}.
          </p>
        </section>

        <section id="ownership-of-content" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            7. Ownership of Journal Content
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            You retain ownership of your User Content. We do not claim
            ownership over your personal or collaborative journal entries. To
            operate the application, you grant {LEGAL_ENTITY_NAME} a limited,
            non-exclusive license to store, process, display, and synchronize
            your User Content solely as needed to provide the {SITE_NAME}{" "}
            service to you and the collaborators you authorize.
          </p>
        </section>

        <section id="collaborative-journals" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            8. Collaborative Journals
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            {SITE_NAME} enables multiple users to collaborate on shared journals
            in real time. When you invite others to a journal or join a shared
            journal, content added to that journal is visible to authorized
            participants, and edits made by collaborators may modify or remove
            shared page elements depending on their assigned role.
          </p>
          <p className="text-base leading-relaxed text-ink-secondary">
            [TO CONFIRM BEFORE PUBLICATION: Clarify what happens to shared
            journals if an owner deletes their account or leaves a shared
            notebook.]
          </p>
        </section>

        <section id="user-permissions" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            9. User Permissions
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            Journal owners control who is invited to their journals and what
            permission level (such as view-only or edit access) each
            collaborator receives. You are responsible for reviewing who you
            invite and updating permissions if your sharing preferences change.
          </p>
        </section>

        <section id="third-party-services" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            10. Third-Party Services
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            {SITE_NAME} may integrate third-party services, such as Google
            Sign-In for authentication and{" "}
            <strong className="font-semibold text-ink">
              [INFRASTRUCTURE_AND_BACKEND_PROVIDERS]
            </strong>{" "}
            for hosting and synchronization. Your use of third-party sign-in or
            services may also be subject to their respective terms and privacy
            policies.
          </p>
        </section>

        <section id="service-availability" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            11. Service Availability
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            We strive to keep {SITE_NAME} reliable, but the service is provided
            on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis.
            Features, synchronization behavior, or availability may be updated,
            temporarily interrupted for maintenance, or modified over time.
          </p>
        </section>

        <section id="suspension-termination" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            12. Account Suspension and Termination
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            You may stop using {SITE_NAME} and request account deletion at any
            time. We reserve the right to suspend or terminate accounts that
            violate these Terms, pose a security or abuse risk, or are required
            to be restricted by law.
          </p>
        </section>

        <section id="limitation-of-liability" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            13. Limitation of Liability
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            To the fullest extent permitted under{" "}
            <strong className="font-semibold text-ink">
              {LEGAL_JURISDICTION}
            </strong>
            , {LEGAL_ENTITY_NAME} shall not be liable for indirect, incidental,
            special, consequential, or punitive damages, or for loss of data,
            arising out of or related to your use of {SITE_NAME}. [TO CONFIRM
            WITH LEGAL COUNSEL: Insert jurisdiction-specific warranty disclaimers,
            liability caps, and consumer-rights carve-outs.]
          </p>
        </section>

        <section id="changes-to-terms" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            14. Changes to Terms
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            We may revise these Terms periodically. Updated Terms will be posted
            at{" "}
            <span className="break-all font-mono text-sm text-ink">
              {SITE_URL}/terms
            </span>{" "}
            with a revised &ldquo;Last Updated&rdquo; date. Continued use of{" "}
            {SITE_NAME} after updated Terms take effect indicates your
            acceptance of the changes.
          </p>
        </section>

        <section id="contact-information" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            15. Contact Information
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            If you have questions about these Terms of Service, please reach
            out:
          </p>
          <div className="rounded-2xl border border-border-paper bg-card p-5 text-sm leading-relaxed text-ink-secondary">
            <p>
              <strong className="font-semibold text-ink">Entity:</strong>{" "}
              {LEGAL_ENTITY_NAME}
            </p>
            <p className="mt-1">
              <strong className="font-semibold text-ink">Address:</strong>{" "}
              {LEGAL_BUSINESS_ADDRESS}
            </p>
            <p className="mt-1">
              <strong className="font-semibold text-ink">
                Governing Jurisdiction:
              </strong>{" "}
              {LEGAL_JURISDICTION}
            </p>
            <p className="mt-1">
              <strong className="font-semibold text-ink">Support Email:</strong>{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
              >
                {SUPPORT_EMAIL}
              </a>
            </p>
            <p className="mt-3">
              Additional support options are listed on our{" "}
              <Link
                href="/contact"
                className="font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
              >
                Contact &amp; Support page
              </Link>
              .
            </p>
          </div>
        </section>
      </LegalDocumentLayout>
    </PageTransition>
  );
}
