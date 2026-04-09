"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnalyticsHistoryPoint } from "@/types";
import { formatChartTime, formatMetricValue } from "@/lib/analytics";

interface ChartMetric {
  key: keyof AnalyticsHistoryPoint;
  color: string;
  label: string;
}

interface ChartSectionProps {
  title: string;
  subtitle: string;
  data: AnalyticsHistoryPoint[];
  metrics: ChartMetric[];
  height?: number;
  referenceLabel?: string;
  referenceValue?: number;
}

export function ChartSection({
  title,
  subtitle,
  data,
  metrics,
  height = 320,
  referenceLabel,
  referenceValue,
}: ChartSectionProps) {
  const chartData = data.map((point) => ({
    ...point,
    time: formatChartTime(point.timestamp),
  }));

  return (
    <Card className="border border-slate-200/70 bg-white/88 shadow-[0_20px_55px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <CardHeader className="space-y-2">
        <CardTitle className="text-lg font-semibold text-slate-950">{title}</CardTitle>
        <p className="text-sm leading-6 text-slate-600">{subtitle}</p>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <div className="flex h-80 items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-500">
            Waiting for history or live sensor updates from the backend.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart data={chartData} margin={{ left: 4, right: 12, top: 10, bottom: 0 }}>
              <CartesianGrid stroke="#dbe4ee" strokeDasharray="4 8" vertical={false} />
              <XAxis
                dataKey="time"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
                width={42}
              />
              <Tooltip
                formatter={(value) =>
                  typeof value === "number" ? formatMetricValue(value, 1) : value
                }
                labelStyle={{ color: "#0f172a", fontWeight: 600 }}
                contentStyle={{
                  borderRadius: 20,
                  border: "1px solid rgba(148,163,184,0.28)",
                  background: "rgba(255,255,255,0.96)",
                  boxShadow: "0 16px 45px rgba(15,23,42,0.12)",
                }}
              />
              {typeof referenceValue === "number" ? (
                <ReferenceLine
                  y={referenceValue}
                  stroke="#94a3b8"
                  strokeDasharray="3 6"
                  label={{
                    value: referenceLabel,
                    fill: "#64748b",
                    fontSize: 12,
                    position: "insideTopRight",
                  }}
                />
              ) : null}
              {metrics.map((metric) => (
                <Line
                  key={String(metric.key)}
                  type="monotone"
                  dataKey={metric.key}
                  name={metric.label}
                  stroke={metric.color}
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 5, strokeWidth: 0 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
