/** @type {import('next').NextConfig} */
const runtimeCaching = [
  {
    urlPattern: /^https:\/\/fonts\.(?:gstatic)\.com\/.*/i,
    handler: 'CacheFirst',
    options: { cacheName: 'google-fonts-webfonts', expiration: { maxEntries: 16, maxAgeSeconds: 31536000 } },
  },
  {
    urlPattern: /^https:\/\/fonts\.(?:googleapis)\.com\/.*/i,
    handler: 'StaleWhileRevalidate',
    options: { cacheName: 'google-fonts-stylesheets' },
  },
  {
    urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp|ico)$/i,
    handler: 'CacheFirst',
    options: { cacheName: 'images', expiration: { maxEntries: 256, maxAgeSeconds: 31536000 } },
  },
  {
    urlPattern: /\.(?:js|css)$/i,
    handler: 'StaleWhileRevalidate',
    options: { cacheName: 'static-resources' },
  },
];

const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development' ? false : false,
  runtimeCaching,
  fallbacks: { document: '/offline' }
});

module.exports = withPWA({
  reactStrictMode: true,
  experimental: { appDir: true, optimizePackageImports: ['chart.js'] },
  images: { unoptimized: true }, // ensures full offline behavior without remote loader
});
