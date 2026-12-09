import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // The matrimony app was renamed from "Bandhana" to its published name.
      {
        source: "/projects/bandhana",
        destination: "/projects/nekar-okkoota-matrimony",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
