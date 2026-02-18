"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useIsMobile } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

interface MobileExpandListProps<T> {
  items: T[];
  initialCount?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  expandLabel?: string;
  collapseLabel?: string;
  className?: string;
  gridClassName?: string;
}

export function MobileExpandList<T>({
  items,
  initialCount = 2,
  renderItem,
  expandLabel,
  collapseLabel = "Show less",
  className,
  gridClassName,
}: MobileExpandListProps<T>) {
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = useState(false);

  const showExpand = isMobile && items.length > initialCount;
  const visibleItems = showExpand && !expanded ? items.slice(0, initialCount) : items;
  const countHidden = items.length - initialCount;

  return (
    <div className={className}>
      <div className={gridClassName}>{visibleItems.map((item, i) => renderItem(item, i))}</div>
      {showExpand && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className={cn(
            "mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-dehy-green/20 py-3 text-sm font-medium text-dehy-green",
            "hover:bg-dehy-green/5 md:hidden"
          )}
        >
          {expanded ? (
            <>
              {collapseLabel}
              <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              {expandLabel ?? `View ${countHidden} more`}
              <ChevronDown className="h-4 w-4" />
            </>
          )}
        </button>
      )}
    </div>
  );
}
