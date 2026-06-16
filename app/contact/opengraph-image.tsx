import { OG_SIZE, OG_CONTENT_TYPE, renderOg } from "@/lib/og";

export const alt = "Get in Touch - Let's work together";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "Get in Touch",
    title: "Let's secure and scale your systems",
    subtitle: "Available for DevSecOps, cloud, and platform-engineering work",
    tags: ["Remote", "Available", "DevSecOps", "Cloud"],
  });
}
