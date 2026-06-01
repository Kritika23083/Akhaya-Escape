import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireHost } from "@/lib/permissions";

export async function GET() {
  try {
    const session = await requireHost();
    const hostId = session.id;

    // Get active subscription
    const activeSubscription = await prisma.hostSubscription.findFirst({
      where: {
        hostId,
        status: "ACTIVE",
        startDate: { lte: new Date() },
        endDate: { gte: new Date() }
      },
      include: { plan: true }
    });

    // Get all subscription history
    const history = await prisma.hostSubscription.findMany({
      where: { hostId },
      include: { plan: true },
      orderBy: { createdAt: "desc" }
    });

    // Get listing upgrades for stays owned by this host
    const stays = await prisma.stay.findMany({
      where: { hostId },
      select: { id: true }
    });
    const stayIds = stays.map(s => s.id);

    const listingUpgrades = await prisma.listingUpgrade.findMany({
      where: { stayId: { in: stayIds } },
      include: { stay: true },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({
      activeSubscription,
      history,
      listingUpgrades
    });
  } catch (error) {
    console.error("Host GET Billing Error:", error);
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}
