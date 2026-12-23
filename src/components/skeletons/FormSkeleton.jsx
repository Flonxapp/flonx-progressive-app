import { Skeleton, SkeletonRegion } from "./Skeleton";

// Centered card with a title, inputs and a submit button.
export const FormSkeleton = ({ fields = 1, label }) => (
  <SkeletonRegion
    label={label}
    className="flex justify-center items-center min-h-screen px-4 lg:px-0"
  >
    <div className="w-full max-w-lg p-8 rounded-lg bg-[#822CE71A]">
      <Skeleton className="h-8 w-48 mb-3" />
      <Skeleton className="h-4 w-3/4 mb-6" />
      <div className="space-y-4">
        {Array.from({ length: fields }, (_, i) => (
          <div key={i}>
            <Skeleton className="h-4 w-28 mb-2" />
            <Skeleton className="h-11 w-full" />
          </div>
        ))}
        <Skeleton className="h-12 w-full" rounded="rounded-full" />
      </div>
    </div>
  </SkeletonRegion>
);
