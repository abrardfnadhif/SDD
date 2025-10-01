/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true, // Required for static export
    domains: [],
  },
  // Configure static export
  output: 'export',
  // Disable server components for static site
  experimental: {
    appDir: false,
  },
  // Ensure trailing slashes for better static hosting compatibility
  trailingSlash: true,
};

module.exports = nextConfig;
