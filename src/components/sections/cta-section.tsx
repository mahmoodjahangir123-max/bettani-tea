"use client";

import React from "react";
import { Reveal } from "@/components/ui/reveal";
import Link from "next/link";
import { motion } from "framer-motion";

export const CTASection = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-primary overflow-hidden">
      {/* Decorative Shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-accent/5 -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-tea-green/5 translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <Reveal>
          <span className="text-accent text-xs font-sans font-semibold uppercase tracking-[0.2em]">
            The Bettani Promise
          </span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Experience the
            <br />
            <span className="text-tea-amber">Difference</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 text-white/60 font-sans text-lg leading-relaxed">
            Every sip carries the warmth of Pakistani hospitality and the
            boldness of Kenyan character. Join thousands who have made Bettani
            their daily ritual.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-10">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/products"
                className="inline-flex items-center px-10 py-4 text-sm font-sans font-semibold text-white bg-accent hover:bg-accent/90 rounded-full transition-all duration-200 tracking-wide cursor-pointer shadow-lg shadow-accent/20"
              >
                Shop the Collection
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
