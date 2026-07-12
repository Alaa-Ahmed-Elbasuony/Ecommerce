export {
  cancelRecentlyViewedQueries,
  createRecentlyViewedCleared,
  createRecentlyViewedWithRemovedProduct,
  createRecentlyViewedWithTrackedProduct,
  getRecentlyViewedSnapshot,
  setRecentlyViewedSnapshot,
} from "@/features/recently-viewed/utils/recently-viewed-cache";
export {
  clearRecentlyViewedItems,
  createEmptyRecentlyViewedCollection,
  createRecentlyViewedCollection,
  createRecentlyViewedItemFromInput,
  excludeRecentlyViewedProduct,
  getRecentlyViewedCount,
  mapProductToRecentlyViewedTrackInput,
  normalizeRecentlyViewedCollection,
  removeRecentlyViewedItem,
  upsertRecentlyViewedItem,
} from "@/features/recently-viewed/utils/recently-viewed-collection";
export { getRecentlyViewedErrorMessage } from "@/features/recently-viewed/utils/recently-viewed-errors";
