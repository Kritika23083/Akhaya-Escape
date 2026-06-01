import { NextResponse } from "next/server";
import { requireHost } from "@/lib/permissions";
import { getSession } from "@/lib/auth";
import prisma from "@/lib/db";
import { z } from "zod";

const hostProfileSchema = z.object({
  hostName: z.string().min(2, "Host name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  city: z.string().optional(),
  bio: z.string().optional(),
  businessName: z.string().optional(),
  gstNumber: z.string().optional(),
});

export async function GET(req: Request) {
  try {
    const session = await requireHost();
    const profile = await prisma.hostProfile.findUnique({
      where: { userId: session.id },
    });
    
    return NextResponse.json(profile || { status: "NOT_FOUND" });
  } catch (error) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireHost();
    const body = await req.json();
    const data = hostProfileSchema.parse(body);

    const existingProfile = await prisma.hostProfile.findUnique({
      where: { userId: session.id }
    });

    if (existingProfile) {
      return NextResponse.json({ message: "Profile already exists." }, { status: 400 });
    }

    const profile = await prisma.hostProfile.create({
      data: {
        userId: session.id,
        ...data,
      }
    });

    return NextResponse.json(profile, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ message: "An unexpected error occurred." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await requireHost();
    const body = await req.json();
    const data = hostProfileSchema.partial().parse(body);

    const profile = await prisma.hostProfile.update({
      where: { userId: session.id },
      data,
    });

    return NextResponse.json(profile);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: "Validation failed", errors: error.flatten().fieldErrors }, { status: 400 });
    }
    return NextResponse.json({ message: "An unexpected error occurred." }, { status: 500 });
  }
}
