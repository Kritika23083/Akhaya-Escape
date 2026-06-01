import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireHost } from "@/lib/permissions";

export async function POST(req: Request) {
  try {
    const session = await requireHost();
    const data = await req.json();

    // Generate a unique slug
    const baseSlug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const uniqueSuffix = Math.random().toString(36).substring(2, 8);
    const slug = `${baseSlug}-${uniqueSuffix}`;

    const stay = await prisma.stay.create({
      data: {
        ...data,
        slug,
        hostId: session.id,
        approvalStatus: "DRAFT",
        status: "DRAFT",
        images: JSON.stringify([]),
        tags: JSON.stringify([]),
        moods: JSON.stringify([]),
        amenities: JSON.stringify([]),
        bestFor: JSON.stringify([]),
        distanceHighlights: JSON.stringify([]),
        houseRules: JSON.stringify([]),
        addOns: JSON.stringify([]),
        vibeScore: JSON.stringify({ luxury: 8, nature: 8, wellness: 8, culture: 8 }),
        rating: 0,
        reviews: 0,
        cancellationPolicy: "Strict",
        isVerified: false,
      }
    });

    return NextResponse.json({ success: true, stayId: stay.id });
  } catch (error) {
    console.error("Create Stay Error:", error);
    return NextResponse.json({ message: "An error occurred." }, { status: 500 });
  }
}
