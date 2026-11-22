"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export const HeroHome = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://bettani.com.pk/wp/wp-content/uploads/2024/09/VideoHeader.mp4" type="video/mp4" />
      </video>

      {/* Atmospheric Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1C1917]/90 via-[#2D2520]/80 to-[#1C1917]/95" />

      {/* Real Floating Tea Leaves */}
      <motion.img
        src="/images/leaf-1.png"
        alt="Tea Leaf"
        className="absolute top-28 left-8 w-24 md:w-36 opacity-70 pointer-events-none select-none"
        animate={{ y: [0, -16, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src="/images/leaf-2.png"
        alt="Tea Leaf"
        className="absolute bottom-32 right-12 w-28 md:w-44 opacity-60 pointer-events-none select-none"
        animate={{ y: [0, 16, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-tea-amber text-xs font-sans font-medium uppercase tracking-[0.2em]">
            <span className="w-1.5 h-1.5 rounded-full bg-tea-amber" />
            Est. Since 30+ Years
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="mt-8 font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.1] tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        >
          Pure Taste,
          <br />
          <span className="text-tea-amber">Perfectly</span> Preserved
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-6 max-w-2xl mx-auto text-white/60 text-lg md:text-xl font-sans font-light leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          Born from the heritage of the Bettani tribe, our handpicked Kenyan
          leaves are crafted at our Hattar Haripur facility — delivering an
          authentic experience in every cup.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <Link
            href="/products"
            className="inline-flex items-center px-8 py-4 text-sm font-sans font-semibold text-white bg-accent hover:bg-accent/90 rounded-full transition-all duration-200 tracking-wide cursor-pointer shadow-lg shadow-accent/20"
          >
            Explore Our Range
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center px-8 py-4 text-sm font-sans font-semibold text-white border border-white/20 hover:border-white/40 hover:bg-white/5 rounded-full transition-all duration-200 tracking-wide cursor-pointer"
          >
            Our Story
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 cursor-pointer"
        >
          <span className="text-white/40 text-xs font-sans tracking-widest uppercase">
            Scroll
          </span>
          <ChevronDown className="w-5 h-5 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
};
