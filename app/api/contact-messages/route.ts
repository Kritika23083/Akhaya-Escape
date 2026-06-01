import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";
import prisma from "@/lib/db";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = contactSchema.parse(body);

    const contactMessage = await prisma.contactMessage.create({
      data: validatedData,
    });

    return NextResponse.json({ success: true, data: contactMessage }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("Contact Message Error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
