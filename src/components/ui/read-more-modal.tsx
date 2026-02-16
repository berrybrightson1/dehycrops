"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface ReadMoreModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export function ReadMoreModal({
  open,
  onOpenChange,
  title,
  subtitle,
  children,
  className,
}: ReadMoreModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "max-h-[90vh] max-w-2xl overflow-hidden border-dehy-green/20 bg-dehy-cream p-0",
          className
        )}
      >
        <div className="border-b border-dehy-green/10 bg-dehy-green px-6 py-4">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-dehy-cream">
              {title}
            </DialogTitle>
            {subtitle && (
              <p className="mt-1 text-sm text-dehy-cream/80">{subtitle}</p>
            )}
          </DialogHeader>
        </div>
        <div className="max-h-[60vh] overflow-y-auto px-6 py-5 text-dehy-green/90">
          {children}
        </div>
      </DialogContent>
    </Dialog>
  );
}
