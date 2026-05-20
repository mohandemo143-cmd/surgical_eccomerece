"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";

import { toast } from "sonner";

const StoreContext = createContext(null);

export function StoreProvider({
  children,
}) {

  /* ================= STATE ================= */

  const [cart, setCart] =
    useState([]);

  const [wishlist, setWishlist] =
    useState([]);

  const [hydrated, setHydrated] =
    useState(false);

  /* ================= LOAD LOCAL STORAGE ================= */

  useEffect(() => {

    try {

      const storedCart =
        localStorage.getItem(
          "sw_cart"
        );

      if (storedCart) {
        setCart(
          JSON.parse(storedCart)
        );
      }

      const storedWishlist =
        localStorage.getItem(
          "sw_wishlist"
        );

      if (storedWishlist) {
        setWishlist(
          JSON.parse(
            storedWishlist
          )
        );
      }

    } catch (error) {

      console.error(error);

    } finally {

      setHydrated(true);

    }

  }, []);

  /* ================= SAVE CART ================= */

  useEffect(() => {

    if (!hydrated) return;

    localStorage.setItem(
      "sw_cart",
      JSON.stringify(cart)
    );

  }, [cart, hydrated]);

  /* ================= SAVE WISHLIST ================= */

  useEffect(() => {

    if (!hydrated) return;

    localStorage.setItem(
      "sw_wishlist",
      JSON.stringify(wishlist)
    );

  }, [wishlist, hydrated]);

  /* ================= CART ACTIONS ================= */

  const addToCart = useCallback(
    (product, qty = 1) => {

      setCart((prev) => {

        const found = prev.find(
          (i) =>
            i.product.id ===
            product.id
        );

        if (found) {

          return prev.map((i) =>
            i.product.id ===
            product.id
              ? {
                  ...i,
                  qty:
                    i.qty + qty,
                }
              : i
          );

        }

        return [
          ...prev,
          {
            product,
            qty,
          },
        ];

      });

      toast.success(
        `Added to cart: ${product.name}`
      );

    },
    []
  );

  const removeFromCart =
    useCallback((id) => {

      setCart((prev) =>
        prev.filter(
          (i) =>
            i.product.id !== id
        )
      );

      toast(
        "Removed from cart"
      );

    }, []);

  const updateQty =
    useCallback((id, qty) => {

      if (qty < 1) return;

      setCart((prev) =>
        prev.map((i) =>
          i.product.id === id
            ? {
                ...i,
                qty,
              }
            : i
        )
      );

    }, []);

  const clearCart =
    useCallback(() => {
      setCart([]);
    }, []);

  /* ================= WISHLIST ================= */

  const toggleWishlist =
    useCallback((id) => {

      setWishlist((prev) => {

        if (
          prev.includes(id)
        ) {

          toast(
            "Removed from wishlist"
          );

          return prev.filter(
            (x) => x !== id
          );

        }

        toast.success(
          "Added to wishlist ♥"
        );

        return [
          ...prev,
          id,
        ];

      });

    }, []);

  const isWished =
    useCallback(
      (id) =>
        wishlist.includes(id),
      [wishlist]
    );

  /* ================= DERIVED VALUES ================= */

  const cartCount = useMemo(
    () =>
      cart.reduce(
        (s, i) =>
          s + i.qty,
        0
      ),
    [cart]
  );

  const wishlistCount =
    useMemo(
      () => wishlist.length,
      [wishlist]
    );

  const cartSubtotal =
    useMemo(
      () =>
        cart.reduce(
          (s, i) =>
            s +
            i.product.price *
              i.qty,
          0
        ),
      [cart]
    );

  /* ================= CONTEXT VALUE ================= */

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      hydrated,

      addToCart,
      removeFromCart,
      updateQty,
      clearCart,

      toggleWishlist,
      isWished,

      cartCount,
      wishlistCount,
      cartSubtotal,
    }),
    [
      cart,
      wishlist,
      hydrated,

      addToCart,
      removeFromCart,
      updateQty,
      clearCart,

      toggleWishlist,
      isWished,

      cartCount,
      wishlistCount,
      cartSubtotal,
    ]
  );

  /* ================= PROVIDER ================= */

  return (
    <StoreContext.Provider
      value={value}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {

  const ctx =
    useContext(StoreContext);

  if (!ctx) {

    throw new Error(
      "useStore must be used inside StoreProvider"
    );

  }

  return ctx;
}