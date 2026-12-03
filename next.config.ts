import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  // The news post was renamed when the site moved to "licensed nationwide"; old links still work.
  async redirects() {
    return [{ source: '/nxt-life/nxt-expands-to-all-50-states', destination: '/nxt-life/nxt-expands-nationwide', permanent: true }]
  },
}

export default nextConfig
