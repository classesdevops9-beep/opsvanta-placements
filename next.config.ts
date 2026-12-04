import type { NextConfig } from 'next'
import path from 'path'

const nextConfig: NextConfig = {
  // Fix for monorepo: tell Next.js this project's root to avoid lockfile conflicts
  outputFileTracingRoot: path.join(__dirname),
}

export default nextConfig
