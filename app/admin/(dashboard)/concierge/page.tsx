import prisma from "@/lib/db";
import { format } from "date-fns";

export default async function ConciergePage() {
  const requests = await prisma.conciergeRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-light tracking-wide mb-2">Concierge Requests</h1>
          <p className="text-neutral-400">Manage bespoke service requests.</p>
        </div>
      </div>

      <div className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white/5 border-b border-white/10 text-neutral-400">
              <tr>
                <th className="px-6 py-4 font-medium">Guest</th>
                <th className="px-6 py-4 font-medium">Service Type</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Submitted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{req.firstName} {req.lastName}</div>
                    <div className="text-neutral-500 text-xs">{req.email}</div>
                  </td>
                  <td className="px-6 py-4 text-white capitalize">{req.serviceType}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      req.status === "PENDING" ? "bg-yellow-500/20 text-yellow-400" :
                      req.status === "APPROVED" ? "bg-green-500/20 text-green-400" :
                      "bg-neutral-500/20 text-neutral-400"
                    }`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-400 text-xs">
                    {format(req.createdAt, "MMM d, yyyy")}
                  </td>
                </tr>
              ))}
              {requests.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-neutral-500">
                    No concierge requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
