import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireTraveller } from "@/lib/permissions";
import { cancellationSchema } from "@/lib/validations/cancellation";
import { z } from "zod";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireTraveller();
    const { id: bookingId } = await params;
    const body = await req.json();
    const validatedData = cancellationSchema.parse(body);

    const booking = await prisma.bookingRequest.findUnique({
      where: { id: bookingId }
    });

    if (!booking) {
      return NextResponse.json({ message: "Booking request not found" }, { status: 404 });
    }

    // Verify ownership (only the user who booked it can cancel, unless admin)
    if (session.role !== "ADMIN" && booking.userId !== session.id) {
      return NextResponse.json({ message: "Not authorized to cancel this booking" }, { status: 403 });
    }

    if (booking.status === "CANCELLED") {
      return NextResponse.json({ message: "Booking is already cancelled" }, { status: 400 });
    }

    // Create CancellationRequest and RefundRecord (in SQLite, we do it in a transaction or sequential operations)
    const result = await prisma.$transaction(async (tx) => {
      const cancelReq = await tx.cancellationRequest.create({
        data: {
          bookingId,
          requestedById: session.id,
          reason: validatedData.reason,
          status: "PENDING",
        }
      });

      const refundRec = await tx.refundRecord.create({
        data: {
          cancellationRequestId: cancelReq.id,
          bookingId,
          amount: booking.totalAmount || 0,
          status: "PENDING",
        }
      });

      // Update booking request status to show cancellation is pending (or let admin approve first)
      // Standard practice: keep booking active, but mark it under cancellation request
      // Let's update booking request status to "CANCELLED" or keep it as is until admin approval.
      // The prompt says: "Travellers can request cancellations... Admin can manage cancellation/refund workflow".
      // So we keep booking status but create the pending cancellation request.

      return { cancelReq, refundRec };
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("Booking cancellation POST error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
