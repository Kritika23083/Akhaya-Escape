"use client";

import { experiences } from "@/data/experiences";
import { ExperienceCard } from "../ui/ExperienceCard";
import { motion } from "framer-motion";

export function ExperienceAddons() {
  return (
    <section className="relative py-24 z-10 bg-[#F9F8F5] border-y border-black/5">
      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <h4 className="text-primary text-sm font-bold uppercase tracking-widest mb-3">Elevate Your Stay</h4>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground font-medium">Experience Add-ons</h2>
          <p className="text-neutral mt-4 max-w-2xl text-lg">
            Immerse yourself in the spiritual essence of the city with our curated local experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <ExperienceCard experience={exp} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
