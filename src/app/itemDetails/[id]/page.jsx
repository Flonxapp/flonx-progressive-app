'use client'
import { useState } from "react";
import Image from "next/image";
import Navigate from "@/components/shared/Navigate";
import Plus from "@/components/icon/Plus";
import ItemIco from "@/components/icon/ItemIco";
import { useParams } from "next/navigation";
import { useAddToCartMutation, useGetSingleProductQuery } from "@/redux/Api/venueApi";
import { toast } from "react-toastify";
import { DetailSkeleton } from "@/components/skeletons";

const ItemDetails = () => {
  const { id } = useParams();

  const { data, isLoading } = useGetSingleProductQuery({ id });
  const product = data?.data;
  const [addToCart] = useAddToCartMutation();
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!product?._id) return;

    try {
      setLoading(true);
      const res = await addToCart({
        productId: product._id,
        quantity: qty,
      }).unwrap();

      toast.success(res?.message);
    } catch (err) {
      toast.error(err?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-page flex-col">
        <div className="flex items-center justify-between pt-6 pb-4 px-3">
          <Navigate />
          <h1 className="text-[16px] italic">Item Details</h1>
          <div className="w-10" />
        </div>
        <DetailSkeleton variant="item" label="Loading item…" />
      </div>
    );
  }

  return (
    <div className="flex min-h-page flex-col">

      {/* Header */}
      <div className="flex items-center justify-between pt-6 pb-4 px-3">
        <Navigate />
        <h1 className="text-[16px] italic">Item Details</h1>
        <div className="w-10" />
      </div>

      {/* Image */}
      <div className="relative z-10 flex justify-center mt-2 -mb-20">
        <div className="w-[min(260px,34dvh)] min-w-[180px] aspect-square overflow-hidden rounded-3xl bg-[#1A0E2E] border border-purple-400/20 flex items-center justify-center">
    <Image
  src={product?.image?.trim() ? product.image : "/img/default.png"}
  alt={product?.name || "Product"}
  width={220}
  height={220}
  className="h-full w-full object-cover"
  priority
/>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-1 flex-col bg-gradient-to-br from-[#2A124B] to-[#140625] rounded-t-[40px] px-6 pt-24 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">

        {/* Info */}
        <div className="text-center">
          <h2 className="text-[20px] font-semibold">{product?.name}</h2>

          <p className="text-gray-400 text-[14px] italic mt-2">
            {product?.description}
          </p>

         <div
  className={`inline-block p-1 rounded-full px-3 text-sm mt-2 ${
    product?.isAvailable
      ? "text-[#22C55E] bg-[#22C55E33]"
      : "text-red-400 bg-red-500/20"
  }`}
>
  • {product?.isAvailable ? "In Stock" : "Out of Stock"}
</div>

          <p className="mt-2 text-lg font-bold">${Number(product?.price || 0).toFixed(2)}</p>
        </div>

        {/* Quantity */}
        <div className="flex items-center justify-center gap-8 mt-6">
          <button
            onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
            aria-label="Less"
            className="w-14 h-14 rounded-full bg-purple-500 text-2xl"
          >
            −
          </button>

          <span className="text-xl font-semibold">{qty}</span>

          <button
            onClick={() => setQty(qty + 1)}
            aria-label="More"
            className="w-14 h-14 flex justify-center items-center rounded-full bg-purple-500 text-2xl"
          >
            <Plus />
          </button>
        </div>

        {/* Add To Cart */}
        <div className="mt-auto pt-8">
          <button
            onClick={handleAddToCart}
            disabled={loading}
            className="w-full flex justify-center items-center gap-4 py-3 rounded-full
            bg-gradient-to-br from-[#BB82FF] to-[#822CE7]
            shadow-lg"
          >
            <ItemIco />
            {loading ? "Adding..." : "Add To Cart"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ItemDetails;