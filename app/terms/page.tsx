import React from 'react';

export const metadata = {
  title: 'Terms of Service | Akhaya Escapes',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-neutral-100">
        <h1 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-8">Terms of Service</h1>
        
        <div className="prose prose-neutral">
          <p>Last updated: October 2023</p>

          <p>
            Welcome to Akhaya Escapes. These Terms of Service govern your use of our website and services. By accessing our platform, you agree to comply with these terms.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">1. Acceptance of Terms</h3>
          <p>
            By booking a property or using our concierge services, you form a legally binding contract with Akhaya Escapes and the respective property owners.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">2. Booking and Payments</h3>
          <p>
            All bookings require a deposit as outlined during the checkout process. Final payment is typically due 60 days before arrival. We reserve the right to cancel bookings if payment is not received.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">3. Guest Responsibilities</h3>
          <p>
            Guests are expected to treat properties with respect. Parties, unauthorized events, and exceeding the maximum occupancy are strictly prohibited and may result in immediate eviction without refund.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">4. Liability</h3>
          <p>
            Akhaya Escapes acts as an agent for property owners. While we rigorously inspect every property, we cannot be held liable for unforeseen issues outside our control, such as utility outages or extreme weather.
          </p>
        </div>
      </div>
    </main>
  );
}
