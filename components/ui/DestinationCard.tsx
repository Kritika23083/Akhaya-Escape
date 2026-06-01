"use client";

import { Destination } from "@/data/destinations";
import { motion } from "framer-motion";
import Image from "next/image";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <motion.div
      whileHover="hover"
      className="group relative aspect-[3/4] md:aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer"
    >
      <Image
        src={destination.heroImage}
        alt={destination.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-1000 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
      
      <motion.div 
        variants={{
          hover: { y: -10 }
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="absolute bottom-0 left-0 w-full p-6 md:p-8"
      >
        <h3 className="font-serif text-2xl md:text-3xl text-white font-medium mb-2">
          {destination.name}
        </h3>
        <p className="text-white/80 text-sm font-medium tracking-wide uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          Explore Escapes →
        </p>
      </motion.div>
    </motion.div>
  );
}
