# James Andrew Smith & Associates — Website

Next.js (App Router) · React · TypeScript · Tailwind CSS · Framer Motion · Lucide React.
Built from `docs/TTAB Website (1).docx`. Visual reference: `design/` (Claude Design canvas source).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and adjust.

## Structure

```
src/
  app/                      Routes only (thin pages, metadata, composition)
    page.tsx                Home
    about/ practice-areas/ (+ [slug]) ttab-representation/
    trademark-infringement/ damages-compensation/ attorneys/
    case-experience/ insights/ (+ [slug]) contact/
    privacy-policy/ legal-disclaimer/ api/contact/
    sitemap.ts robots.ts not-found.tsx layout.tsx globals.css
  components/
    layout/                 Header, Footer, Logo (shared shell)
    ui/                     Button, Section, Heading, Placeholder, Reveal, FaqList, ArchOrnament
    sections/               PageHero, CtaSection, StatsSection, ProcessSteps, InsightsBrowser, LegalPage
      home/                 Hero + homepage-only sections
    cards/                  PracticeAreaCard, ArticleCard, AttorneyProfile
    forms/                  ContactForm
  data/                     ALL content & configuration (no copy hard-coded in pages where avoidable)
    site.ts navigation.ts practice-areas.ts stats.ts attorneys.ts matters.ts articles.ts
    pages/                  ttab.ts infringement.ts damages.ts
  lib/                      utils.ts, metadata.ts
```

## Content rules (from the brief)

- Placeholders are written in `[square brackets]`. Never replace with invented data.
- **Statistics** (`src/data/stats.ts`) are unverified. They render only if `NEXT_PUBLIC_PUBLISH_STATS=true`
  (set in `.env.local` for review; keep `false` in production until the firm approves).
- Attorney credentials, bios, bar admissions, phone, LinkedIn: pending (see `attorneys.ts`, `site.ts`).
- Legal notices, privacy policy and FAQ answers marked `[ ... ]` need attorney review before publication.

## Before launch

- Supply real logo, photographs, bios, telephone, LinkedIn, privacy policy, disclaimers.
- Contact form: set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` in Vercel (see `.env.example`) and add the Resend DNS records at the domain registrar.
- Confirm practice-area list, statistics and the $15M+ recovery categorisation.

## Insights content

`src/data/articles.ts` holds 22 draft articles. Their **topics** were chosen after reviewing two third-party
trademark blogs supplied by the project lead; the **wording is original** (no text copied). All articles are
drafts pending attorney review, with dates left as placeholders. Verify fees and deadlines
against current USPTO guidance before publishing.
