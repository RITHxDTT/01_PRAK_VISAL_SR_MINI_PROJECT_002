"use client"

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
// import { useState } from "react";
// import { addCartCount } from "../service/order.service";
// import { useCart } from "@/_ZustandState/cartStore";
import { useCart } from "../_ZustandState/cartStore";
import { createOrder } from "../service/order.service";

export default function ProductCardComponent({ product }) {
  const { productId, name, price, imageUrl, description } = product;
  const isValidImg = imageUrl && imageUrl.startsWith("http"); "use client";
  // const [isLoading, setLoading] = useState(false)
  const addToCart = useCart((state) => state.addToCart)

  const handlerAddToCart = async () => {
    console.log("Sending ID to server:", productId);
    try {
      const response = await createOrder(productId);

     
      addToCart();
      toast.success("Successfully added to cart!");

    } catch (error) {
      console.error("Order failed:", error);
      toast.error("Failed to add to cart. Please try again.");
    }
  };

  return (
    <article className="group relative w-full max-w-[280px] rounded-3xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md">

      <Link href={`/products/${productId}`}>
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F3F4F6]">
          {isValidImg ? (
            <Image
              src={imageUrl}
              alt={name || "product"}
              fill
              className="object-contain p-6 mix-blend-multiply"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>
      </Link>


      <div className="mt-4 px-1 pb-2">

        <div className="flex items-center gap-1 text-amber-400">
          <span className="text-sm">★★★★</span>
          <span className="text-gray-300 text-sm">★</span>
          <span className="ml-1 text-xs text-gray-400 font-medium">4</span>
        </div>

        <Link href={`/products/${productId}`}>
          <h3 className="mt-2 text-sm font-bold text-gray-900 line-clamp-1">
            {name}
          </h3>
        </Link>

        {/* Price */}
        <p className="mt-3 text-lg font-extrabold text-gray-900">
          ${price}
        </p>
      </div>


      {/* <button onClick={handleAddCart} disabled={isLoading} */}
      <button onClick={handlerAddToCart}
        className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#A3E635] text-gray-900 shadow-sm transition-transform hover:scale-110 active:scale-95"
        aria-label="Add to cart"
      >
        <Plus size={20} strokeWidth={3} />
      </button>
    </article>
  );
}