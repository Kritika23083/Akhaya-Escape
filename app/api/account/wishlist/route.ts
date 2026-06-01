import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireUser } from "@/lib/permissions";

export async function GET(req: Request) {
  try {
    const session = await requireUser();
    const wishlists = await prisma.wishlist.findMany({
      where: { userId: session.id },
      include: { stay: true },
    });
    return NextResponse.json(wishlists);
  } catch (error) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireUser();
    const { searchParams } = new URL(req.url);
    const stayId = searchParams.get("stayId");

    if (!stayId) {
      return NextResponse.json({ message: "Missing stayId" }, { status: 400 });
    }

    const wishlist = await prisma.wishlist.create({
      data: {
        userId: session.id,
        stayId: stayId,
      },
    });

    return NextResponse.json(wishlist, { status: 201 });
  } catch (error: any) {
    if (error.code === "P2002") {
      return NextResponse.json({ message: "Already in wishlist" }, { status: 400 });
    }
    return NextResponse.json({ message: "Error adding to wishlist" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await requireUser();
    const { searchParams } = new URL(req.url);
    const stayId = searchParams.get("stayId");

    if (!stayId) {
      return NextResponse.json({ message: "Missing stayId" }, { status: 400 });
    }

    await prisma.wishlist.delete({
      where: {
        userId_stayId: {
          userId: session.id,
          stayId: stayId,
        },
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ message: "Error removing from wishlist" }, { status: 500 });
  }
}
