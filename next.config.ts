import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Prototype ini diperlihatkan langsung ke klien lewat `npm run dev`,
  // jadi indikator pengembangan Next.js disembunyikan agar UI tetap bersih.
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "car-wash-kappa-eight.vercel.app" }],
        destination: "https://car-wash.demo.kalsara.id/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
