import { StayForm } from "@/components/admin/StayForm";
import prisma from "@/lib/db";
import { notFound } from "next/navigation";

export default async function EditStayPage({ params }: { params: { id: string } }) {
  const stay = await prisma.stay.findUnique({
    where: { id: params.id }
  });

  if (!stay) {
    notFound();
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-3xl font-light tracking-wide mb-2">Edit Property</h1>
        <p className="text-neutral-400 text-sm">Update details for {stay.name}.</p>
      </div>

      <div className="bg-neutral-900 border border-white/10 rounded-xl p-8">
        <StayForm initialData={stay} />
      </div>
    </div>
  );
}
