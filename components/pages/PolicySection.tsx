import { ReactNode } from "react";

interface PolicySectionProps {
  title: string;
  children: ReactNode;
}

export function PolicySection({ title, children }: PolicySectionProps) {
  return (
    <div className="mb-12">
      <h3 className="font-serif text-2xl font-medium text-foreground mb-4">
        {title}
      </h3>
      <div className="prose prose-neutral max-w-none text-neutral/80 text-sm md:text-base leading-relaxed space-y-4">
        {children}
      </div>
    </div>
  );
}
