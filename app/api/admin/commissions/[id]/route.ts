import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { commissionOverrideSchema } from "@/lib/validations/commission";
import { recalculateCommission } from "@/lib/commission";
import { z } from "zod";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const validatedData = commissionOverrideSchema.parse(body);

    // Look up the record by its own ID or by bookingId
    const commission = await prisma.commissionRecord.findFirst({
      where: {
        OR: [
          { id: id },
          { bookingId: id }
        ]
      }
    });

    if (!commission) {
      return NextResponse.json({ message: "Commission record not found" }, { status: 404 });
    }

    const updated = await recalculateCommission(commission.bookingId, validatedData);
    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("Admin PATCH Commission Error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
