import { requireUser } from "@/lib/permissions";
import { redirect } from "next/navigation";
import Link from "next/link";
import { UserCircle, Calendar, Heart, LogOut, AlertTriangle } from "lucide-react";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const session = await requireUser().catch(() => null);

  if (!session) {
    redirect("/login?callbackUrl=/account");
  }

  // If host tries to access traveller dashboard, redirect to host dashboard
  if (session.role === "HOST") {
    redirect("/host");
  }

  return (
    <div className="min-h-screen bg-sand-50 pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl p-6 shadow-soft sticky top-32">
            <div className="flex items-center gap-4 mb-8 pb-8 border-b border-sand-100">
              <div className="w-12 h-12 rounded-full bg-forest-900 text-sand-50 flex items-center justify-center font-bold text-lg">
                {session.name ? session.name[0].toUpperCase() : "U"}
              </div>
              <div>
                <p className="font-semibold text-forest-900">{session.name}</p>
                <p className="text-sm text-forest-900/60 truncate">{session.email}</p>
              </div>
            </div>

            <nav className="space-y-2">
              <Link
                href="/account"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-forest-900 hover:bg-sand-50 transition-colors"
              >
                <UserCircle className="w-5 h-5" />
                <span>Profile</span>
              </Link>
              <Link
                href="/account/bookings"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-forest-900 hover:bg-sand-50 transition-colors"
              >
                <Calendar className="w-5 h-5" />
                <span>My Bookings</span>
              </Link>
              <Link
                href="/account/wishlist"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-forest-900 hover:bg-sand-50 transition-colors"
              >
                <Heart className="w-5 h-5" />
                <span>Wishlist</span>
              </Link>
              <Link
                href="/account/disputes"
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-forest-900 hover:bg-sand-50 transition-colors"
              >
                <AlertTriangle className="w-5 h-5" />
                <span>Disputes</span>
              </Link>
              
              <div className="pt-4 mt-4 border-t border-sand-100">
                <form action="/api/auth/logout" method="POST">
                  <button
                    type="submit"
                    className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Sign Out</span>
                  </button>
                </form>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
