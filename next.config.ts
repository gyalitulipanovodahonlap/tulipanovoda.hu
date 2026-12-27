import type { NextConfig } from "next";

// The old WordPress site used trailing slashes; keep every address unchanged.
const nextConfig: NextConfig = { trailingSlash: true };

export default nextConfig;
