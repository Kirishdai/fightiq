import type { NextConfig } from "next";

function supabaseImageRemotePattern(): {
  protocol: "https";
  hostname: string;
  pathname: string;
} | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return null;
  try {
    return {
      protocol: "https",
      hostname: new URL(url).hostname,
      pathname: "/**",
    };
  } catch {
    return null;
  }
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [supabaseImageRemotePattern()].filter(
      (p): p is NonNullable<typeof p> => p !== null,
    ),
  },
};

export default nextConfig;
