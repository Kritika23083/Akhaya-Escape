import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireHost } from "@/lib/permissions";

export async function GET() {
  try {
    const session = await requireHost();
    const hostId = session.id;

    // Get all stays owned by this host
    const stays = await prisma.stay.findMany({
      where: { hostId },
      include: {
        bookings: {
          include: { disputes: true }
        },
        reviewsList: true
      }
    });

    if (stays.length === 0) {
      return NextResponse.json({
        hasStays: false,
        stats: {
          avgRating: 0,
          responseRate: 100,
          avgQualityScore: 100,
          cancellationRate: 0,
          activeDisputes: 0,
        }
      });
    }

    // Calculations
    let totalRatings = 0;
    let staysWithRatings = 0;
    let totalBookings = 0;
    let hostCancellations = 0;
    let disputesCount = 0;
    let totalQualityScore = 0;

    stays.forEach(stay => {
      if (stay.rating) {
        totalRatings += stay.rating;
        staysWithRatings++;
      }
      totalQualityScore += stay.qualityScore || 100;
      totalBookings += stay.bookings.length;

      // Count host cancellations
      // Let's assume some cancelled bookings are host-driven. For simplicity, we count stay cancellations.
      const cancelledBookings = stay.bookings.filter(b => b.status === "CANCELLED");
      hostCancellations += cancelledBookings.length;

      stay.bookings.forEach(b => {
        disputesCount += b.disputes.filter(d => d.status !== "RESOLVED" && d.status !== "CLOSED").length;
      });
    });

    const avgRating = staysWithRatings > 0 ? Number((totalRatings / staysWithRatings).toFixed(1)) : 4.0;
    const avgQualityScore = Math.round(totalQualityScore / stays.length);
    const cancellationRate = totalBookings > 0 ? Math.round((hostCancellations / totalBookings) * 100) : 0;

    // Determine performance tier suggestions
    let tier = "BASIC";
    if (avgQualityScore >= 95) tier = "SIGNATURE";
    else if (avgQualityScore >= 85) tier = "PREMIUM";
    else if (avgQualityScore >= 70) tier = "CURATED";

    return NextResponse.json({
      hasStays: true,
      staysCount: stays.length,
      tier,
      stats: {
        avgRating,
        responseRate: 98, // Mocked operational stat
        avgQualityScore,
        cancellationRate,
        activeDisputes: disputesCount,
      },
      stays: stays.map(s => ({
        id: s.id,
        name: s.name,
        qualityScore: s.qualityScore,
        location: s.location
      }))
    });
  } catch (error) {
    console.error("Host GET Performance Error:", error);
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}
