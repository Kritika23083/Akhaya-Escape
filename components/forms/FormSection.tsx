import { ReactNode } from "react";

interface FormSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function FormSection({ title, description, children, className = "" }: FormSectionProps) {
  return (
    <div className={`mb-12 ${className}`}>
      <div className="mb-6 border-b border-black/5 pb-4">
        <h3 className="font-serif text-2xl font-medium text-foreground">{title}</h3>
        {description && (
          <p className="text-sm text-neutral mt-1">{description}</p>
        )}
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
}
