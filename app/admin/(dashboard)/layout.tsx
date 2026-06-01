"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Home, Key, Users, MessageSquare, Briefcase, Building, DollarSign, FileCheck } from "lucide-react";
import clsx from "clsx";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const navItems = [
    { name: "Overview", href: "/admin", icon: Home },
    { name: "Properties", href: "/admin/stays", icon: Building },
    { name: "Bookings", href: "/admin/bookings", icon: Key },
    { name: "Operations", href: "/admin/operations", icon: Briefcase },
    { name: "Subscriptions", href: "/admin/subscriptions", icon: FileCheck },
    { name: "CRM Leads", href: "/admin/leads", icon: Users },
    { name: "Payouts", href: "/admin/payouts", icon: DollarSign },
    { name: "Messages", href: "/admin/contacts", icon: MessageSquare },
  ];

  return (
    <div className="flex h-screen bg-neutral-950 text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-neutral-900 border-r border-white/10 flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-light tracking-wide uppercase">Akhaya Admin</h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-sm",
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-md transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-neutral-950 p-8">
        {children}
      </main>
    </div>
  );
}
