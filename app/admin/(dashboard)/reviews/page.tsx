import prisma from "@/lib/db";
import { ReviewModerationTable } from "@/components/admin/ReviewModerationTable";

export default async function AdminReviewsPage() {
  const reviews = await prisma.review.findMany({
    include: {
      stay: true,
      user: true
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-3xl font-light tracking-wide mb-2">Reviews</h1>
        <p className="text-neutral-400 text-sm">Moderate traveller reviews before they appear publicly.</p>
      </div>

      <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
        <ReviewModerationTable initialReviews={reviews} />
      </div>
    </div>
  );
}
