import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireHost } from "@/lib/permissions";

export async function GET() {
  try {
    const session = await requireHost();
    const disputes = await prisma.dispute.findMany({
      where: {
        OR: [
          { raisedById: session.id },
          { booking: { hostId: session.id } }
        ]
      },
      include: {
        booking: {
          include: { stay: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(disputes);
  } catch (error) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}
