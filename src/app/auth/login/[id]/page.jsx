"use client";
import React, { useEffect, useState } from "react";
import { Checkbox, message, Spin } from "antd";
import Link from "next/link";
import Image from "next/image";

import Arrow from "@/components/icon/Arrow";
import Image1 from "../../../../../public/img/shopImage.png";
import { useLoginAdminMutation } from "@/redux/Api/userApi";
import { useParams, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { useGetSingleVenueQuery } from "@/redux/Api/venueApi";
import LocationIco from "@/components/icon/LocationIco";
import { FaEyeSlash, FaRegEye } from "react-icons/fa";
import { saveSession } from "@/lib/session";

const Login = () => {
  const { id } = useParams();
  const { data: getSingleVenue } = useGetSingleVenueQuery({ id });
  const venue = getSingleVenue?.data;
const [login, { isLoading }] = useLoginAdminMutation();
  const router = useRouter();
  const dispatch = useDispatch();
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  // ✅ Load saved data from localStorage
  useEffect(() => {
    const savedData = localStorage.getItem("loginData");

    if (savedData) {
      const parsed = JSON.parse(savedData);
      // older versions saved the password too; drop it
      if (parsed.password) {
        localStorage.setItem("loginData", JSON.stringify({ email: parsed.email }));
      }
      setFormValues({
        email: parsed.email || "",
        password: "",
        remember: true,
      });
    }
  }, []);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await login({
        email: formValues.email,
        password: formValues.password,
      }).unwrap();

      const role = res?.data?.role;

      // only bartenders sign in here
      if (role === "bartender") {
        saveSession({
          accessToken: res.data.accessToken,
          refreshToken: res.data.refreshToken,
          role: "bartender",
        });
        toast.success(res?.message || "Login successful");
        router.push(`/shiftDetails/${id}`);

        // remember me
        if (formValues.remember) {
          localStorage.setItem(
            "loginData",
            JSON.stringify({
              email: formValues.email,
            }),
          );
        } else {
          localStorage.removeItem("loginData");
        }
      } else {
        toast.error("Access denied: You are not a bartender");
      }
    } catch (err) {
      toast.error(err?.data?.message || "Login failed");
    }
  };
  const handleForgetPassword = () => {
  if (id) {
    localStorage.setItem("venueId", id);
    localStorage.setItem("resetReturnTo", `/auth/login/${id}`);
  }
};
  return (
    <div className="flex container m-auto bg-[#0F0B1A] justify-center items-center min-h-page px-4 py-6 lg:px-0">
      <div className="w-full">
        {/* Shop Card */}
        <div className="bg-[#1A0E2E] border p-2 border-[#2A2448] rounded-2xl mb-6">
          <Link href={`/shopDetails/${id}`}>
            <div className="flex justify-between items-center gap-3 pr-2">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <Image
                  className="w-[70px] h-[70px] shrink-0 object-cover rounded-2xl"
                  src={venue?.logo || Image1}
                  alt="Logo"
                  width={400}
                  height={400}
                />
                <div className="min-w-0 space-y-1.5">
                  <h2 className="text-[17px] text-white font-semibold">
                    {venue?.name || "Shop Name"}
                  </h2>
                  <p className="text-gray-400 text-[12px] flex gap-1 items-center">
                    <LocationIco /> <span className="min-w-0 line-clamp-2">{venue?.address || "No address found"}</span>
                  </p>
                </div>
              </div>
              <Arrow />
            </div>
          </Link>
        </div>

        <h2 className="text-2xl font-semibold text-white mb-2">
          Venue Bartender Login
        </h2>
        <p className="text-gray-400 mb-6 text-sm">
          Sign in to start your shift and manage venue orders.
        </p>

        {/* Normal Form */}
           <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="text-gray-400 block mb-1">
              Enter Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleChange}
              className="w-full px-3 py-3 bg-[#1D1733] border border-[#2A2448] text-white rounded-lg"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-400 block mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formValues.password}
                onChange={handleChange}
                className="w-full px-3 py-3 bg-[#1D1733] border border-[#2A2448] text-white rounded-lg"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Show or hide password"
                className="absolute right-0 top-0 h-full px-4 text-gray-400"
              >
                {showPassword ? <FaRegEye /> : <FaEyeSlash />}
              </button>
            </div>
          </div>

          {/* Remember */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-gray-400">
              <input
                type="checkbox"
                name="remember"
                checked={formValues.remember}
                onChange={handleChange}
              />
              Remember me
            </label>

            <Link
  href={`/auth/forget-password`}
  onClick={handleForgetPassword}
  className="py-2 text-sm text-[#9D5BFF]"
>
  Forget password?
</Link>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full mt-3 bg-gradient-to-tr from-[#822CE7] to-[#BB82FF] py-3 text-white rounded-full shadow-md hover:opacity-90 transition ${
              isLoading ? "bg-[#b879ff]" : "bg-[#822CE7] hover:bg-[#4a0e8f]"
            }`}
          >
            {isLoading ? (
              <>
                <Spin size="small" />
                <span>Logging in...</span>
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;