"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { toast } from "sonner";

const AuthContext = createContext(null);

const USERS_KEY = "sw_users";
const SESSION_KEY = "sw_session";
const ORDERS_KEY = "sw_orders";

function seedOrdersFor(identifier) {
  return [
    {
      id: "SW" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toISOString(),
      items: [{ name: "Digital BP Monitor", qty: 1, price: 1899 }],
      total: 1899,
      status: "Shipped",
    },
  ];
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(SESSION_KEY);
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const openAuth = () => setIsAuthOpen(true);
  const closeAuth = () => setIsAuthOpen(false);

  const login = (identifier, password) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

    const found = users.find(
      (u) =>
        u.identifier === identifier &&
        u.password === password
    );

    if (!found) {
      toast.error("Invalid credentials");
      return false;
    }

    setUser(found);
    localStorage.setItem(SESSION_KEY, JSON.stringify(found));

    const orders = seedOrdersFor(found.identifier);
    setOrders(orders);

    toast.success("Login successful");
    return true;
  };

  const signup = (userData) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

    users.push(userData);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    setUser(userData);
    toast.success("Account created");

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
    toast("Logged out");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        orders,
        isAuthOpen,
        openAuth,
        closeAuth,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}