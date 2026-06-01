import prisma from "@/lib/db";

export interface CampaignROI {
  code: string;
  type: "COUPON" | "CREATOR" | "REFERRAL";
  totalBookings: number;
  totalRevenue: number;
  totalDiscounts: number;
  grossCommission: number;
  creatorPayouts: number;
  referralRewards: number;
  netPlatformFee: number;
}

/**
 * Returns ROI metrics aggregated by campaign/coupon/creator codes
 */
export async function getCampaignROIMetrics(): Promise<CampaignROI[]> {
  const commissions = await prisma.commissionRecord.findMany({
    include: {
      booking: true
    }
  });

  const campaignMap = new Map<string, CampaignROI>();

  for (const comm of commissions) {
    const booking = comm.booking;
    if (!booking) continue;

    // Check for Coupon
    if (booking.couponCode) {
      const code = booking.couponCode;
      const current = campaignMap.get(code) || {
        code,
        type: "COUPON",
        totalBookings: 0,
        totalRevenue: 0,
        totalDiscounts: 0,
        grossCommission: 0,
        creatorPayouts: 0,
        referralRewards: 0,
        netPlatformFee: 0,
      };

      current.totalBookings += 1;
      current.totalRevenue += booking.totalAmount || 0;
      current.grossCommission += comm.grossCommission;
      current.creatorPayouts += comm.creatorFee;
      current.referralRewards += comm.referralReward;
      current.netPlatformFee += comm.netPlatformFee;

      // Assume flat discount value or calculate it:
      // Typically, booking.totalAmount has discount already applied,
      // so if we want discount value we can estimate or track it. Let's estimate discount.
      // For mock simplicity, let's assume coupons gave 10% discount.
      current.totalDiscounts += (booking.totalAmount || 0) * 0.10;

      campaignMap.set(code, current);
    }

    // Check for Creator
    if (booking.creatorCode) {
      const code = booking.creatorCode;
      const current = campaignMap.get(code) || {
        code,
        type: "CREATOR",
        totalBookings: 0,
        totalRevenue: 0,
        totalDiscounts: 0,
        grossCommission: 0,
        creatorPayouts: 0,
        referralRewards: 0,
        netPlatformFee: 0,
      };

      current.totalBookings += 1;
      current.totalRevenue += booking.totalAmount || 0;
      current.grossCommission += comm.grossCommission;
      current.creatorPayouts += comm.creatorFee;
      current.referralRewards += comm.referralReward;
      current.netPlatformFee += comm.netPlatformFee;
      // Creator codes might offer 5% user discount
      current.totalDiscounts += (booking.totalAmount || 0) * 0.05;

      campaignMap.set(code, current);
    }

    // Check for Referral
    if (booking.referralCode) {
      const code = booking.referralCode;
      const current = campaignMap.get(code) || {
        code,
        type: "REFERRAL",
        totalBookings: 0,
        totalRevenue: 0,
        totalDiscounts: 0,
        grossCommission: 0,
        creatorPayouts: 0,
        referralRewards: 0,
        netPlatformFee: 0,
      };

      current.totalBookings += 1;
      current.totalRevenue += booking.totalAmount || 0;
      current.grossCommission += comm.grossCommission;
      current.creatorPayouts += comm.creatorFee;
      current.referralRewards += comm.referralReward;
      current.netPlatformFee += comm.netPlatformFee;
      // Referral codes offer 5% discount
      current.totalDiscounts += (booking.totalAmount || 0) * 0.05;

      campaignMap.set(code, current);
    }
  }

  return Array.from(campaignMap.values());
}
