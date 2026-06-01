import React from "react";
import Link from "next/link";
import { Edit, Eye, Clock, CheckCircle, XCircle } from "lucide-react";

interface HostStayCardProps {
  stay: any;
}

export function HostStayCard({ stay }: HostStayCardProps) {
  const images = stay.images ? JSON.parse(stay.images) : [];
  const imageUrl = images.length > 0 ? images[0] : "";

  const getApprovalStatusBadge = (status: string) => {
    switch (status) {
      case "DRAFT": return <span className="flex items-center gap-1 text-gray-600 bg-gray-100 px-2 py-1 rounded text-xs"><Clock className="w-3 h-3" /> Draft</span>;
      case "SUBMITTED": return <span className="flex items-center gap-1 text-blue-600 bg-blue-100 px-2 py-1 rounded text-xs"><Clock className="w-3 h-3" /> In Review</span>;
      case "APPROVED": return <span className="flex items-center gap-1 text-green-600 bg-green-100 px-2 py-1 rounded text-xs"><CheckCircle className="w-3 h-3" /> Approved</span>;
      case "REJECTED": return <span className="flex items-center gap-1 text-red-600 bg-red-100 px-2 py-1 rounded text-xs"><XCircle className="w-3 h-3" /> Rejected</span>;
      case "NEEDS_CHANGES": return <span className="flex items-center gap-1 text-orange-600 bg-orange-100 px-2 py-1 rounded text-xs"><Clock className="w-3 h-3" /> Needs Changes</span>;
      default: return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-soft border border-sand-100 flex flex-col md:flex-row h-full">
      <div className="w-full md:w-64 h-48 md:h-full bg-sand-100 flex-shrink-0">
        {imageUrl ? (
          <img src={imageUrl} alt={stay.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-forest-900/40">
            No image
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-outfit text-xl font-bold text-forest-900">{stay.name}</h3>
            {getApprovalStatusBadge(stay.approvalStatus)}
          </div>
          <p className="text-forest-900/60 text-sm mb-4">
            {stay.location}, {stay.city}
          </p>
          <p className="text-forest-900 font-medium">
            ₹{stay.pricePerNight.toLocaleString()} / night
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-sand-100">
          <Link 
            href={`/host/stays/${stay.id}/edit`}
            className="px-4 py-2 bg-sand-50 text-forest-900 rounded-lg text-sm font-medium hover:bg-sand-100 transition-colors flex items-center gap-2 border border-sand-200"
          >
            <Edit className="w-4 h-4" /> Edit
          </Link>
          
          {stay.approvalStatus === "APPROVED" && (
            <Link 
              href={`/stays/${stay.slug}`}
              target="_blank"
              className="px-4 py-2 border border-forest-900 text-forest-900 rounded-lg text-sm font-medium hover:bg-forest-50 transition-colors flex items-center gap-2"
            >
              <Eye className="w-4 h-4" /> View Public
            </Link>
          )}

          {stay.approvalStatus === "DRAFT" || stay.approvalStatus === "NEEDS_CHANGES" ? (
             <form action={`/api/host/stays/${stay.id}/submit`} method="POST">
                <button 
                  type="submit"
                  className="px-4 py-2 bg-forest-900 text-sand-50 rounded-lg text-sm font-medium hover:bg-forest-800 transition-colors"
                >
                  Submit for Review
                </button>
             </form>
          ) : null}
        </div>
      </div>
    </div>
  );
}
