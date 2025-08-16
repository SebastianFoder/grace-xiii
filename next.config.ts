import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

module.exports = {
  allowedDevOrigins: [
    "192.168.87.105",
    "*.192.168.87.105",
    "*.charmed-camel-truly.ngrok-free.app",
    "charmed-camel-truly.ngrok-free.app",
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "charmed-camel-truly.ngrok-free.app",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "e74x8j72ug.ufs.sh",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.clerk.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
