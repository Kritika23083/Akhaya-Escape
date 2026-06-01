"use client";

import { useState } from "react";
import { RatingInput } from "@/components/reviews/RatingInput";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { useRouter } from "next/navigation";

interface ReviewFormProps {
  stayId: string;
  bookingRequestId: string;
}

export function ReviewForm({ stayId, bookingRequestId }: ReviewFormProps) {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/account/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stayId, bookingRequestId, rating, title, comment })
      });

      if (res.ok) {
        router.push("/account/bookings?review_submitted=true");
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.message || "Failed to submit review");
      }
    } catch (error) {
      setError("An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-sand-100 shadow-soft space-y-6">
      {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl">{error}</div>}
      
      <div className="space-y-2">
        <label className="block text-sm font-medium text-forest-900">Overall Rating</label>
        <RatingInput value={rating} onChange={setRating} />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-forest-900">Title (Optional)</label>
        <input 
          type="text" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Sum up your experience"
          className="w-full px-4 py-3 bg-sand-50 rounded-xl border border-sand-200 text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-900/20"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-forest-900">Your Review</label>
        <textarea 
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="What did you love? What could be improved?"
          rows={5}
          required
          className="w-full px-4 py-3 bg-sand-50 rounded-xl border border-sand-200 text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-900/20"
        />
      </div>

      <PremiumButton type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit Review"}
      </PremiumButton>
    </form>
  );
}
