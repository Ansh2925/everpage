import type { Metadata } from "next";
import Link from "next/link";
import {
  LEGAL_BUSINESS_ADDRESS,
  LEGAL_ENTITY_NAME,
  LEGAL_MINIMUM_AGE,
  POLICY_LAST_UPDATED,
  PRIVACY_EMAIL,
  SITE_NAME,
  SITE_URL,
  SUPPORT_EMAIL,
} from "@/config/site";
import { LegalDocumentLayout, type TocItem } from "@/components/LegalDocumentLayout";
import { PageTransition } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME}, explaining how account information, Google Sign-In data, journal content, and collaborative permissions are handled.`,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description: `Privacy Policy for ${SITE_NAME} mobile application.`,
    url: `${SITE_URL}/privacy`,
  },
};

const TOC: TocItem[] = [
  { id: "introduction", title: "Introduction" },
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "account-information", title: "Account Information" },
  { id: "google-authentication", title: "Google Authentication" },
  { id: "journal-content", title: "Journal Content & User-Generated Content" },
  { id: "collaborative-journals", title: "Collaborative Journal Information" },
  { id: "how-we-use-information", title: "How We Use Information" },
  { id: "data-storage-security", title: "Data Storage and Security" },
  { id: "third-party-services", title: "Third-Party Services" },
  { id: "data-sharing", title: "Data Sharing" },
  { id: "user-rights", title: "User Rights" },
  { id: "account-deletion", title: "Account Deletion" },
  { id: "data-retention", title: "Data Retention" },
  { id: "childrens-privacy", title: "Children's Privacy" },
  { id: "changes-to-policy", title: "Changes to This Policy" },
  { id: "contact-information", title: "Contact Information" },
];

export default function PrivacyPolicyPage() {
  return (
    <PageTransition>
      <LegalDocumentLayout
        badge="Legal & Privacy"
        title="Privacy Policy"
        subtitle={`This Privacy Policy describes how ${SITE_NAME} handles personal information, journal content, and collaboration data across the mobile application and website.`}
        lastUpdated={POLICY_LAST_UPDATED}
        prePublicationNotice={`This document contains bracketed placeholders (such as ${LEGAL_ENTITY_NAME}, ${PRIVACY_EMAIL}, and specific infrastructure providers) that must be replaced with your verified company details and exact data-handling practices before publishing or submitting for Google OAuth verification. It has not been reviewed by legal counsel.`}
        toc={TOC}
      >
        <section id="introduction" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            1. Introduction
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            Welcome to {SITE_NAME}, operated by{" "}
            <strong className="font-semibold text-ink">
              {LEGAL_ENTITY_NAME}
            </strong>{" "}
            (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). This
            Privacy Policy explains what information is collected when you use
            the {SITE_NAME} mobile application and this public website (
            <span className="break-all font-mono text-sm text-ink">
              {SITE_URL}
            </span>
            ), how that information is used, and the controls available to you.
          </p>
          <p className="text-base leading-relaxed text-ink-secondary">
            Before releasing {SITE_NAME} publicly, all bracketed placeholders in
            this policy—including legal entity name, registered address, actual
            backend service providers, retention timelines, and support email
            addresses—must be finalized to match your live implementation.
          </p>
        </section>

        <section id="information-we-collect" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            2. Information We Collect
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            Depending on how you use {SITE_NAME}, we may collect the following
            categories of information:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary">
            <li>
              <strong className="font-semibold text-ink">
                Account and profile information
              </strong>{" "}
              provided when you register or sign in (including via Google
              Sign-In).
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Journal content and user-generated elements
              </strong>{" "}
              you create, edit, organize, or synchronize in your personal and
              shared journals.
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Collaboration and permission records
              </strong>{" "}
              such as journal invitations, collaborator lists, and assigned
              access roles.
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Technical and diagnostic data
              </strong>{" "}
              [TO CONFIRM: specify whether device model, OS version, app
              version, IP address, or crash logs are collected, and by which
              provider].
            </li>
          </ul>
        </section>

        <section id="account-information" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            3. Account Information
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            To create and maintain your {SITE_NAME} account, synchronize
            journals across sessions, and identify you to invited collaborators,
            we collect account identifiers such as your display name, email
            address, and a unique user ID. [TO CONFIRM: specify if users can
            also register with email/password, Apple Sign-In, or other sign-in
            methods, and whether profile avatars are stored.]
          </p>
        </section>

        <section id="google-authentication" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            4. Google Authentication
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            If you choose to sign in with Google (Google OAuth), {SITE_NAME}{" "}
            requests only the basic identity information permitted by your
            consent on the Google Sign-In screen. Specifically, this typically
            includes:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary">
            <li>
              Your Google account email address (for account identification and
              journal invitations).
            </li>
            <li>
              Your display name and basic profile information (for displaying
              your name inside your account and to collaborators on shared
              journals).
            </li>
            <li>
              Your Google profile picture URL, if available and included in the
              requested profile scope.
            </li>
            <li>
              A Google-issued authentication token or unique account identifier
              used to verify your sign-in session.
            </li>
          </ul>
          <div className="rounded-2xl border border-border-paper bg-cream/70 p-4 text-sm leading-relaxed text-ink-secondary">
            <strong className="font-semibold text-ink">
              To finalize before Google OAuth verification:
            </strong>{" "}
            Confirm the exact OAuth scopes requested by the mobile app (for
            example,{" "}
            <code className="rounded bg-paper px-1.5 py-0.5 text-xs text-ink">
              openid
            </code>
            ,{" "}
            <code className="rounded bg-paper px-1.5 py-0.5 text-xs text-ink">
              email
            </code>
            ,{" "}
            <code className="rounded bg-paper px-1.5 py-0.5 text-xs text-ink">
              profile
            </code>
            ). {SITE_NAME} does not access your Gmail, Google Drive, Contacts,
            or other Google Workspace data unless explicitly requested and
            disclosed here.
          </div>
        </section>

        <section id="journal-content" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            5. Journal Content &amp; User-Generated Content
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            When you create journals, write entries, or place text and other
            elements onto journal pages, that content may be transmitted to,
            stored in, and synchronized through the application&apos;s backend
            infrastructure so your journals remain accessible and up to date.
          </p>
          <p className="text-base leading-relaxed text-ink-secondary">
            [TO CONFIRM: specify exact content types supported at launch—e.g.,
            text entries, images, drawings, attachments—and whether offline
            local caching is used on the mobile device.]
          </p>
        </section>

        <section id="collaborative-journals" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            6. Collaborative Journal Information
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            When you invite other users to a journal or accept an invitation to
            join a shared journal:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary">
            <li>
              Your name, email or collaborator identifier, and permission level
              (such as viewer or editor) are associated with that shared
              journal.
            </li>
            <li>
              Edits and additions made on a shared journal page are synchronized
              in real time so authorized collaborators can view and contribute
              together.
            </li>
            <li>
              Journal owners and authorized managers can modify collaborator
              permissions or remove collaborators from a shared journal.
            </li>
          </ul>
        </section>

        <section id="how-we-use-information" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            7. How We Use Information
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            We use collected information solely to operate, maintain, and
            improve {SITE_NAME}, including to:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary">
            <li>Authenticate your account and keep your session active.</li>
            <li>
              Store, organize, and synchronize your personal and collaborative
              journals.
            </li>
            <li>
              Deliver real-time collaboration updates and enforce journal
              access permissions.
            </li>
            <li>
              Respond to support requests, privacy inquiries, and feedback.
            </li>
            <li>
              Monitor service reliability, prevent abuse, and troubleshoot
              technical issues.
            </li>
          </ul>
          <p className="text-base leading-relaxed text-ink-secondary">
            We do not sell your personal information or journal content to third
            parties, and we do not use your private journal entries for
            third-party advertising.
          </p>
        </section>

        <section id="data-storage-security" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            8. Data Storage and Security
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            Journal content and account records are stored and synchronized
            using our backend infrastructure hosted by{" "}
            <strong className="font-semibold text-ink">
              [CLOUD_AND_BACKEND_HOSTING_PROVIDER]
            </strong>{" "}
            in{" "}
            <strong className="font-semibold text-ink">
              [HOSTING_REGION — e.g., United States / European Union]
            </strong>
            .
          </p>
          <p className="text-base leading-relaxed text-ink-secondary">
            We apply reasonable administrative and technical safeguards designed
            to protect account access and backend data—such as authenticated API
            requests, access-permission checks on shared journals, and standard
            transport security (HTTPS/TLS) for data in transit. However,{" "}
            <strong className="font-semibold text-ink">
              {SITE_NAME} does not claim end-to-end encryption
            </strong>{" "}
            unless specifically implemented and documented prior to release, and
            no online storage or transmission method can be guaranteed to be
            completely risk-free.
          </p>
          <p className="text-sm text-ink-muted">
            [TO CONFIRM BEFORE PUBLICATION: Document your actual encryption-at-rest
            provider behavior, database security rules, and backup handling
            practices accurately.]
          </p>
        </section>

        <section id="third-party-services" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            9. Third-Party Services
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            {SITE_NAME} relies on third-party infrastructure and service
            providers to run the application and this website. Before publishing
            the production app, replace the placeholders below with the exact
            providers your app integrates:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary">
            <li>
              <strong className="font-semibold text-ink">
                Authentication Provider:
              </strong>{" "}
              Google Sign-In (Google LLC) and{" "}
              <span className="font-medium text-ink">
                [AUTH_BACKEND_PROVIDER — e.g., Firebase Authentication / Supabase
                Auth / Custom Auth]
              </span>
              .
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Database, Storage &amp; Real-Time Sync:
              </strong>{" "}
              <span className="font-medium text-ink">
                [DATABASE_AND_REALTIME_PROVIDER]
              </span>
              .
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Website Hosting:
              </strong>{" "}
              <span className="font-medium text-ink">
                [WEBSITE_HOSTING_PROVIDER — e.g., Vercel Inc.]
              </span>
              .
            </li>
            <li>
              <strong className="font-semibold text-ink">
                Diagnostics / Crash Reporting (if enabled):
              </strong>{" "}
              <span className="font-medium text-ink">
                [CRASH_REPORTING_OR_ANALYTICS_PROVIDER — or state &ldquo;None&rdquo;
                if not used]
              </span>
              .
            </li>
          </ul>
        </section>

        <section id="data-sharing" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            10. Data Sharing
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            We share information only in the following limited situations:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary">
            <li>
              <strong className="font-semibold text-ink">
                With your chosen collaborators:
              </strong>{" "}
              Content inside a collaborative journal is visible to other users
              you invite or who share access to that journal, according to the
              permissions configured for that journal.
            </li>
            <li>
              <strong className="font-semibold text-ink">
                With infrastructure service providers:
              </strong>{" "}
              Trusted technical vendors acting on our behalf (listed in Section
              9) strictly to host, authenticate, store, and synchronize the
              service.
            </li>
            <li>
              <strong className="font-semibold text-ink">
                For legal or safety reasons:
              </strong>{" "}
              When required to comply with applicable law, valid legal process,
              or to protect the rights, property, or safety of users and the
              public.
            </li>
          </ul>
        </section>

        <section id="user-rights" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            11. User Rights
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            You retain control over your account and journal content. Depending
            on your location and applicable law, you may request to:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary">
            <li>Access or review the personal data associated with your account.</li>
            <li>Update or correct inaccurate account details.</li>
            <li>Export or request a copy of your personal journal content.</li>
            <li>
              Adjust sharing permissions or remove collaborators from journals
              you own.
            </li>
            <li>Request deletion of your account and associated data.</li>
          </ul>
          <p className="text-base leading-relaxed text-ink-secondary">
            To submit a privacy request, contact{" "}
            <a
              href={`mailto:${PRIVACY_EMAIL}`}
              className="font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
            >
              {PRIVACY_EMAIL}
            </a>
            . [TO CONFIRM: specify region-specific statutory rights once your
            operating jurisdiction is finalized.]
          </p>
        </section>

        <section id="account-deletion" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            12. Account Deletion
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            You may request deletion of your {SITE_NAME} account{" "}
            <strong className="font-semibold text-ink">
              [TO CONFIRM: via the in-app Account Settings screen and/or by
              emailing {PRIVACY_EMAIL}]
            </strong>
            . When an account is deleted:
          </p>
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-secondary">
            <li>
              Your account profile and private personal journals are scheduled
              for permanent deletion within{" "}
              <strong className="font-semibold text-ink">
                [DELETION_WINDOW — e.g., 30 days]
              </strong>
              .
            </li>
            <li>
              [TO CONFIRM: specify how contributions you made inside shared
              collaborative journals owned by other users are handled—e.g.,
              removed, retained anonymously, or transferred.]
            </li>
          </ul>
        </section>

        <section id="data-retention" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            13. Data Retention
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            We retain account information and journal content for as long as
            your account remains active or as needed to provide the service.
            Backups or system logs may persist for up to{" "}
            <strong className="font-semibold text-ink">
              [BACKUP_RETENTION_PERIOD]
            </strong>{" "}
            before being purged or overwritten, unless a longer retention
            period is required by law.
          </p>
        </section>

        <section id="childrens-privacy" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            14. Children&apos;s Privacy
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            {SITE_NAME} is not directed to children under the age of{" "}
            <strong className="font-semibold text-ink">
              {LEGAL_MINIMUM_AGE}
            </strong>
            , and we do not knowingly collect personal information from children
            under that age. If you believe a child has provided personal
            information without appropriate consent, please contact us at{" "}
            <a
              href={`mailto:${PRIVACY_EMAIL}`}
              className="font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
            >
              {PRIVACY_EMAIL}
            </a>{" "}
            so we can investigate and delete the information if appropriate.
          </p>
        </section>

        <section id="changes-to-policy" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            15. Changes to This Policy
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            We may update this Privacy Policy from time to time as {SITE_NAME}{" "}
            evolves. When we make changes, we will update the &ldquo;Last
            Updated&rdquo; date at the top of this page and, for material
            changes, provide notice within the application or via email where
            appropriate.
          </p>
        </section>

        <section id="contact-information" className="scroll-mt-24 space-y-3">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            16. Contact Information
          </h2>
          <p className="text-base leading-relaxed text-ink-secondary">
            If you have questions about this Privacy Policy or how your data is
            handled, please contact us:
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
                Privacy Inquiries:
              </strong>{" "}
              <a
                href={`mailto:${PRIVACY_EMAIL}`}
                className="font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
              >
                {PRIVACY_EMAIL}
              </a>
            </p>
            <p className="mt-1">
              <strong className="font-semibold text-ink">
                General Support:
              </strong>{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
              >
                {SUPPORT_EMAIL}
              </a>
            </p>
            <p className="mt-3">
              You can also reach us through our{" "}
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
