"use client";

import LeftArray from "@/components/icon/LeftArray";
import NoData from "@/components/NoData";
import Navigate from "@/components/shared/Navigate";
import { CardListSkeleton } from "@/components/skeletons";
import { useGetMyOrderQuery } from "@/redux/Api/stipApi";
import LoadMore from "@/components/shared/LoadMore";
import { useGrowingList } from "@/lib/useGrowingList";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSessionRole } from "@/lib/useSession";

const STATUS_LABEL = {
  QUEUED: "Queued",
  IN_PROGRESS: "In progress",
  READY_FOR_PIC: "Ready for pickup",
  PICKED: "Picked up",
  CANCELLED: "Cancelled",
};

const MyOrder = () => {
  const [status, setStatus] = useState("CURRENT_ORDER");
  const role = useSessionRole();

  // skeleton only while the selected tab has nothing yet; polling keeps the list
  const orders = useGrowingList(
    useGetMyOrderQuery,
    { status },
    { pollingInterval: 15000, skipPollingIfUnfocused: true },
  );

  return (
    <div className="px-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
      {/* Header */}
      <div className="flex items-center justify-between relative pt-6 pb-6">
        <Link href={"/"}>
          {" "}
          <button className=" w-10 h-10  rounded-full border border-purple-400/30 flex items-center justify-center bg-white/5 backdrop-blur-md">
            <LeftArray></LeftArray>
          </button>
        </Link>
        <h1 className="text-[16px] italic">My Order</h1>
        <div className="w-10"></div>
      </div>

      {role === "guest" && (
        <div className="rounded-2xl border border-[#2A2448] bg-[#1A0E2E] p-4">
          <p className="text-sm text-[#C9C6D6]">
            Guest orders are saved on this device only. Create a free account
            to keep them and see them anywhere.
          </p>
          <div className="mt-3 flex gap-2">
            <Link
              href="/auth/sign-up?next=/myOrder"
              className="flex-1 whitespace-nowrap text-center rounded-full py-2.5 px-2 text-sm font-semibold text-white bg-gradient-to-tr from-[#822CE7] to-[#BB82FF]"
            >
              Create account
            </Link>
            <Link
              href="/auth/sign-in?next=/myOrder"
              className="flex-1 whitespace-nowrap text-center rounded-full py-2.5 px-2 text-sm font-semibold text-[#BB82FF] border border-[#822CE7]"
            >
              Sign in
            </Link>
          </div>
        </div>
      )}

      {/* Status */}
      <div className="flex gap-2 mt-4">
        <button
          className={`flex-1 whitespace-nowrap px-2 py-2.5 text-sm rounded-full ${
            status === "CURRENT_ORDER"
              ? "bg-purple-600 text-white"
              : "bg-[#1A0830] text-white border border-[#2A2448]"
          }`}
          onClick={() => setStatus("CURRENT_ORDER")}
        >
          Current orders
        </button>

        <button
          className={`flex-1 whitespace-nowrap px-2 py-2.5 text-sm rounded-full ${
            status === "PAST_ORDER"
              ? "bg-purple-600 text-white"
              : "bg-[#1A0830] text-white border border-[#2A2448]"
          }`}
          onClick={() => setStatus("PAST_ORDER")}
        >
          Past orders
        </button>
      </div>

      {orders.isFirstLoading ? (
        <CardListSkeleton
          variant="order"
          className="space-y-4 mt-4"
          label="Loading orders…"
        />
      ) : (
        <>
          {/* Orders */}
          <div className="space-y-4 mt-4">
            {orders.items.map((order) => {
              const redirectPath =
                order?.status === "READY_FOR_PIC"
                  ? `/ready_for_pickup/${order?._id}`
                  : order?.status === "PICKED"
                    ? `/past_order_details/${order?._id}`
                    : `/myOrder/${order?._id}`;

              const color = order?.colorCode || "#F97316";

              return (
                <div
                  key={order._id}
                  className="bg-[#1A0E2E] rounded-2xl p-4 border border-[#2A2448]"
                >
                  <Link href={redirectPath}>
                    {/* Top */}
                    <div className="flex justify-between items-start gap-3 mb-3">
                      <div className="min-w-0">
                        <h2 className="text-white font-semibold">
                          Order #{order.orderCode}
                        </h2>
                        <p className="text-gray-400 text-sm">
                          {new Date(order.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <span
                        className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full text-xs sm:text-sm"
                        style={{
                          backgroundColor: `${color}1A`,
                          color: color,
                        }}
                      >
                        • {STATUS_LABEL[order.status] || order.status}
                      </span>
                    </div>

                    {/* Products */}
                    <div className="space-y-3">
                      {order.items?.map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <Image
                            src={item?.product?.image || "/img/shopImage.png"}
                            alt={item?.product?.name || "product"}
                            width={50}
                            height={50}
                            className="w-[50px] h-[50px] shrink-0 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-white text-sm">
                              {item?.product?.name}
                            </p>
                            <p className="text-gray-400 text-xs">
                              Qty: {item?.quantity}
                            </p>
                          </div>
                          <p className="text-white font-semibold">
                            ${(item?.price * item?.quantity).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Bottom */}
                    <div className="flex justify-between items-center mt-4 border-t border-[#2A2448] pt-3">
                      <p className="text-gray-400 text-sm">
                        Total Items: {order.totalQuantity}
                      </p>
                      <p className="text-white font-bold">
                        ${Number(order.totalPrice || 0).toFixed(2)}
                      </p>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {orders.isLoaded && orders.items.length === 0 && <NoData />}

          <div className="mt-4">
            <LoadMore list={orders} variant="order" label="Loading more orders…" />
          </div>
        </>
      )}
    </div>
  );
};

export default MyOrder;
