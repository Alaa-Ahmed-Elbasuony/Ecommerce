import { MockAboutRepository } from "@/features/about/repository/mock-about.repository";
import type { AboutRepository } from "@/features/about/repository/about.repository";

export function createAboutRepository(): AboutRepository {
  return new MockAboutRepository();
}

export const aboutRepository = createAboutRepository();
