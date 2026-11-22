"use client";

import React, { useRef, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { motion } from "framer-motion";
import { Coffee, Sparkles } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Bettani 1KG Zipper Pack",
    description: "Our flagship premium black tea — rich, bold, and aromatic.",
    price: "Rs. 1,200",
    gradient: "from-tea-amber/20 via-tea-cream to-tea-brown/10",
  },
  {
    id: 2,
    name: "Premium Blend 500g",
    description: "A refined selection for the everyday connoisseur.",
    price: "Rs. 650",
    gradient: "from-tea-green/20 via-tea-cream to-tea-olive/10",
  },
  {
    id: 3,
    name: "Classic Black 250g",
    description: "Bold Kenyan character in a perfectly portioned pack.",
    price: "Rs. 350",
    gradient: "from-tea-brown/20 via-tea-sand to-tea-terracotta/10",
  },
];

const ProductCard = ({ product, index }: { product: typeof products[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(800px) rotateX(0deg) rotateY(0deg)");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTransform(`perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform("perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  return (
    <Reveal delay={index * 0.15}>
      <div
        ref={cardRef}
        className="group bg-card rounded-organic overflow-hidden shadow-soft hover:shadow-elevated transition-shadow duration-300 cursor-pointer"
        style={{ transform, transition: "transform 0.15s ease-out" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Product Visual Well */}
        <div className={`aspect-square bg-gradient-to-br ${product.gradient} flex flex-col items-center justify-center relative overflow-hidden p-6`}>
          <div className="w-20 h-20 rounded-full bg-white/70 backdrop-blur-sm border border-tea-sand/30 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform duration-300">
            <Coffee className="w-10 h-10 text-tea-amber" />
          </div>
          <span className="mt-3 text-xs uppercase tracking-widest font-sans font-semibold text-secondary/70">
            Kenyan Black Leaf
          </span>
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
        </div>

        {/* Content */}
        <div className="p-6 space-y-3">
          <h3 className="font-serif text-xl font-bold text-primary">
            {product.name}
          </h3>
          <p className="text-muted-foreground font-sans text-sm leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center justify-between pt-2">
            <span className="font-serif text-2xl font-bold text-accent">
              {product.price}
            </span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2 bg-primary text-white text-xs font-sans font-semibold rounded-full hover:bg-primary/90 transition-colors duration-200 tracking-wide cursor-pointer"
            >
              Add to Cart
            </motion.button>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export const FeaturedProducts = () => {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <span className="text-accent text-xs font-sans font-semibold uppercase tracking-[0.2em]">
              Our Collection
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold text-primary">
              Handpicked <span className="text-tea-green">Excellence</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-muted-foreground font-sans text-lg">
              From the highlands of Kenya to your cup — discover our range of
              premium black teas, each with its own character and depth.
            </p>
          </Reveal>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};
