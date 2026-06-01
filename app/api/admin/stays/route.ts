import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export async function GET() {
  try {
    await requireAdmin();
    const stays = await prisma.stay.findMany({
      include: { host: true, qualityChecklist: true },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(stays);
  } catch (error) {
    console.error("GET Stays Error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const stay = await prisma.stay.create({
      data: {
        ...body,
      },
    });

    return NextResponse.json({ success: true, stay });
  } catch (error) {
    console.error("Create Stay Error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
