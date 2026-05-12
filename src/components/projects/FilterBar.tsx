"use client";

import { cn } from "@/lib/utils";
import type { ServiceTag } from "@/data/services";

interface Filter {
  label: string;
  tag: ServiceTag;
}

const filters: Filter[] = [
  { label: "Historic Restoration", tag: "historic-restoration" },
  { label: "Additions & New Construction", tag: "additions-new-construction" },
  { label: "Window Restoration", tag: "window-restoration" },
  { label: "Custom Milwork & Interiors", tag: "custom-milwork-interiors" },
];

interface Props {
  active: ServiceTag | null;
  onChange: (tag: ServiceTag | null) => void;
}

export default function FilterBar({ active, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      <button
        onClick={() => onChange(null)}
        className={cn(
          "font-body text-[11px] tracking-[1.5px] uppercase px-5 py-2.5 border transition-all duration-300",
          active === null
            ? "bg-brown text-white border-brown"
            : "bg-transparent text-brown/60 border-brown/20 hover:border-brown/50"
        )}
      >
        All
      </button>
      {filters.map((f) => (
        <button
          key={f.tag}
          onClick={() => onChange(active === f.tag ? null : f.tag)}
          className={cn(
            "font-body text-[11px] tracking-[1.5px] uppercase px-5 py-2.5 border transition-all duration-300",
            active === f.tag
              ? "bg-brown text-white border-brown"
              : "bg-transparent text-brown/60 border-brown/20 hover:border-brown/50"
          )}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
