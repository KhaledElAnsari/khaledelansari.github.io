import type { NextConfig } from 'next'

// `npm run export` builds the static site for GitHub Pages. The Outstatic
// dashboard and its API (files ending in .cms.tsx / .cms.ts) are left out of
// that build, because GitHub Pages can't run them; Hostinger serves them.
const isStaticExport = process.env.STATIC_EXPORT === '1'

const nextConfig: NextConfig = {
  output: isStaticExport ? 'export' : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  pageExtensions: isStaticExport ? ['tsx', 'ts'] : ['cms.tsx', 'cms.ts', 'tsx', 'ts'],
}

export default nextConfig
