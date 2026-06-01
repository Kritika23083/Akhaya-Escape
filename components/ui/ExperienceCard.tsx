"use client";

import { Experience } from "@/data/experiences";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (Icons as any)[experience.iconName] || Icons.Star;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white border border-black/5 p-8 rounded-[2rem] flex flex-col gap-4 h-full shadow-sm hover:shadow-xl transition-all duration-300 group"
    >
      <div className="text-primary mb-2 transition-transform duration-300 group-hover:scale-110 origin-left">
        <Icon className="w-7 h-7" strokeWidth={1.5} />
      </div>
      
      <div className="flex-1 mt-2">
        <h4 className="font-serif text-xl font-medium text-foreground mb-3">{experience.title}</h4>
        <p className="text-neutral/70 text-sm leading-relaxed">
          {experience.description}
        </p>
      </div>

      <div className="mt-6 font-bold text-xs tracking-wide text-primary uppercase border-t border-black/5 pt-4">
        From ₹{experience.priceStart.toLocaleString('en-IN')} / Day
      </div>
    </motion.div>
  );
}
