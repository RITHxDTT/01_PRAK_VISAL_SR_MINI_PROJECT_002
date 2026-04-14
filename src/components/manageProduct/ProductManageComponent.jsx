"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, MoreVertical, Pencil, Trash2 } from "lucide-react"; 
import toast from "react-hot-toast";
import { useState } from "react"; 
import { useCart } from "../../_ZustandState/cartStore";
import { createOrder } from "../../service/order.service";
import { deleteProductService } from '../../service/product.service'; 
import { productAction } from "../../action/createrProduct.action";
import { useRouter } from 'next/navigation';

export default function ProductCardComponent({ product }) {
  const { productId, name, price, imageUrl } = product;
  const [showMenu, setShowMenu] = useState(false);
  const router = useRouter();
  
  const isValidImg = imageUrl && imageUrl.startsWith("http");
  const addToCart = useCart((state) => state.addToCart);

  const handlerAddToCart = async () => {
    try {
      await createOrder(productId);
      addToCart();
      toast.success("Added to cart");
    } catch (error) {
      toast.error("Failed to add");
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;
    

    setShowMenu(false);

    try {
      const res = await deleteProductService(productId);
 
      if (res) {
        toast.success("Product deleted successfully");
        await productAction(); 
        router.refresh();      
      }
    } catch (error) {
      toast.error(error.message || "Error deleting product");
      console.error(error);
    }
  };

  return (
    <article className="group relative w-full max-w-[280px] rounded-3xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md">
      
      {/* Dropdown Menu Toggle */}
      <div className="absolute top-6 right-6 z-10">
        <button 
          onClick={() => setShowMenu(!showMenu)}
          className="p-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-gray-100 text-gray-500 hover:bg-white hover:text-gray-900 transition-colors"
        >
          <MoreVertical size={18} />
        </button>

        {showMenu && (
          <>
            {/* Click-away overlay */}
            <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)}></div>
            
            <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-20 overflow-hidden">
              <button 
                onClick={() => { setShowMenu(false); /* Add Edit Logic */ }}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Pencil size={14} /> Edit
              </button>
              <button 
                onClick={handleDelete}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </>
        )}
      </div>

      {/* Image Section */}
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

      {/* Info Section */}
      <div className="mt-4 px-1 pb-2">
        <div className="flex items-center gap-1 text-amber-400">
          <span className="text-sm">★★★★</span>
          <span className="text-gray-300 text-sm">★</span>
          <span className="ml-1 text-xs text-gray-400 font-medium">4</span>
        </div>

        <h3 className="mt-2 text-sm font-bold text-gray-900 line-clamp-1">{name}</h3>
        <p className="mt-3 text-lg font-extrabold text-gray-900">${price}</p>
      </div>

      {/* Add Button */}
      <button 
        onClick={handlerAddToCart}
        className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#A3E635] text-gray-900 shadow-sm transition-transform hover:scale-110 active:scale-95"
      >
        <Plus size={20} strokeWidth={3} />
      </button>
    </article>
  );
}