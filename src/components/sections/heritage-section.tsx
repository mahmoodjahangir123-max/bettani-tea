"use client";

import React from "react";
import { Reveal } from "@/components/ui/reveal";
import { Leaf, Award, Mountain, ShieldCheck } from "lucide-react";

export const HeritageSection = () => {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Subtle organic ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: "radial-gradient(circle at 50% 30%, rgba(185, 141, 88, 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Center Editorial Header */}
        <div className="text-center space-y-6">
          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-tea-green/10 border border-tea-green/25 text-tea-green text-xs font-sans font-bold uppercase tracking-[0.25em]">
              <Leaf className="w-3.5 h-3.5" />
              Authentic Roots &bull; Northern Heritage
            </span>
          </Reveal>
          <Reveal delay={0.2}>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-primary leading-tight">
              Honoring the <span className="text-tea-green italic">Bettani Tribe</span>
            </h2>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-secondary/90 font-sans text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto font-light">
              Named after the historic Bettani tribe rooted in Pakistan's mountainous northern terrain, our brand stands for unwavering courage, warm hospitality, and pure artisanal character.
            </p>
          </Reveal>
        </div>

        {/* 3 Core Heritage Pillar Cards (No 2nd image) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <Reveal delay={0.2}>
            <div className="bg-background rounded-organic p-8 border border-tea-sand/50 shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1 group h-full">
              <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                <Mountain className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent">Kenyan Highland Harvest</span>
              <h3 className="font-serif text-2xl font-bold text-primary mt-2">2,200m Great Rift</h3>
              <p className="text-secondary/75 text-sm mt-3 leading-relaxed">
                Exclusively harvested from the high plateaus of Kenya, celebrated worldwide for brisk liquor, vibrant ruby color, and rich natural catechins.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="bg-background rounded-organic p-8 border border-tea-sand/50 shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1 group h-full">
              <div className="w-12 h-12 rounded-2xl bg-tea-green/15 flex items-center justify-center text-tea-green mb-6 group-hover:scale-110 transition-transform">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-tea-green">Artisanal Cupping</span>
              <h3 className="font-serif text-2xl font-bold text-primary mt-2">30+ Years Legacy</h3>
              <p className="text-secondary/75 text-sm mt-3 leading-relaxed">
                Every shipment is sensory-evaluated by CEO Muhammad Asghar Khan and his family, upholding three decades of rigorous black tea cupping mastery.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="bg-background rounded-organic p-8 border border-tea-sand/50 shadow-soft hover:shadow-elevated transition-all hover:-translate-y-1 group h-full">
              <div className="w-12 h-12 rounded-2xl bg-tea-clay/15 flex items-center justify-center text-tea-clay mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-tea-clay">Hattar Haripur Plant</span>
              <h3 className="font-serif text-2xl font-bold text-primary mt-2">Nitrogen Fresh Sealed</h3>
              <p className="text-secondary/75 text-sm mt-3 leading-relaxed">
                Triple-barrier aluminum foil with hermetic seals locks in volatile aroma compounds within minutes of blending at our KPK manufacturing plant.
              </p>
            </div>
          </Reveal>
        </div>

        {/* CEO Quote Banner */}
        <Reveal delay={0.5}>
          <div className="mt-14 p-8 sm:p-10 rounded-organic bg-gradient-to-r from-primary via-[#282422] to-primary text-white border border-accent/30 shadow-elevated relative overflow-hidden">
            <div className="relative z-10 max-w-3xl">
              <p className="font-serif italic text-lg sm:text-xl text-tea-cream/95 leading-relaxed">
                &ldquo;Patience, precision, and genuine respect for our workforce guide every single batch of Bettani Tea. We brew not just black tea, but heritage in every cup.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent flex items-center justify-center text-accent font-bold text-sm">
                  MK
                </div>
                <div>
                  <span className="font-bold text-sm text-white block">Muhammad Asghar Khan</span>
                  <span className="text-xs text-accent">Chief Executive Officer &bull; Master Tea Taster</span>
                </div>
              </div>
            </div>
            {/* Decorative watermark */}
            <div className="absolute -right-8 -bottom-8 opacity-10 pointer-events-none">
              <span className="font-serif text-9xl font-bold text-white">B</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
