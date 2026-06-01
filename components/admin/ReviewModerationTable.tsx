"use client";

import { useState } from "react";
import { CheckCircle, XCircle, Trash2 } from "lucide-react";
import { format } from "date-fns";

export function ReviewModerationTable({ initialReviews }: { initialReviews: any[] }) {
  const [reviews, setReviews] = useState(initialReviews);
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleApproval = async (id: string, approved: boolean) => {
    setIsLoading(id);
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved })
      });
      if (res.ok) {
        setReviews(reviews.map(r => r.id === id ? { ...r, approved } : r));
      }
    } catch (error) {
      console.error("Failed to update review status");
    } finally {
      setIsLoading(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this review?")) return;
    setIsLoading(id);
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setReviews(reviews.filter(r => r.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete review");
    } finally {
      setIsLoading(null);
    }
  };

  if (reviews.length === 0) {
    return (
      <div className="px-6 py-12 text-center text-neutral-500">
        No reviews have been submitted yet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-white/5 border-b border-white/10 text-neutral-400">
          <tr>
            <th className="px-6 py-4 font-medium">Review</th>
            <th className="px-6 py-4 font-medium">Rating</th>
            <th className="px-6 py-4 font-medium">Stay & Traveller</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {reviews.map((review) => (
            <tr key={review.id} className="hover:bg-white/5 transition-colors">
              <td className="px-6 py-4">
                {review.title && <div className="font-medium text-white mb-1">{review.title}</div>}
                <div className="text-neutral-300 max-w-md line-clamp-2" title={review.comment}>
                  {review.comment}
                </div>
                <div className="text-xs text-neutral-500 mt-2">
                  {format(new Date(review.createdAt), "MMM d, yyyy")}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center text-yellow-500 font-medium">
                  ★ {review.rating}/5
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="font-medium text-white">{review.stay?.name}</div>
                <div className="text-neutral-400 text-xs mt-1">by {review.user?.name}</div>
              </td>
              <td className="px-6 py-4">
                {review.approved ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-green-500/10 text-green-400 border border-green-500/20">
                    <CheckCircle className="w-3 h-3" /> Approved
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    Pending
                  </span>
                )}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleApproval(review.id, !review.approved)}
                    disabled={isLoading === review.id}
                    className="p-2 text-neutral-400 hover:text-white transition-colors disabled:opacity-50"
                    title={review.approved ? "Unapprove" : "Approve"}
                  >
                    {review.approved ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDelete(review.id)}
                    disabled={isLoading === review.id}
                    className="p-2 text-neutral-400 hover:text-red-400 transition-colors disabled:opacity-50"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
