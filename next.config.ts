import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        {
          key: "Content-Security-Policy",
          value:
            "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob:; connect-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'"
        }
      ]
    }
  ],
  redirects: async () => [
    { source: "/methodology", destination: "/evidence#equations", permanent: false },
    { source: "/methods", destination: "/evidence#equations", permanent: false },
    { source: "/methods/archive", destination: "/evidence#equations", permanent: false },
    { source: "/sources", destination: "/evidence#register", permanent: false },
    { source: "/findings", destination: "/#findings", permanent: false },
    { source: "/forecasts", destination: "/#signposts", permanent: false },
    { source: "/scenarios", destination: "/model", permanent: false },
    { source: "/lab", destination: "/model", permanent: false },
    { source: "/model/programme", destination: "/model", permanent: false },
    { source: "/model/reference-v1", destination: "/model", permanent: false },
    { source: "/about", destination: "/evidence#about", permanent: false },
    { source: "/assumptions", destination: "/evidence#equations", permanent: false },
    { source: "/narrative", destination: "/", permanent: false },
    { source: "/paper", destination: "/", permanent: false },
    { source: "/work", destination: "/domains/industrial-defense", permanent: false },
    { source: "/work/paper", destination: "/", permanent: false },
    { source: "/sectors/compute-energy", destination: "/domains/energy-grid", permanent: false },
    { source: "/sectors/manufacturing", destination: "/domains/industrial-defense", permanent: false }
  ]
};

export default nextConfig;
