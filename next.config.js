const withNextra = require('nextra')({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.jsx',
  defaultShowCopyCode: true
})

// module.exports = withNextra()

// If you have other Next.js configurations, you can pass them as the parameter:
module.exports = withNextra({
  /* other next.js config */
  reactStrictMode: true, // Recommended for the `pages` directory, default in `app`.
  output: 'standalone',

  async headers() {
    return [
      {
        source: '/og/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ]
  },

  async redirects() {
    return [
      {
        source: '/docs/pqc-auth/benchmark',
        destination: '/docs/pqc/consensus/benchmark',
        permanent: true
      },
      {
        source: '/docs/pqc/auth/how-it-works',
        destination: '/docs/pqc/account/pqc-auth-how-it-works',
        permanent: true
      },
      {
        source: '/docs/pqc/auth/cli-guide',
        destination: '/docs/pqc/account/pqc-auth-cli-guide',
        permanent: true
      }
    ]
  },

  webpack(config) {
    // Config for SVGR
    // const allowedSvgRegex = /\.svg$/i
    const allowedSvgRegex = /components\/svgs\/.+\.svg$/
    const fileLoaderRule = config.module.rules.find(rule =>
      rule.test?.test?.('.svg')
    )
    fileLoaderRule.exclude = allowedSvgRegex
    config.module.rules.push({
      test: allowedSvgRegex,
      use: ['@svgr/webpack']
    })

    return config
  }
})
