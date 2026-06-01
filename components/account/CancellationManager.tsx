"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { AlertCircle, CheckCircle, Clock, Ban } from "lucide-react";

interface CancellationManagerProps {
  bookingId: string;
  totalAmount: number;
  status: string;
  cancellationRequest: any;
}

export function CancellationManager({
  bookingId,
  totalAmount,
  status,
  cancellationRequest,
}: CancellationManagerProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (reason.length < 5) {
      setError("Please provide a reason with at least 5 characters.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/account/bookings/${bookingId}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason })
      });

      if (res.ok) {
        setIsOpen(false);
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.message || "Failed to submit cancellation request.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  // If cancellation request exists, render the status/refund stepper
  if (cancellationRequest) {
    const isApproved = cancellationRequest.status === "APPROVED";
    const isRejected = cancellationRequest.status === "REJECTED";
    const isPending = cancellationRequest.status === "PENDING";
    const refundStatus = cancellationRequest.refundRecord?.status || "PENDING";

    return (
      <div className="bg-white rounded-3xl p-8 border border-neutral/10 shadow-sm mt-8">
        <h3 className="text-xl font-serif text-neutral mb-2">Cancellation & Refund Status</h3>
        <p className="text-sm text-neutral/50 mb-6">
          Requested on {new Date(cancellationRequest.createdAt).toLocaleDateString()}
        </p>

        {isRejected ? (
          <div className="bg-red-50 border border-red-200/50 p-4 rounded-xl flex items-start gap-3">
            <Ban className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-red-800">Cancellation Request Rejected</p>
              <p className="text-xs text-red-700 mt-1">
                Your request has been reviewed and rejected by our operations team. Your booking remains active.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Visual Stepper */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4 pb-2">
              
              {/* Step 1: Requested */}
              <div className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-emerald-500" />
                <div>
                  <p className="text-xs font-semibold text-neutral">1. Requested</p>
                  <p className="text-[10px] text-neutral/40">Cancellation submitted</p>
                </div>
              </div>

              <div className="hidden md:block flex-1 h-0.5 bg-neutral-200" />

              {/* Step 2: Under Review / Approved */}
              <div className="flex items-center gap-3">
                {isApproved ? (
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                ) : (
                  <Clock className="w-6 h-6 text-amber-500 animate-pulse" />
                )}
                <div>
                  <p className="text-xs font-semibold text-neutral">2. Operator Review</p>
                  <p className="text-[10px] text-neutral/40">
                    {isApproved ? "Approved by operations" : "Pending approval"}
                  </p>
                </div>
              </div>

              <div className="hidden md:block flex-1 h-0.5 bg-neutral-200" />

              {/* Step 3: Refund Processed */}
              <div className="flex items-center gap-3">
                {refundStatus === "PROCESSED" ? (
                  <CheckCircle className="w-6 h-6 text-emerald-500" />
                ) : refundStatus === "PROCESSING" ? (
                  <Clock className="w-6 h-6 text-blue-500 animate-pulse" />
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-neutral-200 flex items-center justify-center text-neutral-300 text-xs font-bold">
                    3
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold text-neutral">3. Refund Initiated</p>
                  <p className="text-[10px] text-neutral/40">
                    {refundStatus === "PROCESSED" ? "Refund credited" : 
                     refundStatus === "PROCESSING" ? "Processing bank credit" : 
                     "Awaiting approval"}
                  </p>
                </div>
              </div>

            </div>

            <div className="text-xs text-neutral/60 bg-neutral-50 p-4 rounded-xl border border-neutral-100">
              <p><strong>Reason stated:</strong> {cancellationRequest.reason}</p>
              {isApproved && (
                <p className="mt-2 text-emerald-600 font-semibold">
                  Refund value of ₹{totalAmount.toLocaleString()} has been approved.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Prevent cancellations for cancelled or completed stays
  if (status === "CANCELLED" || status === "STAY_COMPLETED") {
    return null;
  }

  return (
    <div className="mt-8">
      {!isOpen ? (
        <PremiumButton 
          variant="outline" 
          onClick={() => setIsOpen(true)}
          className="w-full justify-center text-red-600 border-red-200 hover:bg-red-50"
        >
          Cancel Booking Request
        </PremiumButton>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 border border-red-100 shadow-sm space-y-4">
          <h3 className="text-lg font-serif text-red-800">Request Booking Cancellation</h3>
          <p className="text-xs text-neutral/50">
            Cancellations are subject to Host policy check. Platform operators review all requests.
          </p>

          {error && (
            <p className="text-xs bg-red-50 text-red-600 p-3 rounded-lg border border-red-100">
              {error}
            </p>
          )}

          <div>
            <label className="text-xs text-neutral/60 block mb-1">Reason for Cancellation</label>
            <textarea
              required
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Please explain why you need to cancel this booking request..."
              className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-2 text-neutral text-sm focus:border-neutral-400 focus:outline-none"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 text-xs text-neutral-400 hover:text-neutral hover:bg-neutral-50 rounded-xl transition"
            >
              Close
            </button>
            <PremiumButton 
              type="submit" 
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold border-transparent"
            >
              {loading ? "Submitting..." : "Submit Request"}
            </PremiumButton>
          </div>
        </form>
      )}
    </div>
  );
}
