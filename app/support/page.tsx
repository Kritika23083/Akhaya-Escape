"use client";

import { useState } from "react";
import { TextInput } from "@/components/forms/TextInput";
import { SelectInput } from "@/components/forms/SelectInput";
import { PremiumButton } from "@/components/ui/PremiumButton";

export default function SupportPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/support-tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
      } else {
        const result = await res.json();
        setError(result.message || "Failed to submit support ticket");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <h1 className="text-4xl md:text-5xl font-serif text-neutral mb-4">Support & Help</h1>
        <p className="text-neutral/60 mb-12 text-lg">
          Need help with a booking, hosting, or a general query? Submit a ticket and our concierge team will assist you shortly.
        </p>

        {success ? (
          <div className="bg-green-50 p-8 rounded-3xl border border-green-100 text-center">
            <h2 className="text-2xl font-serif text-green-900 mb-2">Ticket Submitted</h2>
            <p className="text-green-800/70 mb-6">
              Thank you for reaching out. Our support team will review your request and contact you via email or phone within 24 hours.
            </p>
            <PremiumButton onClick={() => setSuccess(false)}>Submit Another Request</PremiumButton>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-neutral/10 shadow-sm space-y-6">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100">
                {error}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <TextInput id="name" name="name" label="Full Name" required />
              <TextInput id="email" name="email" type="email" label="Email Address" required />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <TextInput id="phone" name="phone" label="Phone Number (Optional)" />
              <TextInput id="bookingRequestId" name="bookingRequestId" label="Booking Reference ID (Optional)" />
            </div>

            <SelectInput
              id="category"
              name="category"
              label="Issue Category"
              required
              options={[
                { value: "GENERAL", label: "General Query" },
                { value: "BOOKING", label: "Booking Issue" },
                { value: "PAYMENT", label: "Payment Issue" },
                { value: "CANCELLATION", label: "Cancellation / Refund" },
                { value: "HOSTING", label: "Host Support" },
              ]}
            />

            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-forest-900">Message / Details</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                className="w-full px-4 py-3 bg-sand-50 rounded-xl border border-sand-200 focus:outline-none focus:ring-2 focus:ring-forest-900/20"
                placeholder="Please describe your issue in detail..."
              />
            </div>

            <div className="pt-4 border-t border-neutral/10 flex justify-end">
              <PremiumButton type="submit" disabled={isLoading}>
                {isLoading ? "Submitting..." : "Submit Ticket"}
              </PremiumButton>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
