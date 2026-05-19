import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'down-tw.img.susercontent.com' },
      { protocol: 'https', hostname: 'cf.shopee.tw' },
      { protocol: 'https', hostname: 'images.klook.com' },
      { protocol: 'https', hostname: 'pix.avt.im' },
    ],
    unoptimized: false,
  },
};

export default nextConfig;
