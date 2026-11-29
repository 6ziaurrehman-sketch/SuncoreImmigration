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
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000, // 30 days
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
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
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
