import type { NextConfig } from 'next';

// Exportacion estatica para Cloudflare Pages: la web es un escaparate,
// no necesita servidor. La salida queda en out/.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
