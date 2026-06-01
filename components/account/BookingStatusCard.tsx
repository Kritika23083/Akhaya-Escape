import React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { MapPin, Calendar, Users, ExternalLink } from "lucide-react";

interface BookingProps {
  booking: any;
}

export function BookingStatusCard({ booking }: BookingProps) {
  const stay = booking.stay;

  const getStatusDisplay = (status: string) => {
    switch (status) {
      case "NEW": return { label: "Request Received", class: "bg-blue-100 text-blue-800" };
      case "HOST_REVIEW": return { label: "Under Review", class: "bg-yellow-100 text-yellow-800" };
      case "AVAILABILITY_CONFIRMED": return { label: "Availability Confirmed", class: "bg-indigo-100 text-indigo-800" };
      case "PAYMENT_LINK_SENT": return { label: "Payment Required", class: "bg-orange-100 text-orange-800" };
      case "PAID": return { label: "Paid", class: "bg-green-100 text-green-800" };
      case "CONFIRMED": return { label: "Confirmed", class: "bg-green-100 text-green-800" };
      case "STAY_COMPLETED": return { label: "Completed", class: "bg-gray-100 text-gray-800" };
      case "CANCELLED": return { label: "Cancelled", class: "bg-red-100 text-red-800" };
      case "REJECTED": return { label: "Rejected", class: "bg-red-100 text-red-800" };
      default: return { label: status, class: "bg-gray-100 text-gray-800" };
    }
  };

  const statusInfo = getStatusDisplay(booking.status);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-soft border border-sand-100 hover:shadow-hover transition-shadow">
      <div className="flex flex-col md:flex-row gap-6">
        {stay && stay.images && JSON.parse(stay.images).length > 0 ? (
          <div className="w-full md:w-48 h-48 md:h-auto rounded-xl overflow-hidden flex-shrink-0">
            <img 
              src={JSON.parse(stay.images)[0]} 
              alt={stay.name} 
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-full md:w-48 h-48 md:h-auto rounded-xl bg-sand-100 flex-shrink-0 flex items-center justify-center">
            <span className="text-forest-900/40">No image</span>
          </div>
        )}

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-outfit text-xl font-bold text-forest-900">
                {stay ? stay.name : "Custom Request"}
              </h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.class}`}>
                {statusInfo.label}
              </span>
            </div>
            
            <div className="flex items-center gap-2 text-forest-900/60 text-sm mb-4">
              <MapPin className="w-4 h-4" />
              <span>{stay ? `${stay.location}, ${stay.city}` : "Location pending"}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="flex flex-col gap-1 text-sm">
                <div className="flex items-center gap-2 text-forest-900/60">
                  <Calendar className="w-4 h-4" />
                  <span>Dates</span>
                </div>
                <p className="font-medium text-forest-900">
                  {format(new Date(booking.checkIn), "MMM d")} - {format(new Date(booking.checkOut), "MMM d, yyyy")}
                </p>
              </div>
              <div className="flex flex-col gap-1 text-sm">
                <div className="flex items-center gap-2 text-forest-900/60">
                  <Users className="w-4 h-4" />
                  <span>Guests</span>
                </div>
                <p className="font-medium text-forest-900">{booking.guests} Guests</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 items-center justify-between pt-4 border-t border-sand-100">
            <div className="text-sm">
              <span className="text-forest-900/60">Total Amount: </span>
              <span className="font-semibold text-forest-900">
                {booking.totalAmount ? `₹${booking.totalAmount.toLocaleString()}` : "Pending calculation"}
              </span>
            </div>

            <div className="flex gap-3">
              {booking.paymentLink && booking.status === "PAYMENT_LINK_SENT" && (
                <a 
                  href={booking.paymentLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-forest-900 text-sand-50 rounded-full text-sm font-medium hover:bg-forest-800 transition-colors flex items-center gap-2"
                >
                  Pay Now <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <Link 
                href={`/account/bookings/${booking.id}`}
                className="px-4 py-2 bg-forest-900 text-sand-50 rounded-full text-sm font-medium hover:bg-forest-800 transition-colors"
              >
                Manage Booking
              </Link>
              {stay && (
                <Link 
                  href={`/stays/${stay.slug}`}
                  className="px-4 py-2 border border-forest-900 text-forest-900 rounded-full text-sm font-medium hover:bg-sand-50 transition-colors"
                >
                  View Stay
                </Link>
              )}
              {booking.status === "STAY_COMPLETED" && (
                <Link 
                  href={`/account/bookings/${booking.id}/review`}
                  className="px-4 py-2 bg-forest-900 text-sand-50 rounded-full text-sm font-medium hover:bg-forest-800 transition-colors"
                >
                  Write Review
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
