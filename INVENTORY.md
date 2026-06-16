# INVENTORY — irfan-portfolio

Next.js 16 (App Router), Tailwind v4, framer-motion. Content is centralized in
`lib/resume.ts` (single source of truth), `lib/about.ts`, `lib/playground.ts`,
and `content/blog/*.md`. Legend: ☐ not started · ◐ in progress · ✓ done · ✗ removed.

## Routes (discovered via app/ tree, navItems, sitemap)
/ , /about , /projects , /projects/[slug] , /blog , /blog/[slug] , /contact ,
/playground (REMOVING). Plus OG images, sitemap, robots, image-sitemap, api/contact.

---

## Shared / global
- ✓ `lib/resume.ts` — profile, metrics, skills, techEcosystem, experience, projects, caseStudies, services, expertise, process, education, faqs, navItems, achievements, languages, testimonials. (Owner: Arqam → Irfan)
- ✓ `lib/about.ts` — principles, strengths, workingStyle, journey, curiosities.
- ✓ `lib/metadata.ts` — siteUrl, baseMetadata, keywords, pageMetadata().
- ✓ `lib/jsonld.tsx` — person/website/contact/faq JSON-LD (knowsAbout, image, address).
- ✓ `lib/og.tsx` — shared OG renderer (hardcoded name/title footer).
- ✓ `app/layout.tsx` — root layout, fonts, Navbar/Footer/JsonLd (no owner copy).
- ✓ `components/layout/navbar.tsx` — uses navItems + logo-mark.svg.
- ✓ `components/layout/footer.tsx` — brand statement (hardcoded), navItems, connect links.
- ✓ `components/layout/command-menu.tsx` — nav + "Email Arqam" + playground icon.
- ✓ `public/logo.svg`, `logo-mark.svg`, `app/icon.svg` — A/T mark + "Arqam Tahir" text.
- ✓ `next.config.ts` — security headers + www redirect (arqamtahir.com).
- ✓ `app/sitemap.ts`, `app/robots.ts`, `app/image-sitemap.xml/route.ts`.
- theme-provider, theme-toggle, page-transition, analytics, motion, ui/* — generic, no owner content (✓ verified no changes needed).

## Home (`app/page.tsx`) — renders sections in order
- ✓ Hero `components/sections/hero.tsx` — headline, subtagline, CTAs, résumé, instrument panel (Lighthouse gauge, LCP, uptime, i18n, stack ticker).
- ✓ Metrics `components/sections/metrics.tsx` — delivery velocity 40%, global reach 5+, supporting (uptime, platforms).
- ✓ Trust `components/sections/trust.tsx` — project chips + testimonials (data-driven).
- ✓ Expertise `components/sections/expertise.tsx` — bento; `meta` map keyed by expertise titles.
- ✓ Timeline `components/sections/timeline.tsx` — "Five years…", "Now → 2021", experience cards.
- ✓ Services `components/sections/services.tsx` — audiences + services (data-driven).
- ✓ FeaturedProjects `components/sections/featured-projects.tsx` — "Three production platforms", auto `.com` visual.
- ✓ Process `components/sections/process.tsx` — "Seven deliberate stages" + process[].
- ✓ Faq `components/sections/faq.tsx` — faqs (data-driven).
- ✓ Cta `components/sections/cta.tsx` — "Let's build something exceptional".

## About (`app/about/page.tsx`)
- ✓ Hero, narrative, portrait+quote (arqam-tahir-cutout.png), philosophy (principles), what-I-solve (strengths), working style, journey, curiosities, final CTA.

## Projects (`app/projects/page.tsx` + explorer + cards)
- ✓ Hero copy + stats; `projects-explorer.tsx` (data-driven); `project-card.tsx`; `featured` block.
- ✓ Detail `app/projects/[slug]/page.tsx` — projectImages map, JSON-LD author/caption.
- ✓ `case-study.tsx` — SCREENSHOT_SLUGS, "built by Arqam" alt, "Performance & SEO" headings.
- ✓ `architecture-diagram.tsx` — generic, data-driven.

## Blog (`app/blog/page.tsx`, `[slug]`, `lib/blog.ts`, `blog-index.tsx`, `table-of-contents.tsx`)
- ✓ 20 sample posts in `content/blog/*.md` → replaced with 3 DevSecOps posts.
- ✓ Page copy + metadata; slug page data-driven (author = profile.name).

## Contact (`app/contact/page.tsx`, form, schema, api route)
- ✓ Hero copy + metadata; rail (email/links/résumé, location, time zones); ContactForm (data-driven); api/contact uses profile.email.

## Playground (REMOVING — irrelevant to a DevSecOps engineer)
- ✗ `app/playground/page.tsx`, `app/playground/opengraph-image.tsx`
- ✗ `components/playground/*` (design-system, experiment-card, experiment-library, experiments)
- ✗ `lib/playground.ts`
- ✗ navItems / sitemap / command-menu references

## Assets removed
- ✗ `public/images/arqam-tahir*.png`, `public/images/projects/*`, `public/images/linkedin-banner.png`
- ✗ `public/Arqam_Tahir_Resume.docx` → replaced with `public/Irfan_Nazeer_Resume.pdf`
- ✗ `scripts/capture-*.ts`, `scripts/make-linkedin-banner.py` (dev-only screenshot tooling, now moot)
</invoke>
