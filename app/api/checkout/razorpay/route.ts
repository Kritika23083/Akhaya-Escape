import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import prisma from "@/lib/db";
import { bookingSchema } from "@/lib/validations/booking";
import { getSession } from "@/lib/auth";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: Request) {
  try {
    const session = await getSession();
    const body = await req.json();
    
    const validatedData = bookingSchema.parse(body);

    const stay = await prisma.stay.findUnique({
      where: { slug: validatedData.staySlug }
    });

    if (!stay) {
      return NextResponse.json({ success: false, message: "Stay not found" }, { status: 404 });
    }

    // Calculate nights
    const start = new Date(validatedData.checkIn);
    const end = new Date(validatedData.checkOut);
    const nights = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));

    const baseAmount = stay.pricePerNight * nights;
    const totalAmount = baseAmount * 1.18; // Adding 18% tax
    
    const amountInPaise = Math.round(totalAmount * 100);

    const options = {
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    const bookingRequest = await prisma.bookingRequest.create({
      data: {
        stayId: stay.id,
        staySlug: validatedData.staySlug,
        userId: session?.id,
        hostId: stay.hostId,
        checkIn: new Date(validatedData.checkIn),
        checkOut: new Date(validatedData.checkOut),
        guests: validatedData.guests,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        email: validatedData.email,
        phone: validatedData.phone,
        specialRequests: validatedData.specialRequests,
        status: "NEW",
        totalAmount: totalAmount,
        orderId: order.id,
      },
    });

    return NextResponse.json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      orderId: order.id,
      bookingId: bookingRequest.id,
    });
  } catch (error: any) {
    console.error("Razorpay Checkout Error:", error);
    return NextResponse.json({ success: false, message: error.message || "Failed to initialize checkout" }, { status: 500 });
  }
}
