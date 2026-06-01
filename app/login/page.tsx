import { AuthCard } from "@/components/auth/AuthCard";
import { LoginForm } from "@/components/auth/LoginForm";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to manage your bookings and wishlist."
      footerText="Don't have an account?"
      footerLink="/signup"
      footerLinkText="Sign up"
    >
      <Suspense fallback={<div className="text-center py-4 text-sm text-neutral/60">Loading form...</div>}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
