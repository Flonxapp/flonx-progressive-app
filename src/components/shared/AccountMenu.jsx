"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { signOutToGuest } from "@/lib/session";
import { useSessionRole } from "@/lib/useSession";
import baseApi from "@/redux/Api/baseApi";
import { useGetProfileQuery } from "@/redux/Api/userApi";

// Navbar account control: sign in / create account for guests, account
// details and sign out for customers. Hidden for bartender sessions.
const AccountMenu = () => {
  const role = useSessionRole();
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useRef(null);
  const isCustomer = role === "customer";
  const { data: profile } = useGetProfileQuery(undefined, {
    skip: !isCustomer,
  });

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  if (role === "bartender") return null;

  const next = encodeURIComponent(pathname || "/");

  const handleSignOut = async () => {
    setBusy(true);
    await signOutToGuest();
    dispatch(baseApi.util.resetApiState());
    setBusy(false);
    setOpen(false);
    toast.success("Signed out");
    router.replace("/");
  };

  const name = profile?.data?.name;
  const email = profile?.data?.email || profile?.data?.user?.email;

  return (
    <div className="sm:relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={isCustomer ? "Account" : "Sign in"}
        className="flex h-10 w-10 items-center justify-center rounded-full text-white bg-white/10 border border-[#822CE7]/50 hover:scale-105 active:scale-95 transition"
      >
        <FaRegUserCircle className="text-2xl" />
      </button>

      {open && (
        <div className="absolute right-3 sm:right-0 top-full mt-2 w-64 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-[#822CE7]/30 bg-[#1A102C] p-4 shadow-2xl">
          {isCustomer ? (
            <>
              <p className="font-semibold text-white truncate">
                {name || "My account"}
              </p>
              {email && (
                <p className="text-xs text-gray-400 truncate">{email}</p>
              )}
              <Link
                href="/myOrder"
                onClick={() => setOpen(false)}
                className="mt-4 block rounded-lg px-3 py-2 text-sm text-white bg-white/5 hover:bg-white/10"
              >
                My orders
              </Link>
              <button
                onClick={handleSignOut}
                disabled={busy}
                className="mt-2 w-full rounded-lg px-3 py-2 text-left text-sm text-red-300 bg-white/5 hover:bg-white/10 disabled:opacity-60"
              >
                {busy ? "Signing out…" : "Sign out"}
              </button>
            </>
          ) : (
            <>
              <p className="text-sm text-[#C9C6D6]">
                You&apos;re ordering as a guest. Create an account to keep your
                orders on any device.
              </p>
              <Link
                href={`/auth/sign-in?next=${next}`}
                onClick={() => setOpen(false)}
                className="mt-4 block text-center rounded-full py-2 text-sm font-semibold text-white bg-gradient-to-tr from-[#822CE7] to-[#BB82FF]"
              >
                Sign in
              </Link>
              <Link
                href={`/auth/sign-up?next=${next}`}
                onClick={() => setOpen(false)}
                className="mt-2 block text-center rounded-full py-2 text-sm font-semibold text-[#BB82FF] border border-[#822CE7]"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default AccountMenu;
