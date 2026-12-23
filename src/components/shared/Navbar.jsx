"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import logo from "../../../public/img/logo.png";
import Link from "next/link";
import { IoMdNotificationsOutline } from "react-icons/io";
import { MdDeleteOutline, MdOutlineNotificationImportant, MdOutlineReceiptLong } from "react-icons/md";
import { useDeleteNotificationMutation, useGetNotificationQuery, useSeeAllNotificationsMutation } from "@/redux/Api/webmanageApi";
import { toast } from "react-toastify";
import AccountMenu from "./AccountMenu";
import { ListSkeleton } from "../skeletons";

export const Navbar = () => {
const { data: notificationData, isLoading } = useGetNotificationQuery();
const [deleteNotification] = useDeleteNotificationMutation();
  const [allSeeNotification]  = useSeeAllNotificationsMutation();
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationsRef = useRef(null);

  useEffect(() => {
    if (!showNotifications) return;
    const close = (e) => {
      if (!notificationsRef.current?.contains(e.target)) setShowNotifications(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [showNotifications]);
const notifications = notificationData?.data?.result || [];
const unreadCount = notificationData?.data?.meta?.unreadCount || 0;
 const handleReadAll = async () => {
  try {
    await allSeeNotification().unwrap();
  } catch (error) {
  }
};
//df
const formatDate = (date) => {
  return new Date(date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};
const handleDeleteNotification = async (id) => {
  try {
    const res = await deleteNotification(id).unwrap();
    toast.success(res?.message || "Notification deleted");
  } catch (error) {
    toast.error(error?.data?.message || "Failed to delete notification");
  }
};
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#1A0E2E]/90 backdrop-blur-md shadow-sm pt-[env(safe-area-inset-top)]">
      <div className="flex items-center justify-between gap-2 px-3 h-[72px] mx-auto max-w-3xl">
        {/* Left - Logo */}
        <Link href="/" className="min-w-[56px] shrink">
          <Image
            src={logo}
            alt="Logo"
            width={120}
            height={40}
            priority
            className="w-[80px] sm:w-[120px] h-auto"
          />
        </Link>

        {/* Right Side */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 sm:relative">
          {/* Notification Button */}
         

          <Link href="/myOrder">
            <button
              aria-label="My Order"
              className="flex h-10 items-center justify-center whitespace-nowrap px-2.5 sm:px-4 text-xs sm:text-sm rounded-full text-[#BB82FF] font-semibold
              border border-[#822CE7]
              hover:scale-105 active:scale-95
              transition-all duration-300 shadow-md hover:shadow-lg"
            >
              {/* icon only on very narrow phones */}
              <MdOutlineReceiptLong className="text-xl min-[350px]:hidden" />
              <span className="hidden min-[350px]:inline">My Order</span>
            </button>
          </Link>

          <Link href="/joinNow">
            <button
              className="flex h-10 items-center whitespace-nowrap px-2.5 sm:px-4 text-xs sm:text-sm rounded-full text-white font-semibold
              bg-gradient-to-tr from-[#822CE7] to-[#BB82FF]
              hover:scale-105 active:scale-95
              transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Join Now
            </button>
          </Link>

          <AccountMenu />

          <div ref={notificationsRef}>
           <button
            onClick={() => setShowNotifications((prev) => !prev)}
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-white 
              bg-gradient-to-tr from-[#822CE7] to-[#BB82FF]
              hover:scale-105 active:scale-95
              transition-all duration-300 shadow-md hover:shadow-lg"
          >
           <MdOutlineNotificationImportant  className="text-2xl"/>

           {unreadCount > 0 && (
    <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-5 h-5 px-1 text-[10px] font-bold text-white bg-red-500 rounded-full">
      {unreadCount}
    </span>
  )}
          </button>

          {/* Notification Popup */}
          {showNotifications && (
  <div className="absolute top-full mt-2 left-3 right-3 sm:left-auto sm:right-0 sm:w-[380px] bg-[#1A102C] border border-[#822CE7]/30 rounded-2xl shadow-2xl overflow-hidden">

    {/* Header */}
    <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#822CE7] to-[#BB82FF]">
      <div>
        <h3 className="font-semibold text-white">Notifications</h3>
        <p className="text-xs text-white/80">
          {unreadCount} unread
        </p>
      </div>

      {notifications.length > 0 && (
        <button
          onClick={handleReadAll}
          className="text-xs whitespace-nowrap bg-white/20 px-3 py-2 rounded-full hover:bg-white/30 transition"
        >
          Mark all read
        </button>
      )}
    </div>

    {/* Body */}
    <div className="max-h-[min(450px,65dvh)] overflow-y-auto overscroll-contain">
      {isLoading ? (
        <ListSkeleton label="Loading notifications…" />
      ) : notifications.length > 0 ? (
        notifications.map((item) => (
          <div
            key={item._id}
            className={`p-4 border-b border-white/10 hover:bg-[#25153f] transition ${
              !item.isRead ? "bg-[#24123f]" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-3">
  <div className="flex-1 min-w-0">
    <div className="flex items-center gap-2 mb-1">
      <span className="text-xs px-2 py-1 rounded-full bg-[#822CE7]/20 text-[#BB82FF]">
        {item.type.replaceAll("_", " ")}
      </span>

      {!item.isRead && (
        <span className="w-2 h-2 rounded-full bg-red-500" />
      )}
    </div>

    <h4 className="font-semibold text-white">
      {item.title}
    </h4>

    <p className="text-sm text-gray-300 mt-1">
      {item.message}
    </p>

    {item?.data?.meta?.orderCode && (
      <div className="flex flex-wrap gap-2 mt-2">
        <span className="text-xs px-2 py-1 rounded-full bg-blue-500/20 text-blue-300">
          Order #{item.data.meta.orderCode}
        </span>

        {item?.data?.meta?.status && (
          <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-300">
            {item.data.meta.status}
          </span>
        )}
      </div>
    )}

    <p className="text-[11px] text-gray-500 mt-2">
      {formatDate(item.createdAt)}
    </p>
  </div>

  {/* Delete Button */}
  <button
    onClick={() => handleDeleteNotification(item._id)}
    className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
  >
    <MdDeleteOutline className="text-xl" />
  </button>
</div>
          </div>
        ))
      ) : (
        <div className="p-10 text-center">
          <MdOutlineNotificationImportant className="mx-auto text-5xl text-gray-500 mb-3" />
          <p className="text-gray-400">No notifications found</p>
        </div>
      )}
    </div>
  </div>
)}
          </div>
        </div>
      </div>
    </nav>
  );
};