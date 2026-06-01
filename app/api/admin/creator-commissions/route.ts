import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export async function GET() {
  try {
    await requireAdmin();
    const commissions = await prisma.creatorCommission.findMany({
      include: {
        booking: {
          include: { stay: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(commissions);
  } catch (error) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}
