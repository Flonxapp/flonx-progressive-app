

import LeftArray from "@/components/icon/LeftArray";

import React from "react";
import logo from "../../../public/img/logo.png";
import Image from "next/image";
import Glass from "@/components/icon/Glass";
import Mark from "@/components/icon/Mark";
import HomeIco from "@/components/icon/HomeIco";
import HowWork from "./HowWork";
import Navigate from "@/components/shared/Navigate";

// sign-up pages of the bartender and venue-owner dashboards
const BARTENDER_DASHBOARD_URL = (
  process.env.NEXT_PUBLIC_BARTENDER_DASHBOARD_URL ||
  "https://bartender.flonxapp.com"
).replace(/\/+$/, "");
const VENUE_DASHBOARD_URL = (
  process.env.NEXT_PUBLIC_VENUE_DASHBOARD_URL || "https://venue.flonxapp.com"
).replace(/\/+$/, "");
import Link from "next/link";
const JoinNow = () => {


  return (
    <div className="">
      {/* Header */}
      <div className="px-3">
        <div className="flex items-center justify-between relative pt-6">
        <Navigate></Navigate>

          <h1 className="text-[16px] italic">Join Now</h1>
          <div className="w-10"></div>
        </div>

        {/* Logo Section */}
        <div className="text-center mt-12">
          <div className="flex justify-center">
            <Image src={logo} alt="Logo" width={120} height={40} priority />
          </div>

          <h3 className="mt-8 text-2xl font-semibold leading-snug">
            Faster orders. No lines. <br />
            Better nights.
          </h3>

          <p className="mt-6 text-[#C9C6D6] text-sm leading-relaxed max-w-md mx-auto">
            FLŌNX lets you order drinks, track your order in real time, and pick
            up faster — right from your phone.
          </p>

          <p className="mt-4 text-gray-400 text-sm">
            No waiting. No shouting. No confusion.
          </p>
        </div>

        {/* Customers: order right here, no app or account needed */}
        <div className="mt-10 rounded-3xl p-5 bg-gradient-to-br from-[#822CE7] to-[#BB82FF] shadow-xl">
          <h4 className="font-semibold text-xl text-white">Want a drink?</h4>
          <p className="mt-2 text-sm text-white/90">
            Order right here in your browser. No app, no account, no sign-up.
            Find your bar, pick your drinks and pay securely.
          </p>
          <Link href="/">
            <button className="mt-5 w-full py-3 rounded-full bg-white text-[#822CE7] font-semibold shadow-lg hover:scale-[1.02] active:scale-95 transition">
              Order Now in Browser →
            </button>
          </Link>
        </div>

        <h3 className="mt-12 text-center text-lg font-semibold">
          For bartenders & bars
        </h3>

        {/* Card 1 */}
        <div className="mt-6 bg-gradient-to-br from-[#2A124B] to-[#1A0830] rounded-3xl p-3 shadow-xl border border-[#2A2448]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-[#822CE7] to-[#BB82FF] flex items-center justify-center">
              <Glass></Glass>
            </div>
            <div>
              <h4 className="font-semibold text-lg">Join as a Bartender</h4>
              <p className="text-sm text-[#C9C6D6]">For professionals</p>
            </div>
          </div>

          <ul className="mt-6 space-y-3 text-sm text-[#C9C6D6]">
            <h1 className="flex items-center gap-2">
              <Mark></Mark> Create a bartender profile
            </h1>
            <h1 className="flex items-center gap-2">
              <Mark></Mark> Receive tips via Stripe
            </h1>
            <h1 className="flex items-center gap-2">
              <Mark></Mark> Accept bar & private event gigs
            </h1>
            <h1 className="flex items-center gap-2">
              <Mark></Mark> Get rated and reviewed
            </h1>
          </ul>

          <Link href={`${BARTENDER_DASHBOARD_URL}/joinAs`}>
          <button className="mt-8 w-full py-3 rounded-full bg-gradient-to-r from-[#822CE7] to-[#BB82FF] font-semibold shadow-lg hover:scale-[1.02] active:scale-95 transition">
            Join as Bartender
          </button></Link>
        </div>

        {/* Card 2 */}
        <div className="mt-8 bg-gradient-to-br from-[#2A124B] to-[#1A0830] rounded-3xl p-3 shadow-xl border border-[#2A2448]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 shrink-0 rounded-full bg-gradient-to-br from-[#822CE7] to-[#BB82FF] flex items-center justify-center">
              <HomeIco></HomeIco>
            </div>
            <div>
              <h4 className="font-semibold text-lg">Join as a Bar Owner</h4>
              <p className="text-sm text-[#C9C6D6]">For venues</p>
            </div>
          </div>

          <ul className="mt-6 space-y-3 text-sm text-[#C9C6D6]">
            <h1 className="flex items-center gap-2">
              <Mark></Mark> Create your bar profile
            </h1>
            <h1 className="flex items-center gap-2">
              <Mark></Mark> Access the admin dashboard
            </h1>
            <h1 className="flex items-center gap-2">
              <Mark></Mark> Add menus & prices
            </h1>
            <h1 className="flex items-center gap-2">
              <Mark></Mark> Invite and manage bartenders
            </h1>
          </ul>

          <Link href={`${VENUE_DASHBOARD_URL}/joinAs`}>
          <button className="mt-8 w-full py-3 rounded-full bg-gradient-to-r from-[#822CE7] to-[#BB82FF] font-semibold shadow-lg hover:scale-[1.02] active:scale-95 transition">
        Join as a venue

          </button></Link>
        </div>
      </div>
      <HowWork></HowWork>
    </div>
  );
};

export default JoinNow;
