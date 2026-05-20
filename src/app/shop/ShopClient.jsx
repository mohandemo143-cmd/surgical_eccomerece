"use client";

import ProductCard from "@/components/products/ProductCard";
import { brandList, categories, products } from "@/data/products";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/Button";

import { Filter, X } from "lucide-react";

import { useSearchParams } from "next/navigation";

export default function ShopClient() {
  const searchParams = useSearchParams();

  const initialCat = searchParams.get("category") || "";
  const initialQ = searchParams.get("q") || "";

  const [cat, setCat] = useState(initialCat);
  const [q, setQ] = useState(initialQ);

  const [priceMax, setPriceMax] = useState(50000);

  const [selectedBrands, setSelectedBrands] = useState([]);

  const [minRating, setMinRating] = useState(0);

  const [inStockOnly, setInStockOnly] = useState(false);

  const [sort, setSort] = useState("relevance");

  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];

    if (cat) {
      list = list.filter((p) => p.category === cat);
    }

    if (q) {
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q.toLowerCase())
      );
    }

    list = list.filter((p) => p.price <= priceMax);

    if (selectedBrands.length) {
      list = list.filter((p) =>
        selectedBrands.includes(p.brand)
      );
    }

    if (minRating) {
      list = list.filter((p) => p.rating >= minRating);
    }

    if (inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }

    if (sort === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [
    cat,
    q,
    priceMax,
    selectedBrands,
    minRating,
    inStockOnly,
    sort,
  ]);

  const clearAll = () => {
    setCat("");
    setQ("");
    setPriceMax(50000);
    setSelectedBrands([]);
    setMinRating(0);
    setInStockOnly(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">

        {/* SIDEBAR */}
       <aside className="hidden lg:block sticky top-24 bg-white rounded-2xl p-5 shadow-card h-fit self-start">

          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-lg">
              Filters
            </h3>

            <button
              onClick={clearAll}
              className="text-primary text-sm font-semibold"
            >
              Clear
            </button>
          </div>

          {/* CATEGORY */}
          <div className="mb-6">
            <h4 className="font-semibold mb-3">
              Categories
            </h4>

            <div className="space-y-2">

              {categories.map((c) => (
                <label
                  key={c.slug}
                  className="flex items-center gap-2 text-sm"
                >
                  <input
                    type="radio"
                    checked={cat === c.slug}
                    onChange={() => setCat(c.slug)}
                  />

                  {c.name}
                </label>
              ))}

            </div>
          </div>

          {/* PRICE */}
          <div className="mb-6">
            <h4 className="font-semibold mb-3">
              Price
            </h4>

            <input
              type="range"
              min={0}
              max={50000}
              step={500}
              value={priceMax}
              onChange={(e) =>
                setPriceMax(+e.target.value)
              }
              className="w-full"
            />

            <p className="text-sm mt-2 text-gray-500">
              ₹0 - ₹{priceMax}
            </p>
          </div>

          {/* BRANDS */}
          <div>
            <h4 className="font-semibold mb-3">
              Brands
            </h4>

            <div className="space-y-2">

              {brandList.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-2 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() =>
                      setSelectedBrands((prev) =>
                        prev.includes(brand)
                          ? prev.filter((x) => x !== brand)
                          : [...prev, brand]
                      )
                    }
                  />

                  {brand}
                </label>
              ))}

            </div>
          </div>

        </aside>

        {/* PRODUCTS */}
        <div>

          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">

            <p className="text-sm text-gray-500">
              Showing {filtered.length} products
            </p>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border rounded-lg px-4 py-2"
            >
              <option value="relevance">
                Relevance
              </option>

              <option value="price-asc">
                Price Low to High
              </option>

              <option value="price-desc">
                Price High to Low
              </option>

              <option value="rating">
                Highest Rated
              </option>
            </select>

          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-card">

              <h2 className="text-xl font-bold mb-4">
                No products found
              </h2>

              <Button onClick={clearAll}>
                Clear Filters
              </Button>

            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">

              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}