"use client";

import { useEffect, useState } from "react";

const messages = [
  "🚚 Free Delivery on orders above ₹999",
  "✅ 25+ Years of Excellence in Medical Equipment",
  "🏆 Trusted by 10,000+ Doctors & Hospitals",
  "Trusted services for 25+ Years",
];

export default function AnnouncementBar() {
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setI((prev) => (prev + 1) % messages.length);
        setFade(true);
      }, 300);
    }, 3000);

    return () => clearInterval(t);
  }, []);

  return (
    <div className="h-9 bg-[hsl(var(--primary))] text-white flex items-center justify-center text-xs sm:text-sm font-medium overflow-hidden">
      <span
        className={`px-4 text-center transition-opacity duration-300 ${
          fade ? "opacity-100" : "opacity-0"
        }`}
      >
        {messages[i]}
      </span>
    </div>
  );
}