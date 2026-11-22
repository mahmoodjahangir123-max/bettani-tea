"use client";

import React from "react";
import { Reveal } from "@/components/ui/reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { User, Award, CheckCircle2 } from "lucide-react";

const timeline = [
  {
    year: "1990s",
    title: "The Beginning",
    description:
      "Muhammad Asghar Khan begins his journey in the tea trade, driven by a passion for quality and an eye for the finest black tea.",
  },
  {
    year: "2000s",
    title: "Kenyan Connection",
    description:
      "Establishes direct sourcing partnerships with premium Kenyan tea estates, ensuring only the best leaves are handpicked for Bettani Tea.",
  },
  {
    year: "2010s",
    title: "The Hattar Facility",
    description:
      "Opens the state-of-the-art manufacturing plant at Industrial Estate Hattar, Haripur — bringing world-class tea processing to KPK.",
  },
  {
    year: "2020s",
    title: "A Household Name",
    description:
      "Bettani Tea becomes a symbol of quality and authenticity, reaching tea lovers across Pakistan with its signature bold flavor.",
  },
];

const values = [
  {
    title: "Quality First",
    description:
      "Every batch is personally tested and approved by our CEO with over 30 years of expertise in tea tasting.",
  },
  {
    title: "Workforce Dedication",
    description:
      "We invest in our people — from the estates in Kenya to the packaging lines in Hattar, every team member matters.",
  },
  {
    title: "Authenticity",
    description:
      "Our name carries the legacy of the Bettani tribe — and our tea carries the promise of purity in every leaf.",
  },
];

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-br from-tea-cream/60 via-background to-tea-sand/20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-accent text-xs font-sans font-semibold uppercase tracking-[0.2em]">
                Our Story
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight">
                A Legacy of
                <br />
                <span className="text-tea-green">30+ Years</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 text-muted-foreground font-sans text-xl leading-relaxed">
                Under the visionary leadership of CEO Muhammad Asghar Khan,
                Bettani Tea has grown from a humble beginning into a symbol of
                premium quality — a 30-year journey fueled by passion,
                expertise, and an uncompromising standard for black tea.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal direction="left">
              <div className="relative">
                <div className="aspect-[4/5] rounded-organic bg-gradient-to-br from-primary/10 via-tea-sand/20 to-accent/15 flex flex-col items-center justify-end border border-tea-sand/40 shadow-elevated overflow-hidden relative">
                  <img
                    src="/images/ceo.png"
                    alt="Muhammad Asghar Khan - CEO Bettani Tea"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-primary/95 via-primary/80 to-transparent text-white">
                    <h3 className="font-serif text-3xl font-bold">Muhammad Asghar Khan</h3>
                    <p className="text-accent font-sans text-xs uppercase tracking-widest font-semibold mt-1">Founder & CEO, Bettani Tea</p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-accent text-white p-6 rounded-organic">
                  <p className="font-serif text-3xl font-bold">30+</p>
                  <p className="font-sans text-xs uppercase tracking-wider mt-1">
                    Years of Expertise
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.1}>
                <span className="text-accent text-xs font-sans font-semibold uppercase tracking-[0.2em]">
                  Meet Our Founder
                </span>
              </Reveal>
              <Reveal delay={0.2}>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary">
                  Muhammad Asghar Khan
                </h2>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="text-muted-foreground font-sans text-lg leading-relaxed">
                  With more than three decades in the tea industry, Muhammad
                  Asghar Khan has developed an unparalleled expertise in testing
                  and selecting the finest black tea. His journey from the
                  northern mountains of Pakistan to establishing one of the
                  region&apos;s most trusted tea brands is a testament to vision,
                  hard work, and dedication to quality.
                </p>
              </Reveal>
              <Reveal delay={0.4}>
                <p className="text-muted-foreground font-sans leading-relaxed">
                  His commitment extends beyond the product — he has built a
                  culture where every worker in the Hattar Haripur facility is
                  valued, trained, and empowered to uphold the Bettani standard
                  of excellence.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32 bg-tea-cream/30">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <Reveal>
              <span className="text-accent text-xs font-sans font-semibold uppercase tracking-[0.2em]">
                Our Journey
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl font-bold text-primary">
                From Kenya to <span className="text-tea-green">Your Cup</span>
              </h2>
            </Reveal>
          </div>

          <div ref={containerRef} className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.15}>
                <div
                  className={`relative flex flex-col md:flex-row items-start mb-16 last:mb-0 ${
                    i % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-1/2 border-4 border-background z-10" />

                  {/* Content */}
                  <div
                    className={`ml-16 md:ml-0 md:w-1/2 ${
                      i % 2 === 0
                        ? "md:pl-12 md:text-left"
                        : "md:pr-12 md:text-right"
                    }`}
                  >
                    <span className="font-serif text-3xl font-bold text-accent">
                      {item.year}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-bold text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground font-sans text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <Reveal>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary">
                Our <span className="text-accent">Values</span>
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.15}>
                <div className="bg-card rounded-organic p-8 shadow-soft border border-border/50 h-full">
                  <h3 className="font-serif text-2xl font-bold text-primary">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-muted-foreground font-sans leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
