import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireHost } from "@/lib/permissions";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await requireHost();
    const data = await req.json();
    const { id } = await params;

    const existingStay = await prisma.stay.findUnique({ where: { id } });

    if (!existingStay) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    if (existingStay.hostId !== session.id && session.role !== "ADMIN") {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    // Determine what status to put it in. If it was previously needs_changes, maybe return to draft
    const newStatus = existingStay.approvalStatus === "NEEDS_CHANGES" ? "DRAFT" : existingStay.approvalStatus;

    await prisma.stay.update({
      where: { id },
      data: {
        ...data,
        approvalStatus: newStatus,
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
