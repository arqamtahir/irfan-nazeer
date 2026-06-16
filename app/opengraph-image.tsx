import { OG_SIZE, OG_CONTENT_TYPE, renderOg } from "@/lib/og";

export const alt = "Irfan Nazeer - Senior DevSecOps Engineer & Cloud Architect";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Available for work",
    title: "Security engineered into everything you ship.",
    subtitle: "DevSecOps · CI/CD · multi-cloud · Kubernetes - secure delivery at production scale.",
  });
}
