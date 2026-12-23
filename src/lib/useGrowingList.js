"use client";
import { useState } from "react";

/**
 * Infinite list on top of an RTK Query list endpoint that takes page/limit.
 * It always asks for page 1 with a growing limit, so polling and refetches
 * cover the whole list and items can't be skipped or doubled between pages.
 * Changing the filters starts again from the first `pageSize` items.
 */
export function useGrowingList(useListQuery, filters, { pageSize = 20, ...options } = {}) {
  const key = JSON.stringify(filters);
  const [grown, setGrown] = useState({ key, limit: pageSize });
  const limit = grown.key === key ? grown.limit : pageSize;

  const { data, currentData, isFetching, isError, refetch } = useListQuery(
    { ...filters, page: 1, limit },
    options,
  );

  // while more items load, keep showing the ones we already have
  const list = currentData ?? (limit > pageSize ? data : undefined);
  const items = list?.data?.result ?? [];
  const total = list?.data?.meta?.total ?? 0;

  return {
    items,
    refetch,
    isLoaded: Boolean(list),
    isFirstLoading: isFetching && !list,
    isLoadingMore: isFetching && !currentData && Boolean(list),
    // a failed poll keeps the list on screen, so it is not an error here
    isError: isError && !isFetching && !currentData,
    hasMore: Boolean(currentData) && items.length >= limit && total > items.length,
    loadMore: () => setGrown({ key, limit: limit + pageSize }),
  };
}
