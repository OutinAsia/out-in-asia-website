/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Vercel resizes and converts photos to WebP for each screen size
    deviceSizes: [640, 828, 1080, 1200, 1920],
    // Keep optimized copies for 31 days (stays within the plan's monthly quota)
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

export default nextConfig
