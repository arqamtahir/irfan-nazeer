import { faqs, profile } from "./resume";
import { siteUrl } from "./metadata";

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: "irfannazeer",
    url: siteUrl,
    email: profile.links.email,
    jobTitle: profile.titles[0],
    description: profile.summary,
    image: {
      "@type": "ImageObject",
      url: `${siteUrl}/images/irfan-nazeer.png`,
      width: 1254,
      height: 1254,
      caption: "Irfan Nazeer - Senior DevSecOps Engineer & Cloud Architect",
    },
    sameAs: [profile.links.github, profile.links.linkedin],
    knowsAbout: [
      "DevSecOps",
      "DevOps",
      "Cloud Architecture",
      "Amazon Web Services",
      "Microsoft Azure",
      "Google Cloud Platform",
      "Kubernetes",
      "Docker",
      "Terraform",
      "Infrastructure as Code",
      "CI/CD",
      "Jenkins",
      "GitLab CI",
      "Security Automation",
      "SAST",
      "DAST",
      "Observability",
      "Prometheus",
      "Compliance",
      "ISO 27001",
      "SOC 2",
    ],
    knowsLanguage: ["English", "Urdu"],
    nationality: "Pakistani",
    availableForHire: true,
    workLocation: {
      "@type": "VirtualLocation",
      name: "Remote",
    },
    areaServed: ["Worldwide", "United States", "Europe", "Middle East"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
  };
}

export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact - ${profile.name}`,
    url: `${siteUrl}/contact`,
    mainEntity: {
      "@type": "Person",
      name: profile.name,
      email: profile.links.email,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "professional inquiry",
        email: profile.links.email,
        availableLanguage: ["English", "Urdu"],
      },
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: profile.name,
    url: siteUrl,
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
