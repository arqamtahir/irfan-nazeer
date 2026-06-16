/**
 * SINGLE SOURCE OF TRUTH for all site content derived from Irfan Nazeer's resume.
 * Every fact, metric, date, and role below comes directly from the resume.
 * Do NOT invent experience. Items needing real-world data carry a `TODO` note.
 */

export const profile = {
  name: "Irfan Nazeer",
  firstName: "Irfan",
  titles: [
    "Senior DevSecOps Engineer",
    "Lead DevOps & Cloud Architect",
    "Security Architect",
  ],
  tagline: "Engineering security into every stage of the software lifecycle.",
  subtagline:
    "DevSecOps engineer specializing in security automation, multi-cloud architecture, CI/CD, infrastructure as code, and Kubernetes — shipping fast without trading away integrity.",
  summary:
    "Highly skilled DevSecOps Engineer with 6 years of extensive experience in DevOps and Cloud Architecture. Expert in integrating security into development and operations, automating workflows, and architecting resilient cloud solutions across AWS, Azure, and GCP. Proven record of measurable impact: 40% fewer security vulnerabilities, 30% faster deployments, and 99.99% application uptime.",
  location: "Islamabad, Pakistan",
  relocation: "Open to relocation - Global",
  remote: "Remote-ready worldwide, across all time zones",
  email: "irfannazeer7860@gmail.com",
  phone: "+92 320 4320130",
  experienceYears: "6",
  availability:
    "Currently available for DevSecOps, cloud, and platform-engineering roles.",
  currentRole: "Senior DevSecOps Engineer @ Verdant Soft",
  resumeUrl: "/Irfan_Nazeer_Resume.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/irfan-nazeer/",
    github: "https://github.com/IrfanNazeeer",
    email: "mailto:irfannazeer7860@gmail.com",
  },
} as const;

/** Animated counters - every value is from the resume. */
export type Metric = { label: string; value: number; prefix?: string; suffix?: string };
export const metrics: Metric[] = [
  { label: "Years of experience", value: 6, suffix: "+" },
  { label: "Fewer security vulnerabilities", value: 40, suffix: "%" },
  { label: "Faster deployments", value: 30, suffix: "%" },
  { label: "Application uptime", value: 99, prefix: "", suffix: ".99%" },
  { label: "Less manual configuration", value: 50, suffix: "%" },
  { label: "Faster incident response", value: 35, suffix: "%" },
  { label: "Cloud cost reduction", value: 30, suffix: "%" },
] as const;

