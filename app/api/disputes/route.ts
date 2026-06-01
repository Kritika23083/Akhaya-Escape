import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getSession } from "@/lib/auth";
import { disputeCreateSchema } from "@/lib/validations/dispute";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = disputeCreateSchema.parse(body);

    const booking = await prisma.bookingRequest.findUnique({
      where: { id: validatedData.bookingId },
      include: { stay: true }
    });

    if (!booking) {
      return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    }

    // Verify user is either the traveller or the host of the booking
    const isTraveller = booking.userId === session.id;
    const isHost = booking.hostId === session.id;

    if (!isTraveller && !isHost && session.role !== "ADMIN") {
      return NextResponse.json({ message: "Not authorized to dispute this booking" }, { status: 403 });
    }

    const raisedByType = isTraveller ? "TRAVELLER" : isHost ? "HOST" : "ADMIN";

    const dispute = await prisma.dispute.create({
      data: {
        bookingId: validatedData.bookingId,
        raisedById: session.id,
        raisedByType,
        reason: validatedData.reason,
        details: validatedData.details,
        status: "OPEN",
      },
      include: { booking: { include: { stay: true } } }
    });

    return NextResponse.json(dispute, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("POST Dispute Error:", error);
    return NextResponse.json({ message: "Error occurred" }, { status: 500 });
  }
}
