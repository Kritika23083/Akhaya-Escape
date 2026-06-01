"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Home, Building, Calendar, User, Bell, DollarSign, Activity } from "lucide-react";
import clsx from "clsx";

export default function HostDashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // Don't show sidebar on the onboarding page
  if (pathname === "/host/onboarding") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    // A simple client-side logout to clear the cookie could be a server action or API route.
    // For now we'll just redirect to login and let the server middleware drop the cookie if we implement a real logout route.
    // Let's assume we have an API route or we just clear the cookie via JS (but it's HttpOnly).
    // We should create a `/api/auth/logout` route.
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const navItems = [
    { name: "Overview", href: "/host", icon: Home },
    { name: "My Stays", href: "/host/stays", icon: Building },
    { name: "Requests", href: "/host/booking-requests", icon: Bell },
    { name: "Calendar", href: "/host/calendar", icon: Calendar },
    { name: "Performance", href: "/host/performance", icon: Activity },
    { name: "Billing & Upgrades", href: "/host/billing", icon: DollarSign },
    { name: "Profile", href: "/host/profile", icon: User },
  ];

  return (
    <div className="flex h-screen bg-[#FAF9F6] text-neutral font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-white border-r border-neutral/10 flex flex-col shadow-sm">
        <div className="p-6 border-b border-neutral/10">
          <Link href="/" className="text-xl font-serif tracking-wide text-primary hover:opacity-80 transition-opacity">
            AkhayaEscapes
          </Link>
          <div className="mt-1 text-xs text-neutral/50 font-medium uppercase tracking-widest">Host Portal</div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium",
                  isActive
                    ? "bg-primary/5 text-primary"
                    : "text-neutral/60 hover:text-primary hover:bg-neutral/5"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-neutral/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#FAF9F6] p-8 md:p-12">
        {children}
      </main>
    </div>
  );
}
