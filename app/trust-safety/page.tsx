import React from 'react';
import { PageHero } from '@/components/pages/PageHero';
import { TrustPoint } from '@/components/pages/TrustPoint';
import { ShieldCheck, Lock, CheckCircle2, UserCheck } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Trust & Safety | Akhaya Escapes',
  description: 'Learn about our rigorous standards and security measures to ensure your peace of mind.',
};

export default function TrustSafetyPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      <PageHero 
        title="Trust & Safety"
        subtitle="Your peace of mind is our highest priority. Discover the standards that make Akhaya Escapes the premier choice for secure, luxury travel."
        image="/images/hero-trust.jpg"
      />
      
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto space-y-16">
          <TrustPoint 
            title="The 150-Point Standard"
            description="Every property listed on Akhaya Escapes undergoes an exhaustive in-person inspection. We verify everything from the quality of the linens to the reliability of the Wi-Fi. If it doesn't meet our exacting standards, it doesn't make the cut."
            icon={<CheckCircle2 className="w-8 h-8" />}
          />
          
          <TrustPoint 
            title="Secure Payments"
            description="All financial transactions are processed through enterprise-grade, encrypted payment gateways. We hold funds securely and only release them to property owners according to strict protocols, ensuring your investment is protected."
            icon={<Lock className="w-8 h-8" />}
          />
          
          <TrustPoint 
            title="Vetted Guests & Hosts"
            description="We maintain a curated community. Guests undergo identity verification, and hosts are thoroughly vetted for professionalism and track record. This mutual trust creates a secure environment for all parties."
            icon={<UserCheck className="w-8 h-8" />}
          />
          
          <TrustPoint 
            title="Comprehensive Coverage"
            description="Both our guests and property owners are protected by robust insurance policies designed specifically for luxury short-term rentals, covering accidental damage and liability."
            icon={<ShieldCheck className="w-8 h-8" />}
          />
        </div>
      </section>

      <section className="py-24 bg-[#1E1E1E] text-white px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif mb-6">Have Questions About Security?</h2>
          <p className="text-neutral-300 mb-10 max-w-2xl mx-auto">
            Our trust and safety team is available 24/7 to address any concerns regarding your booking or stay.
          </p>
          <div className="flex justify-center gap-4">
            <Link 
              href="/contact"
              className="bg-white text-neutral-900 px-8 py-3 rounded-full font-medium hover:bg-neutral-200 transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
