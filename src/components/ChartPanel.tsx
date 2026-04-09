"use client";

import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { COLORS } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface MetricConfig {
  key: string;
  label: string;
  color?: string;
  strokeWidth?: number;
}

interface ChartPanelProps {
  title: string;
  subtitle?: string;
  data: unknown[];
  metrics: MetricConfig[];
  height?: number;
  className?: string;
}

/**
 * Premium chart panel with dark theme, smooth animations, and custom tooltips
 */
export function ChartPanel({
  title,
  subtitle,
  data,
  metrics,
  height = 300,
  className,
}: ChartPanelProps) {
  // Set default colors based on metric keys
  const chartMetrics = useMemo(
    () =>
      metrics.map((m) => ({
        ...m,
        color: m.color || getDefaultColor(m.key),
        strokeWidth: m.strokeWidth ?? 2,
      })),
    [metrics]
  );

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-6",
        "border backdrop-blur-md transition-all duration-300",
        "border-white/10 bg-white/5",
        "hover:border-white/20 hover:bg-white/10",
        className
      )}
    >
      {/* Header */}
      <div className="mb-6 space-y-1">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {subtitle && (
          <p className="text-sm text-white/60">{subtitle}</p>
        )}
      </div>

      {/* Chart Container */}
      <div style={{ width: "100%", height: `${height}px` }}>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart
            data={data}
            margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
          >
            {/* Dark theme grid */}
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255, 255, 255, 0.1)"
              vertical={false}
            />

            {/* Axes with white text */}
            <XAxis
              dataKey="timestamp"
              tick={{ fill: "rgba(255, 255, 255, 0.6)", fontSize: 12 }}
              axisLine={{ stroke: "rgba(255, 255, 255, 0.1)" }}
              tickLine={{ stroke: "rgba(255, 255, 255, 0.1)" }}
            />
            <YAxis
              tick={{ fill: "rgba(255, 255, 255, 0.6)", fontSize: 12 }}
              axisLine={{ stroke: "rgba(255, 255, 255, 0.1)" }}
              tickLine={{ stroke: "rgba(255, 255, 255, 0.1)" }}
            />

            {/* Custom Tooltip */}
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                backdropFilter: "blur(12px)",
              }}
              labelStyle={{ color: "rgba(255, 255, 255, 0.8)" }}
              formatter={(value) => {
                if (typeof value === "number") {
                  return [value.toFixed(1), ""];
                }
                return value;
              }}
              cursor={{
                stroke: "rgba(255, 255, 255, 0.2)",
                strokeWidth: 1,
              }}
            />

            {/* Legend */}
            {chartMetrics.length > 1 && (
              <Legend
                wrapperStyle={{ paddingTop: "20px" }}
                iconType="line"
                formatter={(value) => (
                  <span style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                    {value}
                  </span>
                )}
              />
            )}

            {/* Lines */}
            {chartMetrics.map((metric) => (
              <Line
                key={metric.key}
                type="monotone"
                dataKey={metric.key}
                stroke={metric.color}
                strokeWidth={metric.strokeWidth}
                dot={false}
                isAnimationActive={true}
                animationDuration={1000}
                connectNulls={true}
                style={{
                  filter: `drop-shadow(0 0 8px ${metric.color}40)`,
                }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Info */}
      {chartMetrics.length > 0 && (
        <div className="mt-6 pt-4 border-t border-white/10">
          <div className="flex flex-wrap gap-4">
            {chartMetrics.map((metric) => (
              <div key={metric.key} className="flex items-center gap-2">
                <div
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: metric.color }}
                />
                <span className="text-xs text-white/60">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Get default chart line color based on metric key
 */
function getDefaultColor(key: string): string {
  const colorMap: Record<string, string> = {
    uaqs: COLORS.status.emerald,
    average_1h_UAQS: COLORS.status.blue,
    average_3h_UAQS: COLORS.status.blue,
    pm25: COLORS.status.amber,
    aqi: COLORS.status.amber,
    cri: COLORS.status.rose,
    exposure: COLORS.status.rose,
    temperature: "#f97316",
    humidity: "#06b6d4",
    aci: COLORS.status.amber,
    mq135_ppm: COLORS.status.amber,
    correctedPPM: COLORS.status.amber,
  };

  return colorMap[key] || COLORS.status.blue;
}
