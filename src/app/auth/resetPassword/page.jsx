import { Suspense } from "react";
import { FormSkeleton } from "@/components/skeletons";


import ResetPass from "./ResetPass";

export default function Page() {
  return (
    <Suspense fallback={<FormSkeleton fields={2} />}>
      <ResetPass/>
    </Suspense>
  );
}