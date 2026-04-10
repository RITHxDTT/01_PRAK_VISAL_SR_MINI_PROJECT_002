import React from "react";

export default function FilterSidebar() {
  return (
    <aside className="w-80 rounded-[2rem] border border-gray-100 bg-[#F9F9F9] p-6 text-[#1A1A1A] border-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-bold">Filters</h2>
        <button className="text-xs font-medium text-gray-500 bg-gray-200/50 px-4 py-2 rounded-full hover:bg-gray-200 transition">
          Reset filters
        </button>
      </div>

      {/* Price Range */}
      <section className="mb-8">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
          Price Range
        </h3>
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-lg font-bold">$0 – $300</span>
          <span className="text-sm text-gray-400 font-medium">(no limit)</span>
        </div>
        
        {/* Custom Range Slider Styling */}
        <input 
          type="range" 
          max="300" 
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0F172A]" 
        />
        
        <div className="flex justify-between mt-3 text-sm font-bold text-gray-400">
          <span>$0</span>
          <span>$300</span>
        </div>
      </section>

      {/* Quick Select */}
      <section className="mb-8">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">
          Quick Select
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {["Under $50", "Under $100", "Under $150", "All prices"].map((label) => (
            <button
              key={label}
              className="rounded-xl border border-gray-200 bg-white py-2.5 text-sm font-bold text-gray-800 shadow-sm hover:border-gray-300 transition"
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">
          Categories
        </h3>
        <div className="flex items-center justify-between group cursor-pointer">
          <div className="flex items-center gap-3">
            <input 
              type="checkbox" 
              className="h-5 w-5 rounded border-gray-300 text-[#0F172A] focus:ring-0 cursor-pointer"
            />
            <span className="text-sm font-bold text-gray-700">Skincare</span>
          </div>
          <span className="rounded-md bg-gray-100 px-2 py-0.5 text-xs font-bold text-gray-400">
            3
          </span>
        </div>
        <p className="mt-6 text-xs text-gray-400 font-medium">
          Select none to include all categories.
        </p>
      </section>
    </aside>
  );
}