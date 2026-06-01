"use client";

import { useEffect } from "react";
import { PremiumButton } from "@/components/ui/PremiumButton";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-4">
      <div className="bg-red-50 p-4 rounded-full mb-6">
        <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 className="text-3xl md:text-4xl font-serif text-neutral mb-4">
        Something went wrong
      </h2>
      <p className="text-neutral/60 mb-8 max-w-md mx-auto text-lg">
        We encountered an unexpected error. Our technical team has been notified.
      </p>
      <PremiumButton onClick={() => reset()}>
        Try again
      </PremiumButton>
    </main>
  );
}
