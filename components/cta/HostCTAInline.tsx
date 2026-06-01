"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Key } from 'lucide-react';

interface HostCTAInlineProps {
  className?: string;
}

export function HostCTAInline({ className = "" }: HostCTAInlineProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`border border-[#C86744]/20 bg-white p-8 md:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm ${className}`}
    >
      <div className="flex items-start gap-6">
        <div className="bg-[#F2EEE9] p-4 rounded-full text-[#C86744] shrink-0">
          <Key className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-2xl font-serif text-neutral-900 mb-2">Own a Premium Property?</h3>
          <p className="text-neutral-600 max-w-xl">
            Partner with Akhaya Escapes to maximize your property's potential. We offer comprehensive management and access to our curated clientele.
          </p>
        </div>
      </div>
      
      <div className="shrink-0 w-full md:w-auto">
        <Link 
          href="/hosts"
          className="block text-center bg-[#1E1E1E] text-white px-8 py-3 rounded-full font-medium hover:bg-neutral-800 transition-colors w-full md:w-auto"
        >
          Become a Host
        </Link>
      </div>
    </motion.div>
  );
}
