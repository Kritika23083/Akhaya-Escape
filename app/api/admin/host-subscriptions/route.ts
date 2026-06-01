import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { addMonths } from "date-fns";

export async function GET() {
  try {
    await requireAdmin();
    const subs = await prisma.hostSubscription.findMany({
      include: {
        host: true,
        plan: true
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(subs);
  } catch (error) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const { hostId, planId, durationMonths = 12 } = body;

    if (!hostId || !planId) {
      return NextResponse.json({ message: "hostId and planId are required" }, { status: 400 });
    }

    // Verify host exists and is a HOST
    const host = await prisma.user.findUnique({ where: { id: hostId } });
    if (!host || host.role !== "HOST") {
      return NextResponse.json({ message: "Target user is not a host" }, { status: 400 });
    }

    // Verify plan exists
    const plan = await prisma.hostSubscriptionPlan.findUnique({ where: { id: planId } });
    if (!plan) {
      return NextResponse.json({ message: "Subscription plan not found" }, { status: 404 });
    }

    // Deactivate previous active subscriptions for this host
    await prisma.hostSubscription.updateMany({
      where: { hostId, status: "ACTIVE" },
      data: { status: "EXPIRED" }
    });

    const startDate = new Date();
    const endDate = addMonths(startDate, durationMonths);

    const subscription = await prisma.hostSubscription.create({
      data: {
        hostId,
        planId,
        status: "ACTIVE",
        startDate,
        endDate,
      },
      include: { plan: true }
    });

    // Send email notification (placeholder function or actual email send in our mail utility)
    // We will update lib/email.ts later, but for now we proceed.

    return NextResponse.json(subscription, { status: 201 });
  } catch (error) {
    console.error("Admin assign sub error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
