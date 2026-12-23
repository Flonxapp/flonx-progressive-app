// Base building blocks for the loading skeletons.

export const Skeleton = ({ className = "", rounded = "rounded-lg" }) => (
  <div
    aria-hidden="true"
    className={`relative overflow-hidden bg-[#2A2448]/60 ${rounded} ${className}`}
  >
    <span className="flonx-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
  </div>
);

export const SkeletonRegion = ({
  label = "Loading…",
  className = "",
  children,
}) => (
  <div role="status" aria-live="polite" className={className}>
    <span className="sr-only">{label}</span>
    {children}
  </div>
);
