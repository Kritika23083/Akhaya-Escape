"use client";

import React, { useState } from 'react';
import { PageHero } from '@/components/pages/PageHero';
import { TextInput } from '@/components/forms/TextInput';
import { TextArea } from '@/components/forms/TextArea';
import { FormSuccessModal } from '@/components/forms/FormSuccessModal';
import { WhatsAppCTA } from '@/components/cta/WhatsAppCTA';
import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");
    
    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get("contactFirstName"),
      lastName: formData.get("contactLastName"),
      email: formData.get("contactEmail"),
      subject: formData.get("contactSubject"),
      message: formData.get("contactMessage"),
    };

    try {
      const res = await fetch("/api/contact-messages", {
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
        title="Get in Touch"
        subtitle="Our team is available to assist you with inquiries, reservations, and special requests."
        image="/images/hero-contact.jpg"
      />
      
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <div>
              <h2 className="text-3xl font-serif text-neutral-900 mb-8">Contact Information</h2>
              <p className="text-neutral-600 mb-12">
                Whether you prefer to communicate via email, phone, or WhatsApp, our dedicated team is ready to provide prompt and discreet assistance.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full shadow-sm text-[#C86744]">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-neutral-900 mb-1">Email</h3>
                    <a href="mailto:inquiries@akhayaescapes.com" className="text-neutral-600 hover:text-[#C86744] transition-colors">
                      inquiries@akhayaescapes.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full shadow-sm text-[#C86744]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-neutral-900 mb-1">Phone</h3>
                    <a href="tel:+15550000000" className="text-neutral-600 hover:text-[#C86744] transition-colors">
                      +1 (555) 000-0000
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white p-3 rounded-full shadow-sm text-[#C86744]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-neutral-900 mb-1">Headquarters</h3>
                    <p className="text-neutral-600">
                      123 Luxury Lane, Suite 400<br />
                      Beverly Hills, CA 90210
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-neutral-200">
                <h3 className="text-xl font-serif text-neutral-900 mb-6">Immediate Assistance</h3>
                <WhatsAppCTA />
              </div>
            </div>
            
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-[#C86744]/10">
              <h2 className="text-2xl font-serif text-neutral-900 mb-8">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <TextInput id="contactFirstName" name="contactFirstName" label="First Name" required />
                  <TextInput id="contactLastName" name="contactLastName" label="Last Name" required />
                </div>
                <TextInput id="contactEmail" name="contactEmail" type="email" label="Email Address" required />
                <TextInput id="contactSubject" name="contactSubject" label="Subject" required />
                <TextArea id="contactMessage" name="contactMessage" label="Message" rows={5} required />
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1E1E1E] text-white py-4 rounded-xl font-medium hover:bg-neutral-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </section>

      <FormSuccessModal 
        isOpen={showSuccess} 
        onClose={() => setShowSuccess(false)}
        title="Message Sent"
        message="Thank you for contacting Akhaya Escapes. A member of our team will review your message and respond within 24 hours."
      />
    </main>
  );
}
