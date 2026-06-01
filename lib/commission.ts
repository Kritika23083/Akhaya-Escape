import prisma from "@/lib/db";
import { sendEmail } from "./email";
import { format } from "date-fns";

/**
 * Calculates commission details for a booking
 */
export async function calculateCommission(bookingId: string) {
  const booking = await prisma.bookingRequest.findUnique({
    where: { id: bookingId },
    include: { stay: true }
  });

  if (!booking) {
    throw new Error(`Booking with ID ${bookingId} not found`);
  }

  const baseAmount = booking.totalAmount || 0;
  let commissionRate = 0.15; // Default 15% platform fee

  // Check if host has an active subscription with a commission rate override
  if (booking.hostId) {
    const activeSub = await prisma.hostSubscription.findFirst({
      where: {
        hostId: booking.hostId,
        status: "ACTIVE",
        startDate: { lte: new Date() },
        endDate: { gte: new Date() }
      },
      include: { plan: true }
    });

    if (activeSub && activeSub.plan) {
      commissionRate = activeSub.plan.commissionRate;
    }
  }

  const grossCommission = baseAmount * commissionRate;

  // Calculate creator fee (e.g., 5% of base amount if creator code used)
  let creatorFee = 0;
  if (booking.creatorCode) {
    creatorFee = baseAmount * 0.05;
  }

  // Calculate referral reward (e.g., 2% of base amount if referral code used)
  let referralReward = 0;
  if (booking.referralCode) {
    referralReward = baseAmount * 0.02;
  }

  // Ensure fees don't exceed commission itself
  const netPlatformFee = Math.max(0, grossCommission - creatorFee - referralReward);

  return {
    baseAmount,
    commissionRate,
    grossCommission,
    creatorFee,
    referralReward,
    netPlatformFee,
  };
}

/**
 * Creates or updates the CommissionRecord when a booking request is updated to PAID
 */
export async function createCommissionRecord(bookingId: string) {
  const calc = await calculateCommission(bookingId);

  const record = await prisma.commissionRecord.upsert({
    where: { bookingId },
    update: {
      baseAmount: calc.baseAmount,
      commissionRate: calc.commissionRate,
      grossCommission: calc.grossCommission,
      creatorFee: calc.creatorFee,
      referralReward: calc.referralReward,
      netPlatformFee: calc.netPlatformFee,
    },
    create: {
      bookingId,
      baseAmount: calc.baseAmount,
      commissionRate: calc.commissionRate,
      grossCommission: calc.grossCommission,
      creatorFee: calc.creatorFee,
      referralReward: calc.referralReward,
      netPlatformFee: calc.netPlatformFee,
    }
  });

  // Track Creator Commission separately for payout/approval if applicable
  const booking = await prisma.bookingRequest.findUnique({
    where: { id: bookingId }
  });

  if (booking && booking.creatorCode && booking.userId) {
    // Look up creator user or mock creator mapping.
    // In our model, we store creator user. For fallback, we default creatorId to a mock/admin if not found.
    const creatorUser = await prisma.user.findFirst({
      where: { name: { contains: booking.creatorCode } }
    });

    if (creatorUser) {
      await prisma.creatorCommission.upsert({
        where: { bookingId },
        update: {
          creatorId: creatorUser.id,
          amount: calc.creatorFee,
        },
        create: {
          bookingId,
          creatorId: creatorUser.id,
          amount: calc.creatorFee,
          status: "PENDING"
        }
      });
    }
  }

  // Track Referral Reward separately for payout/approval if applicable
  if (booking && booking.referralCode) {
    const referrerUser = await prisma.user.findFirst({
      where: { name: { contains: booking.referralCode } }
    });

    if (referrerUser) {
      await prisma.referralReward.upsert({
        where: { bookingId },
        update: {
          referrerId: referrerUser.id,
          amount: calc.referralReward,
        },
        create: {
          bookingId,
          referrerId: referrerUser.id,
          amount: calc.referralReward,
          status: "PENDING"
        }
      });
    }
  }

  return record;
}

/**
 * Allows manual overrides by admins
 */
