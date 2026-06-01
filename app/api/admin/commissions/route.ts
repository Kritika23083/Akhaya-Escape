import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export async function GET() {
  try {
    await requireAdmin();
    const commissions = await prisma.commissionRecord.findMany({
      include: {
        booking: {
          include: {
            stay: true,
            user: true,
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(commissions);
  } catch (error) {
    console.error("Admin GET Commissions Error:", error);
    return NextResponse.json({ message: "Forbidden or unauthorized" }, { status: 403 });
  }
}
