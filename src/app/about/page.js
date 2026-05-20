"use client";

import { Button } from "@/components/ui/Button";
import {
  Award,
  BadgeCheck,
  MapPin,
  Stethoscope,
  Zap,
} from "lucide-react";

import Link from "next/link";

const stats = [
  { v: "25+", l: "Years In Business" },
  { v: "10,000+", l: "Happy Customers" },
  { v: "500+", l: "Products in Stock" },
  { v: "5", l: "Store Locations" },
];

const locations = [
  "Guntur",
  "Vijayawada",
  "Ponnur",
  "Eluru",
  "Tirupati",
];

export default function AboutPage() {
  return (
    <div>

      {/* ================= HERO ================= */}
      <section className="gradient-hero text-white py-20">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold">
            About Surgical World
          </h1>

          <p className="mt-4 text-lg text-white/90">
            25+ years of trusted healthcare solutions across Andhra Pradesh
          </p>

          <Button className="mt-8 bg-accent hover:bg-green-700 text-white px-8 py-6 rounded-xl">
            <Link href="/shop">
              Explore Our Products →
            </Link>
          </Button>
        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">

        <div className="aspect-video lg:aspect-square bg-blue-100 rounded-3xl flex items-center justify-center">
          <Stethoscope
            className="w-40 h-40 text-primary opacity-70"
            strokeWidth={1.2}
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">
            Our Journey Since 1999
          </h2>

          <p className="text-gray-600 leading-relaxed mb-5">
            Surgical World was founded in 1999 with a single mission:
            to make quality surgical and medical equipment accessible
            to every hospital, clinic, and household in Andhra Pradesh.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Over 25 years, we have grown from a small storefront in
            Guntur to a trusted healthcare brand serving thousands
            of customers across multiple cities.
          </p>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-white border-y py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">

          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <p className="text-4xl font-extrabold text-primary">
                {s.v}
              </p>

              <p className="text-sm text-gray-500 mt-2">
                {s.l}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* ================= WHY TRUST US ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-3xl font-bold text-center mb-12">
          Why Trust Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            {
              Icon: BadgeCheck,
              t: "Doctor-Approved Products",
              d: "All items reviewed by medical professionals",
            },
            {
              Icon: Award,
              t: "Certified Quality",
              d: "ISO-compliant sourcing from authorised manufacturers",
            },
            {
              Icon: Zap,
              t: "Fast & Reliable Service",
              d: "Same-day dispatch available",
            },
          ].map(({ Icon, t, d }) => (

            <div
              key={t}
              className="product-card p-8 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-blue-100 text-primary mx-auto flex items-center justify-center mb-5">
                <Icon className="w-7 h-7" />
              </div>

              <h3 className="font-bold text-lg mb-3">
                {t}
              </h3>

              <p className="text-gray-500 text-sm">
                {d}
              </p>
            </div>

          ))}

        </div>
      </section>

      {/* ================= LOCATIONS ================= */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <h2 className="text-3xl font-bold text-center mb-8">
          Find Us Across Andhra Pradesh
        </h2>

        <div className="flex flex-wrap justify-center gap-4">

          {locations.map((location) => (
            <span
              key={location}
              className="px-5 py-3 rounded-full bg-blue-100 text-primary font-semibold flex items-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              {location}
            </span>
          ))}

        </div>
      </section>

      {/* ================= GOOGLE MAP ================= */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold text-center mb-8">
          Visit Our Main Store — Guntur
        </h2>

        <div className="overflow-hidden rounded-3xl shadow-card-hover">

          <iframe
            src="https://www.google.com/maps?q=Surgical+World+Old+Club+Rd+Kothapeta+Guntur&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            title="Surgical World Guntur"
          />

        </div>

      </section>

      {/* ================= CONTACT ================= */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">

        {[
          {
            t: "📞 Phone",
            d: "+91 98765 43210\n+91 87654 32109",
          },
          {
            t: "📧 Email",
            d: "info@surgicalworld.in",
          },
          {
            t: "🕐 Hours",
            d: "Mon–Sat 9 AM – 8 PM\nSun 10 AM – 5 PM",
          },
        ].map((c) => (

          <div
            key={c.t}
            className="product-card p-8 text-center whitespace-pre-line"
          >
            <p className="font-bold mb-3">
              {c.t}
            </p>

            <p className="text-gray-500 text-sm">
              {c.d}
            </p>
          </div>

        ))}

      </section>

    </div>
  );
}