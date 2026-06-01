import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { updateStatusSchema } from "@/lib/validations/admin";
import { getSession } from "@/lib/auth";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { status } = updateStatusSchema.parse(body);

    const concierge = await prisma.conciergeRequest.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ success: true, data: concierge });
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
