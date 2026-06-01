"use client";

import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, X, User } from "lucide-react";
import Link from "next/link";
import { PremiumButton } from "../ui/PremiumButton";

const navLinks = [
  { name: "Explore", href: "/explore" },
  { name: "Concierge", href: "/concierge" },
  { name: "Hosts", href: "/hosts" },
  { name: "About", href: "/about" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-500 bg-white border-b border-black/5 py-4`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-semibold tracking-tight text-primary">
          Akhaya<span className="text-foreground">Escapes</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-neutral/80 hover:text-primary transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <Link href="/contact" className="text-sm font-medium text-neutral hover:text-primary transition-colors">
            Contact
          </Link>
          <Link href="/booking-request" className="bg-primary text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-primary/90 transition-colors">
            Request Booking
          </Link>
        </div>

        <button
          className="lg:hidden p-2 text-neutral"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full bg-background border-b border-neutral/10 py-6 px-6 flex flex-col gap-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-neutral hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 mt-2 border-t border-neutral/10 flex flex-col gap-4">
            <Link href="/contact" className="flex items-center gap-2 text-lg font-medium text-neutral">
              <User className="w-5 h-5" />
              <span>Contact Us</span>
            </Link>
            <Link href="/booking-request" className="w-full">
              <PremiumButton className="w-full">Request Booking</PremiumButton>
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
