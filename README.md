# Everpage — Official Product & Legal Website

The official public website for the **Everpage** mobile application, built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

All public routes (`/`, `/privacy`, `/terms`, `/contact`) are statically renderable without authentication and structured for Google OAuth verification and Vercel deployment.

## Routes

- `/` — Public product homepage (Hero, Features, Real-Time Collaboration, Privacy & Control, About, Download CTA)
- `/privacy` — Public Privacy Policy with Google Sign-In disclosures, collaboration data handling, and Table of Contents
- `/terms` — Public Terms of Service with Table of Contents
- `/contact` — Contact & Support directory with an accessible inquiry validation form (preview mode until wired to an email backend)
- `/sitemap.xml` — Generated sitemap driven by `SITE_URL`
- `/robots.txt` — Crawler configuration pointing to `sitemap.xml`

## Project Structure

```text
src/
  app/
    contact/page.tsx       # Contact & support page
    privacy/page.tsx       # Privacy Policy page
    terms/page.tsx         # Terms of Service page
    globals.css            # Warm editorial palette & typography tokens
    icon.svg               # Site favicon
    layout.tsx             # Root layout, Google Fonts, shared metadata
    page.tsx               # Homepage
    robots.ts              # Dynamic robots.txt
    sitemap.ts             # Dynamic sitemap.xml
  components/
    BrandMark.tsx          # Custom SVG journal emblem
    CollaborationMockup.tsx# Real-time shared journal illustration
    ContactForm.tsx        # Accessible form with blur/submit validation
    DownloadAppButton.tsx  # Native <dialog> "Coming Soon" modal trigger
    HeroJournalMockup.tsx  # Editorial open-book hero mockup
    LegalDocumentLayout.tsx# Shared layout + sticky TOC for legal pages
    MotionPrimitives.tsx   # Framer Motion wrappers respecting reduced motion
    SiteFooter.tsx         # 4-column editorial footer
    SiteHeader.tsx         # Responsive header + mobile drawer navigation
  config/
    site.ts                # Centralized SITE_NAME, SITE_URL, emails, legal placeholders
```

## Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Optionally copy `.env.example` to `.env.local` and set your domain:

   ```bash
   cp .env.example .env.local
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Create a production build locally:

   ```bash
   npm run build
   npm run start
   ```

## Deploying to Vercel with a Custom Domain

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Under **Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` = `https://yourdomain.com` (no trailing slash)
4. Under **Project Settings → Domains**, attach your custom domain (e.g. `yourdomain.com`) and configure DNS records as instructed by Vercel.
5. Redeploy so `sitemap.xml`, `robots.txt`, canonical links, and Open Graph metadata reflect your production domain.

## Pre-Production & Google OAuth Verification Checklist

Before submitting to Google OAuth verification or launching publicly, review and replace every placeholder below:

1. **Centralized Site Config (`src/config/site.ts`)**
   - `SITE_URL` (or `NEXT_PUBLIC_SITE_URL` env var): Replace `https://YOURDOMAIN.com` with your live HTTPS domain.
   - `HELLO_EMAIL`: Replace `hello@YOURDOMAIN.com`.
   - `SUPPORT_EMAIL`: Replace `support@YOURDOMAIN.com`.
   - `PRIVACY_EMAIL`: Replace `privacy@YOURDOMAIN.com`.
   - `LEGAL_ENTITY_NAME`: Replace `[LEGAL_ENTITY_NAME]` with your registered company or developer entity name.
   - `LEGAL_BUSINESS_ADDRESS`: Replace `[COMPANY_REGISTERED_ADDRESS]`.
   - `LEGAL_JURISDICTION`: Replace `[GOVERNING_JURISDICTION]`.
   - `LEGAL_MINIMUM_AGE`: Replace `[MINIMUM_AGE — e.g., 13 or 16 depending on jurisdiction]`.
   - `POLICY_LAST_UPDATED`: Update to the publication date when finalized.

2. **Privacy Policy (`src/app/privacy/page.tsx`)**
   - Confirm exact Google OAuth scopes requested by the mobile app (e.g., `openid`, `email`, `profile`).
   - Replace `[CLOUD_AND_BACKEND_HOSTING_PROVIDER]` and `[HOSTING_REGION]`.
   - Replace `[AUTH_BACKEND_PROVIDER]`, `[DATABASE_AND_REALTIME_PROVIDER]`, `[WEBSITE_HOSTING_PROVIDER]`, and `[CRASH_REPORTING_OR_ANALYTICS_PROVIDER]`.
   - Confirm and document `[TO CONFIRM]` items: supported sign-in methods, offline caching, supported media/attachment types, account deletion flow (`[DELETION_WINDOW]`), and `[BACKUP_RETENTION_PERIOD]`.
   - Verify all data storage/security statements match your real implementation (do not add unimplemented claims such as end-to-end encryption).

3. **Terms of Service (`src/app/terms/page.tsx`)**
   - Have a qualified attorney review and approve the final Terms of Service (currently marked as an unreviewed draft).
   - Replace `[INFRASTRUCTURE_AND_BACKEND_PROVIDERS]` and finalize shared-journal ownership rules on account deletion.

4. **Contact Form Backend (`src/components/ContactForm.tsx`)**
   - Connect `submitContactInquiry()` to a real API route (e.g., `POST /api/contact` using Resend, Postmark, or SendGrid) and remove the preview-mode notice.

5. **App Store / Google Play Links (`src/components/DownloadAppButton.tsx`)**
   - Once the iOS and Android builds are published, replace the "Coming Soon" modal with live store badges and links.
