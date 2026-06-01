import { ReactNode } from "react";

interface TrustPointProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function TrustPoint({ icon, title, description }: TrustPointProps) {
  return (
    <div className="flex gap-4 items-start">
      <div className="text-primary mt-1 shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="font-medium text-foreground mb-1">{title}</h4>
        <p className="text-sm text-neutral/80 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
