import { requireHost } from "@/lib/permissions";
import prisma from "@/lib/db";
import { Building, Bell, CalendarCheck, CheckCircle } from "lucide-react";

export default async function HostDashboard() {
  const session = await requireHost();

  const staysCount = await prisma.stay.count({
    where: { hostId: session.id }
  });

  const publishedStaysCount = await prisma.stay.count({
    where: { hostId: session.id, approvalStatus: "APPROVED", status: "ACTIVE" }
  });

  const pendingRequestsCount = await prisma.bookingRequest.count({
    where: { hostId: session.id, status: "NEW" }
  });

  const confirmedBookingsCount = await prisma.bookingRequest.count({
    where: { hostId: session.id, status: "CONFIRMED" }
  });

  const recentRequests = await prisma.bookingRequest.findMany({
    where: { hostId: session.id },
    orderBy: { createdAt: "desc" },
    take: 5,
    include: { stay: { select: { name: true } } }
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-neutral">Welcome back, {session.name || "Host"}</h1>
        <p className="text-neutral/60 mt-1">Here's what's happening with your properties today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-neutral/10 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral/60">Total Stays</p>
              <p className="text-2xl font-serif text-neutral">{staysCount}</p>
            </div>
          </div>
          <p className="text-xs text-neutral/50 font-medium">{publishedStaysCount} currently published</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-neutral/10 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-600">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral/60">New Requests</p>
              <p className="text-2xl font-serif text-neutral">{pendingRequestsCount}</p>
            </div>
          </div>
          <p className="text-xs text-neutral/50 font-medium">Needs your availability check</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-neutral/10 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral/60">Confirmed</p>
              <p className="text-2xl font-serif text-neutral">{confirmedBookingsCount}</p>
            </div>
          </div>
          <p className="text-xs text-neutral/50 font-medium">Upcoming bookings</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-neutral/10 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-600">
              <CalendarCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral/60">Calendar</p>
              <p className="text-2xl font-serif text-neutral">Active</p>
            </div>
          </div>
          <p className="text-xs text-neutral/50 font-medium">Keep dates updated</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-neutral/10 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-neutral/10 flex justify-between items-center">
          <h2 className="font-serif text-xl text-neutral">Recent Booking Requests</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral/5 text-xs uppercase tracking-widest text-neutral/50 font-semibold border-b border-neutral/10">
                <th className="p-4">Guest</th>
                <th className="p-4">Property</th>
                <th className="p-4">Dates</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentRequests.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-neutral/50">
                    No recent booking requests found.
                  </td>
                </tr>
              ) : (
                recentRequests.map((req) => (
                  <tr key={req.id} className="border-b border-neutral/10 last:border-0 hover:bg-neutral/5 transition-colors">
                    <td className="p-4 font-medium text-neutral">{req.firstName} {req.lastName}</td>
                    <td className="p-4 text-neutral/70">{req.stay?.name || req.staySlug}</td>
                    <td className="p-4 text-neutral/70">
                      {new Date(req.checkIn).toLocaleDateString()} - {new Date(req.checkOut).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider
                        ${req.status === 'NEW' ? 'bg-amber-100 text-amber-800' : ''}
                        ${req.status === 'APPROVED' || req.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' : ''}
                        ${req.status !== 'NEW' && req.status !== 'APPROVED' && req.status !== 'CONFIRMED' ? 'bg-neutral-100 text-neutral-800' : ''}
                      `}>
                        {req.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
