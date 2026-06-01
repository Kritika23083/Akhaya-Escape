"use client";

import React, { useState } from "react";
import { TextInput } from "@/components/forms/TextInput";
import { SelectInput } from "@/components/forms/SelectInput";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        if (result.role === "HOST") {
          router.push("/host/onboarding");
        } else {
          router.push("/account");
        }
        router.refresh();
      } else {
        setError(result.message || "Failed to create account");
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
        id="name"
        name="name"
        label="Full Name"
        placeholder="Jane Doe"
        required
      />

      <TextInput
        id="email"
        name="email"
        type="email"
        label="Email Address"
        placeholder="you@example.com"
        required
      />

      <TextInput
        id="phone"
        name="phone"
        type="tel"
        label="Phone Number"
        placeholder="+91 98765 43210"
      />
      
      <TextInput
        id="password"
        name="password"
        type="password"
        label="Password"
        placeholder="••••••••"
        required
      />

      <SelectInput
        id="role"
        name="role"
        label="I want to..."
        required
        options={[
          { value: "TRAVELLER", label: "Book a stay (Traveller)" },
          { value: "HOST", label: "Host my property" }
        ]}
      />

      <div className="pt-2">
        <PremiumButton className="w-full" disabled={isLoading}>
          {isLoading ? "Creating account..." : "Create Account"}
        </PremiumButton>
      </div>
    </form>
  );
}
