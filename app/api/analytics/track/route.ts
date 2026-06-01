import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    const body = await req.json();

    await prisma.eventLog.create({
      data: {
        eventName: body.eventName,
        path: body.path || "/",
        userId: session?.id,
        metadata: body.metadata,
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    // Do not throw 500 for analytics, just fail gracefully
    return NextResponse.json({ success: false }, { status: 200 });
  }
}
