"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

interface ConciergeCTAProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function ConciergeCTA({ className = "", variant = 'light' }: ConciergeCTAProps) {
  const isDark = variant === 'dark';
  
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`relative overflow-hidden rounded-2xl p-8 md:p-12 ${
        isDark 
          ? 'bg-neutral-900 text-white' 
          : 'bg-[#F2EEE9] text-neutral-900'
      } ${className}`}
    >
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <Sparkles className="w-32 h-32" />
      </div>
      
      <div className="relative z-10 max-w-2xl">
        <h3 className={`text-3xl md:text-4xl font-serif mb-4 ${isDark ? 'text-white' : 'text-neutral-900'}`}>
          Elevate Your Escape
        </h3>
        <p className={`text-lg mb-8 ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
          Let our dedicated concierge team curate a bespoke itinerary tailored to your exact desires. From private chefs to exclusive excursions, we handle every detail.
        </p>
        
        <Link 
          href="/concierge"
          className={`inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium transition-colors ${
            isDark 
              ? 'bg-white text-neutral-900 hover:bg-neutral-200' 
              : 'bg-[#C86744] text-white hover:bg-[#b05a3b]'
          }`}
        >
          <span>Request Concierge Service</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </motion.div>
  );
}
