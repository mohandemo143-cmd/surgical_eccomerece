"use client";

import {
  Heart,
  Menu,
  Plus,
  Search,
  ShoppingCart,
  User,
  X,
  Home,
  Store,
  Grid2X2,
  Info,
  Phone,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
  { to: "/", label: "Home", icon: Home },
  { to: "/shop", label: "Shop", icon: Store },
  { to: "/shop", label: "Categories", icon: Grid2X2 },
  { to: "/about", label: "About", icon: Info },
  { to: "/contact", label: "Contact", icon: Phone },
];

export default function Header() {
  const { cartCount, wishlistCount } = useStore();
  const { openAuth, user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const submitSearch = () => {
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
      setMobileSearchOpen(false);
      setMobileOpen(false);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-background transition-shadow duration-200 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        {/* ── TOP BAR ── */}
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-3 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-primary text-primary-foreground grid place-items-center shadow-sm">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-primary tracking-tight whitespace-nowrap">
  Surgical World
</span>
          </Link>

          {/* DESKTOP SEARCH */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-4">
            <div className="flex w-full rounded-lg overflow-hidden border border-border focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitSearch()}
                placeholder="Search surgical instruments..."
                className="flex-1 px-4 py-2 outline-none text-sm bg-background"
              />
              <button
                onClick={submitSearch}
                className="px-4 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 md:hidden" />

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-1">
            {/* Mobile Search Toggle */}
            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {mounted && wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] min-w-[16px] h-4 px-0.5 rounded-full flex items-center justify-center font-medium">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] min-w-[16px] h-4 px-0.5 rounded-full flex items-center justify-center font-medium">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {/* User */}
            <button
              onClick={openAuth}
              className="hidden sm:flex p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* MOBILE SEARCH BAR */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileSearchOpen ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pb-3">
            <div className="flex w-full rounded-lg overflow-hidden border border-border focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitSearch()}
                placeholder="Search surgical instruments..."
                className="flex-1 px-4 py-2.5 outline-none text-sm bg-background"
                autoFocus={mounted && mobileSearchOpen}
              />
              <button
                onClick={submitSearch}
                className="px-4 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex max-w-7xl mx-auto px-4 gap-6 pb-3 text-sm border-t border-border">
          <div className="flex gap-6 pt-2">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.to}
                className={`hover:text-primary transition-colors font-medium ${
                  pathname === l.to ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* MOBILE DRAWER */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 md:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <div
        className={`fixed top-0 right-0 z-50 h-full w-[280px] sm:w-72 bg-background shadow-2xl flex flex-col transition-transform duration-300 ease-in-out md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground grid place-items-center">
              <Plus className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-primary tracking-tight">
              Surgical World
            </span>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Account */}
        <div className="px-5 py-4 border-b border-border">
          <button
            onClick={() => {
              openAuth();
              setMobileOpen(false);
            }}
            className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted hover:bg-primary/5 hover:border-primary/20 border border-transparent transition-all"
          >
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary grid place-items-center">
              <User className="w-5 h-5" />
            </div>
            <div className="text-left flex-1">
              <p className="text-sm font-semibold text-foreground">
                {user ? user.name || "My Account" : "Sign In / Register"}
              </p>
              <p className="text-xs text-muted-foreground">
                {user ? user.email : "Access your account"}
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto px-5 py-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Navigation
          </p>
          <div className="flex flex-col gap-1">
            {navLinks.map((l) => {
              const Icon = l.icon;
              const active = pathname === l.to;
              return (
                <Link
                  key={l.label}
                  href={l.to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all font-medium text-sm ${
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {l.label}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Quick Links */}
        <div className="px-5 py-4 border-t border-border grid grid-cols-2 gap-3">
          <Link
            href="/wishlist"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 p-3 rounded-xl border border-border hover:border-red-300 hover:bg-red-50/80 transition-all text-sm font-medium text-foreground relative"
          >
            <Heart className="w-4 h-4 text-red-500" />
            Wishlist
            {mounted && wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] min-w-[18px] h-[18px] px-0.5 rounded-full flex items-center justify-center font-medium">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 p-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity text-sm font-medium relative shadow-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            Cart
            {mounted && cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-primary-foreground text-primary text-[10px] min-w-[18px] h-[18px] px-0.5 rounded-full flex items-center justify-center font-semibold border border-primary/20">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </>
  );
}