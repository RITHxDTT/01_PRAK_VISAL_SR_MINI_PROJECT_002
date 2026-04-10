// import React, { useState } from 'react';

export default function ProductDetails({product}) {

  const { productId, name, description, price, imageUrl, category = "Skincare" } = product;

  return (
    <div className="text-[black] max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-12 font-sans">
      <div className="border-2 bg-[#f8f9fa] rounded-2xl flex items-center justify-center p-12 border border-gray-100">
        <img 
          src="https://d2v5dzhdg4zhx3.cloudfront.net/web-assets/images/storypages/primary/ProductShowcasesampleimages/JPEG/Product+Showcase-1.jpg" 
          alt="Tea-Trica BHA Foam" 
          className="h-[500px] object-contain mix-blend-multiply"
        />
      </div>

   
      <div className="flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-gray-900">{name}</h1>
            <div className="flex text-yellow-400 text-xl">★★★★<span className="text-gray-300">★</span></div>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-2xl font-bold text-blue-900">{price}</span>
            <span className="text-gray-400 line-through text-lg">$114.00</span>
          </div>
        </div>

       
        <div>
          <p className="text-sm font-semibold mb-2">Choose a color</p>
          <div className="flex gap-2 mb-1">
            <button className="hover:cursor-pointer px-6 py-2 bg-green-200 border-2 border-green-500 rounded-full text-sm font-medium">green</button>
            <button className="hover:cursor-pointer px-6 py-2 border border-gray-200 rounded-full text-sm font-medium text-gray-500">gray</button>
          </div>
          <p className="text-xs text-gray-400">Selected: green</p>
        </div>

      
        <div>
          <p className="text-sm font-semibold mb-2">Choose a size</p>
          <div className="flex gap-3">
            {['s', 'm', 'l'].map((size) => (
              <button key={size} className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm uppercase ${size === 's' ? 'border-blue-600 ring-1 ring-blue-600' : 'border-gray-200 text-gray-400'}`}>
                {size}
              </button>
            ))}
          </div>
        </div>

        <p className="text-gray-600 leading-relaxed max-w-md">
         {description}
        </p>

        {/* Cart Controls */}
        <div className="flex gap-4">
          <div className="flex items-center border border-gray-200 rounded-full px-4 py-2">
            <button  className="px-2 text-gray-400">-</button>
            <span className="px-4 font-semibold">100</span>
            <button  className="px-2 text-gray-400">+</button>
          </div>
          <button className="flex-1 bg-[#1a2344] text-white rounded-full py-3 font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
            Add to cart
          </button>
        </div>

     
        <div className="mt-4 p-4 border border-gray-200 rounded-2xl">
          <div className="flex items-center gap-3 text-sm font-semibold">
            <span className="text-lg">↩</span> Free 30-day returns
          </div>
          <p className="text-xs text-gray-500 ml-7">See return policy details in cart.</p>
        </div>
      </div>
    </div>
  );
}