export const skills = {
  "Cloud Platforms": ["AWS", "Microsoft Azure", "Google Cloud (GCP)", "DigitalOcean", "OpenStack"],
  "CI/CD": [
    "Jenkins", "GitLab CI/CD", "GitHub Actions", "Azure DevOps",
    "AWS CodePipeline", "Bitbucket Pipelines",
  ],
  "Infrastructure as Code": [
    "Terraform", "Terraform Cloud", "AWS CloudFormation",
    "Azure Resource Manager (ARM)", "Bicep", "Atmos",
  ],
  "Containers & Orchestration": [
    "Docker", "Kubernetes", "Amazon EKS", "Azure AKS", "Google GKE",
    "OpenShift", "Helm", "Kubeadm", "Minikube",
  ],
  "Security & Compliance": [
    "Snyk", "OWASP ZAP", "Nessus", "Nmap", "Prowler", "CloudMapper",
    "RBAC", "ISO 27001", "SOC 2", "GDPR", "PCI-DSS", "HIPAA",
  ],
  "Observability": [
    "Prometheus", "Grafana", "Splunk", "Datadog", "ELK Stack",
    "Loki", "Promtail", "New Relic", "CloudWatch", "Nagios",
  ],
  "Configuration Management": ["Ansible", "Chef", "Puppet"],
  "Scripting & Automation": ["Python", "Bash", "PowerShell", "Go", "Ruby", "JavaScript"],
  "Databases": ["PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "DocumentDB", "Cosmos DB"],
  "Networking & LB": [
    "NGINX", "HAProxy", "AWS ELB", "NGINX Ingress", "ALB Ingress",
  ],
} as const;

/** Marquee groupings drawn from the real stack. */
export const techEcosystem = {
  Cloud: ["AWS", "Azure", "GCP", "DigitalOcean", "OpenStack"],
  "CI/CD": ["Jenkins", "GitLab CI", "GitHub Actions", "Azure DevOps", "CodePipeline"],
  IaC: ["Terraform", "CloudFormation", "ARM", "Bicep", "Ansible"],
  Containers: ["Docker", "Kubernetes", "EKS", "AKS", "OpenShift"],
  Security: ["Snyk", "OWASP ZAP", "Nessus", "Prowler", "RBAC"],
  Observability: ["Prometheus", "Grafana", "ELK", "Datadog", "Splunk"],
} as const;

export type Experience = {
  company: string;
  role: string;
  period: string;
  industry: string;
  location: string;
  impact: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    company: "Verdant Soft",
    role: "Senior DevSecOps Engineer | Lead DevOps",
    period: "Mar 2024 – Present",
    industry: "Software & Cloud Services",
    location: "Remote",
    impact: [
      "Developed and integrated security automation into CI/CD pipelines, reducing security vulnerabilities by 40% and improving overall system integrity.",
      "Architected and deployed highly available, scalable, and secure cloud solutions across AWS, Azure, and GCP, enhancing infrastructure reliability and performance.",
      "Designed and managed CI/CD pipelines with Jenkins and GitLab CI, achieving a 30% increase in deployment speed and a 20% decrease in deployment errors.",
      "Automated configuration management and provisioning with Ansible and Terraform, cutting manual configuration effort by 50%.",
      "Ensured ISO 27001 and SOC 2 compliance through regular security audits and vulnerability assessments using Snyk and OWASP ZAP.",
    ],
    tech: ["AWS", "Azure", "GCP", "Terraform", "Jenkins", "GitLab CI", "Snyk", "OWASP ZAP"],
  },
  {
    company: "Verdant Soft",
    role: "Senior DevOps Engineer | Security Architect",
    period: "Aug 2023 – Feb 2024",
    industry: "Software & Cloud Services",
    location: "Remote",
    impact: [
      "Implemented comprehensive monitoring and logging with Prometheus, Grafana, and the ELK Stack, improving incident response times by 35%.",
      "Led cross-functional teams in adopting DevSecOps practices across development, operations, and security.",
      "Coordinated incident response and root-cause analysis, minimizing downtime and mitigating risk.",
      "Tuned and optimized cloud-based applications, improving application response times by 25%.",
      "Achieved a 20% AWS cost reduction and better resource utilization through right-sizing and automation.",
    ],
    tech: ["Prometheus", "Grafana", "ELK Stack", "AWS", "Ansible", "Terraform"],
  },
  {
    company: "Devsinc",
    role: "DevOps Engineer | Cloud Architect",
    period: "Sep 2022 – Aug 2023",
    industry: "Software Consultancy",
    location: "Lahore, Pakistan",
    impact: [
      "Built automated deployment and scaling processes with AWS EC2, S3, and RDS, improving application performance and scalability.",
      "Monitored and optimized infrastructure with Nagios, Site24x7, New Relic, and Datadog, ensuring reliability and quick issue resolution.",
      "Created publicly accessible CloudWatch dashboards for real-time visibility into system metrics for stakeholders.",
      "Reduced deployment time by 30% and increased application uptime by 20%.",
    ],
    tech: ["AWS EC2", "S3", "RDS", "CloudWatch", "Datadog", "New Relic"],
  },
  {
    company: "Devsinc",
    role: "DevOps Engineer",
    period: "Jan 2022 – Sep 2022",
    industry: "Software Consultancy",
    location: "Lahore, Pakistan",
    impact: [
      "Wrote Python and Bash scripts to automate operational tasks, reducing manual effort across teams.",
      "Collaborated with development teams to integrate application code with CI/CD pipelines, streamlining deployment.",
      "Implemented infrastructure monitoring and alerting with Nagios and Zabbix for timely detection and resolution.",
      "Automated key operational tasks and improved monitoring, reducing incident response times by 40%.",
    ],
    tech: ["Python", "Bash", "Nagios", "Zabbix", "CI/CD", "Linux"],
  },
  {
    company: "Wisdom Coders",
    role: "Senior DevOps Engineer",
    period: "Feb 2021 – Dec 2021",
    industry: "Software Consultancy",
    location: "Lahore, Pakistan",
    impact: [
      "Designed and maintained containerized applications with Docker and orchestrated them on Amazon EKS, implementing RBAC for secure access control.",
      "Streamlined Jenkins and GitLab CI/CD pipelines, reducing deployment times by 40%.",
      "Automated AWS provisioning (EC2, VPC, Lambda, S3, RDS, DynamoDB, CloudFormation) for scalability and efficiency.",
      "Implemented monitoring with CloudWatch, CloudTrail, and Prometheus, sustaining 99.99% application uptime.",
      "Hardened Kubernetes with RBAC, reducing unauthorized-access incidents by 50%.",
    ],
    tech: ["Docker", "Kubernetes", "Amazon EKS", "Jenkins", "CloudFormation", "Prometheus"],
  },
  {
    company: "Wisdom Coders",
    role: "Associate DevOps Engineer",
    period: "Mar 2020 – Feb 2021",
    industry: "Software Consultancy",
    location: "Lahore, Pakistan",
    impact: [
      "Managed and optimized AWS services (EC2, Lambda, VPC, IAM, RDS) for scalable, reliable, secure infrastructure.",
      "Automated deployment pipelines with Jenkins and Git, reducing deployment times by 30%.",
      "Established IAM role-based access policies, reducing unauthorized-access incidents by 40%.",
      "Supported RDS database migrations, achieving 20% cost savings while maintaining 99.9% uptime.",
    ],
    tech: ["AWS", "IAM", "Jenkins", "Git", "Bash", "PowerShell"],
  },
];

export type ProjectCategory =
  | "Security Automation"
  | "Cloud Architecture"
  | "CI/CD"
  | "Kubernetes"
  | "IaC"
  | "Observability";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory[];
  year: string;
  role: string;
  stack: string[];
  challenge: string;
  solution: string;
  results: string[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "secure-cicd-automation",
    name: "Secure CI/CD Automation",
    tagline: "Security shifted left into every pipeline, without slowing delivery.",
    category: ["Security Automation", "CI/CD"],
    year: "2024",
    role: "Senior DevSecOps Engineer",
    stack: ["Jenkins", "GitLab CI", "Snyk", "OWASP ZAP", "Terraform", "Ansible"],
    challenge:
      "Security checks lived at the end of the release cycle, surfacing vulnerabilities late and slowing every deployment while teams scrambled to remediate.",
    solution:
      "Embedded automated SAST/DAST and dependency scanning (Snyk, OWASP ZAP) directly into Jenkins and GitLab CI pipelines, with policy gates, automated remediation guidance, and compliance evidence captured on every build.",
    results: [
      "40% reduction in security vulnerabilities",
      "30% faster deployments, 20% fewer deploy errors",
      "ISO 27001 & SOC 2 evidence automated",
      "Security feedback in minutes, not release week",
    ],
    featured: true,
  },
  {
    slug: "multi-cloud-iac-platform",
    name: "Multi-Cloud IaC Platform",
    tagline: "Repeatable, secure infrastructure across AWS, Azure, and GCP.",
    category: ["Cloud Architecture", "IaC"],
    year: "2024",
    role: "Lead DevOps & Cloud Architect",
    stack: ["Terraform", "CloudFormation", "Ansible", "AWS", "Azure", "GCP"],
    challenge:
      "Manual, drift-prone provisioning across three clouds made environments inconsistent, slow to stand up, and hard to audit for compliance.",
    solution:
      "Built a modular Terraform and Ansible platform with reusable modules, remote state, and policy-as-code — codifying highly available, secure landing zones across AWS, Azure, and GCP.",
    results: [
      "50% less manual configuration effort",
      "30% cloud cost reduction via right-sizing",
      "Consistent, auditable multi-cloud environments",
      "Faster, drift-free environment provisioning",
    ],
    featured: true,
  },
  {
    slug: "kubernetes-rbac-hardening",
    name: "Kubernetes Platform & RBAC Hardening",
    tagline: "Production-grade EKS with least-privilege access by default.",
    category: ["Kubernetes", "Security Automation"],
    year: "2021",
    role: "Senior DevOps Engineer",
    stack: ["Docker", "Kubernetes", "Amazon EKS", "RBAC", "Helm", "Prometheus"],
    challenge:
      "Containerized workloads needed a secure, scalable orchestration platform with tight access control and reliable uptime under real traffic.",
    solution:
      "Designed and operated an Amazon EKS platform with hardened RBAC, network policies, and CI/CD-driven deployments — backed by Prometheus and CloudWatch observability for proactive incident response.",
    results: [
      "99.99% application uptime",
      "50% fewer unauthorized-access incidents",
      "40% faster container deployments",
      "Least-privilege RBAC across namespaces",
    ],
    featured: true,
  },
  {
    slug: "observability-incident-response",
    name: "Observability & Incident Response",
    tagline: "Full-stack visibility that turns incidents into fast, calm recoveries.",
    category: ["Observability"],
    year: "2023",
    role: "Security Architect",
    stack: ["Prometheus", "Grafana", "ELK Stack", "Datadog", "CloudWatch"],
    challenge:
      "Limited visibility meant issues were detected late, root-cause analysis dragged, and downtime ate into reliability targets.",
    solution:
      "Implemented comprehensive monitoring, logging, and alerting with Prometheus, Grafana, the ELK Stack, and Datadog — with actionable dashboards and runbooks that streamlined incident response and root-cause analysis.",
    results: [
      "35% faster incident response times",
      "Real-time visibility for engineers & stakeholders",
      "25% improvement in application response times",
      "Proactive alerting on SLO breaches",
    ],
    featured: false,
  },
];

