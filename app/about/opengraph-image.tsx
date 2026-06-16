import { OG_SIZE, OG_CONTENT_TYPE, renderOg } from "@/lib/og";

export const alt = "About Irfan Nazeer - engineering philosophy & approach";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOg({
    eyebrow: "About",
    title: "Security is built in, not bolted on.",
    subtitle: "Engineering philosophy, working style, and the journey behind the work.",
  });
}
