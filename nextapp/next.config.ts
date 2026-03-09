import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow images from any hostname (covers user-uploaded and placeholder images).
  // In production, restrict `remotePatterns` to your actual storage domain (S3, Cloudinary, etc.)
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "**" },
    ],
    // Serve modern WebP/AVIF formats automatically — saves ~30-50% bandwidth on mobile
    formats: ["image/avif", "image/webp"],
    // Limit the largest generated image to 1080px wide (enough for mobile-first layouts)
    deviceSizes: [360, 480, 640, 750, 1080, 1280],
  },
  // Compress responses with gzip
  compress: true,
};

export default nextConfig;
