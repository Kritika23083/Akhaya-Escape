"use client";

import Link from "next/link";
import { StayCard } from "../ui/StayCard";
import { motion } from "framer-motion";
import { Stay } from "@/data/stays";

export function FeaturedEscapes({ stays }: { stays: Stay[] }) {
  const displayStays = stays.slice(0, 3); // 3 items in screenshot

  return (
    <section className="py-24 bg-white relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-end justify-between mb-10 gap-6">
          <div>
            <h4 className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Handpicked Selection</h4>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground font-medium">Featured Stays</h2>
          </div>
          <Link href="/explore" className="text-primary text-sm font-medium hover:underline pb-1 border-b border-primary">
            View All Properties
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayStays.map((stay, i) => (
            <motion.div
              key={stay.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <StayCard stay={stay} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
