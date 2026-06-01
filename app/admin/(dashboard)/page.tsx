import prisma from "@/lib/db";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default async function AdminDashboard() {
  const [
    pendingBookings,
    pendingConcierge,
    pendingHosts,
    pendingMessages,
    activeProperties,
    recentActivities
  ] = await Promise.all([
    prisma.bookingRequest.count({ where: { status: "PENDING" } }),
    prisma.conciergeRequest.count({ where: { status: "PENDING" } }),
    prisma.hostApplication.count({ where: { status: "PENDING" } }),
    prisma.contactMessage.count({ where: { status: "PENDING" } }),
    prisma.stay.count({ where: { status: "ACTIVE" } }),
    prisma.activityLog.findMany({ take: 10, orderBy: { createdAt: "desc" } })
  ]);

  const statCards = [
    { title: "Pending Bookings", count: pendingBookings, href: "/admin/bookings" },
    { title: "Active Properties", count: activeProperties, href: "/admin/stays" },
    { title: "Pending Concierge", count: pendingConcierge, href: "/admin/concierge" },
    { title: "Pending Host Apps", count: pendingHosts, href: "/admin/hosts" },
    { title: "Unread Messages", count: pendingMessages, href: "/admin/contacts" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-light tracking-wide mb-2">Dashboard Overview</h1>
        <p className="text-neutral-400">Welcome to the Akhaya Escapes admin portal.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => (
          <div key={card.title} className="bg-neutral-900 border border-white/10 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-sm text-neutral-400 mb-1">{card.title}</p>
              <p className="text-4xl font-light">{card.count}</p>
            </div>
            <Link 
              href={card.href}
              className="mt-6 text-sm text-white flex items-center gap-2 hover:text-neutral-300 transition-colors"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-neutral-900 border border-white/10 rounded-xl p-6">
        <h2 className="text-xl font-light mb-6">Recent Activity Logs</h2>
        {recentActivities.length === 0 ? (
          <p className="text-neutral-500 text-sm">No recent activity.</p>
        ) : (
          <div className="space-y-4">
            {recentActivities.map((log) => (
              <div key={log.id} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                <p className="text-sm">
                  <span className="font-semibold text-white mr-2">{log.action}</span>
                  <span className="text-neutral-400">{log.entityType} ({log.entityId.slice(-6)})</span>
                </p>
                <p className="text-xs text-neutral-500 mt-1">{new Date(log.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
