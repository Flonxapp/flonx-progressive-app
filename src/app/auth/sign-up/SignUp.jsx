"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import {
  AuthShell,
  Field,
  inputClass,
  PasswordInput,
  SubmitButton,
} from "@/components/auth/AuthShell";
import { ensureFreshToken } from "@/lib/session";
import { safeNextPath, useSessionRole } from "@/lib/useSession";
import { useRegisterCustomerMutation } from "@/redux/Api/userApi";

const MIN_PASSWORD = 8;

const SignUp = () => {
  const router = useRouter();
  const role = useSessionRole();
  const next = safeNextPath(useSearchParams().get("next"));
  const [register, { isLoading }] = useRegisterCustomerMutation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const update = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < MIN_PASSWORD) {
      toast.error(`Password must be at least ${MIN_PASSWORD} characters`);
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }
    const email = form.email.trim().toLowerCase();
    try {
      // the request carries the guest session, so the server can move this
      // device's orders to the new account once the email is confirmed
      await ensureFreshToken();
      await register({
        name: form.name.trim(),
        email,
        password: form.password,
        confirmPassword: form.confirmPassword,
      }).unwrap();
      toast.success("We sent a 6-digit code to your email.");
      router.push(
        `/auth/verify-email?email=${encodeURIComponent(email)}&next=${encodeURIComponent(next)}`,
      );
    } catch (err) {
      toast.error(err?.data?.message || "Could not create your account");
    }
  };

  if (role === "customer") {
    return (
      <AuthShell title="You're signed in">
        <Link href={next} className="text-[#BB82FF] underline">
          Continue
        </Link>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Keep your order history on every device and check out faster."
    >
      {role === "guest" && (
        <p className="mb-6 rounded-xl border border-[#2A2448] bg-[#1A0E2E] p-3 text-sm text-[#C9C6D6]">
          Orders you already placed on this device will be saved to your new
          account.
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Name">
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={form.name}
            onChange={update}
            className={inputClass}
            placeholder="Your name"
          />
        </Field>
        <Field label="Email">
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={update}
            className={inputClass}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Password">
          <PasswordInput
            name="password"
            autoComplete="new-password"
            required
            minLength={MIN_PASSWORD}
            maxLength={128}
            value={form.password}
            onChange={update}
            placeholder={`At least ${MIN_PASSWORD} characters`}
          />
        </Field>
        <Field label="Confirm password">
          <PasswordInput
            name="confirmPassword"
            autoComplete="new-password"
            required
            maxLength={128}
            value={form.confirmPassword}
            onChange={update}
            placeholder="Repeat your password"
          />
        </Field>
        <SubmitButton loading={isLoading}>Create account</SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-[#C9C6D6]">
        Already have an account?{" "}
        <Link
          href={`/auth/sign-in?next=${encodeURIComponent(next)}`}
          className="text-[#BB82FF] font-semibold"
        >
          Sign in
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

export default SignUp;
