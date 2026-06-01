"use client";

import React, { useState } from "react";
import { TextInput } from "@/components/forms/TextInput";
import { TextArea } from "@/components/forms/TextArea";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { useRouter } from "next/navigation";
import { FormSuccessModal } from "@/components/forms/FormSuccessModal";

export function ClientOnboarding({ user }: { user: any }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/host/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setShowSuccess(true);
      } else {
        setError(result.message || "Failed to submit profile.");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    router.push("/host");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-[#C86744]/10">
        <div className="mb-10 text-center">
          <h1 className="font-serif text-3xl text-neutral mb-3">Host Application</h1>
          <p className="text-neutral/60">
            Tell us about yourself and your property. Our team will review your application before you can list your stays.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-center">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextInput
              id="hostName"
              name="hostName"
              label="Host Name"
              defaultValue={user?.name || ""}
              required
            />
            <TextInput
              id="phone"
              name="phone"
              type="tel"
              label="Phone Number"
              defaultValue={user?.phone || ""}
              required
            />
          </div>

          <TextInput
            id="email"
            name="email"
            type="email"
            label="Email Address"
            defaultValue={user?.email || ""}
            required
          />

          <TextInput
            id="city"
            name="city"
            label="Primary City"
            placeholder="Where are your properties located?"
            required
          />

          <TextArea
            id="bio"
            name="bio"
            label="Short Bio"
            placeholder="Tell guests a little bit about yourself and your hosting style..."
            rows={4}
          />

          <div className="pt-6 border-t border-neutral/10">
            <h3 className="font-medium text-neutral mb-4">Business Details (Optional)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextInput
                id="businessName"
                name="businessName"
                label="Business Name"
              />
              <TextInput
                id="gstNumber"
                name="gstNumber"
                label="GST Number"
              />
            </div>
          </div>

          <div className="pt-8">
            <PremiumButton className="w-full text-lg py-4" disabled={isLoading}>
              {isLoading ? "Submitting..." : "Submit Application"}
            </PremiumButton>
          </div>
        </form>
      </div>

      <FormSuccessModal
        isOpen={showSuccess}
        onClose={handleCloseSuccess}
        title="Application Received"
        message="Your host profile has been submitted for review. Our team will verify your details and get back to you shortly."
      />
    </div>
  );
}
