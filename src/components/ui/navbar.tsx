"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isDarkHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft"
          : pathname === "/"
          ? "bg-transparent"
          : "bg-white/80 backdrop-blur-sm border-b border-border/40"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <img
              src="/images/logo.png"
              alt="Bettani Tea Official Logo"
              className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <motion.span
              className={`font-serif text-2xl md:text-3xl font-bold tracking-wider transition-colors duration-200 ${
                isDarkHero ? "text-white" : "text-primary"
              }`}
              whileHover={{ scale: 1.02 }}
            >
              BETTANI <span className="text-accent">TEA</span>
            </motion.span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
              >
                <Link
                  href={link.href}
                  className={`text-sm font-sans font-medium transition-colors duration-200 tracking-wide uppercase ${
                    isDarkHero
                      ? "text-white/80 hover:text-accent"
                      : "text-primary/80 hover:text-accent"
                  } ${pathname === link.href ? "font-bold text-accent" : ""}`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-2.5 text-sm font-sans font-semibold text-white bg-accent rounded-full hover:bg-accent/90 transition-all duration-200 tracking-wide cursor-pointer shadow-sm hover:shadow-md"
            >
              Shop Now
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? (
              <X className={`h-6 w-6 ${isDarkHero ? "text-white" : "text-primary"}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isDarkHero ? "text-white" : "text-primary"}`} />
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-white z-50 pt-24 px-8 md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <motion.button
              className="absolute top-7 right-6 p-2 cursor-pointer"
              onClick={() => setIsOpen(false)}
              whileTap={{ scale: 0.9 }}
              aria-label="Close menu"
            >
              <X className="h-6 w-6 text-primary" />
            </motion.button>

            <div className="flex flex-col space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.1 }}
                  exit={{ opacity: 0, x: 30 }}
                >
                  <Link
                    href={link.href}
                    className="text-2xl font-serif font-semibold text-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-4"
              >
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center w-full px-6 py-4 text-lg font-sans font-semibold text-white bg-accent rounded-full hover:bg-accent/90 transition-colors cursor-pointer"
                  onClick={() => setIsOpen(false)}
                >
                  Shop Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
