"use client";

import { destinations } from "@/data/destinations";
import { DestinationCard } from "../ui/DestinationCard";
import { motion } from "framer-motion";

export function DestinationGrid() {
  const displayDestinations = destinations.slice(0, 4);

  return (
    <section className="py-24 bg-[#1A1A1A] relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12">
          <h4 className="text-white font-serif text-2xl md:text-3xl font-medium mb-3">Explore Destinations</h4>
          <p className="text-neutral-400 text-sm max-w-xl">
            Journey through the most soulful corners of India, where culture meets comfort.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {displayDestinations.map((dest, i) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <DestinationCard destination={dest} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
