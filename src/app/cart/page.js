"use client";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { useState } from "react";

import {
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/Button";

import { useStore } from "@/context/StoreContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQty,
    cartSubtotal,
    toggleWishlist,
  } = useStore();

  const router = useRouter();

  const [coupon, setCoupon] = useState("");

  const [couponApplied, setCouponApplied] = useState(false);

  const [showCoupon, setShowCoupon] = useState(false);

  const discount = couponApplied
    ? Math.round(cartSubtotal * 0.1)
    : 0;

  const afterDiscount = cartSubtotal - discount;

  const delivery = afterDiscount >= 999 ? 0 : 49;

  const gst = Math.round(afterDiscount * 0.18);

  const total = afterDiscount + delivery + gst;

  const remainingForFree = Math.max(
    0,
    999 - afterDiscount
  );

  const freeProgress = Math.min(
    100,
    (afterDiscount / 999) * 100
  );

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "SAVE10") {
      setCouponApplied(true);

      toast.success("🎉 SAVE10 applied! 10% off");
    } else {
      toast.error("Invalid coupon code");
    }
  };

  /* ================= EMPTY CART ================= */

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">

        <div className="text-7xl mb-5">
          🛒
        </div>

        <h1 className="text-3xl font-bold mb-3">
          Your cart is empty
        </h1>

        <p className="text-gray-500 mb-8">
          Browse our bestsellers and add your favourites.
        </p>

        <Button className="bg-primary text-white px-8 py-6 rounded-xl">
          <Link href="/shop">
            Start Shopping →
          </Link>
        </Button>

      </div>
    );
  }

  /* ================= MAIN ================= */

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart ({cart.length})
      </h1>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8">

        {/* ================= CART ITEMS ================= */}

        <div className="space-y-5">

          {cart.map(({ product, qty }) => (

            <div
              key={product.id}
              className="bg-white rounded-2xl p-5 shadow-card flex gap-5"
            >

              {/* PRODUCT ICON */}

              <Link
                href={`/product/${product.id}`}
                className="w-24 h-24 bg-blue-50 rounded-2xl flex items-center justify-center text-4xl shrink-0"
              >
                {product.icon}
              </Link>

              {/* PRODUCT INFO */}

              <div className="flex-1 min-w-0">

                <Link
                  href={`/product/${product.id}`}
                  className="font-semibold hover:text-primary line-clamp-2"
                >
                  {product.name}
                </Link>

                <p className="text-sm text-gray-500 mt-1">
                  {product.brand}
                </p>

                {/* QUANTITY */}

                <div className="flex items-center justify-between mt-5 flex-wrap gap-4">

                  <div className="flex items-center bg-gray-100 rounded-xl overflow-hidden">

                    <button
                      onClick={() =>
                        updateQty(product.id, qty - 1)
                      }
                      className="px-3 py-2 hover:bg-gray-200"
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    <span className="px-4 font-semibold">
                      {qty}
                    </span>

                    <button
                      onClick={() =>
                        updateQty(product.id, qty + 1)
                      }
                      className="px-3 py-2 hover:bg-gray-200"
                    >
                      <Plus className="w-4 h-4" />
                    </button>

                  </div>

                  <p className="font-bold text-primary text-lg">
                    ₹
                    {(product.price * qty).toLocaleString()}
                  </p>

                </div>

                {/* ACTIONS */}

                <div className="flex items-center gap-5 mt-4 text-sm">

                  <button
                    onClick={() => {
                      toggleWishlist(product.id);
                      removeFromCart(product.id);
                    }}
                    className="text-primary font-semibold"
                  >
                    Move to Wishlist
                  </button>

                  <button
                    onClick={() =>
                      removeFromCart(product.id)
                    }
                    className="text-red-500 font-semibold flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    Remove
                  </button>

                </div>

              </div>

            </div>

          ))}

          {/* ================= COUPON ================= */}

          <div className="bg-white rounded-2xl p-5 shadow-card">

            {!showCoupon ? (

              <button
                onClick={() => setShowCoupon(true)}
                className="text-primary font-semibold"
              >
                Have a coupon?
              </button>

            ) : couponApplied ? (

              <p className="text-green-600 font-semibold">
                🎉 SAVE10 applied! You saved ₹{discount}
              </p>

            ) : (

              <div className="flex gap-3">

                <input
                  value={coupon}
                  onChange={(e) =>
                    setCoupon(e.target.value)
                  }
                  placeholder="Enter code (SAVE10)"
                  className="flex-1 bg-gray-100 rounded-xl px-4 py-3 outline-none"
                />

                <Button onClick={applyCoupon}>
                  Apply
                </Button>

              </div>

            )}

          </div>

          {/* ================= FREE DELIVERY ================= */}

          <div className="bg-blue-50 rounded-2xl p-5">

            {remainingForFree > 0 ? (
              <p className="font-semibold mb-3">
                Add
                <span className="text-primary">
                  {" "}₹{remainingForFree}{" "}
                </span>
                more for FREE delivery 🚚
              </p>
            ) : (
              <p className="font-semibold text-green-600 mb-3">
                🎉 You've unlocked FREE delivery!
              </p>
            )}

            <div className="h-3 bg-white rounded-full overflow-hidden">

              <div
                className="gradient-cta h-full transition-all"
                style={{
                  width: `${freeProgress}%`,
                }}
              />

            </div>

          </div>

        </div>

        {/* ================= ORDER SUMMARY ================= */}

        <aside className="sticky top-24 self-start">

          <div className="bg-white rounded-2xl p-6 shadow-card space-y-4">

            <h2 className="font-bold text-xl mb-4">
              Order Summary
            </h2>

            <Row
              l="Subtotal"
              v={`₹${cartSubtotal.toLocaleString()}`}
            />

            {couponApplied && (
              <Row
                l="Discount (SAVE10)"
                v={`−₹${discount}`}
                accent
              />
            )}

            <Row
              l="Delivery"
              v={delivery === 0 ? "FREE ✓" : `₹${delivery}`}
              accent={delivery === 0}
            />

            <Row
              l="GST (18%)"
              v={`₹${gst.toLocaleString()}`}
            />

            <hr />

            <div className="flex justify-between items-center">

              <span className="font-bold text-lg">
                Total
              </span>

              <span className="text-3xl font-extrabold text-primary">
                ₹{total.toLocaleString()}
              </span>

            </div>

            <Button
              onClick={() =>
                router.push("/checkout")
              }
              className="w-full bg-accent hover:bg-green-700 text-white py-6 rounded-xl"
            >
              Proceed to Checkout →
            </Button>

            {/* TRUST */}

            <div className="flex items-center justify-around text-xs text-gray-500 pt-4 border-t">

              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                Secure
              </span>

              <span>
                ✅ Genuine
              </span>

              <span className="flex items-center gap-1">
                <RotateCcw className="w-4 h-4" />
                Returns
              </span>

            </div>

            <p className="text-center text-xs text-gray-500">
              🛡 256-bit SSL encrypted checkout
            </p>

          </div>

        </aside>

      </div>

    </div>
  );
}

/* ================= ROW ================= */

function Row({ l, v, accent }) {
  return (
    <div className="flex justify-between text-sm">

      <span className="text-gray-500">
        {l}
      </span>

      <span
        className={`font-semibold ${
          accent ? "text-green-600" : ""
        }`}
      >
        {v}
      </span>

    </div>
  );
}