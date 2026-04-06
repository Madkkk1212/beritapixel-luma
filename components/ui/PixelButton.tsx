"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export interface PixelButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const PixelButton = React.forwardRef<HTMLButtonElement, PixelButtonProps>(
  (
    { className, variant = "primary", size = "md", children, ...props },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-pixel uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-green disabled:pointer-events-none disabled:opacity-50 pixel-border";

    const variants = {
      primary: "bg-neon-green text-primary-bg hover:bg-[#00FF9C]/80",
      secondary: "bg-neon-purple text-primary-fg hover:bg-[#A855F7]/80",
      outline: "border-2 border-primary-fg bg-transparent hover:bg-primary-fg hover:text-primary-bg",
      ghost: "pixel-border-none hover:bg-white/10", // Need to override pixel-border for ghost
    };

    const sizes = {
      sm: "h-8 px-4 text-[10px]",
      md: "h-12 px-6 text-[12px]",
      lg: "h-14 px-8 text-[14px]",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02, x: [-2, 2, -2, 0] }}
        transition={{
          scale: { type: "spring", stiffness: 400, damping: 10 },
          x: { type: "tween", duration: 0.3, ease: "easeInOut" },
        }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          variant === "ghost" && "shadow-none",
          className
        )}
        {...props}
      >
        {/* Optional inner highlight for 3D effect */}
        <span className="absolute inset-0 pointer-events-none border-t border-l border-white/20 mix-blend-overlay" />
        {children as React.ReactNode}
      </motion.button>
    );
  }
);
PixelButton.displayName = "PixelButton";
