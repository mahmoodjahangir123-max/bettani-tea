"use client";

import React, { useRef, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { motion } from "framer-motion";
import { Coffee, Package, Sparkles } from "lucide-react";

const allProducts = [
  {
    id: 1,
    name: "Bettani 1KG Zipper Pack",
    description:
      "Our flagship product — premium Kenyan black tea in a resealable zipper pack. Rich, bold, and aromatic, designed for the true tea connoisseur.",
    price: "Rs. 1,200",
    weight: "1000g",
    image: "/images/new-pack.png",
    gradient: "from-tea-amber/20 via-white to-tea-cream/60",
    badge: "Flagship",
  },
  {
    id: 2,
    name: "Bettani Royal Chai Blend",
    description:
      "A refined selection of handpicked Kenyan leaves. Smooth, full-bodied flavor for the everyday tea lover.",
    price: "Rs. 1,200",
    weight: "1000g",
    image: "/images/product-01.jpg",
    gradient: "from-tea-green/20 via-white to-tea-sand/40",
    badge: "Blend 01",
  },
  {
    id: 3,
    name: "Bettani Premium 500g",
    description:
      "Specially calibrated Kenyan leaf granulation producing brisk, golden-red liquor.",
    price: "Rs. 650",
    weight: "500g",
    image: "/images/product-02.jpg",
    gradient: "from-tea-brown/20 via-white to-tea-clay/30",
    badge: "Blend 02",
  },
  {
    id: 4,
    name: "Bettani Classic 250g",
    description:
      "Bold Kenyan character in a perfectly portioned pack. Ideal for trying the Bettani experience.",
    price: "Rs. 350",
    weight: "250g",
    image: "/images/product-03.jpg",
    gradient: "from-tea-sand/30 via-white to-tea-cream/60",
    badge: "Blend 03",
  },
  {
    id: 5,
    name: "Bettani Heritage 190g",
    description:
      "Distinct cup character with sweet undertones and deep amber liquor.",
    price: "Rs. 280",
    weight: "190g",
    image: "/images/product-04.jpg",
    gradient: "from-accent/15 via-white to-tea-sand/20",
    badge: "Blend 04",
  },
  {
    id: 6,
    name: "Bettani Pocket 95g",
    description:
      "Trial pouch offering authentic Bettani cupping quality at an accessible price point.",
    price: "Rs. 150",
    weight: "95g",
    image: "/images/product-05.jpg",
    gradient: "from-tea-olive/15 via-white to-tea-green/20",
    badge: "Blend 05",
  },
];

const ProductCard = ({
  product,
  index,
}: {
  product: (typeof allProducts)[0];
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(800px) rotateX(0deg) rotateY(0deg)"
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    setTransform(
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    );
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
  };

  return (
    <Reveal delay={index * 0.1}>
      <div
        ref={cardRef}
        className="group bg-card rounded-organic overflow-hidden shadow-soft hover:shadow-elevated transition-shadow duration-300 cursor-pointer"
        style={{ transform, transition: "transform 0.15s ease-out" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Image Area */}
        <div
          className={`aspect-square bg-gradient-to-br ${product.gradient} flex flex-col items-center justify-center relative overflow-hidden p-6`}
        >
          {product.badge && (
            <span className="absolute top-4 left-4 px-3 py-1 bg-accent text-white text-xs font-sans font-semibold rounded-full shadow-sm z-10">
              {product.badge}
            </span>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
        </div>

        {/* Content */}
        <div className="p-6 space-y-3">
          <h3 className="font-serif text-xl font-bold text-primary">
            {product.name}
          </h3>
          <p className="text-muted-foreground font-sans text-sm leading-relaxed line-clamp-2">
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

export default function ProductsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-tea-cream/60 via-background to-tea-sand/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <span className="text-accent text-xs font-sans font-semibold uppercase tracking-[0.2em]">
              Our Collection
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-primary">
              The <span className="text-tea-green">Bettani</span> Range
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl mx-auto text-muted-foreground font-sans text-xl leading-relaxed">
              From our flagship 1KG Zipper Pack to curated gift collections —
              discover the perfect blend for every occasion.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Feature */}
      <section className="py-24 lg:py-32 bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="aspect-square rounded-organic bg-gradient-to-br from-accent/20 via-tea-cream/15 to-tea-brown/20 flex flex-col items-center justify-center border border-white/10 p-8 shadow-elevated">
                <img
                  src="/images/new-pack.png"
                  alt="Bettani 1KG Zipper Pack Cutout"
                  className="h-80 w-auto object-contain drop-shadow-2xl"
                />
              </div>
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.1}>
                <span className="text-accent text-xs font-sans font-semibold uppercase tracking-[0.2em]">
                  Flagship Product
                </span>
              </Reveal>
              <Reveal delay={0.2}>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
                  Bettani 1KG
                  <br />
                  <span className="text-tea-amber">Zipper Pack</span>
                </h2>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="text-white/60 font-sans text-lg leading-relaxed">
                  Our signature product and the heart of the Bettani collection.
                  Each pack contains hand-selected Kenyan black tea leaves,
                  processed at our Hattar Haripur facility using time-honored
                  methods that preserve the full depth of flavor.
                </p>
              </Reveal>
              <Reveal delay={0.4}>
                <ul className="space-y-3 text-white/50 font-sans text-sm">
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    100% handpicked Kenyan black tea
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Resealable zipper for lasting freshness
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Processed at Hattar Haripur plant
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    CEO-approved quality in every batch
                  </li>
                </ul>
              </Reveal>
              <Reveal delay={0.5}>
                <div className="flex items-center gap-6 pt-4">
                  <span className="font-serif text-4xl font-bold text-accent">
                    Rs. 1,200
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-accent text-white text-sm font-sans font-semibold rounded-full hover:bg-accent/90 transition-colors cursor-pointer"
                  >
                    Order Now
                  </motion.button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
