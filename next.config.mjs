/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  allowedDevOrigins: [
    "ictjm-138-252-74-128.free.pinggy.net",
    "*.free.pinggy.net",
  ],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "randomuser.me" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/services/flatbed-ev-luxury", destination: "/services/luxury-vintage", permanent: true },
      { source: "/services/commercial-fleet", destination: "/services/commercial", permanent: true },
    ];
  },
};

export default nextConfig;