import { cities } from "./lib/cities";
import { SITE_URL } from "./lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    ...cities.map((c) => ({
      url: `${SITE_URL}/${c.slug}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    })),
  ];
}
