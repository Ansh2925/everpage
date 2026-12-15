"use client";

import React, { useId, useRef, useState } from "react";
import { CheckCircle2, Mail, AlertCircle } from "lucide-react";
import {
  HELLO_EMAIL,
  PRIVACY_EMAIL,
  SITE_NAME,
  SUPPORT_EMAIL,
} from "@/config/site";

export type InquiryTopic = "general" | "support" | "privacy" | "feedback";

interface FormValues {
  name: string;
  email: string;
  topic: InquiryTopic;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const TOPIC_OPTIONS: {
  value: InquiryTopic;
  label: string;
  targetEmail: string;
}[] = [
  {
    value: "general",
    label: "General Inquiry",
    targetEmail: HELLO_EMAIL,
  },
  {
    value: "support",
    label: "Technical Support",
    targetEmail: SUPPORT_EMAIL,
  },
  {
    value: "privacy",
    label: "Privacy Request",
    targetEmail: PRIVACY_EMAIL,
  },
  {
    value: "feedback",
    label: "Feedback & Suggestions",
    targetEmail: HELLO_EMAIL,
  },
];

function validateField(
  field: keyof FormValues,
  value: string
): string | undefined {
  const trimmed = value.trim();

  if (field === "name") {
    if (!trimmed) return "Please enter your name.";
    if (trimmed.length < 2) return "Name must be at least 2 characters.";
  }

  if (field === "email") {
    if (!trimmed) return "Please enter your email address.";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      return "Please enter a valid email address (for example, name@example.com).";
    }
  }

  if (field === "message") {
    if (!trimmed) return "Please write a brief message.";
    if (trimmed.length < 10) {
      return "Please include at least 10 characters so we can assist you.";
    }
  }

  return undefined;
}

/**
 * Contact & support form with accessible blur/submit validation.
 *
 * BACKEND INTEGRATION POINT:
 * Replace `submitContactInquiry` below with a `fetch('/api/contact', { method: 'POST', ... })`
 * call backed by your email provider (e.g., Resend, Postmark, SendGrid, or SES)
 * before deploying to production.
 */
async function submitContactInquiry(payload: FormValues): Promise<{
  mode: "preview";
  payload: FormValues;
}> {
  // Placeholder preview handler — no email is dispatched until a backend endpoint is wired.
  return { mode: "preview", payload };
}

