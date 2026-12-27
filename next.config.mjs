import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  turbopack: {},
  rewrites() {
    return [
      { source: '/ma-foi', destination: '/ma-foi/index.html' },
      {
        source: '/ma-foi/confidentialite',
        destination: '/ma-foi/confidentialite.html',
      },
      { source: '/ma-foi/support', destination: '/ma-foi/support.html' },
    ]
  },
}

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: ['remark-gfm'],
  },
})

export default withMDX(nextConfig)
