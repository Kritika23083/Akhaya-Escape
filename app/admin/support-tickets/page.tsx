import { requireAdmin } from "@/lib/permissions";
import prisma from "@/lib/db";
import { format } from "date-fns";

export default async function AdminSupportTickets() {
  await requireAdmin();

  const tickets = await prisma.supportTicket.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif text-neutral mb-2">Support Tickets</h1>
        <p className="text-neutral/60">Manage and resolve user and host support requests.</p>
      </div>

      <div className="bg-white rounded-3xl border border-neutral/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-neutral/5 text-xs uppercase tracking-widest text-neutral/50 font-semibold border-b border-neutral/10">
                <th className="p-4">ID / Date</th>
                <th className="p-4">User</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4">Message</th>
              </tr>
            </thead>
            <tbody>
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-neutral/50">No support tickets found.</td>
                </tr>
              ) : (
                tickets.map((ticket) => (
                  <tr key={ticket.id} className="border-b border-neutral/10 last:border-0 hover:bg-neutral/5">
                    <td className="p-4">
                      <div className="text-sm font-medium text-neutral">{ticket.id.slice(-6)}</div>
                      <div className="text-xs text-neutral/50">{format(new Date(ticket.createdAt), "MMM d, yyyy")}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-neutral">{ticket.name}</div>
                      <div className="text-sm text-neutral/60">{ticket.email}</div>
                    </td>
                    <td className="p-4 text-sm text-neutral/70">{ticket.category}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider
                        ${ticket.status === 'OPEN' ? 'bg-red-100 text-red-800' : ''}
                        ${ticket.status === 'IN_PROGRESS' ? 'bg-amber-100 text-amber-800' : ''}
                        ${ticket.status === 'RESOLVED' ? 'bg-green-100 text-green-800' : ''}
                        ${ticket.status === 'CLOSED' ? 'bg-neutral-100 text-neutral-800' : ''}
                      `}>
                        {ticket.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-neutral/70 max-w-xs truncate">
                      {ticket.message}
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
