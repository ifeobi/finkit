import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Single-app setup: lib/finance is imported via the "@/*" path alias
  // (see tsconfig.json), so no extra bundler config is needed.
};

export default nextConfig;
