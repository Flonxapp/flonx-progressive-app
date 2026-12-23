import { Suspense } from "react";
import { FormSkeleton } from "@/components/skeletons";
import PaymentPage from "./Payment";


export default function Page() {
  return (
    <Suspense fallback={<FormSkeleton fields={2} label="Loading payment…" />}>
      <PaymentPage />
    </Suspense>
  );
}