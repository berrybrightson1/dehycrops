"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-lg border border-dehy-brown/30 bg-dehy-cream px-4 py-3 text-sm text-dehy-green placeholder:text-dehy-brown/60 transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-dehy-green focus:ring-offset-2 focus:ring-offset-dehy-cream",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "resize-y min-h-[44px]",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
