import { Suspense } from "react";
import { FormSkeleton } from "@/components/skeletons";
import ForgetPass from "./ForgetPass";



export default function Page() {
  return (
    <Suspense fallback={<FormSkeleton />}>
      <ForgetPass/>
    </Suspense>
  );
}