import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireUser } from "@/lib/permissions";

export async function POST(req: Request) {
  try {
    const session = await requireUser();
    const { stayId, bookingRequestId, rating, title, comment } = await req.json();

    if (!rating || !comment) {
      return NextResponse.json({ message: "Rating and comment are required." }, { status: 400 });
    }

    const booking = await prisma.bookingRequest.findUnique({
      where: { id: bookingRequestId }
    });

    if (!booking || booking.userId !== session.id || booking.status !== "STAY_COMPLETED") {
      return NextResponse.json({ message: "Forbidden or invalid booking." }, { status: 403 });
    }

    const review = await prisma.review.create({
      data: {
        stayId,
        bookingRequestId,
        userId: session.id,
        rating,
        title,
        comment,
        approved: false // Requires admin approval
      }
    });

    return NextResponse.json({ success: true, review }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
