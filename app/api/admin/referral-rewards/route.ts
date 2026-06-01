import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export async function GET() {
  try {
    await requireAdmin();
    const rewards = await prisma.referralReward.findMany({
      include: {
        booking: {
          include: { stay: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(rewards);
  } catch (error) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}
