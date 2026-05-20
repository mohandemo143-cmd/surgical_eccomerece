"use client";

import { useEffect, useState } from "react";
import {
  Heart,
  Home,
  Search,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/shop", label: "Shop", icon: ShoppingBag },
  { to: "/shop", label: "Search", icon: Search },
  { to: "/wishlist", label: "Wishlist", icon: Heart, badgeKey: "w" },
  { to: "/cart", label: "Cart", icon: ShoppingCart, badgeKey: "c" },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlistCount } = useStore();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 grid grid-cols-5 border-t bg-white z-50">
      {items.map((it) => {
        const Icon = it.icon;

        const badge =
          it.badgeKey === "c"
            ? cartCount
            : it.badgeKey === "w"
            ? wishlistCount
            : 0;

        const isActive = pathname === it.to;

        return (
          <Link
            key={it.label}
            href={it.to}
            className={`relative flex flex-col items-center justify-center py-2 text-[11px] transition-colors ${
              isActive ? "text-blue-500" : "text-gray-500"
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" />

              {mounted && badge > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-blue-500 text-white text-[10px] flex items-center justify-center font-medium">
                  {badge > 99 ? "99+" : badge}
                </span>
              )}
            </div>

            <span className="mt-1">{it.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}