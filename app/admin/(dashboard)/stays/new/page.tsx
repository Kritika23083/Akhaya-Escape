import { StayForm } from "@/components/admin/StayForm";

export default function NewStayPage() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="border-b border-white/10 pb-4">
        <h1 className="text-3xl font-light tracking-wide mb-2">Add New Property</h1>
        <p className="text-neutral-400 text-sm">Create a new property listing for Akhaya Escapes.</p>
      </div>

      <div className="bg-neutral-900 border border-white/10 rounded-xl p-8">
        <StayForm />
      </div>
    </div>
  );
}
