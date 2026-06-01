import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = await req.json();

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body.toString())
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature;

    if (!isAuthentic) {
      return NextResponse.json({ success: false, message: "Invalid Signature" }, { status: 400 });
    }

    // Update booking status
    await prisma.bookingRequest.update({
      where: { id: bookingId },
      data: {
        status: "PAID",
        paymentId: razorpay_payment_id,
      },
    });

    // Confirm booking payment details (commission generation & traveler email)
    const { confirmBookingPayment } = await import("@/lib/commission");
    await confirmBookingPayment(bookingId, razorpay_payment_id);

    return NextResponse.json({ success: true, message: "Payment verified successfully" });
  } catch (error: any) {
    console.error("Razorpay Verification Error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
