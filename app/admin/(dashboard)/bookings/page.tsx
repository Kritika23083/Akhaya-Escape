import prisma from "@/lib/db";
import { format } from "date-fns";

export default async function BookingsPage() {
  const bookings = await prisma.bookingRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-light tracking-wide mb-2">Booking Requests</h1>
          <p className="text-neutral-400">Manage all incoming stay requests.</p>
        </div>
      </div>

      <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white/5 border-b border-white/10 text-neutral-400">
              <tr>
                <th className="px-6 py-4 font-medium">Guest</th>
                <th className="px-6 py-4 font-medium">Stay</th>
                <th className="px-6 py-4 font-medium">Dates</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Submitted</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{booking.firstName} {booking.lastName}</div>
                    <div className="text-neutral-500 text-xs">{booking.email}</div>
                  </td>
                  <td className="px-6 py-4 text-white capitalize">{booking.staySlug.replace("-", " ")}</td>
                  <td className="px-6 py-4">
                    <div className="text-white">{format(booking.checkIn, "MMM d")} - {format(booking.checkOut, "MMM d, yyyy")}</div>
                    <div className="text-neutral-500 text-xs">{booking.guests} Guests</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      booking.status === "PENDING" ? "bg-yellow-500/20 text-yellow-400" :
                      booking.status === "APPROVED" ? "bg-green-500/20 text-green-400" :
                      "bg-neutral-500/20 text-neutral-400"
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-400 text-xs">
                    {format(booking.createdAt, "MMM d, yyyy")}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a href={`/admin/bookings/${booking.id}`} className="text-[#C86744] hover:text-[#e0754e] text-sm font-medium">View</a>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-neutral-500">
                    No booking requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
