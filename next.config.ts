import type { NextConfig } from "next";

// GitHub Pages serves this repository from /Islam-Hamdan/. The deploy workflow passes the
// right prefix in, and passes an empty one once a custom domain is connected.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
};

export default nextConfig;
