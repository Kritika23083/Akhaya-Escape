import { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { label: string; value: string }[];
  error?: string;
}

export function SelectInput({ label, options, error, className = "", ...props }: SelectInputProps) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <label className="text-sm font-semibold text-foreground/90">
        {label} {props.required && <span className="text-primary">*</span>}
      </label>
      <div className="relative">
        <select
          defaultValue={props.defaultValue ?? ""}
          className={`w-full appearance-none bg-white border ${
            error ? "border-red-500 focus:ring-red-500/20" : "border-black/10 focus:border-primary focus:ring-primary/20"
          } rounded-xl px-4 py-3 pr-10 text-sm text-foreground outline-none transition-all focus:ring-4 cursor-pointer`}
          {...props}
        >
          <option value="" disabled hidden>
            Select an option
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral/50 pointer-events-none" />
      </div>
      {error && <span className="text-xs text-red-500 font-medium mt-0.5">{error}</span>}
    </div>
  );
}
