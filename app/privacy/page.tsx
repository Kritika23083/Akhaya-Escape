import React from 'react';

export const metadata = {
  title: 'Privacy Policy | Akhaya Escapes',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-neutral-100">
        <h1 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-8">Privacy Policy</h1>
        
        <div className="prose prose-neutral">
          <p>Last updated: October 2023</p>

          <p>
            Akhaya Escapes ("we," "our," or "us") is committed to protecting your privacy and ensuring your personal information is handled securely and discreetly.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">1. Information We Collect</h3>
          <p>
            We collect information you provide directly to us, including your name, contact details, payment information, and preferences regarding your travel arrangements. We also collect usage data when you interact with our website.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">2. How We Use Your Information</h3>
          <p>
            We use your information to facilitate bookings, personalize your concierge experience, communicate with you, and improve our services. We do not sell your personal data to third parties.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">3. Data Security</h3>
          <p>
            We employ enterprise-grade security measures to protect your personal and financial information. Payment processing is handled by secure, PCI-compliant third-party vendors.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">4. Discretion</h3>
          <p>
            Given the nature of our clientele, we maintain strict confidentiality regarding guest identities, locations, and itineraries.
          </p>
        </div>
      </div>
    </main>
  );
}
