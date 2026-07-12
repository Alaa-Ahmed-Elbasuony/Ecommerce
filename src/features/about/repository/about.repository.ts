import type { AboutContent } from "@/features/about/types";

export interface AboutRepository {
  getAboutContent(): Promise<AboutContent>;
}
