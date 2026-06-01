import { NextResponse } from "next/server";
import { hostSchema } from "@/lib/validations/host";
import prisma from "@/lib/db";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = hostSchema.parse(body);

    const hostApplication = await prisma.hostApplication.create({
      data: validatedData,
    });

    return NextResponse.json({ success: true, data: hostApplication }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("Host App Error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
