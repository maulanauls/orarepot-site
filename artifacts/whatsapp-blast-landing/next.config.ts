import type { NextConfig } from 'next';

const orderApp = (process.env.NEXT_PUBLIC_ORDER_URL ?? 'http://127.0.0.1:5176').replace(/\/$/, '');
const kasirApp = (process.env.NEXT_PUBLIC_KASIR_URL ?? 'http://127.0.0.1:5177').replace(/\/$/, '');

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/di/orarepot/:slug', destination: '/:slug', permanent: true },
      { source: '/order', destination: orderApp, permanent: false },
      { source: '/order/keranjang', destination: `${orderApp}/keranjang`, permanent: false },
      { source: '/order/bayar', destination: `${orderApp}/bayar`, permanent: false },
      { source: '/order/selesai', destination: `${orderApp}/selesai`, permanent: false },
      { source: '/order/:itemId', destination: `${orderApp}/item/:itemId`, permanent: false },
      { source: '/dashboard/pos', destination: `${kasirApp}/dashboard/pos`, permanent: false },
      { source: '/dashboard/pos/:path*', destination: `${kasirApp}/dashboard/pos/:path*`, permanent: false },
    ];
  },
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  output: 'standalone',
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  assetPrefix: process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, '') || undefined,
};

export default nextConfig;
