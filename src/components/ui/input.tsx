"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-lg border border-dehy-brown/30 bg-dehy-cream px-4 py-2 text-sm text-dehy-green placeholder:text-dehy-brown/60 transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-dehy-green focus:ring-offset-2 focus:ring-offset-dehy-cream",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "min-h-[44px]",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
