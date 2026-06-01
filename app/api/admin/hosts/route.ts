import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";

export async function GET() {
  try {
    await requireAdmin();
    const hosts = await prisma.user.findMany({
      where: { role: "HOST" },
      orderBy: { name: "asc" }
    });
    return NextResponse.json(hosts);
  } catch (error) {
    console.error("GET Admin Hosts Error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
