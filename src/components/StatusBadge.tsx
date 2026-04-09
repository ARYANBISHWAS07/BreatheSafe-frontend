"use client";

import { AlertLevel } from "@/types";
import { getAlertTone } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  level: AlertLevel;
}

export function StatusBadge({ level }: StatusBadgeProps) {
  const tone = getAlertTone(level);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-medium",
        tone.badge
      )}
    >
      <span
        className={cn(
          "h-2.5 w-2.5 rounded-full bg-current",
          level === "HIGH" ? "animate-pulse" : ""
        )}
      />
      <span>{level} ALERT</span>
      <span className="hidden text-current/70 sm:inline">• {tone.label}</span>
    </div>
  );
}
