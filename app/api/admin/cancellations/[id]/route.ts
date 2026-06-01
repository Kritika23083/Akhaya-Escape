import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const { status, refundStatus, refundAmount } = body;

    if (!status || !["APPROVED", "REJECTED"].includes(status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 });
    }

    const cancelReq = await prisma.cancellationRequest.findUnique({
      where: { id },
      include: { refundRecord: true, booking: true }
    });

    if (!cancelReq) {
      return NextResponse.json({ message: "Cancellation request not found" }, { status: 404 });
    }

    const result = await prisma.$transaction(async (tx) => {
      // Update CancellationRequest
      const updatedCancel = await tx.cancellationRequest.update({
        where: { id },
        data: {
          status,
          approvedById: session.id,
          resolvedAt: new Date(),
        }
      });

      // Update Booking status
      if (status === "APPROVED") {
        await tx.bookingRequest.update({
          where: { id: cancelReq.bookingId },
          data: { status: "CANCELLED" }
        });
      }

      // Update RefundRecord if exists
      if (cancelReq.refundRecord) {
        await tx.refundRecord.update({
          where: { id: cancelReq.refundRecord.id },
          data: {
            status: status === "APPROVED" ? (refundStatus || "PROCESSED") : "FAILED",
            amount: refundAmount !== undefined ? refundAmount : cancelReq.refundRecord.amount,
          }
        });
      }

      return updatedCancel;
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Admin PATCH cancellation error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
