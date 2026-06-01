"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X, Loader2 } from "lucide-react";

interface BookingStatusUpdateProps {
  bookingId: string;
  currentStatus: string;
  paymentLink: string;
}

export function BookingStatusUpdate({ bookingId, currentStatus, paymentLink }: BookingStatusUpdateProps) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [link, setLink] = useState(paymentLink);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpdate = async () => {
    setIsSubmitting(true);
    setMessage("");

    try {
      const res = await fetch(`/api/admin/bookings/${bookingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, paymentLink: link }),
      });

      if (res.ok) {
        setMessage("Booking updated successfully.");
        router.refresh();
      } else {
        setMessage("Failed to update booking.");
      }
    } catch (error) {
      setMessage("An error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 pt-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Update Status</label>
          <select 
            value={status} 
            onChange={(e) => setStatus(e.target.value)}
            className="w-full bg-neutral-950 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]"
          >
            <option value="PENDING">PENDING</option>
            <option value="REVIEWING">REVIEWING</option>
            <option value="APPROVED">APPROVED</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Payment Link (Razorpay/Stripe)</label>
          <input 
            type="url" 
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://rzp.io/l/..."
            className="w-full bg-neutral-950 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744] placeholder-neutral-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-white/5">
        <button
          onClick={handleUpdate}
          disabled={isSubmitting}
          className="bg-[#C86744] text-white px-6 py-2 rounded-md font-medium hover:bg-[#e0754e] transition-colors disabled:opacity-50 flex items-center gap-2 text-sm"
        >
          {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
          Save Changes
        </button>
        
        {message && (
          <span className={`text-sm ${message.includes("success") ? "text-green-400" : "text-red-400"}`}>
            {message}
          </span>
        )}
      </div>
    </div>
  );
}
