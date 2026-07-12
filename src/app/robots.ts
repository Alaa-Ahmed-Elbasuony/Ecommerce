import type { MetadataRoute } from "next";

import { generateRobotsConfig } from "@/shared/seo/robots";

export default function robots(): MetadataRoute.Robots {
  return generateRobotsConfig();
}
