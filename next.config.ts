import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  images: {
    // Next 16 solo sirve las calidades permitidas; 75 es la de por defecto.
    qualities: [75, 90],
  },
  experimental: {
    viewTransition: true,
  },
};

export default nextConfig;
