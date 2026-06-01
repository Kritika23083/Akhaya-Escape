import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { disputeResolveSchema } from "@/lib/validations/dispute";
import { z } from "zod";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const validatedData = disputeResolveSchema.parse(body);

    const dispute = await prisma.dispute.findUnique({
      where: { id }
    });

    if (!dispute) {
      return NextResponse.json({ message: "Dispute not found" }, { status: 404 });
    }

    const updated = await prisma.dispute.update({
      where: { id },
      data: {
        status: validatedData.status,
        resolutionNotes: validatedData.resolutionNotes,
        resolvedById: session.id,
        resolvedAt: new Date(),
      },
      include: {
        booking: {
          include: { stay: true }
        }
      }
    });

    return NextResponse.json(updated);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("Admin PATCH Dispute Error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
