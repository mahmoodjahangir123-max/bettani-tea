"use client";

import React from "react";
import { Reveal } from "@/components/ui/reveal";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-tea-cream/60 via-background to-tea-sand/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <span className="text-accent text-xs font-sans font-semibold uppercase tracking-[0.2em]">
              Get in Touch
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-primary">
              Contact <span className="text-tea-green">Us</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl mx-auto text-muted-foreground font-sans text-xl leading-relaxed">
              We&apos;d love to hear from you. Whether it&apos;s a business inquiry, a
              partnership opportunity, or just to say hello — reach out.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-10">
              <Reveal direction="left">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
                  Visit Our <span className="text-accent">Office</span>
                </h2>
              </Reveal>

              <div className="space-y-8">
                <Reveal direction="left" delay={0.1}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-tea-cream flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-primary">
                        Address
                      </h3>
                      <p className="mt-1 text-muted-foreground font-sans text-sm leading-relaxed">
                        Madina Tower, Bandi More
                        <br />
                        Industrial Estate Hattar Haripur
                        <br />
                        KPK, Pakistan
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal direction="left" delay={0.2}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-tea-cream flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-primary">
                        Phone
                      </h3>
                      <p className="mt-1 text-muted-foreground font-sans text-sm">
                        +92 XXX XXXXXXX
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal direction="left" delay={0.3}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-tea-cream flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-primary">
                        Email
                      </h3>
                      <p className="mt-1 text-muted-foreground font-sans text-sm">
                        info@bettanitea.com
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal direction="left" delay={0.4}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-tea-cream flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-primary">
                        Business Hours
                      </h3>
                      <p className="mt-1 text-muted-foreground font-sans text-sm">
                        Mon – Sat: 9:00 AM – 6:00 PM
                        <br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Map Placeholder */}
              <Reveal direction="left" delay={0.5}>
                <motion.div
                  className="aspect-video rounded-organic bg-tea-cream/50 border border-border/50 flex items-center justify-center overflow-hidden"
                  whileInView={{ scale: [0.95, 1] }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true }}
                >
                  <div className="text-center p-8">
                    <MapPin className="w-8 h-8 text-accent mx-auto" />
                    <p className="mt-3 text-muted-foreground font-sans text-sm">
                      Google Maps Integration
                    </p>
                    <p className="mt-1 text-muted-foreground/60 font-sans text-xs">
                      Hattar Industrial Estate, Haripur, KPK
                    </p>
                  </div>
                </motion.div>
              </Reveal>
            </div>

            {/* Contact Form */}
            <Reveal direction="right">
              <motion.div
                className="bg-card rounded-organic p-8 md:p-10 shadow-soft border border-border/50"
                initial={{ x: 40, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                  Send Us a Message
                </h3>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-sm font-sans font-medium text-primary mb-2"
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        placeholder="Muhammad"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-primary font-sans text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-sm font-sans font-medium text-primary mb-2"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        placeholder="Khan"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-primary font-sans text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-sans font-medium text-primary mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-primary font-sans text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-sans font-medium text-primary mb-2"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="Business Inquiry"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-primary font-sans text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-sans font-medium text-primary mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-primary font-sans text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent transition-all duration-200 resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-8 py-4 bg-accent text-white text-sm font-sans font-semibold rounded-full hover:bg-accent/90 transition-colors duration-200 tracking-wide cursor-pointer shadow-lg shadow-accent/20"
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
