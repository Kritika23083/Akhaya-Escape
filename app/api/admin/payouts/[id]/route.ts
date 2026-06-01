import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const { status, notes } = body;

    const batch = await prisma.payoutBatch.findUnique({
      where: { id },
      include: { items: true }
    });

    if (!batch) {
      return NextResponse.json({ message: "Payout batch not found" }, { status: 404 });
    }

    const updateData: any = {};
    if (status !== undefined) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;

    const result = await prisma.$transaction(async (tx) => {
      const updatedBatch = await tx.payoutBatch.update({
        where: { id },
        data: updateData,
        include: {
          items: {
            include: { host: true, booking: { include: { stay: true } } }
          }
        }
      });

      // If batch marked as PAID, update all items inside to PAID status
      if (status === "PAID") {
        await tx.payoutItem.updateMany({
          where: { batchId: id },
          data: { status: "PAID" }
        });
      }

      return updatedBatch;
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("PATCH Payout Batch Error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
