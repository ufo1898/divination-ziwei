import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // External packages that shouldn't be bundled (native modules)
  serverExternalPackages: ["better-sqlite3"],
  // Allow serving the data directory
};

export default nextConfig;
