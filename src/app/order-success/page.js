"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/Button";

export default function OrderSuccessPage() {

  /* ================= ORDER ID ================= */

  const [orderId, setOrderId] =
    useState("");

  useEffect(() => {

    const id = `SW-2024-${Math.floor(
      10000 + Math.random() * 89999
    )}`;

    setOrderId(id);

  }, []);

  /* ================= UI ================= */

  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">

      {/* SUCCESS ICON */}

      <div className="w-28 h-28 rounded-full bg-green-500 text-white flex items-center justify-center mx-auto animate-check-pop shadow-2xl">

        <Check
          className="w-14 h-14"
          strokeWidth={3}
        />

      </div>

      {/* TITLE */}

      <h1 className="text-4xl font-extrabold mt-8">
        🎉 Order Placed Successfully!
      </h1>

      <p className="text-gray-500 mt-3 text-lg">
        Thank you for choosing Surgical World.
      </p>

      {/* ORDER CARD */}

      <div className="bg-white border rounded-3xl p-6 mt-10 text-left shadow-card">

        <div className="flex justify-between items-center pb-4 border-b">

          <span className="text-gray-500">
            Order ID
          </span>

          <span className="font-bold text-primary">

            {orderId || "Generating..."}

          </span>

        </div>

        <div className="flex justify-between items-center pt-4">

          <span className="text-gray-500">
            Estimated Delivery
          </span>

          <span className="font-bold text-green-600">
            Tomorrow by 6 PM
          </span>

        </div>

      </div>

      {/* ACTIONS */}

      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">

        {/* WHATSAPP */}

        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
        >

          <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 rounded-xl">

            📱 Track via WhatsApp

          </Button>

        </a>

        {/* CONTINUE SHOPPING */}

        <Link href="/shop">

          <Button
            variant="outline"
            className="border-primary text-primary px-8 py-6 rounded-xl"
          >

            Continue Shopping →

          </Button>

        </Link>

      </div>

    </div>
  );
}