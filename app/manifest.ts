import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Skillonomia",
    short_name: "Skillonomia",
    description:
      "Build, verify, share, and observe durable capabilities from real agent workflows.",
    start_url: "/",
    display: "standalone",
    background_color: "#070A0F",
    theme_color: "#070A0F",
    icons: [
      {
        src: "/brand/skillonomia-app-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/skillonomia-app-icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
