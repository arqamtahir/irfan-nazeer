# PLAN — rebuild portfolio for Irfan Nazeer (DevSecOps Engineer)

## Source facts (from CV)
- Name: Irfan Nazeer · Title: Senior DevSecOps Engineer | Lead DevOps · 6 years exp.
- Email: irfannazeer7860@gmail.com · LinkedIn: linkedin.com/in/irfan-nazeer · Phone: +92 320 4320130 · Islamabad, Pakistan.
- Summary: DevSecOps + Cloud Architecture; security-in-SDLC, automation, resilient multi-cloud, CI/CD.
- Experience:
  - Verdant Soft — Senior DevSecOps Engineer | Lead DevOps (03/2024–present)
  - Verdant Soft — Senior DevOps Engineer | Security Architect (08/2023–02/2024)
  - Devsinc — DevOps Engineer | Cloud Architect (09/2022–08/2023)
  - Devsinc — DevOps Engineer (01/2022–09/2022)
  - Wisdom Coders — Senior/DevOps Engineer (02/2021–12/2021)
  - Wisdom Coders — Associate DevOps Engineer (03/2020–02/2021)
- Skills: AWS/Azure/GCP/DO/OpenStack; Terraform/CloudFormation/ARM/Bicep/Atmos; Docker/K8s/EKS/AKS/GKE/OpenShift; Jenkins/GitLab CI/GitHub Actions/Azure DevOps/CodePipeline; Prometheus/Grafana/Splunk/Datadog/ELK/Loki; Ansible/Chef/Puppet; Nessus/Nmap/Prowler/CloudMapper, Snyk, OWASP ZAP; ISO27001/SOC2/GDPR/PCI-DSS/HIPAA; Python/Bash/PowerShell/Go.
- Key metrics: -40% vulns, -30%/+30% deploy speed, -50% manual config, +35% incident response, 99.99% uptime, -30% cloud cost, RBAC -50% unauthorized access.
- Education: BS Computer Science, Government College University Lahore.

## Decisions / ambiguities resolved
1. **Playground removed** — frontend UI motion experiments contradict a DevSecOps persona. Page, components, lib, nav/sitemap refs deleted.
2. **Projects** — CV is achievement-based, not project-named. Built 4 truthful case studies derived from real, attributed work (CI/CD security automation, multi-cloud IaC, EKS/RBAC hardening, observability & incident response).
3. **No Irfan photo** — About portrait replaced with an abstract terminal/security panel; person JSON-LD image removed.
4. **No screenshots** — SCREENSHOT_SLUGS emptied; projectImages + image-sitemap project entries removed; portfolio image-sitemap entry dropped.
5. **Résumé** — copied the provided CV PDF to `public/Irfan_Nazeer_Resume.pdf`; resumeUrl points to it.
6. **siteUrl** default → `https://irfannazeer.com`; www redirect host updated to match.
7. **Time zones** — PKT-centric (PKT · GST · CET · EST).
8. Metrics/expertise grouped per JD: Cloud, CI/CD, IaC, Security Tooling, Containers/K8s, Compliance, Observability, Incident Response.

## Per-file changes — see "What changed" appended after Phase 3.

---

# Phase 3 — Verification & "What changed"

## Verification results
- `npm run build` — ✓ clean. All 33 pages prerender (4 projects, 3 blog posts, all OG images).
- Dev server — ✓ every route returns 200; `/playground` correctly 404s.
- Final owner-reference grep across rendered HTML (`/`, `/about`, `/projects`, `/contact`, `/blog`) — ✓ zero "Arqam / nice2stay / staywithlumina / hotel-weekend / lighthouse" leftovers. Remaining matches in repo are only in `INVENTORY.md` (change log) and `package-lock.json`/`.claude/` (project name `arqam-portfolio`, not site content — left intact to avoid churn).
- Résumé asset `/Irfan_Nazeer_Resume.pdf` — ✓ 200.
- Lint — pre-existing base-template findings remain (framer-motion `Counter`/transition `set-state-in-effect`, `<img>` in navbar/footer). These existed before this rebuild and don't block the build. Fixed the one in a touched file: `cta.tsx` `<a>`→`<Link>`.

## What changed, per page
- **Home** — Hero headline "Security engineered into everything you ship", DevSecOps subtagline, instrument panel rebuilt (99.99% uptime gauge, -40% vulns, +30% deploys, 3-cloud IaC, Docker/K8s/Snyk stack). Metrics section → vulnerability reduction / deploy speed / incident response / manual config. Trust shows 4 real projects. Expertise bento remapped to 8 DevSecOps domains. Timeline → "Six years…", 6 real roles. Services → 6 DevSecOps outcomes. FeaturedProjects copy + terminal-style visual. Process → Assess→Respond. FAQ → DevSecOps Q&A. CTA → "Let's secure and scale your systems."
- **About** — New hero ("security is built in, not bolted on"), DevSecOps narrative, photo replaced with an animated secure-pipeline terminal panel, 6 principles, 5 strengths, working style, 4-stage journey, curiosities, final CTA. Metadata + facts updated.
- **Projects** — Hero + stats (-40% / +30% / 99.99% / -50%); 4 real case studies (Secure CI/CD Automation, Multi-Cloud IaC, K8s & RBAC Hardening, Observability & Incident Response) with full long-form case-study data. Detail page screenshot block removed (no screenshots), JSON-LD author/caption → Irfan, OG image as JSON-LD image. "Performance & SEO" section → "Outcomes & impact".
- **Blog** — All 20 sample posts removed; 3 new DevSecOps posts (shifting security left, securing CI/CD pipelines, scanning IaC) with code samples and real metrics woven in. Index + OG copy updated.
- **Contact** — Real email/links/phone (via profile), DevSecOps intro copy, time zones PKT·GST·CET·EST, metadata. Form + Resend route already data-driven (recipient via profile/env).
- **Shared** — `lib/resume.ts` & `lib/about.ts` fully rewritten; metadata/jsonld/og updated (knowsAbout, Islamabad address, no photo); navbar/footer/command-menu copy; logo + icon redesigned to a security shield; siteUrl → irfannazeer.com + redirect host; sitemap/image-sitemap updated; Playground page/components/lib deleted; old image assets, résumé docx, and screenshot scripts removed; résumé PDF added.

## Removed / logged
- Playground (page, components, lib, nav, sitemap, OG) — not relevant to a DevSecOps persona.
- `components/sections/coming-soon.tsx` — kept (unused, generic, no owner content; harmless).
- All project screenshots, portrait/banner images, and `.docx` résumé — removed; no Irfan equivalents exist, so case studies and About were designed image-free.
