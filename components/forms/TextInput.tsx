import { InputHTMLAttributes } from "react";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

export function TextInput({ label, error, icon, className = "", ...props }: TextInputProps) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <label className="text-sm font-semibold text-foreground/90">
        {label} {props.required && <span className="text-primary">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center">
            {icon}
          </div>
        )}
        <input
          className={`w-full bg-white border ${
            error ? "border-red-500 focus:ring-red-500/20" : "border-black/10 focus:border-primary focus:ring-primary/20"
          } rounded-xl ${icon ? 'pl-11' : 'px-4'} py-3 text-sm text-foreground outline-none transition-all focus:ring-4 placeholder:text-neutral/40`}
          {...props}
        />
      </div>
      {error && <span className="text-xs text-red-500 font-medium mt-0.5">{error}</span>}
    </div>
  );
}
