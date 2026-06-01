import React from 'react';

export const metadata = {
  title: 'Cancellation Policy | Akhaya Escapes',
};

export default function CancellationPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-neutral-100">
        <h1 className="text-3xl md:text-4xl font-serif text-neutral-900 mb-8">Cancellation Policy</h1>
        
        <div className="prose prose-neutral">
          <p>
            At Akhaya Escapes, we understand that plans can change. Due to the exclusive nature of our properties, our cancellation policy is designed to balance flexibility for our guests with commitments to our property owners.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">Standard Policy</h3>
          <ul>
            <li><strong>Full Refund:</strong> Cancellations made at least 60 days prior to the check-in date will receive a 100% refund of the total booking amount.</li>
            <li><strong>Partial Refund:</strong> Cancellations made between 30 and 59 days prior to the check-in date will receive a 50% refund.</li>
            <li><strong>No Refund:</strong> Cancellations made fewer than 30 days prior to the check-in date are non-refundable.</li>
          </ul>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">Holiday & Peak Season</h3>
          <p>
            Bookings during designated peak seasons or major holidays require a 90-day notice for a full refund. Cancellations within 90 days are non-refundable.
          </p>

          <h3 className="font-serif text-xl mt-8 mb-4 text-neutral-900">Extenuating Circumstances</h3>
          <p>
            In rare cases of severe travel disruption, natural disasters, or global emergencies, we review cancellations on a case-by-case basis. We strongly recommend purchasing comprehensive travel insurance for your trip.
          </p>
        </div>
      </div>
    </main>
  );
}
