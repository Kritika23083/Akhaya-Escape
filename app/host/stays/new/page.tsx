import { requireHost } from "@/lib/permissions";
import { HostStayForm } from "@/components/host/HostStayForm";

export default async function NewHostStayPage() {
  await requireHost();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-outfit text-3xl md:text-4xl font-bold text-forest-900 mb-2">
          Add New Stay
        </h1>
        <p className="text-forest-900/70">
          List a new property to start receiving bookings.
        </p>
      </div>

      <HostStayForm />
    </div>
  );
}
