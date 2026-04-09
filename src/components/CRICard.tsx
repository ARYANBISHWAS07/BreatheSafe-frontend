"use client";

import { useMemo } from "react";
import { COLORS, CRI_THRESHOLDS } from "@/lib/theme";
import { formatNumber, getCriTone } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface CRICardProps {
  value?: number;
}

export function CRICard({ value = 0 }: CRICardProps) {
  const tone = useMemo(() => getCriTone(value), [value]);

  const threshold = useMemo(() => {
    const sorted = Object.entries(CRI_THRESHOLDS).sort((a, b) => a[1].max - b[1].max);
    for (const [, t] of sorted) {
      if (value <= t.max) {
        return t;
      }
    }
    return CRI_THRESHOLDS.critical;
  }, [value]);

  const isCritical = tone === "rose";
  const toneConfig = COLORS.tones[tone];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-6",
        "border transition-all duration-300",
        "backdrop-blur-md",
        tone === "emerald" && "border-emerald-400/30 bg-emerald-500/10",
        tone === "amber" && "border-amber-400/30 bg-amber-500/10",
        tone === "rose" && "border-rose-400/30 bg-rose-500/10",
        tone === "neutral" && "border-white/10 bg-white/5",
        isCritical && "animate-pulse",
        "hover:border-opacity-100"
      )}
      style={
        isCritical
          ? {
              boxShadow: `0 0 30px ${toneConfig.glow}`,
            }
          : undefined
      }
    >
      {/* Animated background gradient */}
      {isCritical && (
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${toneConfig.main}, transparent)`,
            animation: "glow 2s ease-in-out infinite",
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-white/60">
            Cognitive Risk Index
          </h3>
          {isCritical && (
            <div className="flex items-center gap-2">
              <div
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: toneConfig.main }}
              />
              <span className="text-xs font-bold text-rose-400">ALERT</span>
            </div>
          )}
        </div>

        {/* Large Number */}
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span
              className="text-6xl font-bold tracking-tight"
              style={{ color: toneConfig.main }}
            >
              {formatNumber(value, 0)}
            </span>
            <span className="text-2xl text-white/40 font-light">/100</span>
          </div>

          {/* Status Label */}
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm font-semibold uppercase tracking-wide",
                "border transition-all duration-300",
                tone === "emerald" &&
                  "border-emerald-400/60 bg-emerald-500/15 text-emerald-100",
                tone === "amber" &&
                  "border-amber-400/60 bg-amber-500/15 text-amber-100",
                tone === "rose" &&
                  "border-rose-400/60 bg-rose-500/15 text-rose-100",
                tone === "neutral" &&
                  "border-white/40 bg-white/10 text-white/90"
              )}
            >
              {threshold.label}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${(value / 100) * 100}%`,
                backgroundColor: toneConfig.main,
                boxShadow: `0 0 10px ${toneConfig.glow}`,
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-white/50">
            <span>0</span>
            <span>100</span>
          </div>
        </div>

        {/* Threshold Reference Table */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-3">
            Risk Ranges
          </p>
          <div className="space-y-2">
            {Object.entries(CRI_THRESHOLDS)
              .sort((a, b) => a[1].max - b[1].max)
              .map(([key, t]) => (
                <div
                  key={key}
                  className={cn(
                    "flex items-center justify-between text-sm p-2 rounded transition-colors",
                    value <= t.max
                      ? "bg-white/10 border border-white/20"
                      : "text-white/40"
                  )}
                >
                  <span className="font-medium">{t.label}</span>
                  <span className="text-xs text-white/60">0–{t.max}</span>
                </div>
              ))}
          </div>
        </div>

        {/* Description */}
        {isCritical && (
          <div className="mt-4 p-3 bg-rose-500/10 border border-rose-400/30 rounded-lg">
            <p className="text-xs text-rose-100">
              ⚠️ Cognitive risk is elevated. Take steps to improve air quality.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
