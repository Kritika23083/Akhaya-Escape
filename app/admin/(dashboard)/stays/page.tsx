import prisma from "@/lib/db";
import Link from "next/link";
import { Plus, Edit2, CheckCircle, XCircle } from "lucide-react";

export default async function AdminStaysPage() {
  const stays = await prisma.stay.findMany({
    include: { host: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-end border-b border-white/10 pb-4">
        <div>
          <h1 className="text-3xl font-light tracking-wide mb-2">Properties</h1>
          <p className="text-neutral-400 text-sm">Manage Akhaya Escapes properties and stays.</p>
        </div>
        <Link 
          href="/admin/stays/new" 
          className="bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-neutral-200 transition-colors flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Property
        </Link>
      </div>

      <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 border-b border-white/10 text-neutral-400">
              <tr>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Location</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Price/Night</th>
                <th className="px-6 py-4 font-medium">Approval</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {stays.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-neutral-500">
                    No properties found. Add your first property!
                  </td>
                </tr>
              ) : (
                stays.map((stay) => (
                  <tr key={stay.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium">
                      {stay.name}
                      {stay.host && <div className="text-xs text-neutral-500 font-normal mt-1">Host: {stay.host.name}</div>}
                    </td>
                    <td className="px-6 py-4 text-neutral-300">{stay.location}, {stay.city}</td>
                    <td className="px-6 py-4 text-neutral-300">{stay.propertyType}</td>
                    <td className="px-6 py-4 text-neutral-300">₹{stay.pricePerNight.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        stay.approvalStatus === "APPROVED" ? "bg-green-500/10 text-green-400 border border-green-500/20" :
                        stay.approvalStatus === "SUBMITTED" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                        stay.approvalStatus === "REJECTED" ? "bg-red-500/10 text-red-400 border border-red-500/20" :
                        "bg-neutral-500/10 text-neutral-400 border border-neutral-500/20"
                      }`}>
                        {stay.approvalStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {stay.status === "ACTIVE" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-neutral-500/10 text-neutral-400 border border-neutral-500/20">
                          <XCircle className="w-3.5 h-3.5" />
                          {stay.status}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        href={`/admin/stays/${stay.id}/edit`}
                        className="inline-flex items-center gap-1 text-sm text-[#C86744] hover:text-[#e0754e] transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
