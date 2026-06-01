import React from 'react';
import { PageHero } from '@/components/pages/PageHero';
import { ProcessStep } from '@/components/pages/ProcessStep';
import { WhatsAppCTA } from '@/components/cta/WhatsAppCTA';
import { InfoCard } from '@/components/pages/InfoCard';
import { Coffee, Plane, GlassWater, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Concierge Services | Akhaya Escapes',
  description: 'Elevate your stay with our bespoke concierge services. From private chefs to luxury transport, we curate every detail of your escape.',
};

export default function ConciergePage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      <PageHero 
        title="Bespoke Concierge Services"
        subtitle="Experience a new standard of luxury. Our dedicated team is here to anticipate your every need and curate unforgettable moments."
        image="/images/concierge-hero.jpg"
      />
      
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">Curated For You</h2>
            <p className="text-lg text-neutral-600">
              Beyond the keys to extraordinary homes, Akhaya Escapes provides access to a world of exclusive services. Let us transform your stay into a truly bespoke journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <InfoCard 
              title="Private Dining"
              description="Savor exquisite meals prepared by world-class private chefs in the comfort of your escape."
              icon={<Coffee className="w-6 h-6" />}
              variant="light"
            />
            <InfoCard 
              title="Luxury Transport"
              description="Seamless arrivals and departures with our premium chauffeur and helicopter transfer network."
              icon={<Plane className="w-6 h-6" />}
              variant="dark"
            />
            <InfoCard 
              title="Exclusive Experiences"
              description="From private yacht charters to VIP access at local venues, we unlock the extraordinary."
              icon={<GlassWater className="w-6 h-6" />}
              variant="light"
            />
            <InfoCard 
              title="Personal Wellness"
              description="In-villa spa treatments, private yoga sessions, and curated wellness programs."
              icon={<HeartHandshake className="w-6 h-6" />}
              variant="dark"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-white px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">How It Works</h2>
            <p className="text-lg text-neutral-600">A seamless process designed around your preferences.</p>
          </div>
          
          <div className="space-y-4">
            <ProcessStep 
              number={1}
              title="The Consultation"
              description="We begin with a personalized discussion to understand your desires, dietary requirements, and the purpose of your journey."
            />
            <ProcessStep 
              number={2}
              title="The Itinerary"
              description="Our experts craft a bespoke itinerary, proposing tailored experiences and coordinating all necessary arrangements."
            />
            <ProcessStep 
              number={3}
              title="The Execution"
              description="From the moment you arrive until your departure, our team ensures flawless execution of every detail behind the scenes."
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#1E1E1E] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif mb-6">Ready to Elevate Your Stay?</h2>
          <p className="text-lg text-neutral-300 mb-10 max-w-2xl mx-auto">
            Contact our concierge team today to begin planning your bespoke Akhaya Escapes experience.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <WhatsAppCTA message="Hello, I would like to inquire about concierge services for my upcoming stay." />
            <span className="text-neutral-500">or</span>
            <Link 
              href="/booking-request"
              className="px-8 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors font-medium"
            >
              Submit a Request
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
