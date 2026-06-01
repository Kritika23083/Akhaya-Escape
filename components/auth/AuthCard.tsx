"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface AuthCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footerText: string;
  footerLink: string;
  footerLinkText: string;
}

export function AuthCard({ title, subtitle, children, footerText, footerLink, footerLinkText }: AuthCardProps) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-center items-center p-4">
      <Link href="/" className="mb-8 font-serif text-3xl text-neutral">AkhayaEscapes</Link>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-[#C86744]/10 w-full max-w-md"
      >
        <div className="mb-8 text-center">
          <h1 className="font-serif text-2xl text-neutral mb-2">{title}</h1>
          <p className="text-sm text-neutral/60">{subtitle}</p>
        </div>

        {children}

        <div className="mt-8 text-center text-sm text-neutral/60">
          {footerText}{" "}
          <Link href={footerLink} className="text-primary font-medium hover:underline">
            {footerLinkText}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
