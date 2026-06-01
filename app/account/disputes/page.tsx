"use client";

import React, { useState, useEffect } from "react";
import { AlertTriangle, Plus, CheckCircle, Clock, FileText } from "lucide-react";
import { PremiumButton } from "@/components/ui/PremiumButton";

interface Booking {
  id: string;
  stay?: {
    name: string;
  } | null;
  checkIn: string;
}

interface Dispute {
  id: string;
  bookingId: string;
  reason: string;
  details: string;
  status: string;
  resolutionNotes?: string | null;
  booking?: {
    stay?: {
      name: string;
    } | null;
  } | null;
}

export default function TravellerDisputes() {
  const [disputes, setDisputes] = useState<Dispute[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form states
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState("");
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  const fetchData = async () => {
    try {
      const [disputesRes, bookingsRes] = await Promise.all([
        fetch("/api/account/disputes").then(res => res.json()),
        fetch("/api/account/bookings").then(res => res.json())
      ]);

      if (Array.isArray(disputesRes)) setDisputes(disputesRes);
      if (Array.isArray(bookingsRes)) setBookings(bookingsRes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess(false);

    if (!selectedBookingId || reason.length < 5 || details.length < 10) {
      setFormError("Please fill out all fields. Reason must be at least 5 chars, details at least 10.");
      return;
    }

    try {
      const res = await fetch("/api/disputes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: selectedBookingId,
          reason,
          details
        })
      });

      if (res.ok) {
        setFormSuccess(true);
        setSelectedBookingId("");
        setReason("");
        setDetails("");
        setIsOpen(false);
        fetchData();
      } else {
        const data = await res.json();
        setFormError(data.message || "Failed to log dispute request.");
      }
    } catch (err) {
      setFormError("An unexpected error occurred.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-forest-900/50">
        Loading disputes records...
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="font-outfit text-3xl md:text-4xl font-bold text-forest-900 mb-2">
            Disputes & Resolutions
          </h1>
          <p className="text-forest-900/70">
            Open a claim regarding reservation anomalies, billing, or quality issues.
          </p>
        </div>
        {!isOpen && (
          <PremiumButton 
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-1.5 bg-forest-900 text-sand-50 hover:bg-forest-800"
          >
            <Plus className="w-4 h-4" /> Raise Dispute
          </PremiumButton>
        )}
      </div>

      {/* Raise Dispute Form */}
      {isOpen && (
        <form onSubmit={handleSubmit} className="bg-white border border-sand-200 rounded-3xl p-6 shadow-soft space-y-4">
          <h3 className="text-xl font-bold text-forest-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" /> Raise New Claim
          </h3>

          {formError && (
            <p className="text-xs bg-red-50 text-red-600 p-3 rounded-xl border border-red-100">
              {formError}
            </p>
          )}

          <div>
            <label className="text-xs text-forest-900/60 block mb-1">Select Booking Reference</label>
            <select
              value={selectedBookingId}
              onChange={(e) => setSelectedBookingId(e.target.value)}
              required
              className="w-full bg-sand-50 border border-sand-200 rounded-xl px-3 py-2.5 text-forest-900 text-sm focus:border-forest-900 focus:outline-none"
            >
              <option value="">-- Choose Reservation --</option>
              {bookings.map(booking => (
                <option key={booking.id} value={booking.id}>
                  {booking.stay?.name || "Stay"} (Reference: {booking.id.slice(-6)}, {new Date(booking.checkIn).toLocaleDateString()})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs text-forest-900/60 block mb-1">Dispute Subject / Reason</label>
            <input
              type="text"
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Amenity mismatch, unexpected billing override"
              className="w-full bg-sand-50 border border-sand-200 rounded-xl px-3 py-2.5 text-forest-900 text-sm focus:border-forest-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs text-forest-900/60 block mb-1">Description / Proof Details</label>
            <textarea
              required
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Provide a detailed description of the incident. This will be shared with the Host and platform operators..."
              className="w-full bg-sand-50 border border-sand-200 rounded-xl px-3 py-2 text-forest-900 text-sm focus:border-forest-900 focus:outline-none"
            />
          </div>

          <div className="flex gap-2 justify-end pt-2 border-t border-sand-100">
            <button
              type="button"
              onClick={() => { setIsOpen(false); setFormError(""); }}
              className="px-4 py-2 text-xs text-forest-900/50 hover:text-forest-900 transition"
            >
              Cancel
            </button>
            <PremiumButton 
              type="submit" 
              className="bg-forest-900 text-sand-50 hover:bg-forest-800 border-transparent"
            >
              Submit Dispute
            </PremiumButton>
          </div>
        </form>
      )}

      {/* Disputes List */}
      <div className="space-y-4">
        {disputes.length === 0 ? (
          <div className="bg-white border border-sand-200 rounded-3xl p-12 text-center text-forest-900/50 shadow-soft">
            <FileText className="w-12 h-12 text-forest-900/20 mx-auto mb-3" />
            <h4 className="font-bold text-forest-900 mb-1">No Disputes Filed</h4>
            <p className="text-xs">If you experience issues during your stay, you can raise disputes here.</p>
          </div>
        ) : (
          disputes.map((dispute) => (
            <div key={dispute.id} className="bg-white border border-sand-200 rounded-3xl p-6 shadow-soft space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-forest-900 text-lg">
                    Dispute on {dispute.booking?.stay?.name || "Booking Reservation"}
                  </h3>
                  <p className="text-xs text-forest-900/40">Dispute Reference: {dispute.id}</p>
                </div>
                <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${
                  dispute.status === "RESOLVED" || dispute.status === "CLOSED" ? "bg-emerald-100 text-emerald-700" :
                  dispute.status === "UNDER_REVIEW" ? "bg-blue-100 text-blue-700" :
                  "bg-amber-100 text-amber-700"
                }`}>
                  {dispute.status.replace("_", " ")}
                </span>
              </div>

              <div className="bg-sand-50/50 p-4 rounded-2xl border border-sand-100 text-xs text-forest-900/80">
                <p className="font-semibold mb-1 text-forest-950">Issue: {dispute.reason}</p>
                <p className="leading-relaxed">{dispute.details}</p>
              </div>

              {dispute.resolutionNotes && (
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/50 text-xs text-emerald-800">
                  <p className="font-bold flex items-center gap-1.5 mb-1">
                    <CheckCircle className="w-4 h-4" /> Operator Resolution Notes
                  </p>
                  <p>{dispute.resolutionNotes}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>

    </div>
  );
}
