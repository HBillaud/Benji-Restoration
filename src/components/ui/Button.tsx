import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";

type Variant = "primary" | "outline" | "outline-dark";

interface BaseProps {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type Props = ButtonProps | AnchorProps;

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-slate-blue text-white hover:bg-slate-blue-light hover:shadow-lg hover:shadow-slate-blue/20",
  outline:
    "bg-transparent text-white border border-white/50 hover:border-white hover:bg-white/[0.08]",
  "outline-dark":
    "bg-transparent text-brown border border-brown/30 hover:border-brown hover:bg-brown/[0.04]",
};

const sizeStyles = {
  sm: "px-6 py-3 text-[10px] tracking-[2px]",
  md: "px-10 py-4 text-[12px] tracking-[2.5px]",
  lg: "px-12 py-5 text-[13px] tracking-[3px]",
};

export default function Button({ variant = "primary", size = "md", className, ...props }: Props) {
  const cls = cn(
    "inline-block font-body font-medium uppercase text-center cursor-pointer transition-all duration-300 hover:-translate-y-0.5",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if ("href" in props && props.href) {
    return <a className={cls} {...(props as AnchorProps)} />;
  }
  return <button className={cls} {...(props as ButtonProps)} />;
}
