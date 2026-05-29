import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";
import { brandAssets } from "@/lib/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Bluetech",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#030712",
    icons: [
      {
        src: brandAssets.favicon.src,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
