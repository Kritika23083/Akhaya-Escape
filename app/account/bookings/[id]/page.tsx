import { requireTraveller, canViewBookingRequest } from "@/lib/permissions";
import prisma from "@/lib/db";
import { notFound } from "next/navigation";
import { BookingTimeline, BookingStatus } from "@/components/booking/BookingTimeline";
import Link from "next/link";
import { ArrowLeft, ExternalLink, MessageCircle } from "lucide-react";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { CancellationManager } from "@/components/account/CancellationManager";

export default async function BookingDetailPage(
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const session = await requireTraveller();

  const booking = await prisma.bookingRequest.findUnique({
    where: { id: params.id },
    include: {
      stay: true,
      cancellationRequest: {
        include: { refundRecord: true }
      }
    }
  });

  if (!booking || !(await canViewBookingRequest(booking.userId, booking.hostId))) {
    notFound();
  }

  const startDate = new Date(booking.checkIn);
  const endDate = new Date(booking.checkOut);
  const nights = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <Link href="/account/bookings" className="inline-flex items-center gap-2 text-neutral/60 hover:text-neutral mb-8 transition">
        <ArrowLeft className="w-4 h-4" />
        Back to Bookings
      </Link>

      <div className="bg-white rounded-3xl p-8 border border-neutral/10 shadow-sm mb-8">
        <h1 className="text-2xl font-serif text-neutral mb-2">Booking at {booking.stay?.name || booking.staySlug}</h1>
        <p className="text-neutral/60 mb-8">Booking Reference: {booking.id}</p>

        <BookingTimeline status={booking.status as BookingStatus} />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 border border-neutral/10 shadow-sm">
          <h2 className="text-xl font-serif text-neutral mb-6">Stay Details</h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-neutral/50 mb-1">Dates</p>
              <p className="font-medium text-neutral">
                {startDate.toLocaleDateString()} – {endDate.toLocaleDateString()} ({nights} nights)
              </p>
            </div>
            <div>
              <p className="text-sm text-neutral/50 mb-1">Guests</p>
              <p className="font-medium text-neutral">{booking.guests} Guests</p>
            </div>
            {booking.totalAmount && (
              <div>
                <p className="text-sm text-neutral/50 mb-1">Total Amount (incl. taxes)</p>
                <p className="font-medium text-neutral">₹{booking.totalAmount.toLocaleString()}</p>
              </div>
            )}
            
            {booking.status === "PAYMENT_LINK_SENT" && booking.paymentLink && (
              <div className="pt-4 border-t border-neutral/10">
                <a href={booking.paymentLink} target="_blank" rel="noopener noreferrer">
                  <PremiumButton className="w-full justify-center">
                    Pay Now <ExternalLink className="w-4 h-4 ml-2" />
                  </PremiumButton>
                </a>
              </div>
            )}
            
            {booking.status === "STAY_COMPLETED" && (
              <div className="pt-4 border-t border-neutral/10">
                <Link href={`/account/bookings/${booking.id}/review`}>
                  <PremiumButton variant="outline" className="w-full justify-center">
                    Leave a Review
                  </PremiumButton>
                </Link>
              </div>
            )}

            <CancellationManager
              bookingId={booking.id}
              totalAmount={booking.totalAmount || 0}
              status={booking.status}
              cancellationRequest={booking.cancellationRequest}
            />
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-neutral/10 shadow-sm flex flex-col">
          <h2 className="text-xl font-serif text-neutral mb-6">Support & Contact</h2>
          
          <div className="flex-1 space-y-4">
            <p className="text-neutral/70">
              Need help with this booking? Our concierge and support team is here to help.
            </p>
            
            <Link href="/support" className="block">
              <PremiumButton variant="outline" className="w-full justify-center">
                Contact Support
              </PremiumButton>
            </Link>

            <a 
              href={`https://wa.me/919999999999?text=Hi Akhaya Escapes, I need help with booking ${booking.id}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block"
            >
              <PremiumButton className="w-full justify-center bg-green-600 hover:bg-green-700 text-white border-transparent">
                WhatsApp Support <MessageCircle className="w-4 h-4 ml-2" />
              </PremiumButton>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
