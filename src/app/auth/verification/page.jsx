import { Suspense } from "react";
import { FormSkeleton } from "@/components/skeletons";


import Verify from "./Verification";

export default function Page() {
  return (
    <Suspense fallback={<FormSkeleton />}>
      <Verify/>
    </Suspense>
  );
}