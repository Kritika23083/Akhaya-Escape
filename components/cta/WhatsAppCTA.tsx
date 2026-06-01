"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

interface WhatsAppCTAProps {
  phoneNumber?: string;
  message?: string;
  className?: string;
}

export function WhatsAppCTA({ 
  phoneNumber = "+1234567890", // Default placeholder
  message = "Hello Akhaya Escapes, I would like to inquire about a booking.",
  className = "" 
}: WhatsAppCTAProps) {
  const waLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-block ${className}`}
    >
      <Link 
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 rounded-full font-medium shadow-lg hover:bg-[#20bd5a] transition-colors"
      >
        <MessageCircle className="w-5 h-5" />
        <span>Chat on WhatsApp</span>
      </Link>
    </motion.div>
  );
}
