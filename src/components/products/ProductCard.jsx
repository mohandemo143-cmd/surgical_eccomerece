"use client";

import { Heart, ShoppingCart, Star } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/Button";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWished } = useStore();
  const router = useRouter();

  const wished = isWished(product.id);
  const discount = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );
  const save = product.mrp - product.price;

  return (
    <div className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition group flex flex-col">

      {/* IMAGE */}
      <Link href={`/product/${product.id}`} className="relative">
        <div className="aspect-square bg-gray-100 overflow-hidden">
  <img
  src={product.images?.[0]}
  alt={product.name}
  className="w-full h-full object-cover"
/>
</div>

        {/* BADGES */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badge === "Bestseller" && (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-orange-500 text-white">
              BESTSELLER
            </span>
          )}
          {product.badge === "New" && (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-blue-500 text-white">
              NEW
            </span>
          )}
          {discount >= 20 && (
            <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-red-500 text-white">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* WISHLIST */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center hover:scale-110 transition"
        >
          <Heart
            className={`w-4 h-4 ${
              wished ? "text-red-500 fill-red-500" : "text-gray-600"
            }`}
          />
        </button>
      </Link>

      {/* CONTENT */}
      <div className="flex flex-col flex-1 p-3 gap-2">

        {/* NAME */}
        <Link
          href={`/product/${product.id}`}
          className="text-sm font-medium line-clamp-2 hover:text-blue-600"
        >
          {product.name}
        </Link>

        {/* RATING */}
        <div className="flex items-center gap-1 text-xs">
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
          <span className="font-semibold">{product.rating}</span>
          <span className="text-gray-500">
            ({product.reviews.toLocaleString()})
          </span>
        </div>

        {/* PRICE */}
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-lg font-bold text-blue-600">
            ₹{product.price.toLocaleString()}
          </span>
          <span className="text-xs line-through text-gray-400">
            ₹{product.mrp.toLocaleString()}
          </span>
          <span className="text-xs text-green-600 font-semibold">
            Save ₹{save}
          </span>
        </div>

        {/* STOCK WARNING */}
        {product.stock <= 7 && (
          <p className="text-[11px] text-red-500 font-medium">
            🔴 Only {product.stock} left!
          </p>
        )}

        {/* SOLD */}
        <p className="text-[11px] text-gray-500">
          🔥 {product.sold.toLocaleString()}+ sold this month
        </p>

        {/* BUTTONS */}
        <div className="flex gap-2 mt-auto pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => addToCart(product)}
            className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
          </Button>

          <Button
            size="sm"
            onClick={() => {
              addToCart(product);
              router.push("/checkout");
            }}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white"
          >
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
}