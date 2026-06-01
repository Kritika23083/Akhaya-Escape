import { requireHost } from "@/lib/permissions";
import prisma from "@/lib/db";
import Link from "next/link";
import { Plus, Edit3, Eye, Trash2 } from "lucide-react";

export default async function HostStaysPage() {
  const session = await requireHost();

  const stays = await prisma.stay.findMany({
    where: { hostId: session.id },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-serif text-3xl text-neutral">My Stays</h1>
          <p className="text-neutral/60 mt-1">Manage your properties and track their approval status.</p>
        </div>
        <Link href="/host/stays/new">
          <button className="bg-primary text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors">
            <Plus className="w-5 h-5" />
            Add New Stay
          </button>
        </Link>
      </div>

      <div className="bg-white rounded-3xl border border-neutral/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-neutral/5 text-xs uppercase tracking-widest text-neutral/50 font-semibold border-b border-neutral/10">
                <th className="p-4 pl-6">Property Name</th>
                <th className="p-4">Location</th>
                <th className="p-4">Price / Night</th>
                <th className="p-4">Approval Status</th>
                <th className="p-4">Live Status</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stays.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-neutral/50">
                    <div className="flex flex-col items-center justify-center">
                      <Building className="w-12 h-12 text-neutral/20 mb-4" />
                      <p className="text-lg font-medium text-neutral">No stays found</p>
                      <p className="text-sm mt-1">You haven't added any properties yet.</p>
                      <Link href="/host/stays/new" className="mt-6 text-primary font-medium hover:underline">
                        Add your first stay &rarr;
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : (
                stays.map((stay) => (
                  <tr key={stay.id} className="border-b border-neutral/10 last:border-0 hover:bg-neutral/5 transition-colors">
                    <td className="p-4 pl-6 font-medium text-neutral">{stay.name}</td>
                    <td className="p-4 text-neutral/70">{stay.location}, {stay.city}</td>
                    <td className="p-4 text-neutral/70">₹{stay.pricePerNight.toLocaleString('en-IN')}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider
                        ${stay.approvalStatus === 'DRAFT' ? 'bg-neutral-100 text-neutral-800' : ''}
                        ${stay.approvalStatus === 'SUBMITTED' ? 'bg-amber-100 text-amber-800' : ''}
                        ${stay.approvalStatus === 'APPROVED' ? 'bg-green-100 text-green-800' : ''}
                        ${stay.approvalStatus === 'REJECTED' || stay.approvalStatus === 'NEEDS_CHANGES' ? 'bg-red-100 text-red-800' : ''}
                      `}>
                        {stay.approvalStatus}
                      </span>
                    </td>
                    <td className="p-4">
                      {stay.approvalStatus === 'APPROVED' && stay.status === 'ACTIVE' ? (
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-green-600">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-neutral/40">
                          <span className="w-2 h-2 rounded-full bg-neutral/30" /> Offline
                        </span>
                      )}
                    </td>
                    <td className="p-4 pr-6">
                      <div className="flex items-center justify-end gap-2">
                        {stay.approvalStatus === 'APPROVED' && stay.status === 'ACTIVE' && (
                          <Link href={`/stays/${stay.slug}`} target="_blank">
                            <button className="p-2 text-neutral/50 hover:text-primary transition-colors" title="View Public Page">
                              <Eye className="w-4 h-4" />
                            </button>
                          </Link>
                        )}
                        <Link href={`/host/stays/${stay.id}/edit`}>
                          <button className="p-2 text-neutral/50 hover:text-blue-500 transition-colors" title="Edit">
                            <Edit3 className="w-4 h-4" />
                          </button>
                        </Link>
                        {stay.approvalStatus === 'DRAFT' && (
                          <button className="p-2 text-neutral/50 hover:text-red-500 transition-colors" title="Delete Draft">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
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

// Needed because I used Building in the empty state
import { Building } from "lucide-react";
