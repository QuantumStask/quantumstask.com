import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Emits /products/qserver/index.html, which every static server can resolve.
  trailingSlash: true,
};

export default nextConfig;
