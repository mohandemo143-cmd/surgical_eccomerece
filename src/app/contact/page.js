"use client";

import { Button } from "@/components/ui/Button";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "General Enquiry",
    message: "",
  });

  const updateField = (key) => (e) => {
    setForm({
      ...form,
      [key]: e.target.value,
    });
  };

  const sendMessage = () => {
    if (!form.name || !form.phone || !form.message) {
      toast.error("Please fill required fields");
      return;
    }

    toast.success("✅ Message sent! We'll respond within 2 hours.");

    setForm({
      name: "",
      phone: "",
      email: "",
      subject: "General Enquiry",
      message: "",
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      {/* ================= HEADER ================= */}
      <div className="text-center mb-14">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Get in Touch
        </h1>

        <p className="text-gray-500 mt-4 text-lg">
          We typically respond within 2 hours during business hours
        </p>
      </div>

      {/* ================= GRID ================= */}
      <div className="grid lg:grid-cols-2 gap-10">

        {/* ================= FORM ================= */}
        <div className="product-card p-8">

          <h2 className="text-2xl font-bold mb-6">
            Send Us a Message
          </h2>

          <div className="space-y-5">

            <div className="grid sm:grid-cols-2 gap-5">

              <Field
                label="Name *"
                value={form.name}
                onChange={updateField("name")}
              />

              <Field
                label="Phone *"
                value={form.phone}
                onChange={updateField("phone")}
              />

            </div>

            <Field
              label="Email"
              value={form.email}
              onChange={updateField("email")}
            />

            {/* Subject */}
            <label className="block">

              <span className="text-sm font-semibold text-gray-600">
                Subject
              </span>

              <select
                value={form.subject}
                onChange={updateField("subject")}
                className="w-full mt-2 bg-gray-100 border rounded-xl px-4 py-3 outline-none focus:border-primary"
              >
                <option>General Enquiry</option>
                <option>Bulk Order</option>
                <option>Hospital Partnership</option>
                <option>Returns & Refunds</option>
              </select>

            </label>

            {/* Message */}
            <label className="block">

              <span className="text-sm font-semibold text-gray-600">
                Message *
              </span>

              <textarea
                rows={5}
                value={form.message}
                onChange={updateField("message")}
                className="w-full mt-2 bg-gray-100 border rounded-xl px-4 py-3 outline-none resize-none focus:border-primary"
              />

            </label>

            {/* Button */}
            <Button
              onClick={sendMessage}
              className="w-full bg-accent hover:bg-green-700 text-white py-6 rounded-xl"
            >
              Send Message
            </Button>

          </div>
        </div>

        {/* ================= CONTACT INFO ================= */}
        <div className="space-y-5">

          {[
            {
              Icon: Phone,
              title: "Call Us",
              desc: "+91 98765 43210 • +91 87654 32109",
            },
            {
              Icon: Mail,
              title: "Email",
              desc: "info@surgicalworld.in",
            },
            {
              Icon: MapPin,
              title: "Visit Us",
              desc: "Old Club Rd, Kothapeta, Guntur, AP 522001",
            },
          ].map(({ Icon, title, desc }) => (

            <div
              key={title}
              className="product-card p-6 flex items-start gap-4"
            >

              <div className="w-12 h-12 rounded-full bg-blue-100 text-primary flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>

              <div>
                <p className="font-bold mb-1">
                  {title}
                </p>

                <p className="text-gray-500 text-sm">
                  {desc}
                </p>
              </div>

            </div>

          ))}

          {/* ================= MAP ================= */}
          <div className="overflow-hidden rounded-3xl shadow-card-hover">

            <iframe
              src="https://www.google.com/maps?q=Surgical+World+Old+Club+Rd+Kothapeta+Guntur&output=embed"
              width="100%"
              height="320"
              style={{ border: 0 }}
              loading="lazy"
              title="Surgical World Map"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

/* ================= FIELD COMPONENT ================= */
function Field({ label, value, onChange }) {
  return (
    <label className="block">

      <span className="text-sm font-semibold text-gray-600">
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