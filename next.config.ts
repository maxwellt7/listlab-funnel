import type { NextConfig } from "next";

/**
 * The site's own application pages (/apply, /thank-you) and the two API routes behind them are not part of the
 * reviewed launch: every button on the landing page opens the scheduling calendar instead (APPLY_URL in lib/config.ts).
 * Until the application route is switched on with NEXT_PUBLIC_APPLY_URL=/apply, those paths go to the landing page,
 * so nothing unreviewed is reachable on the public domain. Redirects run before pages and route handlers.
 */
const applicationRouteOn = (process.env.NEXT_PUBLIC_APPLY_URL ?? "").startsWith("/apply");
const applicationPaths = ["/apply", "/thank-you", "/api/apply", "/api/optin"];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    if (applicationRouteOn) return [];
    return applicationPaths.map((source) => ({ source, destination: "/", permanent: false }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
