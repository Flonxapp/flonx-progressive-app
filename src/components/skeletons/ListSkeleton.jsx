import { Skeleton, SkeletonRegion } from "./Skeleton";

// Simple rows: icon plus two lines.
export const ListSkeleton = ({ count = 3, label }) => (
  <SkeletonRegion label={label}>
    {Array.from({ length: count }, (_, i) => (
      <div key={i} className="flex items-center gap-3 p-4 border-b border-white/10">
        <Skeleton className="w-10 h-10 shrink-0" rounded="rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3 w-full" />
        </div>
      </div>
    ))}
  </SkeletonRegion>
);
