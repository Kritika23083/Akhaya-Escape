import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_dummy_123');
const FROM_EMAIL = 'hello@akhayaescapes.com'; // In production use a verified domain

interface EmailData {
  to: string;
  subject: string;
  html: string;
}

const baseEmailTemplate = (content: string) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #F8F6F0; color: #2C352D; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #EBE6D9; }
    .header { background: #2C352D; padding: 32px; text-align: center; }
    .header h1 { color: #F8F6F0; margin: 0; font-size: 24px; font-weight: normal; letter-spacing: 2px; text-transform: uppercase; }
    .content { padding: 40px; font-size: 16px; line-height: 1.6; }
    .footer { padding: 24px 40px; background: #F8F6F0; text-align: center; font-size: 12px; color: #8C968B; border-top: 1px solid #EBE6D9; }
    .button { display: inline-block; padding: 14px 28px; background-color: #A96851; color: #FFFFFF !important; text-decoration: none; border-radius: 6px; font-weight: bold; margin-top: 24px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Akhaya Escapes</h1>
    </div>
    <div class="content">
      ${content}
    </div>
    <div class="footer">
      Beautiful stays. Verified for real life.<br>
      © ${new Date().getFullYear()} Akhaya Escapes. All rights reserved.
    </div>
  </div>
</body>
</html>
`;

export async function sendEmail({ to, subject, html }: EmailData) {
  try {
    const key = process.env.RESEND_API_KEY;
    if (!key || key === "re_placeholder" || key.includes("dummy")) {
      console.log("\n📬 [SIMULATED EMAIL SENT]");
      console.log(`To:      ${to}`);
      console.log(`Subject: ${subject}`);
      console.log("--------------------------------------------------");
      console.log(html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
      console.log("--------------------------------------------------\n");
      return { success: true, simulated: true };
    }

    const data = await resend.emails.send({
      from: `Akhaya Escapes <${FROM_EMAIL}>`,
      to,
      subject,
      html: baseEmailTemplate(html),
    });

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { success: false, error };
  }
}

export const EmailTemplates = {
  bookingRequestReceived: (name: string, stayName: string, referenceId: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Request Received</h2>
    <p>Dear ${name},</p>
    <p>We've received your booking request for <strong>${stayName}</strong> (Ref: ${referenceId}).</p>
    <p>Our team and the host are currently reviewing your request to ensure everything is perfect. We will notify you within 24 hours regarding availability.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  paymentLink: (name: string, stayName: string, amount: number, paymentUrl: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Your Stay is Available!</h2>
    <p>Dear ${name},</p>
    <p>Great news! <strong>${stayName}</strong> is available for your requested dates.</p>
    <p>To confirm your booking, please complete your payment of <strong>₹${amount.toLocaleString()}</strong>.</p>
    <a href="${paymentUrl}" class="button">Complete Payment</a>
    <p>If you have any questions, simply reply to this email.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  bookingConfirmed: (name: string, stayName: string, referenceId: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Booking Confirmed</h2>
    <p>Dear ${name},</p>
    <p>Your payment has been received and your booking for <strong>${stayName}</strong> (Ref: ${referenceId}) is now officially confirmed.</p>
    <p>We've assigned a dedicated concierge to assist you leading up to your stay. You can view all your booking details in your traveler dashboard.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  cancellationReceived: (name: string, stayName: string, bookingId: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; color: #A96851; margin-top: 0;">Cancellation Request Received</h2>
    <p>Dear ${name},</p>
    <p>We have received your cancellation request for booking <strong>${stayName}</strong> (Reference: ${bookingId}).</p>
    <p>Our operations team is currently reviewing your request in accordance with the host's cancellation policy. We will notify you as soon as the review is complete.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  cancellationStatus: (name: string, stayName: string, bookingId: string, status: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Cancellation Update</h2>
    <p>Dear ${name},</p>
    <p>Your cancellation request for booking <strong>${stayName}</strong> (Reference: ${bookingId}) has been <strong>${status}</strong>.</p>
    <p>If you have any questions or require further assistance, please contact support.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  refundStatus: (name: string, amount: number, status: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Refund Update</h2>
    <p>Dear ${name},</p>
    <p>A refund of <strong>₹${amount.toLocaleString()}</strong> has been marked as <strong>${status}</strong>.</p>
    <p>It typically takes 5–7 business days to reflect in your original payment method depending on your bank.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  disputeReceived: (name: string, bookingId: string, reason: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; color: #A96851; margin-top: 0;">Dispute Raised</h2>
    <p>Dear ${name},</p>
    <p>A dispute has been raised regarding booking <strong>${bookingId}</strong>.</p>
    <p><strong>Reason:</strong> ${reason}</p>
    <p>Our platform operations team will review this claim and contact you if any further details or proof are needed.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  disputeStatusUpdate: (name: string, bookingId: string, status: string, resolutionNotes: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Dispute Resolution</h2>
    <p>Dear ${name},</p>
    <p>The dispute filed for booking <strong>${bookingId}</strong> has been marked as <strong>${status}</strong>.</p>
    <p><strong>Resolution Action:</strong> ${resolutionNotes}</p>
    <p>Thank you for your patience during this resolution process.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  hostPlanAssigned: (name: string, planName: string, endDate: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Subscription Activated</h2>
    <p>Dear ${name},</p>
    <p>Your subscription plan <strong>${planName}</strong> has been successfully assigned and activated.</p>
    <p>This plan is valid until <strong>${new Date(endDate).toLocaleDateString()}</strong>. You can now access your billing dashboard to monitor listing quotas and commission fee overrides.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  listingUpgradeActivated: (name: string, stayName: string, upgradeType: string) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; color: #A96851; margin-top: 0;">Listing Boost Activated</h2>
    <p>Dear ${name},</p>
    <p>Your listing boost <strong>${upgradeType.replace("_", " ")}</strong> for stay <strong>${stayName}</strong> has been successfully activated.</p>
    <p>Your property will receive enhanced visibility on our grids for the next 30 days.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  payoutBatchApproved: (batchNumber: string, totalAmount: number) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Payout Batch Approved</h2>
    <p>Operations Team,</p>
    <p>Payout batch <strong>${batchNumber}</strong> has been approved for manual processing.</p>
    <p><strong>Total Amount:</strong> ₹${totalAmount.toLocaleString()}</p>
    <p>Please initiate bank transfers and mark the batch as PAID upon confirmation.</p>
    <p>Warm regards,<br>System Administrator</p>
  `,

  creatorCommissionApproved: (name: string, amount: number) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Affiliate Commission Approved</h2>
    <p>Dear ${name},</p>
    <p>Your creator affiliate commission of <strong>₹${amount.toLocaleString()}</strong> has been approved by operations.</p>
    <p>This will be included in the next monthly payout batch. Thank you for your partnership!</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `,

  referralRewardApproved: (name: string, amount: number) => `
    <h2 style="font-family: Georgia, serif; font-weight: normal; font-size: 24px; margin-top: 0;">Referral Reward Approved</h2>
    <p>Dear ${name},</p>
    <p>Great news! Your referral reward of <strong>₹${amount.toLocaleString()}</strong> has been approved by operations.</p>
    <p>We appreciate you sharing Akhaya Escapes with your network.</p>
    <p>Warm regards,<br>The Akhaya Team</p>
  `
};