export async function recalculateCommission(
  bookingId: string,
  overrides: { commissionRate?: number; creatorFee?: number; referralReward?: number; notes?: string }
) {
  const currentRecord = await prisma.commissionRecord.findUnique({
    where: { bookingId }
  });

  if (!currentRecord) {
    throw new Error(`No commission record found for booking ${bookingId}`);
  }

  const rate = overrides.commissionRate !== undefined ? overrides.commissionRate : currentRecord.commissionRate;
  const creator = overrides.creatorFee !== undefined ? overrides.creatorFee : currentRecord.creatorFee;
  const referral = overrides.referralReward !== undefined ? overrides.referralReward : currentRecord.referralReward;
  const gross = currentRecord.baseAmount * rate;
  const net = Math.max(0, gross - creator - referral);

  return await prisma.commissionRecord.update({
    where: { bookingId },
    data: {
      commissionRate: rate,
      grossCommission: gross,
      creatorFee: creator,
      referralReward: referral,
      netPlatformFee: net,
      notes: overrides.notes,
    }
  });
}

/**
 * Returns breakdown summary for admin details
 */
export async function getBookingFinancialSummary(bookingId: string) {
  const booking = await prisma.bookingRequest.findUnique({
    where: { id: bookingId },
    include: {
      commissionRecord: true,
      creatorCommission: true,
      referralReward: true,
      stay: true
    }
  });

  if (!booking) return null;

  return {
    bookingId: booking.id,
    guestName: `${booking.firstName} ${booking.lastName}`,
    stayName: booking.stay?.name || "Unknown stay",
    totalAmount: booking.totalAmount,
    status: booking.status,
    commission: booking.commissionRecord,
    creatorCommission: booking.creatorCommission,
    referralReward: booking.referralReward,
  };
}

/**
 * Confirms payment, generates platform commission records, and sends booking confirmation email
 */
export async function confirmBookingPayment(bookingId: string, paymentId: string) {
  // 1. Create or update the commission record
  await createCommissionRecord(bookingId);

  // 2. Fetch full booking details with stay & user
  const booking = await prisma.bookingRequest.findUnique({
    where: { id: bookingId },
    include: { stay: true, user: true }
  });

  if (!booking) return;

  // 3. Send confirmation email to traveler
  const guestName = `${booking.firstName} ${booking.lastName}`;
  const stayName = booking.stay?.name || booking.staySlug;
  const emailTo = booking.email || booking.user?.email;

  if (emailTo) {
    const checkInStr = format(new Date(booking.checkIn), "EEEE, MMMM d, yyyy");
    const checkOutStr = format(new Date(booking.checkOut), "EEEE, MMMM d, yyyy");
    const guestsCount = booking.guests;
    const amount = booking.totalAmount || 0;
    
    const emailHtml = `
      <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0; color: #2C352D;">Booking Confirmed!</h2>
      <p>Dear ${guestName},</p>
      <p>Your payment has been received, and your booking at <strong>${stayName}</strong> is officially confirmed.</p>
      
      <div style="background-color: #F8F6F0; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #EBE6D9;">
        <h3 style="margin-top: 0; font-family: Georgia, serif; font-weight: normal; color: #2C352D;">Reservation Details</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 6px 0; color: #8C968B; width: 120px;">Booking Ref:</td>
            <td style="padding: 6px 0; font-weight: bold; color: #2C352D;">${booking.id}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #8C968B;">Property:</td>
            <td style="padding: 6px 0; font-weight: bold; color: #2C352D;">${stayName}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #8C968B;">Check-in:</td>
            <td style="padding: 6px 0; font-weight: bold; color: #2C352D;">${checkInStr}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #8C968B;">Check-out:</td>
            <td style="padding: 6px 0; font-weight: bold; color: #2C352D;">${checkOutStr}</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #8C968B;">Guests:</td>
            <td style="padding: 6px 0; font-weight: bold; color: #2C352D;">${guestsCount} Guests</td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #8C968B;">Amount Paid:</td>
            <td style="padding: 6px 0; font-weight: bold; color: #A96851; font-size: 16px;">₹${amount.toLocaleString()}</td>
          </tr>
        </table>
      </div>

      <p>Our host team will contact you shortly regarding the check-in details. If you need any assistance, feel free to contact our support concierge.</p>
      <p>Warm regards,<br>The Akhaya Team</p>
    `;

    await sendEmail({
      to: emailTo,
      subject: `Booking Confirmed - ${stayName} (Ref: ${booking.id})`,
      html: emailHtml
    });
  }
}