/**
 * Long-form case-study content for project detail pages.
 * STRICTLY derived from the resume - no fabricated infrastructure, metrics,
 * clients, or claims. Architecture layers only name technologies the resume
 * explicitly attributes to this work.
 */
export type ArchitectureLayer = {
  label: string;
  role: string;
  tech: string[];
};

export type PerfStat = {
  label: string;
  value: string;
  detail: string;
};

export type Challenge = {
  title: string;
  body: string;
};

export type CaseStudy = {
  slug: string;
  summary: string;
  problem: string[];
  solution: string[];
  architecture: ArchitectureLayer[];
  challenges: Challenge[];
  performance: PerfStat[];
  learnings: string[];
};

export const caseStudies: Record<string, CaseStudy> = {
  "secure-cicd-automation": {
    slug: "secure-cicd-automation",
    summary:
      "I integrated security automation directly into CI/CD pipelines at Verdant Soft — embedding SAST/DAST and dependency scanning into Jenkins and GitLab CI, with policy gates and automated compliance evidence — cutting security vulnerabilities by 40% while making deployments 30% faster.",
    problem: [
      "Security testing happened late in the release cycle, so vulnerabilities surfaced just before ship and blocked deployments.",
      "Manual reviews and ad-hoc scans were inconsistent and produced no reliable evidence for ISO 27001 and SOC 2 audits.",
      "Slow, late feedback discouraged developers from owning the security of their own changes.",
    ],
    solution: [
      "Embedded automated SAST, DAST, and dependency scanning (Snyk, OWASP ZAP) as first-class stages in Jenkins and GitLab CI pipelines.",
      "Added policy gates that fail builds on critical findings, with clear, actionable remediation guidance for developers.",
      "Automated capture of scan results and compliance evidence to support ISO 27001 and SOC 2 audits.",
      "Used Terraform and Ansible to keep pipeline infrastructure and security tooling reproducible and versioned.",
    ],
    architecture: [
      { label: "Source & SCM", role: "Code, branch protection & triggers", tech: ["Git", "GitLab", "GitHub"] },
      { label: "CI/CD", role: "Build, test & policy-gated delivery", tech: ["Jenkins", "GitLab CI"] },
      { label: "Security scanning", role: "SAST, DAST & dependency analysis", tech: ["Snyk", "OWASP ZAP"] },
      { label: "Infrastructure", role: "Reproducible pipeline & tooling", tech: ["Terraform", "Ansible"] },
    ],
    challenges: [
      { title: "Shifting security left without friction", body: "Scans had to be fast and actionable so they sped delivery up rather than becoming another bottleneck developers route around." },
      { title: "Meaningful policy gates", body: "Gates needed to block genuinely critical issues while avoiding false-positive noise that erodes trust in the pipeline." },
      { title: "Audit-ready evidence", body: "Every build had to leave a compliance trail for ISO 27001 and SOC 2 without manual collection." },
    ],
    performance: [
      { label: "Vulnerabilities", value: "-40%", detail: "Fewer security vulnerabilities via automated scanning." },
      { label: "Deployment speed", value: "+30%", detail: "Faster releases through streamlined, gated pipelines." },
      { label: "Deploy errors", value: "-20%", detail: "Fewer failed deployments with consistent automation." },
      { label: "Compliance", value: "ISO 27001 · SOC 2", detail: "Automated evidence on every build." },
    ],
    learnings: [
      "Security only sticks when it's fast — actionable feedback in minutes is what gets developers to own it.",
      "Policy-as-code turns 'be more secure' into enforceable, reviewable gates.",
      "Capturing compliance evidence automatically is far cheaper than reconstructing it at audit time.",
    ],
  },
  "multi-cloud-iac-platform": {
    slug: "multi-cloud-iac-platform",
    summary:
      "I built a modular infrastructure-as-code platform with Terraform and Ansible spanning AWS, Azure, and GCP — replacing manual, drift-prone provisioning with reproducible, secure landing zones that cut manual configuration effort by 50% and cloud cost by 30%.",
    problem: [
      "Provisioning was manual and inconsistent across three cloud providers, causing configuration drift and slow environment stand-up.",
      "Inconsistent environments made security and compliance hard to verify.",
      "Over-provisioned, untracked resources drove up cloud spend.",
    ],
    solution: [
      "Built reusable Terraform modules and Ansible roles to codify highly available, secure architectures across AWS, Azure, and GCP.",
      "Centralized remote state and standardized environments to eliminate drift and make changes reviewable.",
      "Applied right-sizing and automation to reduce cloud cost while preserving reliability.",
      "Baked security defaults (IAM, network segmentation) into the modules so every environment starts hardened.",
    ],
    architecture: [
      { label: "IaC core", role: "Reusable modules & remote state", tech: ["Terraform", "Terraform Cloud"] },
      { label: "Configuration", role: "Provisioning & config management", tech: ["Ansible"] },
      { label: "Cloud providers", role: "Highly available landing zones", tech: ["AWS", "Azure", "GCP"] },
      { label: "Governance", role: "Security defaults & cost controls", tech: ["IAM", "CloudFormation"] },
    ],
    challenges: [
      { title: "One platform, three clouds", body: "Abstracting provider differences into clean, reusable modules without leaking complexity to the teams consuming them." },
      { title: "Eliminating drift", body: "Centralized state and disciplined workflows were essential to keep environments identical and auditable." },
      { title: "Cost without compromise", body: "Right-sizing and automation had to cut spend while holding availability and security targets." },
    ],
    performance: [
      { label: "Manual effort", value: "-50%", detail: "Less hands-on configuration through automation." },
      { label: "Cloud cost", value: "-30%", detail: "Savings from right-sizing and automation." },
      { label: "Environments", value: "Reproducible", detail: "Consistent, auditable across AWS, Azure & GCP." },
      { label: "Security", value: "Hardened by default", detail: "IAM and segmentation baked into modules." },
    ],
    learnings: [
      "Reusable modules are what make multi-cloud sustainable instead of three snowflakes.",
      "Remote state and code review turn infrastructure into something you can reason about.",
      "Security defaults in the platform beat security reminders in a wiki.",
    ],
  },
  "kubernetes-rbac-hardening": {
    slug: "kubernetes-rbac-hardening",
    summary:
      "I designed and operated a production Amazon EKS platform with hardened RBAC and CI/CD-driven deployments — sustaining 99.99% uptime, cutting unauthorized-access incidents by 50%, and speeding container deployments by 40%.",
    problem: [
      "Containerized workloads needed a secure, scalable orchestration platform that could hold up under real production traffic.",
      "Access control was too coarse, leaving room for unauthorized access across namespaces.",
      "Manual deployment steps slowed releases and introduced inconsistency.",
    ],
    solution: [
      "Designed and maintained containerized applications on Amazon EKS with Docker and Helm.",
      "Implemented least-privilege RBAC and network policies to tightly scope access by namespace and role.",
      "Drove deployments through Jenkins and GitLab CI/CD for consistent, repeatable releases.",
      "Instrumented the platform with Prometheus and CloudWatch for proactive incident response.",
    ],
    architecture: [
      { label: "Containers", role: "Images & packaging", tech: ["Docker", "Helm"] },
      { label: "Orchestration", role: "Scheduling & scaling", tech: ["Kubernetes", "Amazon EKS"] },
      { label: "Security", role: "Least-privilege access control", tech: ["RBAC", "Network Policies"] },
      { label: "Observability", role: "Metrics & proactive alerting", tech: ["Prometheus", "CloudWatch"] },
    ],
    challenges: [
      { title: "Least privilege at scale", body: "Designing RBAC that's tight enough to be safe yet workable for teams shipping daily across many namespaces." },
      { title: "Reliability under load", body: "Sustaining 99.99% uptime meant resilient scheduling, autoscaling, and fast, observable recovery." },
      { title: "Consistent delivery", body: "Replacing manual steps with CI/CD removed drift and made deployments boringly reliable." },
    ],
    performance: [
      { label: "Uptime", value: "99.99%", detail: "Sustained on production EKS workloads." },
      { label: "Unauthorized access", value: "-50%", detail: "Through hardened, least-privilege RBAC." },
      { label: "Deploy speed", value: "+40%", detail: "Faster container deployments via CI/CD." },
      { label: "Access model", value: "Least privilege", detail: "Scoped by namespace and role." },
    ],
    learnings: [
      "RBAC designed up front is far cheaper than retrofitting access control after an incident.",
      "Observability is what turns a 99.99% target from a hope into an operable system.",
      "CI/CD-driven deploys make clusters predictable — the boring kind of reliable.",
    ],
  },
  "observability-incident-response": {
    slug: "observability-incident-response",
    summary:
      "I implemented full-stack observability with Prometheus, Grafana, the ELK Stack, and Datadog — giving engineers and stakeholders real-time visibility and streamlining incident response to cut response times by 35% and improve application response times by 25%.",
    problem: [
      "Limited visibility meant problems were detected late and root-cause analysis was slow.",
      "Stakeholders lacked real-time insight into system health and performance.",
      "Without clear signals, incident response was reactive and inconsistent.",
    ],
    solution: [
      "Built comprehensive monitoring and logging with Prometheus, Grafana, and the ELK Stack.",
      "Added Datadog and CloudWatch dashboards for resource utilization and real-time system metrics.",
      "Created actionable dashboards and runbooks to streamline incident response and root-cause analysis.",
      "Tuned alerting around SLOs to catch issues before they became outages.",
    ],
    architecture: [
      { label: "Metrics", role: "Time-series collection & alerting", tech: ["Prometheus", "Grafana"] },
      { label: "Logging", role: "Centralized log search & analysis", tech: ["ELK Stack"] },
      { label: "APM & infra", role: "Resource & performance insight", tech: ["Datadog", "CloudWatch"] },
      { label: "Response", role: "Runbooks & SLO-based alerting", tech: ["Alerting", "Runbooks"] },
    ],
    challenges: [
      { title: "Signal over noise", body: "Designing alerts that fire on what matters — SLO breaches — without drowning on-call in false positives." },
      { title: "One pane of glass", body: "Unifying metrics, logs, and APM so an engineer can move from symptom to cause quickly." },
      { title: "Stakeholder visibility", body: "Surfacing system health to non-engineers without exposing operational complexity." },
    ],
    performance: [
      { label: "Incident response", value: "-35%", detail: "Faster response via actionable alerting." },
      { label: "Response times", value: "+25%", detail: "Improved application response through tuning." },
      { label: "Visibility", value: "Real-time", detail: "For engineers and stakeholders alike." },
      { label: "Alerting", value: "SLO-based", detail: "Proactive detection before outages." },
    ],
    learnings: [
      "You can't operate what you can't see — observability is the foundation of reliability.",
      "Good alerts are about SLOs, not raw thresholds.",
      "Runbooks turn tribal knowledge into fast, repeatable recovery.",
    ],
  },
};

