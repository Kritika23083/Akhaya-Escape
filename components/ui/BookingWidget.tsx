"use client";

import { useState } from "react";
import { Star, Check } from "lucide-react";
import Link from "next/link";
import { PremiumButton } from "./PremiumButton";

interface AddOn {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface BookingWidgetProps {
  stay: {
    slug: string;
    pricePerNight: number;
    rating: number;
    reviews: number;
    addOns: AddOn[];
  };
}

export function BookingWidget({ stay }: BookingWidgetProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const today = new Date().toISOString().split("T")[0];

  const handleAddOnToggle = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  // Calculate nights
  let nights = 1;
  if (checkIn && checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = end.getTime() - start.getTime();
    if (diff > 0) {
      nights = Math.ceil(diff / (1000 * 60 * 60 * 24));
    }
  }

  const baseTotal = stay.pricePerNight * nights;

  const addOnsCost = selectedAddOns.reduce((total, id) => {
    const addon = stay.addOns.find((a) => a.id === id);
    if (!addon) return total;
    return total + addon.price * nights;
  }, 0);

  const subtotal = baseTotal + addOnsCost;
  const taxes = subtotal * 0.18;
  const total = subtotal + taxes;

  const reserveParams = new URLSearchParams({
    destination: stay.slug,
    ...(checkIn && { checkIn }),
    ...(checkOut && { checkOut }),
    guests: guests.toString(),
  });
  selectedAddOns.forEach((id) => reserveParams.append("addons", id));

  return (
    <>
      <div className="sticky top-28 bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] border border-neutral/10 shadow-xl hidden lg:block">
        <div className="flex items-end justify-between mb-8 pb-8 border-b border-neutral/10">
          <div>
            <span className="text-3xl font-serif text-neutral font-medium">
              ₹{stay.pricePerNight.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-neutral/50 font-medium"> / night</span>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1 text-sm font-medium text-neutral">
              <Star className="w-4 h-4 text-primary fill-current" />
              {stay.rating}
            </div>
            <span className="text-xs text-neutral/50 underline">
              {stay.reviews} reviews
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-neutral/5 rounded-2xl border border-neutral/10 relative">
            <label className="block text-xs font-semibold text-neutral/50 uppercase tracking-wider mb-1">
              Check-in
            </label>
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                if (checkOut && new Date(e.target.value) >= new Date(checkOut)) {
                  const nextDay = new Date(e.target.value);
                  nextDay.setDate(nextDay.getDate() + 1);
                  setCheckOut(nextDay.toISOString().split("T")[0]);
                }
              }}
              className="w-full bg-transparent text-sm font-medium text-neutral focus:outline-none"
            />
          </div>
          <div className="p-4 bg-neutral/5 rounded-2xl border border-neutral/10 relative">
            <label className="block text-xs font-semibold text-neutral/50 uppercase tracking-wider mb-1">
              Check-out
            </label>
            <input
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-neutral focus:outline-none"
            />
          </div>
          <div className="col-span-2 p-4 bg-neutral/5 rounded-2xl border border-neutral/10 flex justify-between items-center">
            <div className="w-full">
              <label className="block text-xs font-semibold text-neutral/50 uppercase tracking-wider mb-1">
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-transparent text-sm font-medium text-neutral focus:outline-none appearance-none cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} Guest{num > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {stay.addOns.length > 0 && (
          <div className="mb-8">
            <h4 className="text-sm font-semibold text-neutral mb-3">
              Add Experiences
            </h4>
            <div className="space-y-3">
              {stay.addOns.map((addon) => {
                const isSelected = selectedAddOns.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className="flex items-start gap-3 p-3 rounded-xl border border-neutral/10 cursor-pointer hover:border-primary/50 transition-colors group"
                  >
                    <div
                      className={`mt-1 w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-primary border-primary"
                          : "border-neutral/20 group-hover:border-primary/50"
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-neutral">
                          {addon.name}
                        </span>
                        <span className="text-sm text-primary font-medium">
                          +₹{addon.price.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <span className="text-xs text-neutral/50 block">
                        {addon.description}
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={isSelected}
                      onChange={() => handleAddOnToggle(addon.id)}
                    />
                  </label>
                );
              })}
            </div>
          </div>
        )}

        <div className="space-y-3 mb-8">
          <div className="flex justify-between text-neutral/80 text-sm">
            <span>
              ₹{stay.pricePerNight.toLocaleString("en-IN")} x {nights} night
              {nights > 1 ? "s" : ""}
            </span>
            <span>₹{baseTotal.toLocaleString("en-IN")}</span>
          </div>
          {addOnsCost > 0 && (
            <div className="flex justify-between text-neutral/80 text-sm">
              <span>Experiences</span>
              <span>₹{addOnsCost.toLocaleString("en-IN")}</span>
            </div>
          )}
          <div className="flex justify-between text-neutral/80 text-sm">
            <span className="underline decoration-dotted">Taxes & fees</span>
            <span>₹{taxes.toLocaleString("en-IN")}</span>
          </div>
          <hr className="border-neutral/10 my-4" />
          <div className="flex justify-between text-neutral font-semibold text-lg">
            <span>Total</span>
            <span>₹{total.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <div className="space-y-4">
          <Link
            href={`/booking-request?${reserveParams.toString()}`}
            className="block w-full"
          >
            <PremiumButton className="w-full py-4 text-lg">
              Reserve Stay
            </PremiumButton>
          </Link>
          <PremiumButton
            variant="outline"
            className="w-full py-4 text-lg bg-green-50/50 border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800"
          >
            Chat on WhatsApp
          </PremiumButton>
        </div>

        <p className="mt-6 text-center text-xs text-neutral/50 font-medium">
          No payment charged yet. Availability will be confirmed by Akhaya
          concierge.
        </p>
      </div>

      {/* Mobile Sticky Booking Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-neutral/10 p-4 lg:hidden z-40 flex items-center justify-between shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
        <div>
          <span className="block text-lg font-serif text-neutral font-medium">₹{stay.pricePerNight.toLocaleString('en-IN')}</span>
          <span className="block text-xs text-neutral/50 font-medium">/ night</span>
        </div>
        <Link href={`/booking-request?${reserveParams.toString()}`}>
          <PremiumButton className="px-8">
            Reserve
          </PremiumButton>
        </Link>
      </div>
    </>
  );
}
