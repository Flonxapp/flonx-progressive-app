"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  AuthShell,
  Field,
  inputClass,
  PasswordInput,
  SubmitButton,
} from "@/components/auth/AuthShell";
import { saveSession } from "@/lib/session";
import { safeNextPath } from "@/lib/useSession";
import baseApi from "@/redux/Api/baseApi";
import {
  useLoginAdminMutation,
  useResendVerifyEmailMutation,
} from "@/redux/Api/userApi";

const SignIn = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const next = safeNextPath(useSearchParams().get("next"));
  const [login, { isLoading }] = useLoginAdminMutation();
  const [resendCode] = useResendVerifyEmailMutation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    try {
      const res = await login({ email: cleanEmail, password }).unwrap();
      const role = res?.data?.role;

      if (role !== "customer") {
        toast.error(
          role === "bartender"
            ? "This is a bartender account. Bartenders sign in from the venue page."
            : "This account is for the venue dashboard, not for ordering.",
        );
        return;
      }

      saveSession({
        accessToken: res.data.accessToken,
        refreshToken: res.data.refreshToken,
        role: "customer",
      });
      // drop data cached for the guest session
      dispatch(baseApi.util.resetApiState());
      toast.success("Welcome back!");
      router.replace(next);
    } catch (err) {
      const message = err?.data?.message || "Sign in failed";
      // account exists but the email was never confirmed
      if (/verif/i.test(message)) {
        await resendCode({ email: cleanEmail }).unwrap().catch(() => {});
        toast.info("Please confirm your email first. We sent you a new code.");
        router.push(
          `/auth/verify-email?email=${encodeURIComponent(cleanEmail)}&next=${encodeURIComponent(next)}`,
        );
        return;
      }
      toast.error(message);
    }
  };

  const rememberReturn = () => {
    // the shared reset-password flow returns here when done
    localStorage.setItem("resetReturnTo", "/auth/sign-in");
  };

  return (
    <AuthShell
      title="Sign in"
      subtitle="See your orders on any device and check out faster."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Email">
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Password">
          <PasswordInput
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your password"
          />
        </Field>
        <div className="text-right">
          <Link
            href="/auth/forget-password"
            onClick={rememberReturn}
            className="py-2 text-sm text-[#BB82FF]"
          >
            Forgot password?
          </Link>
        </div>
        <SubmitButton loading={isLoading}>Sign in</SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-[#C9C6D6]">
        New to FLŌNX?{" "}
        <Link
          href={`/auth/sign-up?next=${encodeURIComponent(next)}`}
          className="text-[#BB82FF] font-semibold"
        >
          Create an account
        </Link>
      </p>
      <p className="mt-3 text-center text-sm">
        <Link href={next} className="text-gray-400 underline">
          Continue as guest
        </Link>
      </p>
    </AuthShell>
  );
};

export default SignIn;
