import { TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export function TextArea({ label, error, className = "", ...props }: TextAreaProps) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <label className="text-sm font-semibold text-foreground/90">
        {label} {props.required && <span className="text-primary">*</span>}
      </label>
      <textarea
        className={`w-full bg-white border ${
          error ? "border-red-500 focus:ring-red-500/20" : "border-black/10 focus:border-primary focus:ring-primary/20"
        } rounded-xl px-4 py-3 text-sm text-foreground outline-none transition-all focus:ring-4 placeholder:text-neutral/40 min-h-[120px] resize-y`}
        {...props}
      />
      {error && <span className="text-xs text-red-500 font-medium mt-0.5">{error}</span>}
    </div>
  );
}
