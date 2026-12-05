import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  turbopack: { root: process.cwd() },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "static.cssa.dk", pathname: "/images/**" }],
  },
  async redirects() {
    return [
      { source: "/", destination: "/zh", permanent: false },
      {
        source: "/:page(about|events|guide|contact|join)",
        destination: "/zh/:page",
        permanent: false,
      },
      { source: "/events/:slug", destination: "/zh/events/:slug", permanent: false },
    ];
  },
  async rewrites() {
    // Sveltia CMS admin page in public/admin/.
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
};

export default nextConfig;