export function ContactForm() {
  const headingId = useId();
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    topic: "general",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<FormValues | null>(null);

  const selectedTopic =
    TOPIC_OPTIONS.find((item) => item.value === values.topic) ??
    TOPIC_OPTIONS[0];

  const handleChange = (
    field: keyof FormValues,
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    // Clear existing error immediately once the user begins correcting the field
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleBlur = (field: "name" | "email" | "message") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[field] = err;
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    const fieldsToCheck: ("name" | "email" | "message")[] = [
      "name",
      "email",
      "message",
    ];

    for (const field of fieldsToCheck) {
      const err = validateField(field, values[field]);
      if (err) nextErrors[field] = err;
    }

    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContactInquiry(values);
      setSubmittedPayload(result.payload);
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `[${selectedTopic.label}] Message from ${values.name || `${SITE_NAME} User`}`
  );
  const mailtoBody = encodeURIComponent(values.message);

  if (submittedPayload) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-border-strong bg-card p-7 shadow-xs sm:p-9"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-tint text-accent-dark">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-5 font-serif text-2xl font-medium text-ink sm:text-3xl">
          Inquiry validated (preview mode)
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          Your message passed validation, and no automated email was sent because
          a backend mail endpoint is not yet connected on this static
          deployment. To send your message directly right now, use your email
          client below:
        </p>

        <div className="mt-6 rounded-2xl border border-border-paper bg-cream/65 p-4 text-sm text-ink-secondary">
          <p>
            <strong className="font-semibold text-ink">Topic:</strong>{" "}
            {selectedTopic.label}
          </p>
          <p className="mt-1">
            <strong className="font-semibold text-ink">Recipient:</strong>{" "}
            {selectedTopic.targetEmail}
          </p>
          <p className="mt-1">
            <strong className="font-semibold text-ink">From:</strong>{" "}
            {submittedPayload.name} ({submittedPayload.email})
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${selectedTopic.targetEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent-dark"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open in Email App
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedPayload(null);
              setValues({ name: "", email: "", topic: "general", message: "" });
              setTouched({});
              setErrors({});
            }}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-cream"
          >
            Write another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={headingId}
      className="rounded-3xl border border-border-paper bg-card p-6 shadow-xs sm:p-9"
    >
      <h2
        id={headingId}
        className="font-serif text-2xl font-medium text-ink sm:text-3xl"
      >
        Send us a message
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
        Use this form to prepare an inquiry. Note: automated email delivery
        requires connecting a backend endpoint before launch (see{" "}
        <code className="rounded bg-cream px-1.5 py-0.5 text-xs text-ink">
          src/components/ContactForm.tsx
        </code>
        ).
      </p>

      <div className="mt-7 space-y-6">
        {/* Topic Radio Group */}
        <fieldset>
          <legend className="text-sm font-semibold text-ink">
            What can we help you with?
          </legend>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {TOPIC_OPTIONS.map((option) => {
              const checked = values.topic === option.value;
              return (
                <label
                  key={option.value}
                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors ${
                    checked
                      ? "border-accent bg-cream/85 font-medium text-ink"
                      : "border-border-paper bg-paper text-ink-secondary hover:border-border-strong"
                  }`}
                >
                  <input
                    type="radio"
                    name="topic"
                    value={option.value}
                    checked={checked}
                    onChange={() => handleChange("topic", option.value)}
                    className="h-4 w-4 accent-[#5b3e28]"
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Full Name */}
        <div>
          <label
            htmlFor={nameId}
            className="block text-sm font-semibold text-ink"
          >
            Full name <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <input
            ref={nameRef}
            id={nameId}
            name="name"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            aria-invalid={Boolean(errors.name) || undefined}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
            className={`mt-2 block min-h-12 w-full rounded-2xl border bg-paper px-4 py-3 text-base text-ink transition-colors placeholder:text-ink-muted ${
              touched.name && errors.name
                ? "border-[#9e3329]"
                : "border-border-strong"
            }`}
            placeholder="Your name"
          />
          {errors.name && (
            <p
              id={`${nameId}-error`}
              className="mt-2 flex items-center gap-1.5 text-sm text-[#8a261d]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor={emailId}
            className="block text-sm font-semibold text-ink"
          >
            Email address{" "}
            <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <input
            ref={emailRef}
            id={emailId}
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(errors.email) || undefined}
            aria-describedby={errors.email ? `${emailId}-error` : undefined}
            className={`mt-2 block min-h-12 w-full rounded-2xl border bg-paper px-4 py-3 text-base text-ink transition-colors placeholder:text-ink-muted ${
              touched.email && errors.email
                ? "border-[#9e3329]"
                : "border-border-strong"
            }`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <p
              id={`${emailId}-error`}
              className="mt-2 flex items-center gap-1.5 text-sm text-[#8a261d]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor={messageId}
            className="block text-sm font-semibold text-ink"
          >
            Message <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <p id={`${messageId}-hint`} className="mt-1 text-xs text-ink-muted">
            Minimum 10 characters. Please avoid sharing sensitive personal
            details.
          </p>
          <textarea
            ref={messageRef}
            id={messageId}
            name="message"
            required
            rows={5}
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            aria-invalid={Boolean(errors.message) || undefined}
            aria-describedby={
              errors.message
                ? `${messageId}-hint ${messageId}-error`
                : `${messageId}-hint`
            }
            className={`mt-2 block w-full rounded-2xl border bg-paper px-4 py-3 text-base text-ink transition-colors placeholder:text-ink-muted ${
              touched.message && errors.message
                ? "border-[#9e3329]"
                : "border-border-strong"
            }`}
            placeholder="Tell us how we can help..."
          />
          {errors.message && (
            <p
              id={`${messageId}-error`}
              className="mt-2 flex items-center gap-1.5 text-sm text-[#8a261d]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-ink px-7 py-3 text-sm font-medium text-paper shadow-sm transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Validating..." : "Prepare Inquiry"}
          </button>

          <a
            href={`mailto:${selectedTopic.targetEmail}`}
            className="inline-flex min-h-11 items-center text-sm font-medium text-accent-dark underline underline-offset-4 hover:text-ink"
          >
            Or email {selectedTopic.targetEmail} directly
          </a>
        </div>
      </div>
    </form>
  );
}
