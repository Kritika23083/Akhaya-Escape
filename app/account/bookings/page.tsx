import prisma from "@/lib/db";
import { requireUser } from "@/lib/permissions";
import { BookingStatusCard } from "@/components/account/BookingStatusCard";

export default async function BookingsPage() {
  const session = await requireUser();
  
  const bookings = await prisma.bookingRequest.findMany({
    where: {
      OR: [
        { userId: session.id },
        { email: session.email }
      ]
    },
    include: { stay: true },
    orderBy: { createdAt: "desc" }
  });

  const activeBookings = bookings.filter((b) =>
    ["NEW", "HOST_REVIEW", "AVAILABILITY_CONFIRMED", "PAYMENT_LINK_SENT", "PAID", "CONFIRMED"].includes(b.status)
  );

  const pastBookings = bookings.filter((b) =>
    ["STAY_COMPLETED", "CANCELLED", "REJECTED"].includes(b.status)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-outfit text-3xl md:text-4xl font-bold text-forest-900 mb-2">
          My Bookings
        </h1>
        <p className="text-forest-900/70">
          Track your current requests and past stays.
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-soft border border-sand-100 flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-16 h-16 bg-sand-50 rounded-full flex items-center justify-center mb-4 text-forest-900/40">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-forest-900 mb-2">No bookings yet</h3>
          <p className="text-forest-900/60 mb-6 max-w-md">
            You haven't made any booking requests. Explore our curated properties to start your journey.
          </p>
          <a href="/explore" className="px-6 py-3 bg-forest-900 text-sand-50 rounded-full font-medium hover:bg-forest-800 transition-colors">
            Explore Stays
          </a>
        </div>
      ) : (
        <div className="space-y-10">
          {activeBookings.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-forest-900 border-b border-sand-100 pb-2">Active Trips & Requests</h2>
              <div className="space-y-6">
                {activeBookings.map((booking) => (
                  <BookingStatusCard key={booking.id} booking={booking} />
                ))}
              </div>
            </div>
          )}

          {pastBookings.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-forest-900 border-b border-sand-100 pb-2">Past Stays & Cancellations</h2>
              <div className="space-y-6">
                {pastBookings.map((booking) => (
                  <BookingStatusCard key={booking.id} booking={booking} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
