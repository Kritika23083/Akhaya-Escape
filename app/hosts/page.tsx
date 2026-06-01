"use client";

import React, { useState } from 'react';
import { PageHero } from '@/components/pages/PageHero';
import { InfoCard } from '@/components/pages/InfoCard';
import { FormSection } from '@/components/forms/FormSection';
import { TextInput } from '@/components/forms/TextInput';
import { TextArea } from '@/components/forms/TextArea';
import { FormSuccessModal } from '@/components/forms/FormSuccessModal';
import { Key, TrendingUp, ShieldCheck, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HostsPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    
    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get("hostFirstName"),
      lastName: formData.get("hostLastName"),
      email: formData.get("hostEmail"),
      phone: formData.get("hostPhone"),
      propertyLocation: formData.get("propertyLocation"),
      propertyType: formData.get("propertyType"),
      propertyLink: formData.get("propertyLink") || "",
      message: formData.get("propertyDescription") || "",
    };

    try {
      const res = await fetch("/api/host-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setShowSuccess(true);
      } else {
        const result = await res.json();
        setError(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      <PageHero 
        title="Partner With Us"
        subtitle="List your premium property with Akhaya Escapes and gain access to our curated network of discerning guests."
        image="/images/hero-hosts.jpg"
      />
      
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">Why Host With Akhaya?</h2>
            <p className="text-lg text-neutral-600">
              We handle the intricacies of premium property management so you don't have to. Enjoy peace of mind while we maximize your property's potential.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <InfoCard 
              title="Curated Clientele"
              description="Access a vetted network of respectful guests who appreciate luxury."
              icon={<ShieldCheck className="w-6 h-6" />}
              variant="light"
            />
            <InfoCard 
              title="Optimized Yields"
              description="Strategic pricing and high occupancy rates driven by our marketing."
              icon={<TrendingUp className="w-6 h-6" />}
              variant="dark"
            />
            <InfoCard 
              title="Comprehensive Management"
              description="From housekeeping to concierge services, we handle everything."
              icon={<Key className="w-6 h-6" />}
              variant="light"
            />
            <InfoCard 
              title="Professional Marketing"
              description="High-end photography and multi-channel distribution."
              icon={<Camera className="w-6 h-6" />}
              variant="dark"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-white px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">Apply to Host</h2>
            <p className="text-lg text-neutral-600">
              Submit your property details for review. We maintain strict standards to ensure the highest quality portfolio for our guests.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-12">
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg">
                {error}
              </div>
            )}
            <FormSection title="Your Information" description="How can we reach you?">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextInput id="hostFirstName" name="hostFirstName" label="First Name" required placeholder="John" />
                <TextInput id="hostLastName" name="hostLastName" label="Last Name" required placeholder="Smith" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <TextInput id="hostEmail" name="hostEmail" type="email" label="Email Address" required placeholder="john@example.com" />
                <TextInput id="hostPhone" name="hostPhone" type="tel" label="Phone Number" required placeholder="+1 (555) 000-0000" />
              </div>
            </FormSection>

            <FormSection title="Property Details" description="Tell us about the home you'd like to list.">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <TextInput id="propertyLocation" name="propertyLocation" label="Location (City, Country)" required placeholder="e.g., Bali, Indonesia" />
                <TextInput id="propertyType" name="propertyType" label="Property Type" required placeholder="e.g., Villa, Penthouse" />
              </div>
              <div className="mt-6">
                <TextInput id="propertyLink" name="propertyLink" type="url" label="Link to Photos/Listing (Optional)" placeholder="https://" />
              </div>
              <div className="mt-6">
                <TextArea 
                  id="propertyDescription" 
                  name="propertyDescription"
                  label="Description" 
                  placeholder="What makes your property unique?" 
                  rows={4} 
                />
              </div>
            </FormSection>

            <div className="pt-6 border-t border-neutral-100">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#C86744] text-white py-4 rounded-xl font-medium hover:bg-[#b05a3b] transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Submitting Application...
                  </span>
                ) : (
                  "Submit Property Application"
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      <FormSuccessModal 
        isOpen={showSuccess} 
        onClose={() => setShowSuccess(false)}
        title="Application Received"
        message="Thank you for your interest in hosting with Akhaya Escapes. Our property acquisition team will review your details and contact you shortly."
      />
    </main>
  );
}
