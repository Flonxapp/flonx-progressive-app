"use client";

import Image from "next/image";
import Link from "next/link";
import { Spin } from "antd";
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import { useState } from "react";
import logo from "../../../public/img/logo.png";
import LeftArray from "../icon/LeftArray";

// Shared layout and inputs for the customer sign-in / sign-up pages.

export const inputClass =
  "w-full px-3 py-3 bg-[#1D1733] border border-[#2A2448] text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-[#822CE7] placeholder-white/40";

export const AuthShell = ({ title, subtitle, children, backHref = "/" }) => (
  <div className="min-h-page bg-[#0F0B1A] px-4 pb-10">
    <div className="max-w-md mx-auto">
      <div className="flex items-center justify-between pt-6">
        <Link
          href={backHref}
          aria-label="Back"
          className="w-10 h-10 rounded-full border border-purple-400/30 flex items-center justify-center bg-white/5"
        >
          <LeftArray />
        </Link>
        <Image src={logo} alt="FLŌNX" width={100} height={34} priority />
        <div className="w-10" />
      </div>

      <h1 className="mt-10 text-2xl font-semibold text-white">{title}</h1>
      {subtitle && <p className="mt-2 text-sm text-[#C9C6D6]">{subtitle}</p>}

      <div className="mt-8">{children}</div>
    </div>
  </div>
);

export const Field = ({ label, children }) => (
  <label className="block">
    <span className="block mb-1 text-sm text-gray-400">{label}</span>
    {children}
  </label>
);

export const PasswordInput = (props) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input {...props} type={show ? "text" : "password"} className={`${inputClass} pr-12`} />
      <button
        type="button"
        aria-label={show ? "Hide password" : "Show password"}
        onClick={() => setShow((v) => !v)}
        className="absolute right-0 top-0 h-full px-4 text-gray-400"
      >
        {show ? <FaRegEye /> : <FaEyeSlash />}
      </button>
    </div>
  );
};

export const SubmitButton = ({ loading, children }) => (
  <button
    type="submit"
    disabled={loading}
    className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-white font-semibold bg-gradient-to-tr from-[#822CE7] to-[#BB82FF] disabled:opacity-60"
  >
    {loading && <Spin size="small" />}
    {children}
  </button>
);
