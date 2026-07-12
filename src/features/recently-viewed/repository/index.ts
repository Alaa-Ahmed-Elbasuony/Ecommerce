import { MockRecentlyViewedRepository } from "@/features/recently-viewed/repository/mock-recently-viewed.repository";
import {
  HttpRecentlyViewedRepository,
  type RecentlyViewedRepository,
} from "@/features/recently-viewed/repository/recently-viewed.repository";

export type RecentlyViewedDataSource = "mock" | "http";

function resolveRecentlyViewedDataSource(): RecentlyViewedDataSource {
  const source = process.env.NEXT_PUBLIC_RECENTLY_VIEWED_DATA_SOURCE;

  if (source === "http") {
    return "http";
  }

  return "mock";
}

export function createRecentlyViewedRepository(): RecentlyViewedRepository {
  const dataSource = resolveRecentlyViewedDataSource();

  if (dataSource === "http") {
    return new HttpRecentlyViewedRepository();
  }

  return new MockRecentlyViewedRepository();
}

export const recentlyViewedRepository = createRecentlyViewedRepository();
