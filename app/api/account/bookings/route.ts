import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireUser } from "@/lib/permissions";

export async function GET(req: Request) {
  try {
    const session = await requireUser();
    const bookings = await prisma.bookingRequest.findMany({
      where: {
        OR: [
          { userId: session.id },
          { email: session.email }
        ]
      },
      include: { stay: true },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
}
