"use client";

import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string;
  unit?: string;
  description: string;
  icon?: LucideIcon;
  eyebrow?: string;
  tone?: "emerald" | "amber" | "rose" | "neutral";
  trendLabel?: string;
  glowEffect?: boolean;
  isPulse?: boolean;
}

const toneClasses = {
  emerald: {
    card: "border-emerald-400/30 bg-emerald-500/10 text-white",
    icon: "border-emerald-400/30 bg-emerald-500/10 text-emerald-400",
    accent: "from-emerald-300 via-teal-300 to-cyan-300",
    badge: "border-emerald-400/60 bg-emerald-500/15 text-emerald-100",
  },
  amber: {
    card: "border-amber-400/30 bg-amber-500/10 text-white",
    icon: "border-amber-400/30 bg-amber-500/10 text-amber-400",
    accent: "from-amber-300 via-orange-300 to-rose-300",
    badge: "border-amber-400/60 bg-amber-500/15 text-amber-100",
  },
  rose: {
    card: "border-rose-400/30 bg-rose-500/10 text-white",
    icon: "border-rose-400/30 bg-rose-500/10 text-rose-400",
    accent: "from-rose-300 via-red-300 to-orange-300",
    badge: "border-rose-400/60 bg-rose-500/15 text-rose-100",
  },
  neutral: {
    card: "border-white/10 bg-white/5 text-white",
    icon: "border-white/10 bg-white/5 text-white/70",
    accent: "from-blue-300 via-cyan-300 to-emerald-300",
    badge: "border-white/40 bg-white/10 text-white/90",
  },
} as const;

const glowClasses = {
  emerald: "shadow-lg shadow-emerald-500/20",
  amber: "shadow-lg shadow-amber-500/20",
  rose: "shadow-lg shadow-rose-500/20",
  neutral: "shadow-lg shadow-cyan-500/20",
} as const;

export function MetricCard({
  title,
  value,
  unit,
  description,
  icon: Icon,
  eyebrow,
  tone = "neutral",
  trendLabel,
  glowEffect = false,
  isPulse = false,
}: MetricCardProps) {
  const toneStyle = toneClasses[tone];

  return (
    <Card
      className={cn(
        "relative overflow-hidden border backdrop-blur-xl transition-all duration-300 hover:border-opacity-60 hover:scale-[1.02]",
        toneStyle.card,
        glowEffect && glowClasses[tone],
        isPulse && "animate-pulse"
      )}
    >
      {/* Gradient accent */}
      <div
        className={cn(
          "absolute -right-24 -top-24 h-48 w-48 rounded-full opacity-20 blur-3xl",
          tone === "emerald" && "bg-gradient-to-br from-emerald-500 to-teal-500",
          tone === "amber" && "bg-gradient-to-br from-amber-500 to-orange-500",
          tone === "rose" && "bg-gradient-to-br from-rose-500 to-red-500",
          tone === "neutral" && "bg-gradient-to-br from-blue-500 to-cyan-500"
        )}
      />

      <CardHeader className="relative space-y-4 pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 flex-1">
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
                {eyebrow}
              </p>
            )}
            <CardTitle className="text-sm font-medium text-white/80">{title}</CardTitle>
          </div>
          {Icon && (
            <div
              className={cn(
                "rounded-2xl border p-3 transition-all",
                toneStyle.icon
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="relative space-y-3">
        <div className="flex items-end gap-2">
          <span className="text-4xl font-bold tracking-tight text-white">{value}</span>
          {unit && <span className="pb-1 text-sm text-white/60">{unit}</span>}
        </div>

        <p className="text-sm leading-6 text-white/72">{description}</p>

        {trendLabel && (
          <div className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-medium", toneStyle.badge)}>
            {trendLabel}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
