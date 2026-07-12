import { aboutRepository } from "@/features/about/repository";
import type { AboutContent } from "@/features/about/types";

export class AboutService {
  constructor(
    private readonly repository = aboutRepository,
  ) {}

  async getAboutContent(): Promise<AboutContent> {
    return this.repository.getAboutContent();
  }
}

export const aboutService = new AboutService();
