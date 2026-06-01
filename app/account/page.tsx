import prisma from "@/lib/db";
import { requireUser } from "@/lib/permissions";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PremiumButton } from "@/components/ui/PremiumButton";

export default async function AccountPage() {
  const session = await requireUser();
  const user = await prisma.user.findUnique({ where: { id: session.id } });

  if (!user) return null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-outfit text-3xl md:text-4xl font-bold text-forest-900 mb-2">
          Profile Settings
        </h1>
        <p className="text-forest-900/70">
          Manage your personal information and preferences.
        </p>
      </div>

      <div className="bg-white rounded-2xl p-8 shadow-soft border border-sand-100">
        <h2 className="font-outfit text-xl font-semibold text-forest-900 mb-6">Personal Information</h2>
        
        <form className="space-y-6 max-w-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-forest-900">Full Name</label>
              <input 
                type="text" 
                defaultValue={user.name} 
                className="w-full px-4 py-3 bg-sand-50 rounded-xl border border-sand-200 text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-900/20"
                disabled
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-forest-900">Email Address</label>
              <input 
                type="email" 
                defaultValue={user.email} 
                className="w-full px-4 py-3 bg-sand-50 rounded-xl border border-sand-200 text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-900/20"
                disabled
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-forest-900">Phone Number</label>
              <input 
                type="tel" 
                defaultValue={user.phone || ""} 
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 bg-sand-50 rounded-xl border border-sand-200 text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-900/20"
                disabled
              />
            </div>
          </div>
          
          <div className="pt-4 border-t border-sand-100 flex items-center justify-between">
            <p className="text-sm text-forest-900/60">
              Profile editing is currently restricted. Please contact support to update your details.
            </p>
            <PremiumButton variant="outline" disabled>
              Save Changes
            </PremiumButton>
          </div>
        </form>
      </div>
    </div>
  );
}
