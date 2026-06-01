import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/db";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    if (!signature) {
      return NextResponse.json({ error: "Missing signature" }, { status: 400 });
    }

    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!secret) {
      console.error("RAZORPAY_WEBHOOK_SECRET is not set");
      // Even if secret is not set, we shouldn't expose it. We return 500.
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(rawBody)
      .digest("hex");

    if (expectedSignature !== signature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event = JSON.parse(rawBody);

    // Handle both payment links and direct orders
    if (event.event === "payment_link.paid" || event.event === "payment.captured") {
      const paymentEntity = event.payload.payment?.entity;
      const paymentLinkEntity = event.payload.payment_link?.entity;
      
      const referenceId = paymentLinkEntity?.reference_id;
      const orderId = paymentEntity?.order_id;
      
      let booking = null;

      if (referenceId) {
        booking = await prisma.bookingRequest.findUnique({
          where: { id: referenceId }
        });
      } else if (orderId) {
        booking = await prisma.bookingRequest.findFirst({
          where: { orderId: orderId }
        });
      }

      if (booking && booking.status !== "PAID" && booking.status !== "CONFIRMED") {
        const paymentId = paymentEntity?.id || paymentLinkEntity?.id || "WEBHOOK-PAY-" + booking.id;

        await prisma.bookingRequest.update({
          where: { id: booking.id },
          data: {
            status: "PAID",
            paymentPaidAt: new Date(),
            paymentId,
          }
        });

        await prisma.activityLog.create({
          data: {
            entityType: "BOOKING",
            entityId: booking.id,
            action: "PAYMENT_RECEIVED",
            metadata: JSON.stringify({ event: event.event, paymentId: paymentEntity?.id })
          }
        });
        
        // Confirm booking payment details (commission generation & traveler email)
        const { confirmBookingPayment } = await import("@/lib/commission");
        await confirmBookingPayment(booking.id, paymentId);
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
