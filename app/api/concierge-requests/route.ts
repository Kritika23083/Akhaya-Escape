import { NextResponse } from "next/server";
import { conciergeSchema } from "@/lib/validations/concierge";
import prisma from "@/lib/db";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = conciergeSchema.parse(body);

    const conciergeRequest = await prisma.conciergeRequest.create({
      data: validatedData,
    });

    return NextResponse.json({ success: true, data: conciergeRequest }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("Concierge Error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
