import prisma from "@/lib/db";
import { requireHost } from "@/lib/permissions";
import { AvailabilityCalendar } from "@/components/host/AvailabilityCalendar";

export default async function HostCalendarPage() {
  const session = await requireHost();

  const stays = await prisma.stay.findMany({
    where: { hostId: session.id },
    select: { id: true, name: true, slug: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-outfit text-3xl md:text-4xl font-bold text-forest-900 mb-2">
          Availability Calendar
        </h1>
        <p className="text-forest-900/70">
          Manage your property availability and block dates.
        </p>
      </div>

      {stays.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-soft border border-sand-100 flex flex-col items-center justify-center">
          <h3 className="text-xl font-bold text-forest-900 mb-2">No properties to manage</h3>
          <p className="text-forest-900/60 mb-6">
            You need to add and submit a stay before managing its calendar.
          </p>
          <a href="/host/stays/new" className="px-6 py-3 bg-forest-900 text-sand-50 rounded-full font-medium hover:bg-forest-800 transition-colors">
            Add New Stay
          </a>
        </div>
      ) : (
        <AvailabilityCalendar stays={stays} />
      )}
    </div>
  );
}
