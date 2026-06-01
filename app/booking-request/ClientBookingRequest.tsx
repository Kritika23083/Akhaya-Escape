"use client";

import React, { useState } from 'react';
import { PageHero } from '@/components/pages/PageHero';
import { FormSection } from '@/components/forms/FormSection';
import { TextInput } from '@/components/forms/TextInput';
import { SelectInput } from '@/components/forms/SelectInput';
import { TextArea } from '@/components/forms/TextArea';
import { CheckboxCard } from '@/components/forms/CheckboxCard';
import { FormSuccessModal } from '@/components/forms/FormSuccessModal';
import { Calendar, Users, Coffee, Plane, ShieldCheck, Lock, Headset } from 'lucide-react';
import { motion } from 'framer-motion';
import Script from 'next/script';

export function ClientBookingRequest({ stays, defaultDestination }: { stays: { value: string, label: string }[], defaultDestination?: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    
    const formData = new FormData(e.currentTarget);
    const data = {
      staySlug: formData.get("destination") || "any",
      checkIn: formData.get("checkIn"),
      checkOut: formData.get("checkOut"),
      guests: parseInt(formData.get("guests") as string, 10) || 2, // Map '1-2' to 2 etc
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      specialRequests: formData.get("notes") || "",
    };

    try {
      const res = await fetch("/api/checkout/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to initialize checkout.");
      }

      // Initialize Razorpay
      const options = {
        key: result.keyId,
        amount: result.amount,
        currency: result.currency,
        name: "Akhaya Escapes",
        description: "Stay Booking",
        order_id: result.orderId,
        handler: async function (response: any) {
          try {
            const verifyRes = await fetch("/api/checkout/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...response,
                bookingId: result.bookingId
              })
            });
            
            if (verifyRes.ok) {
              setShowSuccess(true);
            } else {
              setError("Payment verification failed. Please contact support.");
            }
          } catch (err) {
            setError("Payment verification failed.");
          }
        },
        prefill: {
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          contact: data.phone
        },
        theme: {
          color: "#C86744"
        },
        config: {
          display: {
            blocks: {
              upi: {
                name: "Pay via UPI",
                instruments: [
                  {
                    method: "upi"
                  }
                ]
              },
              cards: {
                name: "Pay via Card",
                instruments: [
                  {
                    method: "card"
                  }
                ]
              },
              banks: {
                name: "Netbanking & Wallets",
                instruments: [
                  { method: "netbanking" },
                  { method: "wallet" }
                ]
              }
            },
            sequence: ["block.upi", "block.cards", "block.banks"],
            preferences: {
              show_default_blocks: true
            }
          }
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        setError(response.error.description || "Payment failed.");
      });
      rzp.open();

    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <PageHero 
        title="Complete Your Booking"
        subtitle="Finalize your dates and secure your luxury escape with instant booking."
        image="/images/hero-booking.jpg"
      />
      
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-12 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-[#C86744]/10">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg">
                  {error}
                </div>
              )}
              
              <FormSection 
                title="1. Personal Details" 
                description="We'll use this information to contact you regarding your booking request."
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <TextInput id="firstName" name="firstName" label="First Name" required placeholder="Jane" />
                  <TextInput id="lastName" name="lastName" label="Last Name" required placeholder="Doe" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <TextInput id="email" name="email" type="email" label="Email Address" required placeholder="jane@example.com" />
                  <TextInput id="phone" name="phone" type="tel" label="Phone Number" required placeholder="+1 (555) 000-0000" />
                </div>
              </FormSection>

              <FormSection 
                title="2. Trip Details" 
                description="Tell us about your planned escape."
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <TextInput 
                    id="checkIn" 
                    name="checkIn"
                    type="date" 
                    label="Check-in Date" 
                    required 
                    icon={<Calendar className="w-4 h-4 text-neutral-400" />} 
                  />
                  <TextInput 
                    id="checkOut" 
                    name="checkOut"
                    type="date" 
                    label="Check-out Date" 
                    required 
                    icon={<Calendar className="w-4 h-4 text-neutral-400" />} 
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <SelectInput 
                    id="guests" 
                    name="guests"
                    label="Number of Guests"
                    options={[
                      { value: "2", label: "1-2 Guests" },
                      { value: "4", label: "3-4 Guests" },
                      { value: "6", label: "5-6 Guests" },
                      { value: "8", label: "7+ Guests" }
                    ]}
                  />
                  <SelectInput 
                    id="destination" 
                    name="destination"
                    label="Preferred Destination"
                    defaultValue={defaultDestination ?? "any"}
                    options={[
                      { value: "any", label: "Open to suggestions" },
                      ...stays
                    ]}
                  />
                </div>
              </FormSection>

              <FormSection 
                title="3. Enhancements" 
                description="Elevate your stay with our bespoke concierge services."
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <CheckboxCard 
                    id="service-chef" 
                    name="services" 
                    value="chef"
                    label="Private Chef"
                    description="Daily bespoke culinary experiences"
                    icon={<Coffee className="w-5 h-5" />}
                  />
                  <CheckboxCard 
                    id="service-transport" 
                    name="services" 
                    value="transport"
                    label="Chauffeur"
                    description="Premium airport transfers and local travel"
                    icon={<Plane className="w-5 h-5" />}
                  />
                  <CheckboxCard 
                    id="service-tour" 
                    name="services" 
                    value="tour"
                    label="Guided Tours"
                    description="Exclusive access to local experiences"
                    icon={<Users className="w-5 h-5" />}
                  />
                </div>
              </FormSection>

              <FormSection 
                title="4. Additional Requests" 
                description="Any special occasions, dietary requirements, or specific property preferences?"
              >
                <TextArea 
                  id="notes" 
                  name="notes"
                  label="Notes" 
                  placeholder="Tell us anything else we should know to make your stay perfect..." 
                  rows={4} 
                />
              </FormSection>

              <div className="pt-6 border-t border-neutral-100">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1E1E1E] text-white py-4 rounded-xl font-medium hover:bg-neutral-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Processing Request...
                    </span>
                  ) : (
                    "Proceed to Payment"
                  )}
                </button>
                <p className="text-center text-sm text-neutral-500 mt-4">
                  You will be redirected to Razorpay to complete your booking securely.
                </p>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#F2EEE9] p-8 rounded-3xl sticky top-24">
              <h3 className="text-xl font-serif text-neutral-900 mb-6">Why Book With Us?</h3>
              
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="mt-1 text-[#C86744]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-900">Vetted Properties</h4>
                    <p className="text-sm text-neutral-600 mt-1">Every home meets our 150-point luxury standard.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="mt-1 text-[#C86744]">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-900">Secure Payments</h4>
                    <p className="text-sm text-neutral-600 mt-1">Enterprise-grade security for your peace of mind.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="mt-1 text-[#C86744]">
                    <Headset className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-900">24/7 Concierge</h4>
                    <p className="text-sm text-neutral-600 mt-1">Dedicated support from booking to departure.</p>
                  </div>
                </li>
              </ul>
              
              <div className="mt-8 pt-8 border-t border-neutral-300/50">
                <p className="text-sm text-neutral-600 mb-4">Need immediate assistance?</p>
                <a href="mailto:concierge@akhayaescapes.com" className="font-medium text-[#C86744] hover:underline">
                  concierge@akhayaescapes.com
                </a>
              </div>
            </div>
          </div>
          
        </div>
      </div>

      <FormSuccessModal 
        isOpen={showSuccess} 
        onClose={() => setShowSuccess(false)}
        title="Booking Confirmed!"
        message="Thank you for booking with Akhaya Escapes. Your payment was successful and your luxury stay is confirmed. We have emailed you the itinerary details."
      />
    </main>
  );
}
