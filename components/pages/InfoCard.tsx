import { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  className?: string;
  variant?: 'light' | 'dark';
}

export function InfoCard({ title, description, icon, className = "", variant = 'light' }: InfoCardProps) {
  const isDark = variant === 'dark';
  
  return (
    <div className={`${isDark ? 'bg-[#1E1E1E] text-white border-white/10' : 'bg-white border-black/5 text-foreground'} p-8 rounded-[2rem] flex flex-col gap-4 shadow-sm hover:shadow-lg transition-all duration-300 ${className}`}>
      {icon && (
        <div className={isDark ? 'text-white' : 'text-primary'}>
          {icon}
        </div>
      )}
      <h4 className={`font-serif text-xl font-medium mb-1 ${isDark ? 'text-white' : 'text-foreground'}`}>{title}</h4>
      <p className={`text-sm leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral/80'}`}>
        {description}
      </p>
    </div>
  );
}
