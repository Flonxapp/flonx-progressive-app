import { Skeleton, SkeletonRegion } from "./Skeleton";

// home page venue card
const VenueCard = () => (
  <div className="bg-[#1A0E2E] rounded-2xl p-4 shadow-lg border border-[#2A2448]">
    <div className="flex justify-between items-center">
      <div className="flex flex-1 items-center gap-4">
        <Skeleton className="w-[70px] h-[70px] shrink-0" rounded="rounded-2xl" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-7 w-20" rounded="rounded-full" />
          <Skeleton className="h-[18px] w-3/4" />
        </div>
      </div>
      <Skeleton className="w-4 h-4 ml-3" />
    </div>
  </div>
);

// venue menu product row
const ProductCard = () => (
  <div className="flex justify-between items-center bg-[#1A0E2E] p-4 rounded-2xl">
    <div className="flex flex-1 gap-4 items-center">
      <Skeleton className="w-[60px] h-[60px] shrink-0" rounded="rounded-xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-2/3" />
        <Skeleton className="h-4 w-12" />
      </div>
    </div>
    <Skeleton className="w-10 h-10 ml-3 shrink-0" rounded="rounded-full" />
  </div>
);

// customer order with its status badge
const OrderCard = () => (
  <div className="bg-[#1A0E2E] rounded-2xl p-4 border border-[#2A2448]">
    <div className="flex justify-between items-center mb-3">
      <div className="space-y-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-40" />
      </div>
      <Skeleton className="h-7 w-24" rounded="rounded-full" />
    </div>
    <div className="flex items-center gap-3">
      <Skeleton className="w-[50px] h-[50px] shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-16" />
      </div>
      <Skeleton className="h-5 w-12" />
    </div>
    <div className="flex justify-between items-center mt-4 border-t border-[#2A2448] pt-3">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-5 w-14" />
    </div>
  </div>
);

// bartender order ticket
const TicketCard = () => (
  <div className="bg-[#1A0E2E] rounded-2xl p-4 mb-5 border border-[#2A2448]">
    <div className="flex justify-between mb-3">
      <div className="space-y-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-6 w-24" />
      </div>
      <div className="space-y-2 flex flex-col items-end">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
    <div className="border-t border-[#2A2448] pt-3 space-y-2">
      <Skeleton className="h-4 w-2/5" />
      <Skeleton className="h-4 w-1/4" />
    </div>
    <div className="flex gap-3 border-t border-[#2A2448] pt-3 mt-4">
      <Skeleton className="h-10 flex-1" rounded="rounded-full" />
      <Skeleton className="h-10 flex-1" rounded="rounded-full" />
    </div>
  </div>
);

// checkout cart item with quantity controls
const CartCard = () => (
  <div className="bg-[#1A0E2E] p-4 rounded-2xl border border-[#2A2448]">
    <div className="flex justify-between items-center border-b border-[#2A2448] pb-4">
      <div className="flex flex-1 gap-4 items-center">
        <Skeleton className="w-[70px] h-[70px] shrink-0" rounded="rounded-xl" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-2/3" />
          <Skeleton className="h-3 w-12" />
        </div>
      </div>
      <Skeleton className="w-10 h-10 ml-3 shrink-0" rounded="rounded-full" />
    </div>
    <div className="flex items-center justify-between mt-3">
      <div className="flex items-center gap-4">
        <Skeleton className="w-10 h-10" rounded="rounded-full" />
        <Skeleton className="h-5 w-6" />
        <Skeleton className="w-10 h-10" rounded="rounded-full" />
      </div>
      <Skeleton className="h-5 w-16" />
    </div>
  </div>
);

const VARIANTS = {
  venue: VenueCard,
  product: ProductCard,
  order: OrderCard,
  ticket: TicketCard,
  cart: CartCard,
};

export const CardListSkeleton = ({
  count = 3,
  variant = "venue",
  label,
  className = "space-y-4",
}) => {
  const Card = VARIANTS[variant];
  return (
    <SkeletonRegion label={label} className={className}>
      {Array.from({ length: count }, (_, i) => (
        <Card key={i} />
      ))}
    </SkeletonRegion>
  );
};
