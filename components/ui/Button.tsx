"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-ink text-paper border-2 border-ink shadow-hard hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-signal active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:translate-x-0 disabled:translate-y-0 disabled:shadow-hard",
  secondary:
    "bg-paper-clean text-ink border border-hairline-strong hover:bg-ink hover:text-paper",
  ghost: "bg-transparent text-mute hover:text-ink",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-8 px-3 text-[11px]",
  md: "h-11 px-5 text-[12px]",
};

export const Button = React.forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant = "secondary", size = "md", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-mono font-bold uppercase tracking-[0.12em]",
        "transition-all duration-100 disabled:cursor-not-allowed disabled:opacity-50",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  );
});
