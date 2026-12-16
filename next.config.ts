import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Reconstruire __dirname dans un module ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname, // Utiliser directement le __dirname reconstruit
  webpack: (config) => {
    config.cache = false;
    config.watchOptions = {
      ignored: [
        '/',
        '/data/**',
        '**/node_modules/**',
        '**/.git/**',
      ],
      poll: 1000,
      aggregateTimeout: 300,
    };
    return config;
  },
};

export default nextConfig;