import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// Site 100% estático: `next build` gera a pasta `out/`, servida pelo nginx do
// Dockerfile (ou por qualquer CDN). Por isso Cache Components e Partial
// Prefetching ficam desligados: o Next 16 ainda não os suporta com
// `output: 'export'` (ver node_modules/next/dist/docs/app/guides/static-exports.md).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
