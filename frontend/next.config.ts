import type { NextConfig } from "next";
import path from "path";

function getBackendUrl(): string {
  const publicApiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  const serverApiUrl = process.env.API_URL?.trim();

  if (process.env.NODE_ENV !== "production") {
    return publicApiUrl || serverApiUrl || "http://127.0.0.1:5001";
  }

  const configuredUrl = serverApiUrl || publicApiUrl;
  if (configuredUrl) {
    try {
      const parsed = new URL(configuredUrl);
      const isLoopback =
        parsed.hostname === "localhost" ||
        parsed.hostname === "127.0.0.1" ||
        parsed.hostname === "::1" ||
        parsed.hostname === "0.0.0.0";
      const isVercelFrontend = parsed.hostname.endsWith(".vercel.app");

      if (parsed.protocol === "https:" && !isLoopback && !isVercelFrontend) {
        return configuredUrl.replace(/\/+$/, "");
      }
    } catch {
      // Use the configured hosted backend when an environment value is invalid.
    }
  }

  return "https://focusflow-ai-api.onrender.com";
}

const nextConfig: NextConfig = {
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
  devIndicators: false,
  turbopack: {
    root: path.resolve(__dirname),
  },
  async rewrites() {
    const backendUrl = getBackendUrl();

    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl.replace(/\/+$/, '')}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
