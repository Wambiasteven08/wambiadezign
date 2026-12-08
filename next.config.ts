import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Build the site as plain HTML/CSS/JS files (in the "out" folder)
  // so it can be uploaded to any ordinary web host.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
