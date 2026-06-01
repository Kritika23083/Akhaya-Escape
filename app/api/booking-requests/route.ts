import { NextResponse } from "next/server";
import { bookingSchema } from "@/lib/validations/booking";
import prisma from "@/lib/db";
import { z } from "zod";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    const body = await req.json();
    
    // Convert checkIn and checkOut to actual Date objects for Zod schema validation
    // Wait, the zod schema currently expects a string, so we'll let it validate as string,
    // and then pass it to prisma which expects DateTime.
    
    const validatedData = bookingSchema.parse(body);

    const stay = await prisma.stay.findUnique({
      where: { slug: validatedData.staySlug }
    });

    const bookingRequest = await prisma.bookingRequest.create({
      data: {
        stayId: stay?.id,
        staySlug: validatedData.staySlug,
        userId: session?.id,
        hostId: stay?.hostId,
        checkIn: new Date(validatedData.checkIn),
        checkOut: new Date(validatedData.checkOut),
        guests: validatedData.guests,
        firstName: validatedData.firstName,
        lastName: validatedData.lastName,
        email: validatedData.email,
        phone: validatedData.phone,
        specialRequests: validatedData.specialRequests,
      },
    });

    return NextResponse.json({ success: true, data: bookingRequest }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("Booking Error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
