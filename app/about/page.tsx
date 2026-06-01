import React from 'react';
import { PageHero } from '@/components/pages/PageHero';
import { InfoCard } from '@/components/pages/InfoCard';
import { Shield, Star, Globe } from 'lucide-react';
import Image from 'next/image';

export const metadata = {
  title: 'About Us | Akhaya Escapes',
  description: 'Learn about the vision and standards behind Akhaya Escapes, your premier destination for luxury vacation rentals.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      <PageHero 
        title="Our Story"
        subtitle="Redefining luxury travel through curated homes and unparalleled service."
        image="/images/about-hero.jpg"
      />
      
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg prose-neutral mx-auto">
            <h2 className="text-3xl font-serif text-neutral-900 mb-6 text-center">The Akhaya Vision</h2>
            <p className="text-neutral-600 mb-6 text-center">
              Akhaya Escapes was born from a simple realization: the luxury travel market was saturated with inconsistency. Travelers seeking premium experiences were often met with unpredictable quality and impersonal service.
            </p>
            <p className="text-neutral-600 mb-12 text-center">
              We set out to create a sanctuary of reliability. Every property in our collection is hand-selected and rigorously inspected to meet our exacting standards. But we didn't stop at the homes. We built a dedicated concierge team to ensure every moment of your stay is effortlessly exceptional.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Star className="w-8 h-8 text-[#C86744]" />
              </div>
              <h3 className="font-serif text-xl mb-3">150-Point Standard</h3>
              <p className="text-neutral-600 text-sm">Every home undergoes a rigorous inspection before it joins our collection.</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Shield className="w-8 h-8 text-[#C86744]" />
              </div>
              <h3 className="font-serif text-xl mb-3">Verified Quality</h3>
              <p className="text-neutral-600 text-sm">We personally visit and verify every listing. No surprises, just luxury.</p>
            </div>
            <div className="text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Globe className="w-8 h-8 text-[#C86744]" />
              </div>
              <h3 className="font-serif text-xl mb-3">Global Curation</h3>
              <p className="text-neutral-600 text-sm">Finding the most exceptional properties in the world's most desirable destinations.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px] rounded-3xl overflow-hidden">
              {/* Fallback color if image is not present */}
              <div className="absolute inset-0 bg-neutral-200" />
              <Image 
                src="/images/about-team.jpg" 
                alt="The Akhaya Escapes Team" 
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover relative z-10"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-6">Dedicated to the Extraordinary</h2>
              <p className="text-lg text-neutral-600 mb-6">
                Our team consists of hospitality veterans, luxury real estate experts, and passionate travelers. We bring decades of combined experience from the world's finest hotels and private members' clubs.
              </p>
              <p className="text-lg text-neutral-600">
                We believe that true luxury is invisible. It's the anticipation of a need before it's spoken, the seamless execution of complex logistics, and the peace of mind that comes from knowing every detail is handled. This is the Akhaya standard.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
