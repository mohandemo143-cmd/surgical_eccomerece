"use client";

import Link from "next/link";
import { Award, BadgeCheck, Hospital, Phone, Quote, Star, Stethoscope, Truck } from "lucide-react";
import { categories, products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import { Button } from "@/components/ui/Button";

const testimonials = [
  {
    name: "Dr. Ravi Kumar",
    role: "Cardiologist, Guntur",
    text: "Surgical World has been our hospital's go-to supplier for 8 years. Genuine products, fast delivery, excellent service.",
    initials: "RK",
  },
  {
    name: "Nurse Priya Reddy",
    role: "Apollo Hospital, Vijayawada",
    text: "Best quality gloves and surgical instruments at the best prices. Highly recommend!",
    initials: "PR",
  },
  {
    name: "Suresh Naidu",
    role: "Patient, Eluru",
    text: "Got my wheelchair delivered within 4 hours. Outstanding service, will order again.",
    initials: "SN",
  },
  
];

const brandsRow = ["Omron", "3M", "Romsons", "Surgicare", "Acucheck", "Bard", "HLL Lifecare", "Poly Medicure"];

const whyUs = [
  { Icon: Hospital, title: "Trusted by Doctors", text: "Recommended by 500+ medical professionals" },
  { Icon: Award, title: "25+ Years Experience", text: "Serving since 1999 across AP & Telangana" },
  { Icon: BadgeCheck, title: "100% Genuine Products", text: "All products certified and quality-checked" },
  { Icon: Truck, title: "Fast Delivery", text: "Same-day dispatch on orders before 2 PM" },
];

export default function Home() {
  const bestsellers = products.slice(0, 8);

  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-background">
        {/* Subtle grid texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Blurred accent blobs */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-10"
          style={{ background: "hsl(var(--primary))", filter: "blur(100px)" }}
        />
        <div
          className="pointer-events-none absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10"
          style={{ background: "hsl(var(--accent))", filter: "blur(90px)" }}
        />

        <div className="container mx-auto grid lg:grid-cols-5 gap-10 py-14 lg:py-24 items-center px-4 relative z-10">
          {/* LEFT COPY */}
          <div className="lg:col-span-3 space-y-7">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase"
              style={{
                background: "hsl(var(--primary) / 0.1)",
                color: "hsl(var(--primary))",
                border: "1px solid hsl(var(--primary) / 0.2)",
              }}
            >
              🏥 India's Trusted Medical Store
            </span>

            <h1
              className="text-4xl md:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight leading-[1.06]"
              style={{ letterSpacing: "-0.02em" }}
            >
              Serving Healthcare with{" "}
              <span
                className="relative inline-block"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Trusted Quality
              </span>{" "}
              Products
            </h1>

            <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
              Over 25 years of excellence supplying surgical & medical equipment to hospitals, clinics, and homes across Andhra Pradesh.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 text-xs">
              {["✔ ISO Certified", "✔ 10,000+ Customers", "✔ 25 Yr Warranty Support"].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-full font-semibold"
                  style={{
                    background: "hsl(var(--primary) / 0.06)",
                    border: "1px solid hsl(var(--primary) / 0.15)",
                    color: "hsl(var(--foreground))",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* CTA buttons */}
           <div className="flex flex-wrap gap-3">
  
  <Link href="/shop">
    <Button
      size="lg"
      className="shadow-md transition-transform hover:-translate-y-0.5 active:translate-y-0"
      style={{ background: "hsl(var(--primary))", color: "#fff" }}
    >
      Shop Now →
    </Button>
  </Link>

  <a href="tel:+919876543210">
    <Button
      size="lg"
      variant="outline"
      className="transition-transform hover:-translate-y-0.5 active:translate-y-0"
      style={{
        borderColor: "hsl(var(--accent))",
        color: "hsl(var(--accent))",
      }}
    >
      <span className="flex items-center gap-2">
        <Phone className="w-4 h-4" />
        Call Now
      </span>
    </Button>
  </a>

</div>

            {/* Rating */}
            <div className="flex items-center gap-2 text-sm pt-1">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="font-bold">4.9/5</span>
              <span className="text-muted-foreground">by 2,400+ customers</span>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="lg:col-span-2 relative flex justify-center lg:justify-end">
            <div
              className="relative w-full max-w-xs sm:max-w-sm aspect-square rounded-[2.5rem] flex items-center justify-center overflow-hidden"
              style={{
                background: "linear-gradient(145deg, hsl(var(--primary) / 0.08), hsl(var(--accent) / 0.08))",
                border: "1px solid hsl(var(--primary) / 0.12)",
                boxShadow: "0 24px 64px -16px hsl(var(--primary) / 0.2)",
              }}
            >
              {/* Decorative ring */}
              <div
                className="absolute inset-6 rounded-full"
                style={{ border: "1px dashed hsl(var(--primary) / 0.2)" }}
              />
              <Stethoscope
                className="w-40 h-40 relative z-10"
                style={{ color: "hsl(var(--primary) / 0.75)" }}
                strokeWidth={1.2}
              />

              {/* Floating badge – bottom-left */}
              <div
                className="absolute -bottom-4 -left-4 rounded-2xl px-4 py-3 flex items-center gap-3"
                style={{
                  background: "hsl(var(--background))",
                  boxShadow: "0 8px 24px -4px hsl(217 30% 20% / 0.15)",
                  border: "1px solid hsl(var(--border))",
                }}
              >
                <Award className="w-8 h-8" style={{ color: "#f59e0b" }} />
                <div>
                  <p className="text-[11px] text-muted-foreground">25 Years Anniversary</p>
                  <p className="font-extrabold text-sm">Est. 1999</p>
                </div>
              </div>

              {/* Floating badge – top-right */}
              <div
                className="absolute -top-3 -right-3 rounded-2xl px-4 py-3 flex items-center gap-2"
                style={{
                  background: "hsl(var(--accent))",
                  color: "#fff",
                  boxShadow: "0 8px 20px -4px hsl(var(--accent) / 0.4)",
                }}
              >
                <Truck className="w-5 h-5" />
                <p className="font-bold text-sm">Free Delivery</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <div
        className="border-y"
        style={{
          background: "hsl(var(--primary))",
          borderColor: "hsl(var(--primary) / 0.8)",
        }}
      >
        <div className="container mx-auto px-4 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "25+", label: "Years of Trust" },
            { value: "10K+", label: "Happy Customers" },
            { value: "500+", label: "Brands Stocked" },
            { value: "4hr", label: "Avg. Delivery" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center text-white">
              <p className="text-2xl font-extrabold tracking-tight">{value}</p>
              <p className="text-xs font-medium opacity-75 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CATEGORY CAROUSEL ── */}
   <section className="container mx-auto py-14 px-4">
  <div className="flex items-end justify-between mb-6">
    <div>
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
        Shop by Category
      </h2>

      <p className="text-muted-foreground mt-1 text-sm">
        Find exactly what you need
      </p>
    </div>

    <Link
      href="/shop"
      className="text-sm font-semibold hidden md:inline-flex items-center gap-1"
      style={{ color: "hsl(var(--primary))" }}
    >
      View all →
    </Link>
  </div>

  {/* Wrapper prevents hover overlap */}
  <div className="overflow-hidden rounded-3xl">
    <div
      className="scroll-container flex gap-3 overflow-x-auto -mx-4 px-4 py-3"
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/shop?category=${c.slug}`}
          className="shrink-0 w-28 sm:w-32 rounded-2xl p-4 flex flex-col items-center gap-2.5 transition-all duration-200 group"
          style={{
            background: "hsl(var(--primary) / 0.04)",
            border: "1px solid hsl(var(--border))",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor =
              "hsl(var(--primary) / 0.5)";
            e.currentTarget.style.background =
              "hsl(var(--primary) / 0.08)";
            e.currentTarget.style.transform = "scale(1.03)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor =
              "hsl(var(--border))";
            e.currentTarget.style.background =
              "hsl(var(--primary) / 0.04)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <span className="text-3xl transition-transform group-hover:scale-110">
            {c.icon}
          </span>

          <span className="text-xs font-semibold text-center leading-tight">
            {c.name}
          </span>
        </Link>
      ))}
    </div>
  </div>
</section>

      {/* ── BESTSELLERS ── */}
      <section
        className="py-14"
        style={{ background: "hsl(var(--primary) / 0.025)" }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
              style={{
                background: "hsl(var(--accent) / 0.1)",
                color: "hsl(var(--accent))",
              }}
            >
              🔥 Most Popular
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Bestselling Products</h2>
            <p className="text-muted-foreground mt-2 text-sm">Trusted by doctors and patients across India</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {bestsellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

         <div className="flex justify-center mt-10">
  <Link href="/shop">
    <Button
      variant="outline"
      size="lg"
      className="transition-transform hover:-translate-y-0.5"
      style={{
        borderColor: "hsl(var(--primary))",
        color: "hsl(var(--primary))",
      }}
    >
      View All Products →
    </Button>
  </Link>
</div>
        </div>
      </section>

      {/* ── FREE DELIVERY PROGRESS BAR ── */}
      <section className="container mx-auto py-10 px-4">
        <div
          className="rounded-2xl p-6 text-center max-w-2xl mx-auto"
          style={{
            background: "hsl(var(--primary) / 0.05)",
            border: "1px solid hsl(var(--primary) / 0.15)",
          }}
        >
          <p className="font-semibold mb-4">
            🚚 You're{" "}
            <span style={{ color: "hsl(var(--accent))", fontWeight: 800 }}>₹320 away</span>{" "}
            from FREE delivery!
          </p>
          <div
            className="h-3 rounded-full overflow-hidden"
            style={{ background: "hsl(var(--primary) / 0.12)" }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: "68%",
                background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)))",
              }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Current cart: ₹679 &bull; Free delivery at ₹999
          </p>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="container mx-auto py-14 px-4">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center tracking-tight mb-10">
          Why 10,000+ Customers Trust Surgical World
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {whyUs.map(({ Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl p-6 text-center group transition-all"
              style={{
                background: "hsl(var(--background))",
                border: "1px solid hsl(var(--border))",
                boxShadow: "0 2px 8px -2px hsl(217 30% 30% / 0.06)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 12px 28px -8px hsl(var(--primary) / 0.18)";
                e.currentTarget.style.borderColor = "hsl(var(--primary) / 0.3)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 2px 8px -2px hsl(217 30% 30% / 0.06)";
                e.currentTarget.style.borderColor = "hsl(var(--border))";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div
                className="w-14 h-14 rounded-2xl grid place-items-center mx-auto mb-4 transition-transform group-hover:scale-110"
                style={{
                  background: "hsl(var(--primary) / 0.08)",
                  color: "hsl(var(--primary))",
                }}
              >
                <Icon className="w-7 h-7" />
              </div>
              <h3 className="font-bold mb-1.5 text-sm">{title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        className="py-16"
        style={{
          background: "linear-gradient(160deg, hsl(var(--primary)) 0%, hsl(222 60% 22%) 100%)",
        }}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
              style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
            >
              ⭐ Verified Reviews
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              What Healthcare Professionals Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl p-6 flex flex-col gap-4 transition-transform hover:-translate-y-1"
                style={{
                  background: "hsl(var(--background))",
                  boxShadow: "0 8px 32px -8px rgba(0,0,0,0.25)",
                }}
              >
                <Quote className="w-7 h-7 opacity-20" style={{ color: "hsl(var(--primary))" }} />
                <p className="text-sm leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "hsl(var(--border))" }}>
                  <div
                    className="w-11 h-11 rounded-full grid place-items-center font-bold text-sm shrink-0"
                    style={{
                      background: "hsl(var(--primary))",
                      color: "#fff",
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                    <div className="flex mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRANDS MARQUEE ── */}
      <section
        className="py-10 overflow-hidden"
        style={{ background: "hsl(var(--primary) / 0.04)", borderTop: "1px solid hsl(var(--border))", borderBottom: "1px solid hsl(var(--border))" }}
      >
        <div className="container mx-auto px-4">
          <p className="text-center text-xs text-muted-foreground font-bold mb-6 uppercase tracking-widest">
            Brands We Carry
          </p>
          <div className="overflow-hidden">
            <div className="flex gap-12 animate-marquee w-max">
              {[...brandsRow, ...brandsRow].map((b, i) => (
                <span
                  key={i}
                  className="text-xl font-extrabold whitespace-nowrap transition-colors"
                  style={{ color: "hsl(var(--foreground) / 0.3)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "hsl(var(--primary))")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "hsl(var(--foreground) / 0.3)")}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section
        className="py-20"
        style={{
          background: "hsl(var(--primary))",
        }}
      >
        <div className="container mx-auto text-center max-w-xl px-4">
          {/* Decorative ring */}
          <div
            className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center text-2xl"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            🎁
          </div>
          <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">
            Get 10% OFF Your First Order
          </h2>
          <p className="mb-7 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
            Subscribe for exclusive deals on medical equipment
          </p>

          <div
            className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto p-1.5 rounded-xl"
            style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)" }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-2.5 rounded-lg text-sm outline-none"
              style={{
                background: "hsl(var(--background))",
                color: "hsl(var(--foreground))",
              }}
            />
            <Button
              className="font-bold px-5"
              style={{
                background: "hsl(var(--accent))",
                color: "#fff",
                boxShadow: "0 4px 14px -4px hsl(var(--accent) / 0.5)",
              }}
            >
              Claim Discount
            </Button>
          </div>

          <p className="text-[11px] mt-4" style={{ color: "rgba(255,255,255,0.6)" }}>
            🔒 No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
}