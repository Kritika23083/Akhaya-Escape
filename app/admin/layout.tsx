import { ReactNode } from "react";
import Link from "next/link";
import { LogOut, Home, Key, Users, MessageSquare, Briefcase } from "lucide-react";
import { headers } from "next/headers";

export default function AdminLayout({ children }: { children: ReactNode }) {
  // Check if we are on the login page (simple heuristic, the middleware protects real routes)
  // But actually, we don't want the sidebar on the login page.
  // We can render children only if it's the login route. We'll use a separate layout for login, or handle it in a Client Component.
  // Next.js App Router allows nested layouts. But `/admin/login` shares `/admin/layout`.
  // To exclude `/admin/login`, we can check the path from headers, or put the dashboard in `/admin/(dashboard)/layout.tsx`.
  // Let's create `/admin/(dashboard)/layout.tsx` for the sidebar, and `/admin/login/page.tsx` outside of `(dashboard)`.
  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-white/30">
      {children}
    </div>
  );
}
