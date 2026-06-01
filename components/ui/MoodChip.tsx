"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface MoodChipProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

export function MoodChip({ label, isActive, onClick, className }: MoodChipProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
        isActive 
          ? "bg-primary text-white shadow-md" 
          : "bg-white/80 backdrop-blur-md border border-neutral/10 text-neutral hover:border-primary/30 hover:bg-white",
        className
      )}
    >
      {label}
    </motion.button>
  );
}
