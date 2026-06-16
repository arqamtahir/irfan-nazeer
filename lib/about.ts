/**
 * Synthesized narrative voice for the About page.
 *
 * IMPORTANT: This file contains NO new facts. Every concrete claim (roles,
 * dates, metrics, projects, technologies) lives in `lib/resume.ts` and remains
 * the single source of truth. The content here is an *interpretation* of that
 * real work - engineering philosophy and working style inferred from shipped
 * outcomes. No fabricated leadership scope, team sizes, client stories, or
 * ownership beyond what the resume already attributes.
 */

/** Engineering philosophy - each principle is anchored to a real, resume-backed result. */
export const principles = [
  {
    title: "Security is a property of the system, not a phase.",
    body: "Bolting security on at the end is how vulnerabilities ship. Embedding automated scanning and policy gates into CI/CD cut vulnerabilities by 40% — because the secure path became the default path, not a checklist someone runs at the end.",
  },
  {
    title: "Automate the boring, and the dangerous disappears with it.",
    body: "Manual steps drift, get skipped, and hide risk. Codifying infrastructure with Terraform and Ansible cut manual configuration by 50% — and the consistency that followed is itself a security control.",
  },
  {
    title: "Fast and safe are not a trade-off.",
    body: "Teams assume security slows delivery. Done right it's the opposite: gated, automated pipelines made deployments 30% faster while reducing errors. Speed and integrity reinforce each other when the tooling is good.",
  },
  {
    title: "Least privilege is a default, not a favor.",
    body: "Access you don't grant can't be abused. Hardening Kubernetes RBAC reduced unauthorized-access incidents by 50% — not through heroics, but by designing tight, role-scoped access from the start.",
  },
  {
    title: "You can't operate what you can't see.",
    body: "Reliability begins with observability. Metrics, logs, and SLO-based alerting across Prometheus, Grafana, and the ELK Stack cut incident response times by 35% and kept production at 99.99% uptime.",
  },
  {
    title: "Compliance should be a by-product, not a project.",
    body: "ISO 27001 and SOC 2 stop being fire drills when evidence is captured automatically on every build. Treating audit trails as output, not overhead, is how governance keeps pace with delivery.",
  },
] as const;

/** What I solve best - outcome framings mapped to real work. */
export const strengths = [
  {
    outcome: "Securing CI/CD pipelines",
    body: "Embedding SAST/DAST, dependency scanning, and policy gates so vulnerabilities are caught early without slowing teams down.",
    proof: "Secure CI/CD Automation",
    slug: "secure-cicd-automation",
  },
  {
    outcome: "Multi-cloud architecture",
    body: "Designing highly available, secure, cost-efficient environments across AWS, Azure, and GCP, codified as infrastructure as code.",
    proof: "Multi-Cloud IaC Platform",
    slug: "multi-cloud-iac-platform",
  },
  {
    outcome: "Kubernetes & access hardening",
    body: "Running production EKS platforms with least-privilege RBAC and CI/CD-driven deployments at 99.99% uptime.",
    proof: "Kubernetes & RBAC Hardening",
    slug: "kubernetes-rbac-hardening",
  },
  {
    outcome: "Observability & incident response",
    body: "Full-stack visibility with SLO-based alerting and runbooks that turn incidents into fast, calm recoveries.",
    proof: "Observability & Incident Response",
    slug: "observability-incident-response",
  },
  {
    outcome: "Compliance & governance",
    body: "Implementing and evidencing ISO 27001, SOC 2, GDPR, PCI-DSS, and HIPAA controls through automation.",
    proof: "Secure CI/CD Automation",
    slug: "secure-cicd-automation",
  },
] as const;

/** Working style - how it feels to collaborate. */
export const workingStyle = [
  {
    title: "I make the secure path the easy path.",
    body: "Rather than policing teams, I build guardrails into the tooling — so doing the right thing is the path of least resistance, not extra work.",
  },
  {
    title: "I communicate in risk and outcomes.",
    body: "Stakeholders care about uptime, cost, and exposure — not tool names. I translate technical work into the language of the people relying on it.",
  },
  {
    title: "I automate before I document.",
    body: "A runbook is good; a pipeline that enforces the runbook is better. I'd rather encode a decision than rely on everyone remembering it.",
  },
  {
    title: "I leave systems more reliable than I found them.",
    body: "Hardening, observability, and mentoring aren't side quests — they're how the work keeps paying off after I've moved on.",
  },
] as const;

/** Career journey - progression, not a flat timeline. Facts mirror lib/resume.ts. */
export const journey = [
   {
    period: "2024 – Present",
    company: "Verdant Soft",
    role: "Senior DevSecOps Engineer | Lead DevOps",
    arc: "Senior scope",
    body: "Leading security automation across CI/CD and multi-cloud architecture on AWS, Azure, and GCP — 40% fewer vulnerabilities, 30% faster deployments, and ISO 27001 / SOC 2 compliance evidenced by automation.",
  },
  {
    period: "2023 – 2024",
    company: "Verdant Soft",
    role: "Senior DevOps | Security Architect",
    arc: "Security in depth",
    body: "Led observability and incident response, cutting response times by 35%, and drove cross-functional adoption of DevSecOps practices across dev, ops, and security.",
  },
  {
    period: "2022 – 2023",
    company: "Devsinc",
    role: "DevOps Engineer → Cloud Architect",
    arc: "Scaling cloud",
    body: "Built automated deployment and scaling on AWS, and stood up monitoring with Nagios, Datadog, and New Relic. Learned to make systems observable and to cut deployment time by 30% while raising uptime.",
  },
  {
    period: "2020 – 2021",
    company: "Wisdom Coders",
    role: "Associate → Senior DevOps Engineer",
    arc: "Foundations",
    body: "Started in AWS infrastructure and IAM, automating Jenkins pipelines and establishing role-based access. Grew into containerization on Amazon EKS with hardened RBAC and 99.99% uptime — where reliability and security first became one job.",
  },
] as const;

/** Beyond the resume - truthful technical curiosities (drawn from real skills). */
export const curiosities = [
  {
    title: "Policy-as-code",
    body: "Where governance becomes executable — turning 'be more secure' into enforceable, reviewable gates instead of wiki pages.",
  },
  {
    title: "Platform engineering",
    body: "The quiet leverage of golden paths: paved roads that make secure, reliable delivery the default for every team.",
  },
  {
    title: "Cloud cost & efficiency",
    body: "The discipline of right-sizing and automation that cuts spend without ever compromising availability or security.",
  },
] as const;
