import prisma from "@/lib/db";

export type QualityTier = "BASIC" | "CURATED" | "PREMIUM" | "SIGNATURE";

/**
 * Calculates quality score and assigns tier for a stay
 */
export async function calculateStayQualityScore(stayId: string) {
  const stay = await prisma.stay.findUnique({
    where: { id: stayId },
    include: {
      qualityChecklist: true,
      bookings: {
        include: { disputes: true }
      }
    }
  });

  if (!stay) {
    throw new Error(`Stay with ID ${stayId} not found`);
  }

  // 1. Base score starts at 50
  let score = 50;

  // 2. Add Checklist items (Max 30 points, 5 points per true check)
  const checklist = stay.qualityChecklist;
  if (checklist) {
    if (checklist.hasWifi) score += 5;
    if (checklist.hasPowerBackup) score += 5;
    if (checklist.hasCleanLinen) score += 5;
    if (checklist.hasFirstAid) score += 5;
    if (checklist.isNoiseFree) score += 5;
    if (checklist.hasSecureLock) score += 5;
  }

  // 3. Add Ratings points (Max 20 points: rating * 4)
  const ratingPoints = (stay.rating || 4.0) * 4;
  score += ratingPoints;

  // 4. Deductions for cancellations (host cancelled bookings)
  // Let's count booking requests with status CANCELLED associated with this stay
  const cancellations = stay.bookings.filter(b => b.status === "CANCELLED");
  score -= cancellations.length * 3; // -3 points per cancellation

  // 5. Deductions for disputes
  let disputeCount = 0;
  stay.bookings.forEach(b => {
    disputeCount += b.disputes.length;
  });
  score -= disputeCount * 5; // -5 points per dispute

  // Clamp score between 0 and 100
  const finalScore = Math.max(0, Math.min(100, Math.round(score)));

  // Assign tier
  let tier: QualityTier = "BASIC";
  if (finalScore >= 95) {
    tier = "SIGNATURE";
  } else if (finalScore >= 85) {
    tier = "PREMIUM";
  } else if (finalScore >= 70) {
    tier = "CURATED";
  }

  // Update stay with the new quality score
  await prisma.stay.update({
    where: { id: stayId },
    data: {
      qualityScore: finalScore
    }
  });

  return {
    score: finalScore,
    tier,
    checklistCount: checklist ? [
      checklist.hasWifi,
      checklist.hasPowerBackup,
      checklist.hasCleanLinen,
      checklist.hasFirstAid,
      checklist.isNoiseFree,
      checklist.hasSecureLock
    ].filter(Boolean).length : 0,
    disputesCount: disputeCount,
    cancellationsCount: cancellations.length
  };
}