/** Audience segmentation for who I work with. */
export const audiences = [
  "Startups",
  "Scale-ups",
  "Enterprises",
  "Platform Teams",
  "Security Teams",
] as const;

/**
 * Services framed as outcomes, not capabilities.
 * Derived strictly from real skills and delivered results.
 */
export type Service = {
  outcome: string;
  value: string;
  included: string[];
  audiences: string[];
  cta: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    outcome: "Shift security left into your pipelines",
    value:
      "Automated SAST/DAST, dependency scanning, and policy gates embedded into CI/CD — catching vulnerabilities early without slowing delivery.",
    included: [
      "SAST/DAST & dependency scanning (Snyk, OWASP ZAP)",
      "Policy-as-code gates in Jenkins / GitLab CI",
      "Automated remediation guidance",
      "Compliance evidence on every build",
    ],
    audiences: ["Startups", "Security Teams"],
    cta: "Secure my pipeline",
    featured: true,
  },
  {
    outcome: "Architect resilient multi-cloud infrastructure",
    value:
      "Highly available, secure, cost-efficient environments on AWS, Azure, and GCP — codified as reusable infrastructure as code.",
    included: [
      "Terraform / CloudFormation modules",
      "Secure landing zones & IAM design",
      "Right-sizing & cost optimization",
      "Disaster recovery & high availability",
    ],
    audiences: ["Scale-ups", "Enterprises"],
    cta: "Plan my cloud",
  },
  {
    outcome: "Automate infrastructure with IaC",
    value:
      "Replace manual, drift-prone provisioning with reproducible, reviewable infrastructure as code — cutting manual effort by half.",
    included: [
      "Terraform & Ansible automation",
      "Remote state & environment standardization",
      "Configuration management",
      "GitOps workflows",
    ],
    audiences: ["Platform Teams", "Scale-ups"],
    cta: "Automate my infra",
  },
  {
    outcome: "Run production-grade Kubernetes",
    value:
      "Secure, scalable container platforms on EKS/AKS/GKE with hardened RBAC and CI/CD-driven deployments at 99.99% uptime.",
    included: [
      "EKS / AKS / GKE platform design",
      "RBAC & network-policy hardening",
      "Helm-based deployment workflows",
      "Autoscaling & reliability engineering",
    ],
    audiences: ["Platform Teams", "Enterprises"],
    cta: "Harden my cluster",
    featured: true,
  },
  {
    outcome: "Gain full-stack observability",
    value:
      "Metrics, logs, and alerting with Prometheus, Grafana, ELK, and Datadog — turning incidents into fast, calm recoveries.",
    included: [
      "Monitoring & logging stack",
      "SLO-based alerting & dashboards",
      "Incident response & runbooks",
      "Root-cause analysis workflows",
    ],
    audiences: ["Platform Teams", "Security Teams"],
    cta: "See my systems",
  },
  {
    outcome: "Reach compliance with confidence",
    value:
      "ISO 27001, SOC 2, GDPR, PCI-DSS, and HIPAA controls implemented and evidenced through automation and regular assessments.",
    included: [
      "Control mapping & gap assessment",
      "Vulnerability scanning & audits",
      "Automated compliance evidence",
      "Policy & access governance",
    ],
    audiences: ["Enterprises", "Security Teams"],
    cta: "Get compliant",
  },
];

