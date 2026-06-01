"use client";

import { moods } from "@/data/moods";
import { motion } from "framer-motion";
import Image from "next/image";

export function MoodDiscovery() {
  const displayMoods = moods.slice(0, 4);

  return (
    <section className="py-24 bg-white relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-10">
          <h4 className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Find Your Vibe</h4>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground font-medium">Discover by Mood</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:h-[500px]">
          {displayMoods.map((mood, i) => {
            let gridClass = "";
            if (i === 0) gridClass = "md:col-span-1 md:row-span-2"; // Left tall
            if (i === 1) gridClass = "md:col-span-2 md:row-span-1"; // Top middle
            if (i === 2) gridClass = "md:col-span-2 md:row-span-1"; // Bottom middle
            if (i === 3) gridClass = "md:col-span-1 md:row-span-2"; // Right tall

            return (
              <motion.div
                key={mood.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ scale: 0.98 }}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer h-64 md:h-auto ${gridClass}`}
              >
                <Image
                  src={mood.imageUrl}
                  alt={mood.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white font-medium text-lg tracking-wide">
                    {mood.name}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
