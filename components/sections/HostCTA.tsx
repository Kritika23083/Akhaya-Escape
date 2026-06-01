"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function HostCTA() {
  return (
    <section className="py-24 bg-white relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-[2rem] overflow-hidden flex flex-col md:flex-row h-auto md:h-[500px]"
        >
          {/* Left Side: Solid Terracotta */}
          <div className="md:w-1/2 bg-primary p-12 md:p-16 flex flex-col justify-center">
            <h2 className="font-serif text-3xl md:text-4xl text-white font-medium mb-4 leading-tight">
              Have a beautiful stay? List Your Property
            </h2>
            <p className="text-white/80 text-sm leading-relaxed mb-10 max-w-md">
              Join our curated community of hosts and showcase your space to discerning travellers looking for unique vibes.
            </p>
            <div>
              <Link href="/hosts" className="inline-block bg-white text-primary text-sm font-semibold px-8 py-3 rounded-full hover:bg-white/90 transition-colors shadow-sm">
                Start Hosting
              </Link>
            </div>
          </div>
          
          {/* Right Side: Image */}
          <div className="md:w-1/2 relative min-h-[300px] md:min-h-full bg-neutral">
            <Image
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop"
              alt="Luxury Living Room"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
