import { LucideIcon } from "lucide-react";

interface TrustBadgeProps {
  title: string;
  icon: LucideIcon;
}

export function TrustBadge({ title, icon: Icon }: TrustBadgeProps) {
  return (
    <div className="flex flex-col items-center text-center gap-3">
      <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
      <span className="font-medium text-sm text-foreground">{title}</span>
    </div>
  );
}
