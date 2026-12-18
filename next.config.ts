import type { NextConfig } from "next";

const API = process.env.NEXT_PUBLIC_BACKEND_URL ?? "https://api.dataidea.org";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    // Addresses from the previous site that people may have saved or shared.
    return [
      { source: "/cohort", destination: "/", permanent: true },
      { source: "/cohort/apply", destination: "/apply", permanent: true },
      { source: "/services/web-ai", destination: "/teams", permanent: true },
      { source: "/:page(dashboard|enrollments|certificates)", destination: "/student", permanent: true },
      { source: "/admin/:path*", destination: `${API}/admin/`, permanent: false },
      { source: "/:page(careers|upcoming|christmas-game)", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
