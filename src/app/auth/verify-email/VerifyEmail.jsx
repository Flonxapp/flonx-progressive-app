"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  AuthShell,
  Field,
  inputClass,
  SubmitButton,
} from "@/components/auth/AuthShell";
import { saveSession } from "@/lib/session";
import { safeNextPath } from "@/lib/useSession";
import baseApi from "@/redux/Api/baseApi";
import {
  useResendVerifyEmailMutation,
  useVerifyEmailMutation,
} from "@/redux/Api/userApi";

const RESEND_SECONDS = 60;

const VerifyEmail = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const params = useSearchParams();
  const email = params.get("email") || "";
  const next = safeNextPath(params.get("next"));
  const [code, setCode] = useState("");
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);
  const [verify, { isLoading }] = useVerifyEmailMutation();
  const [resend, { isLoading: resending }] = useResendVerifyEmailMutation();

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      toast.error("Enter the 6-digit code from the email");
      return;
    }
    try {
      const res = await verify({ email, verifyCode: Number(code) }).unwrap();
      if (res?.data?.accessToken) {
        saveSession({
          accessToken: res.data.accessToken,
          refreshToken: res.data.refreshToken,
          role: "customer",
        });
        dispatch(baseApi.util.resetApiState());
        toast.success("Your account is ready!");
        router.replace(next);
      } else {
        toast.success("Email confirmed. Please sign in.");
        router.replace(`/auth/sign-in?next=${encodeURIComponent(next)}`);
      }
    } catch (err) {
      toast.error(err?.data?.message || "That code didn't work");
    }
  };

  const handleResend = async () => {
    try {
      await resend({ email }).unwrap();
      toast.success("A new code is on its way.");
      setCooldown(RESEND_SECONDS);
    } catch (err) {
      toast.error(err?.data?.message || "Could not send a new code");
    }
  };

  if (!email) {
    return (
      <AuthShell title="Confirm your email">
        <Link href="/auth/sign-up" className="inline-block py-2 text-[#BB82FF] underline">
          Start sign-up
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Confirm your email"
      subtitle={`Enter the 6-digit code we sent to ${email}.`}
      backHref="/auth/sign-up"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Code">
          <input
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className={`${inputClass} tracking-[0.5em] text-center text-xl`}
            placeholder="••••••"
          />
        </Field>
        <SubmitButton loading={isLoading}>Confirm</SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-[#C9C6D6]">
        Didn&apos;t get it? Check spam, or{" "}
        {cooldown > 0 ? (
          <span className="text-gray-500">resend in {cooldown}s</span>
        ) : (
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="text-[#BB82FF] font-semibold"
          >
            send a new code
          </button>
        )}
      </p>
    </AuthShell>
  );
};

export default VerifyEmail;
