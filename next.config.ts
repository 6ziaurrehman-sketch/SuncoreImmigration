import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

// Fix Windows case-sensitivity module warning by normalizing process.cwd() to canonical disk casing
if (process.platform === "win32") {
  try {
    const realCwd = fs.realpathSync.native(process.cwd());
    if (realCwd !== process.cwd()) {
      process.chdir(realCwd);
    }
  } catch {
    // fallback if path resolution fails
  }
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rdeiakvbwxuktdbhusqc.supabase.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/blog",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/blog/:slug",
        destination: "/blogs/:slug",
        permanent: true,
      },
      {
        source: "/book-consultation",
        destination: "/book-a-consultation",
        permanent: true,
      },
      {
        source: "/consultation",
        destination: "/book-a-consultation",
        permanent: true,
      },
    ];
  },
  webpack: (config) => {
    if (process.platform === "win32") {
      try {
        const canonicalCwd = fs.realpathSync.native(config.context || process.cwd());
        config.context = canonicalCwd;
      } catch {
        // ignore
      }
    }
    return config;
  },
};

export default nextConfig;
