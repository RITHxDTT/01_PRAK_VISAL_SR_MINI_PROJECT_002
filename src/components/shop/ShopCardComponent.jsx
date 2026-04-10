import Link from "next/link";
// import Image from "next/image";
import { StarRow } from "../ProductCardComponent";
import { div } from "framer-motion/client";

const categoryTone = {
  Skincare: "bg-sky-50 text-sky-700",
  Makeup: "bg-violet-50 text-violet-700",
  Fragrance: "bg-amber-50 text-amber-800",
  Haircare: "bg-emerald-50 text-emerald-800",
};

function badgeClass(label) {
  return categoryTone[label] ?? "bg-indigo-50 text-indigo-700";
}

const btnClass =
  "mt-4 block w-full rounded-xl bg-[#0F172A] py-3 text-center text-sm font-semibold text-white transition hover:bg-black";

export default function ShopCardComponent({ product }) {
  const { productId, name, description, price, imageUrl, category = "Skincare" } = product;

  return (
    <div>
      <article className="w-[300px] h-[500px] group flex flex-col overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-2 shadow-sm transition hover:shadow-md">

        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[#F3F4F6]">
          {/* <Image
          src={imageUrl || "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800"}
          alt={name}
          fill
          className="object-contain p-8" // object-contain often looks better for skincare bottles
        /> */}
        </div>

        <div className="flex flex-1 flex-col px-4 py-5">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-gray-900">
              {name}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-gray-500">
              {description}
            </p>
          </div>

          <div className="mt-3 flex items-center gap-1">
            {/* <StarRow /> <span className="text-sm text-gray-400 ml-1">4</span> */}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-2xl font-bold text-gray-900">
              ${price}
            </p>
            <span
              className={`rounded-full px-4 py-1.5 text-xs font-semibold ${badgeClass(category)}`}
            >
              {category}
            </span>
          </div>

          <Link href={`/products/${productId}`} className={btnClass}>
            View Product
          </Link>
        </div>
      </article>
    </div>
  );
}