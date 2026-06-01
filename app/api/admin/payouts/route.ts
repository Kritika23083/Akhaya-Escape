import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { format } from "date-fns";

// GET all payout batches
export async function GET() {
  try {
    await requireAdmin();
    const batches = await prisma.payoutBatch.findMany({
      include: {
        items: {
          include: {
            host: true,
            booking: { include: { stay: true } }
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(batches);
  } catch (error) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }
}

// POST prepare payout batch (auto-generates draft items for un-payout bookings)
export async function POST(req: Request) {
  try {
    await requireAdmin();
    const body = await req.json();
    const { notes } = body;

    // Find all PAID bookings
    const paidBookings = await prisma.bookingRequest.findMany({
      where: {
        status: "PAID",
        hostId: { not: null }
      },
      include: {
        commissionRecord: true,
        payoutItems: true
      }
    });

    // Filter out bookings that already have a payout item
    const unpayoutBookings = paidBookings.filter(b => b.payoutItems.length === 0);

    if (unpayoutBookings.length === 0) {
      return NextResponse.json({ message: "No unpaid completed bookings found for payout preparation." }, { status: 400 });
    }

    const batchNumber = `PAY-${format(new Date(), "yyyyMMdd-HHmmss")}`;

    const batch = await prisma.$transaction(async (tx) => {
      // Create batch
      const newBatch = await tx.payoutBatch.create({
        data: {
          batchNumber,
          status: "DRAFT",
          notes: notes || "Auto-generated draft batch",
          totalAmount: 0,
        }
      });

      let totalAmount = 0;

      // Create items
      for (const booking of unpayoutBookings) {
        // Earnings = totalAmount - netPlatformFee (if commissionRecord exists)
        const netPlatformFee = booking.commissionRecord?.netPlatformFee || 0;
        const totalAmountPaid = booking.totalAmount || 0;
        const hostEarnings = Math.max(0, totalAmountPaid - netPlatformFee);

        await tx.payoutItem.create({
          data: {
            batchId: newBatch.id,
            hostId: booking.hostId!,
            bookingId: booking.id,
            amount: hostEarnings,
            status: "PENDING",
            notes: `Earnings for booking ${booking.id} (${booking.firstName} ${booking.lastName})`
          }
        });

        totalAmount += hostEarnings;
      }

      // Update totalAmount on batch
      return await tx.payoutBatch.update({
        where: { id: newBatch.id },
        data: { totalAmount },
        include: {
          items: {
            include: {
              host: true,
              booking: { include: { stay: true } }
            }
          }
        }
      });
    });

    return NextResponse.json(batch, { status: 201 });
  } catch (error) {
    console.error("Auto prepare payout batch error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
