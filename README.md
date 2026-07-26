# Personal Engineering Platform

A DevOps & Cloud Engineering portfolio platform, built on Next.js 16 (App
Router, static export) — not a traditional portfolio page, but a foundation
every future project gets wired into.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Architecture

- **Content layer** (`lib/content/`) — a `ContentLoader` interface with a
  mock GitHub-backed implementation. Every project's docs, decisions,
  diagrams, and screenshots flow through this, never a hardcoded array.
- **Service layer** (`lib/services/`) — Jenkins, Nexus, GitHub API, and
  YouTube, each behind an interface with a mock implementation. Swapping
  a mock for a real implementation later requires zero UI changes — see
  `lib/services/registry.ts` and `NEXT_PUBLIC_SERVICE_MODE` in `.env.local`.
- **Design system** (`components/ui/`) — reusable primitives (Button, Card,
  Pill, AsyncBoundary, Skeleton, etc.) used consistently across every page.

## Building for deployment

```bash
npm run build
npx serve out
```

This produces a static export in `out/` — every route as its own real HTML
file — ready for S3 + CloudFront. See the deployment guide for the full
walkthrough.

## Known placeholders still to fill in

- GitHub username/URLs in the Contact page and project repo links
- `public/resume.pdf` — the Resume page links to this but it doesn't exist yet
- `.env.production`'s `NEXT_PUBLIC_API_BASE_URL` domain — worth reconsidering
  before it's relied on further (see project discussion)
