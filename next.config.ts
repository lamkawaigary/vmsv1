import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Generate a static export in `out/` for Firebase Hosting
  output: "export",
  reactCompiler: true,
};

export default nextConfig;
