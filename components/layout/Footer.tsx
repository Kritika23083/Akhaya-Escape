"use client";

import Link from "next/link";
import { Globe, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-neutral text-white pt-20 pb-10 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="font-serif text-3xl font-medium tracking-tight mb-6 block text-white">
              Akhaya <span className="italic text-tertiary">Escapes</span>
            </Link>
            <p className="text-white/70 text-balance max-w-sm mb-8 leading-relaxed">
              Beautiful stays. Verified for real life. A curated marketplace for premium homestays, villas, and retreats across India.
            </p>
            <div className="flex items-center gap-4 text-white/80">
              <a href="#" className="hover:text-tertiary transition-colors p-2 rounded-full border border-white/20 hover:border-tertiary">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-tertiary transition-colors p-2 rounded-full border border-white/20 hover:border-tertiary">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-tertiary transition-colors p-2 rounded-full border border-white/20 hover:border-tertiary">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6 text-tertiary">Discover</h4>
            <ul className="flex flex-col gap-4">
              {[
                { name: "Explore", href: "/explore" },
                { name: "Destinations", href: "/explore" },
                { name: "Experiences", href: "/explore" },
                { name: "Hosts", href: "/hosts" },
                { name: "About", href: "/about" }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/70 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-tertiary">Support</h4>
            <ul className="flex flex-col gap-4">
              {[
                { name: "Contact", href: "/contact" },
                { name: "Trust & Safety", href: "/trust-safety" },
                { name: "Cancellation Policy", href: "/cancellation-policy" },
                { name: "Terms", href: "/terms" },
                { name: "Privacy", href: "/privacy" }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/70 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-tertiary">Get in Touch</h4>
            <ul className="flex flex-col gap-4 text-white/70">
              <li>concierge@akhaya.com</li>
              <li>+91 98765 43210</li>
              <li className="mt-4 text-balance">
                123 Ethereal Lane, Vasant Vihar, New Delhi, India 110057
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} Akhaya Escapes. All rights reserved.</p>
          <p>Designed with intentionality.</p>
        </div>
      </div>
    </footer>
  );
}
