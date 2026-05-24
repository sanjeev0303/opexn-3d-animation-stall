import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,

  images: {
    remotePatterns: [
        {
           protocol: "https",
           hostname: "images.unsplash.com"
        },
        {
           protocol: "https",
           hostname: "unsplash.com"
        },
        {
           protocol: "https",
           hostname: "ik.imagekit.io"
        },
        {
           protocol: "https",
           hostname: "static.cdnlogo.com"
        },
        {
           protocol: "https",
           hostname: "pngimg.com"
        },
        {
           protocol: "https",
           hostname: "upload.wikimedia.org"
        },
        {
           protocol: "https",
           hostname: "logo.svgcdn.com"
        },
    ]
  }
};

export default nextConfig;
