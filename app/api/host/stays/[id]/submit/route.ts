import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireHost } from "@/lib/permissions";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await requireHost();
    const { id } = await params;

    const existingStay = await prisma.stay.findUnique({ where: { id } });

    if (!existingStay || (existingStay.hostId !== session.id && session.role !== "ADMIN")) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    await prisma.stay.update({
      where: { id },
      data: {
        approvalStatus: "SUBMITTED",
        submittedAt: new Date(),
      }
    });

    return NextResponse.redirect(new URL("/host/stays", req.url));
  } catch (error) {
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
