import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { addDays } from "date-fns";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin();
    const { id } = await params;
    const body = await req.json();
    const { status, durationDays } = body;

    const currentUpgrade = await prisma.listingUpgrade.findUnique({
      where: { id }
    });

    if (!currentUpgrade) {
      return NextResponse.json({ message: "Upgrade not found" }, { status: 404 });
    }

    const updateData: any = {};
    if (status !== undefined) {
      updateData.status = status;
      if (status === "ACTIVE" && !currentUpgrade.startDate) {
        updateData.startDate = new Date();
        updateData.endDate = addDays(new Date(), durationDays || 30);
      }
    }

    const updated = await prisma.listingUpgrade.update({
      where: { id },
      data: updateData,
      include: { stay: true }
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Admin PATCH listing upgrade error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
