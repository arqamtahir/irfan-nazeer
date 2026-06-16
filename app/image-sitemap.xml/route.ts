import { projects } from "@/lib/resume";
import { siteUrl } from "@/lib/metadata";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const entries: string[] = [];

  entries.push(`  <url>
    <loc>${siteUrl}/</loc>
    <image:image>
      <image:loc>${siteUrl}/opengraph-image</image:loc>
      <image:title>${escapeXml(
        "Irfan Nazeer - Senior DevSecOps Engineer"
      )}</image:title>
      <image:caption>${escapeXml(
        "Portfolio of Irfan Nazeer, a Senior DevSecOps Engineer securing CI/CD pipelines and architecting resilient multi-cloud infrastructure."
      )}</image:caption>
    </image:image>
  </url>`);

  for (const project of projects) {
    entries.push(`  <url>
    <loc>${siteUrl}/projects/${project.slug}</loc>
    <image:image>
      <image:loc>${siteUrl}/projects/${project.slug}/opengraph-image</image:loc>
      <image:title>${escapeXml(
        `${project.name} - by Irfan Nazeer`
      )}</image:title>
      <image:caption>${escapeXml(
        `${project.name}: ${project.tagline}`
      )}</image:caption>
    </image:image>
  </url>`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
