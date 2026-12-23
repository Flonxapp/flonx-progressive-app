import { Skeleton, SkeletonRegion } from "./Skeleton";

// Bodies of the detail pages. The page header is rendered by the page itself.

// item details: picture, then the bottom sheet with quantity and button
const Item = () => (
  <div className="flex min-h-[calc(100dvh-80px-env(safe-area-inset-top))] flex-col">
    <div className="relative z-10 flex justify-center mt-2 -mb-20">
      <Skeleton className="w-[min(260px,34dvh)] min-w-[180px] aspect-square" rounded="rounded-3xl" />
    </div>
    <div className="flex flex-1 flex-col bg-gradient-to-br from-[#2A124B] to-[#140625] rounded-t-[40px] px-6 pt-24 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
      <div className="flex flex-col items-center gap-3">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-7 w-24" rounded="rounded-full" />
        <Skeleton className="h-6 w-16" />
      </div>
      <div className="flex items-center justify-center gap-8 mt-6">
        <Skeleton className="w-14 h-14" rounded="rounded-full" />
        <Skeleton className="h-6 w-6" />
        <Skeleton className="w-14 h-14" rounded="rounded-full" />
      </div>
      <Skeleton className="h-12 w-full mt-8" rounded="rounded-full" />
    </div>
  </div>
);

// live order status: order code panel and status row
const Order = () => (
  <>
    <Skeleton className="h-[176px] w-full" rounded="rounded-3xl" />
    <div className="mt-6 flex gap-2 items-center p-3 rounded-xl border border-[#2A2448]">
      <Skeleton className="w-[50px] h-[50px] shrink-0" rounded="rounded-xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
    <Skeleton className="h-4 w-2/3 mx-auto mt-3" />
  </>
);

// past order: venue, date, items and buttons
const Receipt = () => (
  <>
    <div className="bg-[#1A0E2E] rounded-2xl p-4 flex items-center gap-3">
      <Skeleton className="w-[50px] h-[50px] shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
    <div className="bg-[#1A0E2E] mt-4 p-4 rounded-2xl flex justify-between">
      <Skeleton className="h-5 w-24" />
      <Skeleton className="h-5 w-40" />
    </div>
    <div className="bg-[#1A0E2E] mt-4 p-4 rounded-2xl space-y-3">
      <Skeleton className="h-6 w-16" />
      {[0, 1].map((i) => (
        <div key={i} className="flex justify-between items-center">
          <div className="space-y-2">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-5 w-12" />
        </div>
      ))}
      <div className="flex justify-between border-t border-[#2A2448] pt-3">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-5 w-14" />
      </div>
    </div>
    <Skeleton className="h-14 w-full mt-4" rounded="rounded-full" />
    <Skeleton className="h-14 w-full mt-4" rounded="rounded-full" />
  </>
);

// venue / shop details: logo and labelled info cards
const Info = () => (
  <>
    <div className="flex justify-center py-4">
      <Skeleton className="w-[90px] h-[90px]" rounded="rounded-2xl" />
    </div>
    <div className="space-y-4">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="bg-[#1A0E2E] rounded-2xl p-4 border border-[#2A2448]">
          <Skeleton className="h-4 w-24 mb-3" />
          <Skeleton className="h-5 w-2/3" />
        </div>
      ))}
    </div>
  </>
);

// full screen pickup code with the confirm slider
const Pickup = () => (
  <div className="min-h-page flex flex-col justify-between items-center p-6">
    <Skeleton className="h-6 w-40" />
    <div className="flex flex-col items-center gap-4">
      <Skeleton className="h-[72px] w-56" />
      <Skeleton className="h-6 w-28" />
    </div>
    <div className="w-full flex flex-col items-center gap-4">
      <Skeleton className="h-14 w-full" rounded="rounded-full" />
      <Skeleton className="h-4 w-32" />
    </div>
  </div>
);

// payment result: icon, title, message and button
const Result = () => (
  <div className="p-6 flex flex-col items-center gap-4">
    <Skeleton className="h-8 w-32" />
    <Skeleton className="w-20 h-20 mt-6" rounded="rounded-full" />
    <Skeleton className="h-7 w-48" />
    <Skeleton className="h-4 w-64" />
    <Skeleton className="h-12 w-full mt-6" />
  </div>
);

const VARIANTS = {
  item: Item,
  order: Order,
  receipt: Receipt,
  info: Info,
  pickup: Pickup,
  result: Result,
};

export const DetailSkeleton = ({ variant = "info", label }) => {
  const Body = VARIANTS[variant];
  return (
    <SkeletonRegion label={label}>
      <Body />
    </SkeletonRegion>
  );
};
