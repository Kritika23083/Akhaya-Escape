export const WHATSAPP_NUMBER = "919999999999";

export function getWhatsAppLink(message: string, phone: string = WHATSAPP_NUMBER) {
  // Clean phone number (remove +, spaces, dashes)
  const cleanPhone = phone.replace(/[\+\s\-]/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export const WATemplates = {
  bookingFollowUp: (bookingId: string) => 
    `Hi Akhaya Escapes, I'm reaching out regarding my booking request (${bookingId}).`,
  
  paymentLinkMessage: (bookingId: string, amount: number) =>
    `Hi, your booking (${bookingId}) is confirmed! You can complete your payment of ₹${amount} here: `,
  
  support: () => 
    `Hi Akhaya Escapes, I need some help.`,

  cancellationSupport: (bookingId: string) =>
    `Hi Akhaya Escapes, I am writing to request cancellation support for my booking request ${bookingId}.`,

  disputeFollowUp: (bookingId: string) =>
    `Hi Akhaya Escapes, I am following up on the dispute filed for booking request ${bookingId}.`,

  unpaidPaymentLinkReminder: (bookingId: string, amount: number, paymentLink: string) =>
    `Hello! This is a friendly reminder to complete your booking reservation ${bookingId} for ₹${amount}. You can pay securely here: ${paymentLink}`,

  hostQualityImprovement: (stayName: string, score: number) =>
    `Hi, this is the Akhaya Escapes Quality Assurance team. We reviewed stay '${stayName}' (Current Quality Score: ${score}/100). Please check your Host Performance Dashboard for action items to boost your visibility score.`,

  propertyLeadOutreach: (ownerName: string, propertyName: string) =>
    `Hello ${ownerName}, this is the Supply Acquisition team at Akhaya Escapes. We love your property '${propertyName}' and would like to discuss list boarding details. Let's connect!`,

  partnershipOutreach: (partnerName: string) =>
    `Hello ${partnerName}, this is Akhaya Escapes Partnership relations. We'd love to partner with you for our exclusive traveler concierge program. Let's discuss a proposal.`
};
