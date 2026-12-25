import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { visualizer } from 'rollup-plugin-visualizer'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react({
      compiler: true,
    }),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Mateřská škola Plzeň–Křimice',
        short_name: 'MŠ Křimice',
        description: 'Informace mateřské školy Plzeň–Křimice',
        theme_color: '#1873cc',
        background_color: '#e8f0fb',
        display: 'standalone',
        start_url: process.env.NETLIFY ? '/' : '/ReactMsKrimice/',
        scope: process.env.NETLIFY ? '/' : '/ReactMsKrimice/',
        icons: [
          {
            src: 'ms-krimice-favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff,woff2,jpg,jpeg,png,webp}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/s3\.eu-central-1\.amazonaws\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'school-images',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
        ],
      },
    }),
    mode === 'analyze' && visualizer({
      filename: 'bundle-stats.html',
      gzipSize: true,
      brotliSize: true,
      open: true,
    }),
  ],
  // GitHub Pages serves from /ReactMsKrimice/, Netlify serves from the root
  base: process.env.NETLIFY ? '/' : '/ReactMsKrimice/',
  server: {
    host: true
  },
  preview: {
    host: true
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    include: ['src/**/*.test.{ts,tsx}'],
  },
}))
