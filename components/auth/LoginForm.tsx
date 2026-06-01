"use client";

import React, { useState } from "react";
import { TextInput } from "@/components/forms/TextInput";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        if (callbackUrl) {
          router.push(callbackUrl);
        } else if (data.role === "ADMIN") {
          router.push("/admin");
        } else if (data.role === "HOST") {
          router.push("/host");
        } else {
          router.push("/account");
        }
        router.refresh();
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 text-center">
          {error}
        </div>
      )}
      
      <TextInput
        id="email"
        name="email"
        type="email"
        label="Email Address"
        placeholder="you@example.com"
        required
      />
      
      <TextInput
        id="password"
        name="password"
        type="password"
        label="Password"
        placeholder="••••••••"
        required
      />

      <div className="pt-2">
        <PremiumButton className="w-full" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign In"}
        </PremiumButton>
      </div>
    </form>
  );
}
