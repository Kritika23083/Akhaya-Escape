import React, { useState } from "react";
import { Check } from "lucide-react";

interface CheckboxCardProps {
  id?: string;
  name?: string;
  value?: string;
  label: string;
  description?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
  icon?: React.ReactNode;
}

export function CheckboxCard({ id, name, value, label, description, checked, onChange, className = "", icon }: CheckboxCardProps) {
  const [internalChecked, setInternalChecked] = useState(false);
  const isChecked = checked !== undefined ? checked : internalChecked;

  const handleClick = () => {
    if (onChange) onChange(!isChecked);
    else setInternalChecked(!isChecked);
  };

  return (
    <div
      onClick={handleClick}
      className={`relative p-4 border rounded-xl cursor-pointer transition-all duration-200 flex items-start gap-4 ${
        isChecked 
          ? "border-[#C86744] bg-[#C86744]/5 shadow-sm" 
          : "border-black/10 bg-white hover:border-black/20"
      } ${className}`}
    >
      <input type="checkbox" id={id} name={name} value={value} className="hidden" checked={isChecked} readOnly />
      
      {icon && (
        <div className={`mt-0.5 flex-shrink-0 ${isChecked ? "text-[#C86744]" : "text-neutral-400"}`}>
          {icon}
        </div>
      )}
      
      <div className={`mt-0.5 w-5 h-5 rounded flex-shrink-0 border flex items-center justify-center transition-colors ${
        isChecked ? "bg-[#C86744] border-[#C86744]" : "border-neutral/40 bg-transparent"
      }`}>
        {isChecked && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
      </div>
      <div className="flex-1">
        <h4 className={`text-sm font-semibold ${isChecked ? "text-[#C86744]" : "text-foreground"}`}>
          {label}
        </h4>
        {description && (
          <p className="text-xs text-neutral/80 mt-1 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
