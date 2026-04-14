"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { getAllProduct } from '../../../service/product.service';
import ProductCardComponent from '../../../components/manageProduct/ProductManageComponent';
import CreateProductModal from "../../../components/manageProduct/CreateProductModal";

export default function ManageProductsPage() {
    const [products, setProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            const data = await getAllProduct();
            setProducts(data);
        };
        fetchProducts();
    }, []);

    return (
        <div className="p-8 max-w-6xl mx-auto font-sans">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Manage Products</h1>
                    <p className="text-gray-500">Create, update, and delete products</p>
                </div>
            </div>

            {/* Modal is only rendered when isModalOpen is true */}
            {isModalOpen && (
                <CreateProductModal onClose={() => setIsModalOpen(false)} />
            )}

            <div className="bg-white border rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-black text-xl font-semibold">Products</h2>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-1 bg-[#639408] hover:bg-[#7ab806] px-4 py-2 rounded-full font-medium text-white transition-colors"
                    >
                        <Plus size={18} /> Create product
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {products?.map((pro) => (
                        <ProductCardComponent key={pro.productId} product={pro} />
                    ))}
                </div>
            </div>
        </div>
    );
}