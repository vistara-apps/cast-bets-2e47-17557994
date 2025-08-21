"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const cardVariants = cva("rounded-lg p-6 transition-all duration-250", {
  variants: {
    variant: {
      default: "bg-surface border border-gray-100 shadow-card hover:shadow-lg",
      glass: "bg-surface/80 backdrop-blur-sm border border-gray-100/50 shadow-card",
      outline: "bg-surface border border-gray-200 hover:border-primary/50",
      ghost: "bg-gray-50 hover:bg-gray-100 border-none",
      accent: "bg-primary/5 border border-primary/20 hover:border-primary/40",
    },
    status: {
      default: "",
      success: "border-l-4 border-l-accent",
      warning: "border-l-4 border-l-yellow-400",
      error: "border-l-4 border-l-red-500",
      info: "border-l-4 border-l-primary",
    },
    interactive: {
      true: "cursor-pointer hover:scale-[1.01] active:scale-[0.99]",
    }
  },
  defaultVariants: {
    variant: "default",
    status: "default",
    interactive: false,
  },
});

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, status, interactive, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(cardVariants({ variant, status, interactive, className }))}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

export { Card, cardVariants };
