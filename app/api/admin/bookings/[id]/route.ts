import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { updateStatusSchema } from "@/lib/validations/admin";
import { getSession } from "@/lib/auth";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { status, paymentLink } = body;

    const booking = await prisma.bookingRequest.update({
      where: { id },
      data: { 
        status: status,
        paymentLink: paymentLink || null
      },
    });

    return NextResponse.json({ success: true, data: booking });
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
