import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  async redirects() {
    return [{ source: "/kisiler/arjen-ar", destination: "/kisiler/arjen-ari", permanent: true }];
  },
};

export default nextConfig;