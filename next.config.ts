import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    turbopackFileSystemCacheForDev: true, // Enable Turbopack FS cache in development
  },
}

export default nextConfig
