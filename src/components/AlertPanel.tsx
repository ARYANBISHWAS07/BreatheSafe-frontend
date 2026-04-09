"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UiAlert } from "@/types";
import { formatTimestamp, getAlertTone } from "@/lib/analytics";
import { BellRing, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface AlertPanelProps {
  alerts: UiAlert[];
  onRemoveAlert?: (id: string) => void;
}

export function AlertPanel({ alerts, onRemoveAlert }: AlertPanelProps) {
  return (
    <Card className="border border-slate-200/70 bg-white/92 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold text-slate-950">
            Indoor Guidance Timeline
          </CardTitle>
          <p className="text-sm text-slate-600">
            Personalized severity changes and backend-issued indoor guidance.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-950 p-3 text-white">
          <BellRing className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 px-6 py-14 text-center text-sm text-slate-500">
            No active alert events have been received yet.
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map((alert) => {
              const tone = getAlertTone(alert.level);

              return (
                <div
                  key={alert.id}
                  className={cn(
                    "flex items-start justify-between gap-4 rounded-3xl border px-4 py-4 transition-transform duration-300 hover:-translate-y-0.5",
                    tone.surface,
                    tone.ring
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase",
                          tone.badge
                        )}
                      >
                        {alert.level}
                      </span>
                      <span className="text-xs text-slate-500">
                        {formatTimestamp(alert.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm leading-6 text-slate-800">{alert.message}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      {alert.source === "backend"
                        ? "Backend indoor advisory"
                        : "Derived from backend level change"}
                    </p>
                  </div>
                  {onRemoveAlert ? (
                    <button
                      type="button"
                      onClick={() => onRemoveAlert(alert.id)}
                      className="rounded-full border border-slate-200 bg-white/80 p-2 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900"
                      aria-label="Dismiss alert"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