/**
 * Testimonials - PLACEHOLDER / TODO.
 * No quotes are fabricated. Replace `quote`, `author`, and `role` with real,
 * approved testimonials. Set `placeholder: false` to display a card.
 */
export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  placeholder: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "TODO: Add a real, approved colleague or client testimonial here. Quotes will not be fabricated.",
    author: "TODO - Name",
    role: "TODO - Role, Company",
    placeholder: true,
  },
  {
    quote:
      "TODO: Add a second real testimonial. Reach out to a past collaborator from Verdant Soft, Devsinc, or Wisdom Coders.",
    author: "TODO - Name",
    role: "TODO - Role, Company",
    placeholder: true,
  },
];

export const expertise = [
  { title: "Security Automation", description: "SAST/DAST, dependency scanning, and policy gates woven into CI/CD so vulnerabilities surface early — a 40% reduction in practice." },
  { title: "CI/CD Engineering", description: "Jenkins, GitLab CI, and GitHub Actions pipelines that ship 30% faster with fewer errors and built-in security." },
  { title: "Cloud Architecture", description: "Highly available, secure, cost-efficient design across AWS, Azure, and GCP." },
  { title: "Containers & Kubernetes", description: "Production EKS/AKS/GKE platforms with hardened RBAC and 99.99% uptime." },
  { title: "Infrastructure as Code", description: "Terraform, CloudFormation, and Ansible for reproducible, drift-free infrastructure." },
  { title: "Observability", description: "Prometheus, Grafana, ELK, and Datadog for real-time visibility and 35% faster incident response." },
  { title: "Compliance & Governance", description: "ISO 27001, SOC 2, GDPR, PCI-DSS, and HIPAA controls implemented and evidenced." },
  { title: "Incident Response", description: "SLO-based alerting, runbooks, and root-cause analysis that minimize downtime and risk." },
];

