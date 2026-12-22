import { Suspense } from "react";
import SignUp from "./SignUp";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SignUp />
    </Suspense>
  );
}
