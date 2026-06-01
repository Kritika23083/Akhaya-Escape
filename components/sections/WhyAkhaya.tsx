"use client";

import { motion } from "framer-motion";
import { Shield, Sparkles, PhoneCall, HeartHandshake } from "lucide-react";
import Image from "next/image";

export function WhyAkhaya() {
  return (
    <section className="py-24 relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-neutral tracking-tight mb-6">
              Why Akhaya is Different
            </h2>
            <p className="text-neutral/70 text-lg mb-10 text-balance leading-relaxed">
              We don't just list homes; we curate atmospheres. Every property on our platform goes through a rigorous aesthetic and quality check.
            </p>

            <div className="flex flex-col gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-tertiary/40 flex items-center justify-center text-primary">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-neutral mb-2">Manually Verified</h4>
                  <p className="text-neutral/70 text-balance">Not every property gets listed. We visit and verify every stay to ensure it meets our aesthetic and cleanliness standards.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-tertiary/40 flex items-center justify-center text-primary">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-neutral mb-2">Mood-First Discovery</h4>
                  <p className="text-neutral/70 text-balance">Discovery is mood-first, not boring filter-first. Find stays based on the vibe you want for your getaway.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-tertiary/40 flex items-center justify-center text-primary">
                  <PhoneCall className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-neutral mb-2">Real Support</h4>
                  <p className="text-neutral/70 text-balance">Real human support before, during, and after your trip. No bots, just dedicated travel concierges.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-tertiary/40 flex items-center justify-center text-primary">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-neutral mb-2">Curated Add-ons</h4>
                  <p className="text-neutral/70 text-balance">Elevate your stay with cabs, curated meals, birthday decorations, and local experiences.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full rounded-[2.5rem] overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2675&auto=format&fit=crop"
              alt="Beautiful interior"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 border-[12px] border-white/20 rounded-[2.5rem] pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
