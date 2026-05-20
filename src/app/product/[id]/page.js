"use client";

import {
  BadgeCheck,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from "lucide-react";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { getProduct, products } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/products/ProductCard";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();

  const { addToCart, toggleWishlist, isWished } = useStore();

  // GET PRODUCT FIRST
  const product = getProduct(params.id);

  // STATES
  const [qty, setQty] = useState(1);

  const [selectedImage, setSelectedImage] = useState(
    product?.images?.[0] || ""
  );

  const [tab, setTab] = useState("desc");

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <div className="text-center py-20">
        <p className="text-xl">Product not found</p>

        <Link href="/shop">
          <Button className="mt-4">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  const save = product.mrp - product.price;

  const discount = Math.round((save / product.mrp) * 100);

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* BREADCRUMB */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>

        <ChevronRight className="w-4 h-4" />

        <Link href="/shop" className="hover:text-primary">
          Shop
        </Link>

        <ChevronRight className="w-4 h-4" />

        <span className="text-foreground font-medium truncate">
          {product.name}
        </span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* IMAGE GALLERY */}
        <div>
          {/* MAIN IMAGE */}
          <div className="aspect-square bg-white rounded-3xl overflow-hidden border border-border relative">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />

            {/* BADGES */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 text-xs font-semibold bg-white rounded-full shadow-sm">
                100% Genuine
              </span>

              <span className="px-3 py-1 text-xs font-semibold bg-white rounded-full shadow-sm">
                Easy Returns
              </span>

              {product.doctorRecommended && (
                <span className="px-3 py-1 text-xs font-semibold bg-green-500 text-white rounded-full">
                  Doctor Approved
                </span>
              )}
            </div>
          </div>

          {/* THUMBNAILS */}
          <div className="grid grid-cols-5 gap-4 mt-6">
            {product.images?.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                  selectedImage === img
                    ? "border-blue-600"
                    : "border-gray-200"
                }`}
              >
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCT INFO */}
        <div className="space-y-6">
          {/* TITLE */}
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            {product.name}
          </h1>

          {/* RATING */}
          <div className="flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>

            <span className="font-semibold">{product.rating}</span>

            <span className="text-muted-foreground">
              • {product.reviews.toLocaleString()} reviews
            </span>
          </div>

          {/* STOCK */}
          <p className="text-destructive font-semibold flex items-center gap-2">
            <span className="w-2 h-2 bg-destructive rounded-full animate-pulse" />
            Only {product.stock} units left — Order soon!
          </p>

          {/* PRICE */}
          <div className="bg-muted/50 rounded-2xl p-5">
            <p className="text-muted-foreground line-through text-lg">
              MRP: ₹{product.mrp.toLocaleString()}
            </p>

            <div className="flex items-baseline gap-3 mt-1">
              <p className="text-4xl font-extrabold text-primary">
                ₹{product.price.toLocaleString()}
              </p>

              <span className="bg-accent text-accent-foreground text-sm font-bold px-3 py-1 rounded-full">
                Save ₹{save} ({discount}% OFF)
              </span>
            </div>
          </div>

          {/* QUANTITY */}
          <div className="flex items-center gap-4">
            <span className="font-medium">Quantity:</span>

            <div className="flex items-center border border-border bg-card rounded-xl">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-3 hover:bg-muted rounded-l-xl transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>

              <span className="px-6 font-semibold text-lg">{qty}</span>

              <button
                onClick={() => setQty((q) => q + 1)}
                className="px-4 py-3 hover:bg-muted rounded-r-xl transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={() => addToCart(product, qty)}
              className="flex-1"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>

            <Button
              size="lg"
              variant="default"
              className="flex-1 bg-accent hover:bg-accent-hover text-accent-foreground"
              onClick={() => {
                addToCart(product, qty);
                router.push("/checkout");
              }}
            >
              <Zap className="w-5 h-5 mr-2" />
              Buy Now
            </Button>
          </div>

          {/* WISHLIST */}
          <button
            onClick={() => toggleWishlist(product.id)}
            className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            <Heart
              className={`w-5 h-5 transition-all ${
                isWished(product.id)
                  ? "fill-red-500 text-red-500"
                  : ""
              }`}
            />

            Save to Wishlist
          </button>

          {/* TRUST */}
          <div className="pt-6 border-t border-border space-y-3 text-sm">
            <p className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-primary" />
              Free delivery • Expected tomorrow by 6 PM
            </p>

            <p className="flex items-center gap-3">
              <RotateCcw className="w-5 h-5 text-primary" />
              Easy 7-day return & replacement
            </p>

            {product.doctorRecommended && (
              <p className="flex items-center gap-3 text-accent font-medium">
                <BadgeCheck className="w-5 h-5" />
                Doctor Recommended
              </p>
            )}

            <p className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-primary" />
              100% Genuine • Authorised Dealer
            </p>
          </div>

          {/* SHARE */}
          <div className="flex items-center gap-2 text-muted-foreground pt-2">
            <Share2 className="w-4 h-4" />
            Share this product
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="mt-16">
        <div className="flex border-b border-border">
          {[
            { key: "desc", label: "Description" },
            { key: "rev", label: "Reviews" },
            { key: "spec", label: "Specifications" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-8 py-4 text-sm font-semibold border-b-2 transition-colors ${
                tab === t.key
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="py-8">
          {tab === "desc" && (
            <p className="text-muted-foreground leading-relaxed max-w-3xl">
              {product.description}
            </p>
          )}

          {tab === "spec" && (
            <div className="max-w-2xl">
              <table className="w-full text-sm">
                <tbody>
                  {product.specs?.map((spec, index) => (
                    <tr
                      key={index}
                      className="border-b border-border last:border-0"
                    >
                      <td className="py-4 font-medium pr-8">
                        {spec.label}
                      </td>

                      <td className="py-4 text-muted-foreground">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-8">
            Customers Also Bought
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}