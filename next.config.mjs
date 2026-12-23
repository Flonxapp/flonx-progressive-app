import withPWA from "next-pwa";
// Hosts next/image may load from (product images, venue logos). Uploads are
// served from the backend's CloudFront distribution; add more hosts with
// NEXT_PUBLIC_IMAGE_HOSTS (comma separated) at build time.
const IMAGE_HOSTS = [
  "d3ebh8oluap0h4.cloudfront.net", // production uploads
  "d1kgd37c1b2jmu.cloudfront.net",
  "d2dacdhzndo9w4.cloudfront.net",
  "i.ibb.co",
  ...(process.env.NEXT_PUBLIC_IMAGE_HOSTS || "")
    .split(",")
    .map((host) => host.trim())
    .filter(Boolean),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({
      protocol: "https",
      hostname,
      pathname: "**",
    })),
  },
};

// next-pwa hooks into webpack, so dev and build run with --webpack
// (see package.json). The service worker and workbox files are generated
// into public/ at build time and are not committed.
const pwa = withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
});

export default pwa(nextConfig);
