"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import {
  Banknote,
  CreditCard,
  Phone,
  Plus,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/Button";

import { useStore } from "@/context/StoreContext";

/* ================= STEPS ================= */

function Steps({ active }) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4 mb-10 text-xs sm:text-sm">

      {["Cart", "Address", "Payment", "Confirm"].map(
        (s, i) => {
          const n = i + 1;

          const done = n < active;

          const cur = n === active;

          return (
            <div
              key={s}
              className="flex items-center gap-2"
            >

              <div
                className={`w-8 h-8 rounded-full grid place-items-center font-bold text-xs
                ${
                  cur
                    ? "bg-primary text-white"
                    : done
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {n}
              </div>

              <span
                className={`hidden sm:inline ${
                  cur
                    ? "font-bold text-primary"
                    : "text-gray-500"
                }`}
              >
                {s}
              </span>

              {n < 4 && (
                <div
                  className={`w-6 h-0.5 ${
                    done
                      ? "bg-green-500"
                      : "bg-gray-300"
                  }`}
                />
              )}

            </div>
          );
        }
      )}

    </div>
  );
}

/* ================= PAGE ================= */

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    clearCart,
  } = useStore();

  const router = useRouter();

  const [step, setStep] = useState(1);

  const [payment, setPayment] =
    useState("razorpay");

  const [upi, setUpi] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    addr1: "",
    addr2: "",
    city: "",
    state: "Andhra Pradesh",
    pin: "",
  });

  const fee = payment === "cod" ? 49 : 0;

  const delivery =
    cartSubtotal >= 999 ? 0 : 49;

  const gst = Math.round(
    cartSubtotal * 0.18
  );

  const total =
    cartSubtotal + delivery + gst + fee;

  /* ================= FORM UPDATE ================= */

  const update =
    (key) => (e) => {
      setForm({
        ...form,
        [key]: e.target.value,
      });
    };

  /* ================= ADDRESS ================= */

  const continueAddress = () => {
    if (
      !form.name ||
      !form.phone ||
      !form.addr1 ||
      !form.city ||
      !form.pin
    ) {
      toast.error(
        "Please fill required fields"
      );

      return;
    }

    setStep(2);

    window.scrollTo(0, 0);
  };

  /* ================= PLACE ORDER ================= */

  const placeOrder = () => {

  toast.success(
    "Order placed successfully!"
  );

  router.push("/order-success");

  setTimeout(() => {
    clearCart();
  }, 500);

};
  /* ================= MAIN ================= */

  return (
    <div>

      {/* HEADER */}

      <div className="border-b">

        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

          <div className="flex items-center gap-2">

            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center">
              <Plus
                className="w-5 h-5"
                strokeWidth={3}
              />
            </div>

            <span className="text-2xl font-extrabold text-primary">
              Surgical World
            </span>

          </div>

          <a
            href="tel:+919876543210"
            className="text-sm font-semibold text-primary flex items-center gap-1"
          >
            <Phone className="w-4 h-4" />
            +91 98765 43210
          </a>

        </div>

      </div>

      {/* CONTENT */}

      <div className="max-w-3xl mx-auto px-4 py-10">

        <Steps
          active={step === 1 ? 2 : 3}
        />

        {/* ================= STEP 1 ================= */}

        {step === 1 && (

          <div className="bg-white rounded-3xl p-6 shadow-card">

            <h2 className="text-xl font-bold mb-6">
              Billing & Shipping Address
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">

              <Field
                label="Full Name *"
                value={form.name}
                onChange={update("name")}
              />

              <Field
                label="Phone Number *"
                value={form.phone}
                onChange={update("phone")}
              />

              <Field
                label="Email Address"
                value={form.email}
                onChange={update("email")}
                className="sm:col-span-2"
              />

              <Field
                label="Address Line 1 *"
                value={form.addr1}
                onChange={update("addr1")}
                className="sm:col-span-2"
              />

              <Field
                label="Address Line 2"
                value={form.addr2}
                onChange={update("addr2")}
                className="sm:col-span-2"
              />

              <Field
                label="City *"
                value={form.city}
                onChange={update("city")}
              />

              <Field
                label="State"
                value={form.state}
                onChange={update("state")}
              />

              <Field
                label="PIN Code *"
                value={form.pin}
                onChange={update("pin")}
              />

            </div>

            <Button
              onClick={continueAddress}
              className="mt-8 w-full bg-accent hover:bg-green-700 text-white py-6 rounded-xl"
            >
              Continue to Payment →
            </Button>

          </div>

        )}

        {/* ================= STEP 2 ================= */}

        {step === 2 && (

          <div className="space-y-5">

            {/* PAYMENT */}

            <div className="bg-white rounded-3xl p-6 shadow-card">

              <h2 className="text-xl font-bold mb-5">
                Choose Payment Method
              </h2>

              <div className="space-y-4">

                <PayOpt
                  active={
                    payment === "razorpay"
                  }
                  onClick={() =>
                    setPayment("razorpay")
                  }
                  icon={
                    <CreditCard className="w-5 h-5" />
                  }
                  title="Razorpay"
                  desc="Cards / UPI / Net Banking"
                  badge="Recommended"
                />

                <PayOpt
                  active={payment === "upi"}
                  onClick={() =>
                    setPayment("upi")
                  }
                  icon={
                    <Smartphone className="w-5 h-5" />
                  }
                  title="UPI Direct"
                  desc="Pay with any UPI app"
                />

                {payment === "upi" && (
                  <input
                    value={upi}
                    onChange={(e) =>
                      setUpi(e.target.value)
                    }
                    placeholder="yourname@upi"
                    className="w-full bg-gray-100 rounded-xl px-4 py-3 outline-none"
                  />
                )}

                <PayOpt
                  active={payment === "cod"}
                  onClick={() =>
                    setPayment("cod")
                  }
                  icon={
                    <Banknote className="w-5 h-5" />
                  }
                  title="Cash on Delivery"
                  desc="Extra ₹49 fee applies"
                />

              </div>

            </div>

            {/* SUMMARY */}

            <div className="bg-white rounded-3xl p-6 shadow-card">

              <h3 className="font-bold text-lg mb-4">
                Order Total
              </h3>

              <div className="space-y-2 text-sm">

                <Row
                  l="Subtotal"
                  v={`₹${cartSubtotal.toLocaleString()}`}
                />

                <Row
                  l="Delivery"
                  v={
                    delivery === 0
                      ? "FREE"
                      : `₹${delivery}`
                  }
                />

                <Row
                  l="GST (18%)"
                  v={`₹${gst.toLocaleString()}`}
                />

                {fee > 0 && (
                  <Row
                    l="COD Fee"
                    v={`₹${fee}`}
                  />
                )}

                <hr className="my-3" />

                <div className="flex justify-between font-bold text-lg">

                  <span>Total</span>

                  <span className="text-primary">
                    ₹{total.toLocaleString()}
                  </span>

                </div>

              </div>

              <Button
                onClick={placeOrder}
                className="mt-6 w-full bg-accent hover:bg-green-700 text-white py-6 rounded-xl"
              >
                Place Order →
              </Button>

              <div className="flex items-center justify-center gap-4 mt-5 text-xs text-gray-500">

                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  SSL Secured
                </span>

                <span>
                  ✅ PCI Compliant
                </span>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

/* ================= FIELD ================= */

function Field({
  label,
  value,
  onChange,
  className,
}) {
  return (
    <label className={className || ""}>

      <span className="text-sm font-semibold text-gray-500">
        {label}
      </span>

      <input
        value={value}
        onChange={onChange}
        className="w-full mt-2 bg-gray-100 border rounded-xl px-4 py-3 outline-none focus:border-primary"
      />

    </label>
  );
}

/* ================= PAYMENT OPTION ================= */

function PayOpt({
  active,
  onClick,
  icon,
  title,
  desc,
  badge,
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left
      ${
        active
          ? "border-primary bg-blue-50"
          : "border-gray-200 hover:border-primary/40"
      }`}
    >

      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center
        ${
          active
            ? "bg-primary text-white"
            : "bg-gray-100"
        }`}
      >
        {icon}
      </div>

      <div className="flex-1">

        <div className="flex items-center gap-2">

          <span className="font-semibold">
            {title}
          </span>

          {badge && (
            <span className="text-[10px] bg-green-500 text-white px-2 py-1 rounded-full font-bold">
              {badge}
            </span>
          )}

        </div>

        <p className="text-sm text-gray-500">
          {desc}
        </p>

      </div>

      <div
        className={`w-5 h-5 rounded-full border-2
        ${
          active
            ? "border-primary bg-primary"
            : "border-gray-300"
        }`}
      />

    </button>
  );
}

/* ================= ROW ================= */

function Row({ l, v }) {
  return (
    <div className="flex justify-between">

      <span className="text-gray-500">
        {l}
      </span>

      <span className="font-semibold">
        {v}
      </span>

    </div>
  );
}