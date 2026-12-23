"use client";
import React, { useRef, useState } from "react";
import Navigate from "@/components/shared/Navigate";
import ShopDetailsIco from "@/components/icon/ShopDetailsIco";
import LocationIco from "@/components/icon/LocationIco";
import DateIcon from "@/components/icon/DateIcon";
import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { useGetCurrentShiftQuery } from "@/redux/Api/venueApi";
import {
  useGetMyOrderQuery,
  useMarkUnavailableMutation,
  useUpdateStatusMutation,
} from "@/redux/Api/stipApi";
import { Spin } from "antd";
import { toast } from "react-toastify";
import { CardListSkeleton, ShiftSkeleton } from "@/components/skeletons";
import LoadMore from "@/components/shared/LoadMore";
import { useGrowingList } from "@/lib/useGrowingList";
import NoData from "@/components/NoData";
import { useGetProfileQuery } from "@/redux/Api/userApi";

const Page = () => {
  const sliderRef = useRef(null);
  
  const {data: myProfile} = useGetProfileQuery()
  const [sliderState, setSliderState] = useState({});
  const [loadingId, setLoadingId] = useState(null);
  const [loadingType, setLoadingType] = useState("");
  const { data: currentShiftData, isLoading: isShiftLoading } = useGetCurrentShiftQuery();
  const currentShift = currentShiftData?.data?.currentShift;
  const shiftId = currentShift?._id;

  const [activeTab, setActiveTab] = useState("QUEUED");

  // the newest order comes first, so a short page would hide the customers who
  // have waited longest
  const orderList = useGrowingList(
    useGetMyOrderQuery,
    { status: activeTab },
    {
      pageSize: 50,
      skip: !shiftId,
      pollingInterval: 8000,
      skipPollingIfUnfocused: true,
    },
  );
  const { items: orders, refetch } = orderList;
  const [updateStatus] = useUpdateStatusMutation();
  const [markUnavail] = useMarkUnavailableMutation();

  // ================= HANDLERS =================

  const handleMarkUnavailable = async (id) => {
    try {
      setLoadingId(id);
      setLoadingType("mark");
      const res = await markUnavail(id).unwrap();
      toast.success(res?.message || "Marked as unavailable");
      await refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to mark as unavailable");
      console.error(err);
    } finally {
      setLoadingId(null);
      setLoadingType("");
    }
  };

  const handleUpdateStatus = async (id, status, type) => {
    try {
      setLoadingId(id);
      setLoadingType(type);
      await updateStatus({ id, data: { status } }).unwrap();
      await refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Could not update the order");
    } finally {
      setLoadingId(null);
      setLoadingType("");
    }
  };

  const handleMove = (clientX, orderId) => {
    if (!sliderState[orderId]?.dragging) return;
    const rect = sliderRef.current.getBoundingClientRect();
    let newX = clientX - rect.left - 28;
    const max = rect.width - 56;
    if (newX < 0) newX = 0;
    if (newX > max) newX = max;
    setSliderState((prev) => ({
      ...prev,
      [orderId]: { ...prev[orderId], position: newX },
    }));
  };

  const handleEnd = async (orderId) => {
    const state = sliderState[orderId];
    if (!state) return;

    setSliderState((prev) => ({
      ...prev,
      [orderId]: { ...prev[orderId], dragging: false },
    }));

    const rect = sliderRef.current.getBoundingClientRect();
    const max = rect.width - 56;

    if (state.position >= max * 0.9) {
      await handleUpdateStatus(orderId, "READY_FOR_PIC", "ready");
    }

    setSliderState((prev) => ({
      ...prev,
      [orderId]: { dragging: false, position: 0 },
    }));
  };

  // ================= UI HELPERS =================



  const getLoadingLabel = (type) => {
    switch (type) {
      case "mark": return "Marking unavailable...";
      case "start": return "Starting order...";
      case "ready": return "Confirming ready...";
      default: return "Processing...";
    }
  };

  if (isShiftLoading) {
    return <ShiftSkeleton />;
  }

  return (
    <div className="px-3">
      <Navbar />

      {/* HEADER */}
      <div className="flex items-center justify-between gap-2 pt-[92px] pb-5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Navigate />
          <h2 className="text-[16px] italic">Shifts Details</h2>
        </div>

        <Link href={"/venueDetails"}>
          <button className="flex items-center whitespace-nowrap border gap-2 border-[#822CE7] text-[#BB82FF] px-3 sm:px-4 py-2 rounded-full text-sm">
            <ShopDetailsIco /> Venue Details
          </button>
        </Link>
      </div>

      {/* SHIFT CARD */}
   {currentShift ? (
  <div className="bg-gradient-to-r from-[#1A0E2E] to-[#241046] p-4 rounded-2xl mb-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
    <div className="flex min-w-0 gap-3">
      <img
        className="w-[60px] h-[60px] sm:w-[70px] sm:h-[70px] shrink-0 object-cover rounded-2xl"
        src={currentShift?.venue?.logo || "/img/default.png"}
        alt=""
      />

      <div className="min-w-0">
        <h3 className="font-semibold text-[17px] leading-snug line-clamp-2">
          {currentShift?.venue?.name}
        </h3>

        <p className="text-[#C9C6D6] text-[12px] flex gap-1 items-center">
          <LocationIco /> <span className="min-w-0 line-clamp-2">{currentShift?.venue?.address}</span>
        </p>

        <p className="text-[#C9C6D6] text-[12px] flex gap-1 items-center">
          <DateIcon />
          {new Date(currentShift?.startDateTime).toLocaleString()}
        </p>
      </div>
    </div>

    <div className="flex shrink-0 justify-between border-t border-white/10 pt-3 text-sm sm:block sm:border-0 sm:pt-0 sm:text-right">
      <p>Shift Rate</p>
      <p className="font-semibold">${currentShift?.shiftRate}</p>
    </div>
  </div>
) : currentShiftData?.data?.upcomingShift ? (
  <div className="bg-[#1A0E2E] p-5 rounded-2xl text-center">
    <h1 className="text-lg font-semibold">
      Your shift starts in{" "}
      {new Date(
        currentShiftData?.data?.upcomingShift?.startDateTime
      ).toLocaleString()}{" "}
      -{" "}
      {new Date(
        currentShiftData?.data?.upcomingShift?.endDateTime
      ).toLocaleString()}
    </h1>

    <h1 className="text-gray-400 text-sm mt-2">
      You will be able to start managing orders once the shift begins.
    </h1>
  </div>
) : (
  <div className="bg-[#1A0E2E] p-5 rounded-2xl text-center">
    <h1 className="text-lg font-semibold">
      You have no running shift
    </h1>

    <h1 className="text-gray-400 text-sm mt-2">
      No current or upcoming shifts found.
    </h1>
  </div>
)}

      {/* ONLY IF SHIFT EXISTS */}
      {currentShift && (
        <>
          {/* TABS */}
          <div className="no-scrollbar -mx-3 flex gap-2 mb-5 overflow-x-auto px-3 whitespace-nowrap">
            {[
              { label: "Queued", value: "QUEUED" },
              { label: "In Progress", value: "IN_PROGRESS" },
              { label: "Ready For Pickup", value: "READY_FOR_PIC" },
              { label: "Picked", value: "PICKED" },
              { label: "Cancelled", value: "CANCELLED" },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`shrink-0 px-4 py-2 text-sm rounded-full border ${
                  activeTab === tab.value
                    ? "border-white text-white"
                    : "border-gray-600 text-gray-400"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* ORDER LOADING */}
          {orderList.isFirstLoading ? (
            <CardListSkeleton
              variant="ticket"
              count={2}
              className=""
              label="Loading orders…"
            />
          ) : (
            <>
              {orderList.isLoaded && orders.length === 0 && <NoData />}

              {orders.map((order) => {
              
                const isThisLoading = loadingId === order._id;

                return (
                  <div
                    key={order._id}
               
                   className="text-white rounded-2xl p-4 mb-5 relative overflow-hidden"
style={{ backgroundColor: order?.colorCode}}
                  >

                  
                    {isThisLoading && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-2xl backdrop-blur-sm bg-black/40">
                        <Spin size="large" />
                        <p className="text-white font-medium text-sm">
                          {getLoadingLabel(loadingType)}
                        </p>
                      </div>
                    )}

                    {/* HEADER */}
                    <div className="flex justify-between mb-3">
                      <div>
                        <p className="text-sm opacity-80">Order Code</p>
                        <h3 className="text-xl font-bold">{order.orderCode}</h3>
                      </div>
                      <div className="text-right">
                        <p className="text-sm opacity-80">Placed At</p>
                        <p>{new Date(order.createdAt).toLocaleTimeString()}</p>
                      </div>
                    </div>

                    {/* ITEMS */}
                    <div className="border-t border-white/40 pt-3 text-sm">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between gap-3 mb-2">
                          <div className="min-w-0">
                            <p className="italic">{item.product.name}</p>
                            <p className="opacity-80">Quantity: {item.quantity}</p>
                          </div>
                          <p className="shrink-0">${Number(item.price || 0).toFixed(2)}</p>
                        </div>
                      ))}
                    </div>

                    {/* ACTIONS */}
                    <div className="flex border-t border-white/40 pt-3 gap-3 mt-4 flex-col">

                      {/* QUEUED */}
                      {order.status === "QUEUED" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleMarkUnavailable(order._id)}
                            disabled={isThisLoading}
                            className="flex-1 whitespace-nowrap px-2 py-3 text-sm font-semibold rounded-full flex justify-center items-center gap-2 bg-white text-black"
                          >
                            Mark Unavailable
                          </button>

                          <button
                            onClick={() => handleUpdateStatus(order._id, "IN_PROGRESS", "start")}
                            disabled={isThisLoading}
                            className="flex-1 whitespace-nowrap px-2 py-3 text-sm font-semibold rounded-full flex justify-center items-center gap-2 bg-white text-black"
                          >
                            Start Making
                          </button>
                        </div>
                      )}

                      {/* IN_PROGRESS — Slider */}
                      {order.status === "IN_PROGRESS" && (
                        <div
                          ref={sliderRef}
                          className="relative bg-[#D9D9D9] h-14 rounded-full flex items-center px-2 overflow-hidden"
                        >
                          <span className="absolute inset-0 flex items-center justify-center text-gray-700 font-medium">
                            Slide to confirm
                          </span>

                          <div
                            onMouseDown={() => {
                              if (isThisLoading) return;
                              setSliderState((prev) => ({
                                ...prev,
                                [order._id]: { ...prev[order._id], dragging: true },
                              }));
                            }}
                            onMouseUp={() => handleEnd(order._id)}
                            onMouseLeave={() => handleEnd(order._id)}
                            onMouseMove={(e) => handleMove(e.clientX, order._id)}
                            onTouchStart={() => {
                              if (isThisLoading) return;
                              setSliderState((prev) => ({
                                ...prev,
                                [order._id]: { ...prev[order._id], dragging: true },
                              }));
                            }}
                            onTouchEnd={() => handleEnd(order._id)}
                            onTouchCancel={() => handleEnd(order._id)}
                            onTouchMove={(e) => handleMove(e.touches[0].clientX, order._id)}
                            style={{
                              left: sliderState[order._id]?.position || 0,
                              transition: sliderState[order._id]?.dragging ? "none" : "all 0.3s ease",
                              pointerEvents: isThisLoading ? "none" : "auto",
                            }}
                            className="absolute w-14 h-14 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full flex items-center justify-center text-white text-sm cursor-pointer touch-none select-none"
                          >
                            Slide
                          </div>
                        </div>
                      )}

                      {/* READY */}
                      {order.status === "READY_FOR_PIC" && (
                        <button className="w-full bg-white text-black py-2 rounded-full">
                          Waiting for pickup
                        </button>
                      )}

                      {/* PICKED */}
                      {order.status === "PICKED" && (
                        <button className="w-full border py-2 rounded-full">
                          Completed
                        </button>
                      )}

                    </div>
                  </div>
                );
              })}

              <LoadMore list={orderList} variant="ticket" label="Loading more orders…" />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Page;