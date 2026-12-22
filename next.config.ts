import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: { qualities: [75, 90] },
  // Links people share from the app: bornmateapp.com/m/<mate> and /g/<group>.
  async rewrites() {
    return [
      { source: "/m/:id", destination: "/open" },
      { source: "/g/:slug", destination: "/open" },
    ];
  },
};

export default nextConfig;
