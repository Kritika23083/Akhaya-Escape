import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    const body = await req.json();

    const ticket = await prisma.supportTicket.create({
      data: {
        userId: session?.id,
        bookingRequestId: body.bookingRequestId || null,
        name: body.name,
        email: body.email,
        phone: body.phone,
        category: body.category,
        message: body.message,
        status: "OPEN",
        priority: "MEDIUM", // We can add logic to set HIGH for cancellations etc.
      }
    });

    return NextResponse.json({ success: true, ticket });
  } catch (error) {
    console.error("Support ticket error:", error);
    return NextResponse.json({ success: false, message: "Failed to create ticket" }, { status: 500 });
  }
}
