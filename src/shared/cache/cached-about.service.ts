import "server-only";

import { cache } from "react";
import { unstable_cache } from "next/cache";

import { aboutService } from "@/features/about/services";

const ABOUT_REVALIDATE_SECONDS = 60;

export const getCachedAboutContent = cache(() =>
  unstable_cache(
    () => aboutService.getAboutContent(),
    ["about-content"],
    { revalidate: ABOUT_REVALIDATE_SECONDS, tags: ["about"] },
  )(),
);
