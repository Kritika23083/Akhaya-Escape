"use client";

import { Stay } from "@/data/stays";
import { motion } from "framer-motion";
import { Star, ShieldCheck, MapPin, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PremiumButton } from "./PremiumButton";
import { useState } from "react";

interface StayCardProps {
  stay: Stay;
}

export function StayCard({ stay }: StayCardProps) {
  const [isWishlisting, setIsWishlisting] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisting(true);
    
    try {
      const res = await fetch(`/api/account/wishlist?stayId=${stay.id}`, {
        method: isWishlisted ? "DELETE" : "POST",
      });
      if (res.ok) {
        setIsWishlisted(!isWishlisted);
      }
    } catch (error) {
      console.error("Failed to wishlist");
    } finally {
      setIsWishlisting(false);
    }
  };

  return (
    <Link href={`/stays/${stay.slug}`} className="block h-full">
      <motion.div
        whileHover={{ y: -8 }}
        className="group relative flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-neutral/10 h-full"
      >
      {/* Image Container */}
      <div className="relative h-72 w-full overflow-hidden">
        <Image
          src={stay.imageUrl}
          alt={stay.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
        
        {stay.isVerified && (
          <div className="absolute top-4 right-16 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
            <div className="bg-primary rounded-full p-0.5">
              <ShieldCheck className="w-3 h-3 text-white" />
            </div>
            <span className="text-xs font-semibold text-neutral">Verified</span>
          </div>
        )}

        {/* Wishlist Button */}
        <button 
          onClick={handleWishlist}
          disabled={isWishlisting}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-neutral hover:text-red-500 hover:bg-white transition-colors shadow-sm disabled:opacity-50 z-10"
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
        </button>
      </div>

      {/* Content Container */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-serif text-lg font-medium text-foreground">{stay.name}</h3>
          <div className="flex items-center gap-1 text-primary shrink-0">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-semibold">{stay.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-neutral mb-3 text-xs font-medium">
          <MapPin className="w-3.5 h-3.5" />
          <span>{stay.location}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {stay.moods.slice(0, 2).map((mood) => (
            <span key={mood} className="px-2.5 py-1 bg-tertiary rounded-md text-[10px] uppercase font-bold tracking-wider text-neutral">
              {mood}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <div>
            <span className="text-sm font-bold text-primary">₹{stay.pricePerNight.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-neutral/70 font-medium uppercase ml-1">/ night</span>
          </div>
          <button className="bg-foreground text-white text-xs font-medium px-5 py-2 rounded-full hover:bg-foreground/90 transition-colors">
            Book Stay
          </button>
        </div>
      </div>
    </motion.div>
  </Link>
  );
}
