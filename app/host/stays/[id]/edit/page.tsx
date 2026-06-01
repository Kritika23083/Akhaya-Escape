import { requireHost } from "@/lib/permissions";
import { HostStayForm } from "@/components/host/HostStayForm";
import prisma from "@/lib/db";
import { redirect } from "next/navigation";

export default async function EditHostStayPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireHost();
  const { id } = await params;

  const stay = await prisma.stay.findUnique({
    where: { id }
  });

  if (!stay) {
    redirect("/host/stays");
  }

  if (stay.hostId !== session.id && session.role !== "ADMIN") {
    redirect("/host/stays");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-outfit text-3xl md:text-4xl font-bold text-forest-900 mb-2">
          Edit Stay
        </h1>
        <p className="text-forest-900/70">
          Update your property details.
        </p>
      </div>

      <HostStayForm initialData={stay} isEdit={true} />
    </div>
  );
}
