import { requireUser } from "@/lib/permissions";
import prisma from "@/lib/db";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { redirect } from "next/navigation";

export default async function ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireUser();
  const { id } = await params;

  const booking = await prisma.bookingRequest.findUnique({
    where: { id },
    include: { stay: true }
  });

  if (!booking || booking.userId !== session.id || booking.status !== "STAY_COMPLETED") {
    redirect("/account/bookings");
  }

  const existingReview = await prisma.review.findFirst({
    where: { bookingRequestId: id }
  });

  if (existingReview) {
    return (
      <div className="space-y-8 max-w-2xl mx-auto pt-8">
        <h1 className="font-outfit text-3xl font-bold text-forest-900">Review Submitted</h1>
        <div className="bg-white rounded-2xl p-8 shadow-soft border border-sand-100 text-center">
          <p className="text-forest-900/70 mb-4">You have already submitted a review for this stay.</p>
          <a href="/account/bookings" className="text-forest-900 font-medium underline underline-offset-4">Back to bookings</a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-2xl mx-auto pt-8">
      <div>
        <h1 className="font-outfit text-3xl font-bold text-forest-900 mb-2">
          Rate your stay
        </h1>
        <p className="text-forest-900/70">
          Tell us about your experience at {booking.stay?.name}. Your review helps other travellers.
        </p>
      </div>

      <ReviewForm stayId={booking.stayId!} bookingRequestId={id} />
    </div>
  );
}
