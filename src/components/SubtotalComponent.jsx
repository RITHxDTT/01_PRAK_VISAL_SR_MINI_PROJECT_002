export default function SubtotalComponent({ subtotal = 200.00 }) {
  return (
    <section className="w-[1000px] mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      {/* Price Information */}
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-medium text-gray-900">Subtotal</h2>
          <p className="text-sm text-gray-500">
            Tax and shipping calculated at checkout (demo).
          </p>
        </div>
        <p className="text-xl font-bold text-gray-900">${subtotal.toFixed(2)}</p>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-col gap-3">
        <button 
          className="w-full rounded-full bg-[#2D3748] py-4 text-sm font-semibold text-white transition hover:bg-black"
        >
          Checkout
        </button>
        
        <button 
          className="w-full rounded-full bg-gray-100 py-4 text-sm font-semibold text-gray-900 transition hover:bg-gray-200"
        >
          Clear cart
        </button>
      </div>
    </section>
  );
}