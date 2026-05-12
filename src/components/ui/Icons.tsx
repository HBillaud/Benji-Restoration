import type { JSX } from "react";

interface IconProps {
  name: "manor" | "crane" | "window" | "sofa";
  className?: string;
}

export default function ServiceIcon({ name, className = "w-10 h-10" }: IconProps) {
  const stroke = "currentColor";

  const icons: Record<string, JSX.Element> = {
    manor: (
      <svg viewBox="0 0 48 48" fill="none" className={className} stroke={stroke} strokeWidth="1.5">
        <path d="M6 40V20l18-12 18 12v20H6z" />
        <path d="M18 40V28h12v12" />
        <path d="M24 8v-4M2 40h44" />
        <rect x="12" y="22" width="5" height="6" rx="0.5" />
        <rect x="31" y="22" width="5" height="6" rx="0.5" />
      </svg>
    ),
    crane: (
      <svg viewBox="0 0 48 48" fill="none" className={className} stroke={stroke} strokeWidth="1.5">
        <path d="M20 44V10h4v34" />
        <path d="M14 44h16" />
        <path d="M22 10L38 6v4l-16 4" />
        <path d="M38 10v8" />
        <path d="M36 18h4" />
        <path d="M37 18v10h-6v6" />
        <path d="M10 10h24" />
        <path d="M22 10V4" />
      </svg>
    ),
    window: (
      <svg viewBox="0 0 48 48" fill="none" className={className} stroke={stroke} strokeWidth="1.5">
        <rect x="8" y="8" width="32" height="36" rx="1" />
        <path d="M8 16h32" />
        <path d="M24 16v28" />
        <path d="M8 30h32" />
        <path d="M14 8a10 10 0 0120 0" />
        <path d="M24 8v8" />
      </svg>
    ),
    sofa: (
      <svg viewBox="0 0 48 48" fill="none" className={className} stroke={stroke} strokeWidth="1.5">
        <path d="M8 34V22a2 2 0 012-2h28a2 2 0 012 2v12" />
        <path d="M6 26a2 2 0 00-2 2v6a2 2 0 002 2h36a2 2 0 002-2v-6a2 2 0 00-2-2" />
        <path d="M12 20v-4a2 2 0 012-2h20a2 2 0 012 2v4" />
        <path d="M10 36v3M38 36v3" />
      </svg>
    ),
  };

  return icons[name] || null;
}
