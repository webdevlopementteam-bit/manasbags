/* Public site address, used for canonical links, Open Graph, structured data, the sitemap and robots.txt.
   Set NEXT_PUBLIC_SITE_URL at build time, or change the fallback to the live domain.
   The host is always forced to the www version: no URL on the site is ever emitted without www. */
const raw = process.env.NEXT_PUBLIC_SITE_URL || "https://www.manasbags.com";
const u = new URL(raw);
if (!u.hostname.startsWith("www.")) u.hostname = `www.${u.hostname}`;
u.protocol = "https:";

export const SITE_URL = u.origin;
