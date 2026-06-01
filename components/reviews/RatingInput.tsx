"use client";

import { Star } from "lucide-react";
import { useState } from "react";

interface RatingInputProps {
  value: number;
  onChange: (value: number) => void;
}

export function RatingInput({ value, onChange }: RatingInputProps) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          type="button"
          key={star}
          className="p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-900/20 rounded"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          <Star 
            className={`w-8 h-8 transition-colors ${
              star <= (hover || value) ? "fill-yellow-400 text-yellow-400" : "text-sand-200"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
