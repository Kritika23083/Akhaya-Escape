import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireHost, canEditStay } from "@/lib/permissions";
import { listingUpgradeSchema } from "@/lib/validations/listingUpgrade";
import { addDays } from "date-fns";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const session = await requireHost();
    const body = await req.json();
    const validatedData = listingUpgradeSchema.parse(body);

    // Verify stay exists and is owned by host
    const stay = await prisma.stay.findUnique({
      where: { id: validatedData.stayId }
    });

    if (!stay) {
      return NextResponse.json({ message: "Stay not found" }, { status: 404 });
    }

    const authorized = await canEditStay(stay.hostId);
    if (!authorized) {
      return NextResponse.json({ message: "Not authorized to modify this stay" }, { status: 403 });
    }

    const startDate = new Date();
    const endDate = addDays(startDate, 30); // 30 days upgrade duration

    const upgrade = await prisma.listingUpgrade.create({
      data: {
        stayId: validatedData.stayId,
        upgradeType: validatedData.upgradeType,
        status: "ACTIVE", // Active immediately for simplicity in mock payments
        startDate,
        endDate,
        amountPaid: validatedData.amountPaid,
        paymentId: validatedData.paymentId || "UPG-MOCK-" + Math.floor(Math.random() * 1000000),
      },
      include: { stay: true }
    });

    return NextResponse.json(upgrade, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("Host POST listing upgrade error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