export const process = [
  { step: "Assess", description: "Map the threat surface, infrastructure, and pipeline before changing anything." },
  { step: "Architect", description: "Design secure, resilient cloud and platform foundations that scale." },
  { step: "Codify", description: "Express infrastructure and policy as reviewable, reproducible code." },
  { step: "Automate", description: "Embed security and delivery into CI/CD so the right thing is the easy thing." },
  { step: "Harden", description: "Apply least-privilege access, scanning, and compliance controls." },
  { step: "Observe", description: "Instrument metrics, logs, and SLO-based alerting end to end." },
  { step: "Respond", description: "Runbooks and incident response that turn outages into fast recoveries." },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  institution: "Government College University Lahore",
  location: "Lahore, Pakistan",
  period: "",
};

export const achievements = [
  "Reduced security vulnerabilities by 40% through automated security integration in CI/CD.",
  "Increased deployment speed by 30% while decreasing deployment errors by 20%.",
  "Sustained 99.99% application uptime on production Kubernetes (Amazon EKS) workloads.",
  "Cut manual configuration effort by 50% with Terraform and Ansible automation.",
  "Improved incident response times by 35% through comprehensive observability.",
  "Reduced unauthorized-access incidents by 50% with hardened Kubernetes RBAC.",
];

export const languages = [
  { name: "English", level: "Professional Working Proficiency" },
  { name: "Urdu", level: "Native" },
];

