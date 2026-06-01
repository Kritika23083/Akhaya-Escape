"use client";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ title, subtitle, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start text-left", className)}>
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-neutral tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-neutral/70 max-w-2xl text-base md:text-lg text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
}
