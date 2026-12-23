import { Suspense } from "react";
import { DetailSkeleton } from "@/components/skeletons";

import PaymentSuccess from "./PaymentSuccess";

export default function Page() {
  return (
    <Suspense fallback={<DetailSkeleton variant="result" label="Checking payment…" />}>
      <PaymentSuccess/>
    </Suspense>
  );
}