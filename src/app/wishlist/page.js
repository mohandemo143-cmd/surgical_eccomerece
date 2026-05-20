"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";

export default function WishlistPage() {
  const wishlistItems = [
    {
      id: 1,
      name: "Omron BP Monitor",
      price: 1599,
      oldPrice: 2499,
      image: "🩺",
      stock: "In Stock",
    },
    {
      id: 2,
      name: "Pulse Oximeter",
      price: 699,
      oldPrice: 1299,
      image: "🫀",
      stock: "Only 5 left",
    },
    {
      id: 3,
      name: "Nebulizer Machine",
      price: 2499,
      oldPrice: 3999,
      image: "💨",
      stock: "In Stock",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-10">

      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold">
            My Wishlist
          </h1>

          <p className="text-gray-500 mt-2">
            {wishlistItems.length} saved products
          </p>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition">
          Move All To Cart
        </button>

      </div>

      {/* ================= PRODUCT LIST ================= */}
      <div className="space-y-5">

        {wishlistItems.map((item) => (

          <div
            key={item.id}
            className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition"
          >

            <div className="flex flex-col md:flex-row gap-5 md:items-center">

              {/* IMAGE */}
              <div className="w-28 h-28 rounded-2xl bg-gray-100 flex items-center justify-center text-5xl shrink-0">
                {item.image}
              </div>

              {/* CONTENT */}
              <div className="flex-1">

                <div className="flex items-start justify-between gap-4">

                  <div>
                    <h2 className="text-xl font-bold hover:text-blue-600 cursor-pointer transition">
                      {item.name}
                    </h2>

                    <p className="text-sm text-green-600 font-medium mt-2">
                      {item.stock}
                    </p>
                  </div>

                  <button className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-red-50 hover:border-red-300 transition">
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </button>

                </div>

                {/* PRICE */}
                <div className="flex items-center gap-3 mt-4 flex-wrap">

                  <span className="text-2xl font-extrabold text-blue-600">
                    ₹{item.price}
                  </span>

                  <span className="text-gray-400 line-through">
                    ₹{item.oldPrice}
                  </span>

                  <span className="text-green-600 text-sm font-semibold">
                    Save ₹{item.oldPrice - item.price}
                  </span>

                </div>

                {/* BUTTONS */}
                <div className="flex flex-col sm:flex-row gap-3 mt-6">

                  <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition">
                    <ShoppingCart className="w-4 h-4" />
                    Add To Cart
                  </button>

                  <button className="flex items-center justify-center gap-2 border hover:bg-gray-50 px-6 py-3 rounded-xl font-medium transition">
                    Buy Now
                  </button>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* ================= EMPTY STATE SAMPLE ================= */}
      {/* 
      <div className="bg-white border rounded-3xl py-24 px-6 text-center shadow-sm">

        <div className="w-24 h-24 mx-auto rounded-full bg-red-50 flex items-center justify-center mb-6">
          <Heart className="w-10 h-10 text-red-500 fill-red-500" />
        </div>

        <h2 className="text-3xl font-bold mb-3">
          Your Wishlist is Empty
        </h2>

        <p className="text-gray-500 max-w-md mx-auto mb-8">
          Save your favorite products and shop them later anytime.
        </p>

        <Link
          href="/shop"
          className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium transition"
        >
          Browse Products
        </Link>

      </div>
      */}

    </section>
  );
}