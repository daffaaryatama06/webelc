import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/webelc",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
