import { createMockAboutContent } from "@/features/about/constants/about-content";
import type { AboutRepository } from "@/features/about/repository/about.repository";
import type { AboutContent } from "@/features/about/types";
import { mockNetworkDelay } from "@/shared/utils/mock-delay";

const MOCK_NETWORK_DELAY_MS = 300;

export class MockAboutRepository implements AboutRepository {
  async getAboutContent(): Promise<AboutContent> {
    await mockNetworkDelay(MOCK_NETWORK_DELAY_MS);
    return createMockAboutContent();
  }
}
