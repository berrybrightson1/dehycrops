"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExpandableTextProps {
  text: string;
  className?: string;
  lineClamp?: number;
  expandLabel?: string;
  collapseLabel?: string;
}

export function ExpandableText({
  text,
  className,
  lineClamp = 3,
  expandLabel = "Read more",
  collapseLabel = "Show less",
}: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={cn("", className)}>
      <p
        className={cn(
          "text-sm leading-relaxed text-dehy-green/80",
          !expanded && `line-clamp-${lineClamp}`
        )}
        style={!expanded ? { WebkitLineClamp: lineClamp, display: "-webkit-box" } : undefined}
      >
        {text}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-dehy-lime hover:underline"
      >
        {expanded ? (
          <>
            {collapseLabel}
            <ChevronUp className="h-3.5 w-3.5" />
          </>
        ) : (
          <>
            {expandLabel}
            <ChevronDown className="h-3.5 w-3.5" />
          </>
        )}
      </button>
    </div>
  );
}
