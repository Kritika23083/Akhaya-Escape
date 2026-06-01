import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { partnershipLeadSchema } from "@/lib/validations/partnership";
import { z } from "zod";

export async function GET() {
  try {
    await requireAdmin();
    const leads = await prisma.partnershipLead.findMany({
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(leads);
  } catch (error) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const validatedData = partnershipLeadSchema.parse(body);

    const lead = await prisma.partnershipLead.create({
      data: validatedData
    });

    return NextResponse.json(lead, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
