export const SITE_NAME = "Everpage";

/**
 * Centralized public site URL.
 * Replace https://YOURDOMAIN.com or set NEXT_PUBLIC_SITE_URL in your deployment environment.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://YOURDOMAIN.com"
).replace(/\/+$/, "");

export const HELLO_EMAIL = "hello@YOURDOMAIN.com";
export const SUPPORT_EMAIL = "support@YOURDOMAIN.com";
export const PRIVACY_EMAIL = "privacy@YOURDOMAIN.com";

/**
 * Legal entity placeholders — must be finalized before production and Google OAuth verification.
 */
export const LEGAL_ENTITY_NAME = "[LEGAL_ENTITY_NAME]";
export const LEGAL_BUSINESS_ADDRESS = "[COMPANY_REGISTERED_ADDRESS]";
export const LEGAL_JURISDICTION = "[GOVERNING_JURISDICTION]";
export const LEGAL_MINIMUM_AGE = "[MINIMUM_AGE — e.g., 13 or 16 depending on jurisdiction]";

export const POLICY_LAST_UPDATED = "December 15, 2026";
export const APP_LAUNCH_STATUS = "Coming soon to iOS & Android";

export const SITE_DESCRIPTION =
  "A calm, editorial digital journal for capturing personal thoughts, organizing memories on flexible pages, and collaborating with people you trust in real time.";

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Features", href: "/#features" },
  { label: "About", href: "/#about" },
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS = {
  product: [
    { label: "Features", href: "/#features" },
    { label: "About", href: "/#about" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
  support: [
    { label: "Contact", href: "/contact" },
    { label: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
  ],
} as const;
