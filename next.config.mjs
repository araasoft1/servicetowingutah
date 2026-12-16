
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Generate static HTML, CSS and JavaScript in the /out directory
  output: "export",

  // Disable server-side image optimization
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "randomuser.me",
      },
    ],
  },

  // Preserve your existing Turbopack CSS configuration
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
