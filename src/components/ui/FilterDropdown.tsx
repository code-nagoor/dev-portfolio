"use client";

import { cn } from "@/lib/utils";
import { HiChevronDown } from "react-icons/hi2";

interface FilterDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  label?: string;
  className?: string;
}

export function FilterDropdown({
  value,
  onChange,
  options,
  label,
  className,
}: FilterDropdownProps) {
  return (
    <div className={cn("relative", className)}>
      {label && (
        <label className="mb-1.5 block text-xs font-medium text-muted">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-xl glass py-3 pl-4 pr-10 text-sm outline-none transition-colors focus:border-indigo-500/50 cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <HiChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}
