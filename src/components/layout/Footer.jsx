"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Plus } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary grid place-items-center">
              <Plus className="w-5 h-5" strokeWidth={3} />
            </div>
            <span className="text-xl font-extrabold">Surgical World</span>
          </Link>

          <p className="text-sm text-white/70 leading-relaxed">
            Leading supplier of surgical & healthcare equipment across Andhra Pradesh since 1999.
          </p>

          <div className="flex gap-3 mt-5">
            {/* Facebook */}
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary grid place-items-center transition-colors"
              aria-label="Facebook"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            {/* Instagram */}
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary grid place-items-center transition-colors"
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* YouTube */}
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary grid place-items-center transition-colors"
              aria-label="YouTube"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.95C18.88 4 12 4 12 4s-6.88 0-8.6.47a2.78 2.78 0 0 0-1.94 1.95C1 8.1 1 12 1 12s0 3.9.46 5.58a2.78 2.78 0 0 0 1.94 1.95c1.72.47 8.6.47 8.6.47s6.88 0 8.6-.47a2.78 2.78 0 0 0 1.94-1.95C23 15.9 23 12 23 12s0-3.9-.46-5.58z" />
                <polygon points="9.75 15.02 15.5 12 9.75 8.98z" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/919876543210?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20products."
              target="_blank" 
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-accent grid place-items-center transition-colors"
              aria-label="WhatsApp"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {[
              ["Home", "/"],
              ["Shop", "/shop"],
              ["Categories", "/shop"],
              ["About", "/about"],
              ["Contact", "/contact"],
              ["Track Order", "/order-success"]
            ].map(([label, href]) => (
              <li key={label}>
                <Link href={href} className="hover:text-primary transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-semibold mb-4">Categories</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {["Nebulizers", "BP Monitors", "Wheelchairs", "Surgical Instruments", "Gloves", "Ortho Care", "Airbeds", "Thermometers"].map((category) => (
              <li key={category}>
                <Link href="/shop" className="hover:text-primary transition-colors">
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <Phone className="w-4 h-4 mt-0.5 text-primary" />
              <span>+91 98765 43210<br />+91 87654 32109</span>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="w-4 h-4 mt-0.5 text-primary" />
              info@surgicalworld.in
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 text-primary" />
              Old Club Rd, Kothapeta, Guntur, AP 522001
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-center gap-3 text-xs text-white/60">
          <span>🔒 SSL Secure</span>
          <span>•</span>
          <span>✅ 100% Genuine Products</span>
          <span>•</span>
          <span>🚚 Fast Delivery</span>
          <span>•</span>
          <span>↩ Easy Returns</span>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/60 border-t border-white/10">
          <p>© 2024 Surgical World. All rights reserved.</p>
          <p>Privacy Policy • Terms • Refund Policy</p>
        </div>
      </div>
    </footer>
  );
}