import prisma from "@/lib/db";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { MessageCircle, Mail, CreditCard, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { BookingStatusUpdate } from "./BookingStatusUpdate";

export default async function BookingDetailPage({ params }: { params: { id: string } }) {
  const booking = await prisma.bookingRequest.findUnique({
    where: { id: params.id },
    include: {
      stay: true,
    }
  });

  if (!booking) {
    notFound();
  }

  // Generate WhatsApp Link
  const waMessage = `Hello ${booking.firstName}, this is the concierge team at Akhaya Escapes. We received your booking request for ${booking.stay?.name || booking.staySlug} from ${format(booking.checkIn, "MMM d")} to ${format(booking.checkOut, "MMM d")}. We are confirming availability now.`;
  const waLink = `https://wa.me/${booking.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(waMessage)}`;

  // Generate Email Link
  const emailSubject = `Update on your Akhaya Escapes Booking Request - ${booking.stay?.name || booking.staySlug}`;
  const emailBody = `Dear ${booking.firstName},\n\nThank you for choosing Akhaya Escapes.\n\nWe are currently reviewing your request for ${booking.stay?.name || booking.staySlug} for the dates ${format(booking.checkIn, "MMM d, yyyy")} - ${format(booking.checkOut, "MMM d, yyyy")}.\n\nWe will get back to you shortly regarding availability and the next steps for securing your reservation.\n\nWarm regards,\nThe Akhaya Concierge Team`;
  const mailtoLink = `mailto:${booking.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/admin/bookings" className="text-[#C86744] hover:text-[#e0754e] flex items-center gap-2 text-sm mb-6">
        <ChevronLeft className="w-4 h-4" /> Back to Bookings
      </Link>

      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-light tracking-wide mb-2">Booking Request Details</h1>
          <p className="text-neutral-400">Request ID: {booking.id}</p>
        </div>
        <div className="flex gap-3">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-4 py-2 rounded-md font-medium hover:bg-[#1ebe57] transition-colors flex items-center gap-2 text-sm">
            <MessageCircle className="w-4 h-4" /> WhatsApp Guest
          </a>
          <a href={mailtoLink} className="bg-neutral-800 text-white px-4 py-2 rounded-md font-medium hover:bg-neutral-700 transition-colors flex items-center gap-2 text-sm border border-white/10">
            <Mail className="w-4 h-4" /> Email Guest
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Guest Details */}
        <div className="bg-neutral-900 border border-white/10 rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-medium text-white border-b border-white/10 pb-2">Guest Information</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-neutral-500 mb-1">Name</p>
              <p className="text-white">{booking.firstName} {booking.lastName}</p>
            </div>
            <div>
              <p className="text-neutral-500 mb-1">Email</p>
              <p className="text-white">{booking.email}</p>
            </div>
            <div>
              <p className="text-neutral-500 mb-1">Phone</p>
              <p className="text-white">{booking.phone}</p>
            </div>
            <div>
              <p className="text-neutral-500 mb-1">Guests</p>
              <p className="text-white">{booking.guests}</p>
            </div>
            <div className="col-span-2">
              <p className="text-neutral-500 mb-1">Special Requests</p>
              <p className="text-white bg-neutral-950 p-3 rounded border border-white/5">{booking.specialRequests || "None"}</p>
            </div>
          </div>
        </div>

        {/* Stay Details */}
        <div className="bg-neutral-900 border border-white/10 rounded-xl p-6 space-y-4">
          <h3 className="text-lg font-medium text-white border-b border-white/10 pb-2">Stay Details</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="col-span-2">
              <p className="text-neutral-500 mb-1">Property</p>
              <p className="text-white text-base font-medium">{booking.stay?.name || booking.staySlug}</p>
            </div>
            <div>
              <p className="text-neutral-500 mb-1">Check In</p>
              <p className="text-white">{format(booking.checkIn, "MMM d, yyyy")}</p>
            </div>
            <div>
              <p className="text-neutral-500 mb-1">Check Out</p>
              <p className="text-white">{format(booking.checkOut, "MMM d, yyyy")}</p>
            </div>
            <div>
              <p className="text-neutral-500 mb-1">Status</p>
              <p className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                booking.status === "PENDING" ? "bg-yellow-500/20 text-yellow-400" :
                booking.status === "APPROVED" ? "bg-green-500/20 text-green-400" :
                "bg-neutral-500/20 text-neutral-400"
              }`}>
                {booking.status}
              </p>
            </div>
            <div>
              <p className="text-neutral-500 mb-1">Submitted</p>
              <p className="text-white">{format(booking.createdAt, "MMM d, yyyy")}</p>
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="bg-neutral-900 border border-white/10 rounded-xl p-6 space-y-4 col-span-1 md:col-span-2">
          <h3 className="text-lg font-medium text-white border-b border-white/10 pb-2 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#C86744]" /> 
            Booking Action & Payment Workflow
          </h3>
          <p className="text-sm text-neutral-400">
            Akhaya Product Rule: Availability must be verified before payment. Generate a payment link from Razorpay (or your payment gateway) and paste it below when approving the request.
          </p>
          
          <BookingStatusUpdate 
            bookingId={booking.id} 
            currentStatus={booking.status} 
            paymentLink={booking.paymentLink || ""} 
          />
        </div>
      </div>
    </div>
  );
}
