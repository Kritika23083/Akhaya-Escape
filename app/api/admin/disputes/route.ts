import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export async function GET() {
  try {
    await requireAdmin();
    const disputes = await prisma.dispute.findMany({
      include: {
        booking: {
          include: { stay: true, user: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(disputes);
  } catch (error) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}
