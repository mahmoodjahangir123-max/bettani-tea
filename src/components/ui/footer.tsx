"use client";

import React from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Contact", href: "/contact" },
  ],
  products: [
    { label: "Bettani 1KG Zipper", href: "/products" },
    { label: "Premium Blend", href: "/products" },
    { label: "Green Tea", href: "/products" },
    { label: "Classic Black", href: "/products" },
  ],
};

export const Footer = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <footer ref={ref} className="bg-primary text-white relative overflow-hidden">
      {/* Large Watermark */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.03, scale: 1 } : {}}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <span className="font-serif text-[12vw] font-bold tracking-widest whitespace-nowrap">
          BETTANI TEA
        </span>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold tracking-wider">
              BETTANI <span className="text-accent">TEA</span>
            </h3>
            <p className="text-white/60 font-sans text-sm leading-relaxed">
              Rooted in the heritage of the Bettani tribe from the Northern
              regions of Pakistan. Handpicked Kenyan leaves, perfectly preserved
              for an authentic taste experience.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-accent">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors duration-200 text-sm font-sans"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-accent">
              Our Products
            </h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors duration-200 text-sm font-sans"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-accent">
              Contact Us
            </h4>
            <div className="space-y-3 text-white/60 text-sm font-sans">
              <p>Madina Tower, Bandi More</p>
              <p>Industrial Estate Hattar Haripur</p>
              <p>KPK, Pakistan</p>
              <p className="pt-2">
                <a href="mailto:info@bettanitea.com" className="hover:text-white transition-colors">
                  info@bettanitea.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs font-sans">
            © {new Date().getFullYear()} Bettani Tea. All rights reserved.
          </p>
          <p className="text-white/40 text-xs font-sans">
            Pure Taste, Perfectly Preserved
          </p>
        </div>
      </div>
    </footer>
  );
};
