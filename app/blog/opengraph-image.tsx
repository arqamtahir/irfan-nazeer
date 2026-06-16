import { OG_SIZE, OG_CONTENT_TYPE, renderOg } from "@/lib/og";

export const alt = "Blog - DevSecOps engineering notes from Irfan Nazeer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Writing",
    title: "Notes from the pipeline.",
    subtitle: "Shifting security left, securing CI/CD, and scanning infrastructure as code.",
    tags: ["DevSecOps", "CI/CD", "IaC", "Cloud"],
  });
}
