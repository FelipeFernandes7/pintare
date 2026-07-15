"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-wide transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-magenta text-cream hover:bg-magenta-dark shadow-[0_8px_30px_-8px_rgba(220,3,90,0.6)] hover:shadow-[0_12px_36px_-6px_rgba(220,3,90,0.75)] hover:-translate-y-0.5",
        outline:
          "border border-cream/40 text-cream hover:bg-cream hover:text-maroon-dark",
        dark: "border border-ink/20 text-ink hover:bg-ink hover:text-cream",
        ghost: "text-maroon hover:text-magenta",
      },
      size: {
        default: "h-14 px-8 text-[0.95rem]",
        sm: "h-11 px-6 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
