"use client";

import { X } from 'lucide-react';
import { useState } from 'react';
import { createProductService } from '../../service/product.service'; // Ensure path is correct
import { productAction } from '../../action/createrProduct.action';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const CreateProductModal = ({ onClose }) => {
    const router = useRouter();
 
  const initialState = {
    name: '',
    price: '',
    category: '',
    imageUrl: 'https://imgs.search.brave.com/cKqcHziyDhlS2h3LrHh74hL_GaskoeRQs4msIxbVGXM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNDU5/MjU3MDc3L3Bob3Rv/L2NhbnMtb2YtY29j/YS1jb2xhLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1YYld6/d1F4ZWY4eHlQbHF5/UGl6amNFMEpHNEhY/OGxCYXBvaDlQQmxJ/YUI0PQ',
    description: '',
    selectedColor: '',
    selectedSize: ''
  };

  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const colors = ['green', 'gray', 'red', 'blue', 'white'];
  const sizes = ['s', 'm', 'l', 'xl', 'xxl', 'xxxl'];

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const body = {
      name: formData.name,
      description: formData.description,
      colors: formData.selectedColor ? [formData.selectedColor] : [],
      sizes: formData.selectedSize ? [formData.selectedSize] : [],
      imageUrl: formData.imageUrl,
      price: Number(formData.price),
      categoryId: "7a24d26f-84e2-4576-b964-7a9ed05fe286" 
    };

    try {
      const res = await createProductService(body);
      if (res) {
        toast.success("Product created successfully!");
        await productAction(); 
         router.refresh();
        onClose(); 
      
      }
    } catch (err) {
      toast.error(err.message || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        <div className="flex justify-between items-center p-6 pb-2">
          <h2 className="text-xl font-bold text-zinc-800">Create product</h2>
          <button onClick={onClose} type="button" className="p-1 hover:bg-zinc-100 rounded-full">
            <X size={25} className="text-zinc-400" />
          </button>
        </div>

        {/* 3. Added onSubmit to the form */}
        <form onSubmit={handleSubmit} className="p-6 pt-2 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-zinc-700">Name</label>
              <input 
                required
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="text-black w-full p-2.5 border rounded-xl bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-lime-500" 
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-zinc-700">Price</label>
              <input 
                required
                type="number" 
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                className="text-black w-full p-2.5 border rounded-xl bg-zinc-50 focus:outline-none" 
              />
            </div>
          </div>

          {/* Color Selection */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700">Color</label>
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => (
                <label key={color} className={`flex items-center gap-2 px-3 py-1.5 border rounded-full cursor-pointer transition-colors ${formData.selectedColor === color ? 'bg-lime-50 border-lime-500' : ''}`}>
                  <input 
                    type="radio" 
                    name="productColor"
                    required
                    value={color}
                    checked={formData.selectedColor === color}
                    onChange={(e) => setFormData({...formData, selectedColor: e.target.value})}
                    className="w-4 h-4 accent-lime-500" 
                  />
                  <span className="text-sm text-zinc-600">{color}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700">Size</label>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <label key={size} className={`flex items-center gap-2 px-3 py-1.5 border rounded-full cursor-pointer transition-colors ${formData.selectedSize === size ? 'bg-lime-50 border-lime-500' : ''}`}>
                  <input 
                    type="radio" 
                    name="productSize" 
                    required
                    value={size}
                    checked={formData.selectedSize === size}
                    onChange={(e) => setFormData({...formData, selectedSize: e.target.value})}
                    className="w-4 h-4 accent-lime-500" 
                  />
                  <span className="text-sm text-zinc-600 uppercase">{size}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-zinc-700">Description</label>
            <textarea 
              required
              rows={3} 
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="text-black w-full p-3 border rounded-xl bg-zinc-50 focus:outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t mt-6">
            <button onClick={onClose} type="button" className="px-6 py-2.5 rounded-full font-semibold border">
              Cancel
            </button>
            <button 
              disabled={loading} 
              type="submit" 
              className="px-6 py-2.5 rounded-full font-semibold bg-[#A3E635] hover:bg-[#8fd320] text-zinc-900 transition-colors"
            >
              {loading ? "Creating..." : "Create product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProductModal;