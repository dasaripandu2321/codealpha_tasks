import type {NextConfig} from 'next';

// Set CAPACITOR_BUILD=true when building for Capacitor (native app)
const isCapacitorBuild = process.env.CAPACITOR_BUILD === 'true';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Static export for Capacitor native builds
  ...(isCapacitorBuild && {
    output: 'export',
    trailingSlash: true,
  }),
  images: {
    // Capacitor builds need unoptimized images (no server-side processing)
    unoptimized: isCapacitorBuild,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Fix Firebase OAuth popup blocked by COOP header
  async headers() {
    if (isCapacitorBuild) return [];
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