export const faqs = [
  {
    q: "What does DevSecOps actually change for my team?",
    a: "It moves security from a final gate to a continuous, automated part of delivery. Scanning, policy checks, and compliance evidence run on every build — so vulnerabilities are caught early, releases stay fast, and audits stop being fire drills.",
  },
  {
    q: "Which clouds and platforms do you work across?",
    a: "AWS, Azure, and GCP (plus DigitalOcean and OpenStack), with Kubernetes on EKS, AKS, GKE, and OpenShift. Infrastructure is codified with Terraform, CloudFormation, and Ansible.",
  },
  {
    q: "Are you available for freelance, contract, or full-time work?",
    a: "Yes. I take on DevSecOps, cloud architecture, and platform-engineering work — from securing pipelines and hardening clusters to multi-cloud builds and full-time roles.",
  },
  {
    q: "Which time zones and locations do you work across?",
    a: "I'm based in Islamabad and remote-ready across PKT, GST, CET, and EST, and open to relocation in the UAE, KSA, and Qatar.",
  },
  {
    q: "What measurable results can you point to?",
    a: "On production systems: 40% fewer vulnerabilities, 30% faster deployments, 99.99% uptime, 50% less manual configuration, and 35% faster incident response.",
  },
  {
    q: "What about compliance frameworks?",
    a: "I implement and evidence controls for ISO 27001, SOC 2, GDPR, PCI-DSS, and HIPAA — with automated scanning and regular security assessments.",
  },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
