"use client";
import { useEffect, useRef } from "react";
import { CardListSkeleton } from "@/components/skeletons";

/** Goes under a `useGrowingList` list: loads more when it scrolls into view. */
const LoadMore = ({ list, variant, label }) => {
  const sentinelRef = useRef(null);
  const loadMoreRef = useRef(list.loadMore);

  useEffect(() => {
    loadMoreRef.current = list.loadMore;
  });

  useEffect(() => {
    if (!list.hasMore || !sentinelRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && loadMoreRef.current(),
      { rootMargin: "300px" },
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [list.hasMore, list.items.length]);

  if (list.isLoadingMore) {
    return <CardListSkeleton variant={variant} count={1} label={label} />;
  }
  if (list.isError) {
    return (
      <div className="py-6 text-center">
        <p className="text-sm text-[#C9C6D6]">Could not load the list.</p>
        <button
          onClick={() => list.refetch()}
          className="mt-3 rounded-full border border-[#822CE7] px-6 py-2.5 text-sm font-semibold text-[#BB82FF]"
        >
          Try again
        </button>
      </div>
    );
  }
  return list.hasMore ? <div ref={sentinelRef} className="h-px" /> : null;
};

export default LoadMore;
