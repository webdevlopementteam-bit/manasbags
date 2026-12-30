/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // Static HTML export: `next build` writes the site to the `out` folder.
  output: "export",
  trailingSlash: true,
  // The default image optimizer needs a server; serve images as-is in the export.
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents and partialPrefetching are not supported with `output: "export"`.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
