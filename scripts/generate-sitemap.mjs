import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const target = fileURLToPath(new URL("../public/sitemap.xml", import.meta.url));
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
let entry = "";

if (rawSiteUrl) {
  const url = new URL(rawSiteUrl);
  if (url.protocol !== "https:") {
    throw new Error("NEXT_PUBLIC_SITE_URL must be the real HTTPS production origin.");
  }
  if (url.username || url.password) {
    throw new Error("NEXT_PUBLIC_SITE_URL must not include credentials.");
  }
  url.search = "";
  url.hash = "";
  const location = `${url.toString().replace(/\/+$/, "")}/`;
  const escaped = location.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  entry = `\n  <url>\n    <loc>${escaped}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>`;
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entry}\n</urlset>\n`;
await writeFile(target, xml, "utf8");
console.log(rawSiteUrl ? "Generated home-page sitemap for configured HTTPS origin." : "Generated an origin-neutral sitemap; set NEXT_PUBLIC_SITE_URL to add the production URL.");
