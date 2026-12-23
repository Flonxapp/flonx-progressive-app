"use client";

import { useState } from "react";
import Image from "next/image";
import Plus from "../../../components/icon/Plus";
import Arrow from "../../../components/icon/Arrow";
import Link from "next/link";
import ItemIco from "../../../components/icon/ItemIco";
import LocationIco from "../../../components/icon/LocationIco";
import {
  useAddToCartMutation,
  useGetSingleVenueProductsQuery,
  useGetSingleVenueQuery,
  useGetViewCartQuery,
} from "@/redux/Api/venueApi";
import { useParams } from "next/navigation";
import { Navbar } from "@/components/shared/Navbar";
import { useGetCategoryQuery } from "@/redux/Api/categoryApi";
import { Input } from "antd";
import { toast } from "react-toastify";
import {
  CardListSkeleton,
  CategoryTabsSkeleton,
  MenuSkeleton,
} from "@/components/skeletons";
import NoData from "@/components/NoData";
import LoadMore from "@/components/shared/LoadMore";
import { useGrowingList } from "@/lib/useGrowingList";

export default function Venue() {
  const { id } = useParams();
  const [addToCart] = useAddToCartMutation();
  const [loadingIds, setLoadingIds] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");

  const { data: viewCart } = useGetViewCartQuery();

  const { data: getSingleVenue, isLoading: isVenueLoading } =
    useGetSingleVenueQuery({ id });

  const { data: getSinglecategory, isLoading: isCategoryLoading } =
    useGetCategoryQuery({ id });

  const products = useGrowingList(
    useGetSingleVenueProductsQuery,
    { id, category: category || undefined, searchTerm: searchTerm || undefined },
    { refetchOnMountOrArgChange: true },
  );

  const handleAddToCart = async (productId) => {
    try {
      setLoadingIds((prev) => [...prev, productId]);
      const res = await addToCart({ productId, quantity: 1 }).unwrap();
      toast.success(res?.message);
    } catch (err) {
      console.error(err);
      toast.error(err?.data?.message);
    } finally {
      setLoadingIds((prev) => prev.filter((id) => id !== productId));
    }
  };

  // ================= VENUE LOADING =================
  if (isVenueLoading) {
    return <MenuSkeleton />;
  }

  return (
    <div className="pt-[72px] px-3 pb-[calc(8rem+env(safe-area-inset-bottom))]">
      <Navbar />

      {/* Venue Info */}
      <div className="mt-4 bg-[#1A0E2E] rounded-2xl p-4 border border-[#2A2448]">
        <Link href={`/shopDetails/${getSingleVenue?.data?._id}`}>
          <div className="flex justify-between items-center gap-3">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <Image
              
                src={getSingleVenue?.data?.logo?.trim() ? getSingleVenue.data.logo : "/img/default.png"}
                alt={getSingleVenue?.data?.name || "Venue"}
                width={70}
                height={70}
                className="w-[70px] h-[70px] shrink-0 object-cover rounded-2xl"
              />

            
              <div className="min-w-0">
                <h2 className="text-white font-semibold line-clamp-2">
                  {getSingleVenue?.data?.name}
                </h2>
                <span
                  className={`text-sm ${
                    getSingleVenue?.data?.isOpen
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {getSingleVenue?.data?.isOpen ? "• Open" : "• Closed"}
                </span>
                <p className="text-gray-400 text-xs flex items-center gap-1">
                  <LocationIco />
                  <span className="min-w-0 line-clamp-2">{getSingleVenue?.data?.address}</span>
                </p>
              </div>
            </div>
            <Arrow />
          </div>
        </Link>
      </div>

      {/* 🔍 SEARCH */}
      <div className="mt-4">
        <Input
          placeholder="Search product..."
          value={searchTerm}
          className="custom-input"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* 🧠 CATEGORY */}
      {isCategoryLoading ? (
        <CategoryTabsSkeleton />
      ) : (
        <div className="no-scrollbar -mx-3 flex gap-2 px-3 mt-5 overflow-x-auto whitespace-nowrap">
          <button
            onClick={() => setCategory("")}
            className={`shrink-0 px-5 py-2 text-sm rounded-full ${
              category === ""
                ? "bg-purple-600 text-white"
                : "bg-[#1E1233] text-gray-300"
            }`}
          >
            All
          </button>

          {getSinglecategory?.data?.result?.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setCategory(cat._id)}
              className={`shrink-0 px-5 py-2 text-sm rounded-full ${
                category === cat._id
                  ? "bg-purple-600 text-white"
                  : "bg-[#1E1233] text-gray-300"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {/* 🛒 PRODUCTS */}
      <div className="mt-5 space-y-3">

        {/* FIRST PAGE LOADING */}
        {products.isFirstLoading ? (
          <CardListSkeleton variant="product" count={4} className="grid grid-cols-1 gap-3 md:grid-cols-2" label="Loading products…" />
        ) : (
          <>
            {/* NO DATA */}
            {products.isLoaded && products.items.length === 0 && <NoData />}

            {/* PRODUCT LIST */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {products.items.map((item) => (
              <div
                key={item._id}
                className="flex justify-between items-center gap-3 bg-[#1A0E2E] p-3 sm:p-4 rounded-2xl"
              >
                <Link
                  href={`/itemDetails/${item._id}`}
                  className="flex min-w-0 flex-1 gap-3 sm:gap-4 items-center"
                >
                  <Image
  src={item.image?.trim() ? item.image : "/img/default.png"}
  alt={item.name}
  width={60}
  height={60}
  className="w-[60px] h-[60px] shrink-0 object-cover rounded-xl"
/>
                  <div className="min-w-0">
                    <h3 className="leading-snug line-clamp-2">{item.name}</h3>
                    <p className="text-sm text-gray-400 truncate">
                      {item.tags?.join(", ")}
                    </p>
                    <p className="font-bold">${Number(item.price || 0).toFixed(2)}</p>
                  </div>
                </Link>

                <button
                  onClick={() => handleAddToCart(item._id)}
                  disabled={loadingIds.includes(item._id)}
                  aria-label={`Add ${item.name} to cart`}
                  className="w-11 h-11 shrink-0 rounded-full flex justify-center items-center bg-purple-600"
                >
                  {loadingIds.includes(item._id) ? (
                    <span className="w-5 h-5 border-l-2 border-white rounded-full animate-spin"></span>
                  ) : (
                    <Plus />
                  )}
                </button>
              </div>
            ))}
            </div>

            <LoadMore list={products} variant="product" label="Loading more products…" />
          </>
        )}
      </div>

      {/* 💰 CHECKOUT */}
      {viewCart?.data?.items?.length > 0 && (
        <div className="fixed bottom-0 left-0 z-40 w-full bg-[#822CE7] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-2xl">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="border border-white w-[45px] h-[45px] shrink-0 flex justify-center items-center rounded-lg">
              <ItemIco />
            </div>
            <div>
              <p className="text-[16px] font-bold text-white">
                {viewCart?.data?.totalQuantity} Items
              </p>
              <p className="text-[16px] font-bold text-white/90">
                ${Number(viewCart?.data?.totalPrice || 0).toFixed(2)}
              </p>
            </div>
          </div>

          <Link href={`/checkout`}>
            <button className="bg-white text-black px-6 py-3 rounded-full font-semibold">
              Checkout
            </button>
          </Link>
          </div>
        </div>
      )}
    </div>
  );
}