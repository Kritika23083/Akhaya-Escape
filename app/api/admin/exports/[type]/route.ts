import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { requireAdmin } from "@/lib/permissions";
import { format } from "date-fns";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ type: string }> }
) {
  try {
    await requireAdmin();
    const { type } = await params;

    let csvContent = "";
    let filename = `export-${type}-${format(new Date(), "yyyyMMdd-HHmmss")}.csv`;

    if (type === "commissions") {
      const records = await prisma.commissionRecord.findMany({
        include: {
          booking: {
            include: { stay: true }
          }
        },
        orderBy: { createdAt: "desc" }
      });

      const headers = ["ID", "Booking ID", "Stay Name", "Base Amount", "Commission Rate", "Gross Commission", "Creator Fee", "Referral Reward", "Net Platform Fee", "Created At"];
      const rows = records.map(r => [
        r.id,
        r.bookingId,
        r.booking?.stay?.name || "N/A",
        r.baseAmount,
        r.commissionRate,
        r.grossCommission,
        r.creatorFee,
        r.referralReward,
        r.netPlatformFee,
        format(r.createdAt, "yyyy-MM-dd HH:mm:ss")
      ]);
      
      csvContent = [headers.join(",")].concat(rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))).join("\n");

    } else if (type === "payouts") {
      const items = await prisma.payoutItem.findMany({
        include: {
          batch: true,
          host: true,
          booking: { include: { stay: true } }
        },
        orderBy: { createdAt: "desc" }
      });

      const headers = ["Payout Item ID", "Batch Number", "Batch Status", "Host Name", "Host Email", "Booking ID", "Stay Name", "Amount", "Payout Status", "Created At"];
      const rows = items.map(item => [
        item.id,
        item.batch.batchNumber,
        item.batch.status,
        item.host.name,
        item.host.email,
        item.bookingId || "N/A",
        item.booking?.stay?.name || "N/A",
        item.amount,
        item.status,
        format(item.createdAt, "yyyy-MM-dd HH:mm:ss")
      ]);

      csvContent = [headers.join(",")].concat(rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))).join("\n");

    } else if (type === "leads") {
      const leads = await prisma.propertyLead.findMany({
        orderBy: { createdAt: "desc" }
      });

      const headers = ["ID", "Property Name", "Owner Name", "Email", "Phone", "Location", "Property Type", "Source", "Status", "Score", "Created At"];
      const rows = leads.map(l => [
        l.id,
        l.propertyName,
        l.ownerName,
        l.email,
        l.phone,
        l.location,
        l.propertyType,
        l.source,
        l.status,
        l.score,
        format(l.createdAt, "yyyy-MM-dd HH:mm:ss")
      ]);

      csvContent = [headers.join(",")].concat(rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))).join("\n");

    } else {
      return NextResponse.json({ message: "Invalid export type" }, { status: 400 });
    }

    return new Response(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="${filename}"`
      }
    });

  } catch (error) {
    console.error("Export GET Error:", error);
    return NextResponse.json({ message: "Forbidden or error occurred" }, { status: 403 });
  }
}
