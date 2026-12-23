"use client";

import GuestLoginEffect from "@/components/HomePage/GuestLoginEffect";

export default function ClientLayout({ children }) {
  return (
    <>
      <GuestLoginEffect />
      <div className="flex flex-col min-h-dvh max-w-3xl mx-auto pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
        <div className="text-white bg-[#0F0B1A] flex-grow min-w-0">{children}</div>
      </div>
    </>
  );
}
