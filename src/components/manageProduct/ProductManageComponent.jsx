"use client";

import Image from "next/image";
import { Plus, MoreVertical, Pencil, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { useState } from "react";
import { useCart } from "../../_ZustandState/cartStore";
import { createOrder } from "../../service/order.service";
import { deleteProductService } from '../../service/product.service';
import { productAction } from "../../action/createrProduct.action";
import { useRouter } from 'next/navigation';
import EditProductModal from "./EditProductModal";

export default function ProductCardComponent({ product }) {
    const { productId, name, price, imageUrl } = product;
    const [showMenu, setShowMenu] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const [isEditing, setIsEditing] = useState(false);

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

    const confirmDelete = async () => {
        setLoading(true);
        try {
            const res = await deleteProductService(productId);
            if (res) {
                toast.success("Product deleted successfully");
                await productAction();
                router.refresh();
                setIsDeleting(false);
            }
        } catch (error) {
            toast.error(error.message || "Error deleting product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <article className="group relative w-full max-w-[280px] rounded-3xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md">

            {isEditing && (
                <EditProductModal
                    product={product}
                    onClose={() => setIsEditing(false)}
                />
            )}

            {isDeleting && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex flex-col items-center text-center">
                            <div className="bg-red-50 p-3 rounded-full mb-4">
                                <Trash2 className="text-red-500" size={28} />
                            </div>
                            <p className="text-sm text-zinc-500 mt-2">
                                Are you sure you want to delete <span className="font-semibold text-zinc-700">"{name}"</span>?
                            </p>

                            <div className="flex gap-3 w-full mt-6">
                                <button
                                    onClick={() => setIsDeleting(false)}
                                    className="flex-1 px-4 py-2.5 rounded-xl border border-zinc-200 text-zinc-600 font-semibold hover:bg-zinc-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    disabled={loading}
                                    className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 disabled:opacity-50 transition-colors"
                                >
                                    {loading ? "Deleting..." : "Delete"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}


            <div className="absolute top-6 right-6 z-10">
                <button
                    onClick={() => setShowMenu(!showMenu)}
                    className="p-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-gray-100 text-gray-500 hover:bg-white hover:text-gray-900 transition-colors"
                >
                    <MoreVertical size={18} />
                </button>

                {showMenu && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)}></div>
                        <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-20 overflow-hidden">
                            <button
                                onClick={() => {
                                    setIsEditing(true); 
                                    setShowMenu(false);  
                                }}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                            >
                                <Pencil size={14} /> Edit
                            </button>
                            <button
                                onClick={() => {
                                    setIsDeleting(true);
                                    setShowMenu(false);
                                }}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                                <Trash2 size={14} /> Delete
                            </button>
                        </div>
                    </>
                )}
            </div>


            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F3F4F6]">
                {isValidImg ? (
                    <Image src={imageUrl} alt={name || "product"} fill className="object-contain p-6 mix-blend-multiply" />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-gray-400">No Image</div>
                )}
            </div>

            <div className="mt-4 px-1 pb-2">
                <div className="flex items-center gap-1 text-amber-400">
                    <span className="text-sm">★★★★</span><span className="text-gray-300 text-sm">★</span>
                    <span className="ml-1 text-xs text-gray-400 font-medium">4</span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-gray-900 line-clamp-1">{name}</h3>
                <p className="mt-3 text-lg font-extrabold text-gray-900">${price}</p>
            </div>

            <button
                onClick={handlerAddToCart}
                className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#A3E635] text-gray-900 shadow-sm transition-transform hover:scale-110 active:scale-95"
            >
                <Plus size={20} strokeWidth={3} />
            </button>
        </article>
    );
}