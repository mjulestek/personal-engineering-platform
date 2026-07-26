import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Kept from the original scaffold — a real accommodation for WSL2's
  // network setup, not part of the broken rewrite workaround removed here.
  allowedDevOrigins: ["192.168.56.1", "localhost", "127.0.0.1"],
};

export default nextConfig;
