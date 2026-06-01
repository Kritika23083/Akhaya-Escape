import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireHost } from "@/lib/permissions";

export async function GET(req: Request) {
  try {
    const session = await requireHost();
    const { searchParams } = new URL(req.url);
    const stayId = searchParams.get("stayId");
    
    if (!stayId) return NextResponse.json({ message: "Stay ID required" }, { status: 400 });

    const stay = await prisma.stay.findUnique({ where: { id: stayId } });
    if (!stay || (stay.hostId !== session.id && session.role !== "ADMIN")) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const availabilities = await prisma.stayAvailability.findMany({
      where: { stayId }
    });

    return NextResponse.json(availabilities);
  } catch (error) {
    return NextResponse.json({ message: "An error occurred" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireHost();
    const { stayId, date, status } = await req.json();

    const stay = await prisma.stay.findUnique({ where: { id: stayId } });
    if (!stay || (stay.hostId !== session.id && session.role !== "ADMIN")) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const dateObj = new Date(date);
    dateObj.setHours(0, 0, 0, 0);

    const availability = await prisma.stayAvailability.upsert({
      where: {
        stayId_date: {
          stayId,
          date: dateObj
        }
      },
      update: {
        status
      },
      create: {
        stayId,
        date: dateObj,
        status
      }
    });

    return NextResponse.json({ success: true, availability });
  } catch (error) {
    return NextResponse.json({ message: "An error occurred" }, { status: 500 });
  }
}
