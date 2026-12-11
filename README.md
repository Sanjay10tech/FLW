# Agency website

A single-page marketing site for a software development agency, built with Next.js 16 (App Router), React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis and Lucide React. The design follows the xbow.com language: a dark technical hero with green glow, rounded navigation, monospace type, cream sections and gold accents.

Sections: Home (hero, intro, trust strip), Services, Industries, Our Work, About, How We Work, Testimonials, Careers, Contact, Footer.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build`, `npm start` (serve the production build), `npm run lint`.

## Structure

```
src/
  app/                 layout, page, global styles, icon, API route
    api/contact/       POST handler for the contact form
  components/
    layout/            Navbar, MobileMenu, Footer, Logo, SmoothScroll (Lenis), BackToTop
    sections/          one component per page section, plus ContactForm
    ui/                reusable pieces (Button, Reveal, Parallax, SpotlightCard, Terminal, ...)
  data/                all copy and content as typed data files
  hooks/               useActiveSection, useGsapReveal, useReducedMotion
  lib/                 GSAP/Lenis setup, validation, types, cn helper
scripts/               Playwright screenshot and check script
```

## Verification

`npx tsc --noEmit`, `npm run lint` and `npm run build` pass. A Playwright script checked every section at 1440, 820 and 390 px: no horizontal overflow, no console errors, working navigation, mobile menu and contact form states, and reduced-motion support. Run it with `node scripts/screenshot.mjs` while the dev server is on port 3000; screenshots are saved to `screenshots/`.

## Contact delivery (stub)

`POST /api/contact` validates (shared rules in `src/lib/validation.ts`), rate limits and acknowledges a submission, but **does not deliver it anywhere**: no email, database or CRM receives the message. The server logs one line with a random reference, the budget bucket and the message length. Name, email, company and message text are never logged.

Status codes: 200 accepted (also returned for honeypot hits), 400 invalid JSON, 405 wrong method (`Allow: POST`), 413 body over 10 KB, 415 not `application/json`, 422 field errors, 429 more than 5 requests per minute (`Retry-After: 60`).

To deliver enquiries, replace the block marked `DELIVERY STUB` in `src/app/api/contact/route.ts` with a provider call (Resend, Postmark, SMTP, CRM webhook) and read credentials from environment variables. Until then, the form clearly tells visitors that submissions are not delivered.

Environment variables:

- `NEXT_PUBLIC_SITE_URL`: canonical origin used for metadata, sitemap, robots and JSON-LD (defaults to `http://localhost:3000`).
- `TRUSTED_PROXY_HOPS`: number of reverse proxies in front of the app (1 for Vercel or a single nginx). Rate limiting reads the client address from the proxy-appended end of `X-Forwarded-For`. Unset, the header is ignored because clients can forge it, and all requests share one bucket. The limiter is in memory and per instance; use Redis or KV when running several instances.

## Caveats

- Some portfolio metrics and testimonials are illustrative. Replace them with verified project details before presenting them as factual claims. Social profile links were removed because no real profiles exist; add them back to the footer when they do.
- Hero and About statistic counters render `0` until JavaScript runs (the final values are in the accessible text).
- Images are generated or inline graphics; swap in real project imagery in `public/` as needed.
- This is Next.js 16 with `cacheComponents`. Check `node_modules/next/dist/docs/` before changing routing or caching.
