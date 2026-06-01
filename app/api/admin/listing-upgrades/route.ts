import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export async function GET() {
  try {
    await requireAdmin();
    const upgrades = await prisma.listingUpgrade.findMany({
      include: {
        stay: {
          include: { host: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(upgrades);
  } catch (error) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}
