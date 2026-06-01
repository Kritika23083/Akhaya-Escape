"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, MapPin, Star } from "lucide-react";
import { useRouter } from "next/navigation";

interface WishlistCardProps {
  stay: any;
  wishlistId: string;
}

export function WishlistCard({ stay, wishlistId }: WishlistCardProps) {
  const router = useRouter();
  const [isRemoving, setIsRemoving] = useState(false);

  const images = stay.images ? JSON.parse(stay.images) : [];
  const imageUrl = images.length > 0 ? images[0] : "";

  const handleRemove = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isRemoving) return;
    setIsRemoving(true);

    try {
      const res = await fetch(`/api/account/wishlist?stayId=${stay.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        router.refresh();
      }
    } catch (error) {
      console.error("Failed to remove from wishlist");
      setIsRemoving(false);
    }
  };

  return (
    <Link href={`/stays/${stay.slug}`} className="group block relative">
      <div className="bg-white rounded-2xl overflow-hidden shadow-soft border border-sand-100 hover:shadow-hover transition-all">
        <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={stay.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-forest-900/40">
              No image
            </div>
          )}
          <button 
            onClick={handleRemove}
            disabled={isRemoving}
            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-red-500 hover:bg-white transition-colors shadow-sm disabled:opacity-50"
          >
            <Heart className="w-5 h-5 fill-current" />
          </button>
        </div>
        
        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-outfit text-xl font-bold text-forest-900 group-hover:text-forest-700 transition-colors line-clamp-1">
              {stay.name}
            </h3>
            <div className="flex items-center gap-1 text-sm font-medium">
              <Star className="w-4 h-4 fill-current text-yellow-400" />
              <span>{stay.rating.toFixed(1)}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-forest-900/60 text-sm mb-4">
            <MapPin className="w-4 h-4" />
            <span className="truncate">{stay.location}, {stay.city}</span>
          </div>

          <div className="pt-4 border-t border-sand-100 flex justify-between items-center">
            <div>
              <span className="text-lg font-bold text-forest-900">₹{stay.pricePerNight.toLocaleString()}</span>
              <span className="text-sm text-forest-900/60"> / night</span>
            </div>
            <span className="text-sm font-medium text-forest-900 underline underline-offset-4 opacity-0 group-hover:opacity-100 transition-opacity">
              View Details
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
