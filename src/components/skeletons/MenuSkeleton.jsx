import { Skeleton, SkeletonRegion } from "./Skeleton";
import { CardListSkeleton } from "./CardListSkeleton";

const Tabs = () => (
  <div className="flex gap-2 mt-5 overflow-hidden">
    {["w-16", "w-24", "w-20", "w-24"].map((width, i) => (
      <Skeleton key={i} className={`h-10 shrink-0 ${width}`} rounded="rounded-full" />
    ))}
  </div>
);

export const CategoryTabsSkeleton = ({ label = "Loading categories…" }) => (
  <SkeletonRegion label={label}>
    <Tabs />
  </SkeletonRegion>
);

// Whole venue page: venue card, search, category tabs and products.
export const MenuSkeleton = ({ label = "Loading menu…" }) => (
  <div className="pt-[72px] px-3 pb-32">
    <SkeletonRegion label={label}>
      <div className="mt-4 bg-[#1A0E2E] rounded-2xl p-4 border border-[#2A2448]">
        <div className="flex items-center gap-4">
          <Skeleton className="w-[70px] h-[70px] shrink-0" rounded="rounded-2xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        </div>
      </div>
      <Skeleton className="h-10 w-full mt-4" />
      <Tabs />
    </SkeletonRegion>
    <CardListSkeleton variant="product" count={4} className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2" />
  </div>
);
