import * as React from "react";
import { cn } from "@/lib/utils";

export interface PixelTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "green" | "cyan" | "purple" | "default";
}

export function PixelTag({ className, variant = "default", ...props }: PixelTagProps) {
  const variants = {
    green: "border-neon-green text-neon-green",
    cyan: "border-neon-cyan text-neon-cyan",
    purple: "border-neon-purple text-neon-purple",
    default: "border-primary-fg text-primary-fg",
  };

  return (
    <span
      className={cn(
        "inline-block px-2 py-1 text-[10px] font-pixel uppercase pixel-corners border-2 bg-transparent",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
