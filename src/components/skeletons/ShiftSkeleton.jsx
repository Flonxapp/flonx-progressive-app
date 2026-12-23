import { Skeleton, SkeletonRegion } from "./Skeleton";
import { CardListSkeleton } from "./CardListSkeleton";

// Bartender shift page: header, shift card, status tabs and order tickets.
export const ShiftSkeleton = ({ label = "Loading your shift…" }) => (
  <div className="px-3">
    <SkeletonRegion label={label}>
      <div className="flex items-center justify-between pt-[92px] pb-5">
        <div className="flex items-center gap-3">
          <Skeleton className="w-10 h-10" rounded="rounded-full" />
          <Skeleton className="h-5 w-28" />
        </div>
        <Skeleton className="h-10 w-36" rounded="rounded-full" />
      </div>
      <div className="bg-[#1A0E2E] p-4 rounded-2xl mb-6 flex gap-3">
        <Skeleton className="w-[70px] h-[70px] shrink-0" rounded="rounded-2xl" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-3 w-2/5" />
        </div>
      </div>
      <div className="flex gap-3 mb-6 overflow-hidden px-1">
        {["w-24", "w-28", "w-36"].map((width, i) => (
          <Skeleton key={i} className={`h-10 shrink-0 ${width}`} rounded="rounded-full" />
        ))}
      </div>
    </SkeletonRegion>
    <CardListSkeleton variant="ticket" count={2} className="" />
  </div>
);
