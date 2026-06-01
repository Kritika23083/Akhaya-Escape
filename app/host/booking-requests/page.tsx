import prisma from "@/lib/db";
import { requireHost } from "@/lib/permissions";
import { BookingStatusCard } from "@/components/account/BookingStatusCard";

export default async function HostBookingRequestsPage() {
  const session = await requireHost();

  const requests = await prisma.bookingRequest.findMany({
    where: { hostId: session.id },
    include: { stay: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-outfit text-3xl md:text-4xl font-bold text-forest-900 mb-2">
          Booking Requests
        </h1>
        <p className="text-forest-900/70">
          Manage and review incoming booking requests for your properties.
        </p>
      </div>

      {requests.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-soft border border-sand-100 flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-16 h-16 bg-sand-50 rounded-full flex items-center justify-center mb-4 text-forest-900/40">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-forest-900 mb-2">No requests yet</h3>
          <p className="text-forest-900/60 max-w-md">
            You don't have any booking requests for your properties at this time.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {requests.map((request) => (
            <BookingStatusCard key={request.id} booking={request} />
          ))}
        </div>
      )}
    </div>
  );
}